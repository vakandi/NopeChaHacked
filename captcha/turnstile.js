(() => {
    var d = chrome;
    var H = "https://api.nopecha.com";
    var o = "https://www.nopecha.com";
    var v = "https://developers.nopecha.com";
    var q = "https://nopecha.com/api-reference/";
    var U = {
      doc: {
        url: v,
        automation: {
          url: `${v}/guides/extension_advanced/#automation-build`
        }
      },
      ref: {
        url: q
      },
      api: {
        base: H,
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
    function w(e) {
      let t = ("1c5971fa1a81de2a4f3eff34065e9d80eb0e16f5970375cf0b93dd1f42a8fb93" + e).split("").map(n => n.charCodeAt(0));
      return y(t);
    }
    var M = new Uint32Array(256);
    for (let e = 256; e--;) {
      let t = e;
      for (let n = 8; n--;) {
        t = t & 1 ? t >>> 1 ^ -306674912 : t >>> 1;
      }
      M[e] = t;
    }
    function y(e) {
      let t = -1;
      for (let n of e) {
        t = t >>> 8 ^ M[t & 255 ^ n];
      }
      return (t ^ -1) >>> 0;
    }
    async function r(e, t) {
      let n = `${[+new Date(), performance.now(), Math.random()]}`;
      let [s, c] = await new Promise(b => {
        d.runtime.sendMessage([n, e, ...t], m => {
          b(m);
        });
      });
      if (s === w(n)) {
        return c;
      }
    }
    function E() {
      let e;
      return t => e || (e = t().finally(() => e = undefined), e);
    }
    var u;
    var F = E();
    function C() {
      return F(async () => {
        u ||= await r("settings::get", []);
        return u;
      });
    }
    function S(e) {
      if (u) {
        u = {
          ...u,
          ...e
        };
        B(u);
      }
    }
    function i() {
      return u;
    }
    function a(e) {
      return new Promise(t => setTimeout(t, e));
    }
    var P = [];
    function x(e, t) {
      e.timedout = false;
      P.push(e);
      let n;
      let s = setInterval(async () => {
        if (!(await k(e, i()))) {
          clearTimeout(n);
          clearInterval(s);
        }
      }, 400);
      if (t) {
        n = setTimeout(() => clearInterval(s), t);
        e.timedout = true;
      }
    }
    async function k(e, t) {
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
          await a(200);
        }
        e.start();
        return false;
      }
    }
    function B(e) {
      P.forEach(t => k(t, e));
    }
    function T() {
      d.runtime.connect({
        name: "stream"
      }).onMessage.addListener(t => {
        if (t.event === "settingsUpdate") {
          S(t.settings);
        }
      });
    }
    function f(e) {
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
    function J() {
      return true;
    }
    function j() {
      let e = `verify_${Math.random().toString(36).slice(2)}`;
      document.documentElement.setAttribute("data-frame-token", e);
      return e;
    }
    function L() {
      document.documentElement.removeAttribute("data-frame-token");
    }
    async function R() {
      if (!J()) {
        return null;
      }
      await r("debugger::enable", []);
      let e = j();
      try {
        let t = await r("debugger::locateFrame", [e]);
        if (t !== null) {
          return t;
        }
      } catch {} finally {
        L();
      }
      return null;
    }
    var l = false;
    function A() {
      return true;
    }
    function I() {
      if (!l) {
        l = true;
        O();
      }
    }
    function N() {
      l = false;
    }
    function D() {
      return l;
    }
    async function O() {
      await a(1000);
      for (let e = 0; e < 3; e++) {
        let t = i();
        if (t.turnstile_solve_delay && t.turnstile_solve_delay_time > 0) {
          await a(t.turnstile_solve_delay_time);
        }
        await r("debugger::enable", []);
        await a(2500);
        let n = await R();
        if (n === null) {
          await a(2500);
          continue;
        }
        let {
          x: s,
          y: c,
          w: b,
          h: m
        } = n;
        let $ = 16;
        let p = 30;
        let g = 4;
        let h = {
          x: Math.floor((Math.random() - 0.5) * 0.5 * Math.max(p - g * 2, 0)),
          y: Math.floor((Math.random() - 0.5) * 0.5 * Math.max(p - g * 2, 0))
        };
        let _ = {
          x: s + $ + Math.floor(p / 2) + h.x,
          y: c + Math.floor(m / 2) + h.y
        };
        await r("debugger::clickAbs", [_.x, _.y, "left", 30 + Math.random() * 30]);
        await a(10000);
      }
      l = false;
    }
    async function G() {
      T();
      await C();
      await r("tab::registerDetectedCaptcha", ["turnstile"]);
      let e = location.hostname;
      x({
        name: "turnstile/auto-solve",
        condition: t => t.enabled && t.turnstile_auto_solve && !t.disabled_hosts.includes(e),
        ready: A,
        start: I,
        quit: N,
        running: D
      });
    }
    f(G);
  })();