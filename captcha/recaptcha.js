(() => {
    function F() {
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
    var v = chrome;
    var xe = "https://api.nopecha.com";
    var d = "https://www.nopecha.com";
    var U = "https://developers.nopecha.com";
    var Se = "https://nopecha.com/api-reference/";
    var Xe = {
      doc: {
        url: U,
        automation: {
          url: `${U}/guides/extension_advanced/#automation-build`
        }
      },
      ref: {
        url: Se
      },
      api: {
        base: xe,
        recognition: "/v1/recognition",
        status: "/v1/status"
      },
      www: {
        url: d,
        annoucement: {
          url: `${d}/json/announcement.json`
        },
        demo: {
          url: `${d}/captcha`,
          hcaptcha: {
            url: `${d}/captcha/hcaptcha`
          },
          recaptcha: {
            url: `${d}/captcha/recaptcha`
          },
          funcaptcha: {
            url: `${d}/captcha/funcaptcha`
          },
          awscaptcha: {
            url: `${d}/captcha/awscaptcha`
          },
          textcaptcha: {
            url: `${d}/captcha/textcaptcha`
          },
          turnstile: {
            url: `${d}/captcha/turnstile`
          },
          perimeterx: {
            url: `${d}/captcha/perimeterx`
          },
          geetest: {
            url: `${d}/captcha/geetest`
          },
          lemincaptcha: {
            url: `${d}/captcha/lemincaptcha`
          }
        },
        manage: {
          url: `${d}/manage`
        },
        pricing: {
          url: `${d}/pricing`
        },
        setup: {
          url: `${d}/setup`
        }
      },
      discord: {
        url: `${d}/discord`
      },
      github: {
        url: `${d}/github`,
        release: {
          url: `${d}/github/release`
        }
      }
    };
    function j(e) {
      let t = ("1c5971fa1a81de2a4f3eff34065e9d80eb0e16f5970375cf0b93dd1f42a8fb93" + e).split("").map(n => n.charCodeAt(0));
      return J(t);
    }
    var W = new Uint32Array(256);
    for (let e = 256; e--;) {
      let t = e;
      for (let n = 8; n--;) {
        t = t & 1 ? t >>> 1 ^ -306674912 : t >>> 1;
      }
      W[e] = t;
    }
    function J(e) {
      let t = -1;
      for (let n of e) {
        t = t >>> 8 ^ W[t & 255 ^ n];
      }
      return (t ^ -1) >>> 0;
    }
    async function g(e, t) {
      let n = `${[+new Date(), performance.now(), Math.random()]}`;
      let [o, r] = await new Promise(a => {
        v.runtime.sendMessage([n, e, ...t], i => {
          a(i);
        });
      });
      if (o === j(n)) {
        return r;
      }
    }
    function I() {
      let e;
      return t => e || (e = t().finally(() => e = undefined), e);
    }
    var b;
    var Ie = I();
    function z() {
      return Ie(async () => {
        b ||= await g("settings::get", []);
        return b;
      });
    }
    function V(e) {
      if (b) {
        b = {
          ...b,
          ...e
        };
        G(b);
      }
    }
    function y() {
      return b;
    }
    function u(e) {
      return new Promise(t => setTimeout(t, e));
    }
    var Q = [];
    function R(e, t) {
      e.timedout = false;
      Q.push(e);
      let n;
      let o = setInterval(async () => {
        if (!(await K(e, y()))) {
          clearTimeout(n);
          clearInterval(o);
        }
      }, 400);
      if (t) {
        n = setTimeout(() => clearInterval(o), t);
        e.timedout = true;
      }
    }
    async function K(e, t) {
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
          await u(200);
        }
        e.start();
        return false;
      }
    }
    function G(e) {
      Q.forEach(t => K(t, e));
    }
    function Z() {
      v.runtime.connect({
        name: "stream"
      }).onMessage.addListener(t => {
        if (t.event === "settingsUpdate") {
          V(t.settings);
        }
      });
    }
    function P(e) {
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
    var wt = I();
    function ke() {
      return true;
    }
    function Ee() {
      let e = y();
      if (e && e.input_method) {
        return e.input_method;
      } else {
        return "auto";
      }
    }
    async function Te(e) {
      e.scrollIntoView({
        behavior: "instant",
        block: "nearest",
        inline: "nearest"
      });
      await new Promise(t => requestAnimationFrame(t));
    }
    function Y() {
      let e = `verify_${Math.random().toString(36).slice(2)}`;
      document.documentElement.setAttribute("data-frame-token", e);
      return e;
    }
    function ee() {
      document.documentElement.removeAttribute("data-frame-token");
    }
    var C = null;
    var X = null;
    async function Be() {
      if (C !== null) {
        return C;
      }
      clearTimeout(X);
      X = setTimeout(() => {
        C = null;
      }, 60000);
      C = false;
      await g("debugger::enable", []);
      let e = Y();
      try {
        if ((await g("debugger::mouseCapable", [e])) === true) {
          C = true;
        }
      } catch {} finally {
        ee();
      }
      return C;
    }
    async function k(e, t, n, o, r, a) {
      await g("debugger::enable", []);
      let i = Y();
      try {
        if ((await g("debugger::mouse", [i, e, t, n, o, r, a])) === true) {
          return true;
        }
      } catch {} finally {
        ee();
      }
      return false;
    }
    async function $(e, t, n, o, r, a, i) {
      await g("debugger::enable", []);
      await Te(e);
      let l = e.getBoundingClientRect();
      if (l.width === 0 || l.height === 0) {
        return false;
      }
      n = n ?? null;
      o = o ?? null;
      let s = n !== null ? l.left + n : l.left + l.width / 2;
      let c = o !== null ? l.top + o : l.top + l.height / 2;
      let m = 4;
      if (n === null) {
        let f = Math.floor((Math.random() - 0.5) * 0.5 * Math.max(l.width - m * 2, 0));
        s += f;
      }
      if (o === null) {
        let f = Math.floor((Math.random() - 0.5) * 0.5 * Math.max(l.height - m * 2, 0));
        c += f;
      }
      return await k(t, s, c, r, a, i);
    }
    async function Re(e, t, n, o, r, a) {
      if (["focus", "blur", "click", "pointerdown", "pointerup", "pointermove", "pointerrawupdate", "pointerover", "pointerenter", "mouseenter", "mouseover", "pointerout", "pointerleave", "mouseout", "mouseleave"].includes(t)) {
        return true;
      }
      r = r ?? 0;
      let s = ["none", "left", "middle", "right"][r] ?? "none";
      if (t === "mousedown") {
        if (e === null) {
          return await k("mousePressed", n, o, s, 1, a);
        } else {
          return await $(e, "mousePressed", n, o, s, 1, a);
        }
      } else if (t === "mouseup") {
        s = s === "none" ? "left" : s;
        if (e === null) {
          return await k("mouseReleased", n, o, s, 1, a);
        } else {
          return await $(e, "mouseReleased", n, o, s, 1, a);
        }
      } else if (t === "mousemove") {
        if (e === null) {
          return await k("mouseMoved", n, o, s, 0, a);
        } else {
          return await $(e, "mouseMoved", n, o, s, 0, a);
        }
      } else {
        return false;
      }
    }
    function Pe(e, t, n, o, r) {
      if (e === null) {
        e = document.body;
      }
      r = r ?? 0;
      if (["pointerup", "mouseup"].includes(t) && r !== 0) {
        r = 0;
      }
      let a = null;
      if (t === "focus") {
        let i = {
          bubbles: false,
          cancelable: false,
          view: window
        };
        a = new FocusEvent(t, i);
      } else if (t === "blur") {
        let i = {
          bubbles: false,
          cancelable: false,
          view: window
        };
        a = new FocusEvent(t, i);
      } else if (t === "click") {
        let i = {
          bubbles: true,
          cancelable: true,
          view: window,
          buttons: 0,
          clientX: Math.floor(n),
          clientY: Math.floor(o),
          pointerId: 1,
          pointerType: "mouse"
        };
        a = new PointerEvent(t, i);
      } else if (t.startsWith("mouse")) {
        let i = {
          bubbles: true,
          cancelable: true,
          view: window,
          buttons: r,
          clientX: Math.floor(n),
          clientY: Math.floor(o)
        };
        a = new MouseEvent(t, i);
      } else if (t.startsWith("pointer")) {
        if (t === "pointerrawupdate") {
          n += 87.857;
          o += 10.571;
        }
        let i = {
          bubbles: true,
          cancelable: true,
          view: window,
          buttons: r,
          clientX: n + 0.2857360839844,
          clientY: o + 0.42857360839844,
          pointerId: 1,
          pointerType: "mouse"
        };
        a = new PointerEvent(t, i);
      } else {
        return false;
      }
      try {
        e.dispatchEvent(a);
        return true;
      } catch {
        return false;
      }
    }
    function $e(e) {
      let t = typeof e == "string" ? document.querySelector(e) : e;
      return t || null;
    }
    async function Le(e) {
      if ((typeof e !== "undefined" ? e : Ee()) === "javascript" || !ke()) {
        return "javascript";
      } else if ((await Be()) === true) {
        return "cdp";
      } else {
        return "javascript";
      }
    }
    async function He(e) {
      return (await Le(e)) === "cdp";
    }
    async function De(e, t, n, o, r, a, i) {
      i = i ?? (await He());
      return !!i && !!(await Re(e, t, n, o, r, a)) || Pe(e, t, n, o, r) === true;
    }
    async function M(e, t, n) {
      t = t ?? null;
      n = n ?? null;
      let o = t;
      let r = n;
      let a = null;
      if (e === null) {
        if (t === null || n === null) {
          return false;
        }
      } else {
        a = $e(e);
        if (a === null) {
          return false;
        }
        let s = a.getBoundingClientRect();
        o = t ?? s.width / 2;
        r = n ?? s.height / 2;
        let c = 4;
        if (t === null) {
          let m = Math.floor((Math.random() - 0.5) * 0.5 * Math.max(s.width - c * 2, 0));
          o += m;
        }
        if (n === null) {
          let m = Math.floor((Math.random() - 0.5) * 0.5 * Math.max(s.height - c * 2, 0));
          r += m;
        }
      }
      let i = [{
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
      let l = [];
      for (let {
        name: s,
        buttons: c,
        delayMs: m
      } of i) {
        let f = await De(a, s, o, r, c);
        l.push(f);
        if (m) {
          await u(m);
        }
      }
      return l.every(s => s);
    }
    var H;
    var D;
    var A = false;
    function ne() {
      return !!document.querySelector(".recaptcha-checkbox");
    }
    function oe() {
      A = true;
      H = new MutationObserver(t => {
        if (t.length === 2) {
          te();
        }
        if (t.length && t[0].target.classList.contains("recaptcha-checkbox-expired")) {
          window.location.reload();
        }
      });
      H.observe(document.querySelector(".recaptcha-checkbox"), {
        attributes: true
      });
      let e = false;
      D = new IntersectionObserver(() => {
        if (!e) {
          e = true;
          te();
        }
      }, {
        threshold: 0
      });
      D.observe(document.body);
    }
    function ae() {
      H.disconnect();
      D.disconnect();
      A = false;
    }
    function re() {
      return A;
    }
    var L = false;
    async function te() {
      if (!L) {
        L = true;
        try {
          await u(500);
          await M(".recaptcha-checkbox");
        } catch {} finally {
          L = false;
        }
      }
    }
    function ie() {
      return [];
    }
    function se(e, t) {
      return new Promise((n, o) => {
        e.push(n);
        if (t) {
          setTimeout(() => {
            o(new Error("Signal wait timeout"));
          }, t);
        }
      });
    }
    function E(e) {
      e.forEach(t => t());
      e.splice(0);
    }
    async function le(e, t) {
      let n = {
        v: v.runtime.getManifest().version,
        key: Ae(e)
      };
      n.url = await g("tab::getURL", []);
      return n;
    }
    function Ae(e) {
      if (!e.keys || !e.keys.length) {
        return e.key;
      } else {
        return e.keys[Math.floor(Math.random() * e.keys.length)];
      }
    }
    function Ne(e, t) {
      let n = document.createElement("canvas");
      n.width = e;
      n.height = t;
      return n;
    }
    function ue(e) {
      return e.toDataURL("image/jpeg").replace(/data:image\/[a-z]+;base64,/g, "");
    }
    function qe(e) {
      try {
        e.getContext("2d").getImageData(0, 0, 1, 1);
      } catch {
        return true;
      }
      return false;
    }
    async function ce(e, t, n = 10000) {
      if (!t && !e.complete && !(await new Promise(i => {
        let l = setTimeout(() => {
          i(false);
        }, n);
        e.addEventListener("load", () => {
          clearTimeout(l);
          i(true);
        });
      }))) {
        return;
      }
      let o = Ne(e.naturalWidth || t?.clientWidth, e.naturalHeight || t?.clientHeight);
      o.getContext("2d").drawImage(e, 0, 0);
      return !qe(o) && o;
    }
    function Oe(e, t, n, o) {
      let r = (o * t + n) * 4;
      return [e[r], e[r + 1], e[r + 2]];
    }
    function Fe(e, t) {
      return e.every(n => n <= t);
    }
    function Ue(e, t) {
      return e.every(n => n >= t);
    }
    function de(e, t = 0, n = 230, o = 0.99) {
      let r = e.getContext("2d");
      let a = r.canvas.width;
      let i = r.canvas.height;
      if (a === 0 || i === 0) {
        return true;
      }
      let l = r.getImageData(0, 0, a, i).data;
      let s = 0;
      for (let m = 0; m < i; m++) {
        for (let f = 0; f < a; f++) {
          let h = Oe(l, a, f, m);
          if (Fe(h, t) || Ue(h, n)) {
            s++;
          }
        }
      }
      return s / (a * i) > o;
    }
    var je = {
      1: 1,
      0: 3,
      2: 4
    };
    var T = ie();
    var q;
    var _ = false;
    function fe() {
      return !!document.querySelector(".rc-imageselect, .rc-imageselect-target");
    }
    function be() {
      _ = true;
      E(T);
      let e = null;
      q = new MutationObserver(() => {
        clearTimeout(e);
        e = setTimeout(() => E(T), 1000);
      });
      q.observe(document.body, {
        childList: true,
        subtree: true
      });
      Ge();
    }
    function he() {
      q.disconnect();
      _ = false;
      E(T);
    }
    function _e() {
      return _;
    }
    function We() {
      return document.querySelector(".rc-doscaptcha-header");
    }
    function Je() {
      return !!document.querySelector("[aria-live=\"polite\"] > [tabindex], [class^=\"rc-imageselect-error-\"][tabindex]");
    }
    function me() {
      return !!document.querySelector("#recaptcha-verify-button[disabled]");
    }
    async function ge() {
      await M("#recaptcha-verify-button");
    }
    async function N() {
      await M("#recaptcha-reload-button, .rc-button-reload, .reload-button-holder button");
    }
    async function ze(e = 30000) {
      let t = Date.now() + e;
      while (Date.now() < t && _) {
        await u(1000);
        let n = document.querySelector(".rc-imageselect-instructions");
        if (n === null) {
          continue;
        }
        let o = n.innerText.split(`
  `);
        let r = o.slice(0, 2).join(" ").replace(/\s+/g, " ").trim();
        let a = [...document.querySelectorAll("table tr td")];
        if (a.length !== 9 && a.length !== 16) {
          continue;
        }
        let i = a.map(c => c.querySelector("img")).filter(c => c).filter(c => c.src.trim());
        if (i.length !== 9 && i.length !== 16) {
          continue;
        }
        let l = a.length === 16 ? 2 : i.some(c => c.classList.contains("rc-image-tile-11")) ? 1 : 0;
        let s = o.length === 3 && l !== 2;
        return {
          task: r,
          type: l,
          cells: a,
          images: i,
          waitAfterSolve: s
        };
      }
      return null;
    }
    async function Ve(e = 30000) {
      let t = Date.now() + e;
      while (Date.now() < t && _) {
        if (document.querySelectorAll(".rc-imageselect-dynamic-selected").length === 0) {
          return true;
        }
        await u(1000);
      }
      return false;
    }
    var pe = false;
    async function Ge() {
      if (!pe) {
        for (pe = true; _ && (We() || me());) {
          await u(1000);
        }
        while (_) {
          let e = await ze();
          if (e === null) {
            await u(1000);
            await N();
            await u(1000);
            continue;
          }
          let {
            task: t,
            type: n,
            cells: o,
            images: r,
            waitAfterSolve: a
          } = e;
          let i = Date.now();
          let l = [...o];
          if (n !== 1) {
            r = [r[0]];
          }
          let s = await Promise.all(r.map(p => ce(p)));
          if (n === 1) {
            let p = [];
            let x = [];
            for (let [B, w] of s.entries()) {
              if (w.width === 100 && w.height === 100) {
                p.push(l[B]);
                x.push(w);
              }
            }
            l = p;
            s = x;
          }
          if (s.length === 0) {
            await ge();
            await u(3000);
            continue;
          }
          let c = false;
          for (let p of s) {
            if (de(p)) {
              c = true;
              break;
            }
          }
          if (c) {
            await u(3000);
            continue;
          }
          let m = je[n];
          let f = `${m}x${m}`;
          let h = y();
          let we = await le(h);
          let S = await g("api::recognition", [{
            ...we,
            type: "recaptcha",
            task: t,
            image_data: s.map(ue),
            grid: f
          }]);
          if (!S || "error" in S) {
            await u(2000);
            continue;
          }
          let ve = Date.now();
          if (h.recaptcha_solve_delay && h.recaptcha_solve_delay_time > 0) {
            let p = h.recaptcha_solve_delay_time - ve + i;
            if (p > 0) {
              await u(p);
            }
          }
          let O = n === 2 ? 4 : 3;
          for (let [p, x] of l.entries()) {
            let B = x.classList.contains("rc-imageselect-tileselected");
            let w = o.indexOf(x);
            if (S.data[p] !== B) {
              let ye = Math.floor(w / O) + 1;
              let Ce = w % O + 1;
              let Me = `tr:nth-child(${ye}) td:nth-child(${Ce})`;
              await M(Me);
            }
          }
          if (!a || !S.data.some(p => p)) {
            await u(200);
            await ge();
          }
          try {
            await se(T, 10000);
          } catch {
            if (me()) {
              continue;
            }
          }
          if (Je()) {
            await u(1000);
            await N();
            await u(1000);
            continue;
          }
          if (!(await Ve(15000))) {
            await N();
            await u(1000);
            continue;
          }
        }
      }
    }
    async function Qe() {
      Z();
      await z();
      await g("tab::registerDetectedCaptcha", ["recaptcha"]);
      let e = F();
      if (location.pathname.endsWith("/anchor")) {
        R({
          name: "recaptcha/auto-open",
          condition: t => t.enabled && t.recaptcha_auto_open && !t.disabled_hosts.includes(e),
          ready: ne,
          start: oe,
          quit: ae,
          running: re
        });
      } else {
        R({
          name: "recaptcha/auto-solve",
          condition: t => t.enabled && t.recaptcha_auto_solve && !t.disabled_hosts.includes(e),
          ready: fe,
          start: be,
          quit: he,
          running: _e
        });
      }
    }
    P(Qe);
  })();