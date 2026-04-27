(() => {
    var s = chrome;
    var R = "https://api.nopecha.com";
    var o = "https://www.nopecha.com";
    var f = "https://developers.nopecha.com";
    var T = "https://nopecha.com/api-reference/";
    var E = {
      doc: {
        url: f,
        automation: {
          url: `${f}/guides/extension_advanced/#automation-build`
        }
      },
      ref: {
        url: T
      },
      api: {
        base: R,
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
    function b(e) {
      let t = ("1c5971fa1a81de2a4f3eff34065e9d80eb0e16f5970375cf0b93dd1f42a8fb93" + e).split("").map(n => n.charCodeAt(0));
      return v(t);
    }
    var h = new Uint32Array(256);
    for (let e = 256; e--;) {
      let t = e;
      for (let n = 8; n--;) {
        t = t & 1 ? t >>> 1 ^ -306674912 : t >>> 1;
      }
      h[e] = t;
    }
    function v(e) {
      let t = -1;
      for (let n of e) {
        t = t >>> 8 ^ h[t & 255 ^ n];
      }
      return (t ^ -1) >>> 0;
    }
    async function u(e, t) {
      let n = `${[+new Date(), performance.now(), Math.random()]}`;
      let [i, g] = await new Promise(k => {
        s.runtime.sendMessage([n, e, ...t], H => {
          k(H);
        });
      });
      if (i === b(n)) {
        return g;
      }
    }
    function w() {
      let e;
      return t => e || (e = t().finally(() => e = undefined), e);
    }
    var r;
    var L = w();
    function S() {
      return L(async () => {
        r ||= await u("settings::get", []);
        return r;
      });
    }
    function _(e) {
      if (r) {
        r = {
          ...r,
          ...e
        };
        x(r);
      }
    }
    function c() {
      return r;
    }
    function a(e) {
      return new Promise(t => setTimeout(t, e));
    }
    var y = [];
    function C(e, t) {
      e.timedout = false;
      y.push(e);
      let n;
      let i = setInterval(async () => {
        if (!(await P(e, c()))) {
          clearTimeout(n);
          clearInterval(i);
        }
      }, 400);
      if (t) {
        n = setTimeout(() => clearInterval(i), t);
        e.timedout = true;
      }
    }
    async function P(e, t) {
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
    function x(e) {
      y.forEach(t => P(t, e));
    }
    function $() {
      s.runtime.connect({
        name: "stream"
      }).onMessage.addListener(t => {
        if (t.event === "settingsUpdate") {
          _(t.settings);
        }
      });
    }
    function l(e) {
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
    var p;
    var d = false;
    function B() {
      return !!m() && !!document.querySelector("[role=button]");
    }
    function M() {
      d = true;
      p = new MutationObserver(() => {
        document.querySelector("[role=button]").dispatchEvent(new MouseEvent("mouseup"));
      });
      p.observe(document.querySelector("[aria-label=\"Human challenge\"], [aria-label=\"Press & Hold\"]"), {
        attributes: true,
        attributeFilter: ["aria-label"]
      });
      N();
    }
    function A() {
      d = false;
      p.disconnect();
    }
    function q() {
      return d;
    }
    function m() {
      try {
        return window.top !== window && window.top.top === window.top && !![...window.top.document.querySelectorAll("script")].some(e => e.innerText.includes("_pxAppId")) && !!document.querySelector("[aria-label=\"Human challenge\"], [aria-label=\"Press & Hold\"]");
      } catch {
        return false;
      }
    }
    async function N() {
      let e = c();
      if (e.perimeterx_solve_delay && e.perimeterx_solve_delay_time > 0) {
        await a(e.perimeterx_solve_delay_time);
      }
      document.querySelector("[role=button]").dispatchEvent(new MouseEvent("mousedown"));
    }
    async function D() {
      let e = false;
      for (let n = 0; n < 3; n++) {
        await a(1000);
        if (m()) {
          e = true;
          break;
        }
      }
      if (!e) {
        return;
      }
      $();
      await S();
      await u("tab::registerDetectedCaptcha", ["perimeterx"]);
      let t = location.hostname;
      C({
        name: "perimeterx/auto-solve",
        condition: n => n.enabled && n.perimeterx_auto_solve && !n.disabled_hosts.includes(t),
        ready: B,
        start: M,
        quit: A,
        running: q
      });
    }
    l(D);
  })();