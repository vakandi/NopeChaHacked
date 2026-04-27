(() => {
    var x = chrome;
    var be = "https://api.nopecha.com";
    var l = "https://www.nopecha.com";
    var O = "https://developers.nopecha.com";
    var he = "https://nopecha.com/api-reference/";
    var Ie = {
      doc: {
        url: O,
        automation: {
          url: `${O}/guides/extension_advanced/#automation-build`
        }
      },
      ref: {
        url: he
      },
      api: {
        base: be,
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
    function U(e) {
      let n = ("1c5971fa1a81de2a4f3eff34065e9d80eb0e16f5970375cf0b93dd1f42a8fb93" + e).split("").map(t => t.charCodeAt(0));
      return z(n);
    }
    var N = new Uint32Array(256);
    for (let e = 256; e--;) {
      let n = e;
      for (let t = 8; t--;) {
        n = n & 1 ? n >>> 1 ^ -306674912 : n >>> 1;
      }
      N[e] = n;
    }
    function z(e) {
      let n = -1;
      for (let t of e) {
        n = n >>> 8 ^ N[n & 255 ^ t];
      }
      return (n ^ -1) >>> 0;
    }
    async function f(e, n) {
      let t = `${[+new Date(), performance.now(), Math.random()]}`;
      let [a, i] = await new Promise(r => {
        x.runtime.sendMessage([t, e, ...n], o => {
          r(o);
        });
      });
      if (a === U(t)) {
        return i;
      }
    }
    function W() {
      let e;
      return n => e || (e = n().finally(() => e = undefined), e);
    }
    var h;
    var ve = W();
    function F() {
      return ve(async () => {
        h ||= await f("settings::get", []);
        return h;
      });
    }
    function X(e) {
      if (h) {
        h = {
          ...h,
          ...e
        };
        Y(h);
      }
    }
    function k() {
      return h;
    }
    function d(e) {
      return new Promise(n => setTimeout(n, e));
    }
    var K = [];
    function T(e, n) {
      e.timedout = false;
      K.push(e);
      let t;
      let a = setInterval(async () => {
        if (!(await Q(e, k()))) {
          clearTimeout(t);
          clearInterval(a);
        }
      }, 400);
      if (n) {
        t = setTimeout(() => clearInterval(a), n);
        e.timedout = true;
      }
    }
    async function Q(e, n) {
      if (e.timedout) {
        return false;
      }
      let t = e.condition(n);
      if (t === e.running()) {
        return false;
      }
      if (!t && e.running()) {
        e.quit();
        return false;
      }
      if (t && !e.running()) {
        while (!e.ready()) {
          await d(200);
        }
        e.start();
        return false;
      }
    }
    function Y(e) {
      K.forEach(n => Q(n, e));
    }
    function j() {
      x.runtime.connect({
        name: "stream"
      }).onMessage.addListener(n => {
        if (n.event === "settingsUpdate") {
          X(n.settings);
        }
      });
    }
    function I(e) {
      if (document.readyState !== "loading") {
        setTimeout(e, 0);
      } else {
        let n;
        n = () => {
          removeEventListener("DOMContentLoaded", n);
          e();
        };
        addEventListener("DOMContentLoaded", n);
      }
    }
    var _e = (e, n, t) => new MouseEvent(e, {
      bubbles: true,
      cancelable: true,
      view: window,
      detail: 1,
      screenX: n,
      screenY: t,
      clientX: n,
      clientY: t,
      ctrlKey: false,
      altKey: false,
      shiftKey: false,
      metaKey: false,
      button: 0,
      relatedTarget: null
    });
    function V(e, {
      events: n = null,
      x: t = null,
      y: a = null
    } = {}) {
      let i = document.querySelector(e);
      if (!i) {
        return;
      }
      if (t === null || a === null) {
        let o = i.getBoundingClientRect();
        t = o.left + o.width / 2;
        a = o.top + o.height / 2;
      }
      let r = n ?? ["mouseover", "mousedown", "mouseup", "click"];
      for (let o of r) {
        i.dispatchEvent(_e(o, t, a));
      }
    }
    var E;
    var H = false;
    function G() {
      return !!document.querySelector(".geetest_btn_click");
    }
    function J() {
      H = true;
      let e = () => {
        if (!document.querySelector(".geetest_captcha")?.classList.contains("geetest_nextReady")) {
          return;
        }
        if (document.querySelector(".geetest_btn_click").attributes["aria-label"]?.value === "Click to verify") {
          we();
        }
      };
      E = new MutationObserver(e);
      E.observe(document.querySelector(".geetest_captcha"), {
        subtree: true,
        childList: true
      });
      e();
    }
    function Z() {
      E.disconnect();
      H = false;
    }
    function ee() {
      return H;
    }
    async function we() {
      await d(400);
      V(".geetest_btn_click");
    }
    function B(e, n) {
      let t = document.createElement("canvas");
      t.width = e;
      t.height = n;
      return t;
    }
    function te(e) {
      return e.toDataURL("image/jpeg").replace(/data:image\/[a-z]+;base64,/g, "");
    }
    function xe(e) {
      try {
        e.getContext("2d").getImageData(0, 0, 1, 1);
      } catch {
        return true;
      }
      return false;
    }
    async function $(e, n, t = 10000) {
      if (!n && !e.complete && !(await new Promise(o => {
        let c = setTimeout(() => {
          o(false);
        }, t);
        e.addEventListener("load", () => {
          clearTimeout(c);
          o(true);
        });
      }))) {
        return;
      }
      let a = B(e.naturalWidth || n?.clientWidth, e.naturalHeight || n?.clientHeight);
      a.getContext("2d").drawImage(e, 0, 0);
      return !xe(a) && a;
    }
    async function ne(e) {
      let t = getComputedStyle(e).backgroundImage;
      if (!t || t === "none") {
        if ("src" in e && e.src) {
          t = `url("${e.src}")`;
        } else {
          return;
        }
      }
      if ("computedStyleMap" in e && !/url\(["']https?:\/\//.test(t)) {
        let s = e.computedStyleMap().get("background-image");
        if (s instanceof CSSImageValue) {
          let g = await $(s, e);
          if (g) {
            return g;
          }
        }
      }
      let a = /"(.+)"/.exec(t);
      if (!a) {
        return;
      }
      t = a[1];
      let i = document.createElement("a");
      i.href = t;
      if (new URL(i.href).origin === document.location.origin) {
        let s = new Image();
        s.crossOrigin = "anonymous";
        s.src = t;
        let g = await $(s);
        if (g) {
          return g;
        }
      }
      let r = await f("fetch::asData", [t, {}]);
      let o = new Image();
      o.crossOrigin = "anonymous";
      o.src = r.data;
      let c = await $(o);
      if (c) {
        return c;
      }
    }
    function oe(e, n = "", t = "") {
      let a = e.getContext("2d").getImageData(0, 0, e.width, e.height);
      let i = B(e.width, e.height);
      let r = i.getContext("2d");
      r.putImageData(a, 0, 0);
      let o = 75;
      let c = 75;
      let s = e.width;
      let g = e.height;
      let m = s / g;
      let u = s;
      let p = g;
      if (u > o) {
        u = o;
        p = u / m;
      }
      if (p > c) {
        p = c;
        u = p * m;
      }
      function P(v, R, C, q) {
        let b = 10;
        let y = q;
        let S;
        let _;
        v.font = `${y}px Arial`;
        _ = v.measureText(R).width;
        if (_ <= C) {
          return `${y}px Arial`;
        }
        while (y - b > 0.1) {
          S = (y + b) / 2;
          v.font = `${S}px Arial`;
          _ = v.measureText(R).width;
          if (_ > C) {
            y = S;
          } else {
            b = S;
          }
        }
        while (_ < C && b < q) {
          b += 0.1;
          v.font = `${b.toFixed(1)}px Arial`;
          _ = v.measureText(R).width;
        }
        if (_ > C) {
          b -= 0.1;
        }
        return `${b.toFixed(1)}px Arial`;
      }
      r.font = P(r, t, s, 200);
      r.textBaseline = "top";
      let w = r.measureText(t);
      let pe = w.width;
      let fe = w.actualBoundingBoxAscent + w.actualBoundingBoxDescent;
      r.fillStyle = "white";
      r.fillRect(0, 0, pe, fe);
      r.fillStyle = "black";
      r.fillText(t, 0, 0);
      let D = i.toDataURL();
      let A = new Image();
      A.onload = function () {
        let v = [`background: url(${D}) no-repeat;`, `padding: ${p}px ${u}px;`, "background-size: contain;", "font-size: 1px;"].join(" ");
      };
      A.src = D;
    }
    function ye(e, n, t, a) {
      let i = (a * n + t) * 4;
      return [e[i], e[i + 1], e[i + 2]];
    }
    function Ce(e, n) {
      return e.every(t => t <= n);
    }
    function Se(e, n) {
      return e.every(t => t >= n);
    }
    function ae(e, n = 0, t = 230, a = 0.99) {
      let i = e.getContext("2d");
      let r = i.canvas.width;
      let o = i.canvas.height;
      if (r === 0 || o === 0) {
        return true;
      }
      let c = i.getImageData(0, 0, r, o).data;
      let s = 0;
      for (let m = 0; m < o; m++) {
        for (let u = 0; u < r; u++) {
          let p = ye(c, r, u, m);
          if (Ce(p, n) || Se(p, t)) {
            s++;
          }
        }
      }
      return s / (r * o) > a;
    }
    function ie(e, n = 500, t = 500) {
      let a = e.getContext("2d");
      let i = a.canvas.width;
      let r = a.canvas.height;
      let o = a.getImageData(0, 0, i, r);
      let c = o.width;
      let s = o.height;
      let g = c / s;
      let m = c;
      let u = s;
      if (m > n) {
        m = n;
        u = Math.floor(m / g);
      }
      if (u > t) {
        u = t;
        m = Math.floor(u * g);
      }
      if (m === c && u === s) {
        return e;
      }
      let p = B(c, s);
      p.getContext("2d").putImageData(o, 0, 0);
      let w = B(m, u);
      w.getContext("2d").drawImage(p, 0, 0, c, s, 0, 0, m, u);
      return w;
    }
    async function re(e, n) {
      let t = {
        v: x.runtime.getManifest().version,
        key: ke(e)
      };
      t.url = await f("tab::getURL", []);
      return t;
    }
    function ke(e) {
      if (!e.keys || !e.keys.length) {
        return e.key;
      } else {
        return e.keys[Math.floor(Math.random() * e.keys.length)];
      }
    }
    var L;
    var M = false;
    function le() {
      let e = document.querySelector(".geetest_bg");
      return !!e && e.style.display !== "none" && e.style["background-image"] !== "none";
    }
    function de() {
      M = true;
      L = new MutationObserver(e => {
        if (e[0].addedNodes.length > 0) {
          ce();
        }
      });
      L.observe(document.querySelector(".geetest_box_wrap"), {
        childList: true
      });
      if (document.querySelector(".geetest_bg")) {
        ce();
      }
    }
    function ge() {
      L.disconnect();
      M = false;
    }
    function me() {
      return M;
    }
    var se = false;
    async function ce() {
      if (se) {
        return;
      }
      se = true;
      let e;
      while (M) {
        if (document.querySelector(".geetest_box").style.display === "none") {
          await d(1000);
          continue;
        }
        let t = k();
        let a = Date.now().valueOf();
        let i = document.querySelector(".geetest_text_tips")?.textContent;
        if (!i) {
          e = undefined;
          await d(1000);
          continue;
        }
        let r = 512;
        let o = document.querySelector(".geetest_bg");
        let c = await Be(r, o);
        if (!c) {
          e = undefined;
          await d(1000);
          continue;
        }
        let s = `${i}:${c}`;
        if (s === e) {
          await d(1000);
          continue;
        }
        e = s;
        let g = await f("api::recognition", [{
          type: "geetest",
          task: i,
          image_data: [c],
          ...(await re(t))
        }]);
        if (!g || "error" in g) {
          document.querySelector(".geetest_refresh")?.click();
          await d(3000);
          continue;
        }
        let m = new Date().valueOf();
        if (t.geetest_solve_delay) {
          let p = t.geetest_solve_delay_time - m + a;
          if (p > 0) {
            await d(p);
          }
        }
        let u = g.data.x;
        if (u) {
          let p = parseInt(u);
          await Re(p);
          await d(5000);
        } else {
          document.querySelector(".geetest_refresh")?.click();
          await d(3000);
        }
      }
    }
    async function Be(e, n) {
      let t = await ne(n);
      if (t && (oe(t, "[@nope/geetest]", `${t.width}x${t.height}`), !ae(t))) {
        if (e !== null) {
          t = ie(t, e, e);
        }
        return te(t);
      }
    }
    function Me(e) {
      while (e = e.parentElement) {
        if (e.classList.contains("geetest_box")) {
          return e;
        }
      }
    }
    async function ue(e, n, t, a = 50) {
      let i = n.left !== undefined ? n : n.getBoundingClientRect();
      let r = t.left !== undefined ? t : t.getBoundingClientRect();
      let [o, c] = [(r.left - i.left) / a, (r.top - i.top) / a];
      for (let s = 0; s < a; s++) {
        e.dispatchEvent(new MouseEvent("mousemove", {
          clientX: o * s + i.left,
          clientY: c * s + i.top
        }));
        await d(10);
      }
      await d(50);
    }
    async function Re(e) {
      let n = document.querySelector(".geetest_btn");
      let t = n.getBoundingClientRect();
      let r = n.parentElement.getBoundingClientRect().width * 0.95 * e / 100;
      let o = Me(n);
      await ue(o, {
        left: 500,
        top: 500
      }, t);
      n.dispatchEvent(new MouseEvent("mousemove", {
        clientX: t.left + 30,
        clientY: t.top + 30
      }));
      await d(50);
      n.dispatchEvent(new MouseEvent("mousedown", {
        clientX: t.left + 30,
        clientY: t.top + 30
      }));
      await d(50);
      await ue(n, t, {
        left: t.left + r,
        top: t.top
      });
      await d(50);
      let c = new MouseEvent("mouseup", {
        clientX: t.left + r,
        clientY: t.top
      });
      n.dispatchEvent(c);
      o.dispatchEvent(c);
    }
    async function Te() {
      j();
      await F();
      await f("tab::registerDetectedCaptcha", ["geetest"]);
      let n = new URLSearchParams(location.hash.substring(1)).get("host");
      T({
        name: "geetest/auto-open",
        condition: t => t.enabled && t.geetest_auto_open && !t.disabled_hosts.includes(n),
        ready: G,
        start: J,
        quit: Z,
        running: ee
      });
      T({
        name: "geetest/auto-solve",
        condition: t => t.enabled && t.geetest_auto_solve && !t.disabled_hosts.includes(n),
        ready: le,
        start: de,
        quit: ge,
        running: me
      });
    }
    I(Te);
  })();