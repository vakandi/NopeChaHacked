(() => {
    var u = chrome;
    var W = "https://api.nopecha.com";
    var o = "https://www.nopecha.com";
    var y = "https://developers.nopecha.com";
    var j = "https://nopecha.com/api-reference/";
    var Y = {
      doc: {
        url: y,
        automation: {
          url: `${y}/guides/extension_advanced/#automation-build`
        }
      },
      ref: {
        url: j
      },
      api: {
        base: W,
        recognition: "/v1/recognition",
        status: "/v1/status"
      },
      www: {
        url: o,
        annoucement: {
          url: `${o}/json/announcement.json`
        },
        demo: {
          url: `${o}/captcha`,
          hcaptcha: {
            url: `${o}/captcha/hcaptcha`
          },
          recaptcha: {
            url: `${o}/captcha/recaptcha`
          },
          funcaptcha: {
            url: `${o}/captcha/funcaptcha`
          },
          awscaptcha: {
            url: `${o}/captcha/awscaptcha`
          },
          textcaptcha: {
            url: `${o}/captcha/textcaptcha`
          },
          turnstile: {
            url: `${o}/captcha/turnstile`
          },
          perimeterx: {
            url: `${o}/captcha/perimeterx`
          },
          geetest: {
            url: `${o}/captcha/geetest`
          },
          lemincaptcha: {
            url: `${o}/captcha/lemincaptcha`
          }
        },
        manage: {
          url: `${o}/manage`
        },
        pricing: {
          url: `${o}/pricing`
        },
        setup: {
          url: `${o}/setup`
        }
      },
      discord: {
        url: `${o}/discord`
      },
      github: {
        url: `${o}/github`,
        release: {
          url: `${o}/github/release`
        }
      }
    };
    function S(e) {
      let t = ("1c5971fa1a81de2a4f3eff34065e9d80eb0e16f5970375cf0b93dd1f42a8fb93" + e).split("").map(n => n.charCodeAt(0));
      return M(t);
    }
    var _ = new Uint32Array(256);
    for (let e = 256; e--;) {
      let t = e;
      for (let n = 8; n--;) {
        t = t & 1 ? t >>> 1 ^ -306674912 : t >>> 1;
      }
      _[e] = t;
    }
    function M(e) {
      let t = -1;
      for (let n of e) {
        t = t >>> 8 ^ _[t & 255 ^ n];
      }
      return (t ^ -1) >>> 0;
    }
    async function a(e, t) {
      let n = `${[+new Date(), performance.now(), Math.random()]}`;
      let [s, c] = await new Promise(g => {
        u.runtime.sendMessage([n, e, ...t], p => {
          g(p);
        });
      });
      if (s === S(n)) {
        return c;
      }
    }
    function x() {
      let e;
      return t => e || (e = t().finally(() => e = undefined), e);
    }
    var i;
    var F = x();
    function C() {
      return F(async () => {
        i ||= await a("settings::get", []);
        return i;
      });
    }
    function A(e) {
      if (i) {
        i = {
          ...i,
          ...e
        };
        B(i);
      }
    }
    function f() {
      return i;
    }
    function r(e) {
      return new Promise(t => setTimeout(t, e));
    }
    var k = [];
    function h(e, t) {
      e.timedout = false;
      k.push(e);
      let n;
      let s = setInterval(async () => {
        if (!(await q(e, f()))) {
          clearTimeout(n);
          clearInterval(s);
        }
      }, 400);
      if (t) {
        n = setTimeout(() => clearInterval(s), t);
        e.timedout = true;
      }
    }
    async function q(e, t) {
      if (e.timedout) {
        return false;
      }
      let n = e.condition(t);
      if (n === e.running()) {
        return false;
      }
      if (!n && e.running()) {
        e.quit();
        return false;
      }
      if (n && !e.running()) {
        while (!e.ready()) {
          await r(200);
        }
        e.start();
        return false;
      }
    }
    function B(e) {
      k.forEach(t => q(t, e));
    }
    function R() {
      u.runtime.connect({
        name: "stream"
      }).onMessage.addListener(t => {
        if (t.event === "settingsUpdate") {
          A(t.settings);
        }
      });
    }
    function b(e) {
      if (document.readyState !== "loading") {
        setTimeout(e, 0);
      } else {
        let t;
        t = () => {
          removeEventListener("DOMContentLoaded", t);
          e();
        };
        addEventListener("DOMContentLoaded", t);
      }
    }
    var K;
    var w = false;
    function L() {
      return !!document.querySelector("#captcha-container") && !!document.querySelector("#amzn-captcha-verify-button");
    }
    function $() {
      w = true;
      G();
    }
    function H() {
      K.disconnect();
      w = false;
    }
    function T() {
      return w;
    }
    async function G() {
      await r(400);
      document.querySelector("#amzn-captcha-verify-button")?.click();
    }
    function E() {
      if (document.querySelector("script[src*=\"awswaf\"]") || P(document)) {
        return true;
      }
      for (let e of document.querySelectorAll("awswaf-captcha")) {
        let t = e.shadowRoot;
        if (P(t)) {
          return true;
        }
      }
      return false;
    }
    function P(e) {
      let t = e.querySelector("#amzn-captcha-verify-button, #amzn-btn-verify-internal");
      return !!e.querySelector("#captcha-container, .amzn-captcha-modal") || !!t;
    }
    async function N(e, t) {
      let n = {
        v: u.runtime.getManifest().version,
        key: J(e)
      };
      n.url = await a("tab::getURL", []);
      return n;
    }
    function J(e) {
      if (!e.keys || !e.keys.length) {
        return e.key;
      } else {
        return e.keys[Math.floor(Math.random() * e.keys.length)];
      }
    }
    var d;
    var v = false;
    function z() {
      if (D(document)) {
        return true;
      }
      for (let e of document.querySelectorAll("awswaf-captcha")) {
        let t = e.shadowRoot;
        if (D(t)) {
          return true;
        }
      }
      return false;
    }
    function I() {
      v = true;
      let e = t => {
        t.filter(n => n.type === "childList" && n.addedNodes.length).map(n => [...n.addedNodes]).flat().filter(n => n.nodeName === "AWSWAF-CAPTCHA").map(n => n.shadowRoot).forEach(n => {
          d.observe(n, {
            subtree: true,
            childList: true
          });
          l(n);
        });
        if ([3, 4, 5].includes(t.length)) {
          l(t[0].target.parentElement);
        } else if (t.length === 1 && t[0].addedNodes.length && t[0].addedNodes[0].id === "root") {
          l(t[0].addedNodes[0]);
        }
      };
      d = new MutationObserver(e);
      d.observe(document, {
        subtree: true,
        childList: true
      });
      l(document);
      document.querySelectorAll("awswaf-captcha").forEach(t => {
        let n = t.shadowRoot;
        d.observe(n, {
          subtree: true,
          childList: true
        });
        l(n);
      });
    }
    function U() {
      d.disconnect();
      v = false;
    }
    function Q() {
      return v;
    }
    function l(e) {
      let t = e.querySelector("#amzn-btn-audio, #amzn-btn-audio-internal");
      if (!e.querySelector("audio")) {
        t?.click();
      }
      if (e.querySelector("audio")) {
        V(e);
      }
      if (e.querySelector("audio") || t) {
        a("tab::registerDetectedCaptcha", ["awscaptcha"]);
      }
    }
    function D(e) {
      let t = e.querySelector("#amzn-btn-audio, #amzn-btn-audio-internal");
      return !!e.querySelector("audio") || !!t;
    }
    var O;
    async function V(e) {
      let t = e.querySelector("audio").src.replace("data:audio/aac;base64,", "");
      if (t === O || (O = t, !t)) {
        return;
      }
      let n = f();
      let s = new Date().valueOf();
      let c = await a("api::recognition", [{
        type: "awscaptcha",
        audio_data: [t],
        ...(await N(n))
      }]);
      if (!c || "error" in c) {
        return;
      }
      let g = new Date().valueOf();
      if (n.awscaptcha_solve_delay) {
        let m = n.awscaptcha_solve_delay_time - g + s;
        if (m > 0) {
          await r(m);
        }
      }
      let p = c.data[0];
      if (p) {
        e.querySelector("input").value = p;
        await r(200);
        e.querySelector("#amzn-btn-verify-internal")?.click();
      } else {
        e.querySelector("#amzn-btn-refresh-internal")?.click();
      }
    }
    async function X() {
      let e = false;
      for (let n = 0; n < 3; n++) {
        await r(1000);
        if (E()) {
          e = true;
          break;
        }
      }
      if (!e) {
        return;
      }
      R();
      await C();
      await a("tab::registerDetectedCaptcha", ["awscaptcha"]);
      let t = location.hostname;
      h({
        name: "awscaptcha/auto-open",
        condition: n => n.enabled && n.awscaptcha_auto_open && !n.disabled_hosts.includes(t),
        ready: L,
        start: $,
        quit: H,
        running: T
      });
      h({
        name: "awscaptcha/auto-solve",
        condition: n => n.enabled && n.awscaptcha_auto_solve && !n.disabled_hosts.includes(t),
        ready: z,
        start: I,
        quit: U,
        running: Q
      });
    }
    b(X);
  })();