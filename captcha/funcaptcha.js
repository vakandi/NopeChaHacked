(() => {
    function A() {
      if ("ancestorOrigins" in location) {
        let t = location.ancestorOrigins;
        let n = t[1] ?? t[0];
        if (n) {
          return n.split("/")[2];
        }
      }
      let e = document.referrer;
      if (e) {
        return e.split("/")[2];
      } else {
        return location.origin;
      }
    }
    var b = chrome;
    var ce = "https://api.nopecha.com";
    var l = "https://www.nopecha.com";
    var F = "https://developers.nopecha.com";
    var de = "https://nopecha.com/api-reference/";
    var $e = {
      doc: {
        url: F,
        automation: {
          url: `${F}/guides/extension_advanced/#automation-build`
        }
      },
      ref: {
        url: de
      },
      api: {
        base: ce,
        recognition: "/v1/recognition",
        status: "/v1/status"
      },
      www: {
        url: l,
        annoucement: {
          url: `${l}/json/announcement.json`
        },
        demo: {
          url: `${l}/captcha`,
          hcaptcha: {
            url: `${l}/captcha/hcaptcha`
          },
          recaptcha: {
            url: `${l}/captcha/recaptcha`
          },
          funcaptcha: {
            url: `${l}/captcha/funcaptcha`
          },
          awscaptcha: {
            url: `${l}/captcha/awscaptcha`
          },
          textcaptcha: {
            url: `${l}/captcha/textcaptcha`
          },
          turnstile: {
            url: `${l}/captcha/turnstile`
          },
          perimeterx: {
            url: `${l}/captcha/perimeterx`
          },
          geetest: {
            url: `${l}/captcha/geetest`
          },
          lemincaptcha: {
            url: `${l}/captcha/lemincaptcha`
          }
        },
        manage: {
          url: `${l}/manage`
        },
        pricing: {
          url: `${l}/pricing`
        },
        setup: {
          url: `${l}/setup`
        }
      },
      discord: {
        url: `${l}/discord`
      },
      github: {
        url: `${l}/github`,
        release: {
          url: `${l}/github/release`
        }
      }
    };
    function q(e) {
      let t = ("1c5971fa1a81de2a4f3eff34065e9d80eb0e16f5970375cf0b93dd1f42a8fb93" + e).split("").map(n => n.charCodeAt(0));
      return O(t);
    }
    var N = new Uint32Array(256);
    for (let e = 256; e--;) {
      let t = e;
      for (let n = 8; n--;) {
        t = t & 1 ? t >>> 1 ^ -306674912 : t >>> 1;
      }
      N[e] = t;
    }
    function O(e) {
      let t = -1;
      for (let n of e) {
        t = t >>> 8 ^ N[t & 255 ^ n];
      }
      return (t ^ -1) >>> 0;
    }
    async function c(e, t) {
      let n = `${[+new Date(), performance.now(), Math.random()]}`;
      let [o, a] = await new Promise(i => {
        b.runtime.sendMessage([n, e, ...t], r => {
          i(r);
        });
      });
      if (o === q(n)) {
        return a;
      }
    }
    function T() {
      let e;
      return t => e || (e = t().finally(() => e = undefined), e);
    }
    var f;
    var me = T();
    function U() {
      return me(async () => {
        f ||= await c("settings::get", []);
        return f;
      });
    }
    function j(e) {
      if (f) {
        f = {
          ...f,
          ...e
        };
        G(f);
      }
    }
    function _() {
      return f;
    }
    function m(e) {
      return new Promise(t => setTimeout(t, e));
    }
    var z = [];
    function k(e, t) {
      e.timedout = false;
      z.push(e);
      let n;
      let o = setInterval(async () => {
        if (!(await J(e, _()))) {
          clearTimeout(n);
          clearInterval(o);
        }
      }, 400);
      if (t) {
        n = setTimeout(() => clearInterval(o), t);
        e.timedout = true;
      }
    }
    async function J(e, t) {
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
          await m(200);
        }
        e.start();
        return false;
      }
    }
    function G(e) {
      z.forEach(t => J(t, e));
    }
    function W() {
      b.runtime.connect({
        name: "stream"
      }).onMessage.addListener(t => {
        if (t.event === "settingsUpdate") {
          j(t.settings);
        }
      });
    }
    function x(e) {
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
    var ot = T();
    function ge() {
      return true;
    }
    function pe() {
      let e = _();
      if (e && e.input_method) {
        return e.input_method;
      } else {
        return "auto";
      }
    }
    async function fe(e) {
      e.scrollIntoView({
        behavior: "instant",
        block: "nearest",
        inline: "nearest"
      });
      await new Promise(t => requestAnimationFrame(t));
    }
    function Q() {
      let e = `verify_${Math.random().toString(36).slice(2)}`;
      document.documentElement.setAttribute("data-frame-token", e);
      return e;
    }
    function K() {
      document.documentElement.removeAttribute("data-frame-token");
    }
    var v = null;
    var V = null;
    async function he() {
      if (v !== null) {
        return v;
      }
      clearTimeout(V);
      V = setTimeout(() => {
        v = null;
      }, 60000);
      v = false;
      await c("debugger::enable", []);
      let e = Q();
      try {
        if ((await c("debugger::mouseCapable", [e])) === true) {
          v = true;
        }
      } catch {} finally {
        K();
      }
      return v;
    }
    async function M(e, t, n, o, a, i) {
      await c("debugger::enable", []);
      let r = Q();
      try {
        if ((await c("debugger::mouse", [r, e, t, n, o, a, i])) === true) {
          return true;
        }
      } catch {} finally {
        K();
      }
      return false;
    }
    async function S(e, t, n, o, a, i, r) {
      await c("debugger::enable", []);
      await fe(e);
      let u = e.getBoundingClientRect();
      if (u.width === 0 || u.height === 0) {
        return false;
      }
      n = n ?? null;
      o = o ?? null;
      let s = n !== null ? u.left + n : u.left + u.width / 2;
      let d = o !== null ? u.top + o : u.top + u.height / 2;
      let g = 4;
      if (n === null) {
        let p = Math.floor((Math.random() - 0.5) * 0.5 * Math.max(u.width - g * 2, 0));
        s += p;
      }
      if (o === null) {
        let p = Math.floor((Math.random() - 0.5) * 0.5 * Math.max(u.height - g * 2, 0));
        d += p;
      }
      return await M(t, s, d, a, i, r);
    }
    async function be(e, t, n, o, a, i) {
      if (["focus", "blur", "click", "pointerdown", "pointerup", "pointermove", "pointerrawupdate", "pointerover", "pointerenter", "mouseenter", "mouseover", "pointerout", "pointerleave", "mouseout", "mouseleave"].includes(t)) {
        return true;
      }
      a = a ?? 0;
      let s = ["none", "left", "middle", "right"][a] ?? "none";
      if (t === "mousedown") {
        if (e === null) {
          return await M("mousePressed", n, o, s, 1, i);
        } else {
          return await S(e, "mousePressed", n, o, s, 1, i);
        }
      } else if (t === "mouseup") {
        s = s === "none" ? "left" : s;
        if (e === null) {
          return await M("mouseReleased", n, o, s, 1, i);
        } else {
          return await S(e, "mouseReleased", n, o, s, 1, i);
        }
      } else if (t === "mousemove") {
        if (e === null) {
          return await M("mouseMoved", n, o, s, 0, i);
        } else {
          return await S(e, "mouseMoved", n, o, s, 0, i);
        }
      } else {
        return false;
      }
    }
    function _e(e, t, n, o, a) {
      if (e === null) {
        e = document.body;
      }
      a = a ?? 0;
      if (["pointerup", "mouseup"].includes(t) && a !== 0) {
        a = 0;
      }
      let i = null;
      if (t === "focus") {
        let r = {
          bubbles: false,
          cancelable: false,
          view: window
        };
        i = new FocusEvent(t, r);
      } else if (t === "blur") {
        let r = {
          bubbles: false,
          cancelable: false,
          view: window
        };
        i = new FocusEvent(t, r);
      } else if (t === "click") {
        let r = {
          bubbles: true,
          cancelable: true,
          view: window,
          buttons: 0,
          clientX: Math.floor(n),
          clientY: Math.floor(o),
          pointerId: 1,
          pointerType: "mouse"
        };
        i = new PointerEvent(t, r);
      } else if (t.startsWith("mouse")) {
        let r = {
          bubbles: true,
          cancelable: true,
          view: window,
          buttons: a,
          clientX: Math.floor(n),
          clientY: Math.floor(o)
        };
        i = new MouseEvent(t, r);
      } else if (t.startsWith("pointer")) {
        if (t === "pointerrawupdate") {
          n += 87.857;
          o += 10.571;
        }
        let r = {
          bubbles: true,
          cancelable: true,
          view: window,
          buttons: a,
          clientX: n + 0.2857360839844,
          clientY: o + 0.42857360839844,
          pointerId: 1,
          pointerType: "mouse"
        };
        i = new PointerEvent(t, r);
      } else {
        return false;
      }
      try {
        e.dispatchEvent(i);
        return true;
      } catch {
        return false;
      }
    }
    function ve(e) {
      let t = typeof e == "string" ? document.querySelector(e) : e;
      return t || null;
    }
    async function we(e) {
      if ((typeof e !== "undefined" ? e : pe()) === "javascript" || !ge()) {
        return "javascript";
      } else if ((await he()) === true) {
        return "cdp";
      } else {
        return "javascript";
      }
    }
    async function ye(e) {
      return (await we(e)) === "cdp";
    }
    async function Te(e, t, n, o, a, i, r) {
      r = r ?? (await ye());
      return !!r && !!(await be(e, t, n, o, a, i)) || _e(e, t, n, o, a) === true;
    }
    async function h(e, t, n) {
      t = t ?? null;
      n = n ?? null;
      let o = t;
      let a = n;
      let i = null;
      if (e === null) {
        if (t === null || n === null) {
          return false;
        }
      } else {
        i = ve(e);
        if (i === null) {
          return false;
        }
        let s = i.getBoundingClientRect();
        o = t ?? s.width / 2;
        a = n ?? s.height / 2;
        let d = 4;
        if (t === null) {
          let g = Math.floor((Math.random() - 0.5) * 0.5 * Math.max(s.width - d * 2, 0));
          o += g;
        }
        if (n === null) {
          let g = Math.floor((Math.random() - 0.5) * 0.5 * Math.max(s.height - d * 2, 0));
          a += g;
        }
      }
      let r = [{
        name: "pointerrawupdate",
        buttons: 0,
        delayMs: 0
      }, {
        name: "pointerover",
        buttons: 0,
        delayMs: 0
      }, {
        name: "pointerenter",
        buttons: 0,
        delayMs: 0
      }, {
        name: "mouseover",
        buttons: 0,
        delayMs: 0
      }, {
        name: "mouseenter",
        buttons: 0,
        delayMs: 10
      }, {
        name: "pointermove",
        buttons: 0,
        delayMs: 0
      }, {
        name: "mousemove",
        buttons: 0,
        delayMs: 10
      }, {
        name: "pointerrawupdate",
        buttons: 0,
        delayMs: 0
      }, {
        name: "pointermove",
        buttons: 0,
        delayMs: 0
      }, {
        name: "mousemove",
        buttons: 0,
        delayMs: 30
      }, {
        name: "focus",
        buttons: 0,
        delayMs: 0
      }, {
        name: "pointerdown",
        buttons: 1,
        delayMs: 0
      }, {
        name: "mousedown",
        buttons: 1,
        delayMs: 30
      }, {
        name: "pointerup",
        buttons: 0,
        delayMs: 0
      }, {
        name: "mouseup",
        buttons: 0,
        delayMs: 0
      }, {
        name: "click",
        buttons: 0,
        delayMs: 0
      }];
      let u = [];
      for (let {
        name: s,
        buttons: d,
        delayMs: g
      } of r) {
        let p = await Te(i, s, o, a, d);
        u.push(p);
        if (g) {
          await m(g);
        }
      }
      return u.every(s => s);
    }
    var Me = ["#home_children_button", "#wrong_children_button", "#wrongTimeout_children_button", "button[data-theme*=verifyButton]", "[class*=game-fail] .button", ".error .button"];
    var Z = ["#root", "#app", "#home", "#wrong", "#wrongTimeout", ".container[dir]"].join(", ");
    var E;
    var B = false;
    function X() {
      return !!document.querySelector(Z);
    }
    function Y() {
      B = true;
      let e = () => {
        Ce();
        document.querySelectorAll(Z).forEach(t => {
          E.observe(t, {
            childList: true
          });
        });
      };
      E = new MutationObserver(e);
      e();
    }
    function ee() {
      E.disconnect();
      B = false;
    }
    function te() {
      return B;
    }
    async function Ce() {
      await m(500);
      let e = Me.map(t => document.querySelector(t)).filter(t => !!t);
      for (let t of e) {
        await h(t);
      }
    }
    function ne() {
      return [];
    }
    function oe(e, t) {
      return new Promise((n, o) => {
        e.push(n);
        if (t) {
          setTimeout(() => {
            o(new Error("Signal wait timeout"));
          }, t);
        }
      });
    }
    function w(e) {
      e.forEach(t => t());
      e.splice(0);
    }
    async function ae(e, t) {
      let n = {
        v: b.runtime.getManifest().version,
        key: ke(e)
      };
      n.url = await c("tab::getURL", []);
      return n;
    }
    function ke(e) {
      if (!e.keys || !e.keys.length) {
        return e.key;
      } else {
        return e.keys[Math.floor(Math.random() * e.keys.length)];
      }
    }
    function xe(e, t) {
      let n = document.createElement("canvas");
      n.width = e;
      n.height = t;
      return n;
    }
    function P(e) {
      return e.toDataURL("image/jpeg").replace(/data:image\/[a-z]+;base64,/g, "");
    }
    function Se(e) {
      try {
        e.getContext("2d").getImageData(0, 0, 1, 1);
      } catch {
        return true;
      }
      return false;
    }
    async function I(e, t, n = 10000) {
      if (!t && !e.complete && !(await new Promise(r => {
        let u = setTimeout(() => {
          r(false);
        }, n);
        e.addEventListener("load", () => {
          clearTimeout(u);
          r(true);
        });
      }))) {
        return;
      }
      let o = xe(e.naturalWidth || t?.clientWidth, e.naturalHeight || t?.clientHeight);
      o.getContext("2d").drawImage(e, 0, 0);
      return !Se(o) && o;
    }
    async function R(e) {
      let n = getComputedStyle(e).backgroundImage;
      if (!n || n === "none") {
        if ("src" in e && e.src) {
          n = `url("${e.src}")`;
        } else {
          return;
        }
      }
      if ("computedStyleMap" in e && !/url\(["']https?:\/\//.test(n)) {
        let s = e.computedStyleMap().get("background-image");
        if (s instanceof CSSImageValue) {
          let d = await I(s, e);
          if (d) {
            return d;
          }
        }
      }
      let o = /"(.+)"/.exec(n);
      if (!o) {
        return;
      }
      n = o[1];
      let a = document.createElement("a");
      a.href = n;
      if (new URL(a.href).origin === document.location.origin) {
        let s = new Image();
        s.crossOrigin = "anonymous";
        s.src = n;
        let d = await I(s);
        if (d) {
          return d;
        }
      }
      let i = await c("fetch::asData", [n, {}]);
      let r = new Image();
      r.crossOrigin = "anonymous";
      r.src = i.data;
      let u = await I(r);
      if (u) {
        return u;
      }
    }
    function Ee(e, t, n, o) {
      let a = (o * t + n) * 4;
      return [e[a], e[a + 1], e[a + 2]];
    }
    function Be(e, t) {
      return e.every(n => n <= t);
    }
    function Ie(e, t) {
      return e.every(n => n >= t);
    }
    function H(e, t = 0, n = 230, o = 0.99) {
      let a = e.getContext("2d");
      let i = a.canvas.width;
      let r = a.canvas.height;
      if (i === 0 || r === 0) {
        return true;
      }
      let u = a.getImageData(0, 0, i, r).data;
      let s = 0;
      for (let g = 0; g < r; g++) {
        for (let p = 0; p < i; p++) {
          let $ = Ee(u, i, p, g);
          if (Be($, t) || Ie($, n)) {
            s++;
          }
        }
      }
      return s / (i * r) > o;
    }
    var y = ne();
    var D;
    var C = false;
    function ie() {
      return L() !== undefined;
    }
    function se() {
      C = true;
      w(y);
      D = new MutationObserver(e => {
        let t = L();
        for (let n of e) {
          if (n.type === "childList" && n.removedNodes.length && ["app", "game"].includes(n.target.id)) {
            setTimeout(() => w(y), 200);
            return;
          }
        }
        if (t === "TileV2" && e.length === 24 && !document.querySelector(".loading-spinner")) {
          setTimeout(() => w(y), 200);
        }
        if (t === "Match" && [8, 13].includes(e.length) && !document.querySelector(".loading-spinner")) {
          setTimeout(() => w(y), 200);
        }
      });
      D.observe(document, {
        childList: true,
        subtree: true,
        attributes: true
      });
      He();
    }
    function ue() {
      D.disconnect();
      C = false;
      w(y);
    }
    function le() {
      return C;
    }
    var Pe = {
      Tile: {
        async getTask() {
          let e = document.querySelector("#game_children_text h2");
          let t = document.querySelector("#game_challengeItem_image");
          let n = [...document.querySelectorAll("#game_children_challenge a")];
          if (!!e && !!t && n.length === 6) {
            return {
              payload: {
                type: "funcaptcha",
                task: e.textContent,
                image_data: [t.src.replace(/data:image\/[a-z]+;base64,/g, "")]
              },
              cells: n
            };
          }
        },
        async solution(e, t) {
          for (let [n, o] of e.cells.entries()) {
            if (t.data[n]) {
              await h(o);
            }
          }
        }
      },
      TileV2: {
        async getTask() {
          let e = document.querySelector(".tile-game h2");
          let t = [...document.querySelectorAll(".challenge-container button")];
          if (!e || t.length !== 6) {
            return;
          }
          let n = await R(t[0]);
          if (n && !H(n)) {
            return {
              payload: {
                type: "funcaptcha",
                task: e.textContent,
                image_data: [P(n)]
              },
              cells: t
            };
          }
        },
        async solution(e, t) {
          for (let [n, o] of e.cells.entries()) {
            if (t.data[n]) {
              await h(o);
            }
          }
        }
      },
      Match: {
        async getTask() {
          let e = document.querySelector(".match-game h2");
          let t = document.querySelector(".key-frame-image");
          if (!e || !t) {
            return;
          }
          let n = await R(t);
          if (n && !H(n)) {
            return {
              payload: {
                type: "funcaptcha_match",
                task: e.textContent,
                image_data: [P(n)]
              }
            };
          }
        },
        async solution(e, t) {
          let n = document.querySelector(".right-arrow");
          let o = t.data.indexOf(true);
          for (let a = 0; a < o; a++) {
            await h(n);
            await m(100);
          }
          await m(500);
          await h(".button");
        }
      }
    };
    var Re = [["script[src*=tile-game-ui]", "Tile"], [".tile-game", "TileV2"], [".match-game", "Match"]];
    function L() {
      return Re.filter(([e, t]) => document.querySelector(e)).map(([e, t]) => t)[0];
    }
    var re = false;
    async function He() {
      if (!re) {
        for (re = true; C;) {
          let e = L();
          if (e === undefined) {
            await m(500);
            continue;
          }
          let t = Pe[e];
          let n = await t.getTask();
          if (!n) {
            await m(500);
            continue;
          }
          let o = _();
          let a = await ae(o, true);
          let i = Date.now();
          let r = await c("api::recognition", [{
            ...a,
            ...n.payload
          }]);
          if (!r || "error" in r) {
            await m(2000);
            continue;
          }
          let u = Date.now();
          if (o.funcaptcha_solve_delay) {
            let s = o.funcaptcha_solve_delay_time - u + i;
            if (s > 0) {
              await m(s);
            }
          }
          await t.solution(n, r);
          try {
            await oe(y, 10000);
            await m(1000);
          } catch {}
        }
      }
    }
    async function De() {
      W();
      await U();
      await c("tab::registerDetectedCaptcha", ["funcaptcha"]);
      let e = A();
      k({
        name: "funcaptcha/auto-open",
        condition: t => t.enabled && t.funcaptcha_auto_open && !t.disabled_hosts.includes(e),
        ready: X,
        start: Y,
        quit: ee,
        running: te
      });
      k({
        name: "funcaptcha/auto-solve",
        condition: t => t.enabled && t.funcaptcha_auto_solve && !t.disabled_hosts.includes(e),
        ready: ie,
        start: se,
        quit: ue,
        running: le
      });
    }
    x(De);
  })();