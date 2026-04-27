// NopeCHA Service Worker with Proxy Rotation

console.log("[NopeCHA] Starting...");

// Load proxy manager first using importScripts
try {
  importScripts("/lib/proxy-manager.js");
  console.log("[NopeCHA] Proxy manager loaded");
} catch(e) {
  console.error("[NopeCHA] Proxy manager load error:", e);
}

// Load original NopeCHA background code
try {
  importScripts("/background-core.js");
  console.log("[NopeCHA] Original background loaded");
} catch(e) {
  console.error("[NopeCHA] Background core load error:", e);
}

// Add message handler for proxy rotation from popup
chrome.runtime.onMessage.addListener(function(message, sender, sendResponse) {
  if (!message || !Array.isArray(message)) return;
  
  var requestId = message[0];
  var type = message[1];
  
  if (type === "proxy::rotate") {
    console.log("[NopeCHA] Rotate request");
    // Use self.nopechaProxy for service worker
    var pm = self.nopechaProxy || window.nopechaProxy;
    if (pm && pm.rotateProxy) {
      pm.rotateProxy(function(result) {
        var proxy = pm.getCurrentProxy();
        sendResponse([requestId, {success: true, proxy: proxy ? proxy.ip + ":" + proxy.port : null}]);
      });
    } else {
      sendResponse([requestId, {error: "ProxyManager not ready"}]);
    }
    return true;
  }
  
  if (type === "proxy::getStatus") {
    var pm = self.nopechaProxy || window.nopechaProxy;
    sendResponse([requestId, pm ? pm.getStatus() : {error: "not loaded"}]);
    return true;
  }
});

console.log("[NopeCHA] Service worker initialized");