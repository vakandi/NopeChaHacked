(() => {
    {
      let e = "hcaptcha::hook";
      let t = "1";
      async function n() {
        return new Promise(s => {
          chrome.scripting.getRegisteredContentScripts().then(c => {
            s(c.map(u => u.id));
          });
        });
      }
      let o = chrome.runtime.getManifest().content_scripts || [];
      let a = o.filter(s => s.js?.includes("captcha/hcaptcha.js")).map(s => s.matches);
      let i = o.filter(s => s.js?.includes("eventhook.js")).map(s => s.matches);
      n().then(s => {
        let c = [];
        if (!s.includes(t) && i.length) {
          c.push({
            id: t,
            matches: i.flat(),
            js: ["eventhook/loader.js"],
            runAt: "document_start",
            allFrames: true,
            world: "MAIN"
          });
        }
        if (c.length) {
          chrome.scripting.registerContentScripts(c);
        }
      });
    }
    var S = chrome;
    var K = "https://api.nopecha.com";
    var _ = "https://www.nopecha.com";
    var Re = "https://developers.nopecha.com";
    var st = "https://nopecha.com/api-reference/";
    var G = {
      doc: {
        url: Re,
        automation: {
          url: `${Re}/guides/extension_advanced/#automation-build`
        }
      },
      ref: {
        url: st
      },
      api: {
        base: K,
        recognition: "/v1/recognition",
        status: "/v1/status"
      },
      www: {
        url: _,
        annoucement: {
          url: `${_}/json/announcement.json`
        },
        demo: {
          url: `${_}/captcha`,
          hcaptcha: {
            url: `${_}/captcha/hcaptcha`
          },
          recaptcha: {
            url: `${_}/captcha/recaptcha`
          },
          funcaptcha: {
            url: `${_}/captcha/funcaptcha`
          },
          awscaptcha: {
            url: `${_}/captcha/awscaptcha`
          },
          textcaptcha: {
            url: `${_}/captcha/textcaptcha`
          },
          turnstile: {
            url: `${_}/captcha/turnstile`
          },
          perimeterx: {
            url: `${_}/captcha/perimeterx`
          },
          geetest: {
            url: `${_}/captcha/geetest`
          },
          lemincaptcha: {
            url: `${_}/captcha/lemincaptcha`
          }
        },
        manage: {
          url: `${_}/manage`
        },
        pricing: {
          url: `${_}/pricing`
        },
        setup: {
          url: `${_}/setup`
        }
      },
      discord: {
        url: `${_}/discord`
      },
      github: {
        url: `${_}/github`,
        release: {
          url: `${_}/github/release`
        }
      }
    };
    var ke = "en";
    var it = "en";
    var Ce = "en";
    var Be = ["sub_frame", "stylesheet", "script", "image", "font", "object", "xmlhttprequest", "ping", "csp_report", "media", "websocket", "webtransport", "webbundle", "other"];
    {
      let e = function ({
        id: n,
        key: r,
        value: o,
        replaceOnly: a = false,
        regexFilter: i,
        resourceTypes: s = Be
      }) {
        return {
          id: n,
          priority: 1,
          action: {
            type: "redirect",
            redirect: {
              transform: {
                queryTransform: {
                  addOrReplaceParams: [{
                    key: r,
                    value: o,
                    replaceOnly: a
                  }]
                }
              }
            }
          },
          condition: {
            regexFilter: i,
            resourceTypes: s
          }
        };
      };
      let t = function ({
        id: n,
        regexSubstitution: r,
        regexFilter: o,
        resourceTypes: a = Be
      }) {
        return {
          id: n,
          priority: 1,
          action: {
            type: "redirect",
            redirect: {
              regexSubstitution: r
            }
          },
          condition: {
            regexFilter: o,
            resourceTypes: a
          }
        };
      };
      S.declarativeNetRequest.updateDynamicRules({
        addRules: [e({
          id: 1,
          key: "hl",
          value: ke,
          replaceOnly: true,
          regexFilter: "^https?://([^\\.]*\\.)?hcaptcha\\.com",
          resourceTypes: ["sub_frame", "script"]
        }), t({
          id: 2,
          regexSubstitution: `https://\\1/i18n/${ke}.json`,
          regexFilter: "^https?://(([^\\.]*\\.)?hcaptcha\\.com/.*)/i18n/[a-z]{2}(-[A-Z]{2})?\\.json$",
          resourceTypes: ["xmlhttprequest"]
        }), e({
          id: 3,
          key: "hl",
          value: it,
          replaceOnly: false,
          regexFilter: "^https?://[^\\.]*\\.(google\\.com|recaptcha\\.net)/recaptcha",
          resourceTypes: ["sub_frame", "script"]
        }), e({
          id: 4,
          key: "lang",
          value: Ce,
          replaceOnly: true,
          regexFilter: "^https?://[^\\.]*\\.(funcaptcha\\.com?|arkoselabs\\.c(om|n)|arkose\\.com\\.cn)/fc"
        }), e({
          id: 5,
          key: "mkt",
          value: Ce,
          replaceOnly: false,
          regexFilter: "^https?://[^\\.]*\\.(funcaptcha\\.com?|arkoselabs\\.c(om|n)|arkose\\.com\\.cn)",
          resourceTypes: ["sub_frame"]
        })],
        removeRuleIds: [1, 2, 3, 4, 5]
      });
    }
    var H = new Map();
    chrome.tabs.onUpdated.addListener((e, t) => {
      if (!H.has(e) || !!("url" in t)) {
        H.set(e, new Set());
      }
    });
    chrome.tabs.onRemoved.addListener(e => {
      H.delete(e);
    });
    async function Ae([e], t) {
      let n = t.tab?.id;
      if (n) {
        if (!H.has(n)) {
          H.set(n, new Set());
        }
        H.get(n).add(e);
      }
    }
    async function Ee() {
      let e = await new Promise(t => {
        S.tabs.query({
          active: true,
          currentWindow: true
        }, ([n]) => {
          t(n);
        });
      });
      if (H.has(e.id)) {
        return [...H.get(e.id)];
      } else {
        return [];
      }
    }
    function Ie(e) {
      let t = ("1c5971fa1a81de2a4f3eff34065e9d80eb0e16f5970375cf0b93dd1f42a8fb93" + e).split("").map(n => n.charCodeAt(0));
      return De(t);
    }
    var $e = new Uint32Array(256);
    for (let e = 256; e--;) {
      let t = e;
      for (let n = 8; n--;) {
        t = t & 1 ? t >>> 1 ^ -306674912 : t >>> 1;
      }
      $e[e] = t;
    }
    function De(e) {
      let t = -1;
      for (let n of e) {
        t = t >>> 8 ^ $e[t & 255 ^ n];
      }
      return (t ^ -1) >>> 0;
    }
    function Le(e, t) {
      return t.tab.url;
    }
    function de() {
      return new Promise(e => {
        S.tabs.query({
          active: true,
          currentWindow: true
        }, ([t]) => e(t));
      });
    }
    async function q() {
      return (await de()).id;
    }
    async function He() {
      let e = await de();
      return e && e.url && new URL(e.url).href;
    }
    async function Oe() {
      let e = await de();
      return JSON.stringify(e);
    }
    function N(e) {
      return new Promise(t => setTimeout(t, e));
    }
    function me(e, t = 2166136261) {
      let n = t;
      for (let r of e) {
        n ^= r;
        n += n << 1;
      }
      return n >>> 0;
    }
    var ut = 30;
    var J = [];
    function ge(e, t) {
      let n;
      if (!t.method || t.method === "GET") {
        let o = new URLSearchParams(e.split("?")[1]).get("id");
        if (!o) {
          return;
        }
        let a = J.find(i => {
          let s = i.postres[i.postres.length - 1];
          if (!s?.responseBody || !("data" in s.responseBody)) {
            return false;
          } else {
            return s?.responseBody?.data === o;
          }
        });
        if (a) {
          n = a.id;
          a.getreq = {
            time: +new Date(),
            url: e,
            options: t
          };
        }
      } else {
        n = "" + [+new Date(), performance.now(), Math.random()];
        J.push({
          id: n,
          postreq: {
            time: +new Date(),
            url: e,
            options: t
          },
          getreq: {
            time: 0,
            url: "",
            options: {}
          },
          postres: [],
          getres: []
        });
        while (J.length > ut) {
          J.shift();
        }
      }
      return n;
    }
    function z(e, t) {
      let n = J.find(r => r.id === e);
      if (n) {
        if (n.getreq.time) {
          n.getres.push({
            time: +new Date(),
            ...t
          });
          if (t.responseBody && "data" in t.responseBody) {
            n.answer = t.responseBody.data;
          }
        } else {
          n.postres.push({
            time: +new Date(),
            ...t
          });
        }
      }
    }
    function Fe() {
      return JSON.stringify(J);
    }
    var U = {
      version: 18,
      base_api: "",
      key: "",
      keys: [],
      enabled: true,
      input_method: "auto",
      hook_method: "auto",
      disabled_hosts: [],
      awscaptcha_auto_open: false,
      awscaptcha_auto_solve: false,
      awscaptcha_solve_delay_time: 1000,
      awscaptcha_solve_delay: true,
      geetest_auto_open: false,
      geetest_auto_solve: false,
      geetest_solve_delay_time: 1000,
      geetest_solve_delay: true,
      funcaptcha_auto_open: true,
      funcaptcha_auto_solve: true,
      funcaptcha_solve_delay_time: 1000,
      funcaptcha_solve_delay: true,
      hcaptcha_auto_open: true,
      hcaptcha_auto_solve: true,
      hcaptcha_solve_delay_time: 3000,
      hcaptcha_solve_delay: true,
      lemincaptcha_auto_open: false,
      lemincaptcha_auto_solve: false,
      lemincaptcha_solve_delay_time: 1000,
      lemincaptcha_solve_delay: true,
      perimeterx_auto_solve: false,
      perimeterx_solve_delay_time: 1000,
      perimeterx_solve_delay: true,
      recaptcha_auto_open: true,
      recaptcha_auto_solve: true,
      recaptcha_solve_delay_time: 2000,
      recaptcha_solve_delay: true,
      textcaptcha_auto_solve: false,
      textcaptcha_image_selector: "",
      textcaptcha_input_selector: "",
      textcaptcha_solve_delay_time: 100,
      textcaptcha_solve_delay: true,
      turnstile_auto_solve: true,
      turnstile_solve_delay_time: 5000,
      turnstile_solve_delay: true
    };
    var ee = S.action;
    var pe = true;
    function fe(e) {
      if (e === pe) {
        return;
      }
      pe = e;
      let t = e ? "" : "g";
      let n = [new Promise(r => {
        ee.setIcon({
          path: Object.fromEntries([16, 32, 48, 128].map(o => [o, `/icon/${o}${t}.png`]))
        }, r);
      })];
      if (te) {
        n.push(new Promise(r => {
          ee.setBadgeText({
            text: e ? te : ""
          }, r);
        }));
      }
      return Promise.all(n);
    }
    var te = "";
    function ne(e, t) {
      if (e !== te) {
        te = e;
        return Promise.all([new Promise(n => {
          if (!pe) {
            return n();
          }
          ee.setBadgeText({
            text: e
          }, n);
        }), new Promise(n => {
          ee.setBadgeBackgroundColor({
            color: t
          }, n);
        })]);
      }
    }
    var be = new Set();
    var he = new Set();
    S.runtime.onConnect.addListener(e => {
      if (e.name === "stream") {
        be.add(e);
        e.onDisconnect.addListener(() => {
          be.delete(e);
        });
      } else if (e.name === "broadcast") {
        he.add(e);
        e.onDisconnect.addListener(() => {
          he.delete(e);
        });
      }
    });
    function Ne(e) {
      be.forEach(t => t.postMessage(e));
    }
    async function Ue(e) {
      let t = await q();
      e = {
        data: e,
        event: "broadcast"
      };
      he.forEach(n => {
        if (n.sender?.tab?.id !== undefined && t === n.sender?.tab?.id) {
          n.postMessage(e);
        }
      });
    }
    U.base_api = U.base_api || K;
    var ye = new Promise(e => {
      S.storage.local.get("settings", t => {
        if (!t?.settings) {
          e(U);
          return;
        }
        let {
          settings: n
        } = t;
        if (n.version !== U.version) {
          n = {
            ...U,
            key: n.key
          };
        }
        n = {
          ...U,
          ...n
        };
        n.base_api = K;
        n.base_api = n.base_api || K;
        if (!n.enabled) {
          fe(false);
        }
        e(n);
      });
    });
    function V() {
      return ye;
    }
    async function je(e) {
      let t = {
        ...(await ye),
        ...e
      };
      fe(t.enabled);
      return new Promise(n => {
        S.storage.local.set({
          settings: t
        }, () => {
          ye = Promise.resolve(t);
          Ne({
            event: "settingsUpdate",
            settings: e
          });
          n(null);
        });
      });
    }
    var ct = [15, 16, 12, 10, 17];
    async function Ge(e) {
      let t = new Headers();
      t.append("accept", "application/json");
      t.append("content-type", "application/json");
      let n = typeof e.v == "string" ? me(e.v.split("").map(l => l.charCodeAt(0))) : -1;
      if (e.key && e.key !== "undefined") {
        t.append("authorization", `Basic ${e.key}`);
      }
      let r = e.type;
      if (!r) {
        return {
          error: -2,
          message: "Unknown error occured"
        };
      }
      let i = `${(await V()).base_api || G.api.base}${G.api.recognition}/${r}`;
      let s;
      for (let l = 30; l > 0 && n === 2385114790; l--) {
        let p = ge(i, {
          method: "POST",
          headers: t,
          body: e
        });
        let g = await fetch(i, {
          method: "POST",
          headers: t,
          body: JSON.stringify(e)
        });
        if (g.status >= 500) {
          z(p, {
            response: g,
            attempts: l
          });
          await N(1000);
          continue;
        }
        let b = await g.json();
        z(p, {
          response: g,
          responseBody: b,
          attempts: l
        });
        if ("error" in b) {
          if (ct.includes(b.error)) {
            return b;
          }
          b.error;
          11;
          await N(1000);
        } else {
          s = b.data;
          break;
        }
      }
      if (!s) {
        return {
          error: -1,
          message: "Server timeout"
        };
      }
      t.delete("content-type");
      let c;
      let u = `${i}?id=${s}&key=${e.key}`;
      for (let l = 60; l > 0; l--) {
        c = ge(u, {
          headers: t
        });
        let p = await fetch(u, {
          headers: t
        });
        if (p.status >= 500) {
          z(c, {
            response: p,
            attempts: l
          });
          await N(1000);
          continue;
        }
        let g = await p.json();
        z(c, {
          response: p,
          responseBody: g,
          attempts: l
        });
        if ("error" in g) {
          g.error;
          14;
          await N(1000);
        } else {
          return g;
        }
      }
      if (c) {
        z(c, {
          failed: true
        });
      }
      return {
        error: -1,
        message: "Server timeout"
      };
    }
    function qe() {
      let e;
      return t => e || (e = t().finally(() => e = undefined), e);
    }
    var lt = S.runtime.getManifest().version;
    var re = null;
    var dt = qe();
    function oe() {
      return dt(() => mt());
    }
    async function Je() {
      if (re === null) {
        re = await oe();
      }
      return re;
    }
    async function mt() {
      let e = new Headers();
      e.append("accept", "application/json");
      let t = new URLSearchParams();
      t.append("v", lt);
      let n = await V();
      let r = n.key;
      if (r) {
        t.append("key", r);
        e.append("authorization", `Basic ${r}`);
      }
      let a = `${n.base_api || G.api.base}${G.api.status}?${t.toString()}`;
      let i;
      let s = null;
      try {
        s = await fetch(a, {
          method: "GET",
          headers: e
        });
        i = await s.json();
      } catch {
        let u = "Unknown error occurred";
        if (s) {
          if (s.status === 502) {
            u = "Server has routing issues";
          } else if (s.status === 522) {
            u = "Server not responding";
          } else {
            u = `Unknown server error: ${s.status}`;
          }
        } else {
          u = "Server connection failure";
        }
        i = {
          error: -1,
          message: u
        };
      }
      if (s && !s.ok && (!i || !("error" in i))) {
        i = {
          error: -1,
          message: `Server error: ${s.status}`
        };
      }
      if ("error" in i) {
        ne("Err", "#fde047");
      } else if (typeof i.credit == "number" && typeof i.quota == "number") {
        let u = i.credit >= 9999 ? `${Math.floor(i.credit / i.quota * 100)}` : i.credit.toString();
        ne(u, i.credit ? "#0a95ff" : "#fb7185");
      } else {
        ne("", "#ffffff00");
      }
      re = i;
      return i;
    }
    oe();
    async function ze([e, t]) {
      let n = await fetch(e, t);
      return {
        headers: Object.fromEntries(n.headers.entries()),
        status: n.status,
        ok: n.ok,
        text: await n.text()
      };
    }
    async function Ve([e, t, n = 30000]) {
      let r = new AbortController();
      let o = setTimeout(() => {
        try {
          r.abort("timeout");
        } catch {}
      }, n);
      try {
        let a = await fetch(e, {
          ...t,
          signal: r.signal
        });
        let i = await a.blob();
        let s = new FileReader();
        await new Promise(c => {
          s.addEventListener("load", c);
          s.readAsDataURL(i);
        });
        return {
          headers: Object.fromEntries(a.headers.entries()),
          status: a.status,
          ok: a.ok,
          data: s.result,
          mime: i.type
        };
      } catch (a) {
        throw new Error(`fetch failed: ${a instanceof Error ? a.message : String(a)}`);
      } finally {
        clearTimeout(o);
      }
    }
    async function We(e) {
      if (!!e || !(e = await q(), !e)) {
        chrome.scripting.executeScript({
          target: {
            tabId: e,
            allFrames: true
          },
          files: ["lib/selector.js", "locate.js"],
          world: "ISOLATED",
          injectImmediately: true
        });
      }
    }
    var ae = {
      left: 1,
      right: 2,
      middle: 4,
      back: 8,
      forward: 16,
      none: 0
    };
    function Xe(e, t) {
      return new Promise((n, r) => {
        e.push(n);
        if (t) {
          setTimeout(() => {
            r(new Error("Signal wait timeout"));
          }, t);
        }
      });
    }
    function gt(e) {
      if (e.aborted) {
        return Promise.reject(e.reason ?? new DOMException("Aborted", "AbortError"));
      } else {
        return new Promise((t, n) => {
          e.addEventListener("abort", () => {
            n(e.reason ?? new DOMException("Aborted", "AbortError"));
          }, {
            once: true
          });
        });
      }
    }
    async function pt(e, t) {
      if (e <= 0) {
        return true;
      } else if (t) {
        if (t.aborted) {
          return false;
        } else {
          return await new Promise(n => {
            let r = null;
            let o = () => {
              if (r !== null) {
                clearTimeout(r);
                r = null;
              }
              t.removeEventListener("abort", a);
            };
            let a = () => {
              o();
              n(false);
            };
            t.addEventListener("abort", a);
            r = setTimeout(() => {
              o();
              n(true);
            }, e);
            if (t.aborted) {
              a();
            }
          });
        }
      } else {
        await new Promise(n => setTimeout(n, e));
        return true;
      }
    }
    var se = class {
      constructor() {
        this.counter = 0;
        this.entries = new Map();
      }
      begin(t) {
        this.abort(t);
        let n = new AbortController();
        let r = ++this.counter;
        this.entries.set(t, {
          id: r,
          controller: n
        });
        return {
          key: t,
          id: r,
          signal: n.signal
        };
      }
      abort(t) {
        let n = this.entries.get(t);
        if (!n) {
          return false;
        }
        this.entries.delete(t);
        try {
          n.controller.abort();
        } catch {}
        return true;
      }
      abortIfCurrent(t) {
        let n = this.entries.get(t.key);
        if (!n || n.id !== t.id) {
          return false;
        } else {
          return this.abort(t.key);
        }
      }
      end(t) {
        let n = this.entries.get(t.key);
        if (n && n.id === t.id) {
          this.entries.delete(t.key);
        }
      }
      isCurrent(t) {
        let n = this.entries.get(t.key);
        return !!n && n.id === t.id && !t.signal.aborted;
      }
      async sleep(t, n) {
        if (this.isCurrent(n)) {
          return await pt(t, n.signal);
        } else {
          return false;
        }
      }
      async run(t, n) {
        let r = this.begin(t);
        try {
          return await n(r);
        } finally {
          this.end(r);
        }
      }
      async waitSignal(t, n, r) {
        if (!this.isCurrent(r)) {
          return "aborted";
        }
        try {
          await Promise.race([Xe(t, n), gt(r.signal)]);
          if (this.isCurrent(r)) {
            return "signaled";
          } else {
            return "aborted";
          }
        } catch {
          if (this.isCurrent(r)) {
            return "timeout";
          } else {
            return "aborted";
          }
        }
      }
    };
    function k() {
      return chrome.debugger !== undefined;
    }
    async function C() {
      try {
        let e = await chrome.tabs.query({
          active: true,
          currentWindow: true
        });
        if (e.length === 0) {
          return undefined;
        } else {
          return e[0].id;
        }
      } catch {
        return;
      }
    }
    var m = new se();
    async function Ze(e) {
      if (!k() || (e = e ?? (await C()), e === undefined)) {
        return false;
      } else {
        return m.abort(e);
      }
    }
    var E = new Map();
    var xe = new Map();
    var W = new Set();
    if (k()) {
      chrome.debugger.onEvent.addListener(async (t, n, r) => {
        if (!t.tabId) {
          return;
        }
        let o = t.tabId;
        let a = t.sessionId ?? "root";
        if (!E.has(o)) {
          E.set(o, new Map());
        }
        let i = E.get(o);
        if (n === "Target.attachedToTarget") {
          let {
            sessionId: s,
            targetInfo: c
          } = r;
          xe.set(c.targetId, s);
          if (!i.has(s)) {
            i.set(s, []);
          }
          try {
            let u = {
              tabId: o,
              sessionId: s
            };
            await chrome.debugger.sendCommand(u, "DOM.enable");
            await chrome.debugger.sendCommand(u, "Runtime.enable");
          } catch {}
        } else if (n === "Target.detachedFromTarget") {
          let {
            sessionId: s,
            targetId: c
          } = r;
          xe.delete(c);
          i.delete(s);
        } else if (n === "Runtime.executionContextCreated") {
          let {
            context: s
          } = r;
          let {
            id: c,
            auxData: u
          } = s;
          if (u && u.isDefault) {
            let l = i.get(a) || [];
            l.push({
              contextId: c,
              frameId: u.frameId
            });
            i.set(a, l);
          }
        } else if (n === "Runtime.executionContextDestroyed") {
          let s = i.get(a);
          if (s) {
            let {
              executionContextId: c
            } = r;
            let u = s.filter(l => l.contextId !== c);
            i.set(a, u);
          }
        }
      });
      chrome.debugger.onDetach.addListener((t, n) => {
        if (t.tabId) {
          W.delete(t.tabId);
          E.delete(t.tabId);
        }
      });
    }
    function ve(e) {
      return typeof e == "object" && e !== null && "message" in e && typeof e.message == "string";
    }
    async function ce(e) {
      if (!k() || (e = e ?? (await C()), e === undefined)) {
        return false;
      }
      try {
        await chrome.debugger.attach({
          tabId: e
        }, "1.3");
        W.add(e);
        if (!E.has(e)) {
          E.set(e, new Map());
        }
        return true;
      } catch (t) {
        if (ve(t) && t.message.includes("already attached")) {
          W.add(e);
          return true;
        } else {
          return false;
        }
      }
    }
    async function et(e) {
      if (!k() || (e = e ?? (await C()), e === undefined)) {
        return false;
      }
      try {
        await chrome.debugger.detach({
          tabId: e
        });
        W.delete(e);
        E.delete(e);
        return true;
      } catch (t) {
        if (ve(t) && t.message.includes("not attached")) {
          W.delete(e);
          E.delete(e);
          return true;
        } else {
          return false;
        }
      }
    }
    async function x(e, t, n = {}, r) {
      if (!k() || (e = e ?? (await C()), e === undefined) || !W.has(e) && !(await ce(e))) {
        return null;
      }
      try {
        let o = {
          tabId: e,
          sessionId: r
        };
        return await chrome.debugger.sendCommand(o, t, n);
      } catch {
        return null;
      }
    }
    async function O(e) {
      if (!k() || (e = e ?? (await C()), e === undefined)) {
        return false;
      }
      await ce(e);
      let t = E.get(e);
      if (!t.has("root")) {
        t.set("root", []);
      }
      await x(e, "Page.enable");
      await x(e, "DOM.enable");
      await x(e, "Runtime.enable");
      await x(e, "Target.setAutoAttach", {
        autoAttach: true,
        waitForDebuggerOnStart: false,
        flatten: true
      });
      return true;
    }
    async function tt(e, t) {
      let n = await x(e, "Page.getLayoutMetrics", {}, t);
      if (n && n.cssContentSize) {
        return {
          w: n.cssContentSize.width,
          h: n.cssContentSize.height
        };
      } else {
        return null;
      }
    }
    async function Te(e, t, n, r, o) {
      let i = 0;
      let s = t;
      let c = n;
      let u = r;
      let l = o;
      let p = 0;
      let g = 0;
      let b = null;
      let w = null;
      let d = null;
      let T = null;
      while (i++ < 50) {
        let I = await x(e, "Page.getFrameTree", {}, c);
        let B = I ? Me(I.frameTree, s) : null;
        if (B === null) {
          return null;
        }
        if (!B.parentId) {
          let f = await tt(e);
          if (f !== null) {
            p = f.w;
            g = f.h;
          }
          return {
            x: u,
            y: l,
            w: p,
            h: g,
            fx: b ?? 0,
            fy: w ?? 0,
            fw: d ?? p,
            fh: T ?? g
          };
        }
        let h = B.parentId;
        let y = xe.get(h);
        if (y === undefined && c !== undefined && Me(I.frameTree, h) !== null) {
          y = c;
        }
        try {
          let f = await x(e, "DOM.getFrameOwner", {
            frameId: s
          }, y);
          if (f === null || !f.backendNodeId) {
            throw new Error(`could not get owner for frame ${s}`);
          }
          let M = 0;
          let P = 0;
          let R = 0;
          let $ = 0;
          let j = false;
          try {
            let v = await x(e, "DOM.getBoxModel", {
              backendNodeId: f.backendNodeId
            }, y);
            if (v && v.model && v.model.content) {
              M = v.model.content[0];
              P = v.model.content[1];
              R = v.model.width;
              $ = v.model.height;
              j = true;
            }
          } catch {}
          if (!j) {
            try {
              let v = await x(e, "DOM.resolveNode", {
                backendNodeId: f.backendNodeId
              }, y);
              if (v && v.object) {
                let L = await x(e, "Runtime.callFunctionOn", {
                  objectId: v.object.objectId,
                  functionDeclaration: `function() {
                                  const r = this.getBoundingClientRect();
                                  const s = window.getComputedStyle(this);
                                  return {
                                      x: r.left + this.clientLeft + (parseFloat(s.paddingLeft) || 0),
                                      y: r.top + this.clientTop + (parseFloat(s.paddingTop) || 0),
                                      w: r.width - (parseFloat(s.paddingLeft) || 0) - (parseFloat(s.paddingRight) || 0),
                                      h: r.height - (parseFloat(s.paddingTop) || 0) - (parseFloat(s.paddingBottom) || 0),
                                  };
                              }`,
                  returnByValue: true
                }, y);
                if (L && L.result && L.result.value && typeof L.result.value == "object") {
                  let F = L.result.value;
                  M = F.x;
                  P = F.y;
                  R = F.w;
                  $ = F.h;
                  j = true;
                }
              }
            } catch {}
          }
          if (j) {
            b = b ?? M;
            w = w ?? P;
            d = d ?? R;
            T = T ?? $;
          }
          u += M;
          l += P;
          s = h;
          c = y;
        } catch {
          return null;
        }
      }
      return {
        x: u,
        y: l,
        w: p,
        h: g,
        fx: b ?? 0,
        fy: w ?? 0,
        fw: d ?? 0,
        fh: T ?? 0
      };
    }
    async function Pe(e, t, n = 5) {
      let r = E.get(e);
      if (!r) {
        return null;
      }
      for (let o = 0; o < n; o++) {
        for (let [a, i] of r.entries()) {
          let s = a === "root" ? {
            tabId: e
          } : {
            tabId: e,
            sessionId: a
          };
          for (let c = i.length - 1; c >= 0; c--) {
            let u = i[c];
            try {
              let l = await chrome.debugger.sendCommand(s, "Runtime.evaluate", {
                expression: `document.documentElement.getAttribute('data-frame-token') === '${t}'`,
                contextId: u.contextId,
                returnByValue: true
              });
              if (l.result && l.result.value === true) {
                return {
                  sessionId: a === "root" ? undefined : a,
                  frameId: u.frameId
                };
              }
            } catch (l) {
              if (ve(l) && l.message.includes("Cannot find context")) {
                i.splice(c, 1);
              }
            }
          }
        }
        await N(50);
      }
      return null;
    }
    function Me(e, t) {
      if (e.frame.id === t) {
        return {
          ...e.frame,
          parentId: e.frame.parentId
        };
      }
      if (e.childFrames) {
        for (let n of e.childFrames) {
          let r = Me(n, t);
          if (r !== null) {
            return r;
          }
        }
      }
      return null;
    }
    async function nt(e, t, n) {
      if (!k() || (e = e ?? (await C()), e === undefined)) {
        return null;
      }
      await O(e);
      t = t ?? 0;
      let r = await Pe(e, n);
      if (r === null) {
        return null;
      }
      let o = await Te(e, r.frameId, r.sessionId, 0, 0);
      if (o === null) {
        return null;
      } else {
        return {
          x: o.fx,
          y: o.fy,
          w: o.fw,
          h: o.fh
        };
      }
    }
    function Ke(e, t, n, r, o) {
      let a = 1 - e;
      return Math.pow(a, 3) * t + Math.pow(a, 2) * 3 * e * n + a * 3 * Math.pow(e, 2) * r + Math.pow(e, 3) * o;
    }
    function ft(e) {
      return 1 - Math.pow(1 - e, 2);
    }
    async function Qe(e, t, n = 2, r = 16) {
      let o = n + (1 - Math.sin(Math.PI * t)) * (r - n);
      return await m.sleep(o, e);
    }
    var bt = 100;
    var ht = 20000;
    var _e = new Map();
    function ie(e, t, n = 1) {
      if (e === null || t === null) {
        return false;
      } else {
        return Math.abs(e.x - t.x) < n && Math.abs(e.y - t.y) < n;
      }
    }
    var yt = 25;
    var we = new Map();
    async function _t(e, t, n, r, o, a, i, s, c = 250, u = 0.2) {
      if (!m.isCurrent(e) || n === "mouseReleased") {
        return;
      }
      let l = we.get(t) || {
        positions: [],
        timeout: null
      };
      let p = Date.now();
      l.positions = l.positions.filter(b => p - (b.timestamp || 0) < c);
      if (n !== "mouseMoved" || !l.positions.some(b => ie(b, {
        x: r,
        y: o
      }, Math.floor(a * u)))) {
        if (l.positions.length > 0) {
          let b = l.positions[l.positions.length - 1];
          let w = r - b.x;
          let d = o - b.y;
          let T = Math.sqrt(w * w + d * d);
          let I = Math.ceil(T / (a * u));
          for (let B = 1; B < I; B++) {
            if (!m.isCurrent(e)) {
              return;
            }
            let h = B / I;
            let y = Math.round(b.x + w * h);
            let f = Math.round(b.y + d * h);
            l.positions.push({
              x: y,
              y: f,
              timestamp: p
            });
            await Ye(t, n, y, f, a, i, s, c);
            if (!m.isCurrent(e)) {
              return;
            }
          }
        }
        l.positions.push({
          x: r,
          y: o,
          timestamp: p
        });
        if (l.positions.length > yt) {
          l.positions.shift();
        }
        if (l.timeout) {
          clearTimeout(l.timeout);
        }
        l.timeout = setTimeout(() => {
          we.delete(t);
        }, c + 100);
        we.set(t, l);
        if (m.isCurrent(e)) {
          await Ye(t, n, r, o, a, i, s, c);
        }
      }
    }
    async function Ye(e, t, n, r, o, a, i, s = 1200) {
      let u = `(() => {
          return window.requestAnimationFrame(() => {
              const dot = document.createElement('div')
              document.documentElement.append(dot)
              dot.style.cssText = '${`
          position: fixed !important;
          opacity: 1.0 !important;
          width: ${o}px !important;
          height: ${o}px !important;
          top: ${r}px !important;
          left: ${n}px !important;
          transform: translate(-50%, -50%) !important;
          background-color: ${a} !important;
          border: ${i}px solid white !important;
          border-radius: 50% !important;
          z-index: 2147483647 !important;
          pointer-events: none !important;
          transition: opacity ${s}ms ease-in !important;
          will-change: opacity !important;
      `.replace(/\n/g, " ")}'
  
              window.requestAnimationFrame(() => {
                  try {
                      dot.style.opacity = '0'
                  } catch (e) {}
              })
  
              setTimeout(() => {
                  try {
                      dot.remove()
                  } catch (e) {}
              }, ${s} + 100)
          })
      })()`;
      await x(e, "Runtime.evaluate", {
        expression: u,
        includeCommandLineAPI: false,
        returnByValue: false
      });
    }
    async function rt(e, t, n) {
      if (!k() || (e = e ?? (await C()), e === undefined) || !(await O(e))) {
        return false;
      }
      t = t ?? 0;
      let o = await Pe(e, n);
      return o !== null && (await Te(e, o.frameId, o.sessionId, 0, 0)) !== null;
    }
    async function ue(e, t, n, r, o, a, i, s, c, u) {
      if (!k() || (e = e ?? (await C()), e === undefined)) {
        return false;
      }
      let l = !!u;
      u = u ?? m.begin(e);
      try {
        await O(e);
        if (!m.isCurrent(u)) {
          return false;
        }
        t = t ?? 0;
        let p = await Pe(e, n);
        if (p === null || !m.isCurrent(u)) {
          return false;
        }
        let g = await Te(e, p.frameId, p.sessionId, o, a);
        if (g === null) {
          return false;
        }
        let {
          x: b,
          y: w,
          w: d,
          h: T
        } = g;
        if (m.isCurrent(u)) {
          return await Q(e, r, b, w, d, T, i, s, c, u);
        } else {
          return false;
        }
      } finally {
        if (!l) {
          m.end(u);
        }
      }
    }
    async function Q(e, t, n, r, o, a, i, s, c, u) {
      if (!k() || (e = e ?? (await C()), e === undefined)) {
        return false;
      }
      let l = !!u;
      u = u ?? m.begin(e);
      try {
        await O(e);
        if (!m.isCurrent(u)) {
          return false;
        }
        if (o === undefined && a === undefined) {
          let h = await tt(e);
          if (h !== null) {
            o = h.w;
            a = h.h;
          }
        }
        o = o ?? 0;
        a = a ?? 0;
        if (!m.isCurrent(u)) {
          return false;
        }
        let p = _e.get(e) || {
          positions: [],
          timeout: null
        };
        clearTimeout(p.timeout ?? undefined);
        p.timeout = setTimeout(() => _e.delete(e), ht);
        let g = [...p.positions];
        for (let h = g.length; h < 2; h++) {
          g.push({
            x: n + (Math.random() - 0.5) * o,
            y: r + (Math.random() - 0.5) * a
          });
        }
        let b = g.slice().reverse();
        let w = {
          x: n,
          y: r
        };
        let d = b.find(h => !ie(h, w)) || null;
        let T = b.find(h => !ie(h, w) && !ie(h, d)) || null;
        let I = 50;
        let B = 8;
        if (d && (d.x !== n || d.y !== r)) {
          if (!m.isCurrent(u)) {
            return false;
          }
          if (c === "linear") {
            let h = Math.hypot(n - d.x, r - d.y);
            let y = Math.min(I, Math.ceil(h / B));
            for (let f = 1; f <= y; f++) {
              if (!m.isCurrent(u)) {
                return false;
              }
              let M = f / y;
              let P = {
                x: Math.floor(f === y ? 0 : (Math.random() - 0.5) * 1.2),
                y: Math.floor(f === y ? 0 : (Math.random() - 0.5) * 1.2)
              };
              let R = {
                x: d.x + (n - d.x) * M + P.x,
                y: d.y + (r - d.y) * M + P.y
              };
              await Se(e, "mouseMoved", R.x, R.y, i, 0, u);
              if (!(await Qe(u, M))) {
                return false;
              }
              if (new Set([y + 3, Math.ceil(y * 0.25), Math.ceil(y * 0.5), Math.ceil(y * 0.75), y - 3]).has(f)) {
                g.push(R);
              }
            }
          } else {
            let h = w.x - d.x;
            let y = w.y - d.y;
            let f = Math.hypot(h, y);
            let M = d;
            let P = {
              x: 0,
              y: 0
            };
            let R = {
              x: 0,
              y: 0
            };
            let $ = w;
            if (T) {
              let A = Math.hypot(d.x - T.x, d.y - T.y);
              if (A > 1) {
                let Y = (d.x - T.x) / A;
                let Z = (d.y - T.y) / A;
                let X = f * 0.5;
                P.x = d.x + Y * X;
                P.y = d.y + Z * X;
              }
            } else {
              P.x = M.x + ($.x - M.x) * 0.2 + (Math.random() - 0.5) * 50;
              P.y = M.y + ($.y - M.y) * 0.2 + (Math.random() - 0.5) * 50;
            }
            let j = -y;
            let v = h;
            let L = Math.random() > 0.5 ? 1 : -1;
            let F = f * (0.2 + Math.random() * 0.3);
            R.x = n - h * 0.4 + j / f * F * L;
            R.y = r - y * 0.4 + v / f * F * L;
            let D = Math.min(I, Math.ceil(f * 1.2 / B));
            for (let A = 1; A <= D; A++) {
              if (!m.isCurrent(u)) {
                return false;
              }
              let Y = {
                x: Math.floor(A === D ? 0 : (Math.random() - 0.5) * 1.2),
                y: Math.floor(A === D ? 0 : (Math.random() - 0.5) * 1.2)
              };
              let Z = A / D;
              let X = ft(Z);
              let le = {
                x: Ke(X, M.x, P.x, R.x, $.x) + Y.x,
                y: Ke(X, M.y, P.y, R.y, $.y) + Y.y
              };
              await Se(e, "mouseMoved", le.x, le.y, i, 0, u);
              if (!(await Qe(u, Z))) {
                return false;
              }
              if (new Set([D + 3, Math.ceil(D * 0.25), Math.ceil(D * 0.5), Math.ceil(D * 0.75), D - 3]).has(A)) {
                g.push(le);
              }
            }
          }
        }
        if (m.isCurrent(u)) {
          g.push(w);
          _e.set(e, {
            positions: g.slice(-bt),
            timeout: p.timeout
          });
          return await Se(e, t, n, r, i, s, u);
        } else {
          return false;
        }
      } finally {
        if (!l) {
          m.end(u);
        }
      }
    }
    async function Se(e, t, n, r, o, a, i) {
      let s = !!i;
      i = i ?? m.begin(e);
      try {
        await _t(i, e, t, n, r, t === "mouseMoved" ? 32 : 96, t === "mouseMoved" ? "rgba(10, 149, 255, 0.4)" : "rgba(10, 149, 255, 0.8)", t === "mouseMoved" ? 0 : 3, t === "mouseMoved" ? 1000 : 500);
        if (!m.isCurrent(i)) {
          return false;
        }
        o = o ?? "left";
        a = a ?? 1;
        if (t === "mouseMoved") {
          a = 0;
        }
        let g = {
          type: t,
          x: n,
          y: r,
          button: o,
          buttons: ae[o] ?? 0,
          clickCount: a
        };
        return (await x(e, "Input.dispatchMouseEvent", g)) !== null;
      } finally {
        if (!s) {
          m.end(i);
        }
      }
    }
    async function ot(e, t, n, r, o, a, i, s) {
      if (!k() || (e = e ?? (await C()), e === undefined)) {
        return false;
      }
      let c = !!s;
      s = s ?? m.begin(e);
      let u = false;
      let l = false;
      try {
        await O(e);
        if (!m.isCurrent(s) || (a = a ?? "left", i = i ?? 30, u = await ue(e, t, n, "mousePressed", r, o, a, undefined, undefined, s), !(await m.sleep(i, s)))) {
          return false;
        } else {
          l = await ue(e, t, n, "mouseReleased", r, o, a, undefined, undefined, s);
          return u && l;
        }
      } finally {
        if (u && !l) {
          try {
            await x(e, "Input.dispatchMouseEvent", {
              type: "mouseReleased",
              x: r,
              y: o,
              button: a,
              buttons: ae[a] ?? 0,
              clickCount: 1
            });
          } catch {}
        }
        if (!c) {
          m.end(s);
        }
      }
    }
    async function at(e, t, n, r, o, a) {
      if (!k() || (e = e ?? (await C()), e === undefined)) {
        return false;
      }
      let i = !!a;
      a = a ?? m.begin(e);
      let s = false;
      let c = false;
      try {
        await O(e);
        if (!m.isCurrent(a) || (r = r ?? "left", o = o ?? 30, s = await Q(e, "mousePressed", t, n, undefined, undefined, r, undefined, undefined, a), !(await m.sleep(o, a)))) {
          return false;
        } else {
          c = await Q(e, "mouseReleased", t, n, undefined, undefined, r, undefined, undefined, a);
          return s && c;
        }
      } finally {
        if (s && !c) {
          try {
            await x(e, "Input.dispatchMouseEvent", {
              type: "mouseReleased",
              x: t,
              y: n,
              button: r,
              buttons: ae[r] ?? 0,
              clickCount: 1
            });
          } catch {}
        }
        if (!i) {
          m.end(a);
        }
      }
    }
    var wt = {
      "echo::sender": (e, t) => t,
      "log::getLogs": Fe,
      "settings::get": V,
      "settings::update": ([e]) => je(e),
      "api::fetchStatus": oe,
      "api::getCachedStatus": Je,
      "api::recognition": ([e]) => Ge(e),
      "tab::getCurrentId": q,
      "tab::getCurrentJSON": Oe,
      "tab::getCurrentURL": He,
      "tab::getURL": Le,
      "tab::registerDetectedCaptcha": Ae,
      "tab::getDetectedCaptchas": Ee,
      "tab::broadcast": ([e]) => Ue(e),
      "fetch::universalFetch": ze,
      "fetch::asData": Ve,
      "locator::inject": (e, t) => We(t?.tab?.id),
      "debugger::abortRunningSequence": (e, t) => Ze(t?.tab?.id),
      "debugger::attach": (e, t) => ce(t?.tab?.id),
      "debugger::enable": (e, t) => O(t?.tab?.id),
      "debugger::detach": (e, t) => et(t?.tab?.id),
      "debugger::command": ([e, t], n) => x(n?.tab?.id, e, t),
      "debugger::mouseCapable": ([e], t) => rt(t?.tab?.id, t?.frameId, e),
      "debugger::mouse": ([e, t, n, r, o, a, i], s) => ue(s?.tab?.id, s?.frameId, e, t, n, r, o, a, i),
      "debugger::mouseAbs": ([e, t, n, r, o, a], i) => Q(i?.tab?.id, e, t, n, undefined, undefined, r, o, a),
      "debugger::click": ([e, t, n, r, o], a) => ot(a?.tab?.id, a?.frameId, e, t, n, r, o),
      "debugger::clickAbs": ([e, t, n, r], o) => at(o?.tab?.id, e, t, n, r),
      "debugger::locateFrame": ([e], t) => nt(t?.tab?.id, t?.frameId, e)
    };
    S.runtime.onMessage.addListener((e, t, n) => {
      let r = Ie(e[0]);
      let o = e[1];
      let a = e.slice(2);
      let i = wt[o];
      if (i) {
        Promise.resolve(i(a, t)).then(s => {
          n([r, s]);
        }).catch(s => {
          n([r, "" + s]);
        });
        return true;
      } else {
        n([r, null]);
        return true;
      }
    });
  })();