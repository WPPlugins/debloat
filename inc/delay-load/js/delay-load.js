/**
 * Delay load functionality of debloat plugin.
 * @preserve
 * @copyright asadkn 2021
 */
"use strict";

(() => {
    const t = window.debloatConfig || {};
    const s = true;
    let r = [];
    const c = {
        HTMLDocument: document.addEventListener.bind(document),
        Window: window.addEventListener.bind(window)
    };
    const n = {};
    let a;
    let o = false;
    let d = false;
    let i = false;
    let l = false;
    let e = false;
    let u = [];
    let f = [];
    function m() {
        h();
        w();
        document.addEventListener("debloat-load-css", () => w(true));
        document.addEventListener("debloat-load-js", () => h(true));
    }
    function h(e) {
        u = [ ...document.querySelectorAll("script[data-debloat-delay]") ];
        if (u.length) {
            E();
            y("js", e);
        }
    }
    function w(e) {
        f = [ ...document.querySelectorAll("link[data-debloat-delay]") ];
        if (f.length) {
            y("css", e);
        }
    }
    function y(n, e) {
        n = n || "js";
        const o = e ? "onload" : t[n + "DelayType"] || "onload";
        const a = n === "js" ? p : g;
        if (n === "js") {
            e || o === "onload" ? v() : O(v);
        }
        switch (o) {
          case "onload":
            O(() => a(e));
            break;

          case "interact":
            let t = false;
            const s = [ "mousemove", "mousedown", "keydown", "touchstart", "wheel" ];
            s.forEach(e => {
                document.addEventListener(e, () => {
                    if (t) {
                        return;
                    }
                    t = true;
                    n === "js" ? D(() => setTimeout(a, 2)) : a();
                }, {
                    passive: true,
                    once: true
                });
            });
            break;

          case "custom-delay":
            O(() => {
                const e = parseInt(element.dataset.customDelay) * 1e3;
                setTimeout(a, e);
            });
            break;
        }
    }
    function g() {
        f.forEach(e => b(e));
    }
    function p(e) {
        v();
        if (!e) {
            i = true;
            a = document.readyState;
            let t = "loading";
            Object.defineProperty(document, "readyState", {
                configurable: true,
                get() {
                    return t;
                },
                set(e) {
                    return t = e;
                }
            });
        }
        let t;
        const n = new Promise(e => t = e);
        const o = () => {
            if (!u.length) {
                t();
                return;
            }
            const e = b(u.shift());
            e.then(o);
        };
        o();
        n.then(j).catch(e => {
            console.error(e);
            j();
        });
        setTimeout(() => !r.length || j(), 45e3);
    }
    function v(o) {
        if (e) {
            return;
        }
        e = true;
        u.forEach(e => {
            const t = e.src || e.dataset.src;
            if (!t) {
                return;
            }
            const n = document.createElement("link");
            Object.assign(n, {
                rel: o || "preload",
                as: "script",
                href: t,
                ...e.crossOrigin && {
                    crossOrigin: e.crossOrigin
                }
            });
            document.head.append(n);
        });
    }
    function b(t) {
        let e;
        const n = t.dataset.src;
        const o = t => {
            return new Promise(e => {
                t.addEventListener("load", e);
                t.addEventListener("error", e);
            });
        };
        if (n) {
            const s = document.createElement("script");
            e = o(s);
            t.getAttributeNames().forEach(e => {
                e === "src" || (s[e] = t[e]);
            });
            s.async = false;
            s.src = n;
            t.parentNode.replaceChild(s, t);
        } else if (t.type && t.type === "text/debloat-script") {
            t.type = t.dataset.type || "text/javascript";
            t.text += " ";
        }
        const a = t.dataset.href;
        if (a) {
            e = o(t);
            t.href = a;
        }
        [ "debloatDelay", "src" ].forEach(e => {
            t.dataset[e] = "";
            delete t.dataset[e];
        });
        return e || Promise.resolve();
    }
    function E() {
        if (o) {
            return;
        }
        o = true;
        const e = (t, e) => {
            e.addEventListener(t, e => n[t] = e);
        };
        e("DOMContentLoaded", document);
        e("load", window);
        e("readystatechange", document);
        e("pageshow", window);
        const t = function(e, t, ...n) {
            const o = [ "readystatechange", "DOMContentLoaded", "load", "pageshow" ];
            if (i && !d && o.includes(e)) {
                s && console.log("Adding: ", e, t, n);
                const a = {
                    event: e,
                    cb: t,
                    context: this,
                    args: n
                };
                r.push(a);
                return;
            }
            if (c[this.constructor.name]) {
                c[this.constructor.name].call(this, e, t, ...n);
            }
        };
        document.addEventListener = t.bind(document);
        window.addEventListener = t.bind(window);
        Object.defineProperty(window, "onload", {
            set(e) {
                window.addEventListener("load", e);
            }
        });
    }
    function L(e) {
        try {
            e.cb.call(e.context, n[e.event], ...e.args);
        } catch (e) {
            console.error(e);
        }
    }
    function j() {
        if (l) {
            return;
        }
        s && console.log("Firing Load Events", r);
        l = true;
        const e = r.filter(e => e.event === "readystatechange");
        document.readyState = "interactive";
        e.forEach(e => L(e));
        for (const t of r) {
            t.event === "DOMContentLoaded" && L(t);
        }
        for (const t of r) {
            t.event === "load" && L(t);
        }
        r = [];
        l = false;
        d = true;
        i = false;
        O(() => {
            document.readyState = "complete";
            setTimeout(() => {
                e.forEach(e => L(e));
            }, 2);
        });
    }
    function O(e) {
        const t = a || document.readyState;
        t === "complete" ? e() : c.Window("load", () => e());
    }
    function D(e) {
        document.readyState !== "loading" ? e() : c.Window("DOMContentLoaded", () => e());
    }
    m();
})();