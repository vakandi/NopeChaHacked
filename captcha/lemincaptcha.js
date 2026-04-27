(() => {
    var B = chrome;
    var Ae = "https://api.nopecha.com";
    var b = "https://www.nopecha.com";
    var te = "https://developers.nopecha.com";
    var $e = "https://nopecha.com/api-reference/";
    var nt = {
      doc: {
        url: te,
        automation: {
          url: `${te}/guides/extension_advanced/#automation-build`
        }
      },
      ref: {
        url: $e
      },
      api: {
        base: Ae,
        recognition: "/v1/recognition",
        status: "/v1/status"
      },
      www: {
        url: b,
        annoucement: {
          url: `${b}/json/announcement.json`
        },
        demo: {
          url: `${b}/captcha`,
          hcaptcha: {
            url: `${b}/captcha/hcaptcha`
          },
          recaptcha: {
            url: `${b}/captcha/recaptcha`
          },
          funcaptcha: {
            url: `${b}/captcha/funcaptcha`
          },
          awscaptcha: {
            url: `${b}/captcha/awscaptcha`
          },
          textcaptcha: {
            url: `${b}/captcha/textcaptcha`
          },
          turnstile: {
            url: `${b}/captcha/turnstile`
          },
          perimeterx: {
            url: `${b}/captcha/perimeterx`
          },
          geetest: {
            url: `${b}/captcha/geetest`
          },
          lemincaptcha: {
            url: `${b}/captcha/lemincaptcha`
          }
        },
        manage: {
          url: `${b}/manage`
        },
        pricing: {
          url: `${b}/pricing`
        },
        setup: {
          url: `${b}/setup`
        }
      },
      discord: {
        url: `${b}/discord`
      },
      github: {
        url: `${b}/github`,
        release: {
          url: `${b}/github/release`
        }
      }
    };
    function ne(n) {
      let e = ("1c5971fa1a81de2a4f3eff34065e9d80eb0e16f5970375cf0b93dd1f42a8fb93" + n).split("").map(t => t.charCodeAt(0));
      return ie(e);
    }
    var oe = new Uint32Array(256);
    for (let n = 256; n--;) {
      let e = n;
      for (let t = 8; t--;) {
        e = e & 1 ? e >>> 1 ^ -306674912 : e >>> 1;
      }
      oe[n] = e;
    }
    function ie(n) {
      let e = -1;
      for (let t of n) {
        e = e >>> 8 ^ oe[e & 255 ^ t];
      }
      return (e ^ -1) >>> 0;
    }
    async function v(n, e) {
      let t = `${[+new Date(), performance.now(), Math.random()]}`;
      let [o, a] = await new Promise(i => {
        B.runtime.sendMessage([t, n, ...e], r => {
          i(r);
        });
      });
      if (o === ne(t)) {
        return a;
      }
    }
    function ae() {
      let n;
      return e => n || (n = e().finally(() => n = undefined), n);
    }
    var T;
    var Ue = ae();
    function re() {
      return Ue(async () => {
        T ||= await v("settings::get", []);
        return T;
      });
    }
    function se(n) {
      if (T) {
        T = {
          ...T,
          ...n
        };
        ce(T);
      }
    }
    function D() {
      return T;
    }
    function w(n) {
      return new Promise(e => setTimeout(e, n));
    }
    var le = [];
    function G(n, e) {
      n.timedout = false;
      le.push(n);
      let t;
      let o = setInterval(async () => {
        if (!(await ue(n, D()))) {
          clearTimeout(t);
          clearInterval(o);
        }
      }, 400);
      if (e) {
        t = setTimeout(() => clearInterval(o), e);
        n.timedout = true;
      }
    }
    async function ue(n, e) {
      if (n.timedout) {
        return false;
      }
      let t = n.condition(e);
      if (t === n.running()) {
        return false;
      }
      if (!t && n.running()) {
        n.quit();
        return false;
      }
      if (t && !n.running()) {
        while (!n.ready()) {
          await w(200);
        }
        n.start();
        return false;
      }
    }
    function ce(n) {
      le.forEach(e => ue(e, n));
    }
    function de() {
      B.runtime.connect({
        name: "stream"
      }).onMessage.addListener(e => {
        if (e.event === "settingsUpdate") {
          se(e.settings);
        }
      });
    }
    function z(n) {
      if (document.readyState !== "loading") {
        setTimeout(n, 0);
      } else {
        let e;
        e = () => {
          removeEventListener("DOMContentLoaded", e);
          n();
        };
        addEventListener("DOMContentLoaded", e);
      }
    }
    function Le() {
      return true;
    }
    function He() {
      let n = D();
      if (n && n.input_method) {
        return n.input_method;
      } else {
        return "auto";
      }
    }
    async function Fe(n) {
      n.scrollIntoView({
        behavior: "instant",
        block: "nearest",
        inline: "nearest"
      });
      await new Promise(e => requestAnimationFrame(e));
    }
    function ge() {
      let n = `verify_${Math.random().toString(36).slice(2)}`;
      document.documentElement.setAttribute("data-frame-token", n);
      return n;
    }
    function pe() {
      document.documentElement.removeAttribute("data-frame-token");
    }
    var O = null;
    var me = null;
    async function Ne() {
      if (O !== null) {
        return O;
      }
      clearTimeout(me);
      me = setTimeout(() => {
        O = null;
      }, 60000);
      O = false;
      await v("debugger::enable", []);
      let n = ge();
      try {
        if ((await v("debugger::mouseCapable", [n])) === true) {
          O = true;
        }
      } catch {} finally {
        pe();
      }
      return O;
    }
    async function H(n, e, t, o, a, i) {
      await v("debugger::enable", []);
      let r = ge();
      try {
        if ((await v("debugger::mouse", [r, n, e, t, o, a, i])) === true) {
          return true;
        }
      } catch {} finally {
        pe();
      }
      return false;
    }
    async function V(n, e, t, o, a, i, r) {
      await v("debugger::enable", []);
      await Fe(n);
      let c = n.getBoundingClientRect();
      if (c.width === 0 || c.height === 0) {
        return false;
      }
      t = t ?? null;
      o = o ?? null;
      let s = t !== null ? c.left + t : c.left + c.width / 2;
      let u = o !== null ? c.top + o : c.top + c.height / 2;
      let l = 4;
      if (t === null) {
        let d = Math.floor((Math.random() - 0.5) * 0.5 * Math.max(c.width - l * 2, 0));
        s += d;
      }
      if (o === null) {
        let d = Math.floor((Math.random() - 0.5) * 0.5 * Math.max(c.height - l * 2, 0));
        u += d;
      }
      return await H(e, s, u, a, i, r);
    }
    async function qe(n, e, t, o, a, i) {
      if (["focus", "blur", "click", "pointerdown", "pointerup", "pointermove", "pointerrawupdate", "pointerover", "pointerenter", "mouseenter", "mouseover", "pointerout", "pointerleave", "mouseout", "mouseleave"].includes(e)) {
        return true;
      }
      a = a ?? 0;
      let s = ["none", "left", "middle", "right"][a] ?? "none";
      if (e === "mousedown") {
        if (n === null) {
          return await H("mousePressed", t, o, s, 1, i);
        } else {
          return await V(n, "mousePressed", t, o, s, 1, i);
        }
      } else if (e === "mouseup") {
        s = s === "none" ? "left" : s;
        if (n === null) {
          return await H("mouseReleased", t, o, s, 1, i);
        } else {
          return await V(n, "mouseReleased", t, o, s, 1, i);
        }
      } else if (e === "mousemove") {
        if (n === null) {
          return await H("mouseMoved", t, o, s, 0, i);
        } else {
          return await V(n, "mouseMoved", t, o, s, 0, i);
        }
      } else {
        return false;
      }
    }
    function We(n, e, t, o, a) {
      if (n === null) {
        n = document.body;
      }
      a = a ?? 0;
      if (["pointerup", "mouseup"].includes(e) && a !== 0) {
        a = 0;
      }
      let i = null;
      if (e === "focus") {
        let r = {
          bubbles: false,
          cancelable: false,
          view: window
        };
        i = new FocusEvent(e, r);
      } else if (e === "blur") {
        let r = {
          bubbles: false,
          cancelable: false,
          view: window
        };
        i = new FocusEvent(e, r);
      } else if (e === "click") {
        let r = {
          bubbles: true,
          cancelable: true,
          view: window,
          buttons: 0,
          clientX: Math.floor(t),
          clientY: Math.floor(o),
          pointerId: 1,
          pointerType: "mouse"
        };
        i = new PointerEvent(e, r);
      } else if (e.startsWith("mouse")) {
        let r = {
          bubbles: true,
          cancelable: true,
          view: window,
          buttons: a,
          clientX: Math.floor(t),
          clientY: Math.floor(o)
        };
        i = new MouseEvent(e, r);
      } else if (e.startsWith("pointer")) {
        if (e === "pointerrawupdate") {
          t += 87.857;
          o += 10.571;
        }
        let r = {
          bubbles: true,
          cancelable: true,
          view: window,
          buttons: a,
          clientX: t + 0.2857360839844,
          clientY: o + 0.42857360839844,
          pointerId: 1,
          pointerType: "mouse"
        };
        i = new PointerEvent(e, r);
      } else {
        return false;
      }
      try {
        n.dispatchEvent(i);
        return true;
      } catch {
        return false;
      }
    }
    function je(n) {
      let e = typeof n == "string" ? document.querySelector(n) : n;
      return e || null;
    }
    async function Ge(n) {
      if ((typeof n !== "undefined" ? n : He()) === "javascript" || !Le()) {
        return "javascript";
      } else if ((await Ne()) === true) {
        return "cdp";
      } else {
        return "javascript";
      }
    }
    async function ze(n) {
      return (await Ge(n)) === "cdp";
    }
    async function Ve(n, e, t, o, a, i, r) {
      r = r ?? (await ze());
      return !!r && !!(await qe(n, e, t, o, a, i)) || We(n, e, t, o, a) === true;
    }
    async function fe(n, e, t) {
      e = e ?? null;
      t = t ?? null;
      let o = e;
      let a = t;
      let i = null;
      if (n === null) {
        if (e === null || t === null) {
          return false;
        }
      } else {
        i = je(n);
        if (i === null) {
          return false;
        }
        let s = i.getBoundingClientRect();
        o = e ?? s.width / 2;
        a = t ?? s.height / 2;
        let u = 4;
        if (e === null) {
          let l = Math.floor((Math.random() - 0.5) * 0.5 * Math.max(s.width - u * 2, 0));
          o += l;
        }
        if (t === null) {
          let l = Math.floor((Math.random() - 0.5) * 0.5 * Math.max(s.height - u * 2, 0));
          a += l;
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
      let c = [];
      for (let {
        name: s,
        buttons: u,
        delayMs: l
      } of r) {
        let d = await Ve(i, s, o, a, u);
        c.push(d);
        if (l) {
          await w(l);
        }
      }
      return c.every(s => s);
    }
    var J;
    var X = false;
    function he() {
      return !!document.querySelector("input[name=\"lemin_challenge_id\"]");
    }
    function be() {
      X = true;
      let n = () => {
        if (!document.querySelector(".lemin-captcha-input-box").classList.contains("pending")) {
          Je();
        }
      };
      J = new MutationObserver(n);
      J.observe(document.querySelector(".lemin-captcha-input-box"), {
        attributes: true,
        attributeFilter: ["class"]
      });
      n();
    }
    function ve() {
      J.disconnect();
      X = false;
    }
    function we() {
      return X;
    }
    async function Je() {
      await w(400);
      await fe("span[class=\"checkmark\"]");
    }
    function F(n, e) {
      let t = document.createElement("canvas");
      t.width = n;
      t.height = e;
      return t;
    }
    function _e(n) {
      return n.toDataURL("image/jpeg").replace(/data:image\/[a-z]+;base64,/g, "");
    }
    function Xe(n) {
      try {
        n.getContext("2d").getImageData(0, 0, 1, 1);
      } catch {
        return true;
      }
      return false;
    }
    async function K(n, e, t = 10000) {
      if (!e && !n.complete && !(await new Promise(r => {
        let c = setTimeout(() => {
          r(false);
        }, t);
        n.addEventListener("load", () => {
          clearTimeout(c);
          r(true);
        });
      }))) {
        return;
      }
      let o = F(n.naturalWidth || e?.clientWidth, n.naturalHeight || e?.clientHeight);
      o.getContext("2d").drawImage(n, 0, 0);
      return !Xe(o) && o;
    }
    async function ye(n) {
      let t = getComputedStyle(n).backgroundImage;
      if (!t || t === "none") {
        if ("src" in n && n.src) {
          t = `url("${n.src}")`;
        } else {
          return;
        }
      }
      if ("computedStyleMap" in n && !/url\(["']https?:\/\//.test(t)) {
        let s = n.computedStyleMap().get("background-image");
        if (s instanceof CSSImageValue) {
          let u = await K(s, n);
          if (u) {
            return u;
          }
        }
      }
      let o = /"(.+)"/.exec(t);
      if (!o) {
        return;
      }
      t = o[1];
      let a = document.createElement("a");
      a.href = t;
      if (new URL(a.href).origin === document.location.origin) {
        let s = new Image();
        s.crossOrigin = "anonymous";
        s.src = t;
        let u = await K(s);
        if (u) {
          return u;
        }
      }
      let i = await v("fetch::asData", [t, {}]);
      let r = new Image();
      r.crossOrigin = "anonymous";
      r.src = i.data;
      let c = await K(r);
      if (c) {
        return c;
      }
    }
    function xe(n, e = "", t = "") {
      let o = n.getContext("2d").getImageData(0, 0, n.width, n.height);
      let a = F(n.width, n.height);
      let i = a.getContext("2d");
      i.putImageData(o, 0, 0);
      let r = 75;
      let c = 75;
      let s = n.width;
      let u = n.height;
      let l = s / u;
      let d = s;
      let m = u;
      if (d > r) {
        d = r;
        m = d / l;
      }
      if (m > c) {
        m = c;
        d = m * l;
      }
      function g(_, R, y, C) {
        let x = 10;
        let S = C;
        let I;
        let E;
        _.font = `${S}px Arial`;
        E = _.measureText(R).width;
        if (E <= y) {
          return `${S}px Arial`;
        }
        while (S - x > 0.1) {
          I = (S + x) / 2;
          _.font = `${I}px Arial`;
          E = _.measureText(R).width;
          if (E > y) {
            S = I;
          } else {
            x = I;
          }
        }
        while (E < y && x < C) {
          x += 0.1;
          _.font = `${x.toFixed(1)}px Arial`;
          E = _.measureText(R).width;
        }
        if (E > y) {
          x -= 0.1;
        }
        return `${x.toFixed(1)}px Arial`;
      }
      i.font = g(i, t, s, 200);
      i.textBaseline = "top";
      let f = i.measureText(t);
      let h = f.width;
      let P = f.actualBoundingBoxAscent + f.actualBoundingBoxDescent;
      i.fillStyle = "white";
      i.fillRect(0, 0, h, P);
      i.fillStyle = "black";
      i.fillText(t, 0, 0);
      let k = a.toDataURL();
      let p = new Image();
      p.onload = function () {
        let _ = [`background: url(${k}) no-repeat;`, `padding: ${m}px ${d}px;`, "background-size: contain;", "font-size: 1px;"].join(" ");
      };
      p.src = k;
    }
    function Ke(n, e, t, o) {
      let a = (o * e + t) * 4;
      return [n[a], n[a + 1], n[a + 2]];
    }
    function Ye(n, e) {
      return n.every(t => t <= e);
    }
    function Qe(n, e) {
      return n.every(t => t >= e);
    }
    function Ce(n, e = 0, t = 230, o = 0.99) {
      let a = n.getContext("2d");
      let i = a.canvas.width;
      let r = a.canvas.height;
      if (i === 0 || r === 0) {
        return true;
      }
      let c = a.getImageData(0, 0, i, r).data;
      let s = 0;
      for (let l = 0; l < r; l++) {
        for (let d = 0; d < i; d++) {
          let m = Ke(c, i, d, l);
          if (Ye(m, e) || Qe(m, t)) {
            s++;
          }
        }
      }
      return s / (i * r) > o;
    }
    function Me(n, e = 500, t = 500) {
      let o = n.getContext("2d");
      let a = o.canvas.width;
      let i = o.canvas.height;
      let r = o.getImageData(0, 0, a, i);
      let c = r.width;
      let s = r.height;
      let u = c / s;
      let l = c;
      let d = s;
      if (l > e) {
        l = e;
        d = Math.floor(l / u);
      }
      if (d > t) {
        d = t;
        l = Math.floor(d * u);
      }
      if (l === c && d === s) {
        return n;
      }
      let m = F(c, s);
      m.getContext("2d").putImageData(r, 0, 0);
      let f = F(l, d);
      f.getContext("2d").drawImage(m, 0, 0, c, s, 0, 0, l, d);
      return f;
    }
    async function Re(n, e) {
      let t = {
        v: B.runtime.getManifest().version,
        key: Ze(n)
      };
      t.url = await v("tab::getURL", []);
      return t;
    }
    function Ze(n) {
      if (!n.keys || !n.keys.length) {
        return n.key;
      } else {
        return n.keys[Math.floor(Math.random() * n.keys.length)];
      }
    }
    function Y(n) {
      return new Promise((e, t) => {
        let o = new FileReader();
        o.onload = () => {
          e(o.result);
        };
        o.onerror = () => {
          t(new Error("filereader"));
        };
        o.readAsDataURL(n);
      });
    }
    var Ee = class {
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
        let t = Object.entries(this.#a);
        for (let [o, a] of t) {
          e.set(a.mime, o);
        }
        return e;
      })();
      static #v = ["webp", "avif", "jpeg", "jpg", "png", "gif", "apng", "bmp", "svg"];
      static #w = ["webm", "mp4", "ogv", "mpeg", "3gp", "3g2", "ts", "avi"];
      static #c = new Map();
      static #_(e) {
        try {
          return new URL(e, typeof window !== "undefined" ? window.location.href : "http://localhost").origin;
        } catch {
          return "";
        }
      }
      static #y = 512;
      static #x = 64;
      static #t = new Map();
      static #n = new Map();
      static #C(e) {
        let t = this.#t.get(e);
        if (t) {
          this.#t.delete(e);
          this.#t.set(e, t);
          return t;
        } else {
          return null;
        }
      }
      static #M(e) {
        let t = this.#n.get(e);
        if (t) {
          this.#n.delete(e);
          this.#n.set(e, t);
          return t;
        } else {
          return null;
        }
      }
      static #o(e, t) {
        if (this.#t.has(e)) {
          this.#t.delete(e);
        }
        this.#t.set(e, t);
        if (this.#t.size > this.#y) {
          let o = this.#t.keys().next().value;
          if (o) {
            this.#t.delete(o);
          }
        }
        return t;
      }
      static #i(e, t) {
        if (this.#n.has(e)) {
          this.#n.delete(e);
        }
        this.#n.set(e, t);
        if (this.#n.size > this.#x) {
          let o = this.#n.keys().next().value;
          if (o) {
            this.#n.delete(o);
          }
        }
        return t;
      }
      static #u(e) {
        let t = e.match(/\.([a-z0-9]+)(?:[?#]|$)/i);
        if (t) {
          return t[1].toLowerCase();
        } else {
          return "";
        }
      }
      static #r(e) {
        if (!e) {
          return "";
        }
        let t = this.#b.get(e);
        if (t) {
          return t;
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
      static #p({
        mime: e = null,
        dataUrl: t = null
      } = {}) {
        if (e && (e.startsWith("image/") || e.startsWith("video/") || e.startsWith("audio/"))) {
          return true;
        }
        if (t) {
          let o = t.match(/^data:([^;]+);/);
          if (o) {
            let a = o[1];
            return a.startsWith("image/") || a.startsWith("video/") || a.startsWith("audio/");
          }
        }
        return false;
      }
      static #R(e, t) {
        if (!t) {
          return false;
        }
        let o = this.#r(t);
        if (!e) {
          return !!o;
        }
        if (o) {
          return o === e;
        }
        let a = this.#a[e];
        if (a) {
          return t.startsWith(a.type + "/");
        } else {
          return true;
        }
      }
      static #m(e, t) {
        if (!e) {
          return;
        }
        if (e.aborted) {
          try {
            t.abort(e.reason || "upstream");
          } catch {}
          return;
        }
        let o = () => {
          try {
            t.abort(e.reason || "upstream");
          } catch {}
          e.removeEventListener("abort", o);
        };
        e.addEventListener("abort", o);
      }
      static #f(e) {
        return typeof e == "object" && e !== null && "name" in e && typeof e.name == "string";
      }
      static #E(e) {
        return typeof e == "object" && e !== null && "message" in e && typeof e.message == "string";
      }
      static #k(e) {
        return e === 403 || e === 405;
      }
      static async #g(e, t, o, a, i, r) {
        try {
          let c = await this.#l(e, {
            ...t,
            method: "GET",
            headers: {
              range: "bytes=0-0"
            },
            signal: a ?? undefined
          }, Math.max(400, Math.floor(o * 0.9)));
          if (typeof Response !== "undefined" && c.type === "opaque") {
            this.#c.set(i, {
              ...r,
              corsOpaque: true
            });
          }
          return c;
        } catch {
          throw new Error("range-failed");
        }
      }
      static async #l(e, t = {}, o = 5000) {
        let a = null;
        let i = t.signal ?? undefined;
        if (typeof AbortSignal !== "undefined" && AbortSignal.timeout) {
          let r = AbortSignal.timeout(o);
          if (i) {
            a = new AbortController();
            this.#m(i, a);
            this.#m(r, a);
            i = a.signal;
          } else {
            i = r;
          }
          return await fetch(e, {
            ...t,
            signal: i
          });
        } else {
          a = new AbortController();
          this.#m(t.signal ?? null, a);
          let r = a;
          let c = setTimeout(() => {
            try {
              r.abort("timeout");
            } catch {}
          }, o);
          try {
            let s = await fetch(e, {
              ...t,
              signal: a.signal
            });
            clearTimeout(c);
            return s;
          } catch (s) {
            clearTimeout(c);
            throw s;
          }
        }
      }
      static async #h(e, t, o) {
        let a = this.#_(e);
        let i = this.#c.get(a) || {
          blockHead: false,
          corsOpaque: false
        };
        let r = {
          redirect: "follow",
          cache: "no-store"
        };
        if (i.blockHead) {
          return await this.#g(e, r, t, o, a, i);
        }
        try {
          let c = await this.#l(e, {
            ...r,
            method: "HEAD",
            signal: o ?? undefined
          }, t);
          if (typeof Response !== "undefined" && c.type === "opaque") {
            this.#c.set(a, {
              ...i,
              corsOpaque: true
            });
          }
          if (this.#k(c.status)) {
            this.#c.set(a, {
              ...i,
              blockHead: true
            });
            return await this.#g(e, r, t, o, a, {
              ...i,
              blockHead: true
            });
          } else {
            return c;
          }
        } catch {
          return await this.#g(e, r, t, o, a, i);
        }
      }
      static #T(e, t) {
        let o = new URL(e, typeof window !== "undefined" ? window.location.href : "http://localhost");
        let a = o.pathname.split("/");
        let i = a[a.length - 1];
        let r = i.match(/^([^.]+)(\.[^/.]+)?$/);
        if (r) {
          let c = r[1];
          let s = r[2] ? r[2].slice(1).toLowerCase() : "";
          if (s && this.#a[s]) {
            a[a.length - 1] = c + "." + t;
          } else {
            a[a.length - 1] = i + (i.endsWith(".") ? "" : ".") + t;
          }
        } else {
          a[a.length - 1] = (i || "index") + "." + t;
        }
        o.pathname = a.join("/");
        return o.toString();
      }
      static #P(e, t, o) {
        if (o && o.length) {
          return o.slice();
        }
        let a = this.#v;
        if (t === "image") {
          return a.slice();
        }
        let i = this.#w;
        if (t === "video") {
          return i.slice();
        } else if (e.includes("/tip/") || e.includes("hcaptcha")) {
          return ["webm", "mp4"];
        } else {
          return [...a, ...i];
        }
      }
      static async #S(e, t, {
        timeoutMs: o,
        concurrency: a,
        returnAll: i
      }) {
        let r = [];
        let c = Array.from({
          length: t.length
        }, () => false);
        let s = 0;
        let u = 0;
        let l = Number.POSITIVE_INFINITY;
        let d = -1;
        let m = false;
        let g = null;
        let f = p => {
          for (c[p] = true; c[d + 1];) {
            d += 1;
          }
        };
        let h = () => {
          if (!i && !m) {
            if (Number.isFinite(l)) {
              if (!(d < l)) {
                m = true;
                if (g) {
                  g(true);
                }
              }
            }
          }
        };
        let P = async p => {
          u += 1;
          let _ = t[p];
          let R = this.#T(e, _);
          try {
            let y = await this.#h(R, o, null);
            if (typeof Response !== "undefined" && y.type === "opaque") {
              return;
            }
            if (this.#d(y.status)) {
              let C = y.headers.get("content-type") || "";
              if (this.#R(_, C)) {
                r.push({
                  index: p,
                  url: R,
                  ext: _,
                  mime: C
                });
                if (!i && p < l) {
                  l = p;
                  h();
                }
              }
            }
          } catch {} finally {
            u -= 1;
            f(p);
            h();
          }
        };
        let k = async () => {
          while (s < t.length && u < a) {
            P(s);
            s += 1;
          }
          if (i) {
            if (u === 0 && s >= t.length) {
              return true;
            } else {
              await new Promise(p => {
                setTimeout(() => p(undefined), 0);
              });
              return await k();
            }
          } else if (Number.isFinite(l) && (h(), m) || u === 0 && s >= t.length) {
            return true;
          } else {
            await new Promise(p => {
              setTimeout(() => p(undefined), 0);
            });
            return await k();
          }
        };
        if (i) {
          await k();
        } else {
          await Promise.race([new Promise(p => {
            g = p;
          }), k()]);
        }
        r.sort((p, _) => p.index - _.index);
        return r;
      }
      static #s(e, {
        ext: t = "",
        mime: o = "",
        from: a = "unknown"
      } = {}) {
        let i = t || this.#r(o) || "";
        let r = i ? this.#a[i] : undefined;
        return {
          ok: !!i || !!o,
          url: e,
          ext: i,
          mime: o || (r ? r.mime : ""),
          type: r ? r.type : o && o.split("/")[0] || "",
          kind: r ? r.kind : "",
          from: a,
          all: undefined
        };
      }
      static async detectMedia(e, {
        timeoutMs: t = 1500,
        concurrency: o = 4,
        prefer: a = null,
        candidates: i = null,
        returnAll: r = false
      } = {}) {
        if (typeof e != "string" || (e = e.trim()).length === 0) {
          throw new Error(`url must be a non-empty string, got: ${e}`);
        }
        if (typeof t != "number" || !Number.isFinite(t) || Math.floor(t) !== t || t < 1) {
          throw new Error(`timeoutMs must be a positive integer, got: ${t}`);
        }
        if (typeof o != "number" || !Number.isFinite(o) || Math.floor(o) !== o || o < 1) {
          throw new Error(`concurrency must be a positive integer, got: ${o}`);
        }
        if (!["image", "video", null].includes(a)) {
          throw new Error(`prefer must be 'image', 'video', or null, got: ${a}`);
        }
        let c = Array.isArray(i) ? i.filter(g => !!g) : null;
        if (c && !c.length) {
          throw new Error(`candidates must be a non-empty array of strings or null, got: ${i}`);
        }
        let s = this.#C(e);
        if (s && !r) {
          return s;
        }
        let u = this.#u(e);
        if (u && this.#a[u]) {
          let g = this.#s(e, {
            ext: u,
            from: "url"
          });
          if (!r) {
            this.#o(e, g);
          }
          return g;
        }
        try {
          let g = await this.#h(e, t, null);
          if (this.#d(g.status)) {
            let f = g.headers.get("content-type") || "";
            if (f) {
              let h = this.#s(e, {
                mime: f,
                from: "head"
              });
              if (!r) {
                this.#o(e, h);
              }
              return h;
            }
          }
        } catch {}
        let l = this.#P(e, a, c || undefined);
        let d = await this.#S(e, l, {
          timeoutMs: t,
          concurrency: o,
          returnAll: r
        });
        if (d.length) {
          let g = d[0];
          let f = this.#s(g.url, {
            ext: g.ext,
            mime: g.mime,
            from: "probe"
          });
          if (r) {
            f.all = d.map(h => ({
              ext: h.ext,
              url: h.url,
              mime: h.mime
            }));
            this.#o(e, f);
            for (let h of d) {
              this.#o(h.url, this.#s(h.url, {
                ext: h.ext,
                mime: h.mime,
                from: "probe"
              }));
            }
          } else {
            this.#o(e, f);
            this.#o(g.url, f);
          }
          return f;
        }
        let m = this.#s(e, {
          from: "unknown"
        });
        if (!r) {
          this.#o(e, m);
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
      static async #I(e, {
        timeoutMs: t,
        maxBytes: o
      }) {
        try {
          let a = await this.#l(e, {
            method: "GET",
            cache: "no-store",
            redirect: "follow",
            credentials: "omit"
          }, t);
          if (typeof Response !== "undefined" && a.type === "opaque") {
            return {
              ok: false,
              code: this.#e.OPAQUE
            };
          }
          if (!this.#d(a.status)) {
            return {
              ok: false,
              code: this.#e.NETWORK,
              status: a.status
            };
          }
          let i = a.headers.get("content-length");
          let r = i ? Number(i) : Number.NaN;
          if (i && Number.isFinite(r) && r > o) {
            return {
              ok: false,
              code: this.#e.TOO_LARGE,
              size: r
            };
          }
          let c = await a.blob();
          if (c.size > o) {
            return {
              ok: false,
              code: this.#e.TOO_LARGE,
              size: c.size
            };
          }
          let s = await Y(c);
          let u = c.type || "";
          return {
            ok: true,
            dataUrl: s,
            mime: u,
            from: "content_fetch"
          };
        } catch (a) {
          let i = this.#E(a) ? a.message : null;
          if (this.#f(a) && a.name === "TimeoutError" || a === "timeout" || i && i.includes("timeout")) {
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
        timeoutMs: t,
        targetMime: o = "image/png",
        quality: a = 0.92
      }) {
        let i = new Image();
        i.crossOrigin = "anonymous";
        let r = setTimeout(() => {
          try {
            i.src = "";
          } catch {}
        }, t);
        try {
          await new Promise((g, f) => {
            i.onload = () => {
              g(undefined);
            };
            i.onerror = () => {
              f(new Error("img-error"));
            };
            i.src = e;
          });
          clearTimeout(r);
          let c = Math.max(1, i.naturalWidth || i.width || 1);
          let s = Math.max(1, i.naturalHeight || i.height || 1);
          let u = null;
          let l = null;
          if (typeof OffscreenCanvas !== "undefined") {
            u = new OffscreenCanvas(c, s);
          } else {
            l = document.createElement("canvas");
            l.width = c;
            l.height = s;
          }
          let d = null;
          if (u) {
            d = u.getContext("2d");
          } else if (l) {
            d = l.getContext("2d", {
              alpha: true
            });
          }
          if (!d) {
            return {
              ok: false,
              code: this.#e.UNSUPPORTED
            };
          }
          d.drawImage(i, 0, 0, c, s);
          let m;
          try {
            if (u) {
              let g = await u.convertToBlob({
                type: o,
                quality: a
              });
              m = await Y(g);
            } else if (l) {
              m = l.toDataURL(o, a);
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
            mime: o,
            from: "canvas_image"
          };
        } catch (c) {
          clearTimeout(r);
          if (this.#f(c) && c.name === "TimeoutError" || c === "timeout") {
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
        timeoutMs: t = 5000,
        maxBytes: o = 26214400,
        allowCanvasImageFallback: a = false,
        prefer: i = "video",
        candidates: r = ["webm", "mp4"]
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
        let c = this.#M(e);
        if (c) {
          return c;
        }
        if (e.startsWith("blob:")) {
          try {
            let d = await (await this.#l(e, {
              method: "GET",
              cache: "no-store"
            }, t)).blob();
            if (d.size > o) {
              return this.#i(e, {
                ok: false,
                code: this.#e.TOO_LARGE,
                tried: ["blob"]
              });
            }
            let m = await Y(d);
            return this.#i(e, {
              ok: true,
              dataUrl: m,
              mime: d.type || "",
              from: "blob",
              tried: ["blob"]
            });
          } catch {
            return this.#i(e, {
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
            timeoutMs: Math.max(500, Math.floor(t * 0.6)),
            prefer: i,
            candidates: r
          });
          if (u.ok && u.url && u.url !== e) {
            e = u.url;
            s.push("detect-media");
          }
        } catch {}
        {
          let l = await this.#I(e, {
            timeoutMs: t,
            maxBytes: o
          });
          s.push("content_fetch" + (l.ok ? "" : `:${l.code}`));
          if (l.ok) {
            let d = l.mime || u?.mime || "";
            if (this.#p({
              mime: d,
              dataUrl: l.dataUrl
            })) {
              let m = this.#r(d) || u?.ext || this.#u(e) || "";
              return this.#i(e, {
                ok: true,
                dataUrl: l.dataUrl,
                mime: d,
                ext: m,
                from: l.from,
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
          }, t]);
          s.push("background_fetch");
          if (m?.ok) {
            let g = m.mime || u?.mime || "";
            if (this.#p({
              mime: g,
              dataUrl: m.data
            })) {
              let f = this.#r(g) || u?.ext || this.#u(e) || "";
              return this.#i(e, {
                ok: true,
                dataUrl: m.data,
                mime: g,
                ext: f,
                from: "background_fetch",
                tried: s
              });
            }
          }
        }
        if (a && (u?.type === "image" || i === "image")) {
          let l = await this.#B(e, {
            timeoutMs: t
          });
          s.push("canvas_image" + (l.ok ? "" : `:${l.code}`));
          if (l.ok) {
            return this.#i(e, {
              ok: true,
              dataUrl: l.dataUrl,
              mime: l.mime || "image/png",
              ext: this.#r(l.mime || "image/png") || "png",
              from: l.from,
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
    var Q;
    var N = false;
    function Pe() {
      return !!document.querySelector(".lemin-captcha-popup");
    }
    function Se() {
      N = true;
      Q = new MutationObserver(n => {
        if (n[0].addedNodes.length > 0) {
          Te();
        }
      });
      Q.observe(document.querySelector(".lemin-captcha-popup"), {
        childList: true
      });
      if (document.querySelector(".lemin-captcha-popup")) {
        Te();
      }
    }
    function Ie() {
      Q.disconnect();
      N = false;
    }
    function Be() {
      return N;
    }
    var ke = false;
    async function Te() {
      if (ke) {
        return;
      }
      ke = true;
      let n;
      while (N) {
        let e = D();
        let t = Date.now().valueOf();
        let o = document.querySelector("#lemin-captcha-caption")?.textContent;
        if (!o) {
          n = undefined;
          await w(1000);
          continue;
        }
        let a = 512;
        let i = document.querySelector(".lemin-captcha-popup").querySelectorAll("img[name*=\"image\"]")?.[0];
        let r = await et(a, i);
        if (!r) {
          n = undefined;
          await w(1000);
          continue;
        }
        let c = new Image();
        c.src = `data:image/png;base64,${r}`;
        await new Promise(M => c.onload = M);
        let s = document.createElement("canvas");
        let u = Math.min(c.width, c.height);
        s.width = u;
        s.height = u;
        s.getContext("2d").drawImage(c, 0, 0, u, u, 0, 0, u, u);
        let d = s.toDataURL("image/png");
        let m = `${o}:${r}`;
        if (m === n) {
          await w(1000);
          continue;
        }
        n = m;
        let g = await v("api::recognition", [{
          type: "lemincaptcha",
          task: o,
          image_data: [d],
          ...(await Re(e))
        }]);
        if (!g || "error" in g) {
          document.querySelector(".lemincaptcha_refresh")?.click();
          await w(3000);
          continue;
        }
        let f = new Date().valueOf();
        if (e.lemincaptcha_solve_delay) {
          let M = e.lemincaptcha_solve_delay_time - f + t;
          if (M > 0) {
            await w(M);
          }
        }
        let h = g.data;
        if (!h) {
          document.querySelector(".lemincaptcha_refresh")?.click();
          await w(3000);
          continue;
        }
        let P = document.querySelector(".captcha-body");
        let p = document.querySelectorAll("img[name*=\"image\"]")?.[1]?.parentElement;
        let _ = i.parentElement;
        let R = document.querySelector(".piece-area");
        if (!P || !p || !_ || !R) {
          document.querySelector(".lemincaptcha_refresh")?.click();
          await w(3000);
          continue;
        }
        let y = P.getBoundingClientRect();
        let C = p.getBoundingClientRect();
        let x = _.getBoundingClientRect();
        let S = R.getBoundingClientRect();
        let I = C.left - y.left + C.width / 2;
        let E = C.top - y.top + C.height / 2;
        let De = parseFloat(h.x) / 100 * x.width;
        let Oe = parseFloat(h.y) / 100 * x.height;
        let $ = I + window.scrollX + y.left;
        let U = E + window.scrollY + y.top;
        let q = De + window.scrollX + y.left;
        let W = Oe + window.scrollY + y.top;
        A(p, "pointerdown", $, U, 1);
        A(p, "mousedown", $, U, 1);
        await w(200);
        let Z = 16;
        for (let M = 1; M <= Z; M++) {
          let L = M / Z;
          let j = $ + (q - $) * L;
          let ee = U + (W - U) * L;
          A(p, "pointermove", j, ee, 1);
          A(p, "mousemove", j, ee, 1);
          await w(10);
        }
        await w(200);
        A(p, "mouseup", q, W, 0);
        A(p, "pointerup", q, W, 0);
        await w(5000);
        document.querySelector(".verify-button")?.click();
      }
    }
    function A(n, e, t, o, a = 0) {
      let i = {
        bubbles: true,
        cancelable: true,
        clientX: t,
        clientY: o,
        buttons: a
      };
      let r = e.startsWith("pointer") ? new PointerEvent(e, {
        ...i,
        pointerId: 1,
        pointerType: "mouse"
      }) : new MouseEvent(e, i);
      n.dispatchEvent(r);
    }
    async function et(n, e) {
      let t = await ye(e);
      if (t && (xe(t, "[@nope/lemincaptcha]", `${t.width}x${t.height}`), !Ce(t))) {
        if (n !== null) {
          t = Me(t, n, n);
        }
        return _e(t);
      }
    }
    async function tt() {
      de();
      await re();
      await v("tab::registerDetectedCaptcha", ["lemincaptcha"]);
      let e = new URLSearchParams(location.hash.substring(1)).get("host");
      G({
        name: "lemincaptcha/auto-open",
        condition: t => t.enabled && t.lemincaptcha_auto_open && !t.disabled_hosts.includes(e),
        ready: he,
        start: be,
        quit: ve,
        running: we
      });
      G({
        name: "lemincaptcha/auto-solve",
        condition: t => t.enabled && t.lemincaptcha_auto_solve && !t.disabled_hosts.includes(e),
        ready: Pe,
        start: Se,
        quit: Ie,
        running: Be
      });
    }
    z(tt);
  })();