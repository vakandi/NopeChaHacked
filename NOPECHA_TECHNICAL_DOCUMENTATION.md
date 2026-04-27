# NopeCHA Extension - Technical Analysis & Documentation

## Overview
NopeCHA is a CAPTCHA solver extension that uses an external API to solve various CAPTCHA types. The extension communicates with `https://api.nopecha.com` to process captchas and manage credits.

---

## 1. API Endpoints

### Base URLs
```
API Base:     https://api.nopecha.com
Website:      https://www.nopecha.com
Status Page:  https://api.nopecha.com/v1/status
Recognition: https://api.nopecha.com/v1/recognition/{type}
```

### Supported CAPTCHA Types
- `hcaptcha` - hCaptcha
- `recaptcha` - Google reCAPTCHA v2
- `funcaptcha` - Arkose Labs FunCAPTCHA
- `turnstile` - Cloudflare Turnstile
- `awscaptcha` - AWS CAPTCHA
- `geetest` - GeeTest
- `lemincaptcha` - Lemin CAPTCHA
- `perimeterx` - PerimeterX Human
- `textcaptcha` - Text-based CAPTCHA

### Recognition Endpoint
```
POST https://api.nopecha.com/v1/recognition/{type}
Authorization: Basic {API_KEY}
Content-Type: application/json

Request body:
{
  "type": "recaptcha",
  "task": "Select all images with [object]",
  "image_data": ["base64...", "base64..."],
  "grid": "3x3" or "4x4" or "1x1"
}

Response:
{
  "data": [true, false, true, ...],
  "answer": {"x": 100, "y": 200, "w": 50, "h": 50}
}
```

### Status Endpoint
```
GET https://api.nopecha.com/v1/status?v={version}&key={API_KEY}

Response:
{
  "plan": "Free" | "Enterprise" | "Admin",
  "status": "Active" | "Expired",
  "credit": 100,
  "quota": 100,
  "duration": 86400,        // seconds until refill
  "ttl": 71234,           // time remaining in seconds
  "lastreset": 1234567890 // timestamp
}
```

---

## 2. Credit System Architecture

### Credit Display (popup.js)
Located in the popup UI at lines 1971-2065:

```javascript
// Credit display logic
let s = Qt(e);     // Get current credits (e.credit)
let r = kn(e);    // Get quota (e.quota)

// Refill timer
let u = "";       // "Refills in" or "Expires in"
let ttl = e.ttl + Date.now() / 1000;  // Time until refill

// Display format:
// - Credits: s (e.g., "100")
// - Quota: r (e.g., "100")
// - Progress bar: Math.floor(s * 100 / r)%
// - Time remaining: Xt(e) formats seconds to HH:MM:SS
```

### Credit Update Flow
1. Extension loads → calls `api::fetchStatus` 
2. Background fetches from `/v1/status` endpoint
3. Response contains: `credit`, `quota`, `plan`, `status`, `duration`, `ttl`
4. Popup displays credits and calculates refill timer
5. Timer counts down until next refill period

---

## 3. Key Files & Components

### background.js (1740 lines)
- **Lines 33-49**: API URLs configuration
- **Lines 356-400**: Default settings object with delays
- **Lines 522-623**: `Ge(e)` - Main recognition API function
- **Lines 640-694**: `mt()` - Status/fetch API function
- **Lines 1693-1721**: Message handlers (wt object)

### popup.js (3045 lines)
- **Lines 990-1065**: API endpoints configuration
- **Lines 1971-2065**: Credit display logic
- **Lines 2040-2042**: `ge(e)` - Check if status is active
- **Lines 2043-2051**: `Qt(e)` - Get credit count
- **Lines 2053-2061**: `kn(e)` - Get quota

### captcha/*.js (solver files)
- hcaptcha.js, recaptcha.js, funcaptcha.js, turnstile.js, etc.
- Each file handles specific CAPTCHA type detection and solving
- Uses messaging system to communicate with background.js

---

## 4. Request/Response Flow

### Solving a CAPTCHA
1. Content script detects CAPTCHA on page
2. Sends message to background.js: `api::recognition`
3. Background calls: `POST https://api.nopecha.com/v1/recognition/{type}`
4. Server returns task ID
5. Polls: `GET https://api.nopecha.com/v1/recognition/{type}?id={taskId}&key={key}`
6. Returns solution to content script
7. Content script inputs solution (CDP or JavaScript)

### Checking Credits
1. Popup loads → calls `api::fetchStatus`
2. Background calls: `GET https://api.nopecha.com/v1/status?v={ver}&key={key}`
3. Response parsed: credit, quota, plan, ttl
4. Display updated

---

## 5. Credit Restrictions Location

### In background.js
```javascript
// Lines 356-400 - Default settings
var U = {
  version: 18,
  base_api: "https://api.nopecha.com",  // <-- Can be changed
  key: "",                                // <-- API key storage
  keys: [],
  enabled: true,
  // ... delay settings for each captcha type
}

// Lines 522-623 - Recognition function checks key
if (e.key && e.key !== "undefined") {
  t.append("authorization", `Basic ${e.key}`);
}
```

### In popup.js
```javascript
// Lines 1969-1970 - Plan types
var xn = ["Enterprise", "Admin"];
var Cn = ["Free", "GitHub", "Discord"];

// Free plan = limited credits
// Paid plans = more credits
```

---

## 6. How Credits Are Managed

### API Key Authentication
- API key stored in chrome.storage.local under "settings.key"
- Key passed as Basic auth header: `Authorization: Basic {base64(key)}`
- Free keys have limited credits (typically 100/day)
- Paid keys have higher quotas

### Credit Deduction
- Each recognition request costs credits
- Backend tracks usage per API key
- Free plan resets every 24 hours (or based on duration)
- Error codes:
  - `-2`: Unknown error
  - `11`: No credits remaining
  - `12`: IP ineligible (VPN/proxy detected)
  - `14`: Timeout
  - `15-16`: Server errors
  - `17`: Outdated extension

---

## 7. Bypass Options

### Option A: Use OpenRouter API (Recommended - Free)
The extension can be modified to use OpenRouter instead of NopeCHA API:

1. **Replace API URL** in background.js line 33:
```javascript
// FROM:
var K = "https://api.nopecha.com";

// TO:
var K = "https://openrouter.ai/api/v1";  // or your preferred API
```

2. **Replace Recognition Logic** - Modify `Ge(e)` function (lines 522-623) to:
   - Send to OpenRouter's `/chat/completions` endpoint
   - Use vision model to analyze CAPTCHA images
   - Return solution in same format

3. **Remove Key Check** - Modify to not require API key:
```javascript
// Remove or bypass authorization header
// t.append("authorization", `Basic ${e.key}`);
```

### Option B: Local Model (No Internet Required)
1. Implement local OCR/solving using Tesseract.js or similar
2. Would work offline but less accurate for complex CAPTCHAs

### Option C: Use Alternative CAPTCHA Services
- 2Captcha API (~$3/1000)
- Anti-Captcha (~$2/1000)
- CapMonster ($99 one-time)

---

## 8. Technical Implementation Notes

### Message Protocol
All communication uses chrome.runtime.sendMessage:
```javascript
[unique_id, action, ...args] 
→ returns [hashed_id, response]
```

### Hash Verification
Uses CRC32-like hash to verify responses:
```javascript
// Lines 234-252 in background.js
function Ie(e) {
  let t = ("1c5971fa1a81de2a4f3eff34065e9d80eb0e16f5970375cf0b93dd1f42a8fb93" + e)
    .split("").map(n => n.charCodeAt(0));
  return De(t);
}
```

### Delay Settings (from U object)
```javascript
hcaptcha_solve_delay: true,
hcaptcha_solve_delay_time: 3000,    // 3 seconds

recaptcha_solve_delay: true,  
recaptcha_solve_delay_time: 2000, // 2 seconds

turnstile_solve_delay: true,
turnstile_solve_delay_time: 5000,  // 5 seconds

funcaptcha_solve_delay: true,
funcaptcha_solve_delay_time: 1000, // 1 second
```

---

## 9. File Locations

```
NopeCHA_v0.5.6/
├── manifest.json          # Extension manifest
├── background.js        # Service worker, API calls
├── popup.html           # Extension popup UI
├── popup.js            # Popup logic, credit display
├── popup.css           # Popup styling
├── locate.js           # CSS locator for elements
├── setup.html          # Settings import page
├── setup.js            # Settings import logic
├── captcha/
│   ├── hcaptcha.js     # hCaptcha solver
│   ├── recaptcha.js    # reCAPTCHA solver
│   ├── funcaptcha.js   # FunCAPTCHA solver
│   ├── turnstile.js   # Cloudflare Turnstile solver
│   ├── geetest.js      # GeeTest solver
│   ├── awscaptcha.js  # AWS CAPTCHA solver
│   ├── perimeterx.js  # PerimeterX solver
│   ├── textcaptcha.js # Text CAPTCHA solver
│   ├── lemincaptcha.js# Lemin CAPTCHA solver
│   └── hook.js         # Page hooks
├── lib/
│   └── selector.js     # CSS selector generator
├── eventhook/
│   └── loader.js       # Event injection
├── pages/
│   ├── setup.js       # Setup page logic
│   ├── integrate.js  # Integration check
│   └── funcaptcha-demo.js
└── icon/              # Extension icons
```

---

## 10. Security Considerations

- API key stored in chrome.storage.local (encrypted)
- Uses Basic authentication
- CRC32-like hash verification for responses
- No client-side credit manipulation possible (server-side tracking)

---

## 11. OpenRouter Integration (Free Alternative)

Since you have 1000 requests/day free on OpenRouter, here's how to integrate:

### Modified recognition call would be:
```javascript
async function solveWithOpenRouter(imageData, taskType) {
  const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": "Bearer YOUR_OPENROUTER_KEY",
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      "model": "google/gemini-flash-1.5",
      "messages": [{
        "role": "user",
        "content": [
          {"type": "text", "text": `Solve this ${taskType} CAPTCHA. Return the selected coordinates or grid positions.`},
          {"type": "image_url", "image_url": {"url": `data:image/png;base64,${imageData}`}}
        ]
      }]
    })
  });
  return response.json();
}
```

---

*End of Documentation*