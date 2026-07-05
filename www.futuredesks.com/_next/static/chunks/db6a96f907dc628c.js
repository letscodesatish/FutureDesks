(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 98183, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    });
    var a = {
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
    for (var n in a) Object.defineProperty(r, n, {
        enumerable: !0,
        get: a[n]
    });

    function i(e) {
        let t = {};
        for (let [r, a] of e.entries()) {
            let e = t[r];
            void 0 === e ? t[r] = a : Array.isArray(e) ? e.push(a) : t[r] = [e, a]
        }
        return t
    }

    function s(e) {
        return "string" == typeof e ? e : ("number" != typeof e || isNaN(e)) && "boolean" != typeof e ? "" : String(e)
    }

    function l(e) {
        let t = new URLSearchParams;
        for (let [r, a] of Object.entries(e))
            if (Array.isArray(a))
                for (let e of a) t.append(r, s(e));
            else t.set(r, s(a));
        return t
    }

    function o(e, ...t) {
        for (let r of t) {
            for (let t of r.keys()) e.delete(t);
            for (let [t, a] of r.entries()) e.append(t, a)
        }
        return e
    }
}, 95057, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    });
    var a = {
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
    for (var n in a) Object.defineProperty(r, n, {
        enumerable: !0,
        get: a[n]
    });
    let i = e.r(90809)._(e.r(98183)),
        s = /https?|ftp|gopher|file/;

    function l(e) {
        let {
            auth: t,
            hostname: r
        } = e, a = e.protocol || "", n = e.pathname || "", l = e.hash || "", o = e.query || "", c = !1;
        t = t ? encodeURIComponent(t).replace(/%3A/i, ":") + "@" : "", e.host ? c = t + e.host : r && (c = t + (~r.indexOf(":") ? `[${r}]` : r), e.port && (c += ":" + e.port)), o && "object" == typeof o && (o = String(i.urlQueryToSearchParams(o)));
        let u = e.search || o && `?${o}` || "";
        return a && !a.endsWith(":") && (a += ":"), e.slashes || (!a || s.test(a)) && !1 !== c ? (c = "//" + (c || ""), n && "/" !== n[0] && (n = "/" + n)) : c || (c = ""), l && "#" !== l[0] && (l = "#" + l), u && "?" !== u[0] && (u = "?" + u), n = n.replace(/[?#]/g, encodeURIComponent), u = u.replace("#", "%23"), `${a}${c}${n}${u}${l}`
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
    var a = {
        DecodeError: function() {
            return x
        },
        MiddlewareNotFoundError: function() {
            return j
        },
        MissingStaticPage: function() {
            return v
        },
        NormalizeError: function() {
            return y
        },
        PageNotFoundError: function() {
            return b
        },
        SP: function() {
            return p
        },
        ST: function() {
            return g
        },
        WEB_VITALS: function() {
            return i
        },
        execOnce: function() {
            return s
        },
        getDisplayName: function() {
            return d
        },
        getLocationOrigin: function() {
            return c
        },
        getURL: function() {
            return u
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
            return w
        }
    };
    for (var n in a) Object.defineProperty(r, n, {
        enumerable: !0,
        get: a[n]
    });
    let i = ["CLS", "FCP", "FID", "INP", "LCP", "TTFB"];

    function s(e) {
        let t, r = !1;
        return (...a) => (r || (r = !0, t = e(...a)), t)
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

    function u() {
        let {
            href: e
        } = window.location, t = c();
        return e.substring(t.length)
    }

    function d(e) {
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
        let a = await e.getInitialProps(t);
        if (r && m(r)) return a;
        if (!a) throw Object.defineProperty(Error(`"${d(e)}.getInitialProps()" should resolve to an object. But found "${a}" instead.`), "__NEXT_ERROR_CODE", {
            value: "E394",
            enumerable: !1,
            configurable: !0
        });
        return a
    }
    let p = "undefined" != typeof performance,
        g = p && ["mark", "measure", "getEntriesByName"].every(e => "function" == typeof performance[e]);
    class x extends Error {}
    class y extends Error {}
    class b extends Error {
        constructor(e) {
            super(), this.code = "ENOENT", this.name = "PageNotFoundError", this.message = `Cannot find module for page: ${e}`
        }
    }
    class v extends Error {
        constructor(e, t) {
            super(), this.message = `Failed to load static file for page: ${e} ${t}`
        }
    }
    class j extends Error {
        constructor() {
            super(), this.code = "ENOENT", this.message = "Cannot find the middleware module"
        }
    }

    function w(e) {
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
    let a = e.r(18967),
        n = e.r(52817);

    function i(e) {
        if (!(0, a.isAbsoluteUrl)(e)) return !0;
        try {
            let t = (0, a.getLocationOrigin)(),
                r = new URL(e, t);
            return r.origin === t && (0, n.hasBasePath)(r.pathname)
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
            return a
        }
    });
    let a = e => {}
}, 22016, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    });
    var a = {
        default: function() {
            return x
        },
        useLinkStatus: function() {
            return b
        }
    };
    for (var n in a) Object.defineProperty(r, n, {
        enumerable: !0,
        get: a[n]
    });
    let i = e.r(90809),
        s = e.r(43476),
        l = i._(e.r(71645)),
        o = e.r(95057),
        c = e.r(8372),
        u = e.r(18581),
        d = e.r(18967),
        m = e.r(5550);
    e.r(33525);
    let f = e.r(91949),
        h = e.r(73668),
        p = e.r(65793);

    function g(e) {
        return "string" == typeof e ? e : (0, o.formatUrl)(e)
    }

    function x(t) {
        var r;
        let a, n, i, [o, x] = (0, l.useOptimistic)(f.IDLE_LINK_STATUS),
            b = (0, l.useRef)(null),
            {
                href: v,
                as: j,
                children: w,
                prefetch: N = null,
                passHref: k,
                replace: C,
                shallow: P,
                scroll: S,
                onClick: E,
                onMouseEnter: O,
                onTouchStart: T,
                legacyBehavior: R = !1,
                onNavigate: U,
                ref: _,
                unstable_dynamicOnHover: L,
                ...A
            } = t;
        a = w, R && ("string" == typeof a || "number" == typeof a) && (a = (0, s.jsx)("a", {
            children: a
        }));
        let D = l.default.useContext(c.AppRouterContext),
            I = !1 !== N,
            z = !1 !== N ? null === (r = N) || "auto" === r ? p.FetchStrategy.PPR : p.FetchStrategy.Full : p.FetchStrategy.PPR,
            {
                href: M,
                as: $
            } = l.default.useMemo(() => {
                let e = g(v);
                return {
                    href: e,
                    as: j ? g(j) : e
                }
            }, [v, j]);
        if (R) {
            if (a ? .$$typeof === Symbol.for("react.lazy")) throw Object.defineProperty(Error("`<Link legacyBehavior>` received a direct child that is either a Server Component, or JSX that was loaded with React.lazy(). This is not supported. Either remove legacyBehavior, or make the direct child a Client Component that renders the Link's `<a>` tag."), "__NEXT_ERROR_CODE", {
                value: "E863",
                enumerable: !1,
                configurable: !0
            });
            n = l.default.Children.only(a)
        }
        let F = R ? n && "object" == typeof n && n.ref : _,
            K = l.default.useCallback(e => (null !== D && (b.current = (0, f.mountLinkInstance)(e, M, D, z, I, x)), () => {
                b.current && ((0, f.unmountLinkForCurrentNavigation)(b.current), b.current = null), (0, f.unmountPrefetchableInstance)(e)
            }), [I, M, D, z, x]),
            B = {
                ref: (0, u.useMergedRef)(K, F),
                onClick(t) {
                    R || "function" != typeof E || E(t), R && n.props && "function" == typeof n.props.onClick && n.props.onClick(t), !D || t.defaultPrevented || function(t, r, a, n, i, s, o) {
                        if ("undefined" != typeof window) {
                            let c, {
                                nodeName: u
                            } = t.currentTarget;
                            if ("A" === u.toUpperCase() && ((c = t.currentTarget.getAttribute("target")) && "_self" !== c || t.metaKey || t.ctrlKey || t.shiftKey || t.altKey || t.nativeEvent && 2 === t.nativeEvent.which) || t.currentTarget.hasAttribute("download")) return;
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
                                dispatchNavigateAction: d
                            } = e.r(99781);
                            l.default.startTransition(() => {
                                d(a || r, i ? "replace" : "push", s ? ? !0, n.current)
                            })
                        }
                    }(t, M, $, b, C, S, U)
                },
                onMouseEnter(e) {
                    R || "function" != typeof O || O(e), R && n.props && "function" == typeof n.props.onMouseEnter && n.props.onMouseEnter(e), D && I && (0, f.onNavigationIntent)(e.currentTarget, !0 === L)
                },
                onTouchStart: function(e) {
                    R || "function" != typeof T || T(e), R && n.props && "function" == typeof n.props.onTouchStart && n.props.onTouchStart(e), D && I && (0, f.onNavigationIntent)(e.currentTarget, !0 === L)
                }
            };
        return (0, d.isAbsoluteUrl)($) ? B.href = $ : R && !k && ("a" !== n.type || "href" in n.props) || (B.href = (0, m.addBasePath)($)), i = R ? l.default.cloneElement(n, B) : (0, s.jsx)("a", { ...A,
            ...B,
            children: a
        }), (0, s.jsx)(y.Provider, {
            value: o,
            children: i
        })
    }
    e.r(84508);
    let y = (0, l.createContext)(f.IDLE_LINK_STATUS),
        b = () => (0, l.useContext)(y);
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
        a = (...e) => e.filter((e, t, r) => !!e && "" !== e.trim() && r.indexOf(e) === t).join(" ").trim();
    var n = {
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
            absoluteStrokeWidth: s,
            className: l = "",
            children: o,
            iconNode: c,
            ...u
        }, d) => (0, t.createElement)("svg", {
            ref: d,
            ...n,
            width: r,
            height: r,
            stroke: e,
            strokeWidth: s ? 24 * Number(i) / Number(r) : i,
            className: a("lucide", l),
            ...!o && !(e => {
                for (let t in e)
                    if (t.startsWith("aria-") || "role" === t || "title" === t) return !0
            })(u) && {
                "aria-hidden": "true"
            },
            ...u
        }, [...c.map(([e, r]) => (0, t.createElement)(e, r)), ...Array.isArray(o) ? o : [o]])),
        s = (e, n) => {
            let s = (0, t.forwardRef)(({
                className: s,
                ...l
            }, o) => (0, t.createElement)(i, {
                ref: o,
                iconNode: n,
                className: a(`lucide-${r(e).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`, `lucide-${e}`, s),
                ...l
            }));
            return s.displayName = r(e), s
        };
    e.s(["default", () => s], 75254)
}, 37465, e => {
    "use strict";
    var t = e.i(43476),
        r = e.i(71645),
        a = e.i(75254);
    let n = (0, a.default)("menu", [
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
        i = (0, a.default)("x", [
            ["path", {
                d: "M18 6 6 18",
                key: "1bl5f8"
            }],
            ["path", {
                d: "m6 6 12 12",
                key: "d8bk6v"
            }]
        ]);
    var s = e.i(22016);

    function l() {
        let [e, a] = (0, r.useState)(!1);
        return (0, t.jsxs)("nav", {
            className: "relative flex justify-center items-center py-6 bg-transparent",
            style: {
                fontFamily: "Matter"
            },
            children: [(0, t.jsxs)("div", {
                className: "hidden md:grid grid-cols-3 items-center rounded-full px-12 py-4 border border-gray-200 min-w-[700px] bg-white",
                children: [(0, t.jsxs)("div", {
                    className: "flex justify-center space-x-12",
                    children: [(0, t.jsx)(s.default, {
                        href: "/prebuilt",
                        className: "hover:text-blue-600 font-medium",
                        children: "Prebuilt"
                    }), (0, t.jsx)(s.default, {
                        href: "/customized",
                        className: "hover:text-blue-600 font-medium",
                        children: "Customized"
                    })]
                }), (0, t.jsx)("div", {
                    className: "flex justify-center",
                    children: (0, t.jsx)(s.default, {
                        href: "/",
                        children: (0, t.jsx)("img", {
                            src: "/logo.png",
                            alt: "Future Desks Logo",
                            className: "h-12 w-auto"
                        })
                    })
                }), (0, t.jsxs)("div", {
                    className: "flex justify-center space-x-12",
                    children: [(0, t.jsx)(s.default, {
                        href: "/about-us",
                        className: "hover:text-blue-600 font-medium",
                        children: "About Us"
                    }), (0, t.jsx)(s.default, {
                        href: "/contact",
                        className: "hover:text-blue-600 font-medium",
                        children: "Contact Us"
                    })]
                })]
            }), (0, t.jsxs)("div", {
                className: "flex md:hidden w-[90%] justify-between items-center px-6 py-3 border border-gray-200 rounded-full bg-white z-50",
                children: [(0, t.jsx)(s.default, {
                    href: "/",
                    children: (0, t.jsx)("img", {
                        src: "/logo.png",
                        alt: "Future Desks Logo",
                        className: "h-8 w-auto"
                    })
                }), (0, t.jsx)("button", {
                    onClick: () => a(e => !e),
                    children: e ? (0, t.jsx)(i, {
                        size: 28
                    }) : (0, t.jsx)(n, {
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
                children: [(0, t.jsx)(s.default, {
                    href: "/prebuilt",
                    onClick: () => a(!1),
                    className: "hover:text-blue-600 font-medium",
                    children: "Prebuilt"
                }), (0, t.jsx)(s.default, {
                    href: "/customized",
                    onClick: () => a(!1),
                    className: "hover:text-blue-600 font-medium",
                    children: "Customized"
                }), (0, t.jsx)(s.default, {
                    href: "/about-us",
                    onClick: () => a(!1),
                    className: "hover:text-blue-600 font-medium",
                    children: "About Us"
                }), (0, t.jsx)(s.default, {
                    href: "/contact",
                    onClick: () => a(!1),
                    className: "hover:text-blue-600 font-medium",
                    children: "Contact Us"
                })]
            })]
        })
    }
    e.s(["default", () => l], 37465)
}, 78462, e => {
    "use strict";
    var t = e.i(43476),
        r = e.i(22016);

    function a() {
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
    e.s(["default", () => a])
}, 40880, e => {
    "use strict";
    var t = e.i(43476),
        r = e.i(71645),
        a = e.i(46932),
        n = e.i(88653),
        i = e.i(57688);
    let s = [{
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
        let u = s.length,
            d = (0, r.useCallback)(() => {
                l(e => (e - 1 + u) % u)
            }, [u]),
            m = (0, r.useCallback)(() => {
                l(e => (e + 1) % u)
            }, [u]);
        (0, r.useEffect)(() => {
            if (o || u <= 1) return;
            let e = setInterval(m, 3e3);
            return () => clearInterval(e)
        }, [o, m, u]);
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
                    children: (0, t.jsx)(n.AnimatePresence, {
                        initial: !1,
                        mode: "popLayout",
                        children: s.map((r, n) => {
                            let s, l, c, h = (c = ((n - e) % u + u) % u) > u / 2 ? c - u : c,
                                p = Math.abs(h),
                                g = "hidden";
                            return 0 === h ? g = "center" : 1 === p && (g = "sideNear"), "center" === g ? (s = o ? 340 : 230, l = o ? 460 : 380) : "sideNear" === g ? (s = o ? 260 : 200, l = o ? 380 : 330) : (s = 260, l = 380), (0, t.jsx)(a.motion.div, {
                                custom: h,
                                variants: f,
                                initial: "hidden",
                                animate: g,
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
                                    t.offset.x > 50 && d(), t.offset.x < -50 && m()
                                },
                                className: "absolute rounded-[28px] overflow-hidden shadow-2xl bg-black",
                                style: {
                                    width: s,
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
                                        priority: "center" === g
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
                        onClick: d,
                        className: "hidden lg:flex items-center justify-center w-12 h-12 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-800 transition shadow-sm",
                        "aria-label": "Previous",
                        children: "←"
                    }), (0, t.jsx)("div", {
                        className: "flex justify-center gap-3",
                        children: s.map((r, a) => (0, t.jsx)("button", {
                            onClick: () => {
                                l(a)
                            },
                            className: `h-3 rounded-full transition-all duration-300 ${a===e?"w-8 bg-gray-800":"w-3 bg-gray-300 hover:bg-gray-400"}`,
                            "aria-label": `Go to slide ${a+1}`
                        }, a))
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
}, 93667, e => {
    "use strict";
    var t = e.i(43476),
        r = e.i(71645),
        a = e.i(46932),
        n = e.i(80401);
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

    function s() {
        let [e, s] = (0, r.useState)(0), [o, c] = (0, r.useState)(null), u = {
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
                children: [(0, t.jsx)(a.motion.div, {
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
                children: [(0, t.jsx)(n.Swiper, {
                    onSwiper: c,
                    onSlideChange: e => s(e.activeIndex),
                    slidesPerView: 1.25,
                    centeredSlides: !0,
                    spaceBetween: 20,
                    className: "w-full pb-8 px-0",
                    children: i.map((e, r) => (0, t.jsx)(n.SwiperSlide, {
                        children: (0, t.jsx)("div", {
                            className: "px-1",
                            children: (0, t.jsx)(l, {
                                member: e
                            })
                        })
                    }, r))
                }), (0, t.jsx)("div", {
                    className: "flex items-center justify-center gap-2 mt-6",
                    children: i.map((r, a) => (0, t.jsx)("button", {
                        onClick: () => {
                            o && o.slideTo(a)
                        },
                        className: `h-2 rounded-full transition-all duration-300 ${a===e?"w-6 bg-black":"w-2 bg-gray-300"}`,
                        "aria-label": `Go to slide ${a+1}`
                    }, a))
                })]
            }), (0, t.jsx)(a.motion.div, {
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
                children: i.map((e, r) => (0, t.jsx)(a.motion.div, {
                    variants: u,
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
    e.s(["default", () => s])
}]);