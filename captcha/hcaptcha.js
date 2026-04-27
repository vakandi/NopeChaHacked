(() => {
    var H = chrome;
    var Oe = "https://api.nopecha.com";
    var M = "https://www.nopecha.com";
    var le = "https://developers.nopecha.com";
    var Le = "https://nopecha.com/api-reference/";
    var Ct = {
      doc: {
        url: le,
        automation: {
          url: `${le}/guides/extension_advanced/#automation-build`
        }
      },
      ref: {
        url: Le
      },
      api: {
        base: Oe,
        recognition: "/v1/recognition",
        status: "/v1/status"
      },
      www: {
        url: M,
        annoucement: {
          url: `${M}/json/announcement.json`
        },
        demo: {
          url: `${M}/captcha`,
          hcaptcha: {
            url: `${M}/captcha/hcaptcha`
          },
          recaptcha: {
            url: `${M}/captcha/recaptcha`
          },
          funcaptcha: {
            url: `${M}/captcha/funcaptcha`
          },
          awscaptcha: {
            url: `${M}/captcha/awscaptcha`
          },
          textcaptcha: {
            url: `${M}/captcha/textcaptcha`
          },
          turnstile: {
            url: `${M}/captcha/turnstile`
          },
          perimeterx: {
            url: `${M}/captcha/perimeterx`
          },
          geetest: {
            url: `${M}/captcha/geetest`
          },
          lemincaptcha: {
            url: `${M}/captcha/lemincaptcha`
          }
        },
        manage: {
          url: `${M}/manage`
        },
        pricing: {
          url: `${M}/pricing`
        },
        setup: {
          url: `${M}/setup`
        }
      },
      discord: {
        url: `${M}/discord`
      },
      github: {
        url: `${M}/github`,
        release: {
          url: `${M}/github/release`
        }
      }
    };
    function ce(t) {
      let e = ("1c5971fa1a81de2a4f3eff34065e9d80eb0e16f5970375cf0b93dd1f42a8fb93" + t).split("").map(n => n.charCodeAt(0));
      return de(e);
    }
    var ue = new Uint32Array(256);
    for (let t = 256; t--;) {
      let e = t;
      for (let n = 8; n--;) {
        e = e & 1 ? e >>> 1 ^ -306674912 : e >>> 1;
      }
      ue[t] = e;
    }
    function de(t) {
      let e = -1;
      for (let n of t) {
        e = e >>> 8 ^ ue[e & 255 ^ n];
      }
      return (e ^ -1) >>> 0;
    }
    async function v(t, e) {
      let n = `${[+new Date(), performance.now(), Math.random()]}`;
      let [r, o] = await new Promise(a => {
        H.runtime.sendMessage([n, t, ...e], l => {
          a(l);
        });
      });
      if (r === ce(n)) {
        return o;
      }
    }
    function j() {
      let t;
      return e => t || (t = e().finally(() => t = undefined), t);
    }
    var T;
    var qe = j();
    function pe() {
      return qe(async () => {
        T ||= await v("settings::get", []);
        return T;
      });
    }
    function me(t) {
      if (T) {
        T = {
          ...T,
          ...t
        };
        fe(T);
      }
    }
    function D() {
      return T;
    }
    function y(t) {
      return new Promise(e => setTimeout(e, t));
    }
    var ge = [];
    function Y(t, e) {
      t.timedout = false;
      ge.push(t);
      let n;
      let r = setInterval(async () => {
        if (!(await he(t, D()))) {
          clearTimeout(n);
          clearInterval(r);
        }
      }, 400);
      if (e) {
        n = setTimeout(() => clearInterval(r), e);
        t.timedout = true;
      }
    }
    async function he(t, e) {
      if (t.timedout) {
        return false;
      }
      let n = t.condition(e);
      if (n === t.running()) {
        return false;
      }
      if (!n && t.running()) {
        t.quit();
        return false;
      }
      if (n && !t.running()) {
        while (!t.ready()) {
          await y(200);
        }
        t.start();
        return false;
      }
    }
    function fe(t) {
      ge.forEach(e => he(e, t));
    }
    function be() {
      H.runtime.connect({
        name: "stream"
      }).onMessage.addListener(e => {
        if (e.event === "settingsUpdate") {
          me(e.settings);
        }
      });
    }
    function Q(t) {
      if (document.readyState !== "loading") {
        setTimeout(t, 0);
      } else {
        let e;
        e = () => {
          removeEventListener("DOMContentLoaded", e);
          t();
        };
        addEventListener("DOMContentLoaded", e);
      }
    }
    var Ft = j();
    function Ue() {
      return true;
    }
    function Ne() {
      let t = D();
      if (t && t.input_method) {
        return t.input_method;
      } else {
        return "auto";
      }
    }
    async function je(t) {
      t.scrollIntoView({
        behavior: "instant",
        block: "nearest",
        inline: "nearest"
      });
      await new Promise(e => requestAnimationFrame(e));
    }
    function we() {
      let t = `verify_${Math.random().toString(36).slice(2)}`;
      document.documentElement.setAttribute("data-frame-token", t);
      return t;
    }
    function _e() {
      document.documentElement.removeAttribute("data-frame-token");
    }
    var A = null;
    var ye = null;
    async function Fe() {
      if (A !== null) {
        return A;
      }
      clearTimeout(ye);
      ye = setTimeout(() => {
        A = null;
      }, 60000);
      A = false;
      await v("debugger::enable", []);
      let t = we();
      try {
        if ((await v("debugger::mouseCapable", [t])) === true) {
          A = true;
        }
      } catch {} finally {
        _e();
      }
      return A;
    }
    async function F(t, e, n, r, o, a) {
      await v("debugger::enable", []);
      let l = we();
      try {
        if ((await v("debugger::mouse", [l, t, e, n, r, o, a])) === true) {
          return true;
        }
      } catch {} finally {
        _e();
      }
      return false;
    }
    async function Z(t, e, n, r, o, a, l) {
      await v("debugger::enable", []);
      await je(t);
      let i = t.getBoundingClientRect();
      if (i.width === 0 || i.height === 0) {
        return false;
      }
      n = n ?? null;
      r = r ?? null;
      let s = n !== null ? i.left + n : i.left + i.width / 2;
      let u = r !== null ? i.top + r : i.top + i.height / 2;
      let c = 4;
      if (n === null) {
        let d = Math.floor((Math.random() - 0.5) * 0.5 * Math.max(i.width - c * 2, 0));
        s += d;
      }
      if (r === null) {
        let d = Math.floor((Math.random() - 0.5) * 0.5 * Math.max(i.height - c * 2, 0));
        u += d;
      }
      return await F(e, s, u, o, a, l);
    }
    async function We(t, e, n, r, o, a) {
      if (["focus", "blur", "click", "pointerdown", "pointerup", "pointermove", "pointerrawupdate", "pointerover", "pointerenter", "mouseenter", "mouseover", "pointerout", "pointerleave", "mouseout", "mouseleave"].includes(e)) {
        return true;
      }
      o = o ?? 0;
      let s = ["none", "left", "middle", "right"][o] ?? "none";
      if (e === "mousedown") {
        if (t === null) {
          return await F("mousePressed", n, r, s, 1, a);
        } else {
          return await Z(t, "mousePressed", n, r, s, 1, a);
        }
      } else if (e === "mouseup") {
        s = s === "none" ? "left" : s;
        if (t === null) {
          return await F("mouseReleased", n, r, s, 1, a);
        } else {
          return await Z(t, "mouseReleased", n, r, s, 1, a);
        }
      } else if (e === "mousemove") {
        if (t === null) {
          return await F("mouseMoved", n, r, s, 0, a);
        } else {
          return await Z(t, "mouseMoved", n, r, s, 0, a);
        }
      } else {
        return false;
      }
    }
    function Ge(t, e, n, r, o) {
      if (t === null) {
        t = document.body;
      }
      o = o ?? 0;
      if (["pointerup", "mouseup"].includes(e) && o !== 0) {
        o = 0;
      }
      let a = null;
      if (e === "focus") {
        let l = {
          bubbles: false,
          cancelable: false,
          view: window
        };
        a = new FocusEvent(e, l);
      } else if (e === "blur") {
        let l = {
          bubbles: false,
          cancelable: false,
          view: window
        };
        a = new FocusEvent(e, l);
      } else if (e === "click") {
        let l = {
          bubbles: true,
          cancelable: true,
          view: window,
          buttons: 0,
          clientX: Math.floor(n),
          clientY: Math.floor(r),
          pointerId: 1,
          pointerType: "mouse"
        };
        a = new PointerEvent(e, l);
      } else if (e.startsWith("mouse")) {
        let l = {
          bubbles: true,
          cancelable: true,
          view: window,
          buttons: o,
          clientX: Math.floor(n),
          clientY: Math.floor(r)
        };
        a = new MouseEvent(e, l);
      } else if (e.startsWith("pointer")) {
        if (e === "pointerrawupdate") {
          n += 87.857;
          r += 10.571;
        }
        let l = {
          bubbles: true,
          cancelable: true,
          view: window,
          buttons: o,
          clientX: n + 0.2857360839844,
          clientY: r + 0.42857360839844,
          pointerId: 1,
          pointerType: "mouse"
        };
        a = new PointerEvent(e, l);
      } else {
        return false;
      }
      try {
        t.dispatchEvent(a);
        return true;
      } catch {
        return false;
      }
    }
    function Xe(t) {
      let e = typeof t == "string" ? document.querySelector(t) : t;
      return e || null;
    }
    async function Ve(t) {
      if ((typeof t !== "undefined" ? t : Ne()) === "javascript" || !Ue()) {
        return "javascript";
      } else if ((await Fe()) === true) {
        return "cdp";
      } else {
        return "javascript";
      }
    }
    async function S(t) {
      return (await Ve(t)) === "cdp";
    }
    async function _(t, e, n, r, o, a, l) {
      l = l ?? (await S());
      return !!l && !!(await We(t, e, n, r, o, a)) || Ge(t, e, n, r, o) === true;
    }
    async function B(t, e, n) {
      e = e ?? null;
      n = n ?? null;
      let r = e;
      let o = n;
      let a = null;
      if (t === null) {
        if (e === null || n === null) {
          return false;
        }
      } else {
        a = Xe(t);
        if (a === null) {
          return false;
        }
        let s = a.getBoundingClientRect();
        r = e ?? s.width / 2;
        o = n ?? s.height / 2;
        let u = 4;
        if (e === null) {
          let c = Math.floor((Math.random() - 0.5) * 0.5 * Math.max(s.width - u * 2, 0));
          r += c;
        }
        if (n === null) {
          let c = Math.floor((Math.random() - 0.5) * 0.5 * Math.max(s.height - u * 2, 0));
          o += c;
        }
      }
      let l = [{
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
      let i = [];
      for (let {
        name: s,
        buttons: u,
        delayMs: c
      } of l) {
        let d = await _(a, s, r, o, u);
        i.push(d);
        if (c) {
          await y(c);
        }
      }
      return i.every(s => s);
    }
    var ze = 2000;
    var W;
    var te = false;
    function ve() {
      return !!document.querySelector("div.check") && !!document.querySelector("#anchor");
    }
    async function Ce() {
      te = true;
      let t = null;
      let e = null;
      while (t === null && (t = document.querySelector("#anchor"), t === null)) {
        await y(1000);
      }
      while (e === null && (e = document.querySelector("div.check"), e === null)) {
        await y(1000);
      }
      let n = null;
      let r = () => {
        clearTimeout(n);
        n = window.setTimeout(() => {
          let o = document.querySelector("div.pulse");
          let a = document.querySelector("#checkbox");
          if (t?.getAttribute("aria-hidden") !== "true" && e?.style?.display !== "block" && o?.style?.display !== "block" && a?.getAttribute("tabindex") !== "-1") {
            Ke();
          }
        }, ze);
      };
      W = new MutationObserver(r);
      W.observe(e, {
        attributes: true
      });
      W.observe(t, {
        attributes: true
      });
      r();
    }
    function xe() {
      W.disconnect();
      te = false;
    }
    function Me() {
      return te;
    }
    var ee = false;
    async function Ke() {
      if (!ee) {
        ee = true;
        try {
          await y(500);
          await B("#checkbox");
        } catch {} finally {
          ee = false;
        }
      }
    }
    function ne() {
      return [];
    }
    function Ee(t, e) {
      return new Promise((n, r) => {
        t.push(n);
        if (e) {
          setTimeout(() => {
            r(new Error("Signal wait timeout"));
          }, e);
        }
      });
    }
    function $(t) {
      t.forEach(e => e());
      t.splice(0);
    }
    function q(t) {
      return new Promise((e, n) => {
        let r = new FileReader();
        r.onload = () => {
          e(r.result);
        };
        r.onerror = () => {
          n(new Error("filereader"));
        };
        r.readAsDataURL(t);
      });
    }
    var G = class {
      static #a = {
        apng: {
          type: "image",
          ext: "apng",
          mime: "image/apng",
          kind: "Animated Portable Network Graphics (APNG) image"
        },
        avif: {
          type: "image",
          ext: "avif",
          mime: "image/avif",
          kind: "AVIF image"
        },
        bmp: {
          type: "image",
          ext: "bmp",
          mime: "image/bmp",
          kind: "Windows OS/2 Bitmap Graphics"
        },
        gif: {
          type: "image",
          ext: "gif",
          mime: "image/gif",
          kind: "Graphics Interchange Format (GIF)"
        },
        ico: {
          type: "image",
          ext: "ico",
          mime: "image/vnd.microsoft.icon",
          kind: "Icon format"
        },
        jpeg: {
          type: "image",
          ext: "jpeg",
          mime: "image/jpeg",
          kind: "JPEG images"
        },
        jpg: {
          type: "image",
          ext: "jpg",
          mime: "image/jpeg",
          kind: "JPEG images"
        },
        png: {
          type: "image",
          ext: "png",
          mime: "image/png",
          kind: "Portable Network Graphics"
        },
        svg: {
          type: "image",
          ext: "svg",
          mime: "image/svg+xml",
          kind: "Scalable Vector Graphics (SVG)"
        },
        tif: {
          type: "image",
          ext: "tif",
          mime: "image/tiff",
          kind: "Tagged Image File Format (TIFF)"
        },
        tiff: {
          type: "image",
          ext: "tiff",
          mime: "image/tiff",
          kind: "Tagged Image File Format (TIFF)"
        },
        webp: {
          type: "image",
          ext: "webp",
          mime: "image/webp",
          kind: "WEBP image"
        },
        "3g2": {
          type: "video",
          ext: "3g2",
          mime: "video/3gpp2",
          kind: "3GPP2 audio/video container"
        },
        "3gp": {
          type: "video",
          ext: "3gp",
          mime: "video/3gpp",
          kind: "3GPP audio/video container"
        },
        avi: {
          type: "video",
          ext: "avi",
          mime: "video/x-msvideo",
          kind: "AVI: Audio Video Interleave"
        },
        mp4: {
          type: "video",
          ext: "mp4",
          mime: "video/mp4",
          kind: "MP4 video"
        },
        mpeg: {
          type: "video",
          ext: "mpeg",
          mime: "video/mpeg",
          kind: "MPEG Video"
        },
        ogv: {
          type: "video",
          ext: "ogv",
          mime: "video/ogg",
          kind: "Ogg video"
        },
        ts: {
          type: "video",
          ext: "ts",
          mime: "video/mp2t",
          kind: "MPEG transport stream"
        },
        webm: {
          type: "video",
          ext: "webm",
          mime: "video/webm",
          kind: "WEBM video"
        }
      };
      static #b = (() => {
        let e = new Map();
        let n = Object.entries(this.#a);
        for (let [r, o] of n) {
          e.set(o.mime, r);
        }
        return e;
      })();
      static #y = ["webp", "avif", "jpeg", "jpg", "png", "gif", "apng", "bmp", "svg"];
      static #w = ["webm", "mp4", "ogv", "mpeg", "3gp", "3g2", "ts", "avi"];
      static #l = new Map();
      static #_(e) {
        try {
          return new URL(e, typeof window !== "undefined" ? window.location.href : "http://localhost").origin;
        } catch {
          return "";
        }
      }
      static #v = 512;
      static #C = 64;
      static #t = new Map();
      static #n = new Map();
      static #x(e) {
        let n = this.#t.get(e);
        if (n) {
          this.#t.delete(e);
          this.#t.set(e, n);
          return n;
        } else {
          return null;
        }
      }
      static #M(e) {
        let n = this.#n.get(e);
        if (n) {
          this.#n.delete(e);
          this.#n.set(e, n);
          return n;
        } else {
          return null;
        }
      }
      static #r(e, n) {
        if (this.#t.has(e)) {
          this.#t.delete(e);
        }
        this.#t.set(e, n);
        if (this.#t.size > this.#v) {
          let r = this.#t.keys().next().value;
          if (r) {
            this.#t.delete(r);
          }
        }
        return n;
      }
      static #o(e, n) {
        if (this.#n.has(e)) {
          this.#n.delete(e);
        }
        this.#n.set(e, n);
        if (this.#n.size > this.#C) {
          let r = this.#n.keys().next().value;
          if (r) {
            this.#n.delete(r);
          }
        }
        return n;
      }
      static #u(e) {
        let n = e.match(/\.([a-z0-9]+)(?:[?#]|$)/i);
        if (n) {
          return n[1].toLowerCase();
        } else {
          return "";
        }
      }
      static #i(e) {
        if (!e) {
          return "";
        }
        let n = this.#b.get(e);
        if (n) {
          return n;
        }
        if (e.startsWith("image/")) {
          if (e.includes("webp")) {
            return "webp";
          }
          if (e.includes("avif")) {
            return "avif";
          }
          if (e.includes("svg")) {
            return "svg";
          }
          if (e.includes("png")) {
            return "png";
          }
          if (/jpe?g/.test(e)) {
            return "jpg";
          }
          if (e.includes("gif")) {
            return "gif";
          }
          if (e.includes("tiff")) {
            return "tiff";
          }
        } else if (e.startsWith("video/")) {
          if (e.includes("webm")) {
            return "webm";
          }
          if (e.includes("mp4")) {
            return "mp4";
          }
          if (e.includes("ogg")) {
            return "ogv";
          }
          if (e.includes("mpeg")) {
            return "mpeg";
          }
          if (e.includes("3gpp2")) {
            return "3g2";
          }
          if (e.includes("3gpp")) {
            return "3gp";
          }
          if (e.includes("mp2t")) {
            return "ts";
          }
          if (e.includes("x-msvideo")) {
            return "avi";
          }
        } else if (e.startsWith("audio/")) {
          if (e.includes("mpeg")) {
            return "mp3";
          }
          if (e.includes("ogg")) {
            return "oga";
          }
          if (e.includes("aac")) {
            return "aac";
          }
          if (e.includes("wav")) {
            return "wav";
          }
          if (e.includes("webm")) {
            return "weba";
          }
        } else if (e === "application/pdf") {
          return "pdf";
        }
        return "";
      }
      static #d(e) {
        return e >= 200 && e < 300;
      }
      static #f({
        mime: e = null,
        dataUrl: n = null
      } = {}) {
        if (e && (e.startsWith("image/") || e.startsWith("video/") || e.startsWith("audio/"))) {
          return true;
        }
        if (n) {
          let r = n.match(/^data:([^;]+);/);
          if (r) {
            let o = r[1];
            return o.startsWith("image/") || o.startsWith("video/") || o.startsWith("audio/");
          }
        }
        return false;
      }
      static #E(e, n) {
        if (!n) {
          return false;
        }
        let r = this.#i(n);
        if (!e) {
          return !!r;
        }
        if (r) {
          return r === e;
        }
        let o = this.#a[e];
        if (o) {
          return n.startsWith(o.type + "/");
        } else {
          return true;
        }
      }
      static #p(e, n) {
        if (!e) {
          return;
        }
        if (e.aborted) {
          try {
            n.abort(e.reason || "upstream");
          } catch {}
          return;
        }
        let r = () => {
          try {
            n.abort(e.reason || "upstream");
          } catch {}
          e.removeEventListener("abort", r);
        };
        e.addEventListener("abort", r);
      }
      static #g(e) {
        return typeof e == "object" && e !== null && "name" in e && typeof e.name == "string";
      }
      static #R(e) {
        return typeof e == "object" && e !== null && "message" in e && typeof e.message == "string";
      }
      static #k(e) {
        return e === 403 || e === 405;
      }
      static async #m(e, n, r, o, a, l) {
        try {
          let i = await this.#c(e, {
            ...n,
            method: "GET",
            headers: {
              range: "bytes=0-0"
            },
            signal: o ?? undefined
          }, Math.max(400, Math.floor(r * 0.9)));
          if (typeof Response !== "undefined" && i.type === "opaque") {
            this.#l.set(a, {
              ...l,
              corsOpaque: true
            });
          }
          return i;
        } catch {
          throw new Error("range-failed");
        }
      }
      static async #c(e, n = {}, r = 5000) {
        let o = null;
        let a = n.signal ?? undefined;
        if (typeof AbortSignal !== "undefined" && AbortSignal.timeout) {
          let l = AbortSignal.timeout(r);
          if (a) {
            o = new AbortController();
            this.#p(a, o);
            this.#p(l, o);
            a = o.signal;
          } else {
            a = l;
          }
          return await fetch(e, {
            ...n,
            signal: a
          });
        } else {
          o = new AbortController();
          this.#p(n.signal ?? null, o);
          let l = o;
          let i = setTimeout(() => {
            try {
              l.abort("timeout");
            } catch {}
          }, r);
          try {
            let s = await fetch(e, {
              ...n,
              signal: o.signal
            });
            clearTimeout(i);
            return s;
          } catch (s) {
            clearTimeout(i);
            throw s;
          }
        }
      }
      static async #h(e, n, r) {
        let o = this.#_(e);
        let a = this.#l.get(o) || {
          blockHead: false,
          corsOpaque: false
        };
        let l = {
          redirect: "follow",
          cache: "no-store"
        };
        if (a.blockHead) {
          return await this.#m(e, l, n, r, o, a);
        }
        try {
          let i = await this.#c(e, {
            ...l,
            method: "HEAD",
            signal: r ?? undefined
          }, n);
          if (typeof Response !== "undefined" && i.type === "opaque") {
            this.#l.set(o, {
              ...a,
              corsOpaque: true
            });
          }
          if (this.#k(i.status)) {
            this.#l.set(o, {
              ...a,
              blockHead: true
            });
            return await this.#m(e, l, n, r, o, {
              ...a,
              blockHead: true
            });
          } else {
            return i;
          }
        } catch {
          return await this.#m(e, l, n, r, o, a);
        }
      }
      static #S(e, n) {
        let r = new URL(e, typeof window !== "undefined" ? window.location.href : "http://localhost");
        let o = r.pathname.split("/");
        let a = o[o.length - 1];
        let l = a.match(/^([^.]+)(\.[^/.]+)?$/);
        if (l) {
          let i = l[1];
          let s = l[2] ? l[2].slice(1).toLowerCase() : "";
          if (s && this.#a[s]) {
            o[o.length - 1] = i + "." + n;
          } else {
            o[o.length - 1] = a + (a.endsWith(".") ? "" : ".") + n;
          }
        } else {
          o[o.length - 1] = (a || "index") + "." + n;
        }
        r.pathname = o.join("/");
        return r.toString();
      }
      static #P(e, n, r) {
        if (r && r.length) {
          return r.slice();
        }
        let o = this.#y;
        if (n === "image") {
          return o.slice();
        }
        let a = this.#w;
        if (n === "video") {
          return a.slice();
        } else if (e.includes("/tip/") || e.includes("hcaptcha")) {
          return ["webm", "mp4"];
        } else {
          return [...o, ...a];
        }
      }
      static async #I(e, n, {
        timeoutMs: r,
        concurrency: o,
        returnAll: a
      }) {
        let l = [];
        let i = Array.from({
          length: n.length
        }, () => false);
        let s = 0;
        let u = 0;
        let c = Number.POSITIVE_INFINITY;
        let d = -1;
        let m = false;
        let p = null;
        let g = h => {
          for (i[h] = true; i[d + 1];) {
            d += 1;
          }
        };
        let b = () => {
          if (!a && !m) {
            if (Number.isFinite(c)) {
              if (!(d < c)) {
                m = true;
                if (p) {
                  p(true);
                }
              }
            }
          }
        };
        let E = async h => {
          u += 1;
          let C = n[h];
          let x = this.#S(e, C);
          try {
            let k = await this.#h(x, r, null);
            if (typeof Response !== "undefined" && k.type === "opaque") {
              return;
            }
            if (this.#d(k.status)) {
              let I = k.headers.get("content-type") || "";
              if (this.#E(C, I)) {
                l.push({
                  index: h,
                  url: x,
                  ext: C,
                  mime: I
                });
                if (!a && h < c) {
                  c = h;
                  b();
                }
              }
            }
          } catch {} finally {
            u -= 1;
            g(h);
            b();
          }
        };
        let w = async () => {
          while (s < n.length && u < o) {
            E(s);
            s += 1;
          }
          if (a) {
            if (u === 0 && s >= n.length) {
              return true;
            } else {
              await new Promise(h => {
                setTimeout(() => h(undefined), 0);
              });
              return await w();
            }
          } else if (Number.isFinite(c) && (b(), m) || u === 0 && s >= n.length) {
            return true;
          } else {
            await new Promise(h => {
              setTimeout(() => h(undefined), 0);
            });
            return await w();
          }
        };
        if (a) {
          await w();
        } else {
          await Promise.race([new Promise(h => {
            p = h;
          }), w()]);
        }
        l.sort((h, C) => h.index - C.index);
        return l;
      }
      static #s(e, {
        ext: n = "",
        mime: r = "",
        from: o = "unknown"
      } = {}) {
        let a = n || this.#i(r) || "";
        let l = a ? this.#a[a] : undefined;
        return {
          ok: !!a || !!r,
          url: e,
          ext: a,
          mime: r || (l ? l.mime : ""),
          type: l ? l.type : r && r.split("/")[0] || "",
          kind: l ? l.kind : "",
          from: o,
          all: undefined
        };
      }
      static async detectMedia(e, {
        timeoutMs: n = 1500,
        concurrency: r = 4,
        prefer: o = null,
        candidates: a = null,
        returnAll: l = false
      } = {}) {
        if (typeof e != "string" || (e = e.trim()).length === 0) {
          throw new Error(`url must be a non-empty string, got: ${e}`);
        }
        if (typeof n != "number" || !Number.isFinite(n) || Math.floor(n) !== n || n < 1) {
          throw new Error(`timeoutMs must be a positive integer, got: ${n}`);
        }
        if (typeof r != "number" || !Number.isFinite(r) || Math.floor(r) !== r || r < 1) {
          throw new Error(`concurrency must be a positive integer, got: ${r}`);
        }
        if (!["image", "video", null].includes(o)) {
          throw new Error(`prefer must be 'image', 'video', or null, got: ${o}`);
        }
        let i = Array.isArray(a) ? a.filter(p => !!p) : null;
        if (i && !i.length) {
          throw new Error(`candidates must be a non-empty array of strings or null, got: ${a}`);
        }
        let s = this.#x(e);
        if (s && !l) {
          return s;
        }
        let u = this.#u(e);
        if (u && this.#a[u]) {
          let p = this.#s(e, {
            ext: u,
            from: "url"
          });
          if (!l) {
            this.#r(e, p);
          }
          return p;
        }
        try {
          let p = await this.#h(e, n, null);
          if (this.#d(p.status)) {
            let g = p.headers.get("content-type") || "";
            if (g) {
              let b = this.#s(e, {
                mime: g,
                from: "head"
              });
              if (!l) {
                this.#r(e, b);
              }
              return b;
            }
          }
        } catch {}
        let c = this.#P(e, o, i || undefined);
        let d = await this.#I(e, c, {
          timeoutMs: n,
          concurrency: r,
          returnAll: l
        });
        if (d.length) {
          let p = d[0];
          let g = this.#s(p.url, {
            ext: p.ext,
            mime: p.mime,
            from: "probe"
          });
          if (l) {
            g.all = d.map(b => ({
              ext: b.ext,
              url: b.url,
              mime: b.mime
            }));
            this.#r(e, g);
            for (let b of d) {
              this.#r(b.url, this.#s(b.url, {
                ext: b.ext,
                mime: b.mime,
                from: "probe"
              }));
            }
          } else {
            this.#r(e, g);
            this.#r(p.url, g);
          }
          return g;
        }
        let m = this.#s(e, {
          from: "unknown"
        });
        if (!l) {
          this.#r(e, m);
        }
        return m;
      }
      static #e = Object.freeze({
        INVALID_INPUT: "invalid-input",
        TIMEOUT: "timeout",
        TOO_LARGE: "too-large",
        NETWORK: "network",
        OPAQUE: "opaque",
        CORS_TAINTED: "cors-tainted",
        UNSUPPORTED: "unsupported",
        EXHAUSTED: "exhausted"
      });
      static async #T(e, {
        timeoutMs: n,
        maxBytes: r
      }) {
        try {
          let o = await this.#c(e, {
            method: "GET",
            cache: "no-store",
            redirect: "follow",
            credentials: "omit"
          }, n);
          if (typeof Response !== "undefined" && o.type === "opaque") {
            return {
              ok: false,
              code: this.#e.OPAQUE
            };
          }
          if (!this.#d(o.status)) {
            return {
              ok: false,
              code: this.#e.NETWORK,
              status: o.status
            };
          }
          let a = o.headers.get("content-length");
          let l = a ? Number(a) : Number.NaN;
          if (a && Number.isFinite(l) && l > r) {
            return {
              ok: false,
              code: this.#e.TOO_LARGE,
              size: l
            };
          }
          let i = await o.blob();
          if (i.size > r) {
            return {
              ok: false,
              code: this.#e.TOO_LARGE,
              size: i.size
            };
          }
          let s = await q(i);
          let u = i.type || "";
          return {
            ok: true,
            dataUrl: s,
            mime: u,
            from: "content_fetch"
          };
        } catch (o) {
          let a = this.#R(o) ? o.message : null;
          if (this.#g(o) && o.name === "TimeoutError" || o === "timeout" || a && a.includes("timeout")) {
            return {
              ok: false,
              code: this.#e.TIMEOUT
            };
          } else {
            return {
              ok: false,
              code: this.#e.NETWORK
            };
          }
        }
      }
      static async #B(e, {
        timeoutMs: n,
        targetMime: r = "image/png",
        quality: o = 0.92
      }) {
        let a = new Image();
        a.crossOrigin = "anonymous";
        let l = setTimeout(() => {
          try {
            a.src = "";
          } catch {}
        }, n);
        try {
          await new Promise((p, g) => {
            a.onload = () => {
              p(undefined);
            };
            a.onerror = () => {
              g(new Error("img-error"));
            };
            a.src = e;
          });
          clearTimeout(l);
          let i = Math.max(1, a.naturalWidth || a.width || 1);
          let s = Math.max(1, a.naturalHeight || a.height || 1);
          let u = null;
          let c = null;
          if (typeof OffscreenCanvas !== "undefined") {
            u = new OffscreenCanvas(i, s);
          } else {
            c = document.createElement("canvas");
            c.width = i;
            c.height = s;
          }
          let d = null;
          if (u) {
            d = u.getContext("2d");
          } else if (c) {
            d = c.getContext("2d", {
              alpha: true
            });
          }
          if (!d) {
            return {
              ok: false,
              code: this.#e.UNSUPPORTED
            };
          }
          d.drawImage(a, 0, 0, i, s);
          let m;
          try {
            if (u) {
              let p = await u.convertToBlob({
                type: r,
                quality: o
              });
              m = await q(p);
            } else if (c) {
              m = c.toDataURL(r, o);
            } else {
              return {
                ok: false,
                code: this.#e.UNSUPPORTED
              };
            }
          } catch {
            return {
              ok: false,
              code: this.#e.CORS_TAINTED
            };
          }
          return {
            ok: true,
            dataUrl: m,
            mime: r,
            from: "canvas_image"
          };
        } catch (i) {
          clearTimeout(l);
          if (this.#g(i) && i.name === "TimeoutError" || i === "timeout") {
            return {
              ok: false,
              code: this.#e.TIMEOUT
            };
          } else {
            return {
              ok: false,
              code: this.#e.NETWORK
            };
          }
        }
      }
      static async urlToDataUri(e, {
        timeoutMs: n = 5000,
        maxBytes: r = 26214400,
        allowCanvasImageFallback: o = false,
        prefer: a = "video",
        candidates: l = ["webm", "mp4"]
      } = {}) {
        if (typeof e != "string" || (e = e.trim()).length === 0) {
          return {
            ok: false,
            code: this.#e.INVALID_INPUT,
            tried: []
          };
        }
        if (e.startsWith("data:")) {
          return {
            ok: true,
            dataUrl: e,
            mime: e.slice(5).split(";")[0] || "",
            from: "as-is",
            tried: ["as-is"]
          };
        }
        let i = this.#M(e);
        if (i) {
          return i;
        }
        if (e.startsWith("blob:")) {
          try {
            let d = await (await this.#c(e, {
              method: "GET",
              cache: "no-store"
            }, n)).blob();
            if (d.size > r) {
              return this.#o(e, {
                ok: false,
                code: this.#e.TOO_LARGE,
                tried: ["blob"]
              });
            }
            let m = await q(d);
            return this.#o(e, {
              ok: true,
              dataUrl: m,
              mime: d.type || "",
              from: "blob",
              tried: ["blob"]
            });
          } catch {
            return this.#o(e, {
              ok: false,
              code: this.#e.NETWORK,
              tried: ["blob"]
            });
          }
        }
        let s = [];
        let u = null;
        try {
          u = await this.detectMedia(e, {
            timeoutMs: Math.max(500, Math.floor(n * 0.6)),
            prefer: a,
            candidates: l
          });
          if (u.ok && u.url && u.url !== e) {
            e = u.url;
            s.push("detect-media");
          }
        } catch {}
        {
          let c = await this.#T(e, {
            timeoutMs: n,
            maxBytes: r
          });
          s.push("content_fetch" + (c.ok ? "" : `:${c.code}`));
          if (c.ok) {
            let d = c.mime || u?.mime || "";
            if (this.#f({
              mime: d,
              dataUrl: c.dataUrl
            })) {
              let m = this.#i(d) || u?.ext || this.#u(e) || "";
              return this.#o(e, {
                ok: true,
                dataUrl: c.dataUrl,
                mime: d,
                ext: m,
                from: c.from,
                tried: s
              });
            }
          }
        }
        {
          let m = await v("fetch::asData", [e, {
            method: "GET",
            cache: "no-store",
            redirect: "follow",
            credentials: "omit"
          }, n]);
          s.push("background_fetch");
          if (m?.ok) {
            let p = m.mime || u?.mime || "";
            if (this.#f({
              mime: p,
              dataUrl: m.data
            })) {
              let g = this.#i(p) || u?.ext || this.#u(e) || "";
              return this.#o(e, {
                ok: true,
                dataUrl: m.data,
                mime: p,
                ext: g,
                from: "background_fetch",
                tried: s
              });
            }
          }
        }
        if (o && (u?.type === "image" || a === "image")) {
          let c = await this.#B(e, {
            timeoutMs: n
          });
          s.push("canvas_image" + (c.ok ? "" : `:${c.code}`));
          if (c.ok) {
            return this.#o(e, {
              ok: true,
              dataUrl: c.dataUrl,
              mime: c.mime || "image/png",
              ext: this.#i(c.mime || "image/png") || "png",
              from: c.from,
              tried: s
            });
          }
        }
        return {
          ok: false,
          code: this.#e.EXHAUSTED,
          tried: s
        };
      }
    };
    async function Re(t, e) {
      let n = {
        v: H.runtime.getManifest().version,
        key: Je(t)
      };
      n.url = await v("tab::getURL", []);
      return n;
    }
    function Je(t) {
      if (!t.keys || !t.keys.length) {
        return t.key;
      } else {
        return t.keys[Math.floor(Math.random() * t.keys.length)];
      }
    }
    var X = "8803743082";
    function Ye(t) {
      if (t.aborted) {
        return Promise.reject(t.reason ?? new DOMException("Aborted", "AbortError"));
      } else {
        return new Promise((e, n) => {
          t.addEventListener("abort", () => {
            n(t.reason ?? new DOMException("Aborted", "AbortError"));
          }, {
            once: true
          });
        });
      }
    }
    async function Qe(t, e) {
      if (t <= 0) {
        return true;
      } else if (e) {
        if (e.aborted) {
          return false;
        } else {
          return await new Promise(n => {
            let r = null;
            let o = () => {
              if (r !== null) {
                clearTimeout(r);
                r = null;
              }
              e.removeEventListener("abort", a);
            };
            let a = () => {
              o();
              n(false);
            };
            e.addEventListener("abort", a);
            r = setTimeout(() => {
              o();
              n(true);
            }, t);
            if (e.aborted) {
              a();
            }
          });
        }
      } else {
        await new Promise(n => setTimeout(n, t));
        return true;
      }
    }
    var V = class {
      constructor() {
        this.counter = 0;
        this.entries = new Map();
      }
      begin(e) {
        this.abort(e);
        let n = new AbortController();
        let r = ++this.counter;
        this.entries.set(e, {
          id: r,
          controller: n
        });
        return {
          key: e,
          id: r,
          signal: n.signal
        };
      }
      abort(e) {
        let n = this.entries.get(e);
        if (!n) {
          return false;
        }
        this.entries.delete(e);
        try {
          n.controller.abort();
        } catch {}
        return true;
      }
      abortIfCurrent(e) {
        let n = this.entries.get(e.key);
        if (!n || n.id !== e.id) {
          return false;
        } else {
          return this.abort(e.key);
        }
      }
      end(e) {
        let n = this.entries.get(e.key);
        if (n && n.id === e.id) {
          this.entries.delete(e.key);
        }
      }
      isCurrent(e) {
        let n = this.entries.get(e.key);
        return !!n && n.id === e.id && !e.signal.aborted;
      }
      async sleep(e, n) {
        if (this.isCurrent(n)) {
          return await Qe(e, n.signal);
        } else {
          return false;
        }
      }
      async run(e, n) {
        let r = this.begin(e);
        try {
          return await n(r);
        } finally {
          this.end(r);
        }
      }
      async waitSignal(e, n, r) {
        if (!this.isCurrent(r)) {
          return "aborted";
        }
        try {
          await Promise.race([Ee(e, n), Ye(r.signal)]);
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
    var f = new V();
    var U = 0;
    function Ze() {
      f.abort(U);
      v("debugger::abortRunningSequence", []);
    }
    v("debugger::abortRunningSequence", []);
    var et = /https?:\/\/[^\s"'`<>()]+/gi;
    var O = ne();
    var ae = ne();
    var N;
    var R = false;
    var re = false;
    var P = [];
    var tt = 1;
    var ke = 15000;
    var K = new Map();
    window.addEventListener("message", t => {
      if (t.source !== window || !t.data || typeof t.data != "object" || t.data.source !== X) {
        return;
      }
      let e = t.data;
      if (e.payload.k === "xhr") {
        ot(e.payload);
      } else if (e.payload.k === "settings") {
        let r = {
          k: "settings",
          url: "",
          body: D(),
          timestamp: Date.now()
        };
        window.postMessage({
          source: `${X}r`,
          payload: r
        }, "*");
      }
    });
    function Se() {
      let t = document.querySelector(".challenge-container");
      return !!t && t.childElementCount !== 0 && !!document.querySelector(".display-error") && !!document.querySelector("body.no-selection") && !!document.querySelector("div.button-submit.button");
    }
    function Pe() {
      R = true;
      $(O);
      P.splice(0, P.length - 1);
      if (N) {
        N.disconnect();
      }
      N = new MutationObserver(() => {
        $(O);
      });
      let t = [[document.querySelector(".challenge-container"), {
        childList: true,
        subtree: true
      }], [document.querySelector(".display-error"), {
        attributes: true,
        attributeFilter: ["aria-hidden"]
      }], [document.querySelector("body.no-selection"), {
        attributes: true,
        attributeFilter: ["aria-hidden"]
      }], [document.querySelector("div.button-submit.button"), {
        attributes: true,
        attributeFilter: ["style", "class"]
      }]];
      for (let [e, n] of t) {
        if (e) {
          try {
            N.observe(e, n);
          } catch {}
        }
      }
      rt();
    }
    function Ie() {
      N?.disconnect();
      R = false;
      P.length = 0;
      $(O);
      $(ae);
    }
    function Te() {
      return R;
    }
    async function nt() {
      if (document.querySelector("#display-language .text, .display-language .text")?.textContent !== "EN") {
        try {
          await B(".language-selector .option:nth-child(23)");
          await z();
        } catch {}
      }
    }
    async function ie() {
      try {
        await B(".button-submit");
      } catch {}
    }
    async function z() {
      try {
        await B(".refresh");
      } catch {}
    }
    async function rt() {
      if (re) {
        return;
      }
      re = true;
      let t = null;
      while (R) {
        if (document.querySelector(".display-error[aria-hidden=false]")) {
          while (R && document.querySelector(".button-submit[title*=Submit], .button-submit[title*=Verify]")) {
            await y(1000);
          }
        }
        if (!document.querySelector(".challenge-container")?.childElementCount) {
          await y(1000);
          continue;
        }
        await nt();
        t = t ?? (await f.run(U, async i => {
          let s = await st(i);
          if (f.isCurrent(i)) {
            return s;
          } else {
            return null;
          }
        }));
        if (!t) {
          z();
          await y(3000);
          continue;
        }
        let e = Date.now();
        let n = await f.run(U, async i => {
          let s = await ct(i, t);
          if (f.isCurrent(i)) {
            return s;
          } else {
            return null;
          }
        });
        if (!n) {
          t = null;
          await y(1000);
          continue;
        }
        let r = D();
        let o = await Re(r);
        let a = await f.run(U, async i => {
          let s = await v("api::recognition", [{
            ...o,
            type: "hcaptcha",
            data: n
          }]);
          if (!f.isCurrent(i) || (!s || "error" in s) && !(await f.sleep(2000, i))) {
            return null;
          } else {
            return s;
          }
        });
        if (!a || "error" in a) {
          z();
          t = null;
          await y(3000);
          continue;
        }
        if (!(await f.run(U, async i => await dt(i, r, e, n, a)))) {
          z();
          t = null;
          await y(3000);
          continue;
        }
        await y(1000);
        t = null;
      }
      re = false;
    }
    function ot(t) {
      if (!t || typeof t.body != "string") {
        return;
      }
      let e;
      try {
        e = JSON.parse(t.body);
      } catch {
        return;
      }
      if (!e || typeof e != "object" || !at(e.request_type)) {
        return;
      }
      let n = e.key || e.request_id || e.req;
      if (n) {
        let r = K.get(n);
        if (r && Date.now() - r < ke) {
          return;
        }
        K.set(n, Date.now());
        it();
      }
      for (P.push({
        raw: e,
        receivedAt: Date.now()
      }); P.length > tt;) {
        P.shift();
      }
      Ze();
      $(ae);
    }
    function at(t) {
      return t === "image_label_binary" || t === "image_label_area_select" || t === "image_drag_drop";
    }
    function it() {
      for (let [t, e] of K.entries()) {
        if (Date.now() - e > ke) {
          K.delete(t);
        }
      }
    }
    async function st(t) {
      while (R) {
        if (P.length) {
          let e = P.pop();
          P.length = 0;
          if (e) {
            return e;
          }
        }
        await f.waitSignal(ae, 0, t);
      }
      return null;
    }
    function lt(t) {
      return typeof t == "object" && t !== null && "name" in t && typeof t.name == "string";
    }
    async function ct(t, e) {
      if (e.prepared) {
        return e.prepared;
      }
      if (!f.isCurrent(t)) {
        return null;
      }
      if (!e.preparing) {
        let n = JSON.parse(JSON.stringify(e.raw));
        e.preparing = ut(t, n).then(async r => {
          if (r.requester_question_example) {
            let o = null;
            if (typeof r.requester_question_example == "string") {
              o = r.requester_question_example;
            } else if (Array.isArray(r.requester_question_example) && r.requester_question_example.length > 0 && typeof r.requester_question_example[0] == "string") {
              o = r.requester_question_example[0];
            }
            if (o) {
              let a = 5000;
              let l = new Image();
              l.crossOrigin = "anonymous";
              let i = setTimeout(() => {
                try {
                  l.src = "";
                } catch {}
              }, a);
              try {
                await new Promise((m, p) => {
                  l.onload = () => {
                    m(undefined);
                  };
                  l.onerror = () => {
                    p(new Error("example image load error"));
                  };
                  l.src = o;
                });
                clearTimeout(i);
                let s = Math.max(1, l.naturalWidth || l.width || 1);
                let u = Math.max(1, l.naturalHeight || l.height || 1);
                let c = s / u;
                let d = document.querySelector(".challenge-example .image[style*=\"background\"]");
                if (c <= 0.5 && d) {
                  let m = s;
                  let p = m;
                  let g = 0;
                  let b = parseInt(`${d.style.marginTop}`);
                  let E = parseInt(d.style.backgroundSize.split(" ")[1]);
                  let w = -b / E;
                  let h = u * w - p / 2;
                  let C = null;
                  let x = null;
                  if (typeof OffscreenCanvas !== "undefined") {
                    C = new OffscreenCanvas(m, p);
                  } else {
                    x = document.createElement("canvas");
                    x.width = m;
                    x.height = p;
                  }
                  let k = null;
                  if (C) {
                    k = C.getContext("2d");
                  } else if (x) {
                    k = x.getContext("2d", {
                      alpha: true
                    });
                  }
                  if (!k) {
                    throw new Error("unable to create canvas context");
                  }
                  k.drawImage(l, g, h, m, p, 0, 0, m, p);
                  let I;
                  try {
                    if (C) {
                      let L = await C.convertToBlob({
                        type: "image/png",
                        quality: 0.92
                      });
                      I = await q(L);
                    } else if (x) {
                      I = x.toDataURL("image/png", 0.92);
                    } else {
                      throw new Error("no canvas available for example image processing");
                    }
                  } catch (L) {
                    throw L;
                  }
                  r.requester_question_example = [I, o];
                }
              } catch (s) {
                clearTimeout(i);
                if (lt(s)) {
                  s.name;
                }
              }
            }
          }
          r._timestamp = Date.now();
          e.prepared = r;
          return r;
        });
      }
      return await e.preparing;
    }
    async function ut(t, e) {
      await oe(t, e);
      return e;
    }
    async function oe(t, e) {
      if (!f.isCurrent(t)) {
        return e;
      }
      if (typeof e == "string") {
        if (e.startsWith("data:")) {
          return e;
        }
        let n = e.match(et);
        if (!n) {
          return e;
        }
        let r = e;
        for (let o of n) {
          if (!f.isCurrent(t)) {
            return r;
          }
          let a = o;
          try {
            let l = await G.urlToDataUri(o);
            if (l.ok && l.dataUrl) {
              a = l.dataUrl;
            }
          } catch {}
          r = r.split(o).join(a);
        }
        return r;
      }
      if (Array.isArray(e)) {
        for (let n = 0; n < e.length && f.isCurrent(t); n++) {
          e[n] = await oe(t, e[n]);
        }
        return e;
      }
      if (e && typeof e == "object") {
        for (let n of Object.keys(e)) {
          if (!f.isCurrent(t)) {
            break;
          }
          e[n] = await oe(t, e[n]);
        }
      }
      return e;
    }
    async function dt(t, e, n, r, o) {
      if (!f.isCurrent(t)) {
        return false;
      }
      let a = Array.isArray(o.data) ? o.data : [];
      if (!a.length) {
        return false;
      }
      switch (r.request_type) {
        case "image_label_binary":
          return await pt(t, e, n, r, a);
        case "image_label_area_select":
          return await mt(t, e, n, r, a);
        case "image_drag_drop":
          return await ft(t, e, n, r, a);
        default:
          return false;
      }
    }
    async function pt(t, e, n, r, o) {
      if (!f.isCurrent(t)) {
        return false;
      }
      let l = (r.tasklist || []).reduce((i, s, u) => {
        let c = Math.floor(u / 9);
        i[c] ||= [];
        i[c].push(s);
        return i;
      }, []);
      for (let [i, s] of o.entries()) {
        if (!f.isCurrent(t) || !R || !Array.isArray(s) || s.length !== 9 || !(await se(t)) || !f.isCurrent(t)) {
          return false;
        }
        let u = await gt(t);
        if (!u) {
          return false;
        }
        if (e.hcaptcha_solve_delay && e.hcaptcha_solve_delay_time > 0) {
          let m = Date.now() - n;
          let p = e.hcaptcha_solve_delay_time - m;
          if (p > 0 && !(await f.sleep(p, t))) {
            return false;
          }
          n = Date.now();
        }
        let d = s.map((m, p) => p).slice().sort(() => Math.random() - 0.5);
        for (let m of d) {
          let g = u[m].getAttribute("aria-pressed") === "true";
          if (!!s[m] !== g && (!f.isCurrent(t) || (await B(`.task:nth-child(${m + 1})`), !(await S()) && !(await f.sleep(100 + Math.random() * 100, t))))) {
            return false;
          }
        }
        if (!f.isCurrent(t)) {
          return false;
        }
        ie();
        try {
          await f.waitSignal(O, 10000, t);
          if (!(await f.sleep(1000, t))) {
            return false;
          }
        } catch {
          return false;
        }
      }
      return true;
    }
    async function mt(t, e, n, r, o) {
      if (!f.isCurrent(t)) {
        return false;
      }
      for (let [a, l] of o.entries()) {
        if (!f.isCurrent(t) || !R) {
          return false;
        }
        r.tasklist = r.tasklist || [];
        let i = r.tasklist[a];
        if (!i) {
          continue;
        }
        if (!(await se(t)) || !f.isCurrent(t)) {
          return false;
        }
        let s = await Be(t);
        if (!s) {
          return false;
        }
        if (e.hcaptcha_solve_delay && e.hcaptcha_solve_delay_time > 0) {
          let d = Date.now() - n;
          let m = e.hcaptcha_solve_delay_time - d;
          if (m > 0 && !(await f.sleep(m, t))) {
            return false;
          }
          n = Date.now();
        }
        let u = 0;
        if (i.datapoint_uri.startsWith("data:video/")) {
          u = await yt(i.datapoint_uri);
        } else {
          u = await De(i.datapoint_uri);
        }
        if (!f.isCurrent(t)) {
          return false;
        }
        let c = l.slice().sort(() => Math.random() - 0.5);
        for (let d of c || []) {
          if (!f.isCurrent(t)) {
            return false;
          }
          let m = typeof d.x == "number" ? d.x : 50;
          let p = typeof d.y == "number" ? d.y : 50;
          await wt(s, m, p, u);
          if (!(await S()) && !(await f.sleep(100 + Math.random() * 100, t))) {
            return false;
          }
        }
        if (!f.isCurrent(t)) {
          return false;
        }
        ie();
        try {
          await f.waitSignal(O, 10000, t);
          if (!(await f.sleep(4000, t))) {
            return false;
          }
        } catch {
          return false;
        }
      }
      return true;
    }
    async function ft(t, e, n, r, o) {
      if (!f.isCurrent(t)) {
        return false;
      }
      for (let [a, l] of o.entries()) {
        if (!f.isCurrent(t) || !R) {
          return false;
        }
        r.tasklist = r.tasklist || [];
        let i = r.tasklist[a];
        if (!i) {
          continue;
        }
        if (!(await se(t)) || !f.isCurrent(t)) {
          return false;
        }
        let s = await Be(t);
        if (!s || !(await f.sleep(500, t)) || !f.isCurrent(t)) {
          return false;
        }
        let u = await De(i.datapoint_uri);
        for (let c of l || []) {
          if (!f.isCurrent(t)) {
            return false;
          }
          let d = r.tasklist?.flatMap(J => J.entities || []).find(J => J.entity_id === c.entity_id);
          if (!d) {
            continue;
          }
          let {
            w: m,
            h: p,
            pl: g,
            pt: b,
            mt: E,
            isMobile: w
          } = He(s, u);
          let h = 0;
          if (w) {
            h = -7;
          } else {
            h = -14;
          }
          if (await S()) {
            h *= 0;
          }
          let k = [d.coords[0] / 480 * m, d.coords[1] / 330 * p];
          let I = k[0] + g;
          let L = k[1] + b + E + h;
          let $e = r.normalized === false;
          await _t(s, I, L, c.x, c.y, u, $e);
          if (!(await S()) && !(await f.sleep(100 + Math.random() * 100, t))) {
            return false;
          }
        }
        if (e.hcaptcha_solve_delay && e.hcaptcha_solve_delay_time > 0) {
          let c = Date.now() - n;
          let d = e.hcaptcha_solve_delay_time - c;
          if (d > 0 && !(await f.sleep(d, t))) {
            return false;
          }
          n = Date.now();
        }
        if (!f.isCurrent(t)) {
          return false;
        }
        ie();
        try {
          await f.waitSignal(O, 10000, t);
          if (!(await f.sleep(1000, t))) {
            return false;
          }
        } catch {
          return false;
        }
      }
      return true;
    }
    async function se(t, e = 30000) {
      let n = Date.now() + e;
      while (Date.now() < n && R) {
        if (!f.isCurrent(t)) {
          return false;
        }
        if (document.querySelector(".button-submit.button")?.getAttribute("aria-disabled") === "false") {
          return true;
        }
        if (!(await f.sleep(100, t))) {
          return false;
        }
      }
      return false;
    }
    async function gt(t, e = 10000) {
      let n = Date.now() + e;
      while (Date.now() < n && R) {
        if (!f.isCurrent(t)) {
          return null;
        }
        let r = [...document.querySelectorAll(".task-grid .task, .task")].filter(o => o.querySelector(".task-image, .image"));
        if (r.length >= 9) {
          return r.slice(0, 9);
        }
        if (!(await f.sleep(100, t))) {
          return null;
        }
      }
      return null;
    }
    async function Be(t, e = 10000) {
      let n = Date.now() + e;
      while (Date.now() < n && R) {
        if (!f.isCurrent(t)) {
          return null;
        }
        let r = document.querySelector(".challenge-view > canvas");
        if (r) {
          return r;
        }
        if (!(await f.sleep(100, t))) {
          return null;
        }
      }
      return document.querySelector(".challenge-view > canvas");
    }
    async function ht(t) {
      return new Promise((e, n) => {
        let r = new Image();
        r.onload = () => e(r);
        r.onerror = o => n(new Error(`image load failed: ${o instanceof Error ? o.message : String(o)} for data uri: ${t.substring(0, 50)}...`));
        r.src = t;
      });
    }
    async function De(t) {
      try {
        let e = await ht(t);
        let n = e.naturalWidth || e.width;
        let r = e.naturalHeight || e.height;
        return n / r;
      } catch {
        return 0;
      }
    }
    async function bt(t) {
      return new Promise(e => {
        let n = document.createElement("video");
        n.preload = "metadata";
        n.onloadedmetadata = () => {
          e({
            ok: true,
            width: n.videoWidth,
            height: n.videoHeight
          });
        };
        n.onerror = () => {
          e({
            ok: false
          });
        };
        n.src = t;
      });
    }
    async function yt(t) {
      try {
        let e = await bt(t);
        if (e.ok && e.width && e.height) {
          return e.width / e.height;
        } else {
          return 0;
        }
      } catch {
        return 0;
      }
    }
    function He(t, e = 0, n = 20) {
      let r = t.getBoundingClientRect();
      let o = r.width / t.width;
      let a = r.width < 500;
      let i = t.previousElementSibling?.getBoundingClientRect();
      let s = 0;
      s += i?.top || 10;
      if (s < 90) {
        let w = i?.bottom || 0;
        if (w >= 100) {
          s += w;
        } else {
          s += a ? 100 : 120;
        }
      }
      let u = Math.round(s - r.top);
      let c = document.querySelector(".example-image");
      if (c) {
        u += Math.round(c.getBoundingClientRect().height);
      }
      let d = Math.round(n * o);
      let m = Math.round(n * o);
      let p = Math.round(n * o);
      let g = Math.round(n * o);
      if (e > 0) {
        if ((r.width - d - m) / e > r.height - u - p - g) {
          let x = (r.height - u - p - g) * e;
          d = Math.round((r.width - x) / 2);
          m = Math.round((r.width - x) / 2);
        } else {
          let x = (r.width - d - m) / e;
          p = Math.round((r.height - u - x) / 2);
          g = Math.round((r.height - u - x) / 2);
        }
      }
      let b = Math.round(r.width - d - m);
      let E = Math.round(r.height - p - g - u);
      return {
        isMobile: a,
        w: b,
        h: E,
        pl: d,
        pr: m,
        pt: p,
        pb: g,
        mt: u
      };
    }
    function Ae(t, e, n, r = 0) {
      let {
        w: a,
        h: l,
        pl: i,
        pt: s,
        mt: u
      } = He(t, r);
      e = Math.max(5, Math.min(95, e));
      n = Math.max(5, Math.min(95, n));
      let c = i + e / 100 * a;
      let d = u + s + n / 100 * l;
      return [c, d];
    }
    async function wt(t, e, n, r = 0) {
      let o = Ae(t, e, n, r);
      if (!o) {
        return;
      }
      let [a, l] = o;
      if (!(await S())) {
        a += 10;
        l += 10;
      }
      await B(t, a, l);
    }
    async function _t(t, e, n, r, o, a = 0, l = false) {
      let i = [e, n];
      let s = Ae(t, r, o, a);
      if (s) {
        await _(t, "pointerrawupdate", i[0], i[1], 0);
        await _(t, "pointermove", i[0], i[1], 0);
        await _(t, "mousemove", i[0], i[1], 0);
        await y(30 + Math.random() * 30);
        if (await S()) {
          await _(t, "focus", i[0], i[1], 0);
          await _(t, "pointerdown", i[0], i[1], 1);
          await _(t, "mousedown", i[0], i[1], 1);
          await y(30 + Math.random() * 30);
          await _(t, "pointerup", i[0], i[1], 0);
          await _(t, "mouseup", i[0], i[1], 0);
          await _(t, "click", i[0], i[1], 0);
          await y(30 + Math.random() * 30);
        }
        await _(t, "focus", i[0], i[1], 0);
        await _(t, "pointerdown", i[0], i[1], 1);
        await _(t, "mousedown", i[0], i[1], 1);
        if (l) {
          await y(2000 + Math.random() * 250);
        }
        if (!(await S())) {
          let m = Math.hypot(s[0] - i[0], s[1] - i[1]);
          let p = Math.min(50, Math.ceil(m / 10));
          let g = Math.max(1, 500 / p);
          for (let b = 1; b <= p; b++) {
            let E = b / p;
            let w = i[0] + (s[0] - i[0]) * E;
            let h = i[1] + (s[1] - i[1]) * E;
            await _(t, "pointerrawupdate", w, h, 1);
            await _(t, "pointermove", w, h, 1);
            await _(t, "mousemove", w, h, 1);
            await y(g + Math.random() * 2);
          }
        }
        await _(t, "pointerup", s[0], s[1], 0);
        await _(t, "mouseup", s[0], s[1], 0, "linear");
        await _(t, "click", s[0], s[1], 0);
      }
    }
    async function vt() {
      be();
      await pe();
      await v("tab::registerDetectedCaptcha", ["hcaptcha"]);
      let t = new URLSearchParams(location.hash.substring(1));
      let e = t.get("frame");
      let n = t.get("host");
      if (e === "checkbox") {
        Y({
          name: "hcaptcha/auto-open",
          condition: r => r.enabled && r.hcaptcha_auto_open && !r.disabled_hosts.includes(n),
          ready: ve,
          start: Ce,
          quit: xe,
          running: Me
        });
      } else {
        Y({
          name: "hcaptcha/auto-solve",
          condition: r => r.enabled && r.hcaptcha_auto_solve && !r.disabled_hosts.includes(n),
          ready: Se,
          start: Pe,
          quit: Ie,
          running: Te
        });
      }
    }
    Q(vt);
  })();