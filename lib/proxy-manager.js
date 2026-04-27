// NopeCHA Proxy Manager - Service Worker compatible
var ProxyManager = (function() {
  var CONFIG = {
    PROXY_FILE: "/lib/proxies.txt",
    REQUESTS_PER_PROXY: 10,
    CREDITS_PER_IP: 100
  };
  var proxies = [];
  var currentProxyIndex = 0;
  var requestCount = 0;
  var currentProxy = null;
  var loaded = false;
  var lastProxyChange = 0;

  function parseProxyLine(line) {
    line = line.trim();
    if (!line || line.startsWith("#")) return null;
    var parts = line.split(":");
    if (parts.length >= 4) {
      return {ip: parts[0], port: parts[1], username: parts[2], password: parts.slice(3).join(":")};
    }
    return null;
  }

  function loadProxies(callback) {
    if (loaded && proxies.length > 0) {
      if (callback) callback(proxies);
      return;
    }
    fetch(CONFIG.PROXY_FILE).then(function(resp) {
      return resp.text();
    }).then(function(text) {
      var lines = text.split("\n");
      proxies = [];
      for (var i = 0; i < lines.length; i++) {
        var proxy = parseProxyLine(lines[i]);
        if (proxy) proxies.push(proxy);
      }
      console.log("[ProxyManager] Loaded " + proxies.length + " proxies");
      loaded = true;
      if (proxies.length > 0) setProxy(0);
      if (callback) callback(proxies);
    }).catch(function(e) {
      console.error("[ProxyManager] Failed to load:", e);
      if (callback) callback([]);
    });
  }

  function setProxy(index, callback) {
    if (proxies.length === 0) {
      console.log("[ProxyManager] No proxies");
      if (callback) callback(false);
      return;
    }
    currentProxyIndex = index % proxies.length;
    currentProxy = proxies[currentProxyIndex];
    var proxyUrl = currentProxy.ip + ":" + currentProxy.port;
    console.log("[ProxyManager] Setting: " + proxyUrl + " (" + currentProxyIndex + ")");

    var config = {
      mode: "fixed_servers",
      rules: {
        singleProxy: {scheme: "http", host: currentProxy.ip, port: parseInt(currentProxy.port)},
        bypassList: ["localhost", "127.0.0.1", "*.nopecha.com"]
      }
    };

    chrome.proxy.settings.set({value: config, scope: "regular"}, function() {
      if (chrome.runtime.lastError) {
        console.error("[ProxyManager] Error:", chrome.runtime.lastError);
        if (callback) callback(false);
      } else {
        lastProxyChange = Date.now();
        console.log("[ProxyManager] Set OK: " + proxyUrl);
        if (callback) callback(true);
      }
    });
  }

  function rotateProxy(callback) {
    setProxy(currentProxyIndex + 1, callback);
  }

  function getCurrentProxy() {
    return currentProxy;
  }

  function getStatus() {
    return {
      totalProxies: proxies.length,
      currentIndex: currentProxyIndex,
      current: currentProxy ? currentProxy.ip + ":" + currentProxy.port : "none",
      requestCount: requestCount,
      requestsUntilRotation: CONFIG.REQUESTS_PER_PROXY - requestCount
    };
  }

  function checkAndRotate(callback) {
    requestCount++;
    if (requestCount >= CONFIG.REQUESTS_PER_PROXY) {
      console.log("[ProxyManager] Rotating after " + requestCount + " requests");
      requestCount = 0;
      rotateProxy(callback);
    } else {
      if (callback) callback(true);
    }
  }

  // Expose on both window and self for compatibility
  var exposed = {
    loadProxies: function(cb) { loadProxies(cb); },
    rotateProxy: function(cb) { rotateProxy(cb); },
    getCurrentProxy: getCurrentProxy,
    getStatus: getStatus,
    setProxy: function(idx, cb) { setProxy(idx, cb); },
    checkAndRotate: function(cb) { checkAndRotate(cb); },
    CONFIG: CONFIG
  };
  
  if (typeof window !== 'undefined') window.nopechaProxy = exposed;
  if (typeof self !== 'undefined') self.nopechaProxy = exposed;
  
  console.log("[NopeCHA] Proxy manager ready");
  
  // Auto-load proxies
  loadProxies();
  
  return exposed;
})();