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
            return n
        },
        urlQueryToSearchParams: function() {
            return i
        }
    };
    for (var s in a) Object.defineProperty(r, s, {
        enumerable: !0,
        get: a[s]
    });

    function n(e) {
        let t = {};
        for (let [r, a] of e.entries()) {
            let e = t[r];
            void 0 === e ? t[r] = a : Array.isArray(e) ? e.push(a) : t[r] = [e, a]
        }
        return t
    }

    function l(e) {
        return "string" == typeof e ? e : ("number" != typeof e || isNaN(e)) && "boolean" != typeof e ? "" : String(e)
    }

    function i(e) {
        let t = new URLSearchParams;
        for (let [r, a] of Object.entries(e))
            if (Array.isArray(a))
                for (let e of a) t.append(r, l(e));
            else t.set(r, l(a));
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
            return i
        },
        formatWithValidation: function() {
            return c
        },
        urlObjectKeys: function() {
            return o
        }
    };
    for (var s in a) Object.defineProperty(r, s, {
        enumerable: !0,
        get: a[s]
    });
    let n = e.r(90809)._(e.r(98183)),
        l = /https?|ftp|gopher|file/;

    function i(e) {
        let {
            auth: t,
            hostname: r
        } = e, a = e.protocol || "", s = e.pathname || "", i = e.hash || "", o = e.query || "", c = !1;
        t = t ? encodeURIComponent(t).replace(/%3A/i, ":") + "@" : "", e.host ? c = t + e.host : r && (c = t + (~r.indexOf(":") ? `[${r}]` : r), e.port && (c += ":" + e.port)), o && "object" == typeof o && (o = String(n.urlQueryToSearchParams(o)));
        let d = e.search || o && `?${o}` || "";
        return a && !a.endsWith(":") && (a += ":"), e.slashes || (!a || l.test(a)) && !1 !== c ? (c = "//" + (c || ""), s && "/" !== s[0] && (s = "/" + s)) : c || (c = ""), i && "#" !== i[0] && (i = "#" + i), d && "?" !== d[0] && (d = "?" + d), s = s.replace(/[?#]/g, encodeURIComponent), d = d.replace("#", "%23"), `${a}${c}${s}${d}${i}`
    }
    let o = ["auth", "hash", "host", "hostname", "href", "path", "pathname", "port", "protocol", "query", "search", "slashes"];

    function c(e) {
        return i(e)
    }
}, 18967, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    });
    var a = {
        DecodeError: function() {
            return g
        },
        MiddlewareNotFoundError: function() {
            return v
        },
        MissingStaticPage: function() {
            return j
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
            return x
        },
        WEB_VITALS: function() {
            return n
        },
        execOnce: function() {
            return l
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
            return w
        }
    };
    for (var s in a) Object.defineProperty(r, s, {
        enumerable: !0,
        get: a[s]
    });
    let n = ["CLS", "FCP", "FID", "INP", "LCP", "TTFB"];

    function l(e) {
        let t, r = !1;
        return (...a) => (r || (r = !0, t = e(...a)), t)
    }
    let i = /^[a-zA-Z][a-zA-Z\d+\-.]*?:/,
        o = e => i.test(e);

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
        let a = await e.getInitialProps(t);
        if (r && m(r)) return a;
        if (!a) throw Object.defineProperty(Error(`"${u(e)}.getInitialProps()" should resolve to an object. But found "${a}" instead.`), "__NEXT_ERROR_CODE", {
            value: "E394",
            enumerable: !1,
            configurable: !0
        });
        return a
    }
    let p = "undefined" != typeof performance,
        x = p && ["mark", "measure", "getEntriesByName"].every(e => "function" == typeof performance[e]);
    class g extends Error {}
    class y extends Error {}
    class b extends Error {
        constructor(e) {
            super(), this.code = "ENOENT", this.name = "PageNotFoundError", this.message = `Cannot find module for page: ${e}`
        }
    }
    class j extends Error {
        constructor(e, t) {
            super(), this.message = `Failed to load static file for page: ${e} ${t}`
        }
    }
    class v extends Error {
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
            return n
        }
    });
    let a = e.r(18967),
        s = e.r(52817);

    function n(e) {
        if (!(0, a.isAbsoluteUrl)(e)) return !0;
        try {
            let t = (0, a.getLocationOrigin)(),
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
            return g
        },
        useLinkStatus: function() {
            return b
        }
    };
    for (var s in a) Object.defineProperty(r, s, {
        enumerable: !0,
        get: a[s]
    });
    let n = e.r(90809),
        l = e.r(43476),
        i = n._(e.r(71645)),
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
        let a, s, n, [o, g] = (0, i.useOptimistic)(f.IDLE_LINK_STATUS),
            b = (0, i.useRef)(null),
            {
                href: j,
                as: v,
                children: w,
                prefetch: N = null,
                passHref: k,
                replace: P,
                shallow: C,
                scroll: S,
                onClick: E,
                onMouseEnter: T,
                onTouchStart: A,
                legacyBehavior: _ = !1,
                onNavigate: O,
                ref: L,
                unstable_dynamicOnHover: M,
                ...R
            } = t;
        a = w, _ && ("string" == typeof a || "number" == typeof a) && (a = (0, l.jsx)("a", {
            children: a
        }));
        let U = i.default.useContext(c.AppRouterContext),
            F = !1 !== N,
            I = !1 !== N ? null === (r = N) || "auto" === r ? p.FetchStrategy.PPR : p.FetchStrategy.Full : p.FetchStrategy.PPR,
            {
                href: z,
                as: D
            } = i.default.useMemo(() => {
                let e = x(j);
                return {
                    href: e,
                    as: v ? x(v) : e
                }
            }, [j, v]);
        if (_) {
            if (a ? .$$typeof === Symbol.for("react.lazy")) throw Object.defineProperty(Error("`<Link legacyBehavior>` received a direct child that is either a Server Component, or JSX that was loaded with React.lazy(). This is not supported. Either remove legacyBehavior, or make the direct child a Client Component that renders the Link's `<a>` tag."), "__NEXT_ERROR_CODE", {
                value: "E863",
                enumerable: !1,
                configurable: !0
            });
            s = i.default.Children.only(a)
        }
        let $ = _ ? s && "object" == typeof s && s.ref : L,
            q = i.default.useCallback(e => (null !== U && (b.current = (0, f.mountLinkInstance)(e, z, U, I, F, g)), () => {
                b.current && ((0, f.unmountLinkForCurrentNavigation)(b.current), b.current = null), (0, f.unmountPrefetchableInstance)(e)
            }), [F, z, U, I, g]),
            B = {
                ref: (0, d.useMergedRef)(q, $),
                onClick(t) {
                    _ || "function" != typeof E || E(t), _ && s.props && "function" == typeof s.props.onClick && s.props.onClick(t), !U || t.defaultPrevented || function(t, r, a, s, n, l, o) {
                        if ("undefined" != typeof window) {
                            let c, {
                                nodeName: d
                            } = t.currentTarget;
                            if ("A" === d.toUpperCase() && ((c = t.currentTarget.getAttribute("target")) && "_self" !== c || t.metaKey || t.ctrlKey || t.shiftKey || t.altKey || t.nativeEvent && 2 === t.nativeEvent.which) || t.currentTarget.hasAttribute("download")) return;
                            if (!(0, h.isLocalURL)(r)) {
                                n && (t.preventDefault(), location.replace(r));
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
                            i.default.startTransition(() => {
                                u(a || r, n ? "replace" : "push", l ? ? !0, s.current)
                            })
                        }
                    }(t, z, D, b, P, S, O)
                },
                onMouseEnter(e) {
                    _ || "function" != typeof T || T(e), _ && s.props && "function" == typeof s.props.onMouseEnter && s.props.onMouseEnter(e), U && F && (0, f.onNavigationIntent)(e.currentTarget, !0 === M)
                },
                onTouchStart: function(e) {
                    _ || "function" != typeof A || A(e), _ && s.props && "function" == typeof s.props.onTouchStart && s.props.onTouchStart(e), U && F && (0, f.onNavigationIntent)(e.currentTarget, !0 === M)
                }
            };
        return (0, u.isAbsoluteUrl)(D) ? B.href = D : _ && !k && ("a" !== s.type || "href" in s.props) || (B.href = (0, m.addBasePath)(D)), n = _ ? i.default.cloneElement(s, B) : (0, l.jsx)("a", { ...R,
            ...B,
            children: a
        }), (0, l.jsx)(y.Provider, {
            value: o,
            children: n
        })
    }
    e.r(84508);
    let y = (0, i.createContext)(f.IDLE_LINK_STATUS),
        b = () => (0, i.useContext)(y);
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
    let n = (0, t.forwardRef)(({
            color: e = "currentColor",
            size: r = 24,
            strokeWidth: n = 2,
            absoluteStrokeWidth: l,
            className: i = "",
            children: o,
            iconNode: c,
            ...d
        }, u) => (0, t.createElement)("svg", {
            ref: u,
            ...s,
            width: r,
            height: r,
            stroke: e,
            strokeWidth: l ? 24 * Number(n) / Number(r) : n,
            className: a("lucide", i),
            ...!o && !(e => {
                for (let t in e)
                    if (t.startsWith("aria-") || "role" === t || "title" === t) return !0
            })(d) && {
                "aria-hidden": "true"
            },
            ...d
        }, [...c.map(([e, r]) => (0, t.createElement)(e, r)), ...Array.isArray(o) ? o : [o]])),
        l = (e, s) => {
            let l = (0, t.forwardRef)(({
                className: l,
                ...i
            }, o) => (0, t.createElement)(n, {
                ref: o,
                iconNode: s,
                className: a(`lucide-${r(e).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`, `lucide-${e}`, l),
                ...i
            }));
            return l.displayName = r(e), l
        };
    e.s(["default", () => l], 75254)
}, 37465, e => {
    "use strict";
    var t = e.i(43476),
        r = e.i(71645),
        a = e.i(75254);
    let s = (0, a.default)("menu", [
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
        n = (0, a.default)("x", [
            ["path", {
                d: "M18 6 6 18",
                key: "1bl5f8"
            }],
            ["path", {
                d: "m6 6 12 12",
                key: "d8bk6v"
            }]
        ]);
    var l = e.i(22016);

    function i() {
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
                    children: [(0, t.jsx)(l.default, {
                        href: "/prebuilt",
                        className: "hover:text-blue-600 font-medium",
                        children: "Prebuilt"
                    }), (0, t.jsx)(l.default, {
                        href: "/customized",
                        className: "hover:text-blue-600 font-medium",
                        children: "Customized"
                    })]
                }), (0, t.jsx)("div", {
                    className: "flex justify-center",
                    children: (0, t.jsx)(l.default, {
                        href: "/",
                        children: (0, t.jsx)("img", {
                            src: "/logo.png",
                            alt: "Future Desks Logo",
                            className: "h-12 w-auto"
                        })
                    })
                }), (0, t.jsxs)("div", {
                    className: "flex justify-center space-x-12",
                    children: [(0, t.jsx)(l.default, {
                        href: "/about-us",
                        className: "hover:text-blue-600 font-medium",
                        children: "About Us"
                    }), (0, t.jsx)(l.default, {
                        href: "/contact",
                        className: "hover:text-blue-600 font-medium",
                        children: "Contact Us"
                    })]
                })]
            }), (0, t.jsxs)("div", {
                className: "flex md:hidden w-[90%] justify-between items-center px-6 py-3 border border-gray-200 rounded-full bg-white z-50",
                children: [(0, t.jsx)(l.default, {
                    href: "/",
                    children: (0, t.jsx)("img", {
                        src: "/logo.png",
                        alt: "Future Desks Logo",
                        className: "h-8 w-auto"
                    })
                }), (0, t.jsx)("button", {
                    onClick: () => a(e => !e),
                    children: e ? (0, t.jsx)(n, {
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
                children: [(0, t.jsx)(l.default, {
                    href: "/prebuilt",
                    onClick: () => a(!1),
                    className: "hover:text-blue-600 font-medium",
                    children: "Prebuilt"
                }), (0, t.jsx)(l.default, {
                    href: "/customized",
                    onClick: () => a(!1),
                    className: "hover:text-blue-600 font-medium",
                    children: "Customized"
                }), (0, t.jsx)(l.default, {
                    href: "/about-us",
                    onClick: () => a(!1),
                    className: "hover:text-blue-600 font-medium",
                    children: "About Us"
                }), (0, t.jsx)(l.default, {
                    href: "/contact",
                    onClick: () => a(!1),
                    className: "hover:text-blue-600 font-medium",
                    children: "Contact Us"
                })]
            })]
        })
    }
    e.s(["default", () => i], 37465)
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
}, 23392, e => {
    "use strict";
    var t = e.i(43476);

    function r() {
        return (0, t.jsx)("section", {
            className: " flex flex-1  items-start md:items-center  justify-start md:justify-center  text-center px-4 sm:px-6  pt-12 sm:pt-14 md:pt-0  h-[70vh] sm:h-[75vh] md:h-screen  ",
            children: (0, t.jsxs)("div", {
                className: "w-full",
                children: [(0, t.jsx)("h1", {
                    className: " text-3xl sm:text-4xl md:text-6xl lg:text-7xl  text-gray-900 leading-snug sm:leading-tight ",
                    style: {
                        fontFamily: "Matter",
                        fontWeight: "500"
                    },
                    children: "Contact Us"
                }), (0, t.jsx)("p", {
                    className: " mt-4 sm:mt-6  text-sm sm:text-base md:text-lg  text-gray-500/60  max-w-md sm:max-w-xl md:max-w-2xl mx-auto font-poppins ",
                    children: "From idea to launch, we design and develop tailor-made websites & apps that scale with your business."
                })]
            })
        })
    }
    e.s(["default", () => r])
}, 47200, e => {
    "use strict";
    e.i(47167);
    var t = e.i(43476),
        r = e.i(71645),
        a = e.i(75254);
    let s = (0, a.default)("map-pin", [
            ["path", {
                d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
                key: "1r0f0z"
            }],
            ["circle", {
                cx: "12",
                cy: "10",
                r: "3",
                key: "ilqhr7"
            }]
        ]),
        n = (0, a.default)("mail", [
            ["path", {
                d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",
                key: "132q7q"
            }],
            ["rect", {
                x: "2",
                y: "4",
                width: "20",
                height: "16",
                rx: "2",
                key: "izxlao"
            }]
        ]),
        l = (0, a.default)("phone", [
            ["path", {
                d: "M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",
                key: "9njp5v"
            }]
        ]),
        i = (0, a.default)("user", [
            ["path", {
                d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",
                key: "975kel"
            }],
            ["circle", {
                cx: "12",
                cy: "7",
                r: "4",
                key: "17ys0d"
            }]
        ]),
        o = (0, a.default)("message-square", [
            ["path", {
                d: "M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z",
                key: "18887p"
            }]
        ]),
        c = (0, a.default)("mail-open", [
            ["path", {
                d: "M21.2 8.4c.5.38.8.97.8 1.6v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10a2 2 0 0 1 .8-1.6l8-6a2 2 0 0 1 2.4 0l8 6Z",
                key: "1jhwl8"
            }],
            ["path", {
                d: "m22 10-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 10",
                key: "1qfld7"
            }]
        ]);
    class d {
        constructor(e = 0, t = "Network Error") {
            this.status = e, this.text = t
        }
    }
    let u = {
            origin: "https://api.emailjs.com",
            blockHeadless: !1,
            storageProvider: (() => {
                if ("undefined" != typeof localStorage) return {
                    get: e => Promise.resolve(localStorage.getItem(e)),
                    set: (e, t) => Promise.resolve(localStorage.setItem(e, t)),
                    remove: e => Promise.resolve(localStorage.removeItem(e))
                }
            })()
        },
        m = e => e ? "string" == typeof e ? {
            publicKey: e
        } : "[object Object]" === e.toString() ? e : {} : {},
        f = async (e, t, r = {}) => {
            let a = await fetch(u.origin + e, {
                    method: "POST",
                    headers: r,
                    body: t
                }),
                s = await a.text(),
                n = new d(a.status, s);
            if (a.ok) return n;
            throw n
        },
        h = (e, t, r) => {
            if (!e || "string" != typeof e) throw "The public key is required. Visit https://dashboard.emailjs.com/admin/account";
            if (!t || "string" != typeof t) throw "The service ID is required. Visit https://dashboard.emailjs.com/admin";
            if (!r || "string" != typeof r) throw "The template ID is required. Visit https://dashboard.emailjs.com/admin/templates"
        },
        p = e => e.webdriver || !e.languages || 0 === e.languages.length,
        x = () => new d(451, "Unavailable For Headless Browser"),
        g = (e, t) => {
            let r;
            if (!e.list ? .length || !e.watchVariable) return !1;
            var a = e.list,
                s = e.watchVariable;
            if (!Array.isArray(a)) throw "The BlockList list has to be an array";
            if ("string" != typeof s) throw "The BlockList watchVariable has to be a string";
            let n = (r = e.watchVariable, t instanceof FormData ? t.get(r) : t[r]);
            return "string" == typeof n && e.list.includes(n)
        },
        y = () => new d(403, "Forbidden"),
        b = async (e, t, r) => {
            let a = Number(await r.get(e) || 0);
            return t - Date.now() + a
        },
        j = async (e, t, r) => {
            if (!t.throttle || !r) return !1;
            var a = t.throttle,
                s = t.id;
            if ("number" != typeof a || a < 0) throw "The LimitRate throttle has to be a positive number";
            if (s && "string" != typeof s) throw "The LimitRate ID has to be a non-empty string";
            let n = t.id || e;
            return await b(n, t.throttle, r) > 0 || (await r.set(n, Date.now().toString()), !1)
        },
        v = () => new d(429, "Too Many Requests"),
        w = async (e, t, r, a) => {
            let s = m(a),
                n = s.publicKey || u.publicKey,
                l = s.blockHeadless || u.blockHeadless,
                i = u.storageProvider || s.storageProvider,
                o = { ...u.blockList,
                    ...s.blockList
                },
                c = { ...u.limitRate,
                    ...s.limitRate
                };
            if (l && p(navigator)) return Promise.reject(x());
            let d = "string" == typeof r ? document.querySelector(r) : r;
            h(n, e, t);
            if (!d || "FORM" !== d.nodeName) throw "The 3rd parameter is expected to be the HTML form element or the style selector of the form";
            let b = new FormData(d);
            return g(o, b) ? Promise.reject(y()) : await j(location.pathname, c, i) ? Promise.reject(v()) : (b.append("lib_version", "4.4.1"), b.append("service_id", e), b.append("template_id", t), b.append("user_id", n), f("/api/v1.0/email/send-form", b))
        };

    function N() {
        let e = (0, r.useRef)(),
            [a, d] = (0, r.useState)(!1);
        return (0, t.jsxs)("section", {
            className: "w-full bg-white py-16 px-6 sm:px-10 lg:px-20",
            style: {
                fontFamily: "Matter"
            },
            children: [(0, t.jsxs)("div", {
                className: "max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-start",
                children: [(0, t.jsxs)("div", {
                    className: "flex flex-col justify-center",
                    children: [(0, t.jsx)("p", {
                        className: "text-sm text-gray-500 font-medium mb-2",
                        children: "Contact Form"
                    }), (0, t.jsxs)("h2", {
                        className: "text-3xl sm:text-4xl font-semibold text-gray-900 mb-4 leading-tight",
                        children: ["Have a question? ", (0, t.jsx)("br", {}), " Contact us now"]
                    }), (0, t.jsx)("p", {
                        className: "text-gray-600 leading-relaxed mb-6 max-w-xl font-poppins",
                        children: "Have questions or need assistance? Our friendly team is ready to provide all the info you need — just get in touch."
                    }), (0, t.jsxs)("div", {
                        className: "space-y-5 text-gray-700",
                        children: [(0, t.jsxs)("div", {
                            className: "flex items-start gap-3",
                            children: [(0, t.jsx)("span", {
                                className: "p-2 rounded-full bg-gray-100 text-gray-700",
                                children: (0, t.jsx)(s, {
                                    className: "w-4 h-4"
                                })
                            }), (0, t.jsxs)("div", {
                                children: [(0, t.jsx)("p", {
                                    className: "text-sm font-medium text-gray-900 font-poppins",
                                    children: "343, Sector 12A, Near Canara Bank"
                                }), (0, t.jsx)("p", {
                                    className: "text-sm text-gray-600 font-poppins",
                                    children: "Rajendra Space, Awas Vikas Colony, Sikandra, Agra, UP–282007"
                                })]
                            })]
                        }), (0, t.jsxs)("div", {
                            className: "flex items-start gap-3",
                            children: [(0, t.jsx)("span", {
                                className: "p-2 rounded-full bg-gray-100 text-gray-700",
                                children: (0, t.jsx)(s, {
                                    className: "w-4 h-4"
                                })
                            }), (0, t.jsx)("div", {
                                children: (0, t.jsx)("p", {
                                    className: "text-sm text-gray-900 font-poppins",
                                    children: "Kotdawar, Uttarakhand"
                                })
                            })]
                        }), (0, t.jsxs)("div", {
                            className: "flex items-start gap-3",
                            children: [(0, t.jsx)("span", {
                                className: "p-2 rounded-full bg-gray-100 text-gray-700",
                                children: (0, t.jsx)(n, {
                                    className: "w-4 h-4"
                                })
                            }), (0, t.jsx)("div", {
                                children: (0, t.jsx)("p", {
                                    className: "text-sm text-gray-900 font-poppins",
                                    children: "partnerships@futuredesks.in"
                                })
                            })]
                        }), (0, t.jsxs)("div", {
                            className: "flex items-start gap-3",
                            children: [(0, t.jsx)("span", {
                                className: "p-2 rounded-full bg-gray-100 text-gray-700",
                                children: (0, t.jsx)(l, {
                                    className: "w-4 h-4"
                                })
                            }), (0, t.jsxs)("div", {
                                className: "font-poppins",
                                children: [(0, t.jsx)("a", {
                                    href: "tel:+91 8595669310",
                                    className: "text-sm text-gray-900",
                                    children: "+91 8595669310"
                                }), (0, t.jsx)("br", {}), (0, t.jsx)("a", {
                                    href: "tel:+91 8923612313",
                                    className: "text-sm text-gray-900",
                                    children: "+91 8923612313"
                                })]
                            })]
                        })]
                    })]
                }), (0, t.jsx)("div", {
                    className: "bg-white p-6 sm:p-6 md:p-8 rounded-lg",
                    children: (0, t.jsxs)("form", {
                        ref: e,
                        onSubmit: t => {
                            t.preventDefault(), d(!0), w("service_m7unv4r", "template_a6nkxp8", e.current, {
                                publicKey: "RXb9JhCiw82Q3zPmn"
                            }).then(() => {
                                d(!1), alert("Message sent successfully!"), e.current.reset()
                            }, e => {
                                d(!1), console.error("FAILED...", e.text), alert("Failed to send message. Please try again.")
                            })
                        },
                        className: "space-y-6",
                        children: [(0, t.jsxs)("div", {
                            className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
                            children: [(0, t.jsxs)("div", {
                                className: "relative",
                                children: [(0, t.jsx)("span", {
                                    className: "absolute left-3 top-1/2 -translate-y-1/2 text-gray-400",
                                    children: (0, t.jsx)(i, {
                                        className: "w-4 h-4"
                                    })
                                }), (0, t.jsx)("input", {
                                    type: "text",
                                    name: "name",
                                    required: !0,
                                    placeholder: "Your Name",
                                    "aria-label": "Your Name",
                                    className: "w-full pl-10 pr-4 py-3 rounded-xl bg-neutral-50 placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-black/10 shadow-inner"
                                })]
                            }), (0, t.jsxs)("div", {
                                className: "relative",
                                children: [(0, t.jsx)("span", {
                                    className: "absolute left-3 top-1/2 -translate-y-1/2 text-gray-400",
                                    children: (0, t.jsx)(l, {
                                        className: "w-4 h-4"
                                    })
                                }), (0, t.jsx)("input", {
                                    type: "tel",
                                    name: "phone",
                                    required: !0,
                                    placeholder: "Phone Number",
                                    "aria-label": "Phone Number",
                                    className: "w-full pl-10 pr-4 py-3 rounded-xl bg-neutral-50 placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-black/10 shadow-inner"
                                })]
                            })]
                        }), (0, t.jsxs)("div", {
                            className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
                            children: [(0, t.jsxs)("div", {
                                className: "relative",
                                children: [(0, t.jsx)("span", {
                                    className: "absolute left-3 top-1/2 -translate-y-1/2 text-gray-400",
                                    children: (0, t.jsx)(c, {
                                        className: "w-4 h-4"
                                    })
                                }), (0, t.jsx)("input", {
                                    type: "email",
                                    name: "email",
                                    required: !0,
                                    placeholder: "Email Address",
                                    "aria-label": "Email Address",
                                    className: "w-full pl-10 pr-4 py-3 rounded-xl bg-neutral-50 placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-black/10 shadow-inner"
                                })]
                            }), (0, t.jsxs)("div", {
                                className: "relative",
                                children: [(0, t.jsx)("span", {
                                    className: "absolute left-3 top-1/2 -translate-y-1/2 text-gray-400",
                                    children: (0, t.jsx)(o, {
                                        className: "w-4 h-4"
                                    })
                                }), (0, t.jsx)("input", {
                                    type: "text",
                                    name: "subject",
                                    required: !0,
                                    placeholder: "Subject",
                                    "aria-label": "Subject",
                                    className: "w-full pl-10 pr-4 py-3 rounded-xl bg-neutral-50 placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-black/10 shadow-inner"
                                })]
                            })]
                        }), (0, t.jsxs)("div", {
                            className: "relative",
                            children: [(0, t.jsx)("span", {
                                className: "absolute left-3 top-3 text-gray-400",
                                children: (0, t.jsx)(o, {
                                    className: "w-4 h-4"
                                })
                            }), (0, t.jsx)("textarea", {
                                name: "message",
                                required: !0,
                                rows: 6,
                                placeholder: "Message",
                                "aria-label": "Message",
                                className: "w-full pl-10 pr-4 py-3 rounded-xl bg-neutral-50 placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-black/10 shadow-inner resize-none"
                            })]
                        }), (0, t.jsx)("div", {
                            className: "flex justify-end",
                            children: (0, t.jsx)("button", {
                                type: "submit",
                                disabled: a,
                                className: "inline-flex items-center justify-center px-6 py-3 bg-black text-white rounded-xl shadow-md hover:shadow-lg transition disabled:opacity-70 disabled:cursor-not-allowed",
                                children: a ? "Sending..." : "Send Message"
                            })
                        })]
                    })
                })]
            }), (0, t.jsx)("div", {
                className: "mt-16 rounded-xl overflow-hidden shadow-sm h-[300px] sm:h-[400px]",
                children: (0, t.jsx)("iframe", {
                    title: "Google Map",
                    src: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3559.123722734972!2d77.96537597485362!3d27.1776619507776!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3974776d1b3f15c5%3A0x5a2d4a58c3b9b70!2sAwas%20Vikas%20Colony%2C%20Sikandra%2C%20Agra%2C%20Uttar%20Pradesh%20282007!5e0!3m2!1sen!2sin!4v1697797267911!5m2!1sen!2sin",
                    width: "100%",
                    height: "100%",
                    style: {
                        border: 0
                    },
                    allowFullScreen: "",
                    loading: "lazy",
                    referrerPolicy: "no-referrer-when-downgrade"
                })
            })]
        })
    }
    e.s(["default", () => N], 47200)
}]);