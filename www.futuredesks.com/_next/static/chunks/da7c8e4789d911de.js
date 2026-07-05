(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 98183, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    });
    var s = {
        assign: function() {
            return l
        },
        searchParamsToUrlQuery: function() {
            return a
        },
        urlQueryToSearchParams: function() {
            return o
        }
    };
    for (var i in s) Object.defineProperty(r, i, {
        enumerable: !0,
        get: s[i]
    });

    function a(e) {
        let t = {};
        for (let [r, s] of e.entries()) {
            let e = t[r];
            void 0 === e ? t[r] = s : Array.isArray(e) ? e.push(s) : t[r] = [e, s]
        }
        return t
    }

    function n(e) {
        return "string" == typeof e ? e : ("number" != typeof e || isNaN(e)) && "boolean" != typeof e ? "" : String(e)
    }

    function o(e) {
        let t = new URLSearchParams;
        for (let [r, s] of Object.entries(e))
            if (Array.isArray(s))
                for (let e of s) t.append(r, n(e));
            else t.set(r, n(s));
        return t
    }

    function l(e, ...t) {
        for (let r of t) {
            for (let t of r.keys()) e.delete(t);
            for (let [t, s] of r.entries()) e.append(t, s)
        }
        return e
    }
}, 95057, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    });
    var s = {
        formatUrl: function() {
            return o
        },
        formatWithValidation: function() {
            return c
        },
        urlObjectKeys: function() {
            return l
        }
    };
    for (var i in s) Object.defineProperty(r, i, {
        enumerable: !0,
        get: s[i]
    });
    let a = e.r(90809)._(e.r(98183)),
        n = /https?|ftp|gopher|file/;

    function o(e) {
        let {
            auth: t,
            hostname: r
        } = e, s = e.protocol || "", i = e.pathname || "", o = e.hash || "", l = e.query || "", c = !1;
        t = t ? encodeURIComponent(t).replace(/%3A/i, ":") + "@" : "", e.host ? c = t + e.host : r && (c = t + (~r.indexOf(":") ? `[${r}]` : r), e.port && (c += ":" + e.port)), l && "object" == typeof l && (l = String(a.urlQueryToSearchParams(l)));
        let d = e.search || l && `?${l}` || "";
        return s && !s.endsWith(":") && (s += ":"), e.slashes || (!s || n.test(s)) && !1 !== c ? (c = "//" + (c || ""), i && "/" !== i[0] && (i = "/" + i)) : c || (c = ""), o && "#" !== o[0] && (o = "#" + o), d && "?" !== d[0] && (d = "?" + d), i = i.replace(/[?#]/g, encodeURIComponent), d = d.replace("#", "%23"), `${s}${c}${i}${d}${o}`
    }
    let l = ["auth", "hash", "host", "hostname", "href", "path", "pathname", "port", "protocol", "query", "search", "slashes"];

    function c(e) {
        return o(e)
    }
}, 18967, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    });
    var s = {
        DecodeError: function() {
            return x
        },
        MiddlewareNotFoundError: function() {
            return v
        },
        MissingStaticPage: function() {
            return w
        },
        NormalizeError: function() {
            return y
        },
        PageNotFoundError: function() {
            return b
        },
        SP: function() {
            return h
        },
        ST: function() {
            return g
        },
        WEB_VITALS: function() {
            return a
        },
        execOnce: function() {
            return n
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
            return l
        },
        isResSent: function() {
            return p
        },
        loadGetInitialProps: function() {
            return f
        },
        normalizeRepeatedSlashes: function() {
            return m
        },
        stringifyError: function() {
            return j
        }
    };
    for (var i in s) Object.defineProperty(r, i, {
        enumerable: !0,
        get: s[i]
    });
    let a = ["CLS", "FCP", "FID", "INP", "LCP", "TTFB"];

    function n(e) {
        let t, r = !1;
        return (...s) => (r || (r = !0, t = e(...s)), t)
    }
    let o = /^[a-zA-Z][a-zA-Z\d+\-.]*?:/,
        l = e => o.test(e);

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

    function p(e) {
        return e.finished || e.headersSent
    }

    function m(e) {
        let t = e.split("?");
        return t[0].replace(/\\/g, "/").replace(/\/\/+/g, "/") + (t[1] ? `?${t.slice(1).join("?")}` : "")
    }
    async function f(e, t) {
        let r = t.res || t.ctx && t.ctx.res;
        if (!e.getInitialProps) return t.ctx && t.Component ? {
            pageProps: await f(t.Component, t.ctx)
        } : {};
        let s = await e.getInitialProps(t);
        if (r && p(r)) return s;
        if (!s) throw Object.defineProperty(Error(`"${u(e)}.getInitialProps()" should resolve to an object. But found "${s}" instead.`), "__NEXT_ERROR_CODE", {
            value: "E394",
            enumerable: !1,
            configurable: !0
        });
        return s
    }
    let h = "undefined" != typeof performance,
        g = h && ["mark", "measure", "getEntriesByName"].every(e => "function" == typeof performance[e]);
    class x extends Error {}
    class y extends Error {}
    class b extends Error {
        constructor(e) {
            super(), this.code = "ENOENT", this.name = "PageNotFoundError", this.message = `Cannot find module for page: ${e}`
        }
    }
    class w extends Error {
        constructor(e, t) {
            super(), this.message = `Failed to load static file for page: ${e} ${t}`
        }
    }
    class v extends Error {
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
            return a
        }
    });
    let s = e.r(18967),
        i = e.r(52817);

    function a(e) {
        if (!(0, s.isAbsoluteUrl)(e)) return !0;
        try {
            let t = (0, s.getLocationOrigin)(),
                r = new URL(e, t);
            return r.origin === t && (0, i.hasBasePath)(r.pathname)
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
            return s
        }
    });
    let s = e => {}
}, 22016, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    });
    var s = {
        default: function() {
            return x
        },
        useLinkStatus: function() {
            return b
        }
    };
    for (var i in s) Object.defineProperty(r, i, {
        enumerable: !0,
        get: s[i]
    });
    let a = e.r(90809),
        n = e.r(43476),
        o = a._(e.r(71645)),
        l = e.r(95057),
        c = e.r(8372),
        d = e.r(18581),
        u = e.r(18967),
        p = e.r(5550);
    e.r(33525);
    let m = e.r(91949),
        f = e.r(73668),
        h = e.r(65793);

    function g(e) {
        return "string" == typeof e ? e : (0, l.formatUrl)(e)
    }

    function x(t) {
        var r;
        let s, i, a, [l, x] = (0, o.useOptimistic)(m.IDLE_LINK_STATUS),
            b = (0, o.useRef)(null),
            {
                href: w,
                as: v,
                children: j,
                prefetch: k = null,
                passHref: N,
                replace: C,
                shallow: S,
                scroll: P,
                onClick: _,
                onMouseEnter: E,
                onTouchStart: z,
                legacyBehavior: M = !1,
                onNavigate: O,
                ref: T,
                unstable_dynamicOnHover: F,
                ...A
            } = t;
        s = j, M && ("string" == typeof s || "number" == typeof s) && (s = (0, n.jsx)("a", {
            children: s
        }));
        let I = o.default.useContext(c.AppRouterContext),
            U = !1 !== k,
            L = !1 !== k ? null === (r = k) || "auto" === r ? h.FetchStrategy.PPR : h.FetchStrategy.Full : h.FetchStrategy.PPR,
            {
                href: R,
                as: D
            } = o.default.useMemo(() => {
                let e = g(w);
                return {
                    href: e,
                    as: v ? g(v) : e
                }
            }, [w, v]);
        if (M) {
            if (s ? .$$typeof === Symbol.for("react.lazy")) throw Object.defineProperty(Error("`<Link legacyBehavior>` received a direct child that is either a Server Component, or JSX that was loaded with React.lazy(). This is not supported. Either remove legacyBehavior, or make the direct child a Client Component that renders the Link's `<a>` tag."), "__NEXT_ERROR_CODE", {
                value: "E863",
                enumerable: !1,
                configurable: !0
            });
            i = o.default.Children.only(s)
        }
        let $ = M ? i && "object" == typeof i && i.ref : T,
            B = o.default.useCallback(e => (null !== I && (b.current = (0, m.mountLinkInstance)(e, R, I, L, U, x)), () => {
                b.current && ((0, m.unmountLinkForCurrentNavigation)(b.current), b.current = null), (0, m.unmountPrefetchableInstance)(e)
            }), [U, R, I, L, x]),
            W = {
                ref: (0, d.useMergedRef)(B, $),
                onClick(t) {
                    M || "function" != typeof _ || _(t), M && i.props && "function" == typeof i.props.onClick && i.props.onClick(t), !I || t.defaultPrevented || function(t, r, s, i, a, n, l) {
                        if ("undefined" != typeof window) {
                            let c, {
                                nodeName: d
                            } = t.currentTarget;
                            if ("A" === d.toUpperCase() && ((c = t.currentTarget.getAttribute("target")) && "_self" !== c || t.metaKey || t.ctrlKey || t.shiftKey || t.altKey || t.nativeEvent && 2 === t.nativeEvent.which) || t.currentTarget.hasAttribute("download")) return;
                            if (!(0, f.isLocalURL)(r)) {
                                a && (t.preventDefault(), location.replace(r));
                                return
                            }
                            if (t.preventDefault(), l) {
                                let e = !1;
                                if (l({
                                        preventDefault: () => {
                                            e = !0
                                        }
                                    }), e) return
                            }
                            let {
                                dispatchNavigateAction: u
                            } = e.r(99781);
                            o.default.startTransition(() => {
                                u(s || r, a ? "replace" : "push", n ? ? !0, i.current)
                            })
                        }
                    }(t, R, D, b, C, P, O)
                },
                onMouseEnter(e) {
                    M || "function" != typeof E || E(e), M && i.props && "function" == typeof i.props.onMouseEnter && i.props.onMouseEnter(e), I && U && (0, m.onNavigationIntent)(e.currentTarget, !0 === F)
                },
                onTouchStart: function(e) {
                    M || "function" != typeof z || z(e), M && i.props && "function" == typeof i.props.onTouchStart && i.props.onTouchStart(e), I && U && (0, m.onNavigationIntent)(e.currentTarget, !0 === F)
                }
            };
        return (0, u.isAbsoluteUrl)(D) ? W.href = D : M && !N && ("a" !== i.type || "href" in i.props) || (W.href = (0, p.addBasePath)(D)), a = M ? o.default.cloneElement(i, W) : (0, n.jsx)("a", { ...A,
            ...W,
            children: s
        }), (0, n.jsx)(y.Provider, {
            value: l,
            children: a
        })
    }
    e.r(84508);
    let y = (0, o.createContext)(m.IDLE_LINK_STATUS),
        b = () => (0, o.useContext)(y);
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
        s = (...e) => e.filter((e, t, r) => !!e && "" !== e.trim() && r.indexOf(e) === t).join(" ").trim();
    var i = {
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
    let a = (0, t.forwardRef)(({
            color: e = "currentColor",
            size: r = 24,
            strokeWidth: a = 2,
            absoluteStrokeWidth: n,
            className: o = "",
            children: l,
            iconNode: c,
            ...d
        }, u) => (0, t.createElement)("svg", {
            ref: u,
            ...i,
            width: r,
            height: r,
            stroke: e,
            strokeWidth: n ? 24 * Number(a) / Number(r) : a,
            className: s("lucide", o),
            ...!l && !(e => {
                for (let t in e)
                    if (t.startsWith("aria-") || "role" === t || "title" === t) return !0
            })(d) && {
                "aria-hidden": "true"
            },
            ...d
        }, [...c.map(([e, r]) => (0, t.createElement)(e, r)), ...Array.isArray(l) ? l : [l]])),
        n = (e, i) => {
            let n = (0, t.forwardRef)(({
                className: n,
                ...o
            }, l) => (0, t.createElement)(a, {
                ref: l,
                iconNode: i,
                className: s(`lucide-${r(e).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`, `lucide-${e}`, n),
                ...o
            }));
            return n.displayName = r(e), n
        };
    e.s(["default", () => n], 75254)
}, 37465, e => {
    "use strict";
    var t = e.i(43476),
        r = e.i(71645),
        s = e.i(75254);
    let i = (0, s.default)("menu", [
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
        a = (0, s.default)("x", [
            ["path", {
                d: "M18 6 6 18",
                key: "1bl5f8"
            }],
            ["path", {
                d: "m6 6 12 12",
                key: "d8bk6v"
            }]
        ]);
    var n = e.i(22016);

    function o() {
        let [e, s] = (0, r.useState)(!1);
        return (0, t.jsxs)("nav", {
            className: "relative flex justify-center items-center py-6 bg-transparent",
            style: {
                fontFamily: "Matter"
            },
            children: [(0, t.jsxs)("div", {
                className: "hidden md:grid grid-cols-3 items-center rounded-full px-12 py-4 border border-gray-200 min-w-[700px] bg-white",
                children: [(0, t.jsxs)("div", {
                    className: "flex justify-center space-x-12",
                    children: [(0, t.jsx)(n.default, {
                        href: "/prebuilt",
                        className: "hover:text-blue-600 font-medium",
                        children: "Prebuilt"
                    }), (0, t.jsx)(n.default, {
                        href: "/customized",
                        className: "hover:text-blue-600 font-medium",
                        children: "Customized"
                    })]
                }), (0, t.jsx)("div", {
                    className: "flex justify-center",
                    children: (0, t.jsx)(n.default, {
                        href: "/",
                        children: (0, t.jsx)("img", {
                            src: "/logo.png",
                            alt: "Future Desks Logo",
                            className: "h-12 w-auto"
                        })
                    })
                }), (0, t.jsxs)("div", {
                    className: "flex justify-center space-x-12",
                    children: [(0, t.jsx)(n.default, {
                        href: "/about-us",
                        className: "hover:text-blue-600 font-medium",
                        children: "About Us"
                    }), (0, t.jsx)(n.default, {
                        href: "/contact",
                        className: "hover:text-blue-600 font-medium",
                        children: "Contact Us"
                    })]
                })]
            }), (0, t.jsxs)("div", {
                className: "flex md:hidden w-[90%] justify-between items-center px-6 py-3 border border-gray-200 rounded-full bg-white z-50",
                children: [(0, t.jsx)(n.default, {
                    href: "/",
                    children: (0, t.jsx)("img", {
                        src: "/logo.png",
                        alt: "Future Desks Logo",
                        className: "h-8 w-auto"
                    })
                }), (0, t.jsx)("button", {
                    onClick: () => s(e => !e),
                    children: e ? (0, t.jsx)(a, {
                        size: 28
                    }) : (0, t.jsx)(i, {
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
                children: [(0, t.jsx)(n.default, {
                    href: "/prebuilt",
                    onClick: () => s(!1),
                    className: "hover:text-blue-600 font-medium",
                    children: "Prebuilt"
                }), (0, t.jsx)(n.default, {
                    href: "/customized",
                    onClick: () => s(!1),
                    className: "hover:text-blue-600 font-medium",
                    children: "Customized"
                }), (0, t.jsx)(n.default, {
                    href: "/about-us",
                    onClick: () => s(!1),
                    className: "hover:text-blue-600 font-medium",
                    children: "About Us"
                }), (0, t.jsx)(n.default, {
                    href: "/contact",
                    onClick: () => s(!1),
                    className: "hover:text-blue-600 font-medium",
                    children: "Contact Us"
                })]
            })]
        })
    }
    e.s(["default", () => o], 37465)
}, 78462, e => {
    "use strict";
    var t = e.i(43476),
        r = e.i(22016);

    function s() {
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
    e.s(["default", () => s])
}, 66359, e => {
    "use strict";
    var t = e.i(43476);

    function r() {
        return (0, t.jsx)("section", {
            className: " flex flex-1  items-start md:items-center  justify-start md:justify-center  text-center px-4 sm:px-6  pt-12 sm:pt-14 md:pt-0 h-[70vh] sm:h-[75vh] md:h-screen ",
            children: (0, t.jsxs)("div", {
                className: "w-full",
                children: [(0, t.jsxs)("h1", {
                    className: " text-3xl sm:text-4xl md:text-6xl lg:text-7xl  text-gray-900 leading-snug sm:leading-tight ",
                    style: {
                        fontFamily: "Matter",
                        fontWeight: "500"
                    },
                    children: ["Customized Development  ", (0, t.jsx)("br", {}), " From Scratch"]
                }), (0, t.jsx)("p", {
                    className: " mt-4 sm:mt-6  text-sm sm:text-base md:text-lg  text-gray-500/60  max-w-md sm:max-w-xl md:max-w-2xl mx-auto font-poppins ",
                    children: "We transform your unique ideas into powerful, scalable applications. Our team crafts tailor-made software solutions designed specifically for your business needs, from the first line of code to the final launch."
                })]
            })
        })
    }
    e.s(["default", () => r])
}, 22159, e => {
    "use strict";
    var t = e.i(43476),
        r = e.i(71645),
        s = e.i(46932),
        i = e.i(22016);
    let a = [{
            id: 1,
            title: "MinitPe: Food Taxi and Grocery",
            link: "https://play.google.com/store/apps/details?id=com.ghiniba.customer&pcampaignid=web_share",
            desc: ["One-stop super app: food, grocery, rides & more in minutes.", "Instant-taxi, courier & parcel booking with real-time tracking.", "Farm-fresh produce, organic essentials & zero-waste marketplace.", "Integrated mobile checkout for seamless shopping & quick payments."],
            image: "/customized/app1.png"
        }, {
            id: 2,
            title: "Threadclothes Women's Fashion",
            link: "https://play.google.com/store/apps/details?id=com.threadclothes.android&pcampaignid=web_share",
            desc: ["Trendy women’s fashion app with 1000+ styles and daily flat 30–60% deals.", "Supports a wide range of sizes and intuitive search by colour, pattern, or look.", "Free shipping & 7-day exchange/returns plus secure multiple payment options.", "Personalized lookbooks & style-remount features provide fresh outfit ideas daily."],
            image: "/customized/app2.png"
        }, {
            id: 3,
            title: "Uoons Electronics Shopping App",
            link: "https://play.google.com/store/apps/details?id=com.uoons.india&pcampaignid=web_share",
            desc: ["Offers wholesaler-priced electronics starting from ₹49 for brand-heavy shopping.", "Supports Cash on Delivery, No-Cost EMI and multiple UPI/wallet payment options.", "Fast shipping on orders above ₹499 and a 7-day return/refund policy.", "Multi-store range: mobiles, gaming consoles, smart gadgets and more under one roof."],
            image: "/customized/app3.png"
        }, {
            id: 4,
            title: "Women Plus by Monika",
            link: "https://play.google.com/store/apps/details?id=com.womenplusindia&pcampaignid=web_share",
            desc: ["Size-inclusive fashion app with sizes from S to 10XL for every body type.", "360° product views + fabric and style info for confident online browsing.", "Filters by collection, colour, fabric, size & discount for streamlined shopping.", "Ships within 24 hrs, offers worldwide delivery, free shipping in India."],
            image: "/customized/app4.png"
        }, {
            id: 6,
            title: "Twinleaves: Grocery App",
            link: "https://play.google.com/store/apps/details?id=com.twinleaves&pcampaignid=web_share",
            desc: ["Everyday grocery and essentials delivered fast in your city.", "Clean interface with categories for staples, produce, snacks & more.", "Discount offers and in-app wallet credits for repeat shoppers.", "Multi-store range: mobiles, gaming consoles, smart gadgets and more under one roof."],
            image: "/customized/app6.png"
        }, {
            id: 7,
            title: "Assam board books",
            link: "https://play.google.com/store/apps/details?id=assamboardbooks.com&pcampaignid=web_share",
            desc: ["Full textbooks & solutions for Classes 1-12 in Assamese & English medium.", "Includes past year papers, model answers & downloadable PDFs for offline use.", "Smart reader with zoom, night-mode and easy search for chapters & topics.", "Designed for Board of Secondary Education, Assam & Assam Higher Secondary Education Council syllabus prep."],
            image: "/customized/app7.png"
        }, {
            id: 8,
            title: "Reeta Fashion- Online Shopping",
            link: "https://play.google.com/store/apps/details?id=com.reetafashion&pcampaignid=web_share",
            desc: ["Browse & buy ethnic wear, kurtis & men’s fashion in one sleek app.", "Free shipping on first order + exclusive app-only discounts and offers.", "Easy 7-day exchange and return process for hassle-free shopping.", "Secure payments: UPI, COD, EMI options supported for all users."],
            image: "/customized/app8.png"
        }, {
            id: 9,
            title: "Tracks by Truckoom",
            link: "https://apps.apple.com/in/app/tracks-by-truckoom/id1608130603",
            desc: ["Real-time GPS tracking for fleets: view location, speed, history easily.", "Alerts for geofence events, overspeed, harsh braking and vehicle maintenance.", "Dashboard reports, driver assignment & documentation tracking for fleet control.", "Designed for logistics, transit & construction fleets with multilingual support."],
            image: "/customized/app9.png"
        }, {
            id: 10,
            title: "Mahesh Mansarovar",
            link: "https://play.google.com/store/apps/details?id=com.mansarovar.user",
            desc: ["Browse full vegetarian menu from Mahesh’s Mansarovar including North + South Indian dishes.", "Order app-exclusive combos & sweets with live tracking for delivery.", "Secure payments: UPI, cards, wallets or COD supported.", "Introduced by Futuredesks Services for a seamless food-ordering experience."],
            image: "/customized/app10.png"
        }],
        n = {
            hidden: {
                opacity: 0,
                y: 12
            },
            visible: {
                opacity: 1,
                y: 0,
                transition: {
                    duration: .28,
                    ease: "easeOut"
                }
            }
        };

    function o() {
        return (0, t.jsx)("section", {
            className: "mt-16 w-full max-w-7xl mx-auto px-6 md:px-12 space-y-16 font-poppins",
            children: a.map((e, r) => (0, t.jsxs)(s.motion.div, {
                className: "grid md:grid-cols-2 gap-12 items-center px-2 md:px-6 will-change-transform",
                initial: "hidden",
                animate: "visible",
                variants: n,
                children: [(0, t.jsx)("div", {
                    className: `flex justify-center p-6 rounded-2xl bg-gray-100 shadow-md ${r%2!=0?"md:order-2":"md:order-1"}`,
                    children: (0, t.jsx)(s.motion.img, {
                        src: e.image,
                        alt: e.title,
                        loading: "lazy",
                        className: "rounded-xl w-[90%] max-w-md",
                        whileHover: {
                            scale: 1.03
                        },
                        transition: {
                            duration: .18
                        },
                        style: {
                            willChange: "transform"
                        }
                    })
                }), (0, t.jsxs)("div", {
                    className: `rounded-xl text-left ${r%2!=0?"md:order-1":"md:order-2"}`,
                    children: [(0, t.jsx)("h3", {
                        className: "text-2xl md:text-3xl text-gray-900 mb-6 text-center md:text-left font-medium",
                        style: {
                            fontFamily: "Matter"
                        },
                        children: e.title
                    }), (0, t.jsx)("ul", {
                        className: "space-y-2 mb-6",
                        children: e.desc.map((e, r) => (0, t.jsxs)("li", {
                            className: "flex items-start gap-3 text-gray-600 text-base md:text-lg",
                            children: [(0, t.jsx)("span", {
                                className: "flex-shrink-0 w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-sm font-semibold text-gray-900",
                                children: String(r + 1).padStart(2, "0")
                            }), (0, t.jsx)("p", {
                                className: "flex-1",
                                children: e
                            })]
                        }, r))
                    }), (0, t.jsx)(i.default, {
                        href: e.link,
                        target: "_blank",
                        children: (0, t.jsx)(s.motion.button, {
                            whileHover: {
                                scale: 1.03
                            },
                            whileTap: {
                                scale: .96
                            },
                            className: "px-6 py-2 bg-black text-white rounded-xl shadow-md hover:shadow-lg transition-transform",
                            style: {
                                fontFamily: "Matter"
                            },
                            transition: {
                                duration: .12
                            },
                            children: "View App"
                        })
                    })]
                })]
            }, e.id))
        })
    }
    let l = [{
            id: 1,
            title: "Lal Sweets Ecom Website",
            link: "https://www.lalsweets.com/",
            desc: ["Modern sweets store with responsive design for smooth shopping.", "Category-wise sweets, snacks, and festive combo listings.", "Quick checkout with discounts and first-order offers.", "SEO-friendly structure with dynamic product showcase."],
            image: "/customized/project1.png"
        }, {
            id: 2,
            title: "Kirtilals : Luxury Website",
            link: "https://www.kirtilals.com/",
            desc: ["Premium diamond-jewellery store with elegant UX for luxury buyers.", "1,500+ certified designs neatly organised for quick browsing.", "Integrated filters (metal type, gemstone, price) to refine search fast.", "Mobile-first responsive checkout designed to boost conversions on smaller devices."],
            image: "/customized/project2.png"
        }, {
            id: 3,
            title: "Tradescribe: Trading Platform",
            link: "https://tradescribe.in/",
            desc: ["Built a sleek journaling platform for tracking trades with AI-backed analytics.", "Enabled seamless CSV/broker upload to sync trading activity in real time.", "Designed interactive dashboards showing win rate, profit/loss & strategy insights.", "Created mobile-friendly UI optimised for Indian traders and multi‐broker support."],
            image: "/customized/project3.png"
        }, {
            id: 4,
            title: "Murzban: Clothing Luxury",
            link: "https://murzban.in/",
            desc: ["Modern online store for curated men’s & women’s designer fashion.", "Clear category hierarchy: women’s designers, men’s labels, accessories.", "“Just In” and “Bestsellers” sections boost visibility of new arrivals.", "Free shipping & global delivery emphasised for premium shopping experience."],
            image: "/customized/project4.png"
        }, {
            id: 5,
            title: "Greenfeels: Sustainable Ecom",
            link: "https://greenfeels.in/",
            desc: ["Curated eco-friendly essentials in a clean responsive design for conscious shoppers.", "Highlighted plastic-free, vegan and zero-waste collections in clear category layout.", "Built to optimise mobile checkout and promote sustainable living with ease.", "Designed with SEO-friendly structure and fast load to target green-focused audiences."],
            image: "/customized/project5.png"
        }, {
            id: 6,
            title: "Momentz",
            link: "https://momentz.in/",
            desc: ["Curated luxury gifts and premium home décor in a sleek online storefront.", "Silver-plated gifts, god idols and bar accessories neatly categorised for easy browsing.", "Eye-catching visuals and intuitive filters enhance the shopping experience.", "Mobile-optimised checkout with fast delivery builds trust and boosts conversions."],
            image: "/customized/project6.png"
        }, {
            id: 7,
            title: "Street9",
            link: "http://street9.com/",
            desc: ["Trend-driven women’s apparel & accessories platform with intuitive navigation.", "++70% off sale banners and quick-buy options placed front-and-centre.", "Clean category filters for tops, dresses, ethnic wear, bags & more.", "Free shipping, COD and easy return boosts conversion and trust."],
            image: "/customized/project7.png"
        }, {
            id: 8,
            title: "Plutoze",
            link: "https://www.plutope.io/",
            desc: ["Non-custodial multi-chain wallet giving users full control of their crypto.", "Crypto-to-fiat debit card accepted globally with up to 3.5 % crypto back.", "Instant swap & send features across major chains with simplified UX.", "Developed with mobile-first design and optimized for global crypto usage."],
            image: "/customized/project8.png"
        }, {
            id: 9,
            title: "Farm Fresh Co.",
            link: "https://farmfres.co/",
            desc: ["Millet-based brand with fresh, sustainable foods for modern lifestyles.", "Clean responsive design showcasing collections like premixes and healthy snacks.", "Emphasised eco-friendly credentials and age-old grain goodness.", "Mobile-optimised checkout and clear brand mission build trust and conversions."],
            image: "/customized/project9.png"
        }, {
            id: 10,
            title: "Daily Objects",
            link: "https://www.dailyobjects.com/",
            desc: ["Offers stylish phone cases, laptop sleeves & lifestyle accessories in a sleek layout.", "Minimalist design-first branding appeals to modern, design-savvy audiences.", "Mobile-optimized shopping with trendy filters and quick-view product cards.", "Global shipping support and designer collabs enhance brand premium positioning."],
            image: "/customized/project10.png"
        }],
        c = {
            hidden: {
                opacity: 0,
                y: 40
            },
            visible: e => ({
                opacity: 1,
                y: 0,
                transition: {
                    delay: .1 * e,
                    duration: .3,
                    ease: "easeOut"
                }
            })
        };

    function d() {
        let [e, a] = (0, r.useState)("websites");
        return (0, t.jsxs)("div", {
            className: "w-full flex flex-col items-center text-center my-12 px-6 font-poppins",
            children: [(0, t.jsx)(s.motion.div, {
                initial: {
                    opacity: 0,
                    y: -20
                },
                whileInView: {
                    opacity: 1,
                    y: 0
                },
                transition: {
                    duration: .5
                },
                className: "px-6 py-2 bg-white shadow-md rounded-full text-gray-600 text-sm font-medium",
                style: {
                    fontFamily: "Matter"
                },
                children: "Projects"
            }), (0, t.jsx)(s.motion.h2, {
                initial: {
                    opacity: 0,
                    y: -20
                },
                whileInView: {
                    opacity: 1,
                    y: 0
                },
                transition: {
                    duration: .6,
                    delay: .2
                },
                className: "mt-6 text-center font-[Matter] text-gray-900",
                style: {
                    fontFamily: "Matter",
                    fontWeight: 400,
                    fontStyle: "normal",
                    fontSize: "44px",
                    lineHeight: "120%",
                    letterSpacing: "-0.28px",
                    verticalAlign: "middle"
                },
                children: "Our Top Projects"
            }), (0, t.jsxs)("div", {
                className: "flex justify-center gap-3 mt-8",
                style: {
                    fontFamily: "Matter"
                },
                children: [(0, t.jsx)("button", {
                    onClick: () => a("websites"),
                    className: `px-6 py-2 rounded-xl transition-all duration-300 transform
      ${"websites"===e?"bg-black text-white shadow-[0_4px_10px_rgba(0,0,0,0.3)] -translate-y-0.5":"bg-white text-gray-700 shadow-[0_2px_6px_rgba(0,0,0,0.1)] hover:shadow-[0_4px_10px_rgba(0,0,0,0.15)] hover:-translate-y-0.5"}`,
                    children: "Websites"
                }), (0, t.jsx)("button", {
                    onClick: () => a("applications"),
                    className: `px-6 py-2 rounded-xl transition-all duration-300 transform
      ${"applications"===e?"bg-black text-white shadow-[0_4px_10px_rgba(0,0,0,0.3)] -translate-y-0.5":"bg-white text-gray-700 shadow-[0_2px_6px_rgba(0,0,0,0.1)] hover:shadow-[0_4px_10px_rgba(0,0,0,0.15)] hover:-translate-y-0.5"}`,
                    children: "Applications"
                })]
            }), "websites" === e && (0, t.jsx)("section", {
                className: "mt-16 w-full max-w-7xl mx-auto px-6 md:px-12 space-y-20",
                children: l.map((e, r) => (0, t.jsxs)(s.motion.div, {
                    className: "grid md:grid-cols-2 gap-12 items-center px-2 md:px-6",
                    variants: c,
                    initial: "hidden",
                    whileInView: "visible",
                    viewport: {
                        once: !0
                    },
                    children: [(0, t.jsx)("div", {
                        className: `flex justify-center p-4 rounded-2xl bg-gray-100 shadow-md ${r%2!=0?"md:order-2":"md:order-1"}`,
                        children: (0, t.jsx)("img", {
                            src: e.image,
                            alt: e.title,
                            className: "rounded-xl w-[90%] max-w-md"
                        })
                    }), (0, t.jsxs)("div", {
                        className: `rounded-xl text-left ${r%2!=0?"md:order-1":"md:order-2"}`,
                        children: [(0, t.jsx)("h3", {
                            className: "text-2xl md:text-3xl text-gray-900 mb-6 text-center md:text-left font-medium",
                            style: {
                                fontFamily: "Matter"
                            },
                            children: e.title
                        }), (0, t.jsx)("ul", {
                            className: "space-y-2 mb-6",
                            children: e.desc.map((e, r) => (0, t.jsxs)("li", {
                                className: "flex items-start gap-3 text-gray-600 text-base md:text-lg",
                                children: [(0, t.jsx)("span", {
                                    className: "flex-shrink-0 w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-sm font-semibold text-gray-900",
                                    children: String(r + 1).padStart(2, "0")
                                }), (0, t.jsx)("p", {
                                    className: "flex-1",
                                    children: e
                                })]
                            }, r))
                        }), (0, t.jsx)(i.default, {
                            href: e.link,
                            target: "_blank",
                            children: (0, t.jsx)(s.motion.button, {
                                whileHover: {
                                    scale: 1.03
                                },
                                whileTap: {
                                    scale: .96
                                },
                                className: "px-6 py-2 bg-black text-white rounded-xl shadow-md",
                                style: {
                                    fontFamily: "Matter"
                                },
                                children: "View Website"
                            })
                        })]
                    })]
                }, e.id))
            }), "applications" === e && (0, t.jsx)(o, {})]
        })
    }
    e.s(["default", () => d], 22159)
}]);