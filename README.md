<div align="center">

# 🌐 NargolVPN

**کانفیگ‌های رایگان و تست‌شدهٔ V2Ray — جمع‌آوری، راستی‌آزمایی و انتشار خودکار هر ساعت**

[![Persian](https://img.shields.io/badge/Language-Persian-0ea5e9?style=for-the-badge)](README.md)
[![English](https://img.shields.io/badge/Language-English-334155?style=for-the-badge)](README.en.md)

[![Protocols](https://img.shields.io/badge/Protocols-VLESS%20%C2%B7%20VMess%20%C2%B7%20Trojan%20%C2%B7%20SS-22c55e?style=flat-square)](#protocols)
[![Engine](https://img.shields.io/badge/Engine-Xray--core%20Real%20Tunnel-6366f1?style=flat-square)](#features)
[![Stack](https://img.shields.io/badge/Stack-Cloudflare%20Workers%20%2B%20D1%20%2B%20Actions-f59e0b?style=flat-square)](#architecture)
[![License](https://img.shields.io/badge/License-MIT-64748b?style=flat-square)](LICENSE)

<br>

[📡 لینک‌های ساب](#subs) ·
[🪞 آینه‌های ایران](#mirrors) ·
[✨ امکانات](#features) ·
[📱 راهنمای اتصال](#connect) ·
[🚀 راه‌اندازی شخصی](#deploy)

</div>

---

<div dir="rtl">

**NargolVPN** یک سامانهٔ کاملاً خودکار و رایگان است که هر ساعت کانفیگ‌های عمومی را از **۱۶ کانال تلگرام** و **۱۹ منبع گیت‌هاب** جمع‌آوری می‌کند، هر کدام را داخل یک **هستهٔ واقعی Xray** بالا می‌آورد و سرعت و اتصال واقعی آن‌ها را می‌سنجد، سرورهای خراب را حذف می‌کند و خروجی آماده را در لینک‌های اشتراک (Subscription)، گیت‌هاب و تلگرام منتشر می‌کند.

> 📌 **دو کاربرد در یک مخزن:** اگر فقط دنبال **لینک ساب آماده** هستید از **بخش اول** استفاده کنید؛ اگر می‌خواهید **ربات و سرور ساب شخصی** خودتان را رایگان بالا بیاورید به **بخش دوم** بروید.

---

<a id="subs"></a>

## 📡 لینک‌های ساب زنده

لینک دلخواه را مستقیم داخل اپلیکیشن VPN اضافه کنید یا در مرورگر باز کنید:

<table dir="rtl">
  <thead>
    <tr>
      <th>نوع ساب و کاربرد</th>
      <th>لینک مستقیم</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>🌍 <b>جهانی — کامل (پیشنهادی)</b><br>تا ۲۰۰ سرور سالم با بهترین ترکیب کشور و پروتکل</td>
      <td dir="ltr"><a href="https://vpnbot.iamstarboy83.workers.dev/sub/global"><code>https://vpnbot.iamstarboy83.workers.dev/sub/global</code></a></td>
    </tr>
    <tr>
      <td>✂️ <b>جهانی — بخش‌بندی ۵۰تایی</b><br>همان لیست بالا در ۴ بخش سبک‌تر برای گوشی‌های ضعیف‌تر (<span dir="ltr"><code>global1</code></span> تا <span dir="ltr"><code>global4</code></span>)</td>
      <td dir="ltr"><a href="https://vpnbot.iamstarboy83.workers.dev/sub/global1"><code>https://vpnbot.iamstarboy83.workers.dev/sub/global1</code></a></td>
    </tr>
    <tr>
      <td>🇮🇷 <b>مناسب داخل ایران</b><br>تا ۱۲۰ سرور با اولویت <span dir="ltr"><code>Reality / TLS / CDN</code></span> (بخش‌ها: <span dir="ltr"><code>ir1</code></span> تا <span dir="ltr"><code>ir3</code></span>)</td>
      <td dir="ltr"><a href="https://vpnbot.iamstarboy83.workers.dev/sub/ir"><code>https://vpnbot.iamstarboy83.workers.dev/sub/ir</code></a></td>
    </tr>
    <tr>
      <td>📦 <b>همهٔ سرورهای زنده</b><br>کل استخر سالم تا ۲۰۰ سرور بدون فیلتر اضافی (بخش‌ها: <span dir="ltr"><code>all1</code></span> تا <span dir="ltr"><code>all4</code></span>)</td>
      <td dir="ltr"><a href="https://vpnbot.iamstarboy83.workers.dev/sub/all"><code>https://vpnbot.iamstarboy83.workers.dev/sub/all</code></a></td>
    </tr>
  </tbody>
</table>

> 💡 **یک لینک، دو رفتار هوشمند:**
> - **در مرورگر:** با باز کردن هر لینک بالا، یک صفحهٔ گرافیکی با جستجو، فیلتر پروتکل و کشور، تاخیر زنده و کپی تکی باز می‌شود.
> - **در کلاینت VPN:** با وارد کردن همان لینک در <span dir="ltr"><code>v2rayNG</code></span>، <span dir="ltr"><code>Hiddify</code></span>، <span dir="ltr"><code>NekoBox</code></span> یا <span dir="ltr"><code>Clash</code></span>، فایل استاندارد Base64 دریافت می‌شود.
> - **حالت دستی:** با افزودن <span dir="ltr"><code>?format=raw</code></span>، <span dir="ltr"><code>?format=html</code></span> یا مسیر <span dir="ltr"><code>/plain</code></span> (مثلاً <span dir="ltr"><code>/sub/global/plain</code></span>) خروجی را دقیقاً انتخاب کنید.

---

<a id="mirrors"></a>

## 🪞 آینه‌های دسترسی از ایران (بدون دامنهٔ Workers)

اگر آدرس <span dir="ltr"><code>*.workers.dev</code></span> روی اینترنت شما کند یا مسدود است، از آینه‌های مستقیم گیت‌هاب یا CDN استفاده کنید:

<table dir="rtl">
  <thead>
    <tr>
      <th>آینه</th>
      <th>لینک مستقیم ساب (Base64)</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>🐙 <b>GitHub Raw — جهانی</b><br>همیشه تازه، بدون تاخیر کش</td>
      <td dir="ltr"><a href="https://raw.githubusercontent.com/mjpax1383/NargolVPN/main/subs/global.txt"><code>https://raw.githubusercontent.com/mjpax1383/NargolVPN/main/subs/global.txt</code></a></td>
    </tr>
    <tr>
      <td>🐙 <b>GitHub Raw — ایران</b><br>نسخهٔ مخصوص ایران روی گیت‌هاب</td>
      <td dir="ltr"><a href="https://raw.githubusercontent.com/mjpax1383/NargolVPN/main/subs/ir.txt"><code>https://raw.githubusercontent.com/mjpax1383/NargolVPN/main/subs/ir.txt</code></a></td>
    </tr>
    <tr>
      <td>🐙 <b>GitHub Raw — کامل</b><br>همهٔ سرورهای زنده</td>
      <td dir="ltr"><a href="https://raw.githubusercontent.com/mjpax1383/NargolVPN/main/subs/all.txt"><code>https://raw.githubusercontent.com/mjpax1383/NargolVPN/main/subs/all.txt</code></a></td>
    </tr>
    <tr>
      <td>⚡ <b>jsDelivr CDN — جهانی</b><br>پرشتاب روی اینترنت ایران (کش چندساعته)</td>
      <td dir="ltr"><a href="https://cdn.jsdelivr.net/gh/mjpax1383/NargolVPN@main/subs/global.txt"><code>https://cdn.jsdelivr.net/gh/mjpax1383/NargolVPN@main/subs/global.txt</code></a></td>
    </tr>
    <tr>
      <td>⚡ <b>jsDelivr CDN — ایران</b><br>آینهٔ CDN نسخهٔ ایران</td>
      <td dir="ltr"><a href="https://cdn.jsdelivr.net/gh/mjpax1383/NargolVPN@main/subs/ir.txt"><code>https://cdn.jsdelivr.net/gh/mjpax1383/NargolVPN@main/subs/ir.txt</code></a></td>
    </tr>
  </tbody>
</table>

مسیرهای کمکی: [وضعیت کل ساب‌ها (JSON)](https://vpnbot.iamstarboy83.workers.dev/api/info) · [برترین سرورها (JSON)](https://vpnbot.iamstarboy83.workers.dev/api/configs) · [سلامت سرویس](https://vpnbot.iamstarboy83.workers.dev/health) · [فهرست آینه‌ها در مخزن](subs/README.md)

---

<a id="features"></a>

## ✨ امکانات و روش کار

### 🧪 چرا تست‌ها واقعی هستند؟

بسیاری از ربات‌ها فقط پورت TCP را پینگ می‌گیرند؛ این روش سرورهای فیک یا مسدودشده را تشخیص نمی‌دهد. در این پروژه:

- **تست واقعی تونل:** برای هر کانفیگ یک پروسهٔ **Xray-core** اجرا می‌شود و یک درخواست HTTP واقعی از داخل تونل عبور داده می‌شود تا هم کارکرد واقعی و هم تاخیر واقعی (Latency) ثبت شود.
- **بازبینی مداوم سرورهای قبلی:** در هر اجرای ساعتی، اول سرورهای لیست فعلی (قدیمی‌ترین تست‌ها اول) دوباره بررسی می‌شوند و هر سروری که از کار افتاده باشد فوراً از ساب حذف می‌شود.
- **جلوگیری از تست تکراری:** کانفیگ‌های ردشده برای ۳۶ ساعت در کش محلی <span dir="ltr"><code>seen</code></span> می‌مانند تا ظرفیت تست صرف سرورهای تازه شود.

### 🧩 ترکیب هوشمند، نام‌گذاری ثابت و تنوع کشور

- **🏷️ نام ثابت با پرچم کشور:** هر کانفیگ به شکل <span dir="ltr"><code>NargolVPN|4821|🇩🇪</code></span> نام‌گذاری می‌شود. عدد ۴رقمی از هش شناسهٔ سرور ساخته می‌شود؛ بنابراین با بروزرسانی‌های ساعتی عوض نمی‌شود و کلاینت شما سرورهای تکراری نمی‌سازد.
- **⏱ سرور نمایشی آخرین آپدیت:** اولین خط هر ساب یک ورودی نمایشی به شکل <span dir="ltr"><code>NargolVPN | ⏱ 2026-12-09 12:46 UTC</code></span> است تا زمان تازه‌سازی را داخل خود اپ ببینید (این خط به شبکه وصل نمی‌شود و جزو ظرفیت سرورها حساب نمی‌شود).
- **⚖️ کنترل سهم Shadowsocks:** چون کانال‌های عمومی پر از Shadowsocks هستند، سهم <span dir="ltr"><code>SS</code></span> حداکثر **۱۵٪** و <span dir="ltr"><code>Trojan</code></span> حداکثر **۲۰٪** نگه داشته می‌شود و **۷۵٪** سهمیهٔ تست سرورهای جدید به <span dir="ltr"><code>VLESS</code></span> و <span dir="ltr"><code>VMess</code></span> می‌رسد. الگوریتم **SWRR** پروتکل‌ها را یکنواخت در کل لیست و تک‌تک بخش‌های ۵۰تایی پخش می‌کند.
- **🌍 تنوع کشورها:** از IP واقعی سرور کشور آن گرفته می‌شود و از هر کشور حداکثر **۸ سرور** انتخاب می‌شود تا لیست تک‌کشوره نشود.
- **🇮🇷 منطق ساب ایران:** اگر تستر از داخل ایران (<span dir="ltr"><code>--vantage ir</code></span>) اجرا شده باشد، لیست بر اساس تست واقعی ایران چیده می‌شود؛ در غیر این صورت امتیازدهی هوشمند <span dir="ltr"><code>iran_fit</code></span> سرورهای دارای <span dir="ltr"><code>Reality / TLS</code></span>، پورت‌های CDN و انتقال <span dir="ltr"><code>WS / gRPC</code></span> را گلچین می‌کند و بالای صفحهٔ ساب هم این موضوع را شفاف نشان می‌دهد.

<a id="protocols"></a>

### 🛡️ پوشش پروتکل‌ها

<table dir="rtl">
  <thead>
    <tr>
      <th>پروتکل</th>
      <th>وضعیت</th>
      <th>توضیح</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td dir="ltr"><b>VLESS</b> (TLS / Reality / WS / gRPC / XHTTP)</td>
      <td>✅ پشتیبانی کامل</td>
      <td>اولویت اصلی تست و انتشار</td>
    </tr>
    <tr>
      <td dir="ltr"><b>VMess</b></td>
      <td>✅ پشتیبانی کامل</td>
      <td>تست واقعی با Xray و اولویت بالا</td>
    </tr>
    <tr>
      <td dir="ltr"><b>Trojan</b></td>
      <td>✅ پشتیبانی کامل</td>
      <td>تست واقعی با سقف ۲۰٪ سهمیه</td>
    </tr>
    <tr>
      <td dir="ltr"><b>Shadowsocks</b></td>
      <td>✅ پشتیبانی کامل</td>
      <td>تست واقعی با سقف ۱۵٪ سهمیه</td>
    </tr>
    <tr>
      <td dir="ltr"><b>Hysteria2 / TUIC / WireGuard / MTProto</b></td>
      <td>❌ بدون پشتیبانی</td>
      <td>در تستر فعلی Xray پشتیبانی نمی‌شوند و هنگام پارس نادیده گرفته می‌شوند</td>
    </tr>
  </tbody>
</table>

---

<a id="connect"></a>

## 📱 راهنمای سریع اتصال

<table dir="rtl">
  <thead>
    <tr>
      <th>سیستم‌عامل</th>
      <th>اپلیکیشن‌های پیشنهادی</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>🤖 <b>اندروید</b></td>
      <td dir="ltr"><b>v2rayNG</b> · <b>Hiddify</b> · <b>NekoBox</b></td>
    </tr>
    <tr>
      <td>🍎 <b>آیفون / آیپد (iOS)</b></td>
      <td dir="ltr"><b>Streisand</b> · <b>V2Box</b> · <b>Shadowrocket</b></td>
    </tr>
    <tr>
      <td>💻 <b>ویندوز / مک / لینوکس</b></td>
      <td dir="ltr"><b>v2rayN</b> · <b>Hiddify</b> · <b>Nekoray</b></td>
    </tr>
  </tbody>
</table>

1. لینک <span dir="ltr"><code>/sub/global</code></span> یا آینهٔ گیت‌هاب <span dir="ltr"><code>subs/global.txt</code></span> (برای داخل ایران <span dir="ltr"><code>subs/ir.txt</code></span>) را کپی کنید.
2. در اپلیکیشن وارد بخش **Subscription / اشتراک** شوید و گزینهٔ **Import from Clipboard** را بزنید.
3. بروزرسانی خودکار اشتراک را روی هر **۱ تا ۲ ساعت** بگذارید و قبل از انتخاب سرور، یک‌بار **Real Delay / تست تاخیر واقعی** بگیرید.

---

<a id="deploy"></a>

# 🛠️ بخش دوم: راه‌اندازی شخصی (کاملاً رایگان)

می‌توانید نسخهٔ مستقل خودتان را با نام برند، کانال تلگرام و دامنهٔ شخصی بدون خرید سرور و با هزینهٔ **صفر** راه‌اندازی کنید.

<a id="architecture"></a>

## 🏗️ معماری سه‌لایه

</div>

<div dir="ltr">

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

</div>

<div dir="rtl">

- **چرا تست‌ها در GitHub Actions انجام می‌شوند؟** Cloudflare Worker داخل ایزولهٔ V8 با سقف ۱۰ میلی‌ثانیه CPU اجرا می‌شود و نمی‌تواند باینری Xray اجرا کند؛ بنابراین جمع‌آوری و تست در GitHub Actions (رایگان برای ریپوهای Public) انجام می‌شود و Worker نقش ذخیره، زمان‌بندی و تحویل ساب را دارد.
- **مصرف حداقلی D1:** دیتابیس D1 فقط کانفیگ‌های سالم را نگه می‌دارد (بدون جدول تاریخچه و بدون ذخیرهٔ کانفیگ‌های مرده، با فقط یک ایندکس اصلی)؛ مصرف روزانه حدود **۱۶٬۰۰۰** نوشتن در برابر سقف رایگان **۱۰۰٬۰۰۰** است.

<table dir="rtl">
  <thead>
    <tr>
      <th>بخش</th>
      <th>سرویس</th>
      <th>سقف پلن رایگان</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>تایمر، API، دیتابیس و ارسال تلگرام</td>
      <td>Cloudflare Workers + D1</td>
      <td>۱۰۰هزار درخواست/روز · ۱۰۰هزار نوشتن D1/روز · ۱۰ms CPU</td>
    </tr>
    <tr>
      <td>جمع‌آوری و تست واقعی Xray</td>
      <td>GitHub Actions</td>
      <td>نامحدود برای ریپوی Public</td>
    </tr>
    <tr>
      <td>سایت داشبورد (اختیاری)</td>
      <td>Cloudflare Pages</td>
      <td>۵۰۰ بیلد/ماه (پهنای باند نامحدود)</td>
    </tr>
    <tr>
      <td>انتشار خودکار در کانال</td>
      <td>Telegram Bot API</td>
      <td>رایگان</td>
    </tr>
  </tbody>
</table>

---

## 🚀 راه‌اندازی قدم‌به‌قدم در ۱۰ دقیقه

> ⚠️ **دو نکتهٔ مهم قبل از شروع:**
> - مخزن گیت‌هاب خود را **Public** بگذارید تا دقایق GitHub Actions نامحدود بماند (در مخازن Private سهمیه فقط ۲۰۰۰ دقیقه در ماه است).
> - فایل واقعی <span dir="ltr"><code>worker/wrangler.toml</code></span> در <span dir="ltr"><code>.gitignore</code></span> قرار دارد؛ هرگز آن را کامیت نکنید و همیشه از <span dir="ltr"><code>worker/wrangler.example.toml</code></span> کپی بگیرید.

### ۱. دریافت کد و ساخت کلید مشترک (HMAC)

</div>

<div dir="ltr">

```bash
git clone https://github.com/mjpax1383/NargolVPN.git vpnbot
cd vpnbot
python scripts/gen_secret.py --write
```

</div>

<div dir="rtl">

کلید ۶۴ کاراکتری چاپ‌شده در خروجی را ذخیره کنید؛ تستر و Worker با همین کلید درخواست‌ها را امضا و تایید می‌کنند.

### ۲. ساخت دیتابیس D1 و دیپلوی Worker

</div>

<div dir="ltr">

```bash
cd worker
npm install
cp wrangler.example.toml wrangler.toml
npx wrangler login
npx wrangler d1 create vpnbot
```

</div>

<div dir="rtl">

شناسهٔ <span dir="ltr"><code>database_id</code></span> چاپ‌شده و نام مخزن خودتان (<span dir="ltr"><code>GITHUB_REPO</code></span>) را در فایل محلی <span dir="ltr"><code>worker/wrangler.toml</code></span> قرار دهید، سپس مایگریشن، رمزها و دیپلوی را اجرا کنید:

</div>

<div dir="ltr">

```bash
npx wrangler d1 migrations apply vpnbot --remote

npx wrangler secret put TESTER_SECRET
npx wrangler secret put TELEGRAM_BOT_TOKEN
npx wrangler secret put TELEGRAM_CHAT_ID
npx wrangler secret put GITHUB_TOKEN
npx wrangler secret put WORKFLOW_FILE    # hourly.yml

npx wrangler deploy
```

</div>

<div dir="rtl">

> 💡 برای <span dir="ltr"><code>GITHUB_TOKEN</code></span> یک Fine-grained PAT با دسترسی **Contents: Read & write** و **Actions: Read & write** روی همان مخزن بسازید. اگر بات تلگرام نمی‌خواهید، ثبت متغیرهای تلگرام اختیاری است.

### ۳. اتصال GitHub Actions و اولین اجرا

در گیت‌هاب وارد بخش <span dir="ltr"><code>Settings / Secrets and variables / Actions</code></span> شوید و این دو مقدار را ثبت کنید:

- متغیر <span dir="ltr"><code>WORKER_URL</code></span> ← آدرس Worker (مثل <span dir="ltr"><code>https://vpnbot.example.workers.dev</code></span>)
- متغیر <span dir="ltr"><code>TESTER_SECRET</code></span> ← همان کلید ۶۴ کاراکتری مرحلهٔ ۱

سپس از تب <span dir="ltr"><code>Actions / hourly-digest / Run workflow</code></span> اولین اجرا را بزنید.

<details>
<summary><b>⚙️ راه‌اندازی اختیاری سایت (Cloudflare Pages) و نود تست داخل ایران (Termux)</b></summary>

<br>

**سایت (<span dir="ltr"><code>site/</code></span>):** در Cloudflare بخش **Workers & Pages → Create → Pages** مخزن را متصل کنید، <span dir="ltr"><code>Build command</code></span> را خالی و <span dir="ltr"><code>Build output directory</code></span> را روی <span dir="ltr"><code>site</code></span> بگذارید. آدرس Worker را در <span dir="ltr"><code>site/config.js</code></span> و آدرس سایت را در متغیر <span dir="ltr"><code>SITE_URL</code></span> داخل <span dir="ltr"><code>worker/wrangler.toml</code></span> بگذارید و دوباره <span dir="ltr"><code>npx wrangler deploy</code></span> بزنید.

**نود تست داخل ایران (<span dir="ltr"><code>--vantage ir</code></span>):** روی یک گوشی اندرویدی (Termux) یا سرور داخل ایران اجرا کنید:

<div dir="ltr">

```bash
python tester/agent.py loop \
  --worker https://vpnbot.YOUR-SUBDOMAIN.workers.dev \
  --secret <YOUR_TESTER_SECRET> \
  --vantage ir \
  --interval 45
```

</div>

</details>

---

## 🧪 دستورات تست و دیباگ دستی

</div>

<div dir="ltr">

```bash
# Offline parser & Xray config generation self-check
python tester/agent.py selftest

# Local dry run (collect + Xray test without publishing)
python tester/agent.py run --dry-run --max-new 20 --workers 16

# Check which sources in tester/sources.json still return links
python tester/agent.py sources
```

</div>

<div dir="rtl">

---

## 📂 ساختار مخزن و مستندات تکمیلی

<table dir="rtl">
  <thead>
    <tr>
      <th>مسیر</th>
      <th>توضیح</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td dir="ltr"><code>worker/</code></td>
      <td>کد Cloudflare Worker، لایهٔ D1، صفحهٔ گرافیکی ساب و ارسال تلگرام/گیت‌هاب (به همراه <span dir="ltr"><code>wrangler.example.toml</code></span>)</td>
    </tr>
    <tr>
      <td dir="ltr"><code>tester/</code></td>
      <td>جمع‌آوری منابع، تست Xray، GeoIP، امتیازدهی و ترکیب ساب‌ها</td>
    </tr>
    <tr>
      <td dir="ltr"><code>site/</code></td>
      <td>سایت استاتیک داشبورد برای Cloudflare Pages</td>
    </tr>
    <tr>
      <td dir="ltr"><code>subs/</code></td>
      <td>آینهٔ خودکار ساب‌ها روی گیت‌هاب</td>
    </tr>
    <tr>
      <td dir="ltr"><code>.github/workflows/</code></td>
      <td>اجرای ساعتی (<span dir="ltr"><code>hourly.yml</code></span>) و بررسی سلامت منابع (<span dir="ltr"><code>probe-sources.yml</code></span>)</td>
    </tr>
    <tr>
      <td dir="ltr"><code>scripts/</code></td>
      <td>ابزار ساخت کلید HMAC (<span dir="ltr"><code>gen_secret.py</code></span>)</td>
    </tr>
  </tbody>
</table>

<table dir="rtl">
  <thead>
    <tr>
      <th>مستند</th>
      <th>موضوع</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td dir="ltr">📘 <a href="docs/DEPLOY.md"><code>docs/DEPLOY.md</code></a></td>
      <td>راهنمای نصب قدم‌به‌قدم و کامل</td>
    </tr>
    <tr>
      <td dir="ltr">🏛️ <a href="docs/ARCHITECTURE.md"><code>docs/ARCHITECTURE.md</code></a></td>
      <td>معماری سیستم، اسکیمای D1 و فرمول امتیازدهی</td>
    </tr>
    <tr>
      <td dir="ltr">💸 <a href="docs/FREE-TIERS.md"><code>docs/FREE-TIERS.md</code></a></td>
      <td>محدودیت‌های پلن رایگان و محاسبات دقیق نوشتن در D1</td>
    </tr>
    <tr>
      <td dir="ltr">📡 <a href="docs/SOURCES.md"><code>docs/SOURCES.md</code></a></td>
      <td>نحوهٔ افزودن و حذف منابع جمع‌آوری</td>
    </tr>
    <tr>
      <td dir="ltr">🔧 <a href="docs/TROUBLESHOOTING.md"><code>docs/TROUBLESHOOTING.md</code></a></td>
      <td>رفع خطاها و اشکالات رایج</td>
    </tr>
  </tbody>
</table>

---

> ⚠️ **سلب مسئولیت:** کانفیگ‌ها به‌صورت خودکار از منابع عمومی جمع‌آوری و تست می‌شوند و تضمینی برای پایداری طولانی‌مدت تک‌تک سرورها وجود ندارد. پیش از انتشار عمومی، قوانین محلی خود را در نظر بگیرید.

منتشرشده تحت لایسنس [MIT](LICENSE).

</div>
