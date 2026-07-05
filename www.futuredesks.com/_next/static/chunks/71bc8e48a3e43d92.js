(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 98183, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    });
    var n = {
        assign: function() {
            return l
        },
        searchParamsToUrlQuery: function() {
            return a
        },
        urlQueryToSearchParams: function() {
            return s
        }
    };
    for (var i in n) Object.defineProperty(r, i, {
        enumerable: !0,
        get: n[i]
    });

    function a(e) {
        let t = {};
        for (let [r, n] of e.entries()) {
            let e = t[r];
            void 0 === e ? t[r] = n : Array.isArray(e) ? e.push(n) : t[r] = [e, n]
        }
        return t
    }

    function o(e) {
        return "string" == typeof e ? e : ("number" != typeof e || isNaN(e)) && "boolean" != typeof e ? "" : String(e)
    }

    function s(e) {
        let t = new URLSearchParams;
        for (let [r, n] of Object.entries(e))
            if (Array.isArray(n))
                for (let e of n) t.append(r, o(e));
            else t.set(r, o(n));
        return t
    }

    function l(e, ...t) {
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
            return s
        },
        formatWithValidation: function() {
            return c
        },
        urlObjectKeys: function() {
            return l
        }
    };
    for (var i in n) Object.defineProperty(r, i, {
        enumerable: !0,
        get: n[i]
    });
    let a = e.r(90809)._(e.r(98183)),
        o = /https?|ftp|gopher|file/;

    function s(e) {
        let {
            auth: t,
            hostname: r
        } = e, n = e.protocol || "", i = e.pathname || "", s = e.hash || "", l = e.query || "", c = !1;
        t = t ? encodeURIComponent(t).replace(/%3A/i, ":") + "@" : "", e.host ? c = t + e.host : r && (c = t + (~r.indexOf(":") ? `[${r}]` : r), e.port && (c += ":" + e.port)), l && "object" == typeof l && (l = String(a.urlQueryToSearchParams(l)));
        let u = e.search || l && `?${l}` || "";
        return n && !n.endsWith(":") && (n += ":"), e.slashes || (!n || o.test(n)) && !1 !== c ? (c = "//" + (c || ""), i && "/" !== i[0] && (i = "/" + i)) : c || (c = ""), s && "#" !== s[0] && (s = "#" + s), u && "?" !== u[0] && (u = "?" + u), i = i.replace(/[?#]/g, encodeURIComponent), u = u.replace("#", "%23"), `${n}${c}${i}${u}${s}`
    }
    let l = ["auth", "hash", "host", "hostname", "href", "path", "pathname", "port", "protocol", "query", "search", "slashes"];

    function c(e) {
        return s(e)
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
            return v
        },
        NormalizeError: function() {
            return y
        },
        PageNotFoundError: function() {
            return b
        },
        SP: function() {
            return m
        },
        ST: function() {
            return x
        },
        WEB_VITALS: function() {
            return a
        },
        execOnce: function() {
            return o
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
            return l
        },
        isResSent: function() {
            return f
        },
        loadGetInitialProps: function() {
            return p
        },
        normalizeRepeatedSlashes: function() {
            return h
        },
        stringifyError: function() {
            return j
        }
    };
    for (var i in n) Object.defineProperty(r, i, {
        enumerable: !0,
        get: n[i]
    });
    let a = ["CLS", "FCP", "FID", "INP", "LCP", "TTFB"];

    function o(e) {
        let t, r = !1;
        return (...n) => (r || (r = !0, t = e(...n)), t)
    }
    let s = /^[a-zA-Z][a-zA-Z\d+\-.]*?:/,
        l = e => s.test(e);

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

    function f(e) {
        return e.finished || e.headersSent
    }

    function h(e) {
        let t = e.split("?");
        return t[0].replace(/\\/g, "/").replace(/\/\/+/g, "/") + (t[1] ? `?${t.slice(1).join("?")}` : "")
    }
    async function p(e, t) {
        let r = t.res || t.ctx && t.ctx.res;
        if (!e.getInitialProps) return t.ctx && t.Component ? {
            pageProps: await p(t.Component, t.ctx)
        } : {};
        let n = await e.getInitialProps(t);
        if (r && f(r)) return n;
        if (!n) throw Object.defineProperty(Error(`"${d(e)}.getInitialProps()" should resolve to an object. But found "${n}" instead.`), "__NEXT_ERROR_CODE", {
            value: "E394",
            enumerable: !1,
            configurable: !0
        });
        return n
    }
    let m = "undefined" != typeof performance,
        x = m && ["mark", "measure", "getEntriesByName"].every(e => "function" == typeof performance[e]);
    class g extends Error {}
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
            return a
        }
    });
    let n = e.r(18967),
        i = e.r(52817);

    function a(e) {
        if (!(0, n.isAbsoluteUrl)(e)) return !0;
        try {
            let t = (0, n.getLocationOrigin)(),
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
            return b
        }
    };
    for (var i in n) Object.defineProperty(r, i, {
        enumerable: !0,
        get: n[i]
    });
    let a = e.r(90809),
        o = e.r(43476),
        s = a._(e.r(71645)),
        l = e.r(95057),
        c = e.r(8372),
        u = e.r(18581),
        d = e.r(18967),
        f = e.r(5550);
    e.r(33525);
    let h = e.r(91949),
        p = e.r(73668),
        m = e.r(65793);

    function x(e) {
        return "string" == typeof e ? e : (0, l.formatUrl)(e)
    }

    function g(t) {
        var r;
        let n, i, a, [l, g] = (0, s.useOptimistic)(h.IDLE_LINK_STATUS),
            b = (0, s.useRef)(null),
            {
                href: v,
                as: w,
                children: j,
                prefetch: N = null,
                passHref: O,
                replace: k,
                shallow: S,
                scroll: C,
                onClick: A,
                onMouseEnter: P,
                onTouchStart: E,
                legacyBehavior: M = !1,
                onNavigate: _,
                ref: I,
                unstable_dynamicOnHover: U,
                ...R
            } = t;
        n = j, M && ("string" == typeof n || "number" == typeof n) && (n = (0, o.jsx)("a", {
            children: n
        }));
        let T = s.default.useContext(c.AppRouterContext),
            $ = !1 !== N,
            L = !1 !== N ? null === (r = N) || "auto" === r ? m.FetchStrategy.PPR : m.FetchStrategy.Full : m.FetchStrategy.PPR,
            {
                href: z,
                as: F
            } = s.default.useMemo(() => {
                let e = x(v);
                return {
                    href: e,
                    as: w ? x(w) : e
                }
            }, [v, w]);
        if (M) {
            if (n ? .$$typeof === Symbol.for("react.lazy")) throw Object.defineProperty(Error("`<Link legacyBehavior>` received a direct child that is either a Server Component, or JSX that was loaded with React.lazy(). This is not supported. Either remove legacyBehavior, or make the direct child a Client Component that renders the Link's `<a>` tag."), "__NEXT_ERROR_CODE", {
                value: "E863",
                enumerable: !1,
                configurable: !0
            });
            i = s.default.Children.only(n)
        }
        let H = M ? i && "object" == typeof i && i.ref : I,
            B = s.default.useCallback(e => (null !== T && (b.current = (0, h.mountLinkInstance)(e, z, T, L, $, g)), () => {
                b.current && ((0, h.unmountLinkForCurrentNavigation)(b.current), b.current = null), (0, h.unmountPrefetchableInstance)(e)
            }), [$, z, T, L, g]),
            D = {
                ref: (0, u.useMergedRef)(B, H),
                onClick(t) {
                    M || "function" != typeof A || A(t), M && i.props && "function" == typeof i.props.onClick && i.props.onClick(t), !T || t.defaultPrevented || function(t, r, n, i, a, o, l) {
                        if ("undefined" != typeof window) {
                            let c, {
                                nodeName: u
                            } = t.currentTarget;
                            if ("A" === u.toUpperCase() && ((c = t.currentTarget.getAttribute("target")) && "_self" !== c || t.metaKey || t.ctrlKey || t.shiftKey || t.altKey || t.nativeEvent && 2 === t.nativeEvent.which) || t.currentTarget.hasAttribute("download")) return;
                            if (!(0, p.isLocalURL)(r)) {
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
                                dispatchNavigateAction: d
                            } = e.r(99781);
                            s.default.startTransition(() => {
                                d(n || r, a ? "replace" : "push", o ? ? !0, i.current)
                            })
                        }
                    }(t, z, F, b, k, C, _)
                },
                onMouseEnter(e) {
                    M || "function" != typeof P || P(e), M && i.props && "function" == typeof i.props.onMouseEnter && i.props.onMouseEnter(e), T && $ && (0, h.onNavigationIntent)(e.currentTarget, !0 === U)
                },
                onTouchStart: function(e) {
                    M || "function" != typeof E || E(e), M && i.props && "function" == typeof i.props.onTouchStart && i.props.onTouchStart(e), T && $ && (0, h.onNavigationIntent)(e.currentTarget, !0 === U)
                }
            };
        return (0, d.isAbsoluteUrl)(F) ? D.href = F : M && !O && ("a" !== i.type || "href" in i.props) || (D.href = (0, f.addBasePath)(F)), a = M ? s.default.cloneElement(i, D) : (0, o.jsx)("a", { ...R,
            ...D,
            children: n
        }), (0, o.jsx)(y.Provider, {
            value: l,
            children: a
        })
    }
    e.r(84508);
    let y = (0, s.createContext)(h.IDLE_LINK_STATUS),
        b = () => (0, s.useContext)(y);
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
            absoluteStrokeWidth: o,
            className: s = "",
            children: l,
            iconNode: c,
            ...u
        }, d) => (0, t.createElement)("svg", {
            ref: d,
            ...i,
            width: r,
            height: r,
            stroke: e,
            strokeWidth: o ? 24 * Number(a) / Number(r) : a,
            className: n("lucide", s),
            ...!l && !(e => {
                for (let t in e)
                    if (t.startsWith("aria-") || "role" === t || "title" === t) return !0
            })(u) && {
                "aria-hidden": "true"
            },
            ...u
        }, [...c.map(([e, r]) => (0, t.createElement)(e, r)), ...Array.isArray(l) ? l : [l]])),
        o = (e, i) => {
            let o = (0, t.forwardRef)(({
                className: o,
                ...s
            }, l) => (0, t.createElement)(a, {
                ref: l,
                iconNode: i,
                className: n(`lucide-${r(e).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`, `lucide-${e}`, o),
                ...s
            }));
            return o.displayName = r(e), o
        };
    e.s(["default", () => o], 75254)
}, 37465, e => {
    "use strict";
    var t = e.i(43476),
        r = e.i(71645),
        n = e.i(75254);
    let i = (0, n.default)("menu", [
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
        a = (0, n.default)("x", [
            ["path", {
                d: "M18 6 6 18",
                key: "1bl5f8"
            }],
            ["path", {
                d: "m6 6 12 12",
                key: "d8bk6v"
            }]
        ]);
    var o = e.i(22016);

    function s() {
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
                    children: [(0, t.jsx)(o.default, {
                        href: "/prebuilt",
                        className: "hover:text-blue-600 font-medium",
                        children: "Prebuilt"
                    }), (0, t.jsx)(o.default, {
                        href: "/customized",
                        className: "hover:text-blue-600 font-medium",
                        children: "Customized"
                    })]
                }), (0, t.jsx)("div", {
                    className: "flex justify-center",
                    children: (0, t.jsx)(o.default, {
                        href: "/",
                        children: (0, t.jsx)("img", {
                            src: "/logo.png",
                            alt: "Future Desks Logo",
                            className: "h-12 w-auto"
                        })
                    })
                }), (0, t.jsxs)("div", {
                    className: "flex justify-center space-x-12",
                    children: [(0, t.jsx)(o.default, {
                        href: "/about-us",
                        className: "hover:text-blue-600 font-medium",
                        children: "About Us"
                    }), (0, t.jsx)(o.default, {
                        href: "/contact",
                        className: "hover:text-blue-600 font-medium",
                        children: "Contact Us"
                    })]
                })]
            }), (0, t.jsxs)("div", {
                className: "flex md:hidden w-[90%] justify-between items-center px-6 py-3 border border-gray-200 rounded-full bg-white z-50",
                children: [(0, t.jsx)(o.default, {
                    href: "/",
                    children: (0, t.jsx)("img", {
                        src: "/logo.png",
                        alt: "Future Desks Logo",
                        className: "h-8 w-auto"
                    })
                }), (0, t.jsx)("button", {
                    onClick: () => n(e => !e),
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
                children: [(0, t.jsx)(o.default, {
                    href: "/prebuilt",
                    onClick: () => n(!1),
                    className: "hover:text-blue-600 font-medium",
                    children: "Prebuilt"
                }), (0, t.jsx)(o.default, {
                    href: "/customized",
                    onClick: () => n(!1),
                    className: "hover:text-blue-600 font-medium",
                    children: "Customized"
                }), (0, t.jsx)(o.default, {
                    href: "/about-us",
                    onClick: () => n(!1),
                    className: "hover:text-blue-600 font-medium",
                    children: "About Us"
                }), (0, t.jsx)(o.default, {
                    href: "/contact",
                    onClick: () => n(!1),
                    className: "hover:text-blue-600 font-medium",
                    children: "Contact Us"
                })]
            })]
        })
    }
    e.s(["default", () => s], 37465)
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
        i = [, , , , ].fill(String.fromCodePoint(n[0])).join("");

    function a(e, t, r = "auto") {
        let o;
        return !0 === r || "auto" === r && (!(!Number.isNaN(Number(e)) || /[a-z]/i.test(e) && !/\d+(?:[-:\/]\d+){2}(?:T\d+(?:[-:\/]\d+){1,2}(\.\d+)?Z?)?/.test(e)) && Date.parse(e) || function(e) {
            try {
                new URL(e, e.startsWith("/") ? "https://acme.com" : void 0)
            } catch {
                return !1
            }
            return !0
        }(e)) ? e : `${e}${o=JSON.stringify(t),`${i}${Array.from(o).map(e=>{let t=e.charCodeAt(0);if(t>255)throw Error(`Only ASCII edit info can be encoded. Error attempting to encode ${o} on character ${e} (${t})`);return Array.from(t.toString(4).padStart(4,"0")).map(e=>String.fromCodePoint(n[e])).join("")}).join("")}`}`
    }
    Object.fromEntries(Object.entries(n).map(e => e.reverse())), Object.fromEntries(Object.entries(r).map(e => e.reverse()));
    var o = `${Object.values(r).map(e=>`\\u{${e.toString(16)}}`).join("")}`,
        s = RegExp(`[${o}]{4,}`, "gu");

    function l(e) {
        var t, r;
        return e && JSON.parse({
            cleaned: (t = JSON.stringify(e)).replace(s, ""),
            encoded: (null == (r = t.match(s)) ? void 0 : r[0]) || ""
        }.cleaned)
    }
    e.s(["C", () => a, "isRecord", () => t, "stegaClean", () => l])
}, 45614, e => {
    "use strict";
    var t = e.i(43476),
        r = e.i(71645),
        n = e.i(80401),
        i = e.i(75254);
    let a = (0, i.default)("play", [
            ["path", {
                d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",
                key: "10ikf1"
            }]
        ]),
        o = (0, i.default)("volume-2", [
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
        s = (0, i.default)("volume-x", [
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
    var l = e.i(18416);

    function c() {
        let [e, i] = (0, r.useState)([]), [a, o] = (0, r.useState)(0), s = (0, r.useRef)(null);
        return (0, r.useEffect)(() => {
            (async () => {
                try {
                    let e = await l.client.fetch(`*[_type == "bestClient"]{
            _id,
            name,
            title,
            "mediaUrl": media.asset->url,
            "mediaType": media.asset->mimeType
          }`);
                    i(e || [])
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
                    onSwiper: e => s.current = e,
                    onSlideChange: e => o(e.activeIndex),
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
                        children: (0, t.jsx)(u, {
                            client: e
                        })
                    }, e._id))]
                }), (0, t.jsx)("div", {
                    className: "flex items-center justify-center gap-6 mt-10 z-50",
                    children: (0, t.jsx)("div", {
                        className: "md:hidden flex justify-center gap-3",
                        children: e.map((e, r) => (0, t.jsx)("button", {
                            onClick: () => {
                                s.current && s.current.slideTo(r)
                            },
                            className: `h-3 rounded-full transition-all duration-300 ${r===a?"w-8 bg-gray-800":"w-3 bg-gray-300 hover:bg-gray-400"}`,
                            "aria-label": `Go to slide ${r+1}`
                        }, r))
                    })
                })]
            })]
        })
    }

    function u({
        client: e
    }) {
        let n = (0, r.useRef)(null),
            [i, l] = (0, r.useState)(!0),
            c = e.mediaType ? .startsWith("video/");
        return (0, t.jsxs)("div", {
            className: "relative w-full max-w-[230px] rounded-2xl shadow-md bg-black overflow-hidden hover:shadow-2xl transition-all duration-300 group cursor-pointer",
            style: {
                aspectRatio: "9 / 16"
            },
            onMouseEnter: c ? () => {
                n.current && (n.current.muted = i, n.current.play().catch(() => {}))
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
                muted: i,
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
                    children: (0, t.jsx)(a, {
                        size: 14,
                        className: "text-white fill-white"
                    })
                }), (0, t.jsx)("button", {
                    onClick: e => {
                        e.stopPropagation();
                        let t = !i;
                        l(t), n.current && (n.current.muted = t)
                    },
                    className: "absolute top-3 right-3 w-8 h-8 flex items-center justify-center bg-white/20 hover:bg-white/40 backdrop-blur-md rounded-full transition-colors z-20 cursor-pointer",
                    children: i ? (0, t.jsx)(s, {
                        size: 16,
                        className: "text-white"
                    }) : (0, t.jsx)(o, {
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
}, 39884, (e, t, r) => {
    e.e, t.exports = function() {
        function e(e, t) {
            (null == t || t > e.length) && (t = e.length);
            for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
            return n
        }

        function t() {
            return (t = Object.assign.bind()).apply(null, arguments)
        }
        var r = "image-Tb9Ew8CXIwaY6R1kjMvI0uRR-2000x3000-jpg";

        function n(e) {
            return ("image-" + e.split("/").slice(-1)[0]).replace(/\.([a-z]+)$/, "-$1")
        }
        var i = [
                ["width", "w"],
                ["height", "h"],
                ["format", "fm"],
                ["download", "dl"],
                ["blur", "blur"],
                ["sharpen", "sharp"],
                ["invert", "invert"],
                ["orientation", "or"],
                ["minHeight", "min-h"],
                ["maxHeight", "max-h"],
                ["minWidth", "min-w"],
                ["maxWidth", "max-w"],
                ["quality", "q"],
                ["fit", "fit"],
                ["crop", "crop"],
                ["saturation", "sat"],
                ["auto", "auto"],
                ["dpr", "dpr"],
                ["pad", "pad"],
                ["frame", "frame"]
            ],
            a = ["clip", "crop", "fill", "fillmax", "max", "scale", "min"],
            o = ["top", "bottom", "left", "right", "center", "focalpoint", "entropy"],
            s = ["format"],
            l = function() {
                function l(e, r) {
                    this.options = void 0, this.options = e ? t({}, e.options || {}, r || {}) : t({}, r || {})
                }
                var c = l.prototype;
                return c.withOptions = function(r) {
                    var n = r.baseUrl || this.options.baseUrl,
                        a = {
                            baseUrl: n
                        };
                    for (var o in r) r.hasOwnProperty(o) && (a[function(t) {
                        for (var r, n = function(t, r) {
                                var n = "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
                                if (n) return (n = n.call(t)).next.bind(n);
                                if (Array.isArray(t) || (n = function(t, r) {
                                        if (t) {
                                            if ("string" == typeof t) return e(t, void 0);
                                            var n = ({}).toString.call(t).slice(8, -1);
                                            return "Object" === n && t.constructor && (n = t.constructor.name), "Map" === n || "Set" === n ? Array.from(t) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? e(t, void 0) : void 0
                                        }
                                    }(t))) {
                                    n && (t = n);
                                    var i = 0;
                                    return function() {
                                        return i >= t.length ? {
                                            done: !0
                                        } : {
                                            done: !1,
                                            value: t[i++]
                                        }
                                    }
                                }
                                throw TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                            }(i); !(r = n()).done;) {
                            var a = r.value,
                                o = a[0],
                                s = a[1];
                            if (t === o || t === s) return o
                        }
                        return t
                    }(o)] = r[o]);
                    return new l(this, t({
                        baseUrl: n
                    }, a))
                }, c.image = function(e) {
                    return this.withOptions({
                        source: e
                    })
                }, c.dataset = function(e) {
                    return this.withOptions({
                        dataset: e
                    })
                }, c.projectId = function(e) {
                    return this.withOptions({
                        projectId: e
                    })
                }, c.bg = function(e) {
                    return this.withOptions({
                        bg: e
                    })
                }, c.dpr = function(e) {
                    return this.withOptions(e && 1 !== e ? {
                        dpr: e
                    } : {})
                }, c.width = function(e) {
                    return this.withOptions({
                        width: e
                    })
                }, c.height = function(e) {
                    return this.withOptions({
                        height: e
                    })
                }, c.focalPoint = function(e, t) {
                    return this.withOptions({
                        focalPoint: {
                            x: e,
                            y: t
                        }
                    })
                }, c.maxWidth = function(e) {
                    return this.withOptions({
                        maxWidth: e
                    })
                }, c.minWidth = function(e) {
                    return this.withOptions({
                        minWidth: e
                    })
                }, c.maxHeight = function(e) {
                    return this.withOptions({
                        maxHeight: e
                    })
                }, c.minHeight = function(e) {
                    return this.withOptions({
                        minHeight: e
                    })
                }, c.size = function(e, t) {
                    return this.withOptions({
                        width: e,
                        height: t
                    })
                }, c.blur = function(e) {
                    return this.withOptions({
                        blur: e
                    })
                }, c.sharpen = function(e) {
                    return this.withOptions({
                        sharpen: e
                    })
                }, c.rect = function(e, t, r, n) {
                    return this.withOptions({
                        rect: {
                            left: e,
                            top: t,
                            width: r,
                            height: n
                        }
                    })
                }, c.format = function(e) {
                    return this.withOptions({
                        format: e
                    })
                }, c.invert = function(e) {
                    return this.withOptions({
                        invert: e
                    })
                }, c.orientation = function(e) {
                    return this.withOptions({
                        orientation: e
                    })
                }, c.quality = function(e) {
                    return this.withOptions({
                        quality: e
                    })
                }, c.forceDownload = function(e) {
                    return this.withOptions({
                        download: e
                    })
                }, c.flipHorizontal = function() {
                    return this.withOptions({
                        flipHorizontal: !0
                    })
                }, c.flipVertical = function() {
                    return this.withOptions({
                        flipVertical: !0
                    })
                }, c.ignoreImageParams = function() {
                    return this.withOptions({
                        ignoreImageParams: !0
                    })
                }, c.fit = function(e) {
                    if (-1 === a.indexOf(e)) throw Error('Invalid fit mode "' + e + '"');
                    return this.withOptions({
                        fit: e
                    })
                }, c.crop = function(e) {
                    if (-1 === o.indexOf(e)) throw Error('Invalid crop mode "' + e + '"');
                    return this.withOptions({
                        crop: e
                    })
                }, c.saturation = function(e) {
                    return this.withOptions({
                        saturation: e
                    })
                }, c.auto = function(e) {
                    if (-1 === s.indexOf(e)) throw Error('Invalid auto mode "' + e + '"');
                    return this.withOptions({
                        auto: e
                    })
                }, c.pad = function(e) {
                    return this.withOptions({
                        pad: e
                    })
                }, c.vanityName = function(e) {
                    return this.withOptions({
                        vanityName: e
                    })
                }, c.frame = function(e) {
                    if (1 !== e) throw Error('Invalid frame value "' + e + '"');
                    return this.withOptions({
                        frame: e
                    })
                }, c.url = function() {
                    return function(e) {
                        var a = t({}, e || {}),
                            o = a.source;
                        delete a.source;
                        var s = function(e) {
                            var r, i;
                            if (!e) return null;
                            if ("string" == typeof e && (i = e, /^https?:\/\//.test("" + i))) r = {
                                asset: {
                                    _ref: n(e)
                                }
                            };
                            else if ("string" == typeof e) r = {
                                asset: {
                                    _ref: e
                                }
                            };
                            else if (e && "string" == typeof e._ref) r = {
                                asset: e
                            };
                            else if (e && "string" == typeof e._id) r = {
                                asset: {
                                    _ref: e._id || ""
                                }
                            };
                            else if (e && e.asset && "string" == typeof e.asset.url) r = {
                                asset: {
                                    _ref: n(e.asset.url)
                                }
                            };
                            else {
                                if ("object" != typeof e.asset) return null;
                                r = t({}, e)
                            }
                            return e.crop && (r.crop = e.crop), e.hotspot && (r.hotspot = e.hotspot),
                                function(e) {
                                    if (e.crop && e.hotspot) return e;
                                    var r = t({}, e);
                                    return r.crop || (r.crop = {
                                        left: 0,
                                        top: 0,
                                        bottom: 0,
                                        right: 0
                                    }), r.hotspot || (r.hotspot = {
                                        x: .5,
                                        y: .5,
                                        height: 1,
                                        width: 1
                                    }), r
                                }(r)
                        }(o);
                        if (!s) {
                            if (o && "object" == typeof o && null !== o && o._upload && (!o.asset || !o.asset._ref)) return "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8HwQACfsD/QNViZkAAAAASUVORK5CYII=";
                            throw Error("Unable to resolve image URL from source (" + JSON.stringify(o) + ")")
                        }
                        var l = function(e) {
                                var t = e.split("-"),
                                    n = t[1],
                                    i = t[2],
                                    a = t[3];
                                if (!n || !i || !a) throw Error("Malformed asset _ref '" + e + "'. Expected an id like \"" + r + '".');
                                var o = i.split("x"),
                                    s = o[0],
                                    l = o[1],
                                    c = +s,
                                    u = +l;
                                if (!(isFinite(c) && isFinite(u))) throw Error("Malformed asset _ref '" + e + "'. Expected an id like \"" + r + '".');
                                return {
                                    id: n,
                                    width: c,
                                    height: u,
                                    format: a
                                }
                            }(s.asset._ref || s.asset._id || ""),
                            c = Math.round(s.crop.left * l.width),
                            u = Math.round(s.crop.top * l.height),
                            d = {
                                left: c,
                                top: u,
                                width: Math.round(l.width - s.crop.right * l.width - c),
                                height: Math.round(l.height - s.crop.bottom * l.height - u)
                            },
                            f = s.hotspot.height * l.height / 2,
                            h = s.hotspot.width * l.width / 2,
                            p = s.hotspot.x * l.width,
                            m = s.hotspot.y * l.height;
                        return a.rect || a.focalPoint || a.ignoreImageParams || a.crop || (a = t({}, a, function(e, t) {
                                var r, n = t.width,
                                    i = t.height;
                                if (!(n && i)) return {
                                    width: n,
                                    height: i,
                                    rect: e.crop
                                };
                                var a = e.crop,
                                    o = e.hotspot,
                                    s = n / i;
                                if (a.width / a.height > s) {
                                    var l = Math.round(a.height),
                                        c = Math.round(l * s),
                                        u = Math.max(0, Math.round(a.top)),
                                        d = Math.max(0, Math.round(Math.round((o.right - o.left) / 2 + o.left) - c / 2));
                                    d < a.left ? d = a.left : d + c > a.left + a.width && (d = a.left + a.width - c), r = {
                                        left: d,
                                        top: u,
                                        width: c,
                                        height: l
                                    }
                                } else {
                                    var f = a.width,
                                        h = Math.round(f / s),
                                        p = Math.max(0, Math.round(a.left)),
                                        m = Math.max(0, Math.round(Math.round((o.bottom - o.top) / 2 + o.top) - h / 2));
                                    m < a.top ? m = a.top : m + h > a.top + a.height && (m = a.top + a.height - h), r = {
                                        left: p,
                                        top: m,
                                        width: f,
                                        height: h
                                    }
                                }
                                return {
                                    width: n,
                                    height: i,
                                    rect: r
                                }
                            }({
                                crop: d,
                                hotspot: {
                                    left: p - h,
                                    top: m - f,
                                    right: p + h,
                                    bottom: m + f
                                }
                            }, a))),
                            function(e) {
                                var t = (e.baseUrl || "https://cdn.sanity.io").replace(/\/+$/, ""),
                                    r = e.vanityName ? "/" + e.vanityName : "",
                                    n = e.asset.id + "-" + e.asset.width + "x" + e.asset.height + "." + e.asset.format + r,
                                    a = t + "/images/" + e.projectId + "/" + e.dataset + "/" + n,
                                    o = [];
                                if (e.rect) {
                                    var s = e.rect,
                                        l = s.left,
                                        c = s.top,
                                        u = s.width,
                                        d = s.height;
                                    (0 !== l || 0 !== c || d !== e.asset.height || u !== e.asset.width) && o.push("rect=" + l + "," + c + "," + u + "," + d)
                                }
                                e.bg && o.push("bg=" + e.bg), e.focalPoint && (o.push("fp-x=" + e.focalPoint.x), o.push("fp-y=" + e.focalPoint.y));
                                var f = [e.flipHorizontal && "h", e.flipVertical && "v"].filter(Boolean).join("");
                                return (f && o.push("flip=" + f), i.forEach(function(t) {
                                    var r = t[0],
                                        n = t[1];
                                    void 0 !== e[r] ? o.push(n + "=" + encodeURIComponent(e[r])) : void 0 !== e[n] && o.push(n + "=" + encodeURIComponent(e[n]))
                                }), 0 === o.length) ? a : a + "?" + o.join("&")
                            }(t({}, a, {
                                asset: l
                            }))
                    }(this.options)
                }, c.toString = function() {
                    return this.url()
                }, l
            }();
        return function(e) {
            if (e && "config" in e && "function" == typeof e.config) {
                var t = e.config(),
                    r = t.apiHost,
                    n = t.projectId,
                    i = t.dataset;
                return new l(null, {
                    baseUrl: (r || "https://api.sanity.io").replace(/^https:\/\/api\./, "https://cdn."),
                    projectId: n,
                    dataset: i
                })
            }
            if (e && "clientConfig" in e && "object" == typeof e.clientConfig) {
                var a = e.clientConfig,
                    o = a.apiHost,
                    s = a.projectId,
                    c = a.dataset;
                return new l(null, {
                    baseUrl: (o || "https://api.sanity.io").replace(/^https:\/\/api\./, "https://cdn."),
                    projectId: s,
                    dataset: c
                })
            }
            return new l(null, e || {})
        }
    }()
}, 70269, e => {
    "use strict";
    var t = e.i(43476),
        r = e.i(46932),
        n = e.i(22016),
        i = e.i(71645),
        a = e.i(18416);
    let o = (0, e.i(39884).default)(a.client),
        s = {
            hidden: {
                opacity: 0,
                y: 10
            },
            visible: {
                opacity: 1,
                y: 0,
                transition: {
                    duration: .18,
                    ease: "easeOut"
                }
            }
        };

    function l() {
        let [e, l] = (0, i.useState)([]);
        return (0, i.useEffect)(() => {
            (async () => {
                l(await a.client.fetch(`*[_type == "prebuiltProduct"] | order(priority asc){
          _id,
          title,
          "slug": slug.current,
          desc,
          image,
          shortDescription,
          ctaLink
        }`))
            })()
        }, []), (0, t.jsxs)("div", {
            className: "w-full flex flex-col items-center text-center my-12 px-6",
            style: {
                fontFamily: "Matter"
            },
            children: [(0, t.jsx)(r.motion.div, {
                variants: s,
                initial: "hidden",
                whileInView: "visible",
                viewport: {
                    once: !0
                },
                className: "px-6 py-2 bg-white shadow-md rounded-full text-gray-600 text-sm font-medium",
                children: "SaaS"
            }), (0, t.jsx)(r.motion.h2, {
                variants: s,
                initial: "hidden",
                whileInView: "visible",
                viewport: {
                    once: !0
                },
                className: "mt-6 text-3xl md:text-4xl text-gray-900",
                children: "Check our SaaS Products"
            }), (0, t.jsx)("section", {
                className: "mt-16 w-full max-w-7xl mx-auto px-6 md:px-12 space-y-24",
                children: e.map((e, i) => {
                    var a;
                    return (0, t.jsxs)(r.motion.div, {
                        variants: s,
                        initial: "hidden",
                        whileInView: "visible",
                        viewport: {
                            once: !0
                        },
                        className: "grid md:grid-cols-2 gap-12 items-center px-2 md:px-6",
                        children: [(0, t.jsx)("div", {
                            className: `flex justify-center items-center rounded-3xl bg-[#F3F3F3] 
                w-full max-w-md aspect-4/3 overflow-hidden p-3 md:p-4 shadow-inner
                ${i%2!=0?"md:order-2":"md:order-1"}`,
                            children: (0, t.jsx)(r.motion.img, {
                                src: (a = e.image, o.image(a)).url(),
                                alt: e.title,
                                className: "rounded-2xl w-[90%] h-auto object-contain",
                                whileHover: {
                                    scale: 1.03
                                },
                                transition: {
                                    duration: .15
                                }
                            })
                        }), (0, t.jsxs)("div", {
                            className: `rounded-xl p-4 text-left ${i%2!=0?"md:order-1":"md:order-2"}`,
                            children: [(0, t.jsx)("h3", {
                                className: "text-2xl md:text-3xl text-gray-900 mb-6 text-center md:text-left",
                                children: e.title
                            }), (0, t.jsx)("ul", {
                                className: "space-y-4 mb-6 font-poppins",
                                children: e.desc ? .map((e, r) => (0, t.jsxs)("li", {
                                    className: "flex items-start gap-2 text-gray-600 text-sm md:text-sm",
                                    children: [(0, t.jsx)("span", {
                                        className: "shrink-0 w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-sm font-semibold text-gray-900",
                                        children: String(r + 1).padStart(2, "0")
                                    }), (0, t.jsx)("p", {
                                        className: "flex-1",
                                        children: e
                                    })]
                                }, r))
                            }), (0, t.jsx)("div", {
                                className: "flex justify-center md:justify-start",
                                children: (0, t.jsx)(n.default, {
                                    href: e.ctaLink || `/prebuilt/${e.slug}`,
                                    children: (0, t.jsx)(r.motion.button, {
                                        className: "px-6 py-2 bg-black text-white rounded-full shadow-md",
                                        whileHover: {
                                            scale: 1.05
                                        },
                                        whileTap: {
                                            scale: .96
                                        },
                                        transition: {
                                            duration: .12
                                        },
                                        style: {
                                            fontFamily: "Matter"
                                        },
                                        children: "Check this out"
                                    })
                                })
                            })]
                        })]
                    }, e._id)
                })
            })]
        })
    }
    e.s(["default", () => l])
}, 60071, e => {
    "use strict";
    var t = e.i(43476);

    function r() {
        return (0, t.jsx)("section", {
            className: " flex flex-1  items-start md:items-center  justify-start md:justify-center  text-center px-4 sm:px-6  pt-12 sm:pt-14 md:pt-0  h-[70vh] sm:h-[75vh] md:h-screen  /* shorter height on mobile */ ",
            children: (0, t.jsxs)("div", {
                className: "w-full",
                children: [(0, t.jsxs)("h1", {
                    className: " text-3xl sm:text-4xl md:text-6xl lg:text-7xl  text-gray-900 leading-snug sm:leading-tight ",
                    style: {
                        fontFamily: "Matter",
                        fontWeight: "500"
                    },
                    children: ["Prebuilt Saas Software for ", (0, t.jsx)("br", {}), " Startups"]
                }), (0, t.jsx)("p", {
                    className: " mt-4 sm:mt-6  text-sm sm:text-base md:text-lg  text-gray-500/60  max-w-md sm:max-w-xl md:max-w-2xl mx-auto font-poppins ",
                    children: "Skip the long wait and high costs. Our prebuilt platforms help you go digital faster without compromising on quality."
                })]
            })
        })
    }
    e.s(["default", () => r])
}, 84927, e => {
    e.v(t => Promise.all(["static/chunks/b8d259d576ee4e55.js"].map(t => e.l(t))).then(() => t(45587)))
}, 27649, e => {
    e.v(t => Promise.all(["static/chunks/710e67b4be6bea5e.js"].map(t => e.l(t))).then(() => t(12220)))
}]);