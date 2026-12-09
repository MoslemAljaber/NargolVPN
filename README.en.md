<div align="center">

# 🌐 NargolVPN

**Free, Xray-verified V2Ray subscriptions — harvested, tested, and published every hour**

[![English](https://img.shields.io/badge/Language-English-0ea5e9?style=for-the-badge)](README.en.md)
[![Persian](https://img.shields.io/badge/Language-Persian-334155?style=for-the-badge)](README.md)

[![Protocols](https://img.shields.io/badge/Protocols-VLESS%20%C2%B7%20VMess%20%C2%B7%20Trojan%20%C2%B7%20SS-22c55e?style=flat-square)](#protocols)
[![Engine](https://img.shields.io/badge/Engine-Xray--core%20Real%20Tunnel-6366f1?style=flat-square)](#features)
[![Stack](https://img.shields.io/badge/Stack-Cloudflare%20Workers%20%2B%20D1%20%2B%20Actions-f59e0b?style=flat-square)](#architecture)
[![License](https://img.shields.io/badge/License-MIT-64748b?style=flat-square)](LICENSE)

<br>

[📡 Subscriptions](#subs) ·
[🪞 Mirrors](#mirrors) ·
[✨ Features](#features) ·
[📱 Quick Connect](#connect) ·
[🚀 Self-Hosting](#deploy)

</div>

---

**NargolVPN** is a zero-cost, automated proxy collector and verifier. Every hour it scrapes **16 public Telegram channels** and **19 GitHub feeds**, boots real **Xray-core** tunnels to verify actual connectivity and latency, retires dead nodes on the next pass, and publishes curated subscriptions across Cloudflare Workers, GitHub mirrors, and Telegram.

> 📌 **Two ways to use this repository:** grab one of the live subscription links in **Part 1**, or follow **Part 2** to deploy your own private instance in 10 minutes on free tiers.

---

<a id="subs"></a>

## 📡 Live Subscription Links

Import any link below directly into your VPN client, or open it in a browser:

| Type & Purpose | Direct Subscription URL |
| --- | --- |
| 🌍 **Global — Full (Recommended)**<br>Up to 200 healthy configs with balanced protocol & country mix | [`https://vpnbot.iamstarboy83.workers.dev/sub/global`](https://vpnbot.iamstarboy83.workers.dev/sub/global) |
| ✂️ **Global — 50-Config Chunks**<br>Same pool split into lighter chunks (`global1` … `global4`) for mobile devices | [`https://vpnbot.iamstarboy83.workers.dev/sub/global1`](https://vpnbot.iamstarboy83.workers.dev/sub/global1) |
| 🇮🇷 **Iran-Oriented**<br>Up to 120 configs prioritizing `Reality / TLS / CDN` (`ir1` … `ir3`) | [`https://vpnbot.iamstarboy83.workers.dev/sub/ir`](https://vpnbot.iamstarboy83.workers.dev/sub/ir) |
| 📦 **All Alive Pool**<br>Every verified config up to 200 entries (`all1` … `all4`) | [`https://vpnbot.iamstarboy83.workers.dev/sub/all`](https://vpnbot.iamstarboy83.workers.dev/sub/all) |

> 💡 **One URL, two modes:**
> - **In a browser:** opens an interactive web page with search, protocol/country filters, live latency badges, chunk navigation, and one-click copy.
> - **In a VPN client:** returns the standard Base64 subscription payload for `v2rayNG`, `Hiddify`, `NekoBox`, or `Clash`.
> - **Explicit override:** append `?format=raw`, `?format=html`, or `/plain` (e.g. `/sub/global/plain`).

---

<a id="mirrors"></a>

## 🪞 Iran-Friendly Mirrors (No `workers.dev`)

Because `*.workers.dev` can be throttled or blocked on some Iranian ISPs, every publish mirrors Base64 files directly to GitHub and jsDelivr CDN:

| Mirror | Direct Subscription URL (Base64) |
| --- | --- |
| 🐙 **GitHub Raw — Global**<br>Always up to date, zero CDN cache lag | [`https://raw.githubusercontent.com/mjpax1383/NargolVPN/main/subs/global.txt`](https://raw.githubusercontent.com/mjpax1383/NargolVPN/main/subs/global.txt) |
| 🐙 **GitHub Raw — Iran**<br>Iran-oriented list on GitHub | [`https://raw.githubusercontent.com/mjpax1383/NargolVPN/main/subs/ir.txt`](https://raw.githubusercontent.com/mjpax1383/NargolVPN/main/subs/ir.txt) |
| 🐙 **GitHub Raw — All**<br>Full alive pool | [`https://raw.githubusercontent.com/mjpax1383/NargolVPN/main/subs/all.txt`](https://raw.githubusercontent.com/mjpax1383/NargolVPN/main/subs/all.txt) |
| ⚡ **jsDelivr CDN — Global**<br>Fast CDN edge inside Iran (multi-hour cache) | [`https://cdn.jsdelivr.net/gh/mjpax1383/NargolVPN@main/subs/global.txt`](https://cdn.jsdelivr.net/gh/mjpax1383/NargolVPN@main/subs/global.txt) |
| ⚡ **jsDelivr CDN — Iran**<br>Fast CDN mirror for Iran list | [`https://cdn.jsdelivr.net/gh/mjpax1383/NargolVPN@main/subs/ir.txt`](https://cdn.jsdelivr.net/gh/mjpax1383/NargolVPN@main/subs/ir.txt) |

Machine-readable endpoints: [`/api/info`](https://vpnbot.iamstarboy83.workers.dev/api/info) · [`/api/configs`](https://vpnbot.iamstarboy83.workers.dev/api/configs) · [`/health`](https://vpnbot.iamstarboy83.workers.dev/health) · [`subs/README.md`](subs/README.md)

---

<a id="features"></a>

## ✨ Features & How It Works

### 🧪 Why the Checks Are Real

Instead of unreliable TCP pings, the Python tester spawns **Xray-core** locally, routes an actual HTTP probe through each tunnel, and records real round-trip latency:

- **Dead servers are evicted fast:** Every hourly run retests existing survivors first (oldest-checked first) and removes failures immediately.
- **Zero wasted probe budget:** Failed configs stay in a cached 36h `seen` store so hourly test slots go toward fresh discoveries.

### 🧩 Smart Protocol Mix, Stable Naming & Geo Diversity

- **🏷️ Deterministic branding (`NargolVPN|4821|🇩🇪`):** The 4-digit ID comes from the config's SHA-256 hash so client entries stay stable across hourly updates, paired with the server's GeoIP flag.
- **⏱ Timestamp status entry:** Every subscription starts with a dummy non-routable entry (`NargolVPN | ⏱ YYYY-MM-DD HH:MM UTC`) so you can verify freshness directly inside your client without inflating server counts.
- **⚖️ Anti-Shadowsocks weighting:** Public feeds are saturated with SS. Outputs cap `SS` at **15%** and `Trojan` at **20%**, allocate **75%** of fresh test slots to `VLESS`/`VMess`, and distribute protocols evenly across every 50-config chunk via smooth weighted round-robin (**SWRR**).
- **🌍 Country diversity:** At most **8 servers per country** are picked so one region never crowds out the list.
- **🇮🇷 Iran vantage support:** Uses real inside-Iran results whenever a `--vantage ir` node reports; otherwise falls back to `iran_fit()` scoring (Reality/TLS, CDN ports, WS/gRPC, domain SNI) and labels the feed transparently.

<a id="protocols"></a>

### 🛡️ Protocol Support

| Protocol | Status | Notes |
| --- | --- | --- |
| **VLESS** (TLS / Reality / WS / gRPC / XHTTP) | ✅ Supported | Top priority for testing & publishing |
| **VMess** | ✅ Supported | Verified through Xray, high priority |
| **Trojan** | ✅ Supported | Verified through Xray, capped at 20% share |
| **Shadowsocks** | ✅ Supported | Verified through Xray, capped at 15% share |
| **Hysteria2 / TUIC / WireGuard / MTProto** | ❌ Not supported | Ignored during parsing (requires sing-box / MTProto client) |

---

<a id="connect"></a>

## 📱 Quick Start for Users

| Platform | Recommended Clients |
| --- | --- |
| 🤖 **Android** | **v2rayNG** · **Hiddify** · **NekoBox** |
| 🍎 **iOS / iPadOS** | **Streisand** · **V2Box** · **Shadowrocket** |
| 💻 **Desktop** | **v2rayN** · **Hiddify** · **Nekoray** |

1. Copy `https://vpnbot.iamstarboy83.workers.dev/sub/global` (or a GitHub Raw mirror inside Iran).
2. Add it as a **Subscription** in your client (**Import from Clipboard**).
3. Enable auto-update every **1–2 hours** and run a **Real Delay** check before picking a node.

---

<a id="deploy"></a>

# 🛠️ Part 2: Self-Hosting (Free Tier)

Run your own private instance with your own brand, Telegram channel, and domain at **$0/month**.

<a id="architecture"></a>

## 🏗️ Three-Layer Architecture

```text
  ┌────────────── GitHub Actions (Free VM, Runs Hourly) ──────────────┐
  │  16 TG channels + 19 feeds ─▶ Xray-core ─▶ Score/GeoIP ─▶ HMAC API │
  └──────────────────────────────────┬────────────────────────────────┘
                                     │ POST /api/ingest & /api/publish
                      ┌──────────────▼───────────────┐
   Cron (*/15 min) ──▶│  Cloudflare Worker + D1 DB   │──▶ Telegram Channel
                      │  (10ms CPU · Survivors only) │──▶ GitHub subs/*.txt
                      └──────────────▲───────────────┘
                                     │ Optional: GET /api/claim
  ┌──────────────────────────────────┴────────────────────────────────┐
  │  Optional Iran Node (Termux/VPS) ─▶ Xray ─▶ POST /api/ingest (ir) │
  └───────────────────────────────────────────────────────────────────┘
```

- **Why keep Xray out of Cloudflare Workers?** Workers run inside V8 isolates with a 10 ms CPU ceiling and cannot spawn native binaries or raw sockets. GitHub Actions handles heavy scraping/probing, while the Worker acts as a lightweight storage, cron, and delivery layer.
- **Lean D1 writes:** Only configs that pass at least once are stored (no write-only history table, only one secondary index, bounded pruning), keeping usage around **~16k row writes/day** against the **100k/day** free cap.

| Component | Platform | Free Tier Budget |
| --- | --- | --- |
| Cron, API, D1 storage, Telegram | Cloudflare Workers + D1 | 100k req/day · 100k D1 writes/day · 10ms CPU |
| Scraping & Xray-core probing | GitHub Actions | Unlimited minutes on **Public** repos |
| Web dashboard (optional) | Cloudflare Pages | 500 builds/month · unlimited bandwidth |
| Channel digest | Telegram Bot API | Free |

---

## 🚀 Deploy Your Own in 10 Minutes

> ⚠️ **Two rules before starting:**
> 1. Keep your repository **Public** so GitHub Actions minutes stay unlimited (Private repos cap at 2,000 min/month).
> 2. Never commit your live `worker/wrangler.toml` (already listed in `.gitignore`). Copy from `worker/wrangler.example.toml`.

### 1. Clone & Generate Shared HMAC Secret

```bash
git clone https://github.com/mjpax1383/NargolVPN.git vpnbot
cd vpnbot
python scripts/gen_secret.py --write
```

Save the printed 64-character hex key — it secures communication between the tester and your Worker.

### 2. Create D1 Database & Deploy Worker

```bash
cd worker
npm install
cp wrangler.example.toml wrangler.toml
npx wrangler login
npx wrangler d1 create vpnbot
```

Paste the returned `database_id` and your `GITHUB_REPO` (`owner/repo`) into your local `worker/wrangler.toml`, then apply migrations, upload secrets, and deploy:

```bash
npx wrangler d1 migrations apply vpnbot --remote

npx wrangler secret put TESTER_SECRET
npx wrangler secret put TELEGRAM_BOT_TOKEN
npx wrangler secret put TELEGRAM_CHAT_ID
npx wrangler secret put GITHUB_TOKEN
npx wrangler secret put WORKFLOW_FILE    # hourly.yml

npx wrangler deploy
```

> 💡 `GITHUB_TOKEN` should be a Fine-grained PAT scoped to your repository with **Contents: Read & write** and **Actions: Read & write**. Telegram secrets can be skipped if you only want subscriptions.

### 3. Configure GitHub Actions Secrets

In GitHub → **Settings → Secrets and variables → Actions**, add:

- `WORKER_URL` → `https://vpnbot.<your-subdomain>.workers.dev`
- `TESTER_SECRET` → the 64-char hex secret from step 1

Trigger **Actions → `hourly-digest` → Run workflow** once to populate the first set of subscriptions.

<details>
<summary><b>⚙️ Optional: Cloudflare Pages Dashboard & Inside-Iran Probe Node</b></summary>

<br>

**Cloudflare Pages (`site/`):** Connect your repo in Cloudflare **Workers & Pages → Create → Pages** with an empty build command and `site` as the output directory. Set `apiBase` in `site/config.js`, set `SITE_URL` in your local `worker/wrangler.toml`, and run `npx wrangler deploy`.

**Inside-Iran probe (`--vantage ir`):** Run on any Android device (Termux) or VPS located inside Iran:

```bash
python tester/agent.py loop \
  --worker https://vpnbot.YOUR-SUBDOMAIN.workers.dev \
  --secret <YOUR_TESTER_SECRET> \
  --vantage ir \
  --interval 45
```

</details>

---

## 🧪 Manual Testing Commands

```bash
# Offline parser & Xray config generation self-check
python tester/agent.py selftest

# Local dry run (collect + Xray test without publishing)
python tester/agent.py run --dry-run --max-new 20 --workers 16

# Check which sources in tester/sources.json still return links
python tester/agent.py sources
```

---

## 📂 Repository Layout & Docs

| Path | Description |
| --- | --- |
| `worker/` | Cloudflare Worker, D1 storage, sub page renderer, Telegram & GitHub publishers (`wrangler.example.toml` included) |
| `tester/` | Python scraper, Xray-core runner, GeoIP resolver, scoring & SWRR mixer |
| `site/` | Static live-status dashboard for Cloudflare Pages |
| `subs/` | Auto-mirrored Base64 subscription files |
| `.github/workflows/` | Hourly tester (`hourly.yml`) & source health checker (`probe-sources.yml`) |
| `scripts/` | HMAC secret generator (`gen_secret.py`) |

- 📘 [`docs/DEPLOY.md`](docs/DEPLOY.md) — Step-by-step deployment guide (Persian)
- 🏛️ [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — Data flow, D1 schema & scoring formula (Persian)
- 💸 [`docs/FREE-TIERS.md`](docs/FREE-TIERS.md) — Free-tier limits & D1 write budget math (Persian)
- 📡 [`docs/SOURCES.md`](docs/SOURCES.md) — Managing feed sources (Persian)
- 🔧 [`docs/TROUBLESHOOTING.md`](docs/TROUBLESHOOTING.md) — Common issues & fixes (Persian)

---

> ⚠️ **Disclaimer:** Configs are aggregated and verified automatically from public feeds; uptime of individual third-party proxies is not guaranteed. Review local regulations before hosting public mirrors.

Released under the [MIT License](LICENSE).
