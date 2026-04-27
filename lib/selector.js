(function (t, e) {
    if (typeof exports == "object" && typeof module == "object") {
      module.exports = e();
    } else if (typeof define == "function" && define.amd) {
      define([], e);
    } else if (typeof exports == "object") {
      exports.CssSelectorGenerator = e();
    } else {
      t.CssSelectorGenerator = e();
    }
  })(self, () => (() => {
    "use strict";
  
    var t;
    var e;
    var n = {
      d: (t, e) => {
        for (var o in e) {
          if (n.o(e, o) && !n.o(t, o)) {
            Object.defineProperty(t, o, {
              enumerable: true,
              get: e[o]
            });
          }
        }
      },
      o: (t, e) => Object.prototype.hasOwnProperty.call(t, e),
      r: t => {
        if (typeof Symbol != "undefined" && Symbol.toStringTag) {
          Object.defineProperty(t, Symbol.toStringTag, {
            value: "Module"
          });
        }
        Object.defineProperty(t, "__esModule", {
          value: true
        });
      }
    };
    var o = {};
    function r(t) {
      return t && t instanceof Element;
    }
    function i(t = "unknown problem", ...e) {
      console.warn(`${t}`, ...e);
    }
    n.r(o);
    n.d(o, {
      default: () => z,
      getCssSelector: () => U
    });
    (function (t) {
      t.NONE = "none";
      t.DESCENDANT = "descendant";
      t.CHILD = "child";
    })(t ||= {});
    (function (t) {
      t.id = "id";
      t.class = "class";
      t.tag = "tag";
      t.attribute = "attribute";
      t.nthchild = "nthchild";
      t.nthoftype = "nthoftype";
    })(e ||= {});
    const c = {
      selectors: [e.id, e.class, e.tag, e.attribute],
      includeTag: false,
      whitelist: [],
      blacklist: [],
      combineWithinSelector: true,
      combineBetweenSelectors: true,
      root: null,
      maxCombinations: Number.POSITIVE_INFINITY,
      maxCandidates: Number.POSITIVE_INFINITY
    };
    function u(t) {
      return t instanceof RegExp;
    }
    function s(t) {
      return ["string", "function"].includes(typeof t) || u(t);
    }
    function l(t) {
      if (Array.isArray(t)) {
        return t.filter(s);
      } else {
        return [];
      }
    }
    function a(t) {
      const e = [Node.DOCUMENT_NODE, Node.DOCUMENT_FRAGMENT_NODE, Node.ELEMENT_NODE];
      return function (t) {
        return t instanceof Node;
      }(t) && e.includes(t.nodeType);
    }
    function f(t, e) {
      if (a(t)) {
        if (!t.contains(e)) {
          i("element root mismatch", "Provided root does not contain the element. This will most likely result in producing a fallback selector using element's real root node. If you plan to use the selector using provided root (e.g. `root.querySelector`), it will nto work as intended.");
        }
        return t;
      }
      const n = e.getRootNode({
        composed: false
      });
      if (a(n)) {
        if (n !== document) {
          i("shadow root inferred", "You did not provide a root and the element is a child of Shadow DOM. This will produce a selector using ShadowRoot as a root. If you plan to use the selector using document as a root (e.g. `document.querySelector`), it will not work as intended.");
        }
        return n;
      } else {
        return e.ownerDocument.querySelector(":root");
      }
    }
    function d(t) {
      if (typeof t == "number") {
        return t;
      } else {
        return Number.POSITIVE_INFINITY;
      }
    }
    function m(t = []) {
      const [e = [], ...n] = t;
      if (n.length === 0) {
        return e;
      } else {
        return n.reduce((t, e) => t.filter(t => e.includes(t)), e);
      }
    }
    function p(t) {
      return [].concat(...t);
    }
    function h(t) {
      const e = t.map(t => {
        if (u(t)) {
          return e => t.test(e);
        }
        if (typeof t == "function") {
          return e => {
            const n = t(e);
            if (typeof n != "boolean") {
              i("pattern matcher function invalid", "Provided pattern matching function does not return boolean. It's result will be ignored.", t);
              return false;
            } else {
              return n;
            }
          };
        }
        if (typeof t == "string") {
          const e = new RegExp("^" + t.replace(/[|\\{}()[\]^$+?.]/g, "\\$&").replace(/\*/g, ".+") + "$");
          return t => e.test(t);
        }
        i("pattern matcher invalid", "Pattern matching only accepts strings, regular expressions and/or functions. This item is invalid and will be ignored.", t);
        return () => false;
      });
      return t => e.some(e => e(t));
    }
    function g(t, e, n) {
      const o = Array.from(f(n, t[0]).querySelectorAll(e));
      return o.length === t.length && t.every(t => o.includes(t));
    }
    function y(t, e) {
      e = e ?? function (t) {
        return t.ownerDocument.querySelector(":root");
      }(t);
      const n = [];
      let o = t;
      while (r(o) && o !== e) {
        n.push(o);
        o = o.parentElement;
      }
      return n;
    }
    function b(t, e) {
      return m(t.map(t => y(t, e)));
    }
    const N = {
      [t.NONE]: {
        type: t.NONE,
        value: ""
      },
      [t.DESCENDANT]: {
        type: t.DESCENDANT,
        value: " > "
      },
      [t.CHILD]: {
        type: t.CHILD,
        value: " "
      }
    };
    const S = new RegExp(["^$", "\\s"].join("|"));
    const E = new RegExp(["^$"].join("|"));
    const w = [e.nthoftype, e.tag, e.id, e.class, e.attribute, e.nthchild];
    const v = h(["class", "id", "ng-*"]);
    function C({
      nodeName: t
    }) {
      return `[${t}]`;
    }
    function O({
      nodeName: t,
      nodeValue: e
    }) {
      return `[${t}='${L(e)}']`;
    }
    function T(t) {
      const e = Array.from(t.attributes).filter(e => function ({
        nodeName: t
      }, e) {
        const n = e.tagName.toLowerCase();
        return (!["input", "option"].includes(n) || t !== "value") && !v(t);
      }(e, t));
      return [...e.map(C), ...e.map(O)];
    }
    function I(t) {
      return (t.getAttribute("class") || "").trim().split(/\s+/).filter(t => !E.test(t)).map(t => `.${L(t)}`);
    }
    function x(t) {
      const e = t.getAttribute("id") || "";
      const n = `#${L(e)}`;
      const o = t.getRootNode({
        composed: false
      });
      if (!S.test(e) && g([t], n, o)) {
        return [n];
      } else {
        return [];
      }
    }
    function j(t) {
      const e = t.parentNode;
      if (e) {
        const n = Array.from(e.childNodes).filter(r).indexOf(t);
        if (n > -1) {
          return [`:nth-child(${n + 1})`];
        }
      }
      return [];
    }
    function A(t) {
      return [L(t.tagName.toLowerCase())];
    }
    function D(t) {
      const e = [...new Set(p(t.map(A)))];
      if (e.length === 0 || e.length > 1) {
        return [];
      } else {
        return [e[0]];
      }
    }
    function $(t) {
      const e = D([t])[0];
      const n = t.parentElement;
      if (n) {
        const o = Array.from(n.children).filter(t => t.tagName.toLowerCase() === e);
        const r = o.indexOf(t);
        if (r > -1) {
          return [`${e}:nth-of-type(${r + 1})`];
        }
      }
      return [];
    }
    function R(t = [], {
      maxResults: e = Number.POSITIVE_INFINITY
    } = {}) {
      const n = [];
      let o = 0;
      let r = k(1);
      while (r.length <= t.length && o < e) {
        o += 1;
        n.push(r.map(e => t[e]));
        r = P(r, t.length - 1);
      }
      return n;
    }
    function P(t = [], e = 0) {
      const n = t.length;
      if (n === 0) {
        return [];
      }
      const o = [...t];
      o[n - 1] += 1;
      for (let t = n - 1; t >= 0; t--) {
        if (o[t] > e) {
          if (t === 0) {
            return k(n + 1);
          }
          o[t - 1]++;
          o[t] = o[t - 1] + 1;
        }
      }
      if (o[n - 1] > e) {
        return k(n + 1);
      } else {
        return o;
      }
    }
    function k(t = 1) {
      return Array.from(Array(t).keys());
    }
    const _ = ":".charCodeAt(0).toString(16).toUpperCase();
    const M = /[ !"#$%&'()\[\]{|}<>*+,./;=?@^`~\\]/;
    function L(t = "") {
      var e;
      return ((e = CSS?.escape) === null || e === undefined ? undefined : e.call(CSS, t)) ?? function (t = "") {
        return t.split("").map(t => t === ":" ? `\\${_} ` : M.test(t) ? `\\${t}` : escape(t).replace(/%/g, "\\")).join("");
      }(t);
    }
    const q = {
      tag: D,
      id: function (t) {
        if (t.length === 0 || t.length > 1) {
          return [];
        } else {
          return x(t[0]);
        }
      },
      class: function (t) {
        return m(t.map(I));
      },
      attribute: function (t) {
        return m(t.map(T));
      },
      nthchild: function (t) {
        return m(t.map(j));
      },
      nthoftype: function (t) {
        return m(t.map($));
      }
    };
    const F = {
      tag: A,
      id: x,
      class: I,
      attribute: T,
      nthchild: j,
      nthoftype: $
    };
    function V(t) {
      if (t.includes(e.tag) || t.includes(e.nthoftype)) {
        return [...t];
      } else {
        return [...t, e.tag];
      }
    }
    function Y(t = {}) {
      const n = [...w];
      if (t[e.tag] && t[e.nthoftype]) {
        n.splice(n.indexOf(e.tag), 1);
      }
      return n.map(e => {
        if ((o = t)[n = e]) {
          return o[n].join("");
        } else {
          return "";
        }
        var n;
        var o;
      }).join("");
    }
    function B(t, e, n = "", o) {
      const r = function (t, e) {
        if (e === "") {
          return t;
        } else {
          return function (t, e) {
            return [...t.map(t => e + " " + t), ...t.map(t => e + " > " + t)];
          }(t, e);
        }
      }(function (t, e, n) {
        const o = function (t, e) {
          const {
            blacklist: n,
            whitelist: o,
            combineWithinSelector: r,
            maxCombinations: i
          } = e;
          const c = h(n);
          const u = h(o);
          return function (t) {
            const {
              selectors: e,
              includeTag: n
            } = t;
            const o = [].concat(e);
            if (n && !o.includes("tag")) {
              o.push("tag");
            }
            return o;
          }(e).reduce((e, n) => {
            const o = function (t, e) {
              return (q[e] ?? (() => []))(t);
            }(t, n);
            const s = function (t = [], e, n) {
              return t.filter(t => n(t) || !e(t));
            }(o, c, u);
            const l = function (t = [], e) {
              return t.sort((t, n) => {
                const o = e(t);
                const r = e(n);
                if (o && !r) {
                  return -1;
                } else if (!o && r) {
                  return 1;
                } else {
                  return 0;
                }
              });
            }(s, u);
            e[n] = r ? R(l, {
              maxResults: i
            }) : l.map(t => [t]);
            return e;
          }, {});
        }(t, n);
        const r = function (t, e) {
          return function (t) {
            const {
              selectors: e,
              combineBetweenSelectors: n,
              includeTag: o,
              maxCandidates: r
            } = t;
            const i = n ? R(e, {
              maxResults: r
            }) : e.map(t => [t]);
            if (o) {
              return i.map(V);
            } else {
              return i;
            }
          }(e).map(e => function (t, e) {
            const n = {};
            t.forEach(t => {
              const o = e[t];
              if (o.length > 0) {
                n[t] = o;
              }
            });
            return function (t = {}) {
              let e = [];
              Object.entries(t).forEach(([t, n]) => {
                e = n.flatMap(n => e.length === 0 ? [{
                  [t]: n
                }] : e.map(e => Object.assign(Object.assign({}, e), {
                  [t]: n
                })));
              });
              return e;
            }(n).map(Y);
          }(e, t)).filter(t => t.length > 0);
        }(o, n);
        const i = p(r);
        return [...new Set(i)];
      }(t, o.root, o), n);
      for (const e of r) {
        if (g(t, e, o.root)) {
          return e;
        }
      }
      return null;
    }
    function G(t) {
      return {
        value: t,
        include: false
      };
    }
    function W({
      selectors: t,
      operator: n
    }) {
      let o = [...w];
      if (t[e.tag] && t[e.nthoftype]) {
        o = o.filter(t => t !== e.tag);
      }
      let r = "";
      o.forEach(e => {
        (t[e] || []).forEach(({
          value: t,
          include: e
        }) => {
          if (e) {
            r += t;
          }
        });
      });
      return n.value + r;
    }
    function H(n) {
      return [":root", ...y(n).reverse().map(n => {
        const o = function (e, n, o = t.NONE) {
          const r = {};
          n.forEach(t => {
            Reflect.set(r, t, function (t, e) {
              return F[e](t);
            }(e, t).map(G));
          });
          return {
            element: e,
            operator: N[o],
            selectors: r
          };
        }(n, [e.nthchild], t.DESCENDANT);
        o.selectors.nthchild.forEach(t => {
          t.include = true;
        });
        return o;
      }).map(W)].join("");
    }
    function U(t, n = {}) {
      const o = function (t) {
        const e = (Array.isArray(t) ? t : [t]).filter(r);
        return [...new Set(e)];
      }(t);
      const i = function (t, n = {}) {
        const o = Object.assign(Object.assign({}, c), n);
        return {
          selectors: (r = o.selectors, Array.isArray(r) ? r.filter(t => {
            n = e;
            o = t;
            return Object.values(n).includes(o);
            var n;
            var o;
          }) : []),
          whitelist: l(o.whitelist),
          blacklist: l(o.blacklist),
          root: f(o.root, t),
          combineWithinSelector: !!o.combineWithinSelector,
          combineBetweenSelectors: !!o.combineBetweenSelectors,
          includeTag: !!o.includeTag,
          maxCombinations: d(o.maxCombinations),
          maxCandidates: d(o.maxCandidates)
        };
        var r;
      }(o[0], n);
      let u = "";
      let s = i.root;
      function a() {
        return function (t, e, n = "", o) {
          if (t.length === 0) {
            return null;
          }
          const r = [t.length > 1 ? t : [], ...b(t, e).map(t => [t])];
          for (const t of r) {
            const e = B(t, 0, n, o);
            if (e) {
              return {
                foundElements: t,
                selector: e
              };
            }
          }
          return null;
        }(o, s, u, i);
      }
      let m = a();
      while (m) {
        const {
          foundElements: t,
          selector: e
        } = m;
        if (g(o, e, i.root)) {
          return e;
        }
        s = t[0];
        u = e;
        m = a();
      }
      if (o.length > 1) {
        return o.map(t => U(t, i)).join(", ");
      } else {
        return function (t) {
          return t.map(H).join(", ");
        }(o);
      }
    }
    const z = U;
    return o;
  })());