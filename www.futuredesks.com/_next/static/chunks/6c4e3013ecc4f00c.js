(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 33525, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "warnOnce", {
        enumerable: !0,
        get: function() {
            return n
        }
    });
    let n = e => {}
}, 18581, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "useMergedRef", {
        enumerable: !0,
        get: function() {
            return i
        }
    });
    let n = e.r(71645);

    function i(e, t) {
        let r = (0, n.useRef)(null),
            i = (0, n.useRef)(null);
        return (0, n.useCallback)(n => {
            if (null === n) {
                let e = r.current;
                e && (r.current = null, e());
                let t = i.current;
                t && (i.current = null, t())
            } else e && (r.current = o(e, n)), t && (i.current = o(t, n))
        }, [e, t])
    }

    function o(e, t) {
        if ("function" != typeof e) return e.current = t, () => {
            e.current = null
        }; {
            let r = e(t);
            return "function" == typeof r ? r : () => e(null)
        }
    }("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
        value: !0
    }), Object.assign(r.default, r), t.exports = r.default)
}, 88143, (e, t, r) => {
    "use strict";

    function n({
        widthInt: e,
        heightInt: t,
        blurWidth: r,
        blurHeight: n,
        blurDataURL: i,
        objectFit: o
    }) {
        let a = r ? 40 * r : e,
            l = n ? 40 * n : t,
            s = a && l ? `viewBox='0 0 ${a} ${l}'` : "";
        return `%3Csvg xmlns='http://www.w3.org/2000/svg' ${s}%3E%3Cfilter id='b' color-interpolation-filters='sRGB'%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3CfeColorMatrix values='1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 100 -1' result='s'/%3E%3CfeFlood x='0' y='0' width='100%25' height='100%25'/%3E%3CfeComposite operator='out' in='s'/%3E%3CfeComposite in2='SourceGraphic'/%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3C/filter%3E%3Cimage width='100%25' height='100%25' x='0' y='0' preserveAspectRatio='${s?"none":"contain"===o?"xMidYMid":"cover"===o?"xMidYMid slice":"none"}' style='filter: url(%23b);' href='${i}'/%3E%3C/svg%3E`
    }
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "getImageBlurSvg", {
        enumerable: !0,
        get: function() {
            return n
        }
    })
}, 87690, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    });
    var n = {
        VALID_LOADERS: function() {
            return o
        },
        imageConfigDefault: function() {
            return a
        }
    };
    for (var i in n) Object.defineProperty(r, i, {
        enumerable: !0,
        get: n[i]
    });
    let o = ["default", "imgix", "cloudinary", "akamai", "custom"],
        a = {
            deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
            imageSizes: [32, 48, 64, 96, 128, 256, 384],
            path: "/_next/image",
            loader: "default",
            loaderFile: "",
            domains: [],
            disableStaticImages: !1,
            minimumCacheTTL: 14400,
            formats: ["image/webp"],
            maximumRedirects: 3,
            dangerouslyAllowLocalIP: !1,
            dangerouslyAllowSVG: !1,
            contentSecurityPolicy: "script-src 'none'; frame-src 'none'; sandbox;",
            contentDispositionType: "attachment",
            localPatterns: void 0,
            remotePatterns: [],
            qualities: [75],
            unoptimized: !1
        }
}, 8927, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "getImgProps", {
        enumerable: !0,
        get: function() {
            return s
        }
    }), e.r(33525);
    let n = e.r(88143),
        i = e.r(87690),
        o = ["-moz-initial", "fill", "none", "scale-down", void 0];

    function a(e) {
        return void 0 !== e.default
    }

    function l(e) {
        return void 0 === e ? e : "number" == typeof e ? Number.isFinite(e) ? e : NaN : "string" == typeof e && /^[0-9]+$/.test(e) ? parseInt(e, 10) : NaN
    }

    function s({
        src: e,
        sizes: t,
        unoptimized: r = !1,
        priority: s = !1,
        preload: u = !1,
        loading: d,
        className: c,
        quality: f,
        width: m,
        height: p,
        fill: g = !1,
        style: h,
        overrideSrc: b,
        onLoad: _,
        onLoadingComplete: y,
        placeholder: v = "empty",
        blurDataURL: w,
        fetchPriority: j,
        decoding: x = "async",
        layout: P,
        objectFit: O,
        objectPosition: S,
        lazyBoundary: C,
        lazyRoot: E,
        ...R
    }, M) {
        var z;
        let I, $, A, {
                imgConf: k,
                showAltText: D,
                blurComplete: N,
                defaultLoader: T
            } = M,
            U = k || i.imageConfigDefault;
        if ("allSizes" in U) I = U;
        else {
            let e = [...U.deviceSizes, ...U.imageSizes].sort((e, t) => e - t),
                t = U.deviceSizes.sort((e, t) => e - t),
                r = U.qualities ? .sort((e, t) => e - t);
            I = { ...U,
                allSizes: e,
                deviceSizes: t,
                qualities: r
            }
        }
        if (void 0 === T) throw Object.defineProperty(Error("images.loaderFile detected but the file is missing default export.\nRead more: https://nextjs.org/docs/messages/invalid-images-config"), "__NEXT_ERROR_CODE", {
            value: "E163",
            enumerable: !1,
            configurable: !0
        });
        let F = R.loader || T;
        delete R.loader, delete R.srcSet;
        let L = "__next_img_default" in F;
        if (L) {
            if ("custom" === I.loader) throw Object.defineProperty(Error(`Image with src "${e}" is missing "loader" prop.
Read more: https://nextjs.org/docs/messages/next-image-missing-loader`), "__NEXT_ERROR_CODE", {
                value: "E252",
                enumerable: !1,
                configurable: !0
            })
        } else {
            let e = F;
            F = t => {
                let {
                    config: r,
                    ...n
                } = t;
                return e(n)
            }
        }
        if (P) {
            "fill" === P && (g = !0);
            let e = {
                intrinsic: {
                    maxWidth: "100%",
                    height: "auto"
                },
                responsive: {
                    width: "100%",
                    height: "auto"
                }
            }[P];
            e && (h = { ...h,
                ...e
            });
            let r = {
                responsive: "100vw",
                fill: "100vw"
            }[P];
            r && !t && (t = r)
        }
        let q = "",
            B = l(m),
            G = l(p);
        if ((z = e) && "object" == typeof z && (a(z) || void 0 !== z.src)) {
            let t = a(e) ? e.default : e;
            if (!t.src) throw Object.defineProperty(Error(`An object should only be passed to the image component src parameter if it comes from a static image import. It must include src. Received ${JSON.stringify(t)}`), "__NEXT_ERROR_CODE", {
                value: "E460",
                enumerable: !1,
                configurable: !0
            });
            if (!t.height || !t.width) throw Object.defineProperty(Error(`An object should only be passed to the image component src parameter if it comes from a static image import. It must include height and width. Received ${JSON.stringify(t)}`), "__NEXT_ERROR_CODE", {
                value: "E48",
                enumerable: !1,
                configurable: !0
            });
            if ($ = t.blurWidth, A = t.blurHeight, w = w || t.blurDataURL, q = t.src, !g)
                if (B || G) {
                    if (B && !G) {
                        let e = B / t.width;
                        G = Math.round(t.height * e)
                    } else if (!B && G) {
                        let e = G / t.height;
                        B = Math.round(t.width * e)
                    }
                } else B = t.width, G = t.height
        }
        let W = !s && !u && ("lazy" === d || void 0 === d);
        (!(e = "string" == typeof e ? e : q) || e.startsWith("data:") || e.startsWith("blob:")) && (r = !0, W = !1), I.unoptimized && (r = !0), L && !I.dangerouslyAllowSVG && e.split("?", 1)[0].endsWith(".svg") && (r = !0);
        let X = l(f),
            V = Object.assign(g ? {
                position: "absolute",
                height: "100%",
                width: "100%",
                left: 0,
                top: 0,
                right: 0,
                bottom: 0,
                objectFit: O,
                objectPosition: S
            } : {}, D ? {} : {
                color: "transparent"
            }, h),
            H = N || "empty" === v ? null : "blur" === v ? `url("data:image/svg+xml;charset=utf-8,${(0,n.getImageBlurSvg)({widthInt:B,heightInt:G,blurWidth:$,blurHeight:A,blurDataURL:w||"",objectFit:V.objectFit})}")` : `url("${v}")`,
            J = o.includes(V.objectFit) ? "fill" === V.objectFit ? "100% 100%" : "cover" : V.objectFit,
            K = H ? {
                backgroundSize: J,
                backgroundPosition: V.objectPosition || "50% 50%",
                backgroundRepeat: "no-repeat",
                backgroundImage: H
            } : {},
            Q = function({
                config: e,
                src: t,
                unoptimized: r,
                width: n,
                quality: i,
                sizes: o,
                loader: a
            }) {
                if (r) return {
                    src: t,
                    srcSet: void 0,
                    sizes: void 0
                };
                let {
                    widths: l,
                    kind: s
                } = function({
                    deviceSizes: e,
                    allSizes: t
                }, r, n) {
                    if (n) {
                        let r = /(^|\s)(1?\d?\d)vw/g,
                            i = [];
                        for (let e; e = r.exec(n);) i.push(parseInt(e[2]));
                        if (i.length) {
                            let r = .01 * Math.min(...i);
                            return {
                                widths: t.filter(t => t >= e[0] * r),
                                kind: "w"
                            }
                        }
                        return {
                            widths: t,
                            kind: "w"
                        }
                    }
                    return "number" != typeof r ? {
                        widths: e,
                        kind: "w"
                    } : {
                        widths: [...new Set([r, 2 * r].map(e => t.find(t => t >= e) || t[t.length - 1]))],
                        kind: "x"
                    }
                }(e, n, o), u = l.length - 1;
                return {
                    sizes: o || "w" !== s ? o : "100vw",
                    srcSet: l.map((r, n) => `${a({config:e,src:t,quality:i,width:r})} ${"w"===s?r:n+1}${s}`).join(", "),
                    src: a({
                        config: e,
                        src: t,
                        quality: i,
                        width: l[u]
                    })
                }
            }({
                config: I,
                src: e,
                unoptimized: r,
                width: B,
                quality: X,
                sizes: t,
                loader: F
            }),
            Y = W ? "lazy" : d;
        return {
            props: { ...R,
                loading: Y,
                fetchPriority: j,
                width: B,
                height: G,
                decoding: x,
                className: c,
                style: { ...V,
                    ...K
                },
                sizes: Q.sizes,
                srcSet: Q.srcSet,
                src: b || Q.src
            },
            meta: {
                unoptimized: r,
                preload: u || s,
                placeholder: v,
                fill: g
            }
        }
    }
}, 98879, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "default", {
        enumerable: !0,
        get: function() {
            return l
        }
    });
    let n = e.r(71645),
        i = "undefined" == typeof window,
        o = i ? () => {} : n.useLayoutEffect,
        a = i ? () => {} : n.useEffect;

    function l(e) {
        let {
            headManager: t,
            reduceComponentsToState: r
        } = e;

        function l() {
            if (t && t.mountedInstances) {
                let e = n.Children.toArray(Array.from(t.mountedInstances).filter(Boolean));
                t.updateHead(r(e))
            }
        }
        return i && (t ? .mountedInstances ? .add(e.children), l()), o(() => (t ? .mountedInstances ? .add(e.children), () => {
            t ? .mountedInstances ? .delete(e.children)
        })), o(() => (t && (t._pendingUpdate = l), () => {
            t && (t._pendingUpdate = l)
        })), a(() => (t && t._pendingUpdate && (t._pendingUpdate(), t._pendingUpdate = null), () => {
            t && t._pendingUpdate && (t._pendingUpdate(), t._pendingUpdate = null)
        })), null
    }
}, 25633, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    });
    var n = {
        default: function() {
            return g
        },
        defaultHead: function() {
            return c
        }
    };
    for (var i in n) Object.defineProperty(r, i, {
        enumerable: !0,
        get: n[i]
    });
    let o = e.r(55682),
        a = e.r(90809),
        l = e.r(43476),
        s = a._(e.r(71645)),
        u = o._(e.r(98879)),
        d = e.r(42732);

    function c() {
        return [(0, l.jsx)("meta", {
            charSet: "utf-8"
        }, "charset"), (0, l.jsx)("meta", {
            name: "viewport",
            content: "width=device-width"
        }, "viewport")]
    }

    function f(e, t) {
        return "string" == typeof t || "number" == typeof t ? e : t.type === s.default.Fragment ? e.concat(s.default.Children.toArray(t.props.children).reduce((e, t) => "string" == typeof t || "number" == typeof t ? e : e.concat(t), [])) : e.concat(t)
    }
    e.r(33525);
    let m = ["name", "httpEquiv", "charSet", "itemProp"];

    function p(e) {
        let t, r, n, i;
        return e.reduce(f, []).reverse().concat(c().reverse()).filter((t = new Set, r = new Set, n = new Set, i = {}, e => {
            let o = !0,
                a = !1;
            if (e.key && "number" != typeof e.key && e.key.indexOf("$") > 0) {
                a = !0;
                let r = e.key.slice(e.key.indexOf("$") + 1);
                t.has(r) ? o = !1 : t.add(r)
            }
            switch (e.type) {
                case "title":
                case "base":
                    r.has(e.type) ? o = !1 : r.add(e.type);
                    break;
                case "meta":
                    for (let t = 0, r = m.length; t < r; t++) {
                        let r = m[t];
                        if (e.props.hasOwnProperty(r))
                            if ("charSet" === r) n.has(r) ? o = !1 : n.add(r);
                            else {
                                let t = e.props[r],
                                    n = i[r] || new Set;
                                ("name" !== r || !a) && n.has(t) ? o = !1 : (n.add(t), i[r] = n)
                            }
                    }
            }
            return o
        })).reverse().map((e, t) => {
            let r = e.key || t;
            return s.default.cloneElement(e, {
                key: r
            })
        })
    }
    let g = function({
        children: e
    }) {
        let t = (0, s.useContext)(d.HeadManagerContext);
        return (0, l.jsx)(u.default, {
            reduceComponentsToState: p,
            headManager: t,
            children: e
        })
    };
    ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
        value: !0
    }), Object.assign(r.default, r), t.exports = r.default)
}, 18556, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "ImageConfigContext", {
        enumerable: !0,
        get: function() {
            return o
        }
    });
    let n = e.r(55682)._(e.r(71645)),
        i = e.r(87690),
        o = n.default.createContext(i.imageConfigDefault)
}, 65856, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "RouterContext", {
        enumerable: !0,
        get: function() {
            return n
        }
    });
    let n = e.r(55682)._(e.r(71645)).default.createContext(null)
}, 70965, (e, t, r) => {
    "use strict";

    function n(e, t) {
        let r = e || 75;
        return t ? .qualities ? .length ? t.qualities.reduce((e, t) => Math.abs(t - r) < Math.abs(e - r) ? t : e, 0) : r
    }
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "findClosestQuality", {
        enumerable: !0,
        get: function() {
            return n
        }
    })
}, 1948, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "default", {
        enumerable: !0,
        get: function() {
            return o
        }
    });
    let n = e.r(70965);

    function i({
        config: e,
        src: t,
        width: r,
        quality: i
    }) {
        if (t.startsWith("/") && t.includes("?") && e.localPatterns ? .length === 1 && "**" === e.localPatterns[0].pathname && "" === e.localPatterns[0].search) throw Object.defineProperty(Error(`Image with src "${t}" is using a query string which is not configured in images.localPatterns.
Read more: https://nextjs.org/docs/messages/next-image-unconfigured-localpatterns`), "__NEXT_ERROR_CODE", {
            value: "E871",
            enumerable: !1,
            configurable: !0
        });
        let o = (0, n.findClosestQuality)(i, e);
        return `${e.path}?url=${encodeURIComponent(t)}&w=${r}&q=${o}${t.startsWith("/_next/static/media/"),""}`
    }
    i.__next_img_default = !0;
    let o = i
}, 85437, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "Image", {
        enumerable: !0,
        get: function() {
            return v
        }
    });
    let n = e.r(55682),
        i = e.r(90809),
        o = e.r(43476),
        a = i._(e.r(71645)),
        l = n._(e.r(74080)),
        s = n._(e.r(25633)),
        u = e.r(8927),
        d = e.r(87690),
        c = e.r(18556);
    e.r(33525);
    let f = e.r(65856),
        m = n._(e.r(1948)),
        p = e.r(18581),
        g = {
            deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
            imageSizes: [32, 48, 64, 96, 128, 256, 384],
            qualities: [75],
            path: "/_next/image",
            loader: "default",
            dangerouslyAllowSVG: !1,
            unoptimized: !1
        };

    function h(e, t, r, n, i, o, a) {
        let l = e ? .src;
        e && e["data-loaded-src"] !== l && (e["data-loaded-src"] = l, ("decode" in e ? e.decode() : Promise.resolve()).catch(() => {}).then(() => {
            if (e.parentElement && e.isConnected) {
                if ("empty" !== t && i(!0), r ? .current) {
                    let t = new Event("load");
                    Object.defineProperty(t, "target", {
                        writable: !1,
                        value: e
                    });
                    let n = !1,
                        i = !1;
                    r.current({ ...t,
                        nativeEvent: t,
                        currentTarget: e,
                        target: e,
                        isDefaultPrevented: () => n,
                        isPropagationStopped: () => i,
                        persist: () => {},
                        preventDefault: () => {
                            n = !0, t.preventDefault()
                        },
                        stopPropagation: () => {
                            i = !0, t.stopPropagation()
                        }
                    })
                }
                n ? .current && n.current(e)
            }
        }))
    }

    function b(e) {
        return a.use ? {
            fetchPriority: e
        } : {
            fetchpriority: e
        }
    }
    "undefined" == typeof window && (globalThis.__NEXT_IMAGE_IMPORTED = !0);
    let _ = (0, a.forwardRef)(({
        src: e,
        srcSet: t,
        sizes: r,
        height: n,
        width: i,
        decoding: l,
        className: s,
        style: u,
        fetchPriority: d,
        placeholder: c,
        loading: f,
        unoptimized: m,
        fill: g,
        onLoadRef: _,
        onLoadingCompleteRef: y,
        setBlurComplete: v,
        setShowAltText: w,
        sizesInput: j,
        onLoad: x,
        onError: P,
        ...O
    }, S) => {
        let C = (0, a.useCallback)(e => {
                e && (P && (e.src = e.src), e.complete && h(e, c, _, y, v, m, j))
            }, [e, c, _, y, v, P, m, j]),
            E = (0, p.useMergedRef)(S, C);
        return (0, o.jsx)("img", { ...O,
            ...b(d),
            loading: f,
            width: i,
            height: n,
            decoding: l,
            "data-nimg": g ? "fill" : "1",
            className: s,
            style: u,
            sizes: r,
            srcSet: t,
            src: e,
            ref: E,
            onLoad: e => {
                h(e.currentTarget, c, _, y, v, m, j)
            },
            onError: e => {
                w(!0), "empty" !== c && v(!0), P && P(e)
            }
        })
    });

    function y({
        isAppRouter: e,
        imgAttributes: t
    }) {
        let r = {
            as: "image",
            imageSrcSet: t.srcSet,
            imageSizes: t.sizes,
            crossOrigin: t.crossOrigin,
            referrerPolicy: t.referrerPolicy,
            ...b(t.fetchPriority)
        };
        return e && l.default.preload ? (l.default.preload(t.src, r), null) : (0, o.jsx)(s.default, {
            children: (0, o.jsx)("link", {
                rel: "preload",
                href: t.srcSet ? void 0 : t.src,
                ...r
            }, "__nimg-" + t.src + t.srcSet + t.sizes)
        })
    }
    let v = (0, a.forwardRef)((e, t) => {
        let r = (0, a.useContext)(f.RouterContext),
            n = (0, a.useContext)(c.ImageConfigContext),
            i = (0, a.useMemo)(() => {
                let e = g || n || d.imageConfigDefault,
                    t = [...e.deviceSizes, ...e.imageSizes].sort((e, t) => e - t),
                    r = e.deviceSizes.sort((e, t) => e - t),
                    i = e.qualities ? .sort((e, t) => e - t);
                return { ...e,
                    allSizes: t,
                    deviceSizes: r,
                    qualities: i,
                    localPatterns: "undefined" == typeof window ? n ? .localPatterns : e.localPatterns
                }
            }, [n]),
            {
                onLoad: l,
                onLoadingComplete: s
            } = e,
            p = (0, a.useRef)(l);
        (0, a.useEffect)(() => {
            p.current = l
        }, [l]);
        let h = (0, a.useRef)(s);
        (0, a.useEffect)(() => {
            h.current = s
        }, [s]);
        let [b, v] = (0, a.useState)(!1), [w, j] = (0, a.useState)(!1), {
            props: x,
            meta: P
        } = (0, u.getImgProps)(e, {
            defaultLoader: m.default,
            imgConf: i,
            blurComplete: b,
            showAltText: w
        });
        return (0, o.jsxs)(o.Fragment, {
            children: [(0, o.jsx)(_, { ...x,
                unoptimized: P.unoptimized,
                placeholder: P.placeholder,
                fill: P.fill,
                onLoadRef: p,
                onLoadingCompleteRef: h,
                setBlurComplete: v,
                setShowAltText: j,
                sizesInput: e.sizes,
                ref: t
            }), P.preload ? (0, o.jsx)(y, {
                isAppRouter: !r,
                imgAttributes: x
            }) : null]
        })
    });
    ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
        value: !0
    }), Object.assign(r.default, r), t.exports = r.default)
}, 94909, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    });
    var n = {
        default: function() {
            return d
        },
        getImageProps: function() {
            return u
        }
    };
    for (var i in n) Object.defineProperty(r, i, {
        enumerable: !0,
        get: n[i]
    });
    let o = e.r(55682),
        a = e.r(8927),
        l = e.r(85437),
        s = o._(e.r(1948));

    function u(e) {
        let {
            props: t
        } = (0, a.getImgProps)(e, {
            defaultLoader: s.default,
            imgConf: {
                deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
                imageSizes: [32, 48, 64, 96, 128, 256, 384],
                qualities: [75],
                path: "/_next/image",
                loader: "default",
                dangerouslyAllowSVG: !1,
                unoptimized: !1
            }
        });
        for (let [e, r] of Object.entries(t)) void 0 === r && delete t[e];
        return {
            props: t
        }
    }
    let d = l.Image
}, 57688, (e, t, r) => {
    t.exports = e.r(94909)
}, 90979, e => {
    "use strict";
    var t = e.i(43476),
        r = e.i(57688);

    function n() {
        return (0, t.jsxs)(t.Fragment, {
            children: [(0, t.jsx)("a", {
                href: "https://www.instagram.com/futuredesks_podcast/",
                target: "_blank",
                className: " fixed left-3 bottom-4 z-50 sm:left-5 sm:bottom-6 md:left-6 md:bottom-8 transition-transform duration-300 hover:scale-125 hover:-translate-y-2 hover:rotate-6 animate-floatingSmooth ",
                children: (0, t.jsx)("div", {
                    className: " w-13 h-13       /* mobile */ sm:w-12 sm:h-12 /* tablets */ md:w-14 md:h-14 /* small laptops */ lg:w-14 lg:h-14 /* large screens */ ",
                    children: (0, t.jsx)(r.default, {
                        src: "/common/Insta.svg",
                        alt: "Instagram",
                        fill: !0,
                        className: " object-contain drop-shadow-[0_0_8px_rgba(255,0,150,0.25)] hover:drop-shadow-[0_0_15px_rgba(255,50,180,0.45)] transition-all duration-300 "
                    })
                })
            }), (0, t.jsx)("a", {
                href: "https://wa.me/+918595669310",
                target: "_blank",
                className: " fixed right-3 bottom-4 z-50 sm:right-5 sm:bottom-6 md:right-6 md:bottom-8 transition-transform duration-300 hover:scale-125 hover:-translate-y-2 hover:-rotate-6 animate-floatingSmooth ",
                children: (0, t.jsx)("div", {
                    className: " w-15 h-15 sm:w-12 sm:h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 ",
                    children: (0, t.jsx)(r.default, {
                        src: "/common/WhatsApp.svg",
                        alt: "WhatsApp",
                        fill: !0,
                        className: " object-contain drop-shadow-[0_0_8px_rgba(0,255,70,0.25)] hover:drop-shadow-[0_0_15px_rgba(0,255,100,0.45)] transition-all duration-300 "
                    })
                })
            })]
        })
    }
    e.s(["default", () => n])
}]);