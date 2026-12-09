// Outbound delivery: Telegram digest, subscription mirrors, GitHub commits, Actions dispatch.
import { b64encodeUtf8, fetchTimeout, nowSec } from "./net.js";

const UA = "vpnbot-worker (https://github.com)";

function ghHeaders(env) {
  return {
    authorization: "Bearer " + env.GITHUB_TOKEN,
    accept: "application/vnd.github+json",
    "user-agent": UA,
    "x-github-api-version": "2022-11-28",
  };
}

export function publicBase(env, origin) {
  const configured = (env.PUBLIC_BASE || "").trim().replace(/\/+$/, "");
  return configured || origin;
}

export function subUrl(env, origin, name) {
  return publicBase(env, origin) + "/sub/" + name;
}

function chunkButtons(env, origin, family, total, icon, label) {
  const rows = [];
  const buttons = [];
  for (let index = 1; index <= total; index += 1) {
    buttons.push({
      text: total === 1 ? icon + " " + label : icon + " بخش " + index,
      url: subUrl(env, origin, family + index),
    });
  }
  for (let index = 0; index < buttons.length; index += 4) rows.push(buttons.slice(index, index + 4));
  return rows;
}

export function replyMarkup(env, origin, chunks) {
  const global = Math.max(1, Math.min(9, Number((chunks && chunks.global) || 1)));
  const ir = Math.max(0, Math.min(9, Number((chunks && chunks.ir) || 0)));
  // Top row: main whole-family subscriptions side-by-side; chunk rows underneath.
  const mainRow = [{ text: "🌍 ساب جهانی", url: subUrl(env, origin, "global") }];
  if (ir > 0) mainRow.push({ text: "🇮🇷 ساب ایران", url: subUrl(env, origin, "ir") });
  const rows = [mainRow];
  if (global > 1) rows.push(...chunkButtons(env, origin, "global", global, "🌍", "ساب جهانی"));
  if (ir > 1) rows.push(...chunkButtons(env, origin, "ir", ir, "🇮🇷", "ساب ایران"));
  const footer = [{ text: "🌐 صفحهٔ اصلی", url: publicBase(env, origin) }];
  const repo = (env.GITHUB_REPO || "").trim();
  if (repo && repo.indexOf("/") > 0) {
    const branch = (env.GITHUB_BRANCH || "main").trim();
    footer.push({ text: "🪞 آینهٔ گیت‌هاب", url: "https://raw.githubusercontent.com/" + repo + "/" + branch + "/subs/global.txt" });
  }
  const site = (env.SITE_URL || "").trim();
  if (site) footer.push({ text: "📊 لیست زنده", url: site });
  rows.push(footer);
  return { inline_keyboard: rows };
}

export async function sendTelegram(env, html, markup) {
  if (!env.TELEGRAM_BOT_TOKEN || !env.TELEGRAM_CHAT_ID) return { ok: false, err: "telegram_not_configured" };
  if (!html) return { ok: false, err: "empty_digest" };
  const text = html.length > 3900 ? html.slice(0, 3890) + "\n…" : html;
  const payload = {
    chat_id: env.TELEGRAM_CHAT_ID,
    text,
    parse_mode: "HTML",
    disable_web_page_preview: true,
  };
  if (markup) payload.reply_markup = markup;
  try {
    const res = await fetchTimeout("https://api.telegram.org/bot" + env.TELEGRAM_BOT_TOKEN + "/sendMessage", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
    }, 15000);
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.ok) {
      const retry = data && data.parameters && data.parameters.retry_after;
      return { ok: false, err: (data && data.description) || "http_" + res.status, retry_after: retry || 0 };
    }
    return { ok: true, message_id: data.result && data.result.message_id };
  } catch (e) {
    return { ok: false, err: String((e && e.message) || e) };
  }
}

export async function commitFile(env, path, content, message) {
  if (!env.GITHUB_TOKEN || !env.GITHUB_REPO || env.GITHUB_REPO.indexOf("/") < 0) {
    return { ok: false, err: "github_not_configured" };
  }
  const branch = env.GITHUB_BRANCH || "main";
  const api = "https://api.github.com/repos/" + env.GITHUB_REPO + "/contents/" + path;
  try {
    let sha = null;
    const head = await fetchTimeout(api + "?ref=" + encodeURIComponent(branch), { headers: ghHeaders(env) }, 12000);
    if (head.ok) {
      const data = await head.json();
      sha = data && data.sha;
      if (sha && data.content) {
        const current = atob(String(data.content).replace(/\s+/g, ""));
        if (current === content) return { ok: true, unchanged: true };
      }
    } else if (head.status !== 404) {
      return { ok: false, err: "head_" + head.status };
    }
    const body = { message, content: b64encodeUtf8(content), branch };
    if (sha) body.sha = sha;
    const put = await fetchTimeout(api, {
      method: "PUT",
      headers: { ...ghHeaders(env), "content-type": "application/json" },
      body: JSON.stringify(body),
    }, 15000);
    if (!put.ok) {
      const data = await put.json().catch(() => ({}));
      return { ok: false, err: "put_" + put.status + ":" + ((data && data.message) || "") };
    }
    return { ok: true };
  } catch (e) {
    return { ok: false, err: String((e && e.message) || e) };
  }
}

export async function dispatchWorkflow(env) {
  const file = (env.WORKFLOW_FILE || "").trim();
  if (!file || !env.GITHUB_TOKEN || env.GITHUB_REPO.indexOf("/") < 0) return { ok: false, err: "dispatch_not_configured" };
  try {
    const res = await fetchTimeout(
      "https://api.github.com/repos/" + env.GITHUB_REPO + "/actions/workflows/" + file + "/dispatches",
      {
        method: "POST",
        headers: { ...ghHeaders(env), "content-type": "application/json" },
        body: JSON.stringify({ ref: env.GITHUB_BRANCH || "main" }),
      },
      12000,
    );
    if (res.status === 204) return { ok: true };
    const data = await res.json().catch(() => ({}));
    return { ok: false, err: "dispatch_" + res.status + ":" + ((data && data.message) || "") };
  } catch (e) {
    return { ok: false, err: String((e && e.message) || e) };
  }
}

export async function pushSubsToGithub(env, subs) {
  const stamp = new Date().toISOString().replace("T", " ").slice(0, 16) + " UTC";
  const results = {};
  // One mirror file per family, holding every chunk in order: fewer commits than
  // one file per chunk, and the repo alone can still rebuild a subscription.
  for (const family of ["all", "global", "ir"]) {
    const chunks = Object.keys(subs || {})
      .filter((name) => new RegExp("^" + family + "\\d+$").test(name))
      .sort((a, b) => Number(a.slice(family.length)) - Number(b.slice(family.length)));
    // The bare family name already holds every config, so prefer it over stitching
    // the chunks (which would repeat the "last updated" line once per chunk).
    const whole = subs && subs[family];
    const stitched = chunks
      .map((name) => String((subs[name] && subs[name].plain) || ""))
      .join("\n")
      .split("\n")
      .filter(Boolean)
      .join("\n");
    const plain = whole && typeof whole.plain === "string" && whole.plain ? whole.plain : stitched;
    if (!plain) continue;
    results[family] = await commitFile(
      env,
      "subs/" + family + ".txt",
      b64encodeUtf8(plain),
      "subs(" + family + "): " + plain.split("\n").filter(Boolean).length + " configs in " + chunks.length + " chunks @ " + stamp,
    );
  }
  return results;
}

export function buildDigest(input) {
  const { stats = {}, subs = {} } = input;
  const fmt = (n) => (Number(n) || 0).toLocaleString("en-US");
  const globalUrls = (Array.isArray(subs.global) ? subs.global : [subs.global]).filter(Boolean);
  const irUrls = Number(stats.ir) > 0 ? (Array.isArray(subs.ir) ? subs.ir : [subs.ir]).filter(Boolean) : [];
  const countries = Number(stats.countries) || 0;
  let head = "✅ <b>" + fmt(stats.alive) + "</b> سرور سالم و آمادهٔ اتصال";
  if (countries > 0) head += " از <b>" + fmt(countries) + "</b> کشور";
  const lines = ["⚡ <b>NargolVPN · آپدیت ساعتی سرورها</b>", "", head];
  if (irUrls.length) {
    const mode = stats.ir_mode === "tested" ? "تست‌شده از ایران" : "منتخب Reality / TLS";
    lines.push("🇮🇷 ویژهٔ ایران: <b>" + fmt(stats.ir) + "</b> سرور (" + mode + ")");
  }
  const flags = Array.isArray(stats.flags) ? stats.flags.filter(Boolean) : [];
  if (flags.length) lines.push("🌍 لوکیشن‌ها: " + flags.slice(0, 12).join(" "));
  lines.push("");
  lines.push("🔗 <b>لینک‌های اشتراک</b> <i>(لمس = کپی)</i>");
  if (globalUrls[0]) lines.push("🌍 <b>جهانی:</b>\n<code>" + globalUrls[0] + "</code>");
  if (irUrls[0]) lines.push("🇮🇷 <b>ایران:</b>\n<code>" + irUrls[0] + "</code>");
  lines.push("");
  lines.push("💡 <i>در v2rayNG و Hiddify «بروزرسانی اشتراک» را بزنید. برای بسته‌های سبک ۵۰تایی از دکمه‌های زیر استفاده کنید.</i>");
  if (input.generated_at) {
    const utc = new Date(input.generated_at * 1000).toISOString().slice(11, 16) + " UTC";
    const tehran = new Date((input.generated_at + 12600) * 1000).toISOString().slice(11, 16);
    lines.push("🕒 " + tehran + " به وقت تهران (" + utc + ")");
  }
  return lines.join("\n");
}

export function armour(uris) {
  const plain = (uris || []).filter(Boolean).join("\n");
  return { body: b64encodeUtf8(plain), plain, count: (uris || []).length };
}