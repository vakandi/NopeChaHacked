# NopeCHA Hacked - Unlimited Credits

A modified version of the NopeCHA Chrome extension with proxy rotation to bypass the 100 credits/day limit.

## How It Works

NopeCHA gives **100 free credits per IP per day**. By rotating through different proxy IPs, you can get unlimited credits!

The extension tests each proxy automatically and finds one with 100+ credits available.

## Installation

1. Download this extension or clone the repo
2. Go to `chrome://extensions`
3. Enable **Developer mode** (top right)
4. Click **Load unpacked**
5. Select the extension folder

## Adding Proxies

Edit `lib/proxies.txt` with your own proxies:

```
FORMAT: IP:PORT:username:password

Example:
45.39.15.173:6603:myuser:mypassword
```

### Where to get proxies:

- **Free/trial proxies**: GitHub (搜 "free proxy list"), proxy-list.org
- **Residential proxies**: BrightData, Smartproxy, Oxylabs (paid but reliable)

### Testing your proxies

Run the test script to find working proxies:
```bash
node find-working-proxies.js
```

## Usage

1. Open the extension popup
2. Click **🔄 Switch Proxy** button
3. The extension will automatically test proxies until finding one with 100+ credits
4. Credits should update to 100!

## How It Works (Technical)

- The popup makes API requests directly through the proxy using `Proxy-Authorization` header
- Each proxy gets 100 free credits on NopeCHA's server
- When one proxy is exhausted, it automatically tries the next one
- This only affects the extension, NOT your browser's traffic

## Disclaimer

This is for educational purposes. Use at your own risk. The original NopeCHA extension is available at the Chrome Web Store.