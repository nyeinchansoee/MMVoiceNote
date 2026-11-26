# MMVoiceNote — PWA Setup နှင့် အခမဲ့ Hosting တင်နည်း လမ်းညွှန်

**MMVoiceNote** ကို ဖုန်း (Android / iPhone) နှင့် ကွန်ပျူတာများတွင် **App အဖြစ် တိုက်ရိုက် Install လုပ်၍ Offline အပြည့်အဝ သုံးနိုင်စေရန်** ဖိုင် ၃ ခုကို Folder တစ်ခုတည်းတွင် ထည့်သွင်းပြီး HTTPS Hosting ပေါ်တင်ရန် လိုအပ်ပါသည်။

## ၁။ လိုအပ်သော Folder ဖွဲ့စည်းပုံ (Project Structure)

သင့်ကွန်ပျူတာတွင် `mmvoicenote-pwa` ဟု Folder တစ်ခုဆောက်ပြီး အောက်ပါဖိုင် ၃ ခုကို ထည့်ပါ-

```
mmvoicenote-pwa/
├── index.html        <-- (mmvoicenote.html ကို index.html ဟု အမည်ပြောင်းထည့်ပါ)
├── manifest.json     <-- (အောက်ပါ ကုဒ်ကို ကူးယူသိမ်းဆည်းပါ)
└── sw.js             <-- (အောက်ပါ Service Worker ကုဒ်ကို ကူးယူသိမ်းဆည်းပါ)

```

## ၂။ `manifest.json` ဖိုင် (App အမည်၊ Icon နှင့် Full-screen စနစ်)

`manifest.json` ဖိုင်အသစ်ဆောက်ပြီး အောက်ပါကုဒ်ကို ကူးယူသိမ်းဆည်းပါ-

```
{
  "name": "MMVoiceNote — AI GURU Tech.",
  "short_name": "MMVoiceNote",
  "description": "မြန်မာနှင့် English ၂ ဘာသာသုံး AI Voice Note Web App (STT & TTS)",
  "start_url": "./index.html",
  "scope": "./",
  "display": "standalone",
  "orientation": "portrait",
  "background_color": "#f8fafc",
  "theme_color": "#059669",
  "lang": "my",
  "icons": [
    {
      "src": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512'%3E%3Crect width='512' height='512' rx='112' fill='%23059669'/%3E%3Cpath d='M256 112a56 56 0 0 0-56 56v96a56 56 0 0 0 112 0v-96a56 56 0 0 0-56-56z' fill='white'/%3E%3Cpath d='M160 256a96 96 0 0 0 192 0M256 352v56M208 408h96' stroke='white' stroke-width='28' stroke-linecap='round' fill='none'/%3E%3C/svg%3E",
      "sizes": "192x192",
      "type": "image/svg+xml",
      "purpose": "any maskable"
    },
    {
      "src": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512'%3E%3Crect width='512' height='512' rx='112' fill='%23059669'/%3E%3Cpath d='M256 112a56 56 0 0 0-56 56v96a56 56 0 0 0 112 0v-96a56 56 0 0 0-56-56z' fill='white'/%3E%3Cpath d='M160 256a96 96 0 0 0 192 0M256 352v56M208 408h96' stroke='white' stroke-width='28' stroke-linecap='round' fill='none'/%3E%3C/svg%3E",
      "sizes": "512x512",
      "type": "image/svg+xml",
      "purpose": "any maskable"
    }
  ]
}

```

*(မှတ်ချက် — ပိုမိုစုံလင်စေရန် `icon-192.png` နှင့် `icon-512.png` PNG ပုံများ ထည့်သုံးလိုပါက `src` နေရာတွင် `"./icon-192.png"`, `"./icon-512.png"` ဟု အစားထိုးနိုင်ပါသည်။)*

## ၃။ `sw.js` ဖိုင် (Offline Cache အတွက် Service Worker)

`sw.js` ဖိုင်အသစ်ဆောက်ပြီး အောက်ပါကုဒ်ကို ကူးယူသိမ်းဆည်းပါ-

```
const CACHE_NAME = "mmvoicenote-pwa-v1";
const APP_SHELL_ASSETS = [
  "./",
  "./index.html",
  "./manifest.json"
];

// Install Event: Cache core App Shell files
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL_ASSETS))
  );
  self.skipWaiting();
});

// Activate Event: Remove old caches when updating version
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

// Fetch Event: Network-First for API calls, Cache-First/Fallback for App Shell
self.addEventListener("fetch", (event) => {
  const req = event.request;
  const url = new URL(req.url);

  // Never cache AI API POST requests
  if (req.method !== "GET" || url.hostname.includes("generativelanguage.googleapis.com")) {
    return;
  }

  event.respondWith(
    fetch(req)
      .then((networkRes) => {
        // Save a copy of valid GET responses (including fonts/CSS) for offline use
        if (networkRes && networkRes.status === 200) {
          const clone = networkRes.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
        }
        return networkRes;
      })
      .catch(() => {
        // Offline fallback from cache
        return caches.match(req).then((cached) => cached || caches.match("./index.html"));
      })
  );
});

```

## ၄။ အခမဲ့ HTTPS Hosting တင်နည်း (အလွယ်ဆုံး ၃ နည်း)

PWA နှင့် Microphone Permission အလုပ်လုပ်ရန် **HTTPS** လိုအပ်သောကြောင့် အောက်ပါ အခမဲ့ Hosting များထဲမှ နှစ်သက်ရာတစ်ခုကို သုံးနိုင်ပါသည်-

### နည်းလမ်း (၁) — Netlify Drop (အလွယ်ကူဆုံး · ၁ မိနစ်အတွင်း ရသည်)

1. [app.netlify.com/drop](https://app.netlify.com/drop) သို့ ဝင်ပါ။

2. သင့် `mmvoicenote-pwa` Folder တစ်ခုလုံးကို Mouse ဖြင့် ဆွဲချ (Drag & Drop) လိုက်ပါ။

3. ချက်ချင်း `https://xxxx.netlify.app` Link ရရှိမည်ဖြစ်ပြီး ဖုန်းဖြင့်ဖွင့်ကာ **📲 Install** နှိပ်၍ သုံးနိုင်ပါပြီ။

### နည်းလမ်း (၂) — Vercel (Production အတွက် အကောင်းဆုံး)

1. `mmvoicenote-pwa` Folder ကို GitHub Repository တစ်ခုပေါ် တင်ပါ။

2. [vercel.com](https://vercel.com) တွင် GitHub ဖြင့် Login ဝင်ပြီး **Add New Project** → Repository ကို ရွေး၍ **Deploy** နှိပ်ပါ။

### နည်းလမ်း (၃) — GitHub Pages

1. GitHub Repository ၏ **Settings → Pages** သို့ သွားပါ။

2. **Branch** နေရာတွင် `main` (`/root`) ကို ရွေး၍ **Save** နှိပ်ပါက ၁-၂ မိနစ်အတွင်း `https://<username>.github.io/<repo-name>/` ဖြင့် PWA အဖြစ် အသုံးပြုနိုင်ပါမည်။

## ၅။ လက်တွေ့ Production အတွက် လုံခြုံရေး မှတ်ချက် (API Key)

* လက်ရှိ Prototype တွင် Gemini API ကို Frontend မှ တိုက်ရိုက်ခေါ်ထားပါသည်။

* အများပြည်သူ (Public Users) အတွက် ဖြန့်ချိမည့်အခါ API Key မပေါက်ကြားစေရန် **Python (FastAPI) Backend** (Render / Railway) သို့မဟုတ် **Cloudflare Workers / Vercel Serverless Function** ကြားခံ၍ AI API ကို ခေါ်သုံးရန် အကြံပြုအပ်ပါသည်။