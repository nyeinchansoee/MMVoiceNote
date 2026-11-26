# MMVoiceNote — Folder ဖွဲ့စည်းပုံ နှင့် Public Deploy လုပ်နည်း အဆင့်ဆင့်

သင်မေးထားသော မေးခွန်းများအားလုံးကို တစ်ခုချင်း ရှင်းလင်းဖြေကြားပေးပြီး၊ လက်တွေ့ Public တင်နိုင်မည့် အဆင့်အားလုံးကို အောက်တွင် စနစ်တကျ စုစည်းပေးထားပါသည်။

---

## ၁။ ဖိုင်အားလုံးကို Folder တစ်ခုတည်းမှာ သိမ်းရမလား?

အကောင်းဆုံးနှင့် မရှုပ်ထွေးဆုံးနည်းလမ်းမှာ **Main Folder တစ်ခုတည်းအောက်တွင် `backend` နှင့် `frontend` ဟူ၍ Folder ခွဲ (၂) ခု** ထားရှိခြင်း ဖြစ်ပါသည်။

**ဘာကြောင့် ၂ ခုခွဲရသလဲ?**
* **Frontend (UI + PWA)** ဖိုင်များ (`index.html`, `manifest.json`, `sw.js`) ကို **Netlify / Vercel / GitHub Pages** ကဲ့သို့ Static Hosting ပေါ်တွင် တင်ရပါသည်။
* **Backend (Python Server)** ဖိုင်များ (`main.py`, `requirements.txt`) ကို **Render.com / Railway.app** ကဲ့သို့ Python Server Run နိုင်သော Hosting ပေါ်တွင် တင်ရပါသည်။ *(Netlify နှင့် GitHub Pages သည် Python FastAPI ကို တိုက်ရိုက် Run မပေးနိုင်ပါ။)*

### သင့်ကွန်ပျူတာတွင် ထားရှိရမည့် Folder ဖွဲ့စည်းပုံ
```text
MMVoiceNote-Project/
│
├── backend/                  <-- (Render.com ပေါ်သို့ တင်ရန်)
│   ├── main.py               <-- Python FastAPI Backend ဖိုင်
│   └── requirements.txt      <-- Python Library စာရင်းဖိုင်
│
└── frontend/                 <-- (Netlify / Vercel / GitHub Pages ပေါ်သို့ တင်ရန်)
    ├── index.html            <-- (သင်သိမ်းထားသော .html ဖိုင်ကို index.html ဟု အမည်ပြောင်းပါ)
    ├── manifest.json         <-- PWA App အချက်အလက်ဖိုင် (သိမ်းရန် လိုအပ်သည်)
    └── sw.js                 <-- Offline Service Worker ဖိုင် (သိမ်းရန် လိုအပ်သည်)
```

> **မှတ်ချက် —** သင်စက်ထဲသိမ်းထားပြီးဖြစ်သော `mmvoicenote_bilingual_voice_note_app_stt_tts.html` ဖိုင်ကို `frontend` Folder ထဲသို့ထည့်ပြီး **`index.html`** ဟု နာမည်ပြောင်းပေးပါ။ `manifest.json` နှင့် `sw.js` ဖိုင် ၂ ခုကိုလည်း `pwa_setup_and_deploy.md` ထဲမှ ကူးယူ၍ `frontend` Folder ထဲတွင် အတူတူ သိမ်းထားရပါမည်။

### `requirements.txt` ဖိုင်ထဲတွင် ထည့်ရမည့် စာသား
`backend` Folder ထဲတွင် `requirements.txt` ဟု ဖိုင်အသစ်ဆောက်ပြီး အောက်ပါစာကြောင်း ၆ ကြောင်းကို ကူးထည့်သိမ်းဆည်းပါ-
```text
fastapi==0.115.6
uvicorn[standard]==0.32.1
httpx==0.28.1
python-multipart==0.0.19
python-dotenv==1.0.1
pydantic==2.10.3
```

---

## ၂။ Frontend နှင့် Backend ဘယ်လို ချိတ်ဆက်အလုပ်လုပ်သလဲ?

ဖိုင်အားလုံး စုစည်းပြီးသည်နှင့် အောက်ပါပုံစံအတိုင်း ချိတ်ဆက်အလုပ်လုပ်ပါသည်-

1. အသုံးပြုသူက ဖုန်းတွင် **Netlify / Vercel Link** (`index.html`) ကို ဖွင့်ပြီး အသံသွင်း (STT) သို့မဟုတ် စာရိုက် (TTS) လုပ်ပါမည်။
2. `index.html` ထဲရှိ `APP_CONFIG` တွင် ချိတ်ထားသော **Render Backend URL** (`https://your-app.onrender.com/api/stt` သို့မဟုတ် `/api/tts`) ထံသို့ Request လှမ်းပို့ပါမည်။
3. **Render (Python Backend)** က Server ထဲတွင် လုံခြုံစွာ သိမ်းထားသော `GEMINI_API_KEY` ဖြင့် Google Gemini AI ဆီသို့ ပို့ပြီး ရလဒ် (စာသား သို့မဟုတ် အသံဖိုင်) ကို `index.html` ဆီသို့ ပြန်ပို့ပေးပါမည်။

*(ဤနည်းအားဖြင့် သင်၏ Gemini API Key ကို မည်သူမျှ ခိုးယူကြည့်ရှု၍ မရတော့ဘဲ Public အဖြစ် စိတ်ချလက်ချ ဖြန့်ချိနိုင်မည် ဖြစ်ပါသည်။)*

---

## ၃။ Public အတွက် အခမဲ့ Deploy လုပ်နည်း (အဆင့် ၄ ဆင့်)

ဟုတ်ကဲ့ပါ — သက်ဆိုင်ရာ Website များတွင် **အခမဲ့ အကောင့်ဝင်ပြီး (GitHub / Google Account ဖြင့်)** Deploy လုပ်ရုံပါပဲ။ အောက်ပါအစီအစဉ်အတိုင်း လုပ်ဆောင်ပါ-

### အဆင့် (၁) — Gemini API Key ရယူခြင်း
1. [aistudio.google.com](https://aistudio.google.com) သို့ Google Account ဖြင့် ဝင်ပါ။
2. **Get API key** → **Create API key** ကို နှိပ်၍ ရလာသော Key ကို ခဏကူးမှတ်ထားပါ။

### အဆင့် (၂) — Backend (`backend` Folder) ကို Render.com တွင် အခမဲ့တင်ခြင်း
1. [github.com](https://github.com) တွင် အကောင့်ဝင်ပြီး Repository အသစ်တစ်ခု (ဥပမာ - `mmvoicenote-backend`) ဆောက်ကာ `main.py` နှင့် `requirements.txt` ၂ ဖိုင်ကို Upload တင်ပါ။
2. [render.com](https://render.com) တွင် GitHub ဖြင့် အခမဲ့ Login ဝင်ပါ။
3. **New +** → **Web Service** ကို နှိပ်ပြီး သင့် `mmvoicenote-backend` Repository ကို ရွေးပါ။
4. အောက်ပါအတိုင်း ဖြည့်ပါ-
   * **Runtime:** `Python 3`
   * **Build Command:** `pip install -r requirements.txt`
   * **Start Command:** `uvicorn main:app --host 0.0.0.0 --port $PORT`
   * **Instance Type:** `Free`
5. **Environment Variables** နေရာတွင် **Add Environment Variable** နှိပ်၍ ထည့်ပါ-
   * Key: `GEMINI_API_KEY` | Value: *(အဆင့် ၁ မှ ရလာသော Key)*
   * Key: `ALLOWED_ORIGINS` | Value: `*` *(စမ်းသပ်ရန်အတွက် `*` ထားနိုင်ပြီး နောက်မှ Frontend Link ပြောင်းထည့်နိုင်သည်)*
6. **Deploy Web Service** ကို နှိပ်ပါ။ ၂-၃ မိနစ်ကြာလျှင် သင့် Backend URL (ဥပမာ - `https://mmvoicenote-backend.onrender.com`) ရရှိလာပါမည်။

### အဆင့် (၃) — Frontend (`index.html`) တွင် Backend URL ချိတ်ဆက်ခြင်း
သင့်ကွန်ပျူတာရှိ `frontend/index.html` ဖိုင်ကို Notepad / VS Code ဖြင့် ဖွင့်ပြီး `APP_CONFIG` နေရာကို ရှာ၍ အောက်ပါ ၂ ကြောင်းကို ပြင်သိမ်းပါ-

```javascript
        const APP_CONFIG = {
            appName: "MMVoiceNote",
            creator: "AI GURU Tech.",
            useBackend: true,                                      // <-- false မှ true သို့ ပြောင်းပါ
            backendBaseUrl: "https://mmvoicenote-backend.onrender.com", // <-- Render မှရသော URL ထည့်ပါ
            geminiApiKey: "",
            geminiTextModel: "gemini-3-flash-preview",
            geminiTtsModel: "gemini-2.5-flash-preview-tts"
        };
```

### အဆင့် (၄) — Frontend (`frontend` Folder) ကို Netlify တွင် အခမဲ့တင်ခြင်း
*(Netlify Drop သည် အလွယ်ကူဆုံး ဖြစ်ပါသည်)*
1. [app.netlify.com](https://app.netlify.com) တွင် အခမဲ့ အကောင့်ဝင်ပါ။
2. **Sites** → **Add new site** → **Deploy manually** ကို နှိပ်ပါ။
3. သင့် `frontend` Folder (`index.html`, `manifest.json`, `sw.js` ၃ ဖိုင်ပါဝင်သော Folder) ကို ဆွဲချ (Drag & Drop) လိုက်ပါ။
4. စက္ကန့်ပိုင်းအတွင်း `https://xxxx.netlify.app` Link ရရှိပါမည်။ (Site configuration တွင် `mmvoicenote.netlify.app` ကဲ့သို့ နာမည်ပြောင်းနိုင်ပါသည်။)

---

## ၄။ ဖုန်းတွင် App အဖြစ် Install လုပ်သုံးခြင်း
* အဆင့် (၄) မှ ရလာသော `https://....netlify.app` Link ကို ဖုန်း Browser (Android တွင် Chrome / iPhone တွင် Safari) ဖြင့် ဖွင့်ပါ။
* Sidebar Menu ရှိ **📲 App အဖြစ် Install လုပ်ရန်** ကို နှိပ်၍ Home Screen ပေါ်သို့ ထည့်သွင်းလိုက်ရုံဖြင့် Native App တစ်ခုကဲ့သို့ အသုံးပြုနိုင်ပါပြီ!