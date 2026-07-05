(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 98183, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    });
    var n = {
        assign: function() {
            return o
        },
        searchParamsToUrlQuery: function() {
            return i
        },
        urlQueryToSearchParams: function() {
            return l
        }
    };
    for (var s in n) Object.defineProperty(r, s, {
        enumerable: !0,
        get: n[s]
    });

    function i(e) {
        let t = {};
        for (let [r, n] of e.entries()) {
            let e = t[r];
            void 0 === e ? t[r] = n : Array.isArray(e) ? e.push(n) : t[r] = [e, n]
        }
        return t
    }

    function a(e) {
        return "string" == typeof e ? e : ("number" != typeof e || isNaN(e)) && "boolean" != typeof e ? "" : String(e)
    }

    function l(e) {
        let t = new URLSearchParams;
        for (let [r, n] of Object.entries(e))
            if (Array.isArray(n))
                for (let e of n) t.append(r, a(e));
            else t.set(r, a(n));
        return t
    }

    function o(e, ...t) {
        for (let r of t) {
            for (let t of r.keys()) e.delete(t);
            for (let [t, n] of r.entries()) e.append(t, n)
        }
        return e
    }
}, 95057, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    });
    var n = {
        formatUrl: function() {
            return l
        },
        formatWithValidation: function() {
            return c
        },
        urlObjectKeys: function() {
            return o
        }
    };
    for (var s in n) Object.defineProperty(r, s, {
        enumerable: !0,
        get: n[s]
    });
    let i = e.r(90809)._(e.r(98183)),
        a = /https?|ftp|gopher|file/;

    function l(e) {
        let {
            auth: t,
            hostname: r
        } = e, n = e.protocol || "", s = e.pathname || "", l = e.hash || "", o = e.query || "", c = !1;
        t = t ? encodeURIComponent(t).replace(/%3A/i, ":") + "@" : "", e.host ? c = t + e.host : r && (c = t + (~r.indexOf(":") ? `[${r}]` : r), e.port && (c += ":" + e.port)), o && "object" == typeof o && (o = String(i.urlQueryToSearchParams(o)));
        let d = e.search || o && `?${o}` || "";
        return n && !n.endsWith(":") && (n += ":"), e.slashes || (!n || a.test(n)) && !1 !== c ? (c = "//" + (c || ""), s && "/" !== s[0] && (s = "/" + s)) : c || (c = ""), l && "#" !== l[0] && (l = "#" + l), d && "?" !== d[0] && (d = "?" + d), s = s.replace(/[?#]/g, encodeURIComponent), d = d.replace("#", "%23"), `${n}${c}${s}${d}${l}`
    }
    let o = ["auth", "hash", "host", "hostname", "href", "path", "pathname", "port", "protocol", "query", "search", "slashes"];

    function c(e) {
        return l(e)
    }
}, 18967, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    });
    var n = {
        DecodeError: function() {
            return g
        },
        MiddlewareNotFoundError: function() {
            return w
        },
        MissingStaticPage: function() {
            return b
        },
        NormalizeError: function() {
            return y
        },
        PageNotFoundError: function() {
            return v
        },
        SP: function() {
            return p
        },
        ST: function() {
            return x
        },
        WEB_VITALS: function() {
            return i
        },
        execOnce: function() {
            return a
        },
        getDisplayName: function() {
            return u
        },
        getLocationOrigin: function() {
            return c
        },
        getURL: function() {
            return d
        },
        isAbsoluteUrl: function() {
            return o
        },
        isResSent: function() {
            return m
        },
        loadGetInitialProps: function() {
            return h
        },
        normalizeRepeatedSlashes: function() {
            return f
        },
        stringifyError: function() {
            return j
        }
    };
    for (var s in n) Object.defineProperty(r, s, {
        enumerable: !0,
        get: n[s]
    });
    let i = ["CLS", "FCP", "FID", "INP", "LCP", "TTFB"];

    function a(e) {
        let t, r = !1;
        return (...n) => (r || (r = !0, t = e(...n)), t)
    }
    let l = /^[a-zA-Z][a-zA-Z\d+\-.]*?:/,
        o = e => l.test(e);

    function c() {
        let {
            protocol: e,
            hostname: t,
            port: r
        } = window.location;
        return `${e}//${t}${r?":"+r:""}`
    }

    function d() {
        let {
            href: e
        } = window.location, t = c();
        return e.substring(t.length)
    }

    function u(e) {
        return "string" == typeof e ? e : e.displayName || e.name || "Unknown"
    }

    function m(e) {
        return e.finished || e.headersSent
    }

    function f(e) {
        let t = e.split("?");
        return t[0].replace(/\\/g, "/").replace(/\/\/+/g, "/") + (t[1] ? `?${t.slice(1).join("?")}` : "")
    }
    async function h(e, t) {
        let r = t.res || t.ctx && t.ctx.res;
        if (!e.getInitialProps) return t.ctx && t.Component ? {
            pageProps: await h(t.Component, t.ctx)
        } : {};
        let n = await e.getInitialProps(t);
        if (r && m(r)) return n;
        if (!n) throw Object.defineProperty(Error(`"${u(e)}.getInitialProps()" should resolve to an object. But found "${n}" instead.`), "__NEXT_ERROR_CODE", {
            value: "E394",
            enumerable: !1,
            configurable: !0
        });
        return n
    }
    let p = "undefined" != typeof performance,
        x = p && ["mark", "measure", "getEntriesByName"].every(e => "function" == typeof performance[e]);
    class g extends Error {}
    class y extends Error {}
    class v extends Error {
        constructor(e) {
            super(), this.code = "ENOENT", this.name = "PageNotFoundError", this.message = `Cannot find module for page: ${e}`
        }
    }
    class b extends Error {
        constructor(e, t) {
            super(), this.message = `Failed to load static file for page: ${e} ${t}`
        }
    }
    class w extends Error {
        constructor() {
            super(), this.code = "ENOENT", this.message = "Cannot find the middleware module"
        }
    }

    function j(e) {
        return JSON.stringify({
            message: e.message,
            stack: e.stack
        })
    }
}, 73668, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "isLocalURL", {
        enumerable: !0,
        get: function() {
            return i
        }
    });
    let n = e.r(18967),
        s = e.r(52817);

    function i(e) {
        if (!(0, n.isAbsoluteUrl)(e)) return !0;
        try {
            let t = (0, n.getLocationOrigin)(),
                r = new URL(e, t);
            return r.origin === t && (0, s.hasBasePath)(r.pathname)
        } catch (e) {
            return !1
        }
    }
}, 84508, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "errorOnce", {
        enumerable: !0,
        get: function() {
            return n
        }
    });
    let n = e => {}
}, 22016, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    });
    var n = {
        default: function() {
            return g
        },
        useLinkStatus: function() {
            return v
        }
    };
    for (var s in n) Object.defineProperty(r, s, {
        enumerable: !0,
        get: n[s]
    });
    let i = e.r(90809),
        a = e.r(43476),
        l = i._(e.r(71645)),
        o = e.r(95057),
        c = e.r(8372),
        d = e.r(18581),
        u = e.r(18967),
        m = e.r(5550);
    e.r(33525);
    let f = e.r(91949),
        h = e.r(73668),
        p = e.r(65793);

    function x(e) {
        return "string" == typeof e ? e : (0, o.formatUrl)(e)
    }

    function g(t) {
        var r;
        let n, s, i, [o, g] = (0, l.useOptimistic)(f.IDLE_LINK_STATUS),
            v = (0, l.useRef)(null),
            {
                href: b,
                as: w,
                children: j,
                prefetch: N = null,
                passHref: S,
                replace: _,
                shallow: k,
                scroll: C,
                onClick: R,
                onMouseEnter: z,
                onTouchStart: E,
                legacyBehavior: F = !1,
                onNavigate: T,
                ref: A,
                unstable_dynamicOnHover: P,
                ...O
            } = t;
        n = j, F && ("string" == typeof n || "number" == typeof n) && (n = (0, a.jsx)("a", {
            children: n
        }));
        let M = l.default.useContext(c.AppRouterContext),
            I = !1 !== N,
            L = !1 !== N ? null === (r = N) || "auto" === r ? p.FetchStrategy.PPR : p.FetchStrategy.Full : p.FetchStrategy.PPR,
            {
                href: U,
                as: $
            } = l.default.useMemo(() => {
                let e = x(b);
                return {
                    href: e,
                    as: w ? x(w) : e
                }
            }, [b, w]);
        if (F) {
            if (n ? .$$typeof === Symbol.for("react.lazy")) throw Object.defineProperty(Error("`<Link legacyBehavior>` received a direct child that is either a Server Component, or JSX that was loaded with React.lazy(). This is not supported. Either remove legacyBehavior, or make the direct child a Client Component that renders the Link's `<a>` tag."), "__NEXT_ERROR_CODE", {
                value: "E863",
                enumerable: !1,
                configurable: !0
            });
            s = l.default.Children.only(n)
        }
        let D = F ? s && "object" == typeof s && s.ref : A,
            B = l.default.useCallback(e => (null !== M && (v.current = (0, f.mountLinkInstance)(e, U, M, L, I, g)), () => {
                v.current && ((0, f.unmountLinkForCurrentNavigation)(v.current), v.current = null), (0, f.unmountPrefetchableInstance)(e)
            }), [I, U, M, L, g]),
            V = {
                ref: (0, d.useMergedRef)(B, D),
                onClick(t) {
                    F || "function" != typeof R || R(t), F && s.props && "function" == typeof s.props.onClick && s.props.onClick(t), !M || t.defaultPrevented || function(t, r, n, s, i, a, o) {
                        if ("undefined" != typeof window) {
                            let c, {
                                nodeName: d
                            } = t.currentTarget;
                            if ("A" === d.toUpperCase() && ((c = t.currentTarget.getAttribute("target")) && "_self" !== c || t.metaKey || t.ctrlKey || t.shiftKey || t.altKey || t.nativeEvent && 2 === t.nativeEvent.which) || t.currentTarget.hasAttribute("download")) return;
                            if (!(0, h.isLocalURL)(r)) {
                                i && (t.preventDefault(), location.replace(r));
                                return
                            }
                            if (t.preventDefault(), o) {
                                let e = !1;
                                if (o({
                                        preventDefault: () => {
                                            e = !0
                                        }
                                    }), e) return
                            }
                            let {
                                dispatchNavigateAction: u
                            } = e.r(99781);
                            l.default.startTransition(() => {
                                u(n || r, i ? "replace" : "push", a ? ? !0, s.current)
                            })
                        }
                    }(t, U, $, v, _, C, T)
                },
                onMouseEnter(e) {
                    F || "function" != typeof z || z(e), F && s.props && "function" == typeof s.props.onMouseEnter && s.props.onMouseEnter(e), M && I && (0, f.onNavigationIntent)(e.currentTarget, !0 === P)
                },
                onTouchStart: function(e) {
                    F || "function" != typeof E || E(e), F && s.props && "function" == typeof s.props.onTouchStart && s.props.onTouchStart(e), M && I && (0, f.onNavigationIntent)(e.currentTarget, !0 === P)
                }
            };
        return (0, u.isAbsoluteUrl)($) ? V.href = $ : F && !S && ("a" !== s.type || "href" in s.props) || (V.href = (0, m.addBasePath)($)), i = F ? l.default.cloneElement(s, V) : (0, a.jsx)("a", { ...O,
            ...V,
            children: n
        }), (0, a.jsx)(y.Provider, {
            value: o,
            children: i
        })
    }
    e.r(84508);
    let y = (0, l.createContext)(f.IDLE_LINK_STATUS),
        v = () => (0, l.useContext)(y);
    ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
        value: !0
    }), Object.assign(r.default, r), t.exports = r.default)
}, 75254, e => {
    "use strict";
    var t = e.i(71645);
    let r = e => {
            let t = e.replace(/^([A-Z])|[\s-_]+(\w)/g, (e, t, r) => r ? r.toUpperCase() : t.toLowerCase());
            return t.charAt(0).toUpperCase() + t.slice(1)
        },
        n = (...e) => e.filter((e, t, r) => !!e && "" !== e.trim() && r.indexOf(e) === t).join(" ").trim();
    var s = {
        xmlns: "http://www.w3.org/2000/svg",
        width: 24,
        height: 24,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 2,
        strokeLinecap: "round",
        strokeLinejoin: "round"
    };
    let i = (0, t.forwardRef)(({
            color: e = "currentColor",
            size: r = 24,
            strokeWidth: i = 2,
            absoluteStrokeWidth: a,
            className: l = "",
            children: o,
            iconNode: c,
            ...d
        }, u) => (0, t.createElement)("svg", {
            ref: u,
            ...s,
            width: r,
            height: r,
            stroke: e,
            strokeWidth: a ? 24 * Number(i) / Number(r) : i,
            className: n("lucide", l),
            ...!o && !(e => {
                for (let t in e)
                    if (t.startsWith("aria-") || "role" === t || "title" === t) return !0
            })(d) && {
                "aria-hidden": "true"
            },
            ...d
        }, [...c.map(([e, r]) => (0, t.createElement)(e, r)), ...Array.isArray(o) ? o : [o]])),
        a = (e, s) => {
            let a = (0, t.forwardRef)(({
                className: a,
                ...l
            }, o) => (0, t.createElement)(i, {
                ref: o,
                iconNode: s,
                className: n(`lucide-${r(e).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`, `lucide-${e}`, a),
                ...l
            }));
            return a.displayName = r(e), a
        };
    e.s(["default", () => a], 75254)
}, 78462, e => {
    "use strict";
    var t = e.i(43476),
        r = e.i(22016);

    function n() {
        return (0, t.jsxs)("footer", {
            className: "relative border-t border-gray-200 overflow-hidden w-full bg-cover bg-center",
            style: {
                fontFamily: "Matter"
            },
            children: [(0, t.jsx)("div", {
                className: "relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16",
                children: (0, t.jsxs)("div", {
                    className: "grid grid-cols-1 lg:grid-cols-3 gap-12 items-start",
                    children: [(0, t.jsxs)("div", {
                        className: "flex flex-col justify-center space-y-4",
                        children: [(0, t.jsxs)("div", {
                            children: [(0, t.jsx)("h3", {
                                className: "text-footer-text text-lg text-gray-400",
                                children: "Contact us at"
                            }), (0, t.jsx)("p", {
                                className: "text-footer-text text-base font-medium",
                                children: (0, t.jsx)("a", {
                                    href: "mailto:partnerships@futuredesks.in",
                                    className: "hover:underline",
                                    children: "partnerships@futuredesks.in"
                                })
                            })]
                        }), (0, t.jsx)("form", {
                            className: "relative w-full max-w-lg",
                            onSubmit: e => e.preventDefault(),
                            children: (0, t.jsxs)("div", {
                                className: "flex items-center bg-white rounded-full shadow-md overflow-hidden border border-gray-100 p-1",
                                children: [(0, t.jsx)("input", {
                                    type: "email",
                                    placeholder: "Enter your email address",
                                    className: "grow min-w-0 pl-4 pr-2 py-3 text-sm text-gray-700 placeholder-gray-400 focus:outline-none md:px-7 md:py-4",
                                    required: !0
                                }), (0, t.jsx)("button", {
                                    type: "submit",
                                    className: "bg-black text-white px-5 py-3 rounded-full hover:bg-gray-900 transition-colors shrink-0 text-sm md:px-8",
                                    children: "Subscribe"
                                })]
                            })
                        })]
                    }), (0, t.jsx)("div", {
                        className: "lg:col-span-2 flex justify-end",
                        children: (0, t.jsxs)("div", {
                            className: "grid grid-cols-2 gap-12 sm:gap-16 text-right",
                            children: [(0, t.jsxs)("div", {
                                children: [(0, t.jsx)("h4", {
                                    className: "text-footer-muted text-base font-medium mb-4 text-gray-400",
                                    children: "Links"
                                }), (0, t.jsx)("nav", {
                                    className: "space-y-2",
                                    children: [{
                                        name: "Home",
                                        href: "/"
                                    }, {
                                        name: "Prebuilt",
                                        href: "/prebuilt"
                                    }, {
                                        name: "Customized",
                                        href: "/customized"
                                    }, {
                                        name: "About Us",
                                        href: "/about-us"
                                    }, {
                                        name: "Contact",
                                        href: "/contact"
                                    }].map(e => (0, t.jsx)(r.default, {
                                        href: e.href,
                                        className: "block text-footer-text text-sm hover:text-blue-600",
                                        children: e.name
                                    }, e.name))
                                })]
                            }), (0, t.jsxs)("div", {
                                children: [(0, t.jsx)("h4", {
                                    className: "text-footer-muted text-base font-medium mb-4 text-gray-400",
                                    children: "More Resources"
                                }), (0, t.jsx)("nav", {
                                    className: "space-y-2",
                                    children: [{
                                        name: "Blogs",
                                        href: "/blogs"
                                    }, {
                                        name: "Terms & Conditions",
                                        href: "/terms"
                                    }, {
                                        name: "Privacy Policy",
                                        href: "/privacy"
                                    }, {
                                        name: "Refund Policy",
                                        href: "/refund"
                                    }].map(e => (0, t.jsx)(r.default, {
                                        href: e.href,
                                        className: "block text-footer-text text-sm hover:text-blue-600",
                                        children: e.name
                                    }, e.name))
                                })]
                            })]
                        })
                    })]
                })
            }), (0, t.jsx)("div", {
                className: "w-full flex justify-center pb-4",
                children: (0, t.jsx)("span", {
                    className: " w-full text-center font-normal sm:font-normal md:font-normal lg:font-normal select-none whitespace-nowrap bg-clip-text text-transparent text-[50px] sm:text-[80px] md:text-[100px] lg:text-[120px] scale-y-[1.2] sm:scale-y-[1.2] md:scale-y-[1.2] lg:scale-x-[1.5] lg:scale-y-[1.1] -translate-y-2 sm:-translate-y-3 ",
                    style: {
                        fontFamily: "Clash Display",
                        fontWeight: 400,
                        fontStyle: "normal",
                        lineHeight: "1.08",
                        backgroundImage: "linear-gradient(180deg, rgba(232, 232, 232, 0.93) 0%, rgba(255, 255, 255, 0.93) 232.52%)",
                        opacity: 1,
                        transformOrigin: "bottom center"
                    },
                    children: "FUTUREDESKS"
                })
            })]
        })
    }
    e.s(["default", () => n])
}, 37465, e => {
    "use strict";
    var t = e.i(43476),
        r = e.i(71645),
        n = e.i(75254);
    let s = (0, n.default)("menu", [
            ["path", {
                d: "M4 5h16",
                key: "1tepv9"
            }],
            ["path", {
                d: "M4 12h16",
                key: "1lakjw"
            }],
            ["path", {
                d: "M4 19h16",
                key: "1djgab"
            }]
        ]),
        i = (0, n.default)("x", [
            ["path", {
                d: "M18 6 6 18",
                key: "1bl5f8"
            }],
            ["path", {
                d: "m6 6 12 12",
                key: "d8bk6v"
            }]
        ]);
    var a = e.i(22016);

    function l() {
        let [e, n] = (0, r.useState)(!1);
        return (0, t.jsxs)("nav", {
            className: "relative flex justify-center items-center py-6 bg-transparent",
            style: {
                fontFamily: "Matter"
            },
            children: [(0, t.jsxs)("div", {
                className: "hidden md:grid grid-cols-3 items-center rounded-full px-12 py-4 border border-gray-200 min-w-[700px] bg-white",
                children: [(0, t.jsxs)("div", {
                    className: "flex justify-center space-x-12",
                    children: [(0, t.jsx)(a.default, {
                        href: "/prebuilt",
                        className: "hover:text-blue-600 font-medium",
                        children: "Prebuilt"
                    }), (0, t.jsx)(a.default, {
                        href: "/customized",
                        className: "hover:text-blue-600 font-medium",
                        children: "Customized"
                    })]
                }), (0, t.jsx)("div", {
                    className: "flex justify-center",
                    children: (0, t.jsx)(a.default, {
                        href: "/",
                        children: (0, t.jsx)("img", {
                            src: "/logo.png",
                            alt: "Future Desks Logo",
                            className: "h-12 w-auto"
                        })
                    })
                }), (0, t.jsxs)("div", {
                    className: "flex justify-center space-x-12",
                    children: [(0, t.jsx)(a.default, {
                        href: "/about-us",
                        className: "hover:text-blue-600 font-medium",
                        children: "About Us"
                    }), (0, t.jsx)(a.default, {
                        href: "/contact",
                        className: "hover:text-blue-600 font-medium",
                        children: "Contact Us"
                    })]
                })]
            }), (0, t.jsxs)("div", {
                className: "flex md:hidden w-[90%] justify-between items-center px-6 py-3 border border-gray-200 rounded-full bg-white z-50",
                children: [(0, t.jsx)(a.default, {
                    href: "/",
                    children: (0, t.jsx)("img", {
                        src: "/logo.png",
                        alt: "Future Desks Logo",
                        className: "h-8 w-auto"
                    })
                }), (0, t.jsx)("button", {
                    onClick: () => n(e => !e),
                    children: e ? (0, t.jsx)(i, {
                        size: 28
                    }) : (0, t.jsx)(s, {
                        size: 28
                    })
                })]
            }), (0, t.jsxs)("div", {
                className: `
          absolute top-20 left-1/2 -translate-x-1/2 w-[90%]
          bg-white border border-gray-200 rounded-xl shadow-md
          flex flex-col items-center py-6 space-y-6
          md:hidden z-40
          transition-all duration-300 ease-out
          ${e?"opacity-100 translate-y-0 scale-100 pointer-events-auto":"opacity-0 -translate-y-4 scale-95 pointer-events-none"}
        `,
                children: [(0, t.jsx)(a.default, {
                    href: "/prebuilt",
                    onClick: () => n(!1),
                    className: "hover:text-blue-600 font-medium",
                    children: "Prebuilt"
                }), (0, t.jsx)(a.default, {
                    href: "/customized",
                    onClick: () => n(!1),
                    className: "hover:text-blue-600 font-medium",
                    children: "Customized"
                }), (0, t.jsx)(a.default, {
                    href: "/about-us",
                    onClick: () => n(!1),
                    className: "hover:text-blue-600 font-medium",
                    children: "About Us"
                }), (0, t.jsx)(a.default, {
                    href: "/contact",
                    onClick: () => n(!1),
                    className: "hover:text-blue-600 font-medium",
                    children: "Contact Us"
                })]
            })]
        })
    }
    e.s(["default", () => l], 37465)
}, 18566, (e, t, r) => {
    t.exports = e.r(76562)
}, 93667, e => {
    "use strict";
    var t = e.i(43476),
        r = e.i(71645),
        n = e.i(46932),
        s = e.i(80401);
    let i = [{
        name: "Tushar Rawat",
        role: "Founder",
        image: "/home/team1.png"
    }, {
        name: "Aastha Negi",
        role: "Co-founder",
        image: "/home/team2.png"
    }, {
        name: "Aditya Agarwal",
        role: "Chief Operations Head",
        image: "/home/team3.png"
    }, {
        name: "Utkarsh Rajoriya",
        role: "Full Stack Developer",
        image: "/home/team4.png"
    }, {
        name: "Yatendra Sharma",
        role: "Flutter Developer",
        image: "/home/team14.jpeg"
    }, {
        name: "Mansingh",
        role: "Full Stack Developer",
        image: "/home/team15.jpeg"
    }, {
        name: "Deepak Kumar",
        role: "Flutter Developer",
        image: "/home/team16.jpeg"
    }, {
        name: "Manish Das Sharma",
        role: "Chief Technical Officer",
        image: "/home/team5.png"
    }, {
        name: "Harsh Gupta",
        role: "Tech Lead",
        image: "/home/team6.png"
    }, {
        name: "Twinkle Agarwal",
        role: "Sales Head",
        image: "/home/team10.png"
    }, {
        name: "Unnati Kumari",
        role: "Sales Executive",
        image: "/home/team17.jpeg"
    }, {
        name: "Piyush Gayakwad",
        role: "Frontend Developer",
        image: "/home/team11.png"
    }, {
        name: "Ghodasra Raj",
        role: "Figma Designer",
        image: "/home/team12.png"
    }, {
        name: "Harsh Sharma",
        role: "Figma Designer",
        image: "/home/team13.png"
    }];

    function a() {
        let [e, a] = (0, r.useState)(0), [o, c] = (0, r.useState)(null), d = {
            hidden: {
                opacity: 0,
                y: 30
            },
            visible: {
                opacity: 1,
                y: 0,
                transition: {
                    type: "spring",
                    damping: 25
                }
            }
        };
        return (0, t.jsxs)("section", {
            className: "mt-16 mb-12 w-full font-[Matter]",
            children: [(0, t.jsxs)("div", {
                className: "max-w-4xl mx-auto text-center mb-12 px-4",
                children: [(0, t.jsx)(n.motion.div, {
                    initial: {
                        opacity: 0,
                        y: -10
                    },
                    whileInView: {
                        opacity: 1,
                        y: 0
                    },
                    viewport: {
                        once: !0
                    },
                    className: "inline-block px-4 py-1 bg-white shadow-sm border border-gray-100 rounded-full text-gray-500 font-medium text-xs sm:text-sm mb-4",
                    children: "Our Team"
                }), (0, t.jsx)("h2", {
                    className: "text-2xl sm:text-5xl mt-2 text-gray-800 mb-10 px-3 leading-snug",
                    children: "Team Behind Wonders"
                })]
            }), (0, t.jsxs)("div", {
                className: "block sm:hidden w-full",
                children: [(0, t.jsx)(s.Swiper, {
                    onSwiper: c,
                    onSlideChange: e => a(e.activeIndex),
                    slidesPerView: 1.25,
                    centeredSlides: !0,
                    spaceBetween: 20,
                    className: "w-full pb-8 px-0",
                    children: i.map((e, r) => (0, t.jsx)(s.SwiperSlide, {
                        children: (0, t.jsx)("div", {
                            className: "px-1",
                            children: (0, t.jsx)(l, {
                                member: e
                            })
                        })
                    }, r))
                }), (0, t.jsx)("div", {
                    className: "flex items-center justify-center gap-2 mt-6",
                    children: i.map((r, n) => (0, t.jsx)("button", {
                        onClick: () => {
                            o && o.slideTo(n)
                        },
                        className: `h-2 rounded-full transition-all duration-300 ${n===e?"w-6 bg-black":"w-2 bg-gray-300"}`,
                        "aria-label": `Go to slide ${n+1}`
                    }, n))
                })]
            }), (0, t.jsx)(n.motion.div, {
                variants: {
                    hidden: {
                        opacity: 0
                    },
                    visible: {
                        opacity: 1,
                        transition: {
                            staggerChildren: .1
                        }
                    }
                },
                initial: "hidden",
                whileInView: "visible",
                viewport: {
                    once: !0,
                    margin: "-50px"
                },
                className: "hidden sm:grid max-w-7xl mx-auto grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-7 px-6",
                children: i.map((e, r) => (0, t.jsx)(n.motion.div, {
                    variants: d,
                    children: (0, t.jsx)(l, {
                        member: e
                    })
                }, r))
            })]
        })
    }

    function l({
        member: e
    }) {
        return (0, t.jsxs)("div", {
            className: "relative group w-full aspect-square rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 cursor-pointer bg-gray-100",
            children: [(0, t.jsx)("img", {
                src: e.image,
                alt: e.name,
                className: "w-full h-full object-cover transition-transform duration-700 group-hover:scale-110",
                loading: "lazy"
            }), (0, t.jsxs)("div", {
                className: "absolute bottom-3 left-1/2 -translate-x-1/2 w-[80%] bg-white/80 backdrop-blur-md border border-white/40 p-3 rounded-xl text-center shadow-lg transform transition-all duration-300 group-hover:-translate-y-2",
                children: [(0, t.jsx)("h3", {
                    className: "text-gray-900 font-bold text-base sm:text-lg leading-tight",
                    children: e.name
                }), (0, t.jsx)("p", {
                    className: "text-gray-600 text-xs sm:text-sm font-medium tracking-wide",
                    children: e.role
                })]
            })]
        })
    }
    e.s(["default", () => a])
}, 40880, e => {
    "use strict";
    var t = e.i(43476),
        r = e.i(71645),
        n = e.i(46932),
        s = e.i(88653),
        i = e.i(57688);
    let a = [{
        id: "1",
        title: "Instagram Reel 1",
        link: "https://www.instagram.com/reel/DJGfjLtT4s9/",
        imageUrl: "/thumbnails/tb-1.jpg"
    }, {
        id: "2",
        title: "Instagram Reel 2",
        link: "https://www.instagram.com/reel/DJOJ0rOzzDR/",
        imageUrl: "/thumbnails/tb-2.jpg"
    }, {
        id: "3",
        title: "Instagram Reel 3",
        link: "https://www.instagram.com/reel/DK8573ATOpJ/",
        imageUrl: "/thumbnails/tb-3.jpg"
    }, {
        id: "4",
        title: "Instagram Reel 4",
        link: "https://www.instagram.com/reel/DOc2JuMk2wK/",
        imageUrl: "/thumbnails/tb-4.jpg"
    }, {
        id: "5",
        title: "Instagram Reel 5",
        link: "https://www.instagram.com/reel/DOyMm5Lk9XQ/",
        imageUrl: "/thumbnails/tb-5.jpg"
    }, {
        id: "6",
        title: "Instagram Reel 6",
        link: "https://www.instagram.com/reel/DQgQiz0ExKD/",
        imageUrl: "/thumbnails/tb-6.jpg"
    }];

    function l() {
        let [e, l] = (0, r.useState)(0), [o, c] = (0, r.useState)(!1);
        (0, r.useEffect)(() => {
            let e = () => c(window.innerWidth >= 1024);
            return e(), window.addEventListener("resize", e), () => window.removeEventListener("resize", e)
        }, []);
        let d = a.length,
            u = (0, r.useCallback)(() => {
                l(e => (e - 1 + d) % d)
            }, [d]),
            m = (0, r.useCallback)(() => {
                l(e => (e + 1) % d)
            }, [d]);
        (0, r.useEffect)(() => {
            if (o || d <= 1) return;
            let e = setInterval(m, 3e3);
            return () => clearInterval(e)
        }, [o, m, d]);
        let f = {
            center: {
                x: 0,
                scale: 1,
                opacity: 1,
                zIndex: 50
            },
            sideNear: e => ({
                x: e * (o ? 360 : 200),
                scale: o ? .85 : .9,
                opacity: .8,
                zIndex: 40
            }),
            hidden: e => ({
                x: 400 * e,
                scale: .6,
                opacity: 0,
                zIndex: 0
            })
        };
        return (0, t.jsxs)("section", {
            className: "py-10 text-center w-full overflow-hidden bg-white",
            children: [(0, t.jsx)("div", {
                className: "inline-block px-4 py-1 border rounded-full text-sm mb-4 text-gray-500",
                children: "Social Presence"
            }), (0, t.jsx)("h2", {
                className: "text-2xl my-2 sm:text-5xl text-center text-gray-800 px-3 leading-snug",
                children: "Trusted by 130k+ People"
            }), (0, t.jsxs)("div", {
                className: "relative flex flex-col items-center justify-center",
                children: [(0, t.jsx)("div", {
                    className: "relative flex items-center justify-center h-[500px] w-full max-w-[1400px]",
                    children: (0, t.jsx)(s.AnimatePresence, {
                        initial: !1,
                        mode: "popLayout",
                        children: a.map((r, s) => {
                            let a, l, c, h = (c = ((s - e) % d + d) % d) > d / 2 ? c - d : c,
                                p = Math.abs(h),
                                x = "hidden";
                            return 0 === h ? x = "center" : 1 === p && (x = "sideNear"), "center" === x ? (a = o ? 340 : 230, l = o ? 460 : 380) : "sideNear" === x ? (a = o ? 260 : 200, l = o ? 380 : 330) : (a = 260, l = 380), (0, t.jsx)(n.motion.div, {
                                custom: h,
                                variants: f,
                                initial: "hidden",
                                animate: x,
                                exit: "hidden",
                                transition: {
                                    type: "spring",
                                    stiffness: 80,
                                    damping: 18
                                },
                                drag: !o && "x",
                                dragConstraints: {
                                    left: 0,
                                    right: 0
                                },
                                dragElastic: .15,
                                onDragEnd: (e, t) => {
                                    t.offset.x > 50 && u(), t.offset.x < -50 && m()
                                },
                                className: "absolute rounded-[28px] overflow-hidden shadow-2xl bg-black",
                                style: {
                                    width: a,
                                    height: l
                                },
                                children: (0, t.jsxs)("a", {
                                    href: r.link,
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    className: "relative block w-full h-full",
                                    children: [(0, t.jsx)(i.default, {
                                        src: r.imageUrl,
                                        alt: r.title,
                                        fill: !0,
                                        sizes: "(max-width: 768px) 100vw, 340px",
                                        className: "object-cover pointer-events-none",
                                        priority: "center" === x
                                    }), (0, t.jsx)("div", {
                                        className: "absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-50"
                                    })]
                                })
                            }, r.id)
                        })
                    })
                }), (0, t.jsxs)("div", {
                    className: "flex items-center justify-center gap-6 mt-3 lg:mt-8 z-50",
                    children: [(0, t.jsx)("button", {
                        onClick: u,
                        className: "hidden lg:flex items-center justify-center w-12 h-12 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-800 transition shadow-sm",
                        "aria-label": "Previous",
                        children: "←"
                    }), (0, t.jsx)("div", {
                        className: "flex justify-center gap-3",
                        children: a.map((r, n) => (0, t.jsx)("button", {
                            onClick: () => {
                                l(n)
                            },
                            className: `h-3 rounded-full transition-all duration-300 ${n===e?"w-8 bg-gray-800":"w-3 bg-gray-300 hover:bg-gray-400"}`,
                            "aria-label": `Go to slide ${n+1}`
                        }, n))
                    }), (0, t.jsx)("button", {
                        onClick: m,
                        className: "hidden lg:flex items-center justify-center w-12 h-12 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-800 transition shadow-sm",
                        "aria-label": "Next",
                        children: "→"
                    })]
                })]
            })]
        })
    }
    e.s(["default", () => l])
}, 47984, e => {
    "use strict";

    function t(e) {
        return "object" == typeof e && null !== e && !Array.isArray(e)
    }
    var r = {
            0: 8203,
            1: 8204,
            2: 8205,
            3: 8290,
            4: 8291,
            5: 8288,
            6: 65279,
            7: 8289,
            8: 119155,
            9: 119156,
            a: 119157,
            b: 119158,
            c: 119159,
            d: 119160,
            e: 119161,
            f: 119162
        },
        n = {
            0: 8203,
            1: 8204,
            2: 8205,
            3: 65279
        },
        s = [, , , , ].fill(String.fromCodePoint(n[0])).join("");

    function i(e, t, r = "auto") {
        let a;
        return !0 === r || "auto" === r && (!(!Number.isNaN(Number(e)) || /[a-z]/i.test(e) && !/\d+(?:[-:\/]\d+){2}(?:T\d+(?:[-:\/]\d+){1,2}(\.\d+)?Z?)?/.test(e)) && Date.parse(e) || function(e) {
            try {
                new URL(e, e.startsWith("/") ? "https://acme.com" : void 0)
            } catch {
                return !1
            }
            return !0
        }(e)) ? e : `${e}${a=JSON.stringify(t),`${s}${Array.from(a).map(e=>{let t=e.charCodeAt(0);if(t>255)throw Error(`Only ASCII edit info can be encoded. Error attempting to encode ${a} on character ${e} (${t})`);return Array.from(t.toString(4).padStart(4,"0")).map(e=>String.fromCodePoint(n[e])).join("")}).join("")}`}`
    }
    Object.fromEntries(Object.entries(n).map(e => e.reverse())), Object.fromEntries(Object.entries(r).map(e => e.reverse()));
    var a = `${Object.values(r).map(e=>`\\u{${e.toString(16)}}`).join("")}`,
        l = RegExp(`[${a}]{4,}`, "gu");

    function o(e) {
        var t, r;
        return e && JSON.parse({
            cleaned: (t = JSON.stringify(e)).replace(l, ""),
            encoded: (null == (r = t.match(l)) ? void 0 : r[0]) || ""
        }.cleaned)
    }
    e.s(["C", () => i, "isRecord", () => t, "stegaClean", () => o])
}, 45614, e => {
    "use strict";
    var t = e.i(43476),
        r = e.i(71645),
        n = e.i(80401),
        s = e.i(75254);
    let i = (0, s.default)("play", [
            ["path", {
                d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",
                key: "10ikf1"
            }]
        ]),
        a = (0, s.default)("volume-2", [
            ["path", {
                d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
                key: "uqj9uw"
            }],
            ["path", {
                d: "M16 9a5 5 0 0 1 0 6",
                key: "1q6k2b"
            }],
            ["path", {
                d: "M19.364 18.364a9 9 0 0 0 0-12.728",
                key: "ijwkga"
            }]
        ]),
        l = (0, s.default)("volume-x", [
            ["path", {
                d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
                key: "uqj9uw"
            }],
            ["line", {
                x1: "22",
                x2: "16",
                y1: "9",
                y2: "15",
                key: "1ewh16"
            }],
            ["line", {
                x1: "16",
                x2: "22",
                y1: "9",
                y2: "15",
                key: "5ykzw1"
            }]
        ]);
    var o = e.i(18416);

    function c() {
        let [e, s] = (0, r.useState)([]), [i, a] = (0, r.useState)(0), l = (0, r.useRef)(null);
        return (0, r.useEffect)(() => {
            (async () => {
                try {
                    let e = await o.client.fetch(`*[_type == "bestClient"]{
            _id,
            name,
            title,
            "mediaUrl": media.asset->url,
            "mediaType": media.asset->mimeType
          }`);
                    s(e || [])
                } catch (e) {
                    console.error("Failed to fetch clients:", e)
                }
            })()
        }, []), (0, t.jsxs)("section", {
            className: "my-12 w-full flex flex-col items-center text-center px-6 bg-white font-[Matter]",
            children: [(0, t.jsx)("div", {
                className: "px-5 py-2 bg-white shadow-md rounded-full text-gray-600 text-xs sm:text-sm font-medium",
                children: "Client Testimonials"
            }), (0, t.jsx)("h2", {
                className: "text-2xl sm:text-5xl mt-4 text-gray-800 mb-10 px-3 leading-snug",
                children: "Happy Clients Testimonials"
            }), (0, t.jsxs)("div", {
                className: "relative w-full mt-5 max-w-7xl mx-auto overflow-visible",
                children: [(0, t.jsxs)(n.Swiper, {
                    onSwiper: e => l.current = e,
                    onSlideChange: e => a(e.activeIndex),
                    loop: !1,
                    className: "w-[90%] !overflow-visible ",
                    breakpoints: {
                        0: {
                            slidesPerView: 1.2,
                            centeredSlides: !0,
                            spaceBetween: 10
                        },
                        640: {
                            slidesPerView: 2,
                            centeredSlides: !1,
                            spaceBetween: 15
                        },
                        1024: {
                            slidesPerView: 3,
                            centeredSlides: !1,
                            spaceBetween: 20
                        },
                        1280: {
                            slidesPerView: 4,
                            centeredSlides: !1,
                            spaceBetween: 20
                        }
                    },
                    children: [0 === e.length && (0, t.jsx)("div", {
                        className: "py-24",
                        children: "Loading..."
                    }), e.map(e => (0, t.jsx)(n.SwiperSlide, {
                        className: "flex justify-center gap-[-5rem] h-auto",
                        children: (0, t.jsx)(d, {
                            client: e
                        })
                    }, e._id))]
                }), (0, t.jsx)("div", {
                    className: "flex items-center justify-center gap-6 mt-10 z-50",
                    children: (0, t.jsx)("div", {
                        className: "md:hidden flex justify-center gap-3",
                        children: e.map((e, r) => (0, t.jsx)("button", {
                            onClick: () => {
                                l.current && l.current.slideTo(r)
                            },
                            className: `h-3 rounded-full transition-all duration-300 ${r===i?"w-8 bg-gray-800":"w-3 bg-gray-300 hover:bg-gray-400"}`,
                            "aria-label": `Go to slide ${r+1}`
                        }, r))
                    })
                })]
            })]
        })
    }

    function d({
        client: e
    }) {
        let n = (0, r.useRef)(null),
            [s, o] = (0, r.useState)(!0),
            c = e.mediaType ? .startsWith("video/");
        return (0, t.jsxs)("div", {
            className: "relative w-full max-w-[230px] rounded-2xl shadow-md bg-black overflow-hidden hover:shadow-2xl transition-all duration-300 group cursor-pointer",
            style: {
                aspectRatio: "9 / 16"
            },
            onMouseEnter: c ? () => {
                n.current && (n.current.muted = s, n.current.play().catch(() => {}))
            } : void 0,
            onMouseLeave: c ? () => {
                n.current && n.current.pause()
            } : void 0,
            onClick: c ? () => {
                n.current && (n.current.paused ? n.current.play().catch(() => {}) : n.current.pause())
            } : void 0,
            children: [c ? (0, t.jsx)("video", {
                ref: n,
                src: e.mediaUrl,
                muted: s,
                loop: !0,
                playsInline: !0,
                className: "w-full h-full object-cover"
            }) : (0, t.jsx)("img", {
                src: e.mediaUrl,
                alt: e.name,
                className: "w-full h-full object-cover"
            }), (0, t.jsx)("div", {
                className: "absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none"
            }), c && (0, t.jsxs)(t.Fragment, {
                children: [(0, t.jsx)("div", {
                    className: "absolute top-3 left-3 w-8 h-8 flex items-center justify-center bg-black/40 backdrop-blur-sm rounded-full pointer-events-none",
                    children: (0, t.jsx)(i, {
                        size: 14,
                        className: "text-white fill-white"
                    })
                }), (0, t.jsx)("button", {
                    onClick: e => {
                        e.stopPropagation();
                        let t = !s;
                        o(t), n.current && (n.current.muted = t)
                    },
                    className: "absolute top-3 right-3 w-8 h-8 flex items-center justify-center bg-white/20 hover:bg-white/40 backdrop-blur-md rounded-full transition-colors z-20 cursor-pointer",
                    children: s ? (0, t.jsx)(l, {
                        size: 16,
                        className: "text-white"
                    }) : (0, t.jsx)(a, {
                        size: 16,
                        className: "text-white"
                    })
                })]
            }), (0, t.jsxs)("div", {
                className: "absolute bottom-4 left-4 right-4 text-white text-left pointer-events-none",
                children: [(0, t.jsx)("h3", {
                    className: "font-bold text-lg leading-tight tracking-wide",
                    children: e.name
                }), (0, t.jsx)("p", {
                    className: "text-xs text-gray-300 mt-1 font-light tracking-wider uppercase",
                    children: e.title
                })]
            })]
        })
    }
    e.s(["default", () => c], 45614)
}, 55306, e => {
    "use strict";
    var t = e.i(43476),
        r = e.i(71645),
        n = e.i(46932),
        s = e.i(44230),
        i = e.i(47414),
        a = e.i(87022),
        l = e.i(74008),
        o = e.i(86427),
        c = e.i(37806);

    function d(e) {
        let t = (0, i.useConstant)(() => (0, o.motionValue)(e)),
            {
                isStatic: n
            } = (0, r.useContext)(c.MotionConfigContext);
        if (n) {
            let [, n] = (0, r.useState)(e);
            (0, r.useEffect)(() => t.on("change", n), [])
        }
        return t
    }

    function u(e, t) {
        let r = d(t()),
            n = () => r.set(t());
        return n(), (0, l.useIsomorphicLayoutEffect)(() => {
            let t = () => a.frame.preRender(n, !1, !0),
                r = e.map(e => e.on("change", t));
            return () => {
                r.forEach(e => e()), (0, a.cancelFrame)(n)
            }
        }), r
    }

    function m(e, t, r, n) {
        if ("function" == typeof e) {
            let t;
            return o.collectMotionValues.current = [], e(), t = u(o.collectMotionValues.current, e), o.collectMotionValues.current = void 0, t
        }
        let i = "function" == typeof t ? t : function(...e) {
            let t = !Array.isArray(e[0]),
                r = t ? 0 : -1,
                n = e[0 + r],
                i = e[1 + r],
                a = e[2 + r],
                l = e[3 + r],
                o = (0, s.interpolate)(i, a, l);
            return t ? o(n) : o
        }(t, r, n);
        return Array.isArray(e) ? f(e, i) : f([e], ([e]) => i(e))
    }

    function f(e, t) {
        let r = (0, i.useConstant)(() => []);
        return u(e, () => {
            r.length = 0;
            let n = e.length;
            for (let t = 0; t < n; t++) r[t] = e[t].get();
            return t(r)
        })
    }
    var h = e.i(88653),
        p = e.i(83352),
        x = e.i(83411);

    function g(e) {
        return "number" == typeof e ? e : parseFloat(e)
    }

    function y(e, t = {}) {
        let {
            isStatic: n
        } = (0, r.useContext)(c.MotionConfigContext), s = () => (0, x.isMotionValue)(e) ? e.get() : e;
        if (n) return m(s);
        let i = d(s());
        return (0, r.useInsertionEffect)(() => (function(e, t, r) {
            let n, s = e.get(),
                i = null,
                l = s,
                o = "string" == typeof s ? s.replace(/[\d.-]/g, "") : void 0,
                c = () => {
                    i && (i.stop(), i = null)
                },
                d = () => {
                    c(), i = new p.JSAnimation({
                        keyframes: [g(e.get()), g(l)],
                        velocity: e.getVelocity(),
                        type: "spring",
                        restDelta: .001,
                        restSpeed: .01,
                        ...r,
                        onUpdate: n
                    })
                };
            if (e.attach((e, t) => {
                    l = e, n = e => {
                        var r, n;
                        return t((r = e, (n = o) ? r + n : r))
                    }, a.frame.postRender(d)
                }, c), (0, x.isMotionValue)(t)) {
                let r = t.on("change", t => {
                        var r, n;
                        return e.set((r = t, (n = o) ? r + n : r))
                    }),
                    n = e.on("destroy", r);
                return () => {
                    r(), n()
                }
            }
            return c
        })(i, e, t), [i, JSON.stringify(t)]), i
    }
    e.s(["AnimatedTooltip", 0, ({
        items: e
    }) => {
        let [s, i] = (0, r.useState)(null), a = {
            stiffness: 100,
            damping: 15
        }, l = d(0), o = (0, r.useRef)(null), c = y(m(l, [-100, 100], [-45, 45]), a), u = y(m(l, [-100, 100], [-50, 50]), a), f = e => {
            o.current && cancelAnimationFrame(o.current), o.current = requestAnimationFrame(() => {
                let t = e.target.offsetWidth / 2;
                l.set(e.nativeEvent.offsetX - t)
            })
        };
        return (0, t.jsx)(t.Fragment, {
            children: e.map((e, r) => (0, t.jsxs)("div", {
                className: "group relative -mr-4",
                children: [(0, t.jsx)(h.AnimatePresence, {
                    children: s === e.id && (0, t.jsxs)(n.motion.div, {
                        initial: {
                            opacity: 0,
                            y: 20,
                            scale: .6
                        },
                        animate: {
                            opacity: 1,
                            y: 0,
                            scale: 1,
                            transition: {
                                type: "spring",
                                stiffness: 260,
                                damping: 10
                            }
                        },
                        exit: {
                            opacity: 0,
                            y: 20,
                            scale: .6
                        },
                        style: {
                            translateX: u,
                            rotate: c,
                            whiteSpace: "nowrap"
                        },
                        className: "absolute -top-16 left-1/2 z-50 flex -translate-x-1/2 flex-col items-center justify-center rounded-md bg-black px-4 py-2 text-xs shadow-xl",
                        children: [(0, t.jsx)("div", {
                            className: "absolute inset-x-10 -bottom-px z-30 h-px w-[20%] bg-gradient-to-r from-transparent via-emerald-500 to-transparent"
                        }), (0, t.jsx)("div", {
                            className: "absolute -bottom-px left-10 z-30 h-px w-[40%] bg-gradient-to-r from-transparent via-sky-500 to-transparent"
                        }), (0, t.jsx)("div", {
                            className: "relative z-30 text-base font-bold text-white",
                            children: e.name
                        }), (0, t.jsx)("div", {
                            className: "text-xs text-white",
                            children: e.designation
                        })]
                    })
                }), (0, t.jsx)("img", {
                    onMouseMove: f,
                    height: 100,
                    width: 100,
                    src: e.image,
                    alt: e.name,
                    className: "relative !m-0 h-14 w-14 rounded-full border-2 border-white object-cover object-top !p-0 transition duration-500 group-hover:z-30 group-hover:scale-105"
                })]
            }, e.name))
        })
    }], 55306)
}, 16015, (e, t, r) => {}, 98547, (e, t, r) => {
    var n = e.i(47167);
    e.r(16015);
    var s = e.r(71645),
        i = s && "object" == typeof s && "default" in s ? s : {
            default: s
        },
        a = void 0 !== n.default && n.default.env && !0,
        l = function(e) {
            return "[object String]" === Object.prototype.toString.call(e)
        },
        o = function() {
            function e(e) {
                var t = void 0 === e ? {} : e,
                    r = t.name,
                    n = void 0 === r ? "stylesheet" : r,
                    s = t.optimizeForSpeed,
                    i = void 0 === s ? a : s;
                c(l(n), "`name` must be a string"), this._name = n, this._deletedRulePlaceholder = "#" + n + "-deleted-rule____{}", c("boolean" == typeof i, "`optimizeForSpeed` must be a boolean"), this._optimizeForSpeed = i, this._serverSheet = void 0, this._tags = [], this._injected = !1, this._rulesCount = 0;
                var o = "undefined" != typeof window && document.querySelector('meta[property="csp-nonce"]');
                this._nonce = o ? o.getAttribute("content") : null
            }
            var t, r = e.prototype;
            return r.setOptimizeForSpeed = function(e) {
                    c("boolean" == typeof e, "`setOptimizeForSpeed` accepts a boolean"), c(0 === this._rulesCount, "optimizeForSpeed cannot be when rules have already been inserted"), this.flush(), this._optimizeForSpeed = e, this.inject()
                }, r.isOptimizeForSpeed = function() {
                    return this._optimizeForSpeed
                }, r.inject = function() {
                    var e = this;
                    if (c(!this._injected, "sheet already injected"), this._injected = !0, "undefined" != typeof window && this._optimizeForSpeed) {
                        this._tags[0] = this.makeStyleTag(this._name), this._optimizeForSpeed = "insertRule" in this.getSheet(), this._optimizeForSpeed || (a || console.warn("StyleSheet: optimizeForSpeed mode not supported falling back to standard mode."), this.flush(), this._injected = !0);
                        return
                    }
                    this._serverSheet = {
                        cssRules: [],
                        insertRule: function(t, r) {
                            return "number" == typeof r ? e._serverSheet.cssRules[r] = {
                                cssText: t
                            } : e._serverSheet.cssRules.push({
                                cssText: t
                            }), r
                        },
                        deleteRule: function(t) {
                            e._serverSheet.cssRules[t] = null
                        }
                    }
                }, r.getSheetForTag = function(e) {
                    if (e.sheet) return e.sheet;
                    for (var t = 0; t < document.styleSheets.length; t++)
                        if (document.styleSheets[t].ownerNode === e) return document.styleSheets[t]
                }, r.getSheet = function() {
                    return this.getSheetForTag(this._tags[this._tags.length - 1])
                }, r.insertRule = function(e, t) {
                    if (c(l(e), "`insertRule` accepts only strings"), "undefined" == typeof window) return "number" != typeof t && (t = this._serverSheet.cssRules.length), this._serverSheet.insertRule(e, t), this._rulesCount++;
                    if (this._optimizeForSpeed) {
                        var r = this.getSheet();
                        "number" != typeof t && (t = r.cssRules.length);
                        try {
                            r.insertRule(e, t)
                        } catch (t) {
                            return a || console.warn("StyleSheet: illegal rule: \n\n" + e + "\n\nSee https://stackoverflow.com/q/20007992 for more info"), -1
                        }
                    } else {
                        var n = this._tags[t];
                        this._tags.push(this.makeStyleTag(this._name, e, n))
                    }
                    return this._rulesCount++
                }, r.replaceRule = function(e, t) {
                    if (this._optimizeForSpeed || "undefined" == typeof window) {
                        var r = "undefined" != typeof window ? this.getSheet() : this._serverSheet;
                        if (t.trim() || (t = this._deletedRulePlaceholder), !r.cssRules[e]) return e;
                        r.deleteRule(e);
                        try {
                            r.insertRule(t, e)
                        } catch (n) {
                            a || console.warn("StyleSheet: illegal rule: \n\n" + t + "\n\nSee https://stackoverflow.com/q/20007992 for more info"), r.insertRule(this._deletedRulePlaceholder, e)
                        }
                    } else {
                        var n = this._tags[e];
                        c(n, "old rule at index `" + e + "` not found"), n.textContent = t
                    }
                    return e
                }, r.deleteRule = function(e) {
                    if ("undefined" == typeof window) return void this._serverSheet.deleteRule(e);
                    if (this._optimizeForSpeed) this.replaceRule(e, "");
                    else {
                        var t = this._tags[e];
                        c(t, "rule at index `" + e + "` not found"), t.parentNode.removeChild(t), this._tags[e] = null
                    }
                }, r.flush = function() {
                    this._injected = !1, this._rulesCount = 0, "undefined" != typeof window ? (this._tags.forEach(function(e) {
                        return e && e.parentNode.removeChild(e)
                    }), this._tags = []) : this._serverSheet.cssRules = []
                }, r.cssRules = function() {
                    var e = this;
                    return "undefined" == typeof window ? this._serverSheet.cssRules : this._tags.reduce(function(t, r) {
                        return r ? t = t.concat(Array.prototype.map.call(e.getSheetForTag(r).cssRules, function(t) {
                            return t.cssText === e._deletedRulePlaceholder ? null : t
                        })) : t.push(null), t
                    }, [])
                }, r.makeStyleTag = function(e, t, r) {
                    t && c(l(t), "makeStyleTag accepts only strings as second parameter");
                    var n = document.createElement("style");
                    this._nonce && n.setAttribute("nonce", this._nonce), n.type = "text/css", n.setAttribute("data-" + e, ""), t && n.appendChild(document.createTextNode(t));
                    var s = document.head || document.getElementsByTagName("head")[0];
                    return r ? s.insertBefore(n, r) : s.appendChild(n), n
                }, t = [{
                    key: "length",
                    get: function() {
                        return this._rulesCount
                    }
                }],
                function(e, t) {
                    for (var r = 0; r < t.length; r++) {
                        var n = t[r];
                        n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, n.key, n)
                    }
                }(e.prototype, t), e
        }();

    function c(e, t) {
        if (!e) throw Error("StyleSheet: " + t + ".")
    }
    var d = function(e) {
            for (var t = 5381, r = e.length; r;) t = 33 * t ^ e.charCodeAt(--r);
            return t >>> 0
        },
        u = {};

    function m(e, t) {
        if (!t) return "jsx-" + e;
        var r = String(t),
            n = e + r;
        return u[n] || (u[n] = "jsx-" + d(e + "-" + r)), u[n]
    }

    function f(e, t) {
        "undefined" == typeof window && (t = t.replace(/\/style/gi, "\\/style"));
        var r = e + t;
        return u[r] || (u[r] = t.replace(/__jsx-style-dynamic-selector/g, e)), u[r]
    }
    var h = function() {
            function e(e) {
                var t = void 0 === e ? {} : e,
                    r = t.styleSheet,
                    n = void 0 === r ? null : r,
                    s = t.optimizeForSpeed,
                    i = void 0 !== s && s;
                this._sheet = n || new o({
                    name: "styled-jsx",
                    optimizeForSpeed: i
                }), this._sheet.inject(), n && "boolean" == typeof i && (this._sheet.setOptimizeForSpeed(i), this._optimizeForSpeed = this._sheet.isOptimizeForSpeed()), this._fromServer = void 0, this._indices = {}, this._instancesCounts = {}
            }
            var t = e.prototype;
            return t.add = function(e) {
                var t = this;
                void 0 === this._optimizeForSpeed && (this._optimizeForSpeed = Array.isArray(e.children), this._sheet.setOptimizeForSpeed(this._optimizeForSpeed), this._optimizeForSpeed = this._sheet.isOptimizeForSpeed()), "undefined" == typeof window || this._fromServer || (this._fromServer = this.selectFromServer(), this._instancesCounts = Object.keys(this._fromServer).reduce(function(e, t) {
                    return e[t] = 0, e
                }, {}));
                var r = this.getIdAndRules(e),
                    n = r.styleId,
                    s = r.rules;
                if (n in this._instancesCounts) {
                    this._instancesCounts[n] += 1;
                    return
                }
                var i = s.map(function(e) {
                    return t._sheet.insertRule(e)
                }).filter(function(e) {
                    return -1 !== e
                });
                this._indices[n] = i, this._instancesCounts[n] = 1
            }, t.remove = function(e) {
                var t = this,
                    r = this.getIdAndRules(e).styleId;
                if (function(e, t) {
                        if (!e) throw Error("StyleSheetRegistry: " + t + ".")
                    }(r in this._instancesCounts, "styleId: `" + r + "` not found"), this._instancesCounts[r] -= 1, this._instancesCounts[r] < 1) {
                    var n = this._fromServer && this._fromServer[r];
                    n ? (n.parentNode.removeChild(n), delete this._fromServer[r]) : (this._indices[r].forEach(function(e) {
                        return t._sheet.deleteRule(e)
                    }), delete this._indices[r]), delete this._instancesCounts[r]
                }
            }, t.update = function(e, t) {
                this.add(t), this.remove(e)
            }, t.flush = function() {
                this._sheet.flush(), this._sheet.inject(), this._fromServer = void 0, this._indices = {}, this._instancesCounts = {}
            }, t.cssRules = function() {
                var e = this,
                    t = this._fromServer ? Object.keys(this._fromServer).map(function(t) {
                        return [t, e._fromServer[t]]
                    }) : [],
                    r = this._sheet.cssRules();
                return t.concat(Object.keys(this._indices).map(function(t) {
                    return [t, e._indices[t].map(function(e) {
                        return r[e].cssText
                    }).join(e._optimizeForSpeed ? "" : "\n")]
                }).filter(function(e) {
                    return !!e[1]
                }))
            }, t.styles = function(e) {
                var t, r;
                return t = this.cssRules(), void 0 === (r = e) && (r = {}), t.map(function(e) {
                    var t = e[0],
                        n = e[1];
                    return i.default.createElement("style", {
                        id: "__" + t,
                        key: "__" + t,
                        nonce: r.nonce ? r.nonce : void 0,
                        dangerouslySetInnerHTML: {
                            __html: n
                        }
                    })
                })
            }, t.getIdAndRules = function(e) {
                var t = e.children,
                    r = e.dynamic,
                    n = e.id;
                if (r) {
                    var s = m(n, r);
                    return {
                        styleId: s,
                        rules: Array.isArray(t) ? t.map(function(e) {
                            return f(s, e)
                        }) : [f(s, t)]
                    }
                }
                return {
                    styleId: m(n),
                    rules: Array.isArray(t) ? t : [t]
                }
            }, t.selectFromServer = function() {
                return Array.prototype.slice.call(document.querySelectorAll('[id^="__jsx-"]')).reduce(function(e, t) {
                    return e[t.id.slice(2)] = t, e
                }, {})
            }, e
        }(),
        p = s.createContext(null);

    function x() {
        return new h
    }

    function g() {
        return s.useContext(p)
    }
    p.displayName = "StyleSheetContext";
    var y = i.default.useInsertionEffect || i.default.useLayoutEffect,
        v = "undefined" != typeof window ? x() : void 0;

    function b(e) {
        var t = v || g();
        return t && ("undefined" == typeof window ? t.add(e) : y(function() {
            return t.add(e),
                function() {
                    t.remove(e)
                }
        }, [e.id, String(e.dynamic)])), null
    }
    b.dynamic = function(e) {
        return e.map(function(e) {
            return m(e[0], e[1])
        }).join(" ")
    }, r.StyleRegistry = function(e) {
        var t = e.registry,
            r = e.children,
            n = s.useContext(p),
            a = s.useState(function() {
                return n || t || x()
            })[0];
        return i.default.createElement(p.Provider, {
            value: a
        }, r)
    }, r.createStyleRegistry = x, r.style = b, r.useStyleRegistry = g
}, 37902, (e, t, r) => {
    t.exports = e.r(98547).style
}, 83302, e => {
    "use strict";
    var t = e.i(43476),
        r = e.i(37902),
        n = e.i(71645),
        s = e.i(18566),
        i = e.i(22016),
        a = e.i(57688);
    let l = [{
        id: 1,
        title: "Lal Sweets Ecom Website",
        description: "Modern sweets store with responsive design for smooth shopping.",
        img: "/home/project1.png",
        link: "https://www.lalsweets.com/"
    }, {
        id: 2,
        title: "Kirtilals : Luxury Website",
        description: "Premium diamond-jewellery store with elegant UX for luxury buyers.",
        img: "/home/project2.png",
        link: "https://www.kirtilals.com/"
    }, {
        id: 3,
        title: "Tradescribe: Trading Platform",
        description: "Built a sleek journaling platform for tracking trades with AI-backed analytics.",
        img: "/home/project3.png",
        link: "https://tradescribe.in/"
    }, {
        id: 4,
        title: "Murzban: Clothing Luxury",
        description: "Modern online store for curated men’s & women’s designer fashion.",
        img: "/home/project4.png",
        link: "https://murzban.in/"
    }, {
        id: 5,
        title: "Greenfeels: Sustainable Ecom",
        description: "Curated eco-friendly essentials in a clean responsive design for conscious shoppers.",
        img: "/home/project5.png",
        link: "https://greenfeels.in/"
    }, {
        id: 6,
        title: "Momentz",
        description: "Curated luxury gifts and premium home décor in a sleek online storefront.",
        img: "/home/project6.png",
        link: "https://momentz.in/"
    }];

    function o() {
        let e = (0, s.useRouter)(),
            [o, c] = (0, n.useState)(!1);
        return (0, n.useEffect)(() => {
            c(!0)
        }, []), (0, t.jsxs)("section", {
            style: {
                fontFamily: "Matter"
            },
            className: "jsx-42914363f06f382c py-8 md:mt-8",
            children: [(0, t.jsxs)("div", {
                className: "jsx-42914363f06f382c max-w-4xl mx-auto text-center",
                children: [(0, t.jsx)("div", {
                    className: "jsx-42914363f06f382c inline-block px-4 py-1 bg-white shadow-md rounded-full text-gray-500 font-medium text-sm mb-4",
                    children: "Social Presence"
                }), (0, t.jsx)("h2", {
                    className: "jsx-42914363f06f382c text-2xl sm:text-5xl text-center text-gray-800 mb-10 px-3 leading-snug",
                    children: "Turning Visions Into Digital Reality"
                })]
            }), (0, t.jsx)("div", {
                className: "jsx-42914363f06f382c max-w-6xl mx-auto px-4",
                children: (0, t.jsx)("div", {
                    className: "jsx-42914363f06f382c grid gap-x-10 gap-y-8 justify-center grid-cols-1 sm:grid-cols-[repeat(auto-fit,minmax(300px,1fr))]",
                    children: l.map((e, r) => (0, t.jsx)(i.default, {
                        href: e.link,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        children: (0, t.jsxs)("div", {
                            style: o ? {
                                animationDelay: `${100*r}ms`,
                                animationFillMode: "forwards"
                            } : void 0,
                            className: `jsx-42914363f06f382c bg-white p-5 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-transform duration-300 w-80 max-w-full mx-auto ${o?"animate-fadeIn":"opacity-0"}`,
                            children: [(0, t.jsx)(a.default, {
                                src: e.img,
                                alt: e.title,
                                width: 400,
                                height: 240,
                                className: "rounded-xl w-full h-44 object-cover mb-4"
                            }), (0, t.jsx)("h3", {
                                className: "jsx-42914363f06f382c text-lg font-semibold mb-2 text-gray-900",
                                children: e.title
                            }), (0, t.jsx)("p", {
                                className: "jsx-42914363f06f382c text-gray-600 text-sm leading-relaxed",
                                children: e.description
                            })]
                        })
                    }, e.id))
                })
            }), (0, t.jsx)("div", {
                className: "jsx-42914363f06f382c flex justify-center mt-12",
                children: (0, t.jsx)("button", {
                    onClick: () => {
                        e.push("/customized"), setTimeout(() => {
                            window.scrollTo({
                                top: 1.1 * window.innerHeight,
                                behavior: "smooth"
                            })
                        }, 500)
                    },
                    className: "jsx-42914363f06f382c border border-black px-6 py-2 rounded-full text-sm font-medium hover:bg-black hover:text-white transition",
                    children: "View All"
                })
            }), (0, t.jsx)(r.default, {
                id: "42914363f06f382c",
                children: "@keyframes fadeIn{0%{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}.animate-fadeIn.jsx-42914363f06f382c{animation:.6s forwards fadeIn}"
            })]
        })
    }
    e.s(["default", () => o])
}, 51607, e => {
    "use strict";
    var t = e.i(43476),
        r = e.i(37902),
        n = e.i(18566);

    function s() {
        let e = (0, n.useRouter)();
        return (0, t.jsxs)("section", {
            style: {
                fontFamily: "Matter"
            },
            className: "jsx-50e7ade11c4c2241 w-full flex flex-col items-center py-16 bg-transparent",
            children: [(0, t.jsx)("div", {
                className: "jsx-50e7ade11c4c2241 px-4 py-1 bg-white shadow-md rounded-full text-gray-500 font-medium text-sm mb-4",
                children: "Features"
            }), (0, t.jsxs)("h2", {
                className: "jsx-50e7ade11c4c2241 text-2xl sm:text-5xl text-center text-gray-800 mb-10 px-3 leading-snug",
                children: ["Streamline Business with our", (0, t.jsx)("br", {
                    className: "jsx-50e7ade11c4c2241"
                }), "Flexible Options"]
            }), (0, t.jsx)("div", {
                className: "jsx-50e7ade11c4c2241 w-full max-w-6xl px-4 grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-10 justify-center",
                children: [{
                    img: "/home/features1.png",
                    title: "Custom Development",
                    description: "Monitor your finances live with clear, intuitive dashboards.",
                    link: "/customized"
                }, {
                    img: "/home/features2.png",
                    title: "SaaS Prebuilt @ 50,000 /-",
                    description: "Monitor your finances live with clear, intuitive dashboards.",
                    link: "/prebuilt"
                }].map((r, n) => (0, t.jsxs)("article", {
                    onClick: () => e.push(r.link),
                    className: "jsx-50e7ade11c4c2241 cursor-pointer bg-cover bg-white flex flex-col items-center rounded-xl overflow-hidden shadow-sm ring-1 ring-gray-200 p-4 transition-all duration-300 hover:shadow-xl hover:scale-[1.03] max-w-[500px] mx-auto opacity-0 animate-fadeInUp",
                    children: [(0, t.jsx)("div", {
                        className: "jsx-50e7ade11c4c2241 flex justify-center items-center h-[200px] sm:h-[250px] w-full mb-4 overflow-hidden",
                        children: (0, t.jsx)("img", {
                            src: r.img,
                            alt: r.title,
                            className: "jsx-50e7ade11c4c2241 max-h-full max-w-full object-contain"
                        })
                    }), (0, t.jsxs)("div", {
                        className: "jsx-50e7ade11c4c2241 w-full text-left px-2",
                        children: [(0, t.jsx)("h3", {
                            className: "jsx-50e7ade11c4c2241 text-lg sm:text-2xl font-semibold text-gray-900 mb-2",
                            children: r.title
                        }), (0, t.jsx)("p", {
                            className: "jsx-50e7ade11c4c2241 text-gray-600 text-sm sm:text-base leading-relaxed",
                            children: r.description
                        })]
                    })]
                }, n))
            }), (0, t.jsx)(r.default, {
                id: "50e7ade11c4c2241",
                children: "@keyframes fadeInUp{0%{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}.animate-fadeInUp.jsx-50e7ade11c4c2241{animation:.6s forwards fadeInUp}"
            })]
        })
    }
    e.s(["default", () => s])
}, 50499, e => {
    "use strict";
    var t = e.i(43476),
        r = e.i(71645),
        n = e.i(22016),
        s = e.i(57688),
        i = e.i(55306);
    e.s(["default", 0, function() {
        let [e, a] = (0, r.useState)(!1);
        return (0, r.useEffect)(() => {
            a(!0)
        }, []), (0, t.jsxs)("div", {
            className: "flex flex-col items-center text-center px-4 justify-start bg-transparent",
            children: [(0, t.jsx)("div", {
                className: "relative w-full mx-auto mt-2 sm:-mt-5 lg:-mt-16 sm:max-w-4xl aspect-[4/3] sm:aspect-auto",
                children: (0, t.jsx)(s.default, {
                    src: "/home/home.png",
                    alt: "Hero",
                    width: 1200,
                    height: 900,
                    priority: !0,
                    className: "w-full h-full object-fill scale-[1.19] sm:scale-[0.92] lg:scale-[0.83]"
                })
            }), (0, t.jsxs)("div", {
                className: "flex space-x-3 sm:space-x-4 mt-8 z-10 lg:-mt-18",
                children: [(0, t.jsx)(n.default, {
                    href: "/customized",
                    children: (0, t.jsx)("button", {
                        className: "w-32 py-3.5 text-sm sm:w-44 sm:text-base lg:py-4 bg-black text-white rounded-full transition-transform hover:scale-105 hover:bg-gray-900",
                        style: {
                            fontFamily: "Matter",
                            fontWeight: 500
                        },
                        children: "Let's Explore"
                    })
                }), (0, t.jsx)(n.default, {
                    href: "/contact",
                    children: (0, t.jsx)("button", {
                        className: "w-32 py-3.5 text-sm sm:w-44 sm:text-base lg:py-4 bg-white text-black rounded-full border border-gray-300 transition-transform hover:scale-105 hover:bg-gray-100",
                        style: {
                            fontFamily: "Matter",
                            fontWeight: 500
                        },
                        children: "Contact Us"
                    })
                })]
            }), (0, t.jsxs)("div", {
                className: "flex items-center gap-2 sm:gap-4 mt-5",
                children: [(0, t.jsx)("div", {
                    className: "flex -space-x-2 scale-[0.85] sm:scale-90 origin-left",
                    children: e && (0, t.jsx)(i.AnimatedTooltip, {
                        items: [{
                            id: 1,
                            name: "Rohit Sharma",
                            designation: "Founder",
                            image: "/home/prof1.png"
                        }, {
                            id: 2,
                            name: "Ananya Singh",
                            designation: "Product Designer",
                            image: "/home/prof2.png"
                        }, {
                            id: 3,
                            name: "Kunal Verma",
                            designation: "Marketing Lead",
                            image: "/home/prof3.png"
                        }]
                    })
                }), (0, t.jsxs)("p", {
                    className: "text-gray-700 text-sm sm:text-lg leading-none",
                    style: {
                        fontFamily: "Matter"
                    },
                    children: ["Trusted by ", (0, t.jsx)("span", {
                        className: "text-blue-500 font-semibold",
                        children: "1.3L+"
                    }), " ", "Audience"]
                })]
            }), (0, t.jsxs)("div", {
                className: "flex flex-col items-center space-y-6 w-full mt-16",
                children: [(0, t.jsx)("div", {
                    className: "w-full overflow-hidden",
                    children: (0, t.jsx)("div", {
                        className: "strip-left flex gap-4",
                        children: [1, 2, 3].map(e => (0, t.jsx)(s.default, {
                            src: "/common/strip-1.png",
                            alt: "strip",
                            quality: 100,
                            width: 1500,
                            height: 400,
                            className: "h-14 sm:h-16 w-auto object-contain"
                        }, e))
                    })
                }), (0, t.jsx)("div", {
                    className: "w-full overflow-hidden relative isolate",
                    children: (0, t.jsx)("div", {
                        className: "strip-right flex gap-4",
                        children: [1, 2, 3].map(e => (0, t.jsx)(s.default, {
                            src: "/common/strip-2.png",
                            alt: "strip",
                            quality: 100,
                            width: 1500,
                            height: 400,
                            className: "h-14 sm:h-16 w-auto object-contain"
                        }, e))
                    })
                })]
            })]
        })
    }])
}, 98202, e => {
    "use strict";
    var t = e.i(43476),
        r = e.i(71645);
    e.s(["default", 0, () => {
        let [e, n] = (0, r.useState)(!1);
        return (0, r.useEffect)(() => {
            let e = document.createElement("iframe");
            e.src = "https://youtu.be/qoLTUdM55Cw?si=A26sTDqzJhYioppY", e.style.display = "none", e.onload = () => n(!1), e.onerror = () => n(!0), document.body.appendChild(e), setTimeout(() => document.body.removeChild(e), 1e3)
        }, []), (0, t.jsxs)("div", {
            className: "relative w-full sm:min-h-screen flex flex-col items-center justify-center px-4 sm:px-8 py-12 sm:py-8 bg-cover bg-center",
            style: {
                backgroundImage: "url('/home/Frame-4.png')",
                fontFamily: "Matter"
            },
            children: [(0, t.jsxs)("h1", {
                className: "text-2xl sm:text-3xl md:text-4xl font-medium text-center mb-6 sm:mb-8 text-white leading-snug",
                children: ["Streamline Business with our", (0, t.jsx)("br", {}), (0, t.jsx)("span", {
                    className: "block ml-4 sm:ml-8 md:ml-12",
                    children: "Flexible options"
                })]
            }), (0, t.jsx)("div", {
                className: "w-full max-w-4xl h-48 sm:h-90 md:h-126 relative",
                children: e ? (0, t.jsxs)("div", {
                    className: "w-full h-full flex flex-col items-center justify-center rounded-2xl shadow-lg bg-black bg-opacity-70 text-white text-center p-4",
                    children: [(0, t.jsx)("p", {
                        className: "mb-4",
                        children: "Video cannot be embedded in your region."
                    }), (0, t.jsx)("a", {
                        href: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
                        target: "_blank",
                        rel: "noopener noreferrer",
                        className: "px-4 py-2 bg-red-600 rounded hover:bg-red-700 transition",
                        children: "Watch on YouTube"
                    })]
                }) : (0, t.jsx)("iframe", {
                    className: "w-full h-full rounded-2xl shadow-lg",
                    src: "https://www.youtube.com/embed/qoLTUdM55Cw?si=zFB1Mx-0-6mXa4Sy",
                    title: "YouTube video",
                    frameBorder: "0",
                    allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture",
                    allowFullScreen: !0
                })
            })]
        })
    }])
}, 84927, e => {
    e.v(t => Promise.all(["static/chunks/b8d259d576ee4e55.js"].map(t => e.l(t))).then(() => t(45587)))
}, 27649, e => {
    e.v(t => Promise.all(["static/chunks/710e67b4be6bea5e.js"].map(t => e.l(t))).then(() => t(12220)))
}]);