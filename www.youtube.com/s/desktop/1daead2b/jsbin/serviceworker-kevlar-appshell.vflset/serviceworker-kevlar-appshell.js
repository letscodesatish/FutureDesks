'use strict';
var r, aa = typeof Object.defineProperties == "function" ? Object.defineProperty : function(a, b, c) {
    if (a == Array.prototype || a == Object.prototype) return a;
    a[b] = c.value;
    return a
};

function ba(a) {
    a = ["object" == typeof globalThis && globalThis, a, "object" == typeof window && window, "object" == typeof self && self, "object" == typeof global && global];
    for (var b = 0; b < a.length; ++b) {
        var c = a[b];
        if (c && c.Math == Math) return c
    }
    throw Error("Cannot find global object");
}
var ca = ba(this);

function da(a, b) {
    if (b) a: {
        var c = ca;a = a.split(".");
        for (var d = 0; d < a.length - 1; d++) {
            var e = a[d];
            if (!(e in c)) break a;
            c = c[e]
        }
        a = a[a.length - 1];d = c[a];b = b(d);b != d && b != null && aa(c, a, {
            configurable: !0,
            writable: !0,
            value: b
        })
    }
}

function ea(a) {
    function b(d) {
        return a.next(d)
    }

    function c(d) {
        return a.throw(d)
    }
    return new Promise(function(d, e) {
        function f(g) {
            g.done ? d(g.value) : Promise.resolve(g.value).then(b, c).then(f, e)
        }
        f(a.next())
    })
}

function u(a) {
    return ea(a())
}
da("globalThis", function(a) {
    return a || ca
});
da("Symbol.dispose", function(a) {
    return a ? a : Symbol("Symbol.dispose")
});
da("Object.values", function(a) {
    return a ? a : function(b) {
        var c = [],
            d;
        for (d in b) Object.prototype.hasOwnProperty.call(b, d) && c.push(b[d]);
        return c
    }
});
da("Array.prototype.includes", function(a) {
    return a ? a : function(b, c) {
        var d = this;
        d instanceof String && (d = String(d));
        var e = d.length;
        c = c || 0;
        for (c < 0 && (c = Math.max(c + e, 0)); c < e; c++) {
            var f = d[c];
            if (f === b || Object.is(f, b)) return !0
        }
        return !1
    }
});
da("Object.entries", function(a) {
    return a ? a : function(b) {
        var c = [],
            d;
        for (d in b) Object.prototype.hasOwnProperty.call(b, d) && c.push([d, b[d]]);
        return c
    }
});

function fa(a, b) {
    a instanceof String && (a += "");
    var c = 0,
        d = !1,
        e = {
            next: function() {
                if (!d && c < a.length) {
                    var f = c++;
                    return {
                        value: b(f, a[f]),
                        done: !1
                    }
                }
                d = !0;
                return {
                    done: !0,
                    value: void 0
                }
            }
        };
    e[Symbol.iterator] = function() {
        return e
    };
    return e
}
da("Array.prototype.values", function(a) {
    return a ? a : function() {
        return fa(this, function(b, c) {
            return c
        })
    }
});
da("String.prototype.matchAll", function(a) {
    return a ? a : function(b) {
        if (b instanceof RegExp && !b.global) throw new TypeError("RegExp passed into String.prototype.matchAll() must have global tag.");
        var c = new RegExp(b, b instanceof RegExp ? void 0 : "g"),
            d = this,
            e = !1,
            f = {
                next: function() {
                    if (e) return {
                        value: void 0,
                        done: !0
                    };
                    var g = c.exec(d);
                    if (!g) return e = !0, {
                        value: void 0,
                        done: !0
                    };
                    g[0] === "" && (c.lastIndex += 1);
                    return {
                        value: g,
                        done: !1
                    }
                }
            };
        f[Symbol.iterator] = function() {
            return f
        };
        return f
    }
});
da("Promise.prototype.finally", function(a) {
    return a ? a : function(b) {
        return this.then(function(c) {
            return Promise.resolve(b()).then(function() {
                return c
            })
        }, function(c) {
            return Promise.resolve(b()).then(function() {
                throw c;
            })
        })
    }
});
/*

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/
var v = this || self;

function y(a, b) {
    var c = z("CLOSURE_FLAGS");
    a = c && c[a];
    return a != null ? a : b
}

function z(a, b) {
    a = a.split(".");
    b = b || v;
    for (var c = 0; c < a.length; c++)
        if (b = b[a[c]], b == null) return null;
    return b
}

function ha(a) {
    var b = typeof a;
    b = b != "object" ? b : a ? Array.isArray(a) ? "array" : b : "null";
    return b == "array" || b == "object" && typeof a.length == "number"
}

function ia(a, b, c) {
    return a.call.apply(a.bind, arguments)
}

function ja(a, b, c) {
    if (!a) throw Error();
    if (arguments.length > 2) {
        var d = Array.prototype.slice.call(arguments, 2);
        return function() {
            var e = Array.prototype.slice.call(arguments);
            Array.prototype.unshift.apply(e, d);
            return a.apply(b, e)
        }
    }
    return function() {
        return a.apply(b, arguments)
    }
}

function ka(a, b, c) {
    ka = Function.prototype.bind && Function.prototype.bind.toString().indexOf("native code") != -1 ? ia : ja;
    return ka.apply(null, arguments)
}

function A(a, b) {
    a = a.split(".");
    for (var c = v, d; a.length && (d = a.shift());) a.length || b === void 0 ? c[d] && c[d] !== Object.prototype[d] ? c = c[d] : c = c[d] = {} : c[d] = b
}

function la(a) {
    return a
}

function ma(a, b) {
    function c() {}
    c.prototype = b.prototype;
    a.mb = b.prototype;
    a.prototype = new c;
    a.prototype.constructor = a;
    a.Vb = function(d, e, f) {
        for (var g = Array(arguments.length - 2), h = 2; h < arguments.length; h++) g[h - 2] = arguments[h];
        return b.prototype[e].apply(d, g)
    }
};

function na(a, b) {
    if (Error.captureStackTrace) Error.captureStackTrace(this, na);
    else {
        let c = Error().stack;
        c && (this.stack = c)
    }
    a && (this.message = String(a));
    b !== void 0 && (this.cause = b)
}
ma(na, Error);
na.prototype.name = "CustomError";
const oa = String.prototype.trim ? function(a) {
    return a.trim()
} : function(a) {
    return /^[\s\xa0]*([\s\S]*?)[\s\xa0]*$/.exec(a)[1]
};
/*

 Copyright Google LLC
 SPDX-License-Identifier: Apache-2.0
*/
let pa = globalThis.trustedTypes,
    ra;

function sa() {
    var a = null;
    if (!pa) return a;
    try {
        let b = c => c;
        a = pa.createPolicy("goog#html", {
            createHTML: b,
            createScript: b,
            createScriptURL: b
        })
    } catch (b) {}
    return a
};
var ta = class {
    constructor(a) {
        this.h = a
    }
    toString() {
        return this.h + ""
    }
};
var ua = /^\s*(?!javascript:)(?:[\w+.-]+:|[^:/?#]*(?:[/?#]|$))/i;

function va(a, b = `unexpected value ${a}!`) {
    throw Error(b);
};

function wa(a, b) {
    Array.prototype.forEach.call(a, b, void 0)
}

function xa(a, b) {
    return Array.prototype.map.call(a, b, void 0)
}

function ya(a, b) {
    b = Array.prototype.indexOf.call(a, b, void 0);
    b >= 0 && Array.prototype.splice.call(a, b, 1)
}

function za(a) {
    var b = a.length;
    if (b > 0) {
        let c = Array(b);
        for (let d = 0; d < b; d++) c[d] = a[d];
        return c
    }
    return []
}

function Aa(a, b) {
    for (let c = 1; c < arguments.length; c++) {
        let d = arguments[c];
        if (ha(d)) {
            let e = a.length || 0,
                f = d.length || 0;
            a.length = e + f;
            for (let g = 0; g < f; g++) a[e + g] = d[g]
        } else a.push(d)
    }
};

function Ba(a, b) {
    a.__closure__error__context__984382 || (a.__closure__error__context__984382 = {});
    a.__closure__error__context__984382.severity = b
};

function Ca(a) {
    var b = z("window.location.href");
    a == null && (a = 'Unknown Error of type "null/undefined"');
    if (typeof a === "string") return {
        message: a,
        name: "Unknown error",
        lineNumber: "Not available",
        fileName: b,
        stack: "Not available"
    };
    var c = !1;
    try {
        var d = a.lineNumber || a.line || "Not available"
    } catch (f) {
        d = "Not available", c = !0
    }
    try {
        var e = a.fileName || a.filename || a.sourceURL || v.$googDebugFname || b
    } catch (f) {
        e = "Not available", c = !0
    }
    b = Da(a);
    if (!(!c && a.lineNumber && a.fileName && a.stack && a.message && a.name)) {
        c = a.message;
        if (c ==
            null) {
            if (a.constructor && a.constructor instanceof Function) {
                if (a.constructor.name) c = a.constructor.name;
                else if (c = a.constructor, Ea[c]) c = Ea[c];
                else {
                    c = String(c);
                    if (!Ea[c]) {
                        let f = /function\s+([^\(]+)/m.exec(c);
                        Ea[c] = f ? f[1] : "[Anonymous]"
                    }
                    c = Ea[c]
                }
                c = 'Unknown Error of type "' + c + '"'
            } else c = "Unknown Error of unknown type";
            typeof a.toString === "function" && Object.prototype.toString !== a.toString && (c += ": " + a.toString())
        }
        return {
            message: c,
            name: a.name || "UnknownError",
            lineNumber: d,
            fileName: e,
            stack: b || "Not available"
        }
    }
    return {
        message: a.message,
        name: a.name,
        lineNumber: a.lineNumber,
        fileName: a.fileName,
        stack: b
    }
}

function Da(a, b) {
    b || (b = {});
    b[Fa(a)] = !0;
    var c = a.stack || "",
        d = a.cause;
    d && !b[Fa(d)] && (c += "\nCaused by: ", d.stack && d.stack.indexOf(d.toString()) == 0 || (c += typeof d === "string" ? d : d.message + "\n"), c += Da(d, b));
    a = a.errors;
    if (Array.isArray(a)) {
        d = 1;
        let e;
        for (e = 0; e < a.length && !(d > 4); e++) b[Fa(a[e])] || (c += "\nInner error " + d++ + ": ", a[e].stack && a[e].stack.indexOf(a[e].toString()) == 0 || (c += typeof a[e] === "string" ? a[e] : a[e].message + "\n"), c += Da(a[e], b));
        e < a.length && (c += "\n... " + (a.length - e) + " more inner errors")
    }
    return c
}

function Fa(a) {
    var b = "";
    typeof a.toString === "function" && (b = "" + a);
    return b + a.stack
}
var Ea = {};
const Ga = RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");

function Ha(a) {
    return (a = a.match(Ga)[3] || null) ? decodeURI(a) : a
}

function Ia(a) {
    var b = a.match(Ga);
    a = b[5];
    var c = b[6];
    b = b[7];
    var d = "";
    a && (d += a);
    c && (d += "?" + c);
    b && (d += "#" + b);
    return d
}

function Ja(a) {
    var b = a.indexOf("#");
    return b < 0 ? a : a.slice(0, b)
}

function Ka(a, b) {
    if (a) {
        a = a.split("&");
        for (let c = 0; c < a.length; c++) {
            let d = a[c].indexOf("="),
                e, f = null;
            d >= 0 ? (e = a[c].substring(0, d), f = a[c].substring(d + 1)) : e = a[c];
            b(e, f ? decodeURIComponent(f.replace(/\+/g, " ")) : "")
        }
    }
}

function La(a, b, c) {
    if (Array.isArray(b))
        for (let d = 0; d < b.length; d++) La(a, String(b[d]), c);
    else b != null && c.push(a + (b === "" ? "" : "=" + encodeURIComponent(String(b))))
}

function Ma(a) {
    var b = [];
    for (let c in a) La(c, a[c], b);
    return b.join("&")
}

function Na(a, b, c, d) {
    for (var e = c.length;
        (b = a.indexOf(c, b)) >= 0 && b < d;) {
        var f = a.charCodeAt(b - 1);
        if (f == 38 || f == 63)
            if (f = a.charCodeAt(b + e), !f || f == 61 || f == 38 || f == 35) return b;
        b += e + 1
    }
    return -1
}
const Oa = /#|$/,
    Pa = /[?&]($|#)/;

function Qa() {
    throw Error("Invalid UTF8");
}

function Ra(a, b) {
    b = String.fromCharCode.apply(null, b);
    return a == null ? b : a + b
}
let Sa = void 0,
    Ta;
const Ua = typeof TextDecoder !== "undefined";

function Wa(a) {
    v.setTimeout(() => {
        throw a;
    }, 0)
};
const Xa = y(1, !0);
var Ya = y(610401301, !1);
y(899588437, !1);
y(772657768, !0);
y(513659523, !1);
y(568333945, !0);
y(1331761403, !1);
y(651175828, !1);
y(722764542, !1);
y(748402145, !1);
y(748402146, !1);
var Za = y(748402147, !0);
y(861377723, !1);
y(861377724, Xa);
y(869336903, !1);
y(882674507, !1);
y(869336904, Xa);
y(869336905, Xa);
y(919444824, !1);
y(931468047, !1);
y(928875398, !1);
y(683749201, !1);
y(2147483644, !1);
y(2147483645, !1);
y(2147483646, Xa);
y(2147483647, !0);

function $a() {
    var a = v.navigator;
    return a && (a = a.userAgent) ? a : ""
}
var ab;
const bb = v.navigator;
ab = bb ? bb.userAgentData || null : null;

function cb(a) {
    if (!Ya || !ab) return !1;
    for (let b = 0; b < ab.brands.length; b++) {
        let {
            brand: c
        } = ab.brands[b];
        if (c && c.indexOf(a) != -1) return !0
    }
    return !1
}

function B(a) {
    return $a().indexOf(a) != -1
};

function db() {
    return Ya ? !!ab && ab.brands.length > 0 : !1
};

function eb() {
    return B("iPhone") && !B("iPod") && !B("iPad")
};
var fb = Ya && ab && ab.platform ? ab.platform === "Android" : B("Android");
const gb = eb() || B("iPod"),
    hb = B("iPad"),
    ib = B("Safari") && !((db() ? cb("Chromium") : (B("Chrome") || B("CriOS")) && (db() || !B("Edge")) || B("Silk")) || (db() ? 0 : B("Coast")) || (db() ? 0 : B("Opera")) || (db() ? 0 : B("Edge")) || (db() ? cb("Microsoft Edge") : B("Edg/")) || (db() ? cb("Opera") : B("OPR")) || B("Firefox") || B("FxiOS") || B("Silk") || B("Android")) && !(eb() || B("iPad") || B("iPod"));
const jb = {};
let kb = null;

function lb(a, b) {
    b === void 0 && (b = 0);
    mb();
    b = jb[b];
    for (var c = Array(Math.floor(a.length / 3)), d = b[64] || "", e = 0, f = 0; e < a.length - 2; e += 3) {
        var g = a[e],
            h = a[e + 1],
            k = a[e + 2],
            l = b[g >> 2];
        g = b[(g & 3) << 4 | h >> 4];
        h = b[(h & 15) << 2 | k >> 6];
        k = b[k & 63];
        c[f++] = "" + l + g + h + k
    }
    l = 0;
    k = d;
    switch (a.length - e) {
        case 2:
            l = a[e + 1], k = b[(l & 15) << 2] || d;
        case 1:
            a = a[e], c[f] = "" + b[a >> 2] + b[(a & 3) << 4 | l >> 4] + k + d
    }
    return c.join("")
}

function nb(a) {
    var b = a.length,
        c = b * 3 / 4;
    c % 3 ? c = Math.floor(c) : "=.".indexOf(a[b - 1]) != -1 && (c = "=.".indexOf(a[b - 2]) != -1 ? c - 2 : c - 1);
    var d = new Uint8Array(c),
        e = 0;
    ob(a, function(f) {
        d[e++] = f
    });
    return e !== c ? d.subarray(0, e) : d
}

function ob(a, b) {
    function c(e) {
        for (; d < a.length;) {
            let f = a.charAt(d++),
                g = kb[f];
            if (g != null) return g;
            if (!/^[\s\xa0]*$/.test(f)) throw Error("Unknown base64 encoding at char: " + f);
        }
        return e
    }
    mb();
    for (var d = 0;;) {
        let e = c(-1),
            f = c(0),
            g = c(64),
            h = c(64);
        if (h === 64 && e === -1) break;
        b(e << 2 | f >> 4);
        g != 64 && (b(f << 4 & 240 | g >> 2), h != 64 && b(g << 6 & 192 | h))
    }
}

function mb() {
    if (!kb) {
        kb = {};
        var a = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),
            b = ["+/=", "+/", "-_=", "-_.", "-_"];
        for (let c = 0; c < 5; c++) {
            let d = a.concat(b[c].split(""));
            jb[c] = d;
            for (let e = 0; e < d.length; e++) {
                let f = d[e];
                kb[f] === void 0 && (kb[f] = e)
            }
        }
    }
};
var pb = typeof Uint8Array !== "undefined",
    qb = !(db() ? 0 : B("Trident") || B("MSIE")) && typeof btoa === "function";
const rb = /[-_.]/g,
    sb = {
        "-": "+",
        _: "/",
        ".": "="
    };

function tb(a) {
    return sb[a] || ""
}

function ub(a) {
    if (!qb) return nb(a);
    a = rb.test(a) ? a.replace(rb, tb) : a;
    a = atob(a);
    var b = new Uint8Array(a.length);
    for (let c = 0; c < a.length; c++) b[c] = a.charCodeAt(c);
    return b
}
var vb = {};

function wb() {
    return xb || (xb = new yb(null, vb))
}

function zb(a) {
    Ab(vb);
    var b = a.h;
    b = b == null || pb && b != null && b instanceof Uint8Array ? b : typeof b === "string" ? ub(b) : null;
    return b == null ? b : a.h = b
}
var yb = class {
    sizeBytes() {
        var a = zb(this);
        return a ? a.length : 0
    }
    constructor(a, b) {
        Ab(b);
        this.h = a;
        if (a != null && a.length === 0) throw Error("ByteString should be constructed with non-empty values");
    }
};
let xb;

function Ab(a) {
    if (a !== vb) throw Error("illegal external caller");
};
let Bb = void 0;

function Cb(a) {
    a = Error(a);
    Ba(a, "warning");
    return a
}

function Db(a, b) {
    if (a != null) {
        var c;
        var d = (c = Bb) != null ? c : Bb = {};
        c = d[a] || 0;
        c >= b || (d[a] = c + 1, a = Error(), Ba(a, "incident"), Wa(a))
    }
};

function Eb() {
    return typeof BigInt === "function"
};
var Fb = typeof Symbol === "function" && typeof Symbol() === "symbol";

function Gb(a, b, c = !1) {
    return typeof Symbol === "function" && typeof Symbol() === "symbol" ? c && Symbol.for && a ? Symbol.for(a) : a != null ? Symbol(a) : Symbol() : b
}
var Hb = Gb("jas", void 0, !0),
    Ib = Gb(void 0, "1oa"),
    Jb = Gb(void 0, Symbol()),
    Kb = Gb(void 0, "0ubs"),
    Lb = Gb(void 0, "0actk"),
    Mb = Gb("m_m", "fc", !0);
[...Object.values({
    Db: 1,
    Cb: 2,
    Bb: 4,
    Kb: 8,
    Qb: 16,
    Ib: 32,
    sb: 64,
    zb: 128,
    xb: 256,
    Pb: 512,
    yb: 1024,
    Ab: 2048,
    Jb: 4096,
    Eb: 8192
})];
const Nb = {
        ab: {
            value: 0,
            configurable: !0,
            writable: !0,
            enumerable: !1
        }
    },
    Ob = Object.defineProperties,
    D = Fb ? Hb : "ab";
var Pb;
const Qb = [];
E(Qb, 7);
Pb = Object.freeze(Qb);

function Rb(a, b) {
    Fb || D in a || Ob(a, Nb);
    a[D] |= b
}

function E(a, b) {
    Fb || D in a || Ob(a, Nb);
    a[D] = b
};
var Sb = {};

function Tb(a, b) {
    return b === void 0 ? a.h !== Ub && !!(2 & (a.v[D] | 0)) : !!(2 & b) && a.h !== Ub
}
const Ub = {};
var Vb = Object.freeze({});

function Wb(a, b, c) {
    var d = b & 128 ? 0 : -1,
        e = a.length,
        f;
    if (f = !!e) f = a[e - 1], f = f != null && typeof f === "object" && f.constructor === Object;
    var g = e + (f ? -1 : 0);
    for (b = b & 128 ? 1 : 0; b < g; b++) c(b - d, a[b]);
    if (f) {
        a = a[e - 1];
        for (let h in a) !isNaN(h) && c(+h, a[h])
    }
}
var Xb = {};

function Yb(a) {
    a.dc = !0;
    return a
};
var Zb = Yb(a => typeof a === "number"),
    $b = Yb(a => typeof a === "string"),
    ac = Yb(a => typeof a === "boolean"),
    bc = Yb(a => a != null && typeof a === "object" && typeof a.then === "function"),
    cc = Yb(a => !!a && (typeof a === "object" || typeof a === "function"));
var dc = typeof v.BigInt === "function" && typeof v.BigInt(0) === "bigint";

function ec(a) {
    var b = a;
    if ($b(b)) {
        if (!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(b)) throw Error(String(b));
    } else if (Zb(b) && !Number.isSafeInteger(b)) throw Error(String(b));
    return dc ? BigInt(a) : a = ac(a) ? a ? "1" : "0" : $b(a) ? a.trim() || "0" : String(a)
}
var lc = Yb(a => dc ? a >= fc && a <= hc : a[0] === "-" ? ic(a, jc) : ic(a, kc));
const jc = Number.MIN_SAFE_INTEGER.toString(),
    fc = dc ? BigInt(Number.MIN_SAFE_INTEGER) : void 0,
    kc = Number.MAX_SAFE_INTEGER.toString(),
    hc = dc ? BigInt(Number.MAX_SAFE_INTEGER) : void 0;

function ic(a, b) {
    if (a.length > b.length) return !1;
    if (a.length < b.length || a === b) return !0;
    for (let c = 0; c < a.length; c++) {
        let d = a[c],
            e = b[c];
        if (d > e) return !1;
        if (d < e) return !0
    }
};
const mc = typeof Uint8Array.prototype.slice === "function";
let F = 0,
    nc = 0;

function oc(a) {
    var b = a >>> 0;
    F = b;
    nc = (a - b) / 4294967296 >>> 0
}

function pc(a) {
    if (a < 0) {
        oc(0 - a);
        let [b, c] = qc(F, nc);
        F = b >>> 0;
        nc = c >>> 0
    } else oc(a)
}

function rc(a, b) {
    b >>>= 0;
    a >>>= 0;
    if (b <= 2097151) var c = "" + (4294967296 * b + a);
    else Eb() ? c = "" + (BigInt(b) << BigInt(32) | BigInt(a)) : (c = (a >>> 24 | b << 8) & 16777215, b = b >> 16 & 65535, a = (a & 16777215) + c * 6777216 + b * 6710656, c += b * 8147497, b *= 2, a >= 1E7 && (c += a / 1E7 >>> 0, a %= 1E7), c >= 1E7 && (b += c / 1E7 >>> 0, c %= 1E7), c = b + sc(c) + sc(a));
    return c
}

function sc(a) {
    a = String(a);
    return "0000000".slice(a.length) + a
}

function tc() {
    var a = F,
        b = nc;
    if (b & 2147483648)
        if (Eb()) a = "" + (BigInt(b | 0) << BigInt(32) | BigInt(a >>> 0));
        else {
            let [c, d] = qc(a, b);
            a = "-" + rc(c, d)
        }
    else a = rc(a, b);
    return a
}

function qc(a, b) {
    b = ~b;
    a ? a = ~a + 1 : b += 1;
    return [a, b]
};
const uc = typeof BigInt === "function" ? BigInt.asIntN : void 0,
    vc = Number.isSafeInteger,
    wc = Number.isFinite,
    xc = Math.trunc;

function yc(a) {
    return a.displayName || a.name || "unknown type name"
}
const zc = /^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;

function Ac(a) {
    switch (typeof a) {
        case "bigint":
            return !0;
        case "number":
            return wc(a);
        case "string":
            return zc.test(a);
        default:
            return !1
    }
}

function Bc(a) {
    if (a == null) return a;
    if (typeof a === "string" && a) a = +a;
    else if (typeof a !== "number") return;
    return wc(a) ? a | 0 : void 0
}

function Cc(a) {
    var b = void 0;
    b != null || (b = 1024);
    if (!Ac(a)) throw Cb("int64");
    var c = typeof a;
    switch (b) {
        case 512:
            switch (c) {
                case "string":
                    return Dc(a);
                case "bigint":
                    return String(uc(64, a));
                default:
                    return Ec(a)
            }
        case 1024:
            switch (c) {
                case "string":
                    return b = xc(Number(a)), vc(b) ? a = ec(b) : (b = a.indexOf("."), b !== -1 && (a = a.substring(0, b)), a = Eb() ? ec(uc(64, BigInt(a))) : ec(Fc(a))), a;
                case "bigint":
                    return ec(uc(64, a));
                default:
                    return vc(a) ? ec(Gc(a)) : ec(Ec(a))
            }
        case 0:
            switch (c) {
                case "string":
                    return Dc(a);
                case "bigint":
                    return ec(uc(64,
                        a));
                default:
                    return Gc(a)
            }
        default:
            return va(b, "Unknown format requested type for int64")
    }
}

function Fc(a) {
    var b = a.length;
    if (a[0] === "-" ? b < 20 || b === 20 && a <= "-9223372036854775808" : b < 19 || b === 19 && a <= "9223372036854775807") return a;
    if (a.length < 16) pc(Number(a));
    else if (Eb()) a = BigInt(a), F = Number(a & BigInt(4294967295)) >>> 0, nc = Number(a >> BigInt(32) & BigInt(4294967295));
    else {
        b = +(a[0] === "-");
        nc = F = 0;
        let c = a.length;
        for (let d = 0 + b, e = (c - b) % 6 + b; e <= c; d = e, e += 6) {
            let f = Number(a.slice(d, e));
            nc *= 1E6;
            F = F * 1E6 + f;
            F >= 4294967296 && (nc += Math.trunc(F / 4294967296), nc >>>= 0, F >>>= 0)
        }
        if (b) {
            let [d, e] = qc(F, nc);
            F = d;
            nc = e
        }
    }
    return tc()
}

function Gc(a) {
    Ac(a);
    a = xc(a);
    if (!vc(a)) {
        pc(a);
        var b = F,
            c = nc;
        if (a = c & 2147483648) b = ~b + 1 >>> 0, c = ~c >>> 0, b == 0 && (c = c + 1 >>> 0);
        let d = c * 4294967296 + (b >>> 0);
        b = Number.isSafeInteger(d) ? d : rc(b, c);
        a = typeof b === "number" ? a ? -b : b : a ? "-" + b : b
    }
    return a
}

function Ec(a) {
    Ac(a);
    a = xc(a);
    vc(a) ? a = String(a) : (pc(a), a = tc());
    return a
}

function Dc(a) {
    Ac(a);
    var b = xc(Number(a));
    if (vc(b)) return String(b);
    b = a.indexOf(".");
    b !== -1 && (a = a.substring(0, b));
    return Fc(a)
}

function Hc(a) {
    if (a != null && typeof a !== "string") throw Error();
    return a
}

function Ic(a) {
    return a == null || typeof a === "string" ? a : void 0
}

function Jc(a, b) {
    if (!(a instanceof b)) throw Error(`Expected instanceof ${yc(b)} but got ${a&&yc(a.constructor)}`);
    return a
}

function Kc(a, b, c) {
    if (a != null && a[Mb] === Sb) return a;
    if (Array.isArray(a)) {
        var d = a[D] | 0;
        c = d | c & 32 | c & 2;
        c !== d && E(a, c);
        return new b(a)
    }
};

function Lc(a) {
    return a
};

function Mc(a) {
    var b = la(Jb);
    return b ? a[b] : void 0
}

function Nc(a, b) {
    for (let c in a) !isNaN(c) && b(a, +c, a[c])
}

function Oc(a) {
    var b = new Pc;
    Nc(a, (c, d, e) => {
        b[d] = Array.prototype.slice.call(e)
    });
    b.h = a.h;
    return b
}
var Pc = class {};

function Qc(a, b) {
    b < 100 || Db(Kb, 1)
};

function Rc(a, b, c, d) {
    var e = d !== void 0;
    d = !!d;
    var f = la(Jb),
        g;
    !e && Fb && f && (g = a[f]) && Nc(g, Qc);
    f = [];
    var h = a.length;
    g = 4294967295;
    var k = !1,
        l = !!(b & 64),
        m = l ? b & 128 ? 0 : -1 : void 0;
    if (!(b & 1)) {
        var p = h && a[h - 1];
        p != null && typeof p === "object" && p.constructor === Object ? (h--, g = h) : p = void 0;
        if (l && !(b & 128) && !e) {
            k = !0;
            var q;
            g = ((q = Sc) != null ? q : Lc)(g - m, m, a, p, void 0) + m
        }
    }
    b = void 0;
    for (q = 0; q < h; q++) {
        let t = a[q];
        if (t != null && (t = c(t, d)) != null)
            if (l && q >= g) {
                let w = q - m;
                var n = void 0;
                ((n = b) != null ? n : b = {})[w] = t
            } else f[q] = t
    }
    if (p)
        for (let t in p) {
            n = p[t];
            if (n == null || (n = c(n, d)) == null) continue;
            h = +t;
            let w;
            if (l && !Number.isNaN(h) && (w = h + m) < g) f[w] = n;
            else {
                let x;
                ((x = b) != null ? x : b = {})[t] = n
            }
        }
    b && (k ? f.push(b) : f[g] = b);
    e && la(Jb) && (a = Mc(a)) && a instanceof Pc && (f[Jb] = Oc(a));
    return f
}

function Tc(a) {
    switch (typeof a) {
        case "number":
            return Number.isFinite(a) ? a : "" + a;
        case "bigint":
            return lc(a) ? Number(a) : "" + a;
        case "boolean":
            return a ? 1 : 0;
        case "object":
            if (Array.isArray(a)) {
                var b = a[D] | 0;
                return a.length === 0 && b & 1 ? void 0 : Rc(a, b, Tc)
            }
            if (a != null && a[Mb] === Sb) return Uc(a);
            if (a instanceof yb) {
                let e = a.h;
                if (e == null) a = "";
                else if (typeof e === "string") a = e;
                else {
                    if (qb) {
                        b = "";
                        for (var c = 0, d = e.length - 10240; c < d;) b += String.fromCharCode.apply(null, e.subarray(c, c += 10240));
                        b += String.fromCharCode.apply(null, c ? e.subarray(c) :
                            e);
                        b = btoa(b)
                    } else b = lb(e);
                    a = a.h = b
                }
                return a
            }
            return
    }
    return a
}
let Sc;

function Uc(a) {
    a = a.v;
    return Rc(a, a[D] | 0, Tc)
};
let Vc, Wc;

function Xc(a) {
    switch (typeof a) {
        case "boolean":
            return Vc || (Vc = [0, void 0, !0]);
        case "number":
            return a > 0 ? void 0 : a === 0 ? Wc || (Wc = [0, void 0]) : [-a, void 0];
        case "string":
            return [0, a];
        case "object":
            return a
    }
}

function Yc(a, b) {
    return Zc(a, b[0], b[1])
}

function Zc(a, b, c, d = 0) {
    if (a == null) {
        var e = 32;
        c ? (a = [c], e |= 128) : a = [];
        b && (e = e & -16760833 | (b & 1023) << 14)
    } else {
        if (!Array.isArray(a)) throw Error("narr");
        e = a[D] | 0;
        if (Za && 1 & e) throw Error("rfarr");
        2048 & e && !(2 & e) && $c();
        if (e & 256) throw Error("farr");
        if (e & 64) return (e | d) !== e && E(a, e | d), a;
        if (c && (e |= 128, c !== a[0])) throw Error("mid");
        a: {
            c = a;e |= 64;
            var f = c.length;
            if (f) {
                var g = f - 1;
                let k = c[g];
                if (k != null && typeof k === "object" && k.constructor === Object) {
                    b = e & 128 ? 0 : -1;
                    g -= b;
                    if (g >= 1024) throw Error("pvtlmt");
                    for (var h in k) f = +h, f < g &&
                        (c[f + b] = k[h], delete k[h]);
                    e = e & -16760833 | (g & 1023) << 14;
                    break a
                }
            }
            if (b) {
                h = Math.max(b, f - (e & 128 ? 0 : -1));
                if (h > 1024) throw Error("spvt");
                e = e & -16760833 | (h & 1023) << 14
            }
        }
    }
    E(a, e | 64 | d);
    return a
}

function $c() {
    if (Za) throw Error("carr");
    Db(Lb, 5)
};

function ad(a, b) {
    if (typeof a !== "object") return a;
    if (Array.isArray(a)) {
        var c = a[D] | 0;
        a.length === 0 && c & 1 ? a = void 0 : c & 2 || (!b || 4096 & c || 16 & c ? a = bd(a, c, !1, b && !(c & 16)) : (Rb(a, 34), c & 4 && Object.freeze(a)));
        return a
    }
    if (a != null && a[Mb] === Sb) return b = a.v, c = b[D] | 0, Tb(a, c) ? a : cd(a, b, c) ? dd(a, b) : bd(b, c);
    if (a instanceof yb) return a
}

function dd(a, b, c) {
    a = new a.constructor(b);
    c && (a.h = Ub);
    a.i = Ub;
    return a
}

function bd(a, b, c, d) {
    d != null || (d = !!(34 & b));
    a = Rc(a, b, ad, d);
    d = 32;
    c && (d |= 2);
    b = b & 16769217 | d;
    E(a, b);
    return a
}

function ed(a) {
    var b = a.v,
        c = b[D] | 0;
    return Tb(a, c) ? cd(a, b, c) ? dd(a, b, !0) : new a.constructor(bd(b, c, !1)) : a
}

function fd(a) {
    if (a.h !== Ub) return !1;
    var b = a.v;
    b = bd(b, b[D] | 0);
    Rb(b, 2048);
    a.v = b;
    a.h = void 0;
    a.i = void 0;
    return !0
}

function gd(a) {
    if (!fd(a) && Tb(a, a.v[D] | 0)) throw Error();
}

function hd(a, b) {
    b === void 0 && (b = a[D] | 0);
    b & 32 && !(b & 4096) && E(a, b | 4096)
}

function cd(a, b, c) {
    return c & 2 ? !0 : c & 32 && !(c & 4096) ? (E(b, c | 2), a.h = Ub, !0) : !1
};
const id = {};

function G(a, b, c, d) {
    Object.isExtensible(a);
    b = jd(a.v, b, c);
    if (b !== null || d && a.i !== Ub) return b
}

function jd(a, b, c, d) {
    if (b === -1) return null;
    var e = b + (c ? 0 : -1),
        f = a.length - 1;
    if (!(f < 1 + (c ? 0 : -1))) {
        if (e >= f) {
            var g = a[f];
            if (g != null && typeof g === "object" && g.constructor === Object) {
                c = g[b];
                var h = !0
            } else if (e === f) c = g;
            else return
        } else c = a[e];
        if (d && c != null) {
            d = d(c);
            if (d == null) return d;
            if (!Object.is(d, c)) return h ? g[b] = d : a[e] = d, d
        }
        return c
    }
}

function kd(a, b, c) {
    gd(a);
    var d = a.v;
    ld(d, d[D] | 0, b, c);
    return a
}

function ld(a, b, c, d, e) {
    var f = c + (e ? 0 : -1),
        g = a.length - 1;
    if (g >= 1 + (e ? 0 : -1) && f >= g) {
        let h = a[g];
        if (h != null && typeof h === "object" && h.constructor === Object) return h[c] = d, b
    }
    if (f <= g) return a[f] = d, b;
    if (d !== void 0) {
        let h;
        g = ((h = b) != null ? h : b = a[D] | 0) >> 14 & 1023 || 536870912;
        c >= g ? d != null && (a[g + (e ? 0 : -1)] = {
            [c]: d
        }) : a[f] = d
    }
    return b
}

function md(a, b, c) {
    a = jd(a, b, c);
    return Array.isArray(a) ? a : Pb
}

function nd(a, b) {
    2 & b && (a |= 2);
    return a | 1
}

function od(a) {
    return !!(2 & a) && !!(4 & a) || !!(256 & a)
}

function pd(a) {
    if (Fb) {
        var b;
        return (b = a[Ib]) != null ? b : a[Ib] = new Map
    }
    if (Ib in a) return a[Ib];
    b = new Map;
    Object.defineProperty(a, Ib, {
        value: b
    });
    return b
}

function qd(a, b, c, d) {
    var e = a.get(d);
    if (e != null) return e;
    e = 0;
    for (let f = 0; f < d.length; f++) {
        let g = d[f];
        jd(b, g) != null && (e !== 0 && (c = ld(b, c, e)), e = g)
    }
    a.set(d, e);
    return e
}

function rd(a, b, c) {
    var d = a[D] | 0,
        e = d & 128 ? Xb : void 0,
        f = jd(a, c, e);
    if (f != null && f[Mb] === Sb) {
        if (!Tb(f)) return fd(f), f.v;
        var g = f.v
    } else Array.isArray(f) && (g = f);
    if (g) {
        let h = g[D] | 0;
        h & 2 && (g = bd(g, h))
    }
    g = Yc(g, b);
    g !== f && ld(a, d, c, g, e);
    return g
}

function sd(a, b, c, d, e) {
    var f = !1;
    d = jd(a, d, e, g => {
        var h = Kc(g, c, b);
        f = h !== g && h != null;
        return h
    });
    if (d != null) return f && !Tb(d) && hd(a, b), d
}

function td(a, b, c, d) {
    var e = a.v,
        f = e[D] | 0;
    b = sd(e, f, b, c, d);
    if (b == null) return b;
    f = e[D] | 0;
    if (!Tb(a, f)) {
        let g = ed(b);
        g !== b && (fd(a) && (e = a.v, f = e[D] | 0), b = g, f = ld(e, f, c, b, d), hd(e, f))
    }
    return b
}

function ud(a, b, c, d, e, f, g, h) {
    var k = Tb(a, c);
    f = k ? 1 : f;
    g = !!g || f === 3;
    k = h && !k;
    (f === 2 || k) && fd(a) && (b = a.v, c = b[D] | 0);
    h = md(b, e);
    var l = h === Pb ? 7 : h[D] | 0,
        m = nd(l, c);
    if (a = !(4 & m)) {
        var p = h,
            q = c;
        let n = !!(2 & m);
        n && (q |= 2);
        let t = !n,
            w = !0,
            x = 0,
            C = 0;
        for (; x < p.length; x++) {
            let qa = Kc(p[x], d, q);
            if (qa instanceof d) {
                if (!n) {
                    let Va = Tb(qa);
                    t && (t = !Va);
                    w && (w = Va)
                }
                p[C++] = qa
            }
        }
        C < x && (p.length = C);
        m |= 4;
        m = w ? m & -4097 : m | 4096;
        m = t ? m | 8 : m & -9
    }
    m !== l && (E(h, m), 2 & m && Object.freeze(h));
    if (k && !(8 & m || !h.length && (f === 1 || (f !== 4 ? 0 : 2 & m || !(16 & m) && 32 & c)))) {
        od(m) && (h =
            Array.prototype.slice.call(h), m = vd(m, c), c = ld(b, c, e, h));
        d = h;
        k = m;
        for (l = 0; l < d.length; l++) p = d[l], m = ed(p), p !== m && (d[l] = m);
        k |= 8;
        m = k = d.length ? k | 4096 : k & -4097;
        E(h, m)
    }
    k = d = m;
    f === 1 || (f !== 4 ? 0 : 2 & d || !(16 & d) && 32 & c) ? od(d) || (d |= !h.length || a && !(4096 & d) || 32 & c && !(4096 & d || 16 & d) ? 2 : 256, d !== k && E(h, d), Object.freeze(h)) : (f === 2 && od(d) && (h = Array.prototype.slice.call(h), k = 0, d = vd(d, c), c = ld(b, c, e, h)), od(d) || (g || (d |= 16), d !== k && E(h, d)));
    2 & d || !(4096 & d || 16 & d) || hd(b, c);
    return h
}

function H(a, b, c, d) {
    d != null ? Jc(d, b) : d = void 0;
    kd(a, c, d);
    d && !Tb(d) && hd(a.v);
    return a
}

function vd(a, b) {
    var c;
    2 & b ? c = a | 2 : c = a & -3;
    a = c;
    return a & -273
}

function wd(a, b, c, d) {
    var e = d;
    gd(a);
    d = a.v;
    a = ud(a, d, d[D] | 0, c, b, 2, !0);
    e = e != null ? Jc(e, c) : new c;
    a.push(e);
    b = c = a === Pb ? 7 : a[D] | 0;
    (e = Tb(e)) ? (c &= -9, a.length === 1 && (c &= -4097)) : c |= 4096;
    c !== b && E(a, c);
    e || hd(d)
}

function xd(a, b, c = "", d) {
    var e;
    return (e = Ic(G(a, b, d))) != null ? e : c
}

function yd(a, b) {
    var c = zd;
    var d = a.v;
    c = qd(pd(d), d, void 0, c);
    return Ic(G(a, c === b ? b : -1, void 0, id))
}

function Ad(a, b, c) {
    if (c != null) {
        if (typeof c !== "number") throw Cb("int32");
        if (!wc(c)) throw Cb("int32");
        c |= 0
    }
    kd(a, b, c)
}

function I(a, b, c) {
    return kd(a, b, Hc(c))
}

function Bd(a, b, c, d) {
    a: {
        d = Hc(d);gd(a);
        let g = a.v;
        var e = g[D] | 0;
        if (d == null) {
            var f = pd(g);
            if (qd(f, g, e, c) === b) f.set(c, 0);
            else break a
        } else {
            f = g;
            b === 0 || c.includes(b);
            let h = pd(f),
                k = qd(h, f, e, c);
            k !== b && (k && (e = ld(f, e, k)), h.set(c, b))
        }
        ld(g, e, b, d)
    }
    return a
}

function Cd(a, b, c) {
    if (c != null) {
        if (!wc(c)) throw Cb("enum");
        c |= 0
    }
    return kd(a, b, c)
};
var Dd = class {
    constructor(a, b, c) {
        this.buffer = a;
        if (c && !b) throw Error();
        this.h = b
    }
};

function Ed(a, b) {
    if (typeof a === "string") return new Dd(ub(a), b);
    if (Array.isArray(a)) return new Dd(new Uint8Array(a), b);
    if (a.constructor === Uint8Array) return new Dd(a, !1);
    if (a.constructor === ArrayBuffer) return a = new Uint8Array(a), new Dd(a, !1);
    if (a.constructor === yb) return b = zb(a) || new Uint8Array(0), new Dd(b, !0, a);
    if (a instanceof Uint8Array) return a = a.constructor === Uint8Array ? a : new Uint8Array(a.buffer, a.byteOffset, a.byteLength), new Dd(a, !1);
    throw Error();
};

function Fd(a) {
    var b = a.i,
        c = a.h,
        d = b[c++],
        e = d & 127;
    if (d & 128 && (d = b[c++], e |= (d & 127) << 7, d & 128 && (d = b[c++], e |= (d & 127) << 14, d & 128 && (d = b[c++], e |= (d & 127) << 21, d & 128 && (d = b[c++], e |= d << 28, d & 128 && b[c++] & 128 && b[c++] & 128 && b[c++] & 128 && b[c++] & 128 && b[c++] & 128))))) throw Error();
    Gd(a, c);
    return e
}

function Gd(a, b) {
    a.h = b;
    if (b > a.j) throw Error();
}

function Hd(a, b) {
    if (b < 0) throw Error();
    var c = a.h;
    b = c + b;
    if (b > a.j) throw Error();
    a.h = b;
    return c
}
var Jd = class {
        constructor(a, b, c, d) {
            this.i = null;
            this.m = !1;
            this.h = this.j = this.l = 0;
            this.init(a, b, c, d)
        }
        init(a, b, c, {
            fa: d = !1,
            pa: e = !1
        } = {}) {
            this.fa = d;
            this.pa = e;
            a && (a = Ed(a, this.pa), this.i = a.buffer, this.m = a.h, this.l = b || 0, this.j = c !== void 0 ? this.l + c : this.i.length, this.h = this.l)
        }
        free() {
            this.clear();
            Id.length < 100 && Id.push(this)
        }
        clear() {
            this.i = null;
            this.m = !1;
            this.h = this.j = this.l = 0;
            this.fa = !1
        }
        reset() {
            this.h = this.l
        }
    },
    Id = [];

function Kd(a, b, c, d) {
    if (Ld.length) {
        let e = Ld.pop();
        Md(e, d);
        e.h.init(a, b, c, d);
        return e
    }
    return new Nd(a, b, c, d)
}

function Md(a, {
    va: b = !1
} = {}) {
    a.va = b
}

function Od(a) {
    var b = a.h;
    if (b.h == b.j) return !1;
    a.l = a.h.h;
    var c = Fd(a.h) >>> 0;
    b = c >>> 3;
    c &= 7;
    if (!(c >= 0 && c <= 5)) throw Error();
    if (b < 1) throw Error();
    a.j = b;
    a.i = c;
    return !0
}

function Pd(a) {
    switch (a.i) {
        case 0:
            if (a.i != 0) Pd(a);
            else a: {
                a = a.h;
                var b = a.h;
                let c = b + 10,
                    d = a.i;
                for (; b < c;)
                    if ((d[b++] & 128) === 0) {
                        Gd(a, b);
                        break a
                    }
                throw Error();
            }
            break;
        case 1:
            a = a.h;
            Gd(a, a.h + 8);
            break;
        case 2:
            a.i != 2 ? Pd(a) : (b = Fd(a.h) >>> 0, a = a.h, Gd(a, a.h + b));
            break;
        case 5:
            a = a.h;
            Gd(a, a.h + 4);
            break;
        case 3:
            b = a.j;
            do {
                if (!Od(a)) throw Error();
                if (a.i == 4) {
                    if (a.j != b) throw Error();
                    break
                }
                Pd(a)
            } while (1);
            break;
        default:
            throw Error();
    }
}

function Qd(a, b, c) {
    var d = a.h.j,
        e = Fd(a.h) >>> 0;
    e = a.h.h + e;
    var f = e - d;
    f <= 0 && (a.h.j = e, c(b, a, void 0, void 0, void 0), f = e - a.h.h);
    if (f) throw Error();
    a.h.h = e;
    a.h.j = d
}
var Nd = class {
        constructor(a, b, c, d) {
            if (Id.length) {
                let e = Id.pop();
                e.init(a, b, c, d);
                a = e
            } else a = new Jd(a, b, c, d);
            this.h = a;
            this.l = this.h.h;
            this.i = this.j = -1;
            Md(this, d)
        }
        free() {
            this.h.clear();
            this.i = this.j = -1;
            Ld.length < 100 && Ld.push(this)
        }
        reset() {
            this.h.reset();
            this.l = this.h.h;
            this.i = this.j = -1
        }
    },
    Ld = [];

function Rd() {
    var a = class {
        constructor() {
            throw Error();
        }
    };
    Object.setPrototypeOf(a, a.prototype);
    return a
}
var Sd = Rd(),
    Td = Rd();
var J = class {
    constructor(a, b, c) {
        this.v = Zc(a, b, c, 2048)
    }
    toJSON() {
        return Uc(this)
    }
    clone() {
        var a = this.v,
            b = a[D] | 0;
        return cd(this, a, b) ? dd(this, a, !0) : new this.constructor(bd(a, b, !1))
    }
};
J.prototype[Mb] = Sb;
var Ud = class {
    constructor(a, b) {
        this.da = a;
        a = la(Sd);
        this.h = !!a && b === a || !1
    }
};
const Vd = new Ud(function(a, b, c, d, e) {
        if (a.i !== 2) return !1;
        Qd(a, rd(b, d, c), e);
        return !0
    }, Sd),
    Wd = new Ud(function(a, b, c, d, e) {
        if (a.i !== 2) return !1;
        Qd(a, rd(b, d, c), e);
        return !0
    }, Sd);
var Xd = Symbol(),
    Yd = Symbol(),
    Zd = Symbol();
let $d, ae;

function be(a) {
    var b = ce,
        c = de,
        d = a[Xd];
    if (d) return d;
    d = {};
    d.La = a;
    d.ma = Xc(a[0]);
    var e = a[1],
        f = 1;
    e && e.constructor === Object && (d.extensions = e, e = a[++f], typeof e === "function" && (d.bb = !0, $d != null || ($d = e), ae != null || (ae = a[f + 1]), e = a[f += 2]));
    for (var g = {}; e && Array.isArray(e) && e.length && typeof e[0] === "number" && e[0] > 0;) {
        for (var h = 0; h < e.length; h++) g[e[h]] = e;
        e = a[++f]
    }
    for (h = 1; e !== void 0;) {
        typeof e === "number" && (h += e, e = a[++f]);
        let m;
        var k = void 0;
        e instanceof Ud ? m = e : (m = Vd, f--);
        let p;
        if ((p = m) == null ? 0 : p.h) {
            e = a[++f];
            k = a;
            var l =
                f;
            typeof e === "function" && (e = e(), k[l] = e);
            k = e
        }
        e = a[++f];
        l = h + 1;
        typeof e === "number" && e < 0 && (l -= e, e = a[++f]);
        for (; h < l; h++) {
            let q = g[h];
            k ? c(d, h, m, k, q) : b(d, h, m, q)
        }
    }
    return a[Xd] = d
};

function ce(a, b, c, d) {
    var e = c.da;
    a[b] = d ? (f, g, h) => e(f, g, h, d) : e
}

function de(a, b, c, d, e) {
    var f = c.da,
        g, h;
    a[b] = (k, l, m) => f(k, l, m, h || (h = be(d).ma), g || (g = ee(d)), e)
}

function ee(a) {
    var b = a[Yd];
    if (b != null) return b;
    var c = be(a);
    b = c.bb ? (d, e) => $d(d, e, c) : (d, e) => {
        for (; Od(e) && e.i != 4;) {
            var f = e.j,
                g = c[f];
            if (g == null) {
                var h = c.extensions;
                h && (h = h[f]) && (h = fe(h), h != null && (g = c[f] = h))
            }
            if (g == null || !g(e, d, f)) {
                h = e;
                g = h.l;
                Pd(h);
                if (h.va) var k = void 0;
                else {
                    var l = h.h.h - g;
                    h.h.h = g;
                    b: {
                        h = h.h;g = l;
                        if (g == 0) {
                            k = wb();
                            break b
                        }
                        var m = Hd(h, g);h.fa && h.m ? g = h.i.subarray(m, m + g) : (h = h.i, l = m, g = m + g, g = l === g ? new Uint8Array(0) : mc ? h.slice(l, g) : new Uint8Array(h.subarray(l, g)));k = g.length == 0 ? wb() : new yb(g, vb)
                    }
                }
                l = h = g = void 0;
                m = d;
                k && ((g = (h = (l = m[Jb]) != null ? l : m[Jb] = new Pc)[f]) != null ? g : h[f] = []).push(k)
            }
        }
        if (d = Mc(d)) d.h = c.La[Zd];
        return !0
    };
    a[Yd] = b;
    a[Zd] = ge.bind(a);
    return b
}

function ge(a, b, c, d) {
    var e = this[Xd],
        f = this[Yd],
        g = Yc(void 0, e.ma),
        h = Mc(a);
    if (h) {
        var k = !1,
            l = e.extensions;
        if (l) {
            e = (m, p, q) => {
                if (q.length !== 0)
                    if (l[p])
                        for (let n of q) {
                            m = Kd(n);
                            try {
                                k = !0, f(g, m)
                            } finally {
                                m.free()
                            }
                        } else d == null || d(a, p, q)
            };
            if (b == null) Nc(h, e);
            else if (h != null) {
                let m = h[b];
                m && e(h, b, m)
            }
            if (k) {
                let m = a[D] | 0;
                if (m & 2 && m & 2048 && (c == null || !c.uc)) throw Error();
                let p = m & 128 ? Xb : void 0,
                    q = (n, t) => {
                        if (jd(a, n, p) != null) switch (c == null ? void 0 : c.qc) {
                            case 1:
                                return;
                            default:
                                throw Error();
                        }
                        t != null && (m = ld(a, m, n, t, p));
                        delete h[n]
                    };
                b == null ? Wb(g, g[D] | 0, (n, t) => {
                    q(n, t)
                }) : q(b, jd(g, b, p))
            }
        }
    }
}

function fe(a) {
    a = Array.isArray(a) ? a[0] instanceof Ud ? a : [Wd, a] : [a, void 0];
    var b = a[0].da;
    if (a = a[1]) {
        let c = ee(a),
            d = be(a).ma;
        return (e, f, g) => b(e, f, g, d, c)
    }
    return b
};
var he;
he = new Ud(function(a, b, c) {
        if (a.i !== 2) return !1;
        var d = Fd(a.h) >>> 0;
        a = a.h;
        var e = Hd(a, d);
        a = a.i;
        if (Ua) {
            var f = a,
                g;
            (g = Ta) || (g = Ta = new TextDecoder("utf-8", {
                fatal: !0
            }));
            d = e + d;
            f = e === 0 && d === f.length ? f : f.subarray(e, d);
            try {
                var h = g.decode(f)
            } catch (l) {
                if (Sa === void 0) {
                    try {
                        g.decode(new Uint8Array([128]))
                    } catch (m) {}
                    try {
                        g.decode(new Uint8Array([97])), Sa = !0
                    } catch (m) {
                        Sa = !1
                    }
                }!Sa && (Ta = void 0);
                throw l;
            }
        } else {
            h = e;
            d = h + d;
            e = [];
            let l = null;
            let m;
            for (; h < d;) {
                var k = a[h++];
                k < 128 ? e.push(k) : k < 224 ? h >= d ? Qa() : (m = a[h++], k < 194 || (m & 192) !==
                    128 ? (h--, Qa()) : e.push((k & 31) << 6 | m & 63)) : k < 240 ? h >= d - 1 ? Qa() : (m = a[h++], (m & 192) !== 128 || k === 224 && m < 160 || k === 237 && m >= 160 || ((g = a[h++]) & 192) !== 128 ? (h--, Qa()) : e.push((k & 15) << 12 | (m & 63) << 6 | g & 63)) : k <= 244 ? h >= d - 2 ? Qa() : (m = a[h++], (m & 192) !== 128 || (k << 28) + (m - 144) >> 30 !== 0 || ((g = a[h++]) & 192) !== 128 || ((f = a[h++]) & 192) !== 128 ? (h--, Qa()) : (k = (k & 7) << 18 | (m & 63) << 12 | (g & 63) << 6 | f & 63, k -= 65536, e.push((k >> 10 & 1023) + 55296, (k & 1023) + 56320))) : Qa();
                e.length >= 8192 && (l = Ra(l, e), e.length = 0)
            }
            h = Ra(l, e)
        }
        ld(b, b[D] | 0, c, h, (b[D] | 0) & 128 ? Xb : void 0);
        return !0
    },
    Td);
var ie = function(a, b, c = Sd) {
    return new Ud(a, c)
}(function(a, b, c, d, e) {
    if (a.i !== 2) return !1;
    d = Yc(void 0, d);
    var f = b[D] | 0;
    if (f & 2) throw Error();
    var g = f & 128 ? Xb : void 0,
        h = md(b, c, g),
        k = h === Pb ? 7 : h[D] | 0,
        l = nd(k, f);
    if (2 & l || od(l) || 16 & l) l === k || od(l) || E(h, l), h = Array.prototype.slice.call(h), k = 0, l = vd(l, f), ld(b, f, c, h, g);
    l &= -13;
    l !== k && E(h, l);
    h.push(d);
    Qd(a, d, e);
    return !0
}, function(a, b, c, d, e) {
    if (Array.isArray(b)) {
        for (let l = 0; l < b.length; l++) {
            var f = e,
                g = a,
                h = g.h;
            var k = b[l];
            k = k instanceof J ? k.v : Array.isArray(k) ? Yc(k, d) : void 0;
            h.call(g, c, k, f)
        }
        a = b[D] | 0;
        a & 1 || E(b, a | 1)
    }
});

function je() {};

function ke(a) {
    for (let b in a) return !1;
    return !0
}

function le(a) {
    if (!a || typeof a !== "object") return a;
    if (typeof a.clone === "function") return a.clone();
    if (typeof Map !== "undefined" && a instanceof Map) return new Map(a);
    if (typeof Set !== "undefined" && a instanceof Set) return new Set(a);
    if (a instanceof Date) return new Date(a.getTime());
    var b = Array.isArray(a) ? [] : typeof ArrayBuffer !== "function" || typeof ArrayBuffer.isView !== "function" || !ArrayBuffer.isView(a) || a instanceof DataView ? {} : new a.constructor(a.length);
    for (let c in a) b[c] = le(a[c]);
    return b
}
const me = "constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");

function ne(a, b) {
    for (let e = 1; e < arguments.length; e++) {
        var c = arguments[e];
        for (d in c) a[d] = c[d];
        for (let f = 0; f < me.length; f++) {
            var d = me[f];
            Object.prototype.hasOwnProperty.call(c, d) && (a[d] = c[d])
        }
    }
};
var pe = class {
        constructor(a, b) {
            this.h = a === oe && b || ""
        }
        toString() {
            return this.h
        }
    },
    oe = {};
new pe(oe, "");

function qe(a) {
    if (!a) return "";
    if (/^about:(?:blank|srcdoc)$/.test(a)) return window.origin || "";
    a.indexOf("blob:") === 0 && (a = a.substring(5));
    a = a.split("#")[0].split("?")[0];
    a = a.toLowerCase();
    a.indexOf("//") == 0 && (a = window.location.protocol + a);
    /^[\w\-]*:\/\//.test(a) || (a = window.location.href);
    var b = a.substring(a.indexOf("://") + 3),
        c = b.indexOf("/");
    c != -1 && (b = b.substring(0, c));
    c = a.substring(0, a.indexOf("://"));
    if (!c) throw Error("URI is missing protocol: " + a);
    if (c !== "http" && c !== "https" && c !== "chrome-extension" &&
        c !== "moz-extension" && c !== "file" && c !== "android-app" && c !== "chrome-search" && c !== "chrome-untrusted" && c !== "chrome" && c !== "app" && c !== "devtools") throw Error("Invalid URI scheme in origin: " + c);
    a = "";
    var d = b.indexOf(":");
    if (d != -1) {
        var e = b.substring(d + 1);
        b = b.substring(0, d);
        if (c === "http" && e !== "80" || c === "https" && e !== "443") a = ":" + e
    }
    return c + "://" + b + a
};

function re() {
    function a() {
        e[0] = 1732584193;
        e[1] = 4023233417;
        e[2] = 2562383102;
        e[3] = 271733878;
        e[4] = 3285377520;
        m = l = 0
    }

    function b(p) {
        for (var q = g, n = 0; n < 64; n += 4) q[n / 4] = p[n] << 24 | p[n + 1] << 16 | p[n + 2] << 8 | p[n + 3];
        for (n = 16; n < 80; n++) p = q[n - 3] ^ q[n - 8] ^ q[n - 14] ^ q[n - 16], q[n] = (p << 1 | p >>> 31) & 4294967295;
        p = e[0];
        var t = e[1],
            w = e[2],
            x = e[3],
            C = e[4];
        for (n = 0; n < 80; n++) {
            if (n < 40)
                if (n < 20) {
                    var qa = x ^ t & (w ^ x);
                    var Va = 1518500249
                } else qa = t ^ w ^ x, Va = 1859775393;
            else n < 60 ? (qa = t & w | x & (t | w), Va = 2400959708) : (qa = t ^ w ^ x, Va = 3395469782);
            qa = ((p << 5 | p >>> 27) & 4294967295) + qa + C + Va + q[n] & 4294967295;
            C = x;
            x = w;
            w = (t << 30 | t >>> 2) & 4294967295;
            t = p;
            p = qa
        }
        e[0] = e[0] + p & 4294967295;
        e[1] = e[1] + t & 4294967295;
        e[2] = e[2] + w & 4294967295;
        e[3] = e[3] + x & 4294967295;
        e[4] = e[4] + C & 4294967295
    }

    function c(p, q) {
        if (typeof p === "string") {
            p = unescape(encodeURIComponent(p));
            for (var n = [], t = 0, w = p.length; t < w; ++t) n.push(p.charCodeAt(t));
            p = n
        }
        q || (q = p.length);
        n = 0;
        if (l == 0)
            for (; n + 64 < q;) b(p.slice(n, n + 64)), n += 64, m += 64;
        for (; n < q;)
            if (f[l++] = p[n++], m++, l == 64)
                for (l = 0, b(f); n + 64 < q;) b(p.slice(n, n + 64)), n += 64, m += 64
    }

    function d() {
        var p = [],
            q = m * 8;
        l < 56 ? c(h, 56 - l) : c(h, 64 - (l - 56));
        for (var n = 63; n >= 56; n--) f[n] = q & 255, q >>>= 8;
        b(f);
        for (n = q = 0; n < 5; n++)
            for (var t = 24; t >= 0; t -= 8) p[q++] = e[n] >> t & 255;
        return p
    }
    for (var e = [], f = [], g = [], h = [128], k = 1; k < 64; ++k) h[k] = 0;
    var l, m;
    a();
    return {
        reset: a,
        update: c,
        digest: d,
        Sa: function() {
            for (var p = d(), q = "", n = 0; n < p.length; n++) q += "0123456789ABCDEF".charAt(Math.floor(p[n] / 16)) + "0123456789ABCDEF".charAt(p[n] % 16);
            return q
        }
    }
};

function se(a, b, c) {
    var d = String(v.location.href);
    return d && a && b ? [b, te(qe(d), a, c || null)].join(" ") : null
}

function te(a, b, c) {
    var d = [],
        e = [];
    if ((Array.isArray(c) ? 2 : 1) == 1) return e = [b, a], wa(d, function(h) {
        e.push(h)
    }), ue(e.join(" "));
    var f = [],
        g = [];
    wa(c, function(h) {
        g.push(h.key);
        f.push(h.value)
    });
    c = Math.floor((new Date).getTime() / 1E3);
    e = f.length == 0 ? [c, b, a] : [f.join(":"), c, b, a];
    wa(d, function(h) {
        e.push(h)
    });
    a = ue(e.join(" "));
    a = [c, a];
    g.length == 0 || a.push(g.join(""));
    return a.join("_")
}

function ue(a) {
    var b = re();
    b.update(a);
    return b.Sa().toLowerCase()
};

function ve(a) {
    this.h = a || {
        cookie: ""
    }
}
r = ve.prototype;
r.isEnabled = function() {
    if (!v.navigator.cookieEnabled) return !1;
    if (this.h.cookie) return !0;
    this.set("TESTCOOKIESENABLED", "1", {
        ka: 60
    });
    if (this.get("TESTCOOKIESENABLED") !== "1") return !1;
    this.remove("TESTCOOKIESENABLED");
    return !0
};
r.set = function(a, b, c) {
    var d = !1;
    if (typeof c === "object") {
        var e = c.sameSite;
        d = c.secure || !1;
        var f = c.domain || void 0;
        var g = c.path || void 0;
        var h = c.ka
    }
    if (/[;=\s]/.test(a)) throw Error('Invalid cookie name "' + a + '"');
    if (/[;\r\n]/.test(b)) throw Error('Invalid cookie value "' + b + '"');
    h === void 0 && (h = -1);
    this.h.cookie = a + "=" + b + (f ? ";domain=" + f : "") + (g ? ";path=" + g : "") + (h < 0 ? "" : h == 0 ? ";expires=" + (new Date(1970, 1, 1)).toUTCString() : ";expires=" + (new Date(Date.now() + h * 1E3)).toUTCString()) + (d ? ";secure" : "") + (e != null ? ";samesite=" +
        e : "")
};
r.get = function(a, b) {
    var c = a + "=",
        d = (this.h.cookie || "").split(";");
    for (let e = 0, f; e < d.length; e++) {
        f = oa(d[e]);
        if (f.lastIndexOf(c, 0) == 0) return f.slice(c.length);
        if (f == a) return ""
    }
    return b
};
r.remove = function(a, b, c) {
    var d = this.get(a) !== void 0;
    this.set(a, "", {
        ka: 0,
        path: b,
        domain: c
    });
    return d
};
r.ha = function() {
    return we(this).values
};
r.clear = function() {
    var a = we(this).keys;
    for (let b = a.length - 1; b >= 0; b--) this.remove(a[b])
};

function we(a) {
    a = (a.h.cookie || "").split(";");
    var b = [],
        c = [];
    for (let f = 0; f < a.length; f++) {
        var d = oa(a[f]);
        var e = d.indexOf("=");
        e == -1 ? (b.push(""), c.push(d)) : (b.push(d.substring(0, e)), c.push(d.substring(e + 1)))
    }
    return {
        keys: b,
        values: c
    }
}
var xe = new ve(typeof document == "undefined" ? null : document);

function ye() {
    var a = v.__SAPISID || v.__APISID || v.__3PSAPISID || v.__1PSAPISID || v.__OVERRIDE_SID;
    if (a) return !0;
    typeof document !== "undefined" && (a = new ve(document), a = a.get("SAPISID") || a.get("APISID") || a.get("__Secure-3PAPISID") || a.get("__Secure-1PAPISID"));
    return !!a
}

function ze(a, b, c, d) {
    (a = v[a]) || typeof document === "undefined" || (a = (new ve(document)).get(b));
    return a ? se(a, c, d) : null
};
var Ae = typeof AsyncContext !== "undefined" && typeof AsyncContext.Snapshot === "function" ? a => a && AsyncContext.Snapshot.wrap(a) : a => a;

function Be() {
    this.l = this.l;
    this.j = this.j
}
Be.prototype.l = !1;
Be.prototype.dispose = function() {
    this.l || (this.l = !0, this.V())
};
Be.prototype[Symbol.dispose] = function() {
    this.dispose()
};
Be.prototype.addOnDisposeCallback = function(a, b) {
    this.l ? b !== void 0 ? a.call(b) : a() : (this.j || (this.j = []), b && (a = a.bind(b)), this.j.push(a))
};
Be.prototype.V = function() {
    if (this.j)
        for (; this.j.length;) this.j.shift()()
};

function Ce(a, b) {
    a.l(b);
    a.i < 100 && (a.i++, b.next = a.h, a.h = b)
}
class De {
    constructor(a, b) {
        this.j = a;
        this.l = b;
        this.i = 0;
        this.h = null
    }
    get() {
        if (this.i > 0) {
            this.i--;
            var a = this.h;
            this.h = a.next;
            a.next = null
        } else a = this.j();
        return a
    }
};
class Ee {
    constructor() {
        this.i = this.h = null
    }
    add(a, b) {
        var c = Fe.get();
        c.set(a, b);
        this.i ? this.i.next = c : this.h = c;
        this.i = c
    }
    remove() {
        var a = null;
        this.h && (a = this.h, this.h = this.h.next, this.h || (this.i = null), a.next = null);
        return a
    }
}
var Fe = new De(() => new Ge, a => a.reset());
class Ge {
    constructor() {
        this.next = this.scope = this.h = null
    }
    set(a, b) {
        this.h = a;
        this.scope = b;
        this.next = null
    }
    reset() {
        this.next = this.scope = this.h = null
    }
};
let He, Ie = !1,
    Je = new Ee,
    Le = (a, b) => {
        He || Ke();
        Ie || (He(), Ie = !0);
        Je.add(a, b)
    },
    Ke = () => {
        var a = Promise.resolve(void 0);
        He = () => {
            a.then(Me)
        }
    };

function Me() {
    for (var a; a = Je.remove();) {
        try {
            a.h.call(a.scope)
        } catch (b) {
            Wa(b)
        }
        Ce(Fe, a)
    }
    Ie = !1
};

function Ne(a) {
    this.h = 0;
    this.A = void 0;
    this.l = this.i = this.j = null;
    this.m = this.o = !1;
    if (a != je) try {
        let b = this;
        a.call(void 0, function(c) {
            Oe(b, 2, c)
        }, function(c) {
            Oe(b, 3, c)
        })
    } catch (b) {
        Oe(this, 3, b)
    }
}

function Pe() {
    this.next = this.context = this.i = this.j = this.h = null;
    this.l = !1
}
Pe.prototype.reset = function() {
    this.context = this.i = this.j = this.h = null;
    this.l = !1
};
var Qe = new De(function() {
    return new Pe
}, function(a) {
    a.reset()
});

function Re(a, b, c) {
    var d = Qe.get();
    d.j = a;
    d.i = b;
    d.context = c;
    return d
}

function Se(a) {
    if (a instanceof Ne) return a;
    var b = new Ne(je);
    Oe(b, 2, a);
    return b
}
Ne.prototype.then = function(a, b, c) {
    return Te(this, Ae(typeof a === "function" ? a : null), Ae(typeof b === "function" ? b : null), c)
};
Ne.prototype.$goog_Thenable = !0;
r = Ne.prototype;
r.ob = function(a, b) {
    return Te(this, null, Ae(a), b)
};
r.catch = Ne.prototype.ob;
r.cancel = function(a) {
    if (this.h == 0) {
        let b = new Ue(a);
        Le(function() {
            Ve(this, b)
        }, this)
    }
};

function Ve(a, b) {
    if (a.h == 0)
        if (a.j) {
            var c = a.j;
            if (c.i) {
                var d = 0,
                    e = null,
                    f = null;
                for (let g = c.i; g && (g.l || (d++, g.h == a && (e = g), !(e && d > 1))); g = g.next) e || (f = g);
                e && (c.h == 0 && d == 1 ? Ve(c, b) : (f ? (d = f, d.next == c.l && (c.l = d), d.next = d.next.next) : We(c), Xe(c, e, 3, b)))
            }
            a.j = null
        } else Oe(a, 3, b)
}

function Ye(a, b) {
    a.i || a.h != 2 && a.h != 3 || Ze(a);
    a.l ? a.l.next = b : a.i = b;
    a.l = b
}

function Te(a, b, c, d) {
    var e = Re(null, null, null);
    e.h = new Ne(function(f, g) {
        e.j = b ? function(h) {
            try {
                let k = b.call(d, h);
                f(k)
            } catch (k) {
                g(k)
            }
        } : f;
        e.i = c ? function(h) {
            try {
                let k = c.call(d, h);
                k === void 0 && h instanceof Ue ? g(h) : f(k)
            } catch (k) {
                g(k)
            }
        } : g
    });
    e.h.j = a;
    Ye(a, e);
    return e.h
}
r.pb = function(a) {
    this.h = 0;
    Oe(this, 2, a)
};
r.qb = function(a) {
    this.h = 0;
    Oe(this, 3, a)
};

function Oe(a, b, c) {
    if (a.h == 0) {
        a === c && (b = 3, c = new TypeError("Promise cannot resolve to itself"));
        a.h = 1;
        a: {
            var d = c,
                e = a.pb,
                f = a.qb;
            if (d instanceof Ne) {
                Ye(d, Re(e || je, f || null, a));
                var g = !0
            } else {
                if (d) try {
                    var h = !!d.$goog_Thenable
                } catch (k) {
                    h = !1
                } else h = !1;
                if (h) d.then(e, f, a), g = !0;
                else {
                    h = typeof d;
                    if (h == "object" && d != null || h == "function") try {
                        let k = d.then;
                        if (typeof k === "function") {
                            $e(d, k, e, f, a);
                            g = !0;
                            break a
                        }
                    } catch (k) {
                        f.call(a, k);
                        g = !0;
                        break a
                    }
                    g = !1
                }
            }
        }
        g || (a.A = c, a.h = b, a.j = null, Ze(a), b != 3 || c instanceof Ue || af(a, c))
    }
}

function $e(a, b, c, d, e) {
    function f(k) {
        h || (h = !0, d.call(e, k))
    }

    function g(k) {
        h || (h = !0, c.call(e, k))
    }
    var h = !1;
    try {
        b.call(a, g, f)
    } catch (k) {
        f(k)
    }
}

function Ze(a) {
    a.o || (a.o = !0, Le(a.Ua, a))
}

function We(a) {
    var b = null;
    a.i && (b = a.i, a.i = b.next, b.next = null);
    a.i || (a.l = null);
    return b
}
r.Ua = function() {
    for (var a; a = We(this);) Xe(this, a, this.h, this.A);
    this.o = !1
};

function Xe(a, b, c, d) {
    if (c == 3 && b.i && !b.l)
        for (; a && a.m; a = a.j) a.m = !1;
    if (b.h) b.h.j = null, bf(b, c, d);
    else try {
        b.l ? b.j.call(b.context) : bf(b, c, d)
    } catch (e) {
        cf.call(null, e)
    }
    Ce(Qe, b)
}

function bf(a, b, c) {
    b == 2 ? a.j.call(a.context, c) : a.i && a.i.call(a.context, c)
}

function af(a, b) {
    a.m = !0;
    Le(function() {
        a.m && cf.call(null, b)
    })
}
var cf = Wa;

function Ue(a) {
    na.call(this, a)
}
ma(Ue, na);
Ue.prototype.name = "cancel";
const df = self;
class ef {
    constructor() {
        this.promise = new Promise((a, b) => {
            this.resolve = a;
            this.reject = b
        })
    }
};

function K(a) {
    Be.call(this);
    this.A = 1;
    this.m = [];
    this.o = 0;
    this.h = [];
    this.i = {};
    this.G = !!a
}
ma(K, Be);
r = K.prototype;
r.subscribe = function(a, b, c) {
    var d = this.i[a];
    d || (d = this.i[a] = []);
    var e = this.A;
    this.h[e] = a;
    this.h[e + 1] = b;
    this.h[e + 2] = c;
    this.A = e + 3;
    d.push(e);
    return e
};
r.unsubscribe = function(a, b, c) {
    if (a = this.i[a]) {
        let d = this.h;
        if (a = a.find(function(e) {
                return d[e + 1] == b && d[e + 2] == c
            })) return this.ca(a)
    }
    return !1
};
r.ca = function(a) {
    var b = this.h[a];
    if (b) {
        let c = this.i[b];
        this.o != 0 ? (this.m.push(a), this.h[a + 1] = () => {}) : (c && ya(c, a), delete this.h[a], delete this.h[a + 1], delete this.h[a + 2])
    }
    return !!b
};
r.na = function(a, b) {
    var c = this.i[a];
    if (c) {
        let e = Array(arguments.length - 1);
        var d = arguments.length;
        let f;
        for (f = 1; f < d; f++) e[f - 1] = arguments[f];
        if (this.G)
            for (f = 0; f < c.length; f++) d = c[f], ff(this.h[d + 1], this.h[d + 2], e);
        else {
            this.o++;
            try {
                for (f = 0, d = c.length; f < d && !this.l; f++) {
                    let g = c[f];
                    this.h[g + 1].apply(this.h[g + 2], e)
                }
            } finally {
                if (this.o--, this.m.length > 0 && this.o == 0)
                    for (; c = this.m.pop();) this.ca(c)
            }
        }
        return f != 0
    }
    return !1
};

function ff(a, b, c) {
    Le(function() {
        a.apply(b, c)
    })
}
r.clear = function(a) {
    if (a) {
        let b = this.i[a];
        b && (b.forEach(this.ca, this), delete this.i[a])
    } else this.h.length = 0, this.i = {}
};
r.V = function() {
    K.mb.V.call(this);
    this.clear();
    this.m.length = 0
};

function gf(a) {
    this.i = this.A = this.j = "";
    this.G = null;
    this.m = this.h = "";
    this.l = !1;
    var b;
    a instanceof gf ? (this.l = a.l, hf(this, a.j), this.A = a.A, this.i = a.i, jf(this, a.G), this.h = a.h, kf(this, a.o.clone()), this.m = a.m) : a && (b = String(a).match(Ga)) ? (this.l = !1, hf(this, b[1] || "", !0), this.A = lf(b[2] || ""), this.i = lf(b[3] || "", !0), jf(this, b[4]), this.h = lf(b[5] || "", !0), kf(this, b[6] || "", !0), this.m = lf(b[7] || "")) : (this.l = !1, this.o = new mf(null, this.l))
}
gf.prototype.toString = function() {
    var a = [],
        b = this.j;
    b && a.push(nf(b, of , !0), ":");
    var c = this.i;
    if (c || b == "file") a.push("//"), (b = this.A) && a.push(nf(b, of , !0), "@"), a.push(encodeURIComponent(String(c)).replace(/%25([0-9a-fA-F]{2})/g, "%$1")), c = this.G, c != null && a.push(":", String(c));
    if (c = this.h) this.i && c.charAt(0) != "/" && a.push("/"), a.push(nf(c, c.charAt(0) == "/" ? pf : qf, !0));
    (c = this.o.toString()) && a.push("?", c);
    (c = this.m) && a.push("#", nf(c, rf));
    return a.join("")
};
gf.prototype.resolve = function(a) {
    var b = this.clone(),
        c = !!a.j;
    c ? hf(b, a.j) : c = !!a.A;
    c ? b.A = a.A : c = !!a.i;
    c ? b.i = a.i : c = a.G != null;
    var d = a.h;
    if (c) jf(b, a.G);
    else if (c = !!a.h) {
        if (d.charAt(0) != "/")
            if (this.i && !this.h) d = "/" + d;
            else {
                var e = b.h.lastIndexOf("/");
                e != -1 && (d = b.h.slice(0, e + 1) + d)
            }
        e = d;
        if (e == ".." || e == ".") d = "";
        else if (e.indexOf("./") != -1 || e.indexOf("/.") != -1) {
            d = e.lastIndexOf("/", 0) == 0;
            e = e.split("/");
            let f = [];
            for (let g = 0; g < e.length;) {
                let h = e[g++];
                h == "." ? d && g == e.length && f.push("") : h == ".." ? ((f.length > 1 || f.length ==
                    1 && f[0] != "") && f.pop(), d && g == e.length && f.push("")) : (f.push(h), d = !0)
            }
            d = f.join("/")
        } else d = e
    }
    c ? b.h = d : c = a.o.toString() !== "";
    c ? kf(b, a.o.clone()) : c = !!a.m;
    c && (b.m = a.m);
    return b
};
gf.prototype.clone = function() {
    return new gf(this)
};

function hf(a, b, c) {
    a.j = c ? lf(b, !0) : b;
    a.j && (a.j = a.j.replace(/:$/, ""))
}

function jf(a, b) {
    if (b) {
        b = Number(b);
        if (isNaN(b) || b < 0) throw Error("Bad port number " + b);
        a.G = b
    } else a.G = null
}

function kf(a, b, c) {
    b instanceof mf ? (a.o = b, sf(a.o, a.l)) : (c || (b = nf(b, tf)), a.o = new mf(b, a.l))
}

function lf(a, b) {
    return a ? b ? decodeURI(a.replace(/%25/g, "%2525")) : decodeURIComponent(a) : ""
}

function nf(a, b, c) {
    return typeof a === "string" ? (a = encodeURI(a).replace(b, uf), c && (a = a.replace(/%25([0-9a-fA-F]{2})/g, "%$1")), a) : null
}

function uf(a) {
    a = a.charCodeAt(0);
    return "%" + (a >> 4 & 15).toString(16) + (a & 15).toString(16)
}
var of = /[#\/\?@]/g, qf = /[#\?:]/g, pf = /[#\?]/g, tf = /[#\?@]/g, rf = /#/g;

function mf(a, b) {
    this.i = this.h = null;
    this.j = a || null;
    this.l = !!b
}

function vf(a) {
    a.h || (a.h = new Map, a.i = 0, a.j && Ka(a.j, function(b, c) {
        a.add(decodeURIComponent(b.replace(/\+/g, " ")), c)
    }))
}
r = mf.prototype;
r.add = function(a, b) {
    vf(this);
    this.j = null;
    a = wf(this, a);
    var c = this.h.get(a);
    c || this.h.set(a, c = []);
    c.push(b);
    this.i = this.i + 1;
    return this
};
r.remove = function(a) {
    vf(this);
    a = wf(this, a);
    return this.h.has(a) ? (this.j = null, this.i = this.i - this.h.get(a).length, this.h.delete(a)) : !1
};
r.clear = function() {
    this.h = this.j = null;
    this.i = 0
};

function xf(a, b) {
    vf(a);
    b = wf(a, b);
    return a.h.has(b)
}
r.forEach = function(a, b) {
    vf(this);
    this.h.forEach(function(c, d) {
        c.forEach(function(e) {
            a.call(b, e, d, this)
        }, this)
    }, this)
};
r.ha = function(a) {
    vf(this);
    var b = [];
    if (typeof a === "string") xf(this, a) && (b = b.concat(this.h.get(wf(this, a))));
    else {
        a = Array.from(this.h.values());
        for (let c = 0; c < a.length; c++) b = b.concat(a[c])
    }
    return b
};
r.set = function(a, b) {
    vf(this);
    this.j = null;
    a = wf(this, a);
    xf(this, a) && (this.i = this.i - this.h.get(a).length);
    this.h.set(a, [b]);
    this.i = this.i + 1;
    return this
};
r.get = function(a, b) {
    if (!a) return b;
    a = this.ha(a);
    return a.length > 0 ? String(a[0]) : b
};
r.toString = function() {
    if (this.j) return this.j;
    if (!this.h) return "";
    var a = [],
        b = Array.from(this.h.keys());
    for (let d = 0; d < b.length; d++) {
        var c = b[d];
        let e = encodeURIComponent(String(c));
        c = this.ha(c);
        for (let f = 0; f < c.length; f++) {
            let g = e;
            c[f] !== "" && (g += "=" + encodeURIComponent(String(c[f])));
            a.push(g)
        }
    }
    return this.j = a.join("&")
};
r.clone = function() {
    var a = new mf;
    a.j = this.j;
    this.h && (a.h = new Map(this.h), a.i = this.i);
    return a
};

function wf(a, b) {
    b = String(b);
    a.l && (b = b.toLowerCase());
    return b
}

function sf(a, b) {
    b && !a.l && (vf(a), a.j = null, a.h.forEach(function(c, d) {
        var e = d.toLowerCase();
        d != e && (this.remove(d), this.remove(e), c.length > 0 && (this.j = null, this.h.set(wf(this, e), za(c)), this.i = this.i + c.length))
    }, a));
    a.l = b
};
/*

 (The MIT License)

 Copyright (C) 2014 by Vitaly Puzrin

 Permission is hereby granted, free of charge, to any person obtaining a copy
 of this software and associated documentation files (the "Software"), to deal
 in the Software without restriction, including without limitation the rights
 to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 copies of the Software, and to permit persons to whom the Software is
 furnished to do so, subject to the following conditions:

 The above copyright notice and this permission notice shall be included in
 all copies or substantial portions of the Software.

 THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
 THE SOFTWARE.

 -----------------------------------------------------------------------------
 Ported from zlib, which is under the following license
 https://github.com/madler/zlib/blob/master/zlib.h

 zlib.h -- interface of the 'zlib' general purpose compression library
   version 1.2.8, April 28th, 2013
   Copyright (C) 1995-2013 Jean-loup Gailly and Mark Adler
   This software is provided 'as-is', without any express or implied
   warranty.  In no event will the authors be held liable for any damages
   arising from the use of this software.
   Permission is granted to anyone to use this software for any purpose,
   including commercial applications, and to alter it and redistribute it
   freely, subject to the following restrictions:
   1. The origin of this software must not be misrepresented; you must not
      claim that you wrote the original software. If you use this software
      in a product, an acknowledgment in the product documentation would be
      appreciated but is not required.
   2. Altered source versions must be plainly marked as such, and must not be
      misrepresented as being the original software.
   3. This notice may not be removed or altered from any source distribution.
   Jean-loup Gailly        Mark Adler
   jloup@gzip.org          madler@alumni.caltech.edu
   The data format used by the zlib library is described by RFCs (Request for
   Comments) 1950 to 1952 in the files http://tools.ietf.org/html/rfc1950
   (zlib format), rfc1951 (deflate format) and rfc1952 (gzip format).
*/
let yf = {};
var zf = typeof Uint8Array !== "undefined" && typeof Uint16Array !== "undefined" && typeof Int32Array !== "undefined";
yf.assign = function(a) {
    for (var b = Array.prototype.slice.call(arguments, 1); b.length;) {
        var c = b.shift();
        if (c) {
            if (typeof c !== "object") throw new TypeError(c + "must be non-object");
            for (var d in c) Object.prototype.hasOwnProperty.call(c, d) && (a[d] = c[d])
        }
    }
    return a
};
yf.yc = function(a, b) {
    if (a.length === b) return a;
    if (a.subarray) return a.subarray(0, b);
    a.length = b;
    return a
};
var Af = {
        Ka: function(a, b, c, d, e) {
            if (b.subarray && a.subarray) a.set(b.subarray(c, c + d), e);
            else
                for (var f = 0; f < d; f++) a[e + f] = b[c + f]
        },
        Va: function(a) {
            var b, c;
            var d = c = 0;
            for (b = a.length; d < b; d++) c += a[d].length;
            var e = new Uint8Array(c);
            d = c = 0;
            for (b = a.length; d < b; d++) {
                var f = a[d];
                e.set(f, c);
                c += f.length
            }
            return e
        }
    },
    Bf = {
        Ka: function(a, b, c, d, e) {
            for (var f = 0; f < d; f++) a[e + f] = b[c + f]
        },
        Va: function(a) {
            return [].concat.apply([], a)
        }
    };
yf.jb = function() {
    zf ? (yf.Ea = Uint8Array, yf.Ca = Uint16Array, yf.Da = Int32Array, yf.assign(yf, Af)) : (yf.Ea = Array, yf.Ca = Array, yf.Da = Array, yf.assign(yf, Bf))
};
yf.jb();
try {
    new Uint8Array(1)
} catch (a) {};

function Cf(a) {
    for (var b = a.length; --b >= 0;) a[b] = 0
}
Cf(Array(576));
Cf(Array(60));
Cf(Array(512));
Cf(Array(256));
Cf(Array(29));
Cf(Array(30));
/*

Math.uuid.js (v1.4)
http://www.broofa.com
mailto:robert@broofa.com
Copyright (c) 2010 Robert Kieffer
Dual licensed under the MIT and GPL licenses.
*/
var Df = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz".split("");
var Ef = class {
    constructor(a) {
        this.name = a
    }
};
var Ff = new Ef("rawColdConfigGroup");
var Gf = new Ef("rawHotConfigGroup");
var Hf = class extends J {
    constructor(a) {
        super(a)
    }
};
var If = class extends J {
    constructor(a) {
        super(a)
    }
};
var Jf = class extends J {
    constructor(a) {
        super(a)
    }
};
var Kf = class extends J {
    constructor(a) {
        super(a)
    }
    getPlayerType() {
        var a = G(this, 36);
        a = a == null ? a : wc(a) ? a | 0 : void 0;
        return a != null ? a : 0
    }
    setHomeGroupInfo(a) {
        return H(this, Jf, 81, a)
    }
    clearLocationPlayabilityToken() {
        return kd(this, 89)
    }
};
var Lf = class extends J {
        constructor(a) {
            super(a)
        }
    },
    Mf = [2, 3, 4, 5, 6];
var Nf = class extends J {
    constructor(a) {
        super(a)
    }
    setTrackingParams(a) {
        if (a != null)
            if (typeof a === "string") a = a ? new yb(a, vb) : wb();
            else if (a.constructor !== yb)
            if (pb && a != null && a instanceof Uint8Array) a = a.length ? new yb(new Uint8Array(a), vb) : wb();
            else throw Error();
        return kd(this, 1, a)
    }
};
var Of = class extends J {
    constructor(a) {
        super(a)
    }
};
var Pf = class extends J {
    constructor(a) {
        super(a)
    }
};
var Qf = class extends J {
    constructor(a) {
        super(a)
    }
    setToken(a) {
        return I(this, 2, a)
    }
};
var Rf = class extends J {
    constructor(a) {
        super(a)
    }
    setSafetyMode(a) {
        return Cd(this, 5, a)
    }
};
var Sf = class extends J {
    constructor(a) {
        super(a)
    }
    j(a) {
        return H(this, Kf, 1, a)
    }
};
var Tf = new Ef("continuationCommand");
var Uf = new Ef("signalServiceEndpoint");
var Vf = class extends J {
    constructor(a) {
        super(a, 500)
    }
};
var Wf = class extends J {
    constructor(a) {
        super(a)
    }
};
var Xf = class extends J {
        constructor(a) {
            super(a)
        }
        setVideoId(a) {
            return Bd(this, 1, zd, a)
        }
        getPlaylistId() {
            return yd(this, 2)
        }
    },
    zd = [1, 2];
var Yf = class extends J {
    constructor(a) {
        super(a)
    }
};
var Zf = new Ef("recordNotificationInteractionsEndpoint");
var $f = ["notification/convert_endpoint_to_url"],
    ag = ["notification/record_interactions"],
    bg = ["notification_registration/set_registration"];
var cg = a => self.btoa(String.fromCharCode.apply(null, Array.from(new Uint8Array(a)))).replace(/\+/g, "-").replace(/\//g, "_");
var dg = ["notifications_register", "notifications_check_registration"];
var L = class extends Error {
    constructor(a, ...b) {
        super(a);
        this.args = [...b];
        Object.setPrototypeOf(this, new.target.prototype)
    }
};
let eg = null;

function fg(a, b) {
    var c = {};
    c.key = a;
    c.value = b;
    return gg().then(d => new Promise((e, f) => {
        try {
            let g = d.transaction("swpushnotificationsstore", "readwrite").objectStore("swpushnotificationsstore").put(c);
            g.onsuccess = () => {
                e()
            };
            g.onerror = () => {
                f()
            }
        } catch (g) {
            f(g)
        }
    }))
}

function hg() {
    return fg("IndexedDBCheck", "testing IndexedDB").then(() => ig("IndexedDBCheck")).then(a => a === "testing IndexedDB" ? Promise.resolve() : Promise.reject()).then(() => !0).catch(() => !1)
}

function ig(a) {
    var b = new L("Error accessing DB");
    return gg().then(c => new Promise((d, e) => {
        try {
            let f = c.transaction("swpushnotificationsstore").objectStore("swpushnotificationsstore").get(a);
            f.onsuccess = () => {
                var g = f.result;
                d(g ? g.value : null)
            };
            f.onerror = () => {
                b.params = {
                    key: a,
                    source: "onerror"
                };
                e(b)
            }
        } catch (f) {
            b.params = {
                key: a,
                thrownError: String(f)
            }, e(b)
        }
    }), () => null)
}

function gg() {
    return eg ? Promise.resolve(eg) : new Promise((a, b) => {
        var c = self.indexedDB.open("swpushnotificationsdb");
        c.onerror = b;
        c.onsuccess = () => {
            var d = c.result;
            if (d.objectStoreNames.contains("swpushnotificationsstore")) eg = d, a(eg);
            else return self.indexedDB.deleteDatabase("swpushnotificationsdb"), gg()
        };
        c.onupgradeneeded = jg
    })
}

function jg(a) {
    a = a.target.result;
    a.objectStoreNames.contains("swpushnotificationsstore") && a.deleteObjectStore("swpushnotificationsstore");
    a.createObjectStore("swpushnotificationsstore", {
        keyPath: "key"
    })
};
const kg = {
    WEB_UNPLUGGED: "^unplugged/",
    WEB_UNPLUGGED_ONBOARDING: "^unplugged/",
    WEB_UNPLUGGED_OPS: "^unplugged/",
    WEB_UNPLUGGED_PUBLIC: "^unplugged/",
    WEB_CREATOR: "^creator/",
    WEB_KIDS: "^kids/",
    WEB_EXPERIMENTS: "^experiments/",
    WEB_MUSIC: "^music/",
    WEB_REMIX: "^music/",
    WEB_MUSIC_EMBEDDED_PLAYER: "^music/",
    WEB_MUSIC_EMBEDDED_PLAYER: "^main_app/|^sfv/"
};

function lg(a) {
    if (a.length === 1) return a[0];
    var b = kg.UNKNOWN_INTERFACE;
    if (b) {
        b = new RegExp(b);
        for (var c of a)
            if (b.exec(c)) return c
    }
    var d = [];
    Object.entries(kg).forEach(([e, f]) => {
        "UNKNOWN_INTERFACE" !== e && d.push(f)
    });
    c = new RegExp(d.join("|"));
    a.sort((e, f) => e.length - f.length);
    for (let e of a)
        if (!c.exec(e)) return e;
    return a[0]
}

function mg(a) {
    return `/youtubei/v1/${lg(a)}`
};
var ng = class extends J {
    constructor(a) {
        super(a)
    }
};
var og = class extends J {
    constructor(a) {
        super(a, 0, og.messageId)
    }
};
og.messageId = "yt.sw.adr";
const pg = v.window;
let qg, rg;
const sg = (pg == null ? void 0 : (qg = pg.yt) == null ? void 0 : qg.config_) || (pg == null ? void 0 : (rg = pg.ytcfg) == null ? void 0 : rg.data_) || {};
A("yt.config_", sg);

function M(...a) {
    a = arguments;
    a.length > 1 ? sg[a[0]] = a[1] : a.length === 1 && Object.assign(sg, a[0])
}

function N(a, b) {
    return a in sg ? sg[a] : b
};
const tg = [];

function ug(a) {
    tg.forEach(b => b(a))
}

function vg(a) {
    return a && window.yterr ? function() {
        try {
            return a.apply(this, arguments)
        } catch (b) {
            wg(b)
        }
    } : a
}

function wg(a) {
    var b = z("yt.logging.errors.log");
    b ? b(a, "ERROR", void 0, void 0, void 0, void 0, void 0) : (b = N("ERRORS", []), b.push([a, "ERROR", void 0, void 0, void 0, void 0, void 0]), M("ERRORS", b));
    ug(a)
}

function xg(a) {
    var b = z("yt.logging.errors.log");
    b ? b(a, "WARNING", void 0, void 0, void 0, void 0, void 0) : (b = N("ERRORS", []), b.push([a, "WARNING", void 0, void 0, void 0, void 0, void 0]), M("ERRORS", b))
};
const yg = /^[\w.]*$/,
    zg = {
        q: !0,
        search_query: !0
    };

function Ag(a, b) {
    b = a.split(b);
    var c = {};
    for (let f = 0, g = b.length; f < g; f++) {
        let h = b[f].split("=");
        if (h.length === 1 && h[0] || h.length === 2) try {
            let k = Bg(h[0] || ""),
                l = Bg(h[1] || "");
            if (k in c) {
                let m = c[k];
                Array.isArray(m) ? Aa(m, l) : c[k] = [m, l]
            } else c[k] = l
        } catch (k) {
            var d = k,
                e = h[0];
            let l = String(Ag);
            d.args = [{
                key: e,
                value: h[1],
                query: a,
                method: Cg === l ? "unchanged" : l
            }];
            zg.hasOwnProperty(e) || xg(d)
        }
    }
    return c
}
const Cg = String(Ag);

function Dg(a) {
    a.charAt(0) === "?" && (a = a.substring(1));
    return Ag(a, "&")
}

function Eg(a, b) {
    return Fg(a, b || {}, !0)
}

function Fg(a, b, c) {
    var d = a.split("#", 2);
    a = d[0];
    d = d.length > 1 ? "#" + d[1] : "";
    var e = a.split("?", 2);
    a = e[0];
    e = Dg(e[1] || "");
    for (var f in b) !c && e !== null && f in e || (e[f] = b[f]);
    b = a;
    a = Ma(e);
    a ? (c = b.indexOf("#"), c < 0 && (c = b.length), f = b.indexOf("?"), f < 0 || f > c ? (f = c, e = "") : e = b.substring(f + 1, c), b = [b.slice(0, f), e, b.slice(c)], c = b[1], b[1] = a ? c ? c + "&" + a : a : c, a = b[0] + (b[1] ? "?" + b[1] : "") + b[2]) : a = b;
    return a + d
}

function Gg(a) {
    if (!b) var b = window.location.href;
    var c = a.match(Ga)[1] || null,
        d = Ha(a);
    c && d ? (a = a.match(Ga), b = b.match(Ga), a = a[3] == b[3] && a[1] == b[1] && a[4] == b[4]) : a = d ? Ha(b) === d && (Number(b.match(Ga)[4] || null) || null) === (Number(a.match(Ga)[4] || null) || null) : !0;
    return a
}

function Bg(a) {
    return a && a.match(yg) ? a : decodeURIComponent(a.replace(/\+/g, " "))
};

function Hg(a, b) {
    typeof a === "function" && (a = vg(a));
    return window.setTimeout(a, b)
};
var Ig = "absolute_experiments client_dev_domain client_dev_expflag client_dev_regex_map client_dev_root_url client_rollout_override expflag forcedCapability jsfeat jsmode mods theme".split(" "),
    Jg = [...Ig, "client_dev_set_cookie"];

function O(a) {
    a = Kg(a);
    return typeof a === "string" && a === "false" ? !1 : !!a
}

function Lg(a, b) {
    return Number(Kg(a, b) || 0)
}

function Mg() {
    return N("EXPERIMENTS_TOKEN", "")
}

function Kg(a, b) {
    a = N("EXPERIMENT_FLAGS", {})[a];
    return a !== void 0 ? a : b
}

function Ng() {
    var a = [],
        b = N("EXPERIMENTS_FORCED_FLAGS", {});
    for (var c of Object.keys(b)) a.push({
        key: c,
        value: String(b[c])
    });
    c = N("EXPERIMENT_FLAGS", {});
    for (let d of Object.keys(c)) d.startsWith("force_") && b[d] === void 0 && a.push({
        key: d,
        value: String(c[d])
    });
    return a
};
[...Ig];
let Og = !1;

function Pg(a, b) {
    var c = {
        method: b.method || "GET",
        credentials: "same-origin"
    };
    b.headers && (c.headers = b.headers);
    b.priority && (c.priority = b.priority);
    a = Qg(a, b);
    var d = Rg(a, b);
    d && (c.body = d);
    b.withCredentials && (c.credentials = "include");
    var e = b.context || v,
        f = !1,
        g;
    fetch(a, c).then(h => {
        if (!f) {
            f = !0;
            g && window.clearTimeout(g);
            var k = h.ok,
                l = m => {
                    m = m || {};
                    k ? b.onSuccess && b.onSuccess.call(e, m, h) : b.onError && b.onError.call(e, m, h);
                    b.onFinish && b.onFinish.call(e, m, h)
                };
            (b.format || "JSON") === "JSON" && (k || h.status >= 400 && h.status < 500) ? h.json().then(l, () => {
                l(null)
            }): l(null)
        }
    }).catch(() => {
        b.onError && b.onError.call(e, {}, {})
    });
    a = b.timeout || 0;
    b.onFetchTimeout && a > 0 && (g = Hg(() => {
        f || (f = !0, window.clearTimeout(g), b.onFetchTimeout.call(b.context || v))
    }, a))
}

function Qg(a, b) {
    b.includeDomain && (a = document.location.protocol + "//" + document.location.hostname + (document.location.port ? ":" + document.location.port : "") + a);
    var c = N("XSRF_FIELD_NAME");
    if (b = b.urlParams) b[c] && delete b[c], a = Eg(a, b);
    return a
}

function Rg(a, b) {
    var c = N("XSRF_FIELD_NAME"),
        d = N("XSRF_TOKEN"),
        e = b.postBody || "",
        f = b.postParams,
        g = N("XSRF_FIELD_NAME"),
        h;
    b.headers && (h = b.headers["Content-Type"]);
    b.excludeXsrf || Ha(a) && !b.withCredentials && Ha(a) !== document.location.hostname || b.method !== "POST" || h && h !== "application/x-www-form-urlencoded" || b.postParams && b.postParams[g] || (f || (f = {}), f[c] = d);
    f && typeof e === "string" && (e = Dg(e), ne(e, f), e = b.postBodyFormat && b.postBodyFormat === "JSON" ? JSON.stringify(e) : Ma(e));
    f = e || f && !ke(f);
    !Og && f && b.method !== "POST" &&
        (Og = !0, wg(Error("AJAX request with postData should use POST")));
    return e
};
const Sg = [{
    la: a => `Cannot read property '${a.key}'`,
    aa: {
        Error: [{
            C: /(Permission denied) to access property "([^']+)"/,
            groups: ["reason", "key"]
        }],
        TypeError: [{
            C: /Cannot read property '([^']+)' of (null|undefined)/,
            groups: ["key", "value"]
        }, {
            C: /\u65e0\u6cd5\u83b7\u53d6\u672a\u5b9a\u4e49\u6216 (null|undefined) \u5f15\u7528\u7684\u5c5e\u6027\u201c([^\u201d]+)\u201d/,
            groups: ["value", "key"]
        }, {
            C: /\uc815\uc758\ub418\uc9c0 \uc54a\uc74c \ub610\ub294 (null|undefined) \ucc38\uc870\uc778 '([^']+)' \uc18d\uc131\uc744 \uac00\uc838\uc62c \uc218 \uc5c6\uc2b5\ub2c8\ub2e4./,
            groups: ["value", "key"]
        }, {
            C: /No se puede obtener la propiedad '([^']+)' de referencia nula o sin definir/,
            groups: ["key"]
        }, {
            C: /Unable to get property '([^']+)' of (undefined or null) reference/,
            groups: ["key", "value"]
        }, {
            C: /(null) is not an object \(evaluating '(?:([^.]+)\.)?([^']+)'\)/,
            groups: ["value", "base", "key"]
        }]
    }
}, {
    la: a => `Cannot call '${a.key}'`,
    aa: {
        TypeError: [{
                C: /(?:([^ ]+)?\.)?([^ ]+) is not a function/,
                groups: ["base", "key"]
            }, {
                C: /([^ ]+) called on (null or undefined)/,
                groups: ["key", "value"]
            }, {
                C: /Object (.*) has no method '([^ ]+)'/,
                groups: ["base", "key"]
            }, {
                C: /Object doesn't support property or method '([^ ]+)'/,
                groups: ["key"]
            }, {
                C: /\u30aa\u30d6\u30b8\u30a7\u30af\u30c8\u306f '([^']+)' \u30d7\u30ed\u30d1\u30c6\u30a3\u307e\u305f\u306f\u30e1\u30bd\u30c3\u30c9\u3092\u30b5\u30dd\u30fc\u30c8\u3057\u3066\u3044\u307e\u305b\u3093/,
                groups: ["key"]
            },
            {
                C: /\uac1c\uccb4\uac00 '([^']+)' \uc18d\uc131\uc774\ub098 \uba54\uc11c\ub4dc\ub97c \uc9c0\uc6d0\ud558\uc9c0 \uc54a\uc2b5\ub2c8\ub2e4./,
                groups: ["key"]
            }
        ]
    }
}, {
    la: a => `${a.key} is not defined`,
    aa: {
        ReferenceError: [{
            C: /(.*) is not defined/,
            groups: ["key"]
        }, {
            C: /Can't find variable: (.*)/,
            groups: ["key"]
        }]
    }
}];
var Vg = {
    K: [],
    J: [{
        callback: Tg,
        weight: 500
    }, {
        callback: Ug,
        weight: 500
    }]
};

function Tg(a) {
    if (a.name === "JavaException") return !0;
    a = a.stack;
    return a.includes("chrome://") || a.includes("-extension://") || a.includes("webkit-masked-url://")
}

function Ug(a) {
    if (!a.stack) return !0;
    var b = !a.stack.includes("\n");
    return b && a.stack.includes("ErrorType: ") || b && a.stack.includes("Anonymous function (Unknown script") || a.stack.toLowerCase() === "not available" || a.fileName === "user-script" || a.fileName.startsWith("user-script:") ? !0 : !1
};

function Wg() {
    if (!Xg) {
        var a = Xg = new Yg;
        a.K.length = 0;
        a.J.length = 0;
        Zg(a, Vg)
    }
    return Xg
}

function Zg(a, b) {
    b.K && a.K.unshift.apply(a.K, b.K);
    b.J && a.J.unshift.apply(a.J, b.J)
}
var Yg = class {
        constructor() {
            this.J = [];
            this.K = []
        }
    },
    Xg;
const $g = new K;

function ah(a) {
    var b = a.length,
        c = 0,
        d = () => a.charCodeAt(c++);
    do {
        var e = bh(d);
        if (e === Infinity) break;
        let f = e >> 3;
        switch (e & 7) {
            case 0:
                e = bh(d);
                if (f === 2) return e;
                break;
            case 1:
                if (f === 2) return;
                c += 8;
                break;
            case 2:
                e = bh(d);
                if (f === 2) return a.substr(c, e);
                c += e;
                break;
            case 5:
                if (f === 2) return;
                c += 4;
                break;
            default:
                return
        }
    } while (c < b)
}

function bh(a) {
    var b = a(),
        c = b & 127;
    if (b < 128) return c;
    b = a();
    c |= (b & 127) << 7;
    if (b < 128) return c;
    b = a();
    c |= (b & 127) << 14;
    if (b < 128) return c;
    b = a();
    return b < 128 ? c | (b & 127) << 21 : Infinity
};

function ch(a, b, c, d) {
    if (a)
        if (Array.isArray(a)) {
            var e = d;
            for (d = 0; d < a.length && !(a[d] && (e += dh(d, a[d], b, c), e > 500)); d++);
            d = e
        } else if (typeof a === "object")
        for (e in a) {
            if (a[e]) {
                a: {
                    var f = e;
                    var g = a[e],
                        h = b,
                        k = c;
                    if (typeof g !== "string" || f !== "clickTrackingParams" && f !== "trackingParams") {
                        f = 0;
                        break a
                    }
                    f = (g = ah(atob(g.replace(/-/g, "+").replace(/_/g, "/")))) ? dh(`${f}.ve`, g, h, k) : 0
                }
                d += f;d += dh(e, a[e], b, c);
                if (d > 500) break
            }
        } else c[b] = eh(a), d += c[b].length;
    else c[b] = eh(a), d += c[b].length;
    return d
}

function dh(a, b, c, d) {
    c += `.${a}`;
    a = eh(b);
    d[c] = a;
    return c.length + a.length
}

function eh(a) {
    try {
        return (typeof a === "string" ? a : String(JSON.stringify(a))).substr(0, 500)
    } catch (b) {
        return `unable to serialize ${typeof a} (${b.message})`
    }
};

function fh() {
    gh.instance || (gh.instance = new gh);
    return gh.instance
}

function hh(a, b) {
    a = {};
    var c = [];
    "USER_SESSION_ID" in sg && c.push({
        key: "u",
        value: N("USER_SESSION_ID")
    });
    var d = qe(v == null ? void 0 : v.location.href);
    var e = [];
    if (ye()) {
        d = d.indexOf("https:") == 0 || d.indexOf("chrome-extension:") == 0 || d.indexOf("chrome-untrusted://new-tab-page") == 0 || d.indexOf("moz-extension:") == 0;
        var f = d ? v.__SAPISID : v.__APISID;
        f || typeof document === "undefined" || (f = new ve(document), f = f.get(d ? "SAPISID" : "APISID") || f.get("__Secure-3PAPISID"));
        (f = f ? se(f, d ? "SAPISIDHASH" : "APISIDHASH", c) : null) && e.push(f);
        d && ((d = ze("__1PSAPISID", "__Secure-1PAPISID", "SAPISID1PHASH", c)) && e.push(d), (c = ze("__3PSAPISID", "__Secure-3PAPISID", "SAPISID3PHASH", c)) && e.push(c))
    }
    if (e = e.length == 0 ? null : e.join(" ")) a.Authorization = e, e = b = b == null ? void 0 : b.sessionIndex, e === void 0 && (e = Number(N("SESSION_INDEX", 0)), e = isNaN(e) ? 0 : e), O("voice_search_auth_header_removal") || (a["X-Goog-AuthUser"] = e.toString()), "INNERTUBE_HOST_OVERRIDE" in sg || (a["X-Origin"] = window.location.origin), b === void 0 && "DELEGATED_SESSION_ID" in sg && (a["X-Goog-PageId"] = N("DELEGATED_SESSION_ID"));
    return a
}
var gh = class {
    constructor() {
        this.za = !0
    }
};
var ih = {
    identityType: "UNAUTHENTICATED_IDENTITY_TYPE_UNKNOWN"
};

function jh(a) {
    switch (a) {
        case "DESKTOP":
            return 1;
        case "UNKNOWN_PLATFORM":
            return 0;
        case "TV":
            return 2;
        case "GAME_CONSOLE":
            return 3;
        case "MOBILE":
            return 4;
        case "TABLET":
            return 5
    }
};
const kh = z("ytglobal.prefsUserPrefsPrefs_") || {};
A("ytglobal.prefsUserPrefsPrefs_", kh);

function lh() {
    if (N("DATASYNC_ID") !== void 0) return N("DATASYNC_ID");
    throw new L("Datasync ID not set", "unknown");
};

function mh(a, b) {
    return nh(a, 0, b)
}

function oh(a) {
    var b = z("yt.scheduler.instance.addImmediateJob");
    b ? b(a) : a()
}
var ph = class {
    h(a) {
        nh(a, 1)
    }
};
z("yt.scheduler.instance.timerIdMap_");

function qh() {
    rh.instance || (rh.instance = new rh);
    return rh.instance
}

function nh(a, b, c) {
    c !== void 0 && Number.isNaN(Number(c)) && (c = void 0);
    var d = z("yt.scheduler.instance.addJob");
    return d ? d(a, b, c) : c === void 0 ? (a(), NaN) : Hg(a, c || 0)
}
var rh = class extends ph {
        Y(a) {
            if (a === void 0 || !Number.isNaN(Number(a))) {
                var b = z("yt.scheduler.instance.cancelJob");
                b ? b(a) : window.clearTimeout(a)
            }
        }
        start() {
            var a = z("yt.scheduler.instance.start");
            a && a()
        }
    },
    sh = qh();
const th = [];
let uh, vh = !1;

function wh(a) {
    vh || (uh ? uh.handleError(a) : (th.push({
        type: "ERROR",
        payload: a
    }), th.length > 10 && th.shift()))
}

function xh(a, b) {
    vh || (uh ? uh.Z(a, b) : (th.push({
        type: "EVENT",
        eventType: a,
        payload: b
    }), th.length > 10 && th.shift()))
};

function yh(a) {
    if (a.indexOf(":") >= 0) throw Error("Database name cannot contain ':'");
}

function zh(a) {
    return a.substr(0, a.indexOf(":")) || a
};

function Ah(a) {
    var b = $a();
    return b ? b.toLowerCase().indexOf(a) >= 0 : !1
};
const Bh = {
        AUTH_INVALID: "No user identifier specified.",
        EXPLICIT_ABORT: "Transaction was explicitly aborted.",
        IDB_NOT_SUPPORTED: "IndexedDB is not supported.",
        MISSING_INDEX: "Index not created.",
        MISSING_OBJECT_STORES: "Object stores not created.",
        DB_DELETED_BY_MISSING_OBJECT_STORES: "Database is deleted because expected object stores were not created.",
        DB_REOPENED_BY_MISSING_OBJECT_STORES: "Database is reopened because expected object stores were not created.",
        UNKNOWN_ABORT: "Transaction was aborted for unknown reasons.",
        QUOTA_EXCEEDED: "The current transaction exceeded its quota limitations.",
        QUOTA_MAYBE_EXCEEDED: "The current transaction may have failed because of exceeding quota limitations.",
        EXECUTE_TRANSACTION_ON_CLOSED_DB: "Can't start a transaction on a closed database",
        INCOMPATIBLE_DB_VERSION: "The binary is incompatible with the database version"
    },
    Ch = {
        AUTH_INVALID: "ERROR",
        EXECUTE_TRANSACTION_ON_CLOSED_DB: "WARNING",
        EXPLICIT_ABORT: "IGNORED",
        IDB_NOT_SUPPORTED: "ERROR",
        MISSING_INDEX: "WARNING",
        MISSING_OBJECT_STORES: "ERROR",
        DB_DELETED_BY_MISSING_OBJECT_STORES: "WARNING",
        DB_REOPENED_BY_MISSING_OBJECT_STORES: "WARNING",
        QUOTA_EXCEEDED: "WARNING",
        QUOTA_MAYBE_EXCEEDED: "WARNING",
        UNKNOWN_ABORT: "WARNING",
        INCOMPATIBLE_DB_VERSION: "WARNING"
    },
    Dh = {
        AUTH_INVALID: !1,
        EXECUTE_TRANSACTION_ON_CLOSED_DB: !1,
        EXPLICIT_ABORT: !1,
        IDB_NOT_SUPPORTED: !1,
        MISSING_INDEX: !1,
        MISSING_OBJECT_STORES: !1,
        DB_DELETED_BY_MISSING_OBJECT_STORES: !1,
        DB_REOPENED_BY_MISSING_OBJECT_STORES: !1,
        QUOTA_EXCEEDED: !1,
        QUOTA_MAYBE_EXCEEDED: !0,
        UNKNOWN_ABORT: !0,
        INCOMPATIBLE_DB_VERSION: !1
    };
var P = class extends L {
        constructor(a, b = {}, c = Bh[a], d = Ch[a], e = Dh[a]) {
            super(c, Object.assign({}, {
                name: "YtIdbKnownError",
                isSw: self.document === void 0,
                isIframe: self !== self.top,
                type: a
            }, b));
            this.type = a;
            this.message = c;
            this.level = d;
            this.h = e;
            Object.setPrototypeOf(this, P.prototype)
        }
    },
    Eh = class extends P {
        constructor(a, b) {
            super("MISSING_OBJECT_STORES", {
                expectedObjectStores: b,
                foundObjectStores: a
            }, Bh.MISSING_OBJECT_STORES);
            Object.setPrototypeOf(this, Eh.prototype)
        }
    },
    Fh = class extends Error {
        constructor(a, b) {
            super();
            this.index =
                a;
            this.objectStore = b;
            Object.setPrototypeOf(this, Fh.prototype)
        }
    };
const Gh = ["The database connection is closing", "Can't start a transaction on a closed database", "A mutation operation was attempted on a database that did not allow mutations"];

function Hh(a, b, c, d) {
    b = zh(b);
    var e = a instanceof Error ? a : Error(`Unexpected error: ${a}`);
    if (e instanceof P) return e;
    a = {
        objectStoreNames: c,
        dbName: b,
        dbVersion: d
    };
    if (e.name === "QuotaExceededError") return new P("QUOTA_EXCEEDED", a);
    if (ib && e.name === "UnknownError") return new P("QUOTA_MAYBE_EXCEEDED", a);
    if (e instanceof Fh) return new P("MISSING_INDEX", Object.assign({}, a, {
        objectStore: e.objectStore,
        index: e.index
    }));
    if (e.name === "InvalidStateError" && Gh.some(f => e.message.includes(f))) return new P("EXECUTE_TRANSACTION_ON_CLOSED_DB",
        a);
    if (e.name === "AbortError") return new P("UNKNOWN_ABORT", a, e.message);
    e.args = [Object.assign({}, a, {
        name: "IdbError",
        hc: e.name
    })];
    e.level = "WARNING";
    return e
}

function Ih(a, b, c) {
    return new P("IDB_NOT_SUPPORTED", {
        context: {
            caller: a,
            publicName: b,
            version: c,
            hasSucceededOnce: void 0
        }
    })
};

function Jh(a) {
    if (!a) throw Error();
    throw a;
}

function Kh(a) {
    return a
}
var Lh = class {
    constructor(a) {
        this.h = a
    }
};

function Mh(a, b, c, d, e) {
    try {
        if (a.state.status !== "FULFILLED") throw Error("calling handleResolve before the promise is fulfilled.");
        let f = c(a.state.value);
        f instanceof Nh ? Oh(a, b, f, d, e) : d(f)
    } catch (f) {
        e(f)
    }
}

function Ph(a, b, c, d, e) {
    try {
        if (a.state.status !== "REJECTED") throw Error("calling handleReject before the promise is rejected.");
        let f = c(a.state.reason);
        f instanceof Nh ? Oh(a, b, f, d, e) : d(f)
    } catch (f) {
        e(f)
    }
}

function Oh(a, b, c, d, e) {
    b === c ? e(new TypeError("Circular promise chain detected.")) : c.then(f => {
        f instanceof Nh ? Oh(a, b, f, d, e) : d(f)
    }, f => {
        e(f)
    })
}
var Nh = class {
    constructor(a) {
        this.state = {
            status: "PENDING"
        };
        this.h = [];
        this.i = [];
        a = a.h;
        var b = d => {
                if (this.state.status === "PENDING") {
                    this.state = {
                        status: "FULFILLED",
                        value: d
                    };
                    for (let e of this.h) e()
                }
            },
            c = d => {
                if (this.state.status === "PENDING") {
                    this.state = {
                        status: "REJECTED",
                        reason: d
                    };
                    for (let e of this.i) e()
                }
            };
        try {
            a(b, c)
        } catch (d) {
            c(d)
        }
    }
    static all(a) {
        return new Nh(new Lh((b, c) => {
            var d = [],
                e = a.length;
            e === 0 && b(d);
            for (let f = 0; f < a.length; ++f) Nh.resolve(a[f]).then(g => {
                d[f] = g;
                e--;
                e === 0 && b(d)
            }).catch(g => {
                c(g)
            })
        }))
    }
    static resolve(a) {
        return new Nh(new Lh((b, c) => {
            a instanceof Nh ? a.then(b, c) : b(a)
        }))
    }
    static reject(a) {
        return new Nh(new Lh((b, c) => {
            c(a)
        }))
    }
    then(a, b) {
        var c = a != null ? a : Kh,
            d = b != null ? b : Jh;
        return new Nh(new Lh((e, f) => {
            this.state.status === "PENDING" ? (this.h.push(() => {
                Mh(this, this, c, e, f)
            }), this.i.push(() => {
                Ph(this, this, d, e, f)
            })) : this.state.status === "FULFILLED" ? Mh(this, this, c, e, f) : this.state.status === "REJECTED" && Ph(this, this, d, e, f)
        }))
    } catch (a) {
        return this.then(void 0, a)
    }
};

function Qh(a, b, c) {
    var d = () => {
            try {
                a.removeEventListener("success", e), a.removeEventListener("error", f)
            } catch (g) {}
        },
        e = () => {
            b(a.result);
            d()
        },
        f = () => {
            c(a.error);
            d()
        };
    a.addEventListener("success", e);
    a.addEventListener("error", f)
}

function Rh(a) {
    return new Promise((b, c) => {
        Qh(a, b, c)
    })
}

function Q(a) {
    return new Nh(new Lh((b, c) => {
        Qh(a, b, c)
    }))
};

function Sh(a, b) {
    return new Nh(new Lh((c, d) => {
        var e = () => {
            var f = a ? b(a) : null;
            f ? f.then(g => {
                a = g;
                e()
            }, d) : c()
        };
        e()
    }))
};
const Th = window;
var R = Th.ytcsi && Th.ytcsi.now ? Th.ytcsi.now : Th.performance && Th.performance.timing && Th.performance.now && Th.performance.timing.navigationStart ? () => Th.performance.timing.navigationStart + Th.performance.now() : () => (new Date).getTime();

function Uh() {
    return O("idb_immediate_commit")
}

function Vh(a, b, c, d) {
    return u(function*() {
        var e = {
            mode: "readonly",
            I: !1,
            tag: "IDB_TRANSACTION_TAG_UNKNOWN"
        };
        typeof c === "string" ? e.mode = c : Object.assign(e, c);
        a.transactionCount++;
        for (var f = e.I ? 3 : 1, g = 0, h; !h;) {
            g++;
            let p = Math.round(R());
            try {
                var k = a.h.transaction(b, e.mode),
                    l = d,
                    m = !!e.commit;
                let q = new Wh(k),
                    n = yield Xh(q, l, m), t = Math.round(R());
                Yh(a, p, t, g, void 0, b.join(), e);
                return n
            } catch (q) {
                l = Math.round(R());
                let n = Hh(q, a.h.name, b.join(), a.h.version);
                if (n instanceof P && !n.h || g >= f) Yh(a, p, l, g, n, b.join(), e), h = n
            }
        }
        return Promise.reject(h)
    })
}

function Zh(a, b, c) {
    a = a.h.createObjectStore(b, c);
    return new $h(a)
}

function ai(a, b, c, d) {
    return Vh(a, [b], {
        mode: "readwrite",
        I: !0,
        commit: Uh()
    }, e => {
        e = e.objectStore(b);
        return Q(e.h.put(c, d))
    })
}

function Yh(a, b, c, d, e, f, g) {
    b = c - b;
    e ? (e instanceof P && (e.type === "QUOTA_EXCEEDED" || e.type === "QUOTA_MAYBE_EXCEEDED") && xh("QUOTA_EXCEEDED", {
        dbName: zh(a.h.name),
        objectStoreNames: f,
        transactionCount: a.transactionCount,
        transactionMode: g.mode
    }), e instanceof P && e.type === "UNKNOWN_ABORT" && (c -= a.j, c < 0 && c >= 2147483648 && (c = 0), xh("TRANSACTION_UNEXPECTEDLY_ABORTED", {
        objectStoreNames: f,
        transactionDuration: b,
        transactionCount: a.transactionCount,
        dbDuration: c
    }), a.i = !0), bi(a, !1, d, f, b, g.tag), wh(e)) : bi(a, !0, d, f, b, g.tag)
}

function bi(a, b, c, d, e, f = "IDB_TRANSACTION_TAG_UNKNOWN") {
    xh("TRANSACTION_ENDED", {
        objectStoreNames: d,
        connectionHasUnknownAbortedTransaction: a.i,
        duration: e,
        isSuccessful: b,
        tryCount: c,
        tag: f
    })
}
var ci = class {
    constructor(a, b) {
        this.h = a;
        this.options = b;
        this.transactionCount = 0;
        this.j = Math.round(R());
        this.i = !1
    }
    add(a, b, c) {
        return Vh(this, [a], {
            mode: "readwrite",
            I: !0,
            commit: Uh()
        }, d => d.objectStore(a).add(b, c))
    }
    clear(a) {
        return Vh(this, [a], {
            mode: "readwrite",
            I: !0
        }, b => b.objectStore(a).clear())
    }
    close() {
        this.h.close();
        var a;
        ((a = this.options) == null ? 0 : a.closed) && this.options.closed()
    }
    count(a, b) {
        return Vh(this, [a], {
            mode: "readonly",
            I: !0,
            commit: Uh()
        }, c => c.objectStore(a).count(b))
    }
    delete(a, b) {
        return Vh(this, [a], {
            mode: "readwrite",
            I: !0,
            commit: Uh() && !(b instanceof IDBKeyRange)
        }, c => c.objectStore(a).delete(b))
    }
    get(a, b) {
        return Vh(this, [a], {
            mode: "readonly",
            I: !0,
            commit: Uh()
        }, c => c.objectStore(a).get(b))
    }
    getAll(a, b, c) {
        return Vh(this, [a], {
            mode: "readonly",
            I: !0
        }, d => d.objectStore(a).getAll(b, c))
    }
    objectStoreNames() {
        return Array.from(this.h.objectStoreNames)
    }
    getName() {
        return this.h.name
    }
};

function di(a, b, c) {
    a = a.h.openCursor(b.query, b.direction);
    return ei(a).then(d => Sh(d, c))
}

function fi(a, b) {
    return di(a, {
        query: b
    }, c => c.delete().then(() => gi(c))).then(() => {})
}

function hi(a, b, c) {
    var d = [];
    return di(a, {
        query: b
    }, e => {
        if (!(c !== void 0 && d.length >= c)) return d.push(e.cursor.value), gi(e)
    }).then(() => d)
}
var $h = class {
    constructor(a) {
        this.h = a
    }
    add(a, b) {
        return Q(this.h.add(a, b))
    }
    autoIncrement() {
        return this.h.autoIncrement
    }
    clear() {
        return Q(this.h.clear()).then(() => {})
    }
    count(a) {
        return Q(this.h.count(a))
    }
    delete(a) {
        return a instanceof IDBKeyRange ? fi(this, a) : Q(this.h.delete(a))
    }
    get(a) {
        return Q(this.h.get(a))
    }
    getAll(a, b) {
        return "getAll" in IDBObjectStore.prototype ? Q(this.h.getAll(a, b)) : hi(this, a, b)
    }
    index(a) {
        try {
            return new ii(this.h.index(a))
        } catch (b) {
            if (b instanceof Error && b.name === "NotFoundError") throw new Fh(a,
                this.h.name);
            throw b;
        }
    }
    getName() {
        return this.h.name
    }
    keyPath() {
        return this.h.keyPath
    }
};

function Xh(a, b, c) {
    var d = new Promise((e, f) => {
        try {
            let g = b(a);
            c && a.commit();
            g.then(h => {
                e(h)
            }).catch(f)
        } catch (g) {
            f(g), a.abort()
        }
    });
    return Promise.all([d, a.done]).then(([e]) => e)
}
var Wh = class {
    constructor(a) {
        this.h = a;
        this.i = new Map;
        this.aborted = !1;
        this.done = new Promise((b, c) => {
            this.h.addEventListener("complete", () => {
                b()
            });
            this.h.addEventListener("error", d => {
                d.currentTarget === d.target && c(this.h.error)
            });
            this.h.addEventListener("abort", () => {
                var d = this.h.error;
                if (d) c(d);
                else if (!this.aborted) {
                    d = P;
                    var e = this.h.objectStoreNames;
                    let f = [];
                    for (let g = 0; g < e.length; g++) {
                        let h = e.item(g);
                        if (h === null) throw Error("Invariant: item in DOMStringList is null");
                        f.push(h)
                    }
                    d = new d("UNKNOWN_ABORT", {
                        objectStoreNames: f.join(),
                        dbName: this.h.db.name,
                        mode: this.h.mode
                    });
                    c(d)
                }
            })
        })
    }
    abort() {
        this.h.abort();
        this.aborted = !0;
        throw new P("EXPLICIT_ABORT");
    }
    commit() {
        if (!this.aborted) {
            let a, b;
            (b = (a = this.h).commit) == null || b.call(a)
        }
    }
    objectStore(a) {
        a = this.h.objectStore(a);
        var b = this.i.get(a);
        b || (b = new $h(a), this.i.set(a, b));
        return b
    }
};

function ji(a, b, c) {
    var {
        query: d = null,
        direction: e = "next"
    } = b;
    a = a.h.openCursor(d, e);
    return ei(a).then(f => Sh(f, c))
}

function ki(a, b, c) {
    var d = [];
    return ji(a, {
        query: b
    }, e => {
        if (!(c !== void 0 && d.length >= c)) return d.push(e.cursor.value), gi(e)
    }).then(() => d)
}
var ii = class {
    constructor(a) {
        this.h = a
    }
    count(a) {
        return Q(this.h.count(a))
    }
    delete(a) {
        return ji(this, {
            query: a
        }, b => b.delete().then(() => gi(b)))
    }
    get(a) {
        return Q(this.h.get(a))
    }
    getAll(a, b) {
        return "getAll" in IDBIndex.prototype ? Q(this.h.getAll(a, b)) : ki(this, a, b)
    }
    keyPath() {
        return this.h.keyPath
    }
    unique() {
        return this.h.unique
    }
};

function ei(a) {
    return Q(a).then(b => b ? new li(a, b) : null)
}

function gi(a) {
    a.cursor.continue(void 0);
    return ei(a.request)
}

function mi(a) {
    a.cursor.advance(5);
    return ei(a.request)
}
var li = class {
    constructor(a, b) {
        this.request = a;
        this.cursor = b
    }
    delete() {
        return Q(this.cursor.delete()).then(() => {})
    }
    update(a) {
        return Q(this.cursor.update(a))
    }
};

function ni(a, b, c) {
    return new Promise((d, e) => {
        var f = b !== void 0 ? self.indexedDB.open(a, b) : self.indexedDB.open(a);
        var g = c.Ma,
            h = c.blocking,
            k = c.nb,
            l = c.upgrade,
            m = c.closed,
            p, q = () => {
                p || (p = new ci(f.result, {
                    closed: m
                }));
                return p
            };
        f.addEventListener("upgradeneeded", n => {
            try {
                if (n.newVersion === null) throw Error("Invariant: newVersion on IDbVersionChangeEvent is null");
                if (f.transaction === null) throw Error("Invariant: transaction on IDbOpenDbRequest is null");
                n.dataLoss && n.dataLoss !== "none" && xh("IDB_DATA_CORRUPTED", {
                    reason: n.dataLossMessage || "unknown reason",
                    dbName: zh(a)
                });
                let t = q(),
                    w = new Wh(f.transaction);
                l && l(t, x => n.oldVersion < x && n.newVersion >= x, w);
                w.done.catch(x => {
                    e(x)
                })
            } catch (t) {
                e(t)
            }
        });
        f.addEventListener("success", () => {
            var n = f.result;
            h && n.addEventListener("versionchange", () => {
                h(q())
            });
            n.addEventListener("close", () => {
                xh("IDB_UNEXPECTEDLY_CLOSED", {
                    dbName: zh(a),
                    dbVersion: n.version
                });
                k && k()
            });
            d(q())
        });
        f.addEventListener("error", () => {
            e(f.error)
        });
        g && f.addEventListener("blocked", () => {
            g()
        })
    })
}

function oi(a, b, c = {}) {
    return ni(a, b, c)
}

function pi(a, b = {}) {
    return u(function*() {
        try {
            let c = self.indexedDB.deleteDatabase(a),
                d = b.Ma;
            d && c.addEventListener("blocked", () => {
                d()
            });
            yield Rh(c)
        } catch (c) {
            throw Hh(c, a, "", -1);
        }
    })
};

function qi(a, b) {
    return new P("INCOMPATIBLE_DB_VERSION", {
        dbName: a.name,
        oldVersion: a.options.version,
        newVersion: b
    })
}

function ri(a, b) {
    if (!b) throw Ih("openWithToken", zh(a.name));
    return a.open()
}
var si = class {
    constructor(a, b) {
        this.name = a;
        this.options = b;
        this.j = !0;
        this.m = this.l = 0
    }
    i(a, b, c = {}) {
        return oi(a, b, c)
    }
    delete(a = {}) {
        return pi(this.name, a)
    }
    open() {
        if (!this.j) throw qi(this);
        if (this.h) return this.h;
        var a, b = () => {
                this.h === a && (this.h = void 0)
            },
            c = {
                blocking: e => {
                    e.close()
                },
                closed: b,
                nb: b,
                upgrade: this.options.upgrade
            },
            d = () => {
                var e = this;
                return u(function*() {
                    var f, g = (f = Error().stack) != null ? f : "";
                    try {
                        let k = yield e.i(e.name, e.options.version, c);
                        f = k;
                        var h = e.options;
                        let l = [];
                        for (let m of Object.keys(h.N)) {
                            let {
                                M: p,
                                oc: q = Number.MAX_VALUE
                            } = h.N[m];
                            !(f.h.version >= p) || f.h.version >= q || f.h.objectStoreNames.contains(m) || l.push(m)
                        }
                        if (l.length !== 0) {
                            let m = Object.keys(e.options.N),
                                p = k.objectStoreNames();
                            if (e.m < Lg("ytidb_reopen_db_retries", 0)) return e.m++, k.close(), wh(new P("DB_REOPENED_BY_MISSING_OBJECT_STORES", {
                                dbName: e.name,
                                expectedObjectStores: m,
                                foundObjectStores: p
                            })), d();
                            if (e.l < Lg("ytidb_remake_db_retries", 1)) return e.l++, yield e.delete(), wh(new P("DB_DELETED_BY_MISSING_OBJECT_STORES", {
                                dbName: e.name,
                                expectedObjectStores: m,
                                foundObjectStores: p
                            })), d();
                            throw new Eh(p, m);
                        }
                        return k
                    } catch (k) {
                        if (k instanceof DOMException ? k.name === "VersionError" : "DOMError" in self && k instanceof DOMError ? k.name === "VersionError" : k instanceof Object && "message" in k && k.message === "An attempt was made to open a database using a lower version than the existing version.") {
                            g =
                                yield e.i(e.name, void 0, Object.assign({}, c, {
                                    upgrade: void 0
                                }));
                            h = g.h.version;
                            if (e.options.version !== void 0 && h > e.options.version + 1) throw g.close(), e.j = !1, qi(e, h);
                            return g
                        }
                        b();
                        k instanceof Error && !O("ytidb_async_stack_killswitch") && (k.stack = `${k.stack}\n${g.substring(g.indexOf("\n")+1)}`);
                        let l;
                        throw Hh(k, e.name, "", (l = e.options.version) != null ? l : -1);
                    }
                })
            };
        return this.h = a = d()
    }
};
const ti = new si("YtIdbMeta", {
    N: {
        databases: {
            M: 1
        }
    },
    upgrade(a, b) {
        b(1) && Zh(a, "databases", {
            keyPath: "actualName"
        })
    }
});

function ui(a, b) {
    return u(function*() {
        return Vh(yield ri(ti, b), ["databases"], {
            I: !0,
            mode: "readwrite"
        }, c => {
            var d = c.objectStore("databases");
            return d.get(a.actualName).then(e => {
                if (e ? a.actualName !== e.actualName || a.publicName !== e.publicName || a.userIdentifier !== e.userIdentifier : 1) return Q(d.h.put(a, void 0)).then(() => {})
            })
        })
    })
}

function vi(a, b) {
    return u(function*() {
        if (a) return (yield ri(ti, b)).delete("databases", a)
    })
};
let wi;
const xi = new class {
    constructor() {}
}(new class {
    constructor() {}
});

function yi() {
    return u(function*() {
        return !0
    })
}

function zi() {
    if (wi !== void 0) return wi;
    vh = !0;
    return wi = yi().then(a => {
        vh = !1;
        return a
    })
}

function Ai() {
    return z("ytglobal.idbToken_") || void 0
}

function Bi() {
    var a = Ai();
    return a ? Promise.resolve(a) : zi().then(b => {
        b ? (A("ytglobal.idbToken_", xi), b = xi) : b = void 0;
        return b
    })
};
new ef;

function Ci(a) {
    try {
        lh();
        var b = !0
    } catch (c) {
        b = !1
    }
    if (!b) throw a = new P("AUTH_INVALID", {
        dbName: a
    }), wh(a), a;
    b = lh();
    return {
        actualName: `${a}:${b}`,
        publicName: a,
        userIdentifier: b
    }
}

function Di(a, b, c, d) {
    return u(function*() {
        var e, f = (e = Error().stack) != null ? e : "";
        e = yield Bi();
        if (!e) throw e = Ih("openDbImpl", a, b), O("ytidb_async_stack_killswitch") || (e.stack = `${e.stack}\n${f.substring(f.indexOf("\n")+1)}`), wh(e), e;
        yh(a);
        f = c ? {
            actualName: a,
            publicName: a,
            userIdentifier: void 0
        } : Ci(a);
        try {
            return yield ui(f, e), yield oi(f.actualName, b, d)
        } catch (g) {
            try {
                yield vi(f.actualName, e)
            } catch (h) {}
            throw g;
        }
    })
}

function Ei(a, b, c = {}) {
    return Di(a, b, !1, c)
}

function Fi(a, b, c = {}) {
    return Di(a, b, !0, c)
}

function Gi(a, b = {}) {
    return u(function*() {
        var c = yield Bi();
        if (c) {
            yh(a);
            var d = Ci(a);
            yield pi(d.actualName, b);
            yield vi(d.actualName, c)
        }
    })
}

function Hi(a, b = {}) {
    return u(function*() {
        var c = yield Bi();
        c && (yh(a), yield pi(a, b), yield vi(a, c))
    })
};

function Ii(a, b) {
    var c;
    return () => {
        c || (c = new Ji(a, b));
        return c
    }
}
var Ji = class extends si {
    constructor(a, b) {
        super(a, b);
        this.options = b;
        yh(a)
    }
    i(a, b, c = {}) {
        return (this.options.shared ? Fi : Ei)(a, b, Object.assign({}, c))
    }
    delete(a = {}) {
        return (this.options.shared ? Hi : Gi)(this.name, a)
    }
};

function Ki(a, b) {
    return Ii(a, b)
};
var Li = Ki("ytGcfConfig", {
    N: {
        coldConfigStore: {
            M: 1
        },
        hotConfigStore: {
            M: 1
        }
    },
    shared: !1,
    upgrade(a, b) {
        b(1) && (Zh(a, "hotConfigStore", {
            keyPath: "key",
            autoIncrement: !0
        }).h.createIndex("hotTimestampIndex", "timestamp", {
            unique: !1
        }), Zh(a, "coldConfigStore", {
            keyPath: "key",
            autoIncrement: !0
        }).h.createIndex("coldTimestampIndex", "timestamp", {
            unique: !1
        }))
    },
    version: 1
});

function Mi(a) {
    return ri(Li(), a)
}

function Ni(a, b, c) {
    return u(function*() {
        var d = {
                config: a,
                hashData: b,
                timestamp: R()
            },
            e = yield Mi(c);
        yield e.clear("hotConfigStore");
        return yield ai(e, "hotConfigStore", d)
    })
}

function Oi(a, b, c, d) {
    return u(function*() {
        var e = {
                config: a,
                hashData: b,
                configData: c,
                timestamp: R()
            },
            f = yield Mi(d);
        yield f.clear("coldConfigStore");
        return yield ai(f, "coldConfigStore", e)
    })
}

function Pi(a) {
    return u(function*() {
        var b = void 0;
        yield Vh(yield Mi(a), ["coldConfigStore"], {
            mode: "readwrite",
            I: !0
        }, c => ji(c.objectStore("coldConfigStore").index("coldTimestampIndex"), {
            direction: "prev"
        }, d => {
            b = d.cursor.value
        }));
        return b
    })
}

function Qi(a) {
    return u(function*() {
        var b = void 0;
        yield Vh(yield Mi(a), ["hotConfigStore"], {
            mode: "readwrite",
            I: !0
        }, c => ji(c.objectStore("hotConfigStore").index("hotTimestampIndex"), {
            direction: "prev"
        }, d => {
            b = d.cursor.value
        }));
        return b
    })
};
var Ri = class extends Be {
    constructor() {
        super();
        this.i = [];
        this.h = [];
        var a = z("yt.gcf.config.hotUpdateCallbacks");
        a ? (this.i = [...a], this.h = a) : (this.h = [], A("yt.gcf.config.hotUpdateCallbacks", this.h))
    }
    V() {
        for (let b of this.i) {
            var a = this.h;
            let c = a.indexOf(b);
            c >= 0 && a.splice(c, 1)
        }
        this.i.length = 0;
        super.V()
    }
};

function Si(a, b, c) {
    return u(function*() {
        if (O("start_client_gcf")) {
            c && (a.j = c, A("yt.gcf.config.hotConfigGroup", a.j || null));
            a.hotHashData = b;
            A("yt.gcf.config.hotHashData", a.hotHashData || null);
            var d = Ai();
            if (d) {
                if (!c) {
                    var e;
                    c = (e = yield Qi(d)) == null ? void 0 : e.config
                }
                yield Ni(c, b, d)
            }
            if (c) {
                d = a.i;
                e = c;
                for (let f of d.h) f(e)
            }
        }
    })
}

function Ti(a, b, c) {
    return u(function*() {
        if (O("start_client_gcf")) {
            a.coldHashData = b;
            A("yt.gcf.config.coldHashData", a.coldHashData || null);
            let d = Ai();
            if (d) {
                if (!c) {
                    let e;
                    c = (e = yield Pi(d)) == null ? void 0 : e.config
                }
                c && (yield Oi(c, b, c.configData, d))
            }
        }
    })
}
var Ui = class {
    constructor() {
        this.h = 0;
        this.i = new Ri
    }
};

function Vi() {
    return "INNERTUBE_API_KEY" in sg && "INNERTUBE_API_VERSION" in sg
}

function Wi() {
    return {
        innertubeApiKey: N("INNERTUBE_API_KEY"),
        innertubeApiVersion: N("INNERTUBE_API_VERSION"),
        ia: N("INNERTUBE_CONTEXT_CLIENT_CONFIG_INFO"),
        Wa: N("INNERTUBE_CONTEXT_CLIENT_NAME", "WEB"),
        Xa: N("INNERTUBE_CONTEXT_CLIENT_NAME", 1),
        innertubeContextClientVersion: N("INNERTUBE_CONTEXT_CLIENT_VERSION"),
        xa: N("INNERTUBE_CONTEXT_HL"),
        wa: N("INNERTUBE_CONTEXT_GL"),
        Ya: N("INNERTUBE_HOST_OVERRIDE") || "",
        Za: !!N("INNERTUBE_USE_THIRD_PARTY_AUTH", !1),
        cc: !!N("INNERTUBE_OMIT_API_KEY_WHEN_AUTH_HEADER_IS_PRESENT", !1),
        appInstallData: N("SERIALIZED_CLIENT_CONFIG_DATA")
    }
}

function Xi(a) {
    var b = {
        client: {
            hl: a.xa,
            gl: a.wa,
            clientName: a.Wa,
            clientVersion: a.innertubeContextClientVersion,
            configInfo: a.ia
        }
    };
    navigator.userAgent && (b.client.userAgent = String(navigator.userAgent));
    var c = v.devicePixelRatio;
    c && c != 1 && (b.client.screenDensityFloat = String(c));
    c = Mg();
    c !== "" && (b.client.experimentsToken = c);
    c = Ng();
    c.length > 0 && (b.request = {
        internalExperimentFlags: c
    });
    Yi(void 0, b);
    Zi(a, void 0, b);
    O("start_client_gcf") && $i(void 0, b);
    N("DELEGATED_SESSION_ID") && !O("pageid_as_header_web") && (b.user = {
        onBehalfOfUser: N("DELEGATED_SESSION_ID")
    });
    !O("fill_delegate_context_in_gel_killswitch") && (a = N("INNERTUBE_CONTEXT_SERIALIZED_DELEGATION_CONTEXT")) && (b.user = Object.assign({}, b.user, {
        serializedDelegationContext: a
    }));
    a = N("INNERTUBE_CONTEXT");
    var d;
    if (O("enable_persistent_device_token") && (a == null ? 0 : (d = a.client) == null ? 0 : d.rolloutToken)) {
        var e;
        b.client.rolloutToken = a == null ? void 0 : (e = a.client) == null ? void 0 : e.rolloutToken
    }
    d = Object;
    e = d.assign;
    a = b.client;
    var f = N("DEVICE", "");
    c = {};
    for (let [g, h] of Object.entries(Dg(f))) f =
        g, f === "cbrand" ? c.deviceMake = h : f === "cmodel" ? c.deviceModel = h : f === "cbr" ? c.browserName = h : f === "cbrver" ? c.browserVersion = h : f === "cos" ? c.osName = h : f === "cosver" ? c.osVersion = h : f === "cplatform" && (c.platform = h);
    b.client = e.call(d, a, c);
    return b
}

function Yi(a, b) {
    var c = z("yt.embedded_player.embed_url");
    c && (a ? (b = td(a, Pf, 7) || new Pf, I(b, 4, c), H(a, Pf, 7, b)) : b && (b.thirdParty = {
        embedUrl: c
    }))
}

function Zi(a, b, c) {
    if (a.appInstallData)
        if (b) {
            let d;
            c = (d = td(b, If, 62)) != null ? d : new If;
            I(c, 6, a.appInstallData);
            H(b, If, 62, c)
        } else c && (c.client.configInfo = c.client.configInfo || {}, c.client.configInfo.appInstallData = a.appInstallData)
}

function aj(a, b, c = {}) {
    var d = {};
    N("EOM_VISITOR_DATA") ? d = {
        "X-Goog-EOM-Visitor-Id": N("EOM_VISITOR_DATA")
    } : d = {
        "X-Goog-Visitor-Id": c.visitorData || N("VISITOR_DATA", "")
    };
    if (b && b.includes("www.youtube-nocookie.com")) return d;
    b = c.Tb || N("AUTHORIZATION");
    b || (a ? b = `Bearer ${z("gapi.auth.getToken")().Sb}` : (a = hh(fh()), O("pageid_as_header_web") || delete a["X-Goog-PageId"], d = Object.assign({}, d, a)));
    b && (d.Authorization = b);
    return d
}

function $i(a, b) {
    if (!Ui.instance) {
        var c = new Ui;
        Ui.instance = c
    }
    c = Ui.instance;
    var d = R() - c.h;
    if (c.h !== 0 && d < Lg("send_config_hash_timer")) c = void 0;
    else {
        d = z("yt.gcf.config.coldConfigData");
        var e = z("yt.gcf.config.hotHashData"),
            f = z("yt.gcf.config.coldHashData");
        d && e && f && (c.h = R());
        c = {
            coldConfigData: d,
            hotHashData: e,
            coldHashData: f
        }
    }
    if (d = c)
        if (e = d.coldConfigData, c = d.coldHashData, d = d.hotHashData, a) {
            var g;
            b = (g = td(a, If, 62)) != null ? g : new If;
            g = I(b, 1, e);
            g = I(g, 3, c);
            I(g, 5, d);
            H(a, If, 62, b)
        } else b && (b.client.configInfo = b.client.configInfo || {}, e && (b.client.configInfo.coldConfigData = e), c && (b.client.configInfo.coldHashData = c), d && (b.client.configInfo.hotHashData = d))
};
typeof TextEncoder !== "undefined" && new TextEncoder;

function bj(a) {
    this.version = 1;
    this.args = a
};

function cj() {
    var a = dj;
    this.topic = "screen-created";
    this.h = a
}
cj.prototype.toString = function() {
    return this.topic
};
const ej = z("ytPubsub2Pubsub2Instance") || new K;
K.prototype.subscribe = K.prototype.subscribe;
K.prototype.unsubscribeByKey = K.prototype.ca;
K.prototype.publish = K.prototype.na;
K.prototype.clear = K.prototype.clear;
A("ytPubsub2Pubsub2Instance", ej);
const fj = z("ytPubsub2Pubsub2SubscribedKeys") || {};
A("ytPubsub2Pubsub2SubscribedKeys", fj);
const gj = z("ytPubsub2Pubsub2TopicToKeys") || {};
A("ytPubsub2Pubsub2TopicToKeys", gj);
const hj = z("ytPubsub2Pubsub2IsAsync") || {};
A("ytPubsub2Pubsub2IsAsync", hj);
A("ytPubsub2Pubsub2SkipSubKey", null);

function ij(a, b) {
    var c = jj();
    c && c.publish.call(c, a.toString(), a, b)
}

function kj(a) {
    var b = lj,
        c = jj();
    if (!c) return 0;
    var d = c.subscribe(b.toString(), (e, f) => {
        var g = z("ytPubsub2Pubsub2SkipSubKey");
        g && g == d || (g = () => {
            if (fj[d]) try {
                if (f && b instanceof cj && b != e) try {
                    {
                        var h = b.h,
                            k = f;
                        if (!k.args || !k.version) throw Error("yt.pubsub2.Data.deserialize(): serializedData is incomplete.");
                        let l;
                        try {
                            if (!h.Aa) {
                                let m = new h;
                                h.Aa = m.version
                            }
                            l = h.Aa
                        } catch (m) {}
                        if (!l || k.version != l) throw Error("yt.pubsub2.Data.deserialize(): serializedData version is incompatible.");
                        try {
                            f = Reflect.construct(h, za(k.args))
                        } catch (m) {
                            throw m.message =
                                "yt.pubsub2.Data.deserialize(): " + m.message, m;
                        }
                    }
                } catch (l) {
                    throw l.message = "yt.pubsub2.pubsub2 cross-binary conversion error for " + b.toString() + ": " + l.message, l;
                }
                a.call(window, f)
            } catch (l) {
                wg(l)
            }
        }, hj[b.toString()] ? z("yt.scheduler.instance") ? sh.h(g) : Hg(g, 0) : g())
    });
    fj[d] = !0;
    gj[b.toString()] || (gj[b.toString()] = []);
    gj[b.toString()].push(d);
    return d
}

function mj() {
    var a = nj,
        b = kj(function(c) {
            a.apply(void 0, arguments);
            oj(b)
        });
    return b
}

function oj(a) {
    var b = jj();
    b && (typeof a === "number" && (a = [a]), wa(a, c => {
        b.unsubscribeByKey(c);
        delete fj[c]
    }))
}

function jj() {
    return z("ytPubsub2Pubsub2Instance")
};
var pj = {
    accountStateChangeSignedIn: 23,
    accountStateChangeSignedOut: 24,
    delayedEventMetricCaptured: 11,
    latencyActionBaselined: 6,
    latencyActionInfo: 7,
    latencyActionTicked: 5,
    offlineTransferStatusChanged: 2,
    offlineImageDownload: 335,
    playbackStartStateChanged: 9,
    systemHealthCaptured: 3,
    mangoOnboardingCompleted: 10,
    mangoPushNotificationReceived: 230,
    mangoUnforkDbMigrationError: 121,
    mangoUnforkDbMigrationSummary: 122,
    mangoUnforkDbMigrationPreunforkDbVersionNumber: 133,
    mangoUnforkDbMigrationPhoneMetadata: 134,
    mangoUnforkDbMigrationPhoneStorage: 135,
    mangoUnforkDbMigrationStep: 142,
    mangoAsyncApiMigrationEvent: 223,
    mangoDownloadVideoResult: 224,
    mangoHomepageVideoCount: 279,
    mangoHomeV3State: 295,
    mangoImageClientCacheHitEvent: 273,
    sdCardStatusChanged: 98,
    framesDropped: 12,
    thumbnailHovered: 13,
    deviceRetentionInfoCaptured: 14,
    thumbnailLoaded: 15,
    backToAppEvent: 318,
    streamingStatsCaptured: 17,
    offlineVideoShared: 19,
    appCrashed: 20,
    youThere: 21,
    offlineStateSnapshot: 22,
    mdxSessionStarted: 25,
    mdxSessionConnected: 26,
    mdxSessionDisconnected: 27,
    bedrockResourceConsumptionSnapshot: 28,
    nextGenWatchWatchSwiped: 29,
    kidsAccountsSnapshot: 30,
    zeroStepChannelCreated: 31,
    tvhtml5SearchCompleted: 32,
    offlineSharePairing: 34,
    offlineShareUnlock: 35,
    mdxRouteDistributionSnapshot: 36,
    bedrockRepetitiveActionTimed: 37,
    unpluggedDegradationInfo: 229,
    uploadMp4HeaderMoved: 38,
    uploadVideoTranscoded: 39,
    uploadProcessorStarted: 46,
    uploadProcessorEnded: 47,
    uploadProcessorReady: 94,
    uploadProcessorRequirementPending: 95,
    uploadProcessorInterrupted: 96,
    uploadFrontendEvent: 241,
    assetPackDownloadStarted: 41,
    assetPackDownloaded: 42,
    assetPackApplied: 43,
    assetPackDeleted: 44,
    appInstallAttributionEvent: 459,
    playbackSessionStopped: 45,
    adBlockerMessagingShown: 48,
    distributionChannelCaptured: 49,
    dataPlanCpidRequested: 51,
    detailedNetworkTypeCaptured: 52,
    sendStateUpdated: 53,
    receiveStateUpdated: 54,
    sendDebugStateUpdated: 55,
    receiveDebugStateUpdated: 56,
    kidsErrored: 57,
    mdxMsnSessionStatsFinished: 58,
    appSettingsCaptured: 59,
    mdxWebSocketServerHttpError: 60,
    mdxWebSocketServer: 61,
    startupCrashesDetected: 62,
    coldStartInfo: 435,
    offlinePlaybackStarted: 63,
    liveChatMessageSent: 225,
    liveChatUserPresent: 434,
    liveChatBeingModerated: 457,
    liveChatGiftButtonImpressed: 558,
    liveCreationCameraUpdated: 64,
    liveCreationEncodingCaptured: 65,
    liveCreationError: 66,
    liveCreationHealthUpdated: 67,
    liveCreationVideoEffectsCaptured: 68,
    liveCreationStageOccured: 75,
    offlineSystemFailure: 546,
    liveCreationBroadcastScheduled: 123,
    liveCreationArchiveReplacement: 149,
    liveCreationCostreamingConnection: 421,
    liveCreationPlayablesMetrics: 533,
    liveCreationStreamWebrtcStats: 288,
    liveCreationWebrtcError: 526,
    mdxSessionRecoveryStarted: 69,
    mdxSessionRecoveryCompleted: 70,
    mdxSessionRecoveryStopped: 71,
    visualElementShown: 72,
    visualElementHidden: 73,
    visualElementGestured: 78,
    visualElementStateChanged: 208,
    screenCreated: 156,
    playbackAssociated: 202,
    visualElementAttached: 215,
    playbackContextEvent: 214,
    cloudCastingPlaybackStarted: 74,
    webPlayerApiCalled: 76,
    tvhtml5AccountDialogOpened: 79,
    foregroundHeartbeat: 80,
    foregroundHeartbeatScreenAssociated: 111,
    kidsOfflineSnapshot: 81,
    mdxEncryptionSessionStatsFinished: 82,
    playerRequestCompleted: 83,
    liteSchedulerStatistics: 84,
    mdxSignIn: 85,
    spacecastMetadataLookupRequested: 86,
    spacecastBatchLookupRequested: 87,
    spacecastSummaryRequested: 88,
    spacecastPlayback: 89,
    spacecastDiscovery: 90,
    tvhtml5LaunchUrlComponentChanged: 91,
    mdxBackgroundPlaybackRequestCompleted: 92,
    mdxBrokenAdditionalDataDeviceDetected: 93,
    tvhtml5LocalStorage: 97,
    tvhtml5DeviceStorageStatus: 147,
    autoCaptionsAvailable: 99,
    playbackScrubbingEvent: 339,
    flexyState: 100,
    interfaceOrientationCaptured: 101,
    mainAppBrowseFragmentCache: 102,
    offlineCacheVerificationFailure: 103,
    offlinePlaybackExceptionDigest: 217,
    vrCopresenceStats: 104,
    vrCopresenceSyncStats: 130,
    vrCopresenceCommsStats: 137,
    vrCopresencePartyStats: 153,
    vrCopresenceEmojiStats: 213,
    vrCopresenceEvent: 141,
    vrCopresenceFlowTransitEvent: 160,
    vrCowatchPartyEvent: 492,
    vrCowatchUserStartOrJoinEvent: 504,
    vrPlaybackEvent: 345,
    kidsAgeGateTracking: 105,
    offlineDelayAllowedTracking: 106,
    mainAppAutoOfflineState: 107,
    videoAsThumbnailDownload: 108,
    videoAsThumbnailPlayback: 109,
    liteShowMore: 110,
    renderingError: 118,
    kidsProfilePinGateTracking: 119,
    abrTrajectory: 124,
    scrollEvent: 125,
    streamzIncremented: 126,
    kidsProfileSwitcherTracking: 127,
    kidsProfileCreationTracking: 129,
    buyFlowStarted: 136,
    integrationAttributionEvent: 556,
    mbsConnectionInitiated: 138,
    mbsPlaybackInitiated: 139,
    mbsLoadChildren: 140,
    liteProfileFetcher: 144,
    mdxRemoteTransaction: 146,
    reelPlaybackError: 148,
    reachabilityDetectionEvent: 150,
    mobilePlaybackEvent: 151,
    courtsidePlayerStateChanged: 152,
    musicPersistentCacheChecked: 154,
    musicPersistentCacheCleared: 155,
    playbackInterrupted: 157,
    playbackInterruptionResolved: 158,
    fixFopFlow: 159,
    anrDetection: 161,
    backstagePostCreationFlowEnded: 162,
    clientError: 163,
    gamingAccountLinkStatusChanged: 164,
    liteHousewarming: 165,
    buyFlowEvent: 167,
    kidsParentalGateTracking: 168,
    kidsSignedOutSettingsStatus: 437,
    kidsSignedOutPauseHistoryFixStatus: 438,
    tvhtml5WatchdogViolation: 444,
    ypcUpgradeFlow: 169,
    yongleStudy: 170,
    ypcUpdateFlowStarted: 171,
    ypcUpdateFlowCancelled: 172,
    ypcUpdateFlowSucceeded: 173,
    ypcUpdateFlowFailed: 174,
    liteGrowthkitPromo: 175,
    paymentFlowStarted: 341,
    transactionFlowShowPaymentDialog: 405,
    transactionFlowStarted: 176,
    transactionFlowSecondaryDeviceStarted: 222,
    transactionFlowSecondaryDeviceSignedOutStarted: 383,
    transactionFlowCancelled: 177,
    transactionFlowPaymentCallBackReceived: 387,
    transactionFlowPaymentSubmitted: 460,
    transactionFlowPaymentSucceeded: 329,
    transactionFlowSucceeded: 178,
    transactionFlowFailed: 179,
    transactionFlowPlayBillingConnectionStartEvent: 428,
    transactionFlowSecondaryDeviceSuccess: 458,
    transactionFlowErrorEvent: 411,
    liteVideoQualityChanged: 180,
    watchBreakEnablementSettingEvent: 181,
    watchBreakFrequencySettingEvent: 182,
    videoEffectsCameraPerformanceMetrics: 183,
    adNotify: 184,
    startupTelemetry: 185,
    playbackOfflineFallbackUsed: 186,
    outOfMemory: 187,
    ypcPauseFlowStarted: 188,
    ypcPauseFlowCancelled: 189,
    ypcPauseFlowSucceeded: 190,
    ypcPauseFlowFailed: 191,
    uploadFileSelected: 192,
    ypcResumeFlowStarted: 193,
    ypcResumeFlowCancelled: 194,
    ypcResumeFlowSucceeded: 195,
    ypcResumeFlowFailed: 196,
    adsClientStateChange: 197,
    ypcCancelFlowStarted: 198,
    ypcCancelFlowCancelled: 199,
    ypcCancelFlowSucceeded: 200,
    ypcCancelFlowFailed: 201,
    ypcCancelFlowGoToPaymentProcessor: 402,
    ypcDeactivateFlowStarted: 320,
    ypcRedeemFlowStarted: 203,
    ypcRedeemFlowCancelled: 204,
    ypcRedeemFlowSucceeded: 205,
    ypcRedeemFlowFailed: 206,
    ypcFamilyCreateFlowStarted: 258,
    ypcFamilyCreateFlowCancelled: 259,
    ypcFamilyCreateFlowSucceeded: 260,
    ypcFamilyCreateFlowFailed: 261,
    ypcFamilyManageFlowStarted: 262,
    ypcFamilyManageFlowCancelled: 263,
    ypcFamilyManageFlowSucceeded: 264,
    ypcFamilyManageFlowFailed: 265,
    restoreContextEvent: 207,
    embedsAdEvent: 327,
    autoplayTriggered: 209,
    clientDataErrorEvent: 210,
    experimentalVssValidation: 211,
    tvhtml5TriggeredEvent: 212,
    tvhtml5FrameworksFieldTrialResult: 216,
    tvhtml5FrameworksFieldTrialStart: 220,
    musicOfflinePreferences: 218,
    watchTimeSegment: 219,
    appWidthLayoutError: 221,
    accountRegistryChange: 226,
    userMentionAutoCompleteBoxEvent: 227,
    downloadRecommendationEnablementSettingEvent: 228,
    musicPlaybackContentModeChangeEvent: 231,
    offlineDbOpenCompleted: 232,
    kidsFlowEvent: 233,
    kidsFlowCorpusSelectedEvent: 234,
    videoEffectsEvent: 235,
    unpluggedOpsEogAnalyticsEvent: 236,
    playbackAudioRouteEvent: 237,
    interactionLoggingDebugModeError: 238,
    offlineYtbRefreshed: 239,
    kidsFlowError: 240,
    musicAutoplayOnLaunchAttempted: 242,
    deviceContextActivityEvent: 243,
    deviceContextEvent: 244,
    templateResolutionException: 245,
    musicSideloadedPlaylistServiceCalled: 246,
    embedsStorageAccessNotChecked: 247,
    embedsHasStorageAccessResult: 248,
    embedsItpPlayedOnReload: 249,
    embedsRequestStorageAccessResult: 250,
    embedsShouldRequestStorageAccessResult: 251,
    embedsRequestStorageAccessState: 256,
    embedsRequestStorageAccessFailedState: 257,
    embedsItpWatchLaterResult: 266,
    searchSuggestDecodingPayloadFailure: 252,
    siriShortcutActivated: 253,
    tvhtml5KeyboardPerformance: 254,
    latencyActionSpan: 255,
    elementsLog: 267,
    ytbFileOpened: 268,
    tfliteModelError: 269,
    apiTest: 270,
    yongleUsbSetup: 271,
    touStrikeInterstitialEvent: 272,
    liteStreamToSave: 274,
    appBundleClientEvent: 275,
    ytbFileCreationFailed: 276,
    adNotifyFailure: 278,
    ytbTransferFailed: 280,
    blockingRequestFailed: 281,
    liteAccountSelector: 282,
    liteAccountUiCallbacks: 283,
    dummyPayload: 284,
    browseResponseValidationEvent: 285,
    entitiesError: 286,
    musicIosBackgroundFetch: 287,
    mdxNotificationEvent: 289,
    layersValidationError: 290,
    musicPwaInstalled: 291,
    liteAccountCleanup: 292,
    html5PlayerHealthEvent: 293,
    watchRestoreAttempt: 294,
    liteAccountSignIn: 296,
    notaireEvent: 298,
    kidsVoiceSearchEvent: 299,
    adNotifyFilled: 300,
    delayedEventDropped: 301,
    analyticsSearchEvent: 302,
    systemDarkThemeOptOutEvent: 303,
    flowEvent: 304,
    networkConnectivityBaselineEvent: 305,
    ytbFileImported: 306,
    downloadStreamUrlExpired: 307,
    directSignInEvent: 308,
    lyricImpressionEvent: 309,
    accessibilityStateEvent: 310,
    tokenRefreshEvent: 311,
    genericAttestationExecution: 312,
    tvhtml5VideoSeek: 313,
    unpluggedAutoPause: 314,
    scrubbingEvent: 315,
    bedtimeReminderEvent: 317,
    tvhtml5UnexpectedRestart: 319,
    tvhtml5DeviceStorageStats: 535,
    tvhtml5StabilityTraceEvent: 478,
    tvhtml5OperationHealth: 467,
    tvhtml5WatchKeyEvent: 321,
    voiceLanguageChanged: 322,
    tvhtml5LiveChatStatus: 323,
    parentToolsCorpusSelectedEvent: 324,
    offerAdsEnrollmentInitiated: 325,
    networkQualityIntervalEvent: 326,
    deviceStartupMetrics: 328,
    heartbeatActionPlayerTransitioned: 330,
    tvhtml5Lifecycle: 331,
    heartbeatActionPlayerHalted: 332,
    adaptiveInlineMutedSettingEvent: 333,
    mainAppLibraryLoadingState: 334,
    thirdPartyLogMonitoringEvent: 336,
    appShellAssetLoadReport: 337,
    tvhtml5AndroidAttestation: 338,
    tvhtml5StartupSoundEvent: 340,
    iosBackgroundRefreshTask: 342,
    iosBackgroundProcessingTask: 343,
    sliEventBatch: 344,
    postImpressionEvent: 346,
    musicSideloadedPlaylistExport: 347,
    idbUnexpectedlyClosed: 348,
    voiceSearchEvent: 349,
    mdxSessionCastEvent: 350,
    idbQuotaExceeded: 351,
    idbTransactionEnded: 352,
    idbTransactionAborted: 353,
    tvhtml5KeyboardLogging: 354,
    idbIsSupportedCompleted: 355,
    creatorStudioMobileEvent: 356,
    idbDataCorrupted: 357,
    parentToolsAppChosenEvent: 358,
    webViewBottomSheetResized: 359,
    activeStateControllerScrollPerformanceSummary: 360,
    navigatorValidation: 361,
    mdxSessionHeartbeat: 362,
    clientHintsPolyfillDiagnostics: 363,
    clientHintsPolyfillEvent: 364,
    proofOfOriginTokenError: 365,
    kidsAddedAccountSummary: 366,
    musicWearableDevice: 367,
    ypcRefundFlowEvent: 368,
    tvhtml5PlaybackMeasurementEvent: 369,
    tvhtml5WatermarkMeasurementEvent: 370,
    clientExpGcfPropagationEvent: 371,
    mainAppReferrerIntent: 372,
    leaderLockEnded: 373,
    leaderLockAcquired: 374,
    googleHatsEvent: 375,
    persistentLensLaunchEvent: 376,
    parentToolsChildWelcomeChosenEvent: 378,
    browseThumbnailPreloadEvent: 379,
    finalPayload: 380,
    mdxDialAdditionalDataUpdateEvent: 381,
    webOrchestrationTaskLifecycleRecord: 382,
    startupSignalEvent: 384,
    accountError: 385,
    gmsDeviceCheckEvent: 386,
    accountSelectorEvent: 388,
    accountUiCallbacks: 389,
    mdxDialAdditionalDataProbeEvent: 390,
    downloadsSearchIcingApiStats: 391,
    downloadsSearchIndexUpdatedEvent: 397,
    downloadsSearchIndexSnapshot: 398,
    dataPushClientEvent: 392,
    kidsCategorySelectedEvent: 393,
    mdxDeviceManagementSnapshotEvent: 394,
    prefetchRequested: 395,
    prefetchableCommandExecuted: 396,
    gelDebuggingEvent: 399,
    webLinkTtsPlayEnd: 400,
    clipViewInvalid: 401,
    persistentStorageStateChecked: 403,
    cacheWipeoutEvent: 404,
    playerEvent: 410,
    sfvEffectPipelineStartedEvent: 412,
    sfvEffectPipelinePausedEvent: 429,
    sfvEffectPipelineEndedEvent: 413,
    sfvEffectChosenEvent: 414,
    sfvEffectLoadedEvent: 415,
    sfvEffectUserInteractionEvent: 465,
    sfvEffectFirstFrameProcessedLatencyEvent: 416,
    sfvEffectAggregatedFramesProcessedLatencyEvent: 417,
    sfvEffectAggregatedFramesDroppedEvent: 418,
    sfvEffectPipelineErrorEvent: 430,
    sfvEffectGraphFrozenEvent: 419,
    sfvEffectGlThreadBlockedEvent: 420,
    mdeQosEvent: 510,
    mdeVideoChangedEvent: 442,
    mdePlayerPerformanceMetrics: 472,
    mdeExporterEvent: 497,
    genericClientExperimentEvent: 423,
    homePreloadTaskScheduled: 424,
    homePreloadTaskExecuted: 425,
    homePreloadCacheHit: 426,
    polymerPropertyChangedInObserver: 427,
    applicationStarted: 431,
    networkCronetRttBatch: 432,
    networkCronetRttSummary: 433,
    repeatChapterLoopEvent: 436,
    seekCancellationEvent: 462,
    lockModeTimeoutEvent: 483,
    externalVideoShareToYoutubeAttempt: 501,
    parentCodeEvent: 502,
    offlineTransferStarted: 4,
    musicOfflineMixtapePreferencesChanged: 16,
    mangoDailyNewVideosNotificationAttempt: 40,
    mangoDailyNewVideosNotificationError: 77,
    dtwsPlaybackStarted: 112,
    dtwsTileFetchStarted: 113,
    dtwsTileFetchCompleted: 114,
    dtwsTileFetchStatusChanged: 145,
    dtwsKeyframeDecoderBufferSent: 115,
    dtwsTileUnderflowedOnNonkeyframe: 116,
    dtwsBackfillFetchStatusChanged: 143,
    dtwsBackfillUnderflowed: 117,
    dtwsAdaptiveLevelChanged: 128,
    blockingVisitorIdTimeout: 277,
    liteSocial: 18,
    mobileJsInvocation: 297,
    biscottiBasedDetection: 439,
    coWatchStateChange: 440,
    embedsVideoDataDidChange: 441,
    shortsFirst: 443,
    cruiseControlEvent: 445,
    qoeClientLoggingContext: 446,
    atvRecommendationJobExecuted: 447,
    tvhtml5UserFeedback: 448,
    producerProjectCreated: 449,
    producerProjectOpened: 450,
    producerProjectDeleted: 451,
    producerProjectElementAdded: 453,
    producerProjectElementRemoved: 454,
    producerAppStateChange: 509,
    producerProjectDiskInsufficientExportFailure: 516,
    producerMediaServicesResetDetails: 522,
    tvhtml5ShowClockEvent: 455,
    deviceCapabilityCheckMetrics: 456,
    youtubeClearcutEvent: 461,
    offlineBrowseFallbackEvent: 463,
    getCtvTokenEvent: 464,
    startupDroppedFramesSummary: 466,
    screenshotEvent: 468,
    miniAppPlayEvent: 469,
    elementsDebugCounters: 470,
    fontLoadEvent: 471,
    webKillswitchReceived: 473,
    webKillswitchExecuted: 474,
    cameraOpenEvent: 475,
    manualSmoothnessMeasurement: 476,
    tvhtml5AppQualityEvent: 477,
    polymerPropertyAccessEvent: 479,
    miniAppSdkUsage: 480,
    cobaltTelemetryEvent: 481,
    crossDevicePlayback: 482,
    channelCreatedWithObakeImage: 484,
    channelEditedWithObakeImage: 485,
    offlineDeleteEvent: 486,
    crossDeviceNotificationTransfer: 487,
    androidIntentEvent: 488,
    unpluggedAmbientInterludesCounterfactualEvent: 489,
    keyPlaysPlayback: 490,
    shortsCreationFallbackEvent: 493,
    vssData: 491,
    castMatch: 494,
    miniAppPerformanceMetrics: 495,
    userFeedbackEvent: 496,
    kidsGuestSessionMismatch: 498,
    musicSideloadedPlaylistMigrationEvent: 499,
    sleepTimerSessionFinishEvent: 500,
    watchEpPromoConflict: 503,
    innertubeResponseCacheMetrics: 505,
    miniAppAdEvent: 506,
    dataPlanUpsellEvent: 507,
    producerProjectRenamed: 508,
    producerMediaSelectionEvent: 511,
    embedsAutoplayStatusChanged: 512,
    remoteConnectEvent: 513,
    connectedSessionMisattributionEvent: 514,
    producerProjectElementModified: 515,
    adsSeenClientLogging: 517,
    producerEvent: 518,
    tvhtml5CleanStart: 519,
    deviceAccountMetricsEvent: 520,
    derpLogEvent: 521,
    playablesPortalEvent: 523,
    ipValidationStarted: 524,
    ipValidationReceived: 525,
    reelsSequenceMutationEvent: 527,
    watchZoomStateChange: 528,
    metadataEditorEvent: 529,
    kidsPrismaDeeplinksEvent: 530,
    creationOrchestrationEvent: 531,
    coordinatedSamplingTriggered: 532,
    recapScreenshotEvent: 534,
    mdxLocalNetworkPermissionRequestEvent: 536,
    mdxLocalNetworkPermissionResponseEvent: 537,
    sessionReplayEvent: 538,
    sessionReplayStatusEvent: 539,
    loggingReliabilityProbe: 540,
    keyValueStoreStatsEvent: 541,
    deviceLocationPermissionEvent: 542,
    remoteControlStarted: 543,
    remoteControlCompleted: 544,
    reelsAdsEvents: 545,
    ytlrLoaderTestHarnessEvent: 547,
    biometricAuthenticationEvent: 548,
    mainAppLifecycleEvent: 549,
    musicDownloadBackgroundContinuedProcessingTask: 550,
    musicMetadataMismatchEvent: 551,
    scrollToComponentCompleted: 552,
    entityStoreTelemetry: 553,
    streamingDarkLaunchEvent: 554,
    childAccountsDisplayEvent: 555,
    tvfasPlaybackContext: 557
};
const qj = ["client.name", "client.version"];

function rj(a) {
    if (!a.errorMetadata || !a.errorMetadata.kvPairs) return a;
    a.errorMetadata.kvPairs = a.errorMetadata.kvPairs.filter(b => b.key ? qj.includes(b.key) : !1);
    return a
};
var sj = Ki("ServiceWorkerLogsDatabase", {
    N: {
        SWHealthLog: {
            M: 1
        }
    },
    shared: !0,
    upgrade: (a, b) => {
        b(1) && Zh(a, "SWHealthLog", {
            keyPath: "id",
            autoIncrement: !0
        }).h.createIndex("swHealthNewRequest", ["interface", "timestamp"], {
            unique: !1
        })
    },
    version: 1
});

function tj(a, b) {
    return u(function*() {
        var c = yield ri(sj(), b), d = N("INNERTUBE_CONTEXT_CLIENT_NAME", 0), e = Object.assign({}, a);
        e.clientError && (e.clientError = rj(e.clientError));
        e.interface = d;
        return ai(c, "SWHealthLog", e)
    })
};
A("ytNetworklessLoggingInitializationOptions", v.ytNetworklessLoggingInitializationOptions || {
    isNwlInitialized: !1
});

function uj(a, b, c, d) {
    !N("VISITOR_DATA") && b !== "visitor_id" && Math.random() < .01 && xg(new L("Missing VISITOR_DATA when sending innertube request.", b, c, d));
    if (!a.isReady()) throw a = new L("innertube xhrclient not ready", b, c, d), wg(a), a;
    c = {
        headers: d.headers || {},
        method: "POST",
        postParams: c,
        postBody: d.postBody,
        postBodyFormat: d.postBodyFormat || "JSON",
        onTimeout: () => {
            d.onTimeout()
        },
        onFetchTimeout: d.onTimeout,
        onSuccess: (h, k) => {
            if (d.onSuccess) d.onSuccess(k)
        },
        onFetchSuccess: h => {
            if (d.onSuccess) d.onSuccess(h)
        },
        onProgress: h => {
            if (d.onProgress) d.onProgress(h)
        },
        onError: (h, k) => {
            if (d.onError) d.onError(k)
        },
        onFetchError: h => {
            if (d.onError) d.onError(h)
        },
        timeout: d.timeout,
        withCredentials: !0,
        compress: d.compress
    };
    c.headers["Content-Type"] || (c.headers["Content-Type"] = "application/json");
    var e = "",
        f = a.config_.Ya;
    f && (e = f);
    f = a.config_.Za || !1;
    var g = aj(f, e, d);
    Object.assign(c.headers, g);
    c.headers.Authorization && !e && f && (c.headers["x-origin"] = window.location.origin);
    a = Eg(`${e}${`/youtubei/${a.config_.innertubeApiVersion}/${b}`}`, {
        alt: "json"
    });
    try {
        Pg(a, c)
    } catch (h) {
        if (h.name === "InvalidAccessError") xg(Error("An extension is blocking network request."));
        else throw h;
    }
}
var vj = class {
    constructor(a) {
        this.config_ = null;
        a ? this.config_ = a : Vi() && (this.config_ = Wi())
    }
    isReady() {
        !this.config_ && Vi() && (this.config_ = Wi());
        return !!this.config_
    }
};
let wj = 0;
const xj = z("ytDomDomGetNextId") || (() => ++wj);
A("ytDomDomGetNextId", xj);
A("ytEventsEventsListeners", v.ytEventsEventsListeners || {});
A("ytEventsEventsCounter", v.ytEventsEventsCounter || {
    count: 0
});
v.ytPubsubPubsubInstance || new K;
var S = Symbol("injectionDeps");
var yj = class {
    constructor(a) {
        this.key = a
    }
};

function zj(a) {
    return new yj(a)
};

function T(a, b) {
    a.i.set(b.u, b);
    var c = a.j.get(b.u);
    if (c) try {
        c.sc(a.resolve(b.u))
    } catch (d) {
        c.nc(d)
    }
}

function Aj(a, b, c, d = !1) {
    if (c.indexOf(b) > -1) throw Error(`Deps cycle for: ${b}`);
    if (a.h.has(b)) return a.h.get(b);
    if (!a.i.has(b)) {
        if (d) return;
        throw Error(`No provider for: ${b}`);
    }
    d = a.i.get(b);
    c.push(b);
    if (d.S !== void 0) var e = d.S;
    else if (d.O) e = d[S] ? Bj(a, d[S], c) : [], e = d.O(...e);
    else if (d.D) {
        e = d.D;
        let f = e[S] ? Bj(a, e[S], c) : [];
        e = new e(...f)
    } else throw Error(`Could not resolve providers for: ${b}`);
    c.pop();
    d.B || a.h.set(b, e);
    return e
}

function Bj(a, b, c) {
    return b ? b.map(d => d instanceof yj ? Aj(a, d.key, c, !0) : Aj(a, d, c)) : []
}
var Cj = class {
    constructor() {
        this.i = new Map;
        this.j = new Map;
        this.h = new Map
    }
    resolve(a) {
        return a instanceof yj ? Aj(this, a.key, [], !0) : Aj(this, a, [])
    }
};
var U = class {
    constructor(a) {
        this.name = a
    }
    toString() {
        return `InjectionToken(${this.name})`
    }
};
let Dj;

function Ej() {
    Dj || (Dj = new Cj);
    return Dj
};
let Fj = window;

function Gj() {
    var a, b;
    return "h5vcc" in Fj && ((a = Fj.h5vcc.traceEvent) == null ? 0 : a.traceBegin) && ((b = Fj.h5vcc.traceEvent) == null ? 0 : b.traceEnd) ? 1 : "performance" in Fj && Fj.performance.mark && Fj.performance.measure ? 2 : 0
}

function Hj(a) {
    var b = Gj();
    switch (b) {
        case 1:
            Fj.h5vcc.traceEvent.traceBegin("YTLR", a);
            break;
        case 2:
            Fj.performance.mark(`${a}-start`);
            break;
        case 0:
            break;
        default:
            va(b, "unknown trace type")
    }
}

function Ij(a) {
    var b = Gj();
    switch (b) {
        case 1:
            Fj.h5vcc.traceEvent.traceEnd("YTLR", a);
            break;
        case 2:
            b = `${a}-start`;
            let c = `${a}-end`;
            Fj.performance.mark(c);
            Fj.performance.measure(a, b, c);
            break;
        case 0:
            break;
        default:
            va(b, "unknown trace type")
    }
};
var Jj = O("web_enable_lifecycle_monitoring") && Gj() !== 0,
    Kj = O("web_enable_lifecycle_monitoring");

function Lj(a) {
    var b, c;
    (c = (b = window).onerror) == null || c.call(b, a.message, "", 0, 0, a)
};

function Mj(a) {
    var b;
    return (b = a.priority) != null ? b : 0
}

function Nj(a) {
    var b = Array.from(a.h.keys()).sort((c, d) => Mj(a.h[d]) - Mj(a.h[c]));
    for (let c of b) b = a.h[c], b.jobId === void 0 || b.ba || (a.scheduler.Y(b.jobId), nh(b.ja, 10))
}
var Oj = class {
    constructor(a) {
        this.scheduler = qh();
        this.i = new ef;
        this.h = a;
        for (let b = 0; b < this.h.length; b++) {
            let c = this.h[b];
            a = () => {
                c.ja();
                this.h[b].ba = !0;
                this.h.every(e => e.ba === !0) && this.i.resolve()
            };
            let d = nh(a, Mj(c));
            this.h[b] = Object.assign({}, c, {
                ja: a,
                jobId: d
            })
        }
    }
    cancel() {
        for (let a of this.h) a.jobId === void 0 || a.ba || this.scheduler.Y(a.jobId), a.ba = !0;
        this.i.resolve()
    }
};

function Pj(a, b, c) {
    Kj && console.groupCollapsed && console.groupEnd && (console.groupCollapsed(`[${a.constructor.name}] '${a.state}' to '${b}'`), console.log("with message: ", c), console.groupEnd())
}

function Qj(a, b) {
    var c = b.filter(e => Rj(a, e) === 10),
        d = b.filter(e => Rj(a, e) !== 10);
    return a.l.xc ? (...e) => u(function*() {
        yield Sj(c, ...e);
        Tj(a, d, ...e)
    }) : (...e) => {
        Uj(c, ...e);
        Tj(a, d, ...e)
    }
}

function Rj(a, b) {
    var c, d;
    return (d = (c = a.j) != null ? c : b.priority) != null ? d : 0
}

function Sj(a, ...b) {
    return u(function*() {
        qh();
        for (let c of a) {
            let d;
            oh(() => {
                Vj(c.name);
                var e = Wj(() => c.callback(...b));
                bc(e) ? d = O("web_lifecycle_error_handling_killswitch") ? e.then(() => {
                    Xj(c.name)
                }) : e.then(() => {
                    Xj(c.name)
                }, f => {
                    Lj(f);
                    Xj(c.name)
                }) : Xj(c.name)
            });
            d && (yield d)
        }
    })
}

function Tj(a, b, ...c) {
    b = b.map(d => ({
        ja: () => {
            Vj(d.name);
            Wj(() => d.callback(...c));
            Xj(d.name)
        },
        priority: Rj(a, d)
    }));
    b.length && (a.i = new Oj(b))
}

function Uj(a, ...b) {
    qh();
    for (let c of a) oh(() => {
        Vj(c.name);
        Wj(() => c.callback(...b));
        Xj(c.name)
    })
}

function Vj(a) {
    Jj && a && Hj(a)
}

function Xj(a) {
    Jj && a && Ij(a)
}
var Yj = class {
    constructor() {
        this.state = "none";
        this.plugins = [];
        this.j = void 0;
        this.l = {};
        Jj && Hj(this.state)
    }
    get currentState() {
        return this.state
    }
    install(a) {
        this.plugins.push(a);
        return this
    }
    uninstall(...a) {
        a.forEach(b => {
            b = this.plugins.indexOf(b);
            b > -1 && this.plugins.splice(b, 1)
        })
    }
    transition(a, b) {
        Jj && Ij(this.state);
        var c = this.transitions.find(d => Array.isArray(d.from) ? d.from.find(e => e === this.state && d.to === a) : d.from === this.state && d.to === a);
        if (c) {
            this.i && (Nj(this.i), this.i = void 0);
            Pj(this, a, b);
            this.state = a;
            Jj && Hj(this.state);
            c = c.action.bind(this);
            let d = this.plugins.filter(e => e[a]).map(e => e[a]);
            c(Qj(this, d), b)
        } else throw Error(`no transition specified from ${this.state} to ${a}`);
    }
};

function Wj(a) {
    if (O("web_lifecycle_error_handling_killswitch")) return a();
    try {
        return a()
    } catch (b) {
        Lj(b)
    }
};

function Zj() {
    ak || (ak = new bk);
    return ak
}
var bk = class extends Yj {
        constructor() {
            super();
            this.h = null;
            this.j = 10;
            this.transitions = [{
                    from: "none",
                    to: "application_navigating",
                    action: this.m
                }, {
                    from: "application_navigating",
                    to: "none",
                    action: this.o
                }, {
                    from: "application_navigating",
                    to: "application_navigating",
                    action: () => {}
                },
                {
                    from: "none",
                    to: "none",
                    action: () => {}
                }
            ]
        }
        m(a, b) {
            this.h = mh(() => {
                this.currentState === "application_navigating" && this.transition("none")
            }, 5E3);
            a(b == null ? void 0 : b.event)
        }
        o(a, b) {
            this.h && (sh.Y(this.h), this.h = null);
            a(b == null ? void 0 : b.event)
        }
    },
    ak;
let ck = [];
A("yt.logging.transport.getScrapedGelPayloads", function() {
    return ck
});
let dk = void 0,
    ek = void 0;

function fk(a, b) {
    var c = gk(b);
    if (a.h[c]) return a.h[c];
    var d = Object.keys(a.store) || [];
    if (d.length <= 1 && gk(b) === d[0]) return d;
    var e = [];
    for (let g = 0; g < d.length; g++) {
        let h = d[g].split("/");
        if (hk(b.auth, h[0])) {
            var f = b.isJspb;
            hk(f === void 0 ? "undefined" : f ? "true" : "false", h[1]) && hk(b.cttAuthInfo, h[2]) && (f = b.tier, f = f === void 0 ? "undefined" : JSON.stringify(f), hk(f, h[3]) && e.push(d[g]))
        }
    }
    return a.h[c] = e
}

function hk(a, b) {
    return a === void 0 || a === "undefined" ? !0 : a === b
}
var ik = class {
    constructor() {
        this.store = {};
        this.h = {}
    }
    storePayload(a, b) {
        a = gk(a);
        this.store[a] ? this.store[a].push(b) : (this.h = {}, this.store[a] = [b]);
        O("more_accurate_gel_parser") && (b = new CustomEvent("TRANSPORTING_NEW_EVENT"), window.dispatchEvent(b));
        return a
    }
    smartExtractMatchingEntries(a) {
        if (!a.keys.length) return [];
        var b = fk(this, a.keys.splice(0, 1)[0]),
            c = [];
        for (let d = 0; d < b.length; d++) this.store[b[d]] && a.sizeLimit && (this.store[b[d]].length <= a.sizeLimit ? (c.push(...this.store[b[d]]), delete this.store[b[d]]) :
            c.push(...this.store[b[d]].splice(0, a.sizeLimit)));
        (a == null ? 0 : a.sizeLimit) && c.length < (a == null ? void 0 : a.sizeLimit) && (a.sizeLimit -= c.length, c.push(...this.smartExtractMatchingEntries(a)));
        return c
    }
    extractMatchingEntries(a) {
        a = fk(this, a);
        var b = [];
        for (let c = 0; c < a.length; c++) this.store[a[c]] && (b.push(...this.store[a[c]]), delete this.store[a[c]]);
        return b
    }
    getSequenceCount(a) {
        a = fk(this, a);
        var b = 0;
        for (let c = 0; c < a.length; c++) {
            let d;
            b += ((d = this.store[a[c]]) == null ? void 0 : d.length) || 0
        }
        return b
    }
};
ik.prototype.getSequenceCount = ik.prototype.getSequenceCount;
ik.prototype.extractMatchingEntries = ik.prototype.extractMatchingEntries;
ik.prototype.smartExtractMatchingEntries = ik.prototype.smartExtractMatchingEntries;
ik.prototype.storePayload = ik.prototype.storePayload;

function gk(a) {
    return [a.auth === void 0 ? "undefined" : a.auth, a.isJspb === void 0 ? "undefined" : a.isJspb, a.cttAuthInfo === void 0 ? "undefined" : a.cttAuthInfo, a.tier === void 0 ? "undefined" : a.tier].join("/")
};

function jk(a, b) {
    if (a) return a[b.name]
};
var kk = new U("FinchConfigManagerService");
const lk = Lg("initial_gel_batch_timeout", 2E3),
    mk = Lg("gel_queue_timeout_max_ms", 6E4),
    nk = Lg("gel_min_batch_size", 5);
let ok = void 0;
class pk {
    constructor() {
        this.l = this.i = this.j = 0;
        this.h = !1
    }
}
const qk = new pk,
    rk = new pk,
    sk = new pk,
    tk = new pk;
let uk, vk = !0,
    wk = 1;
const xk = new Map,
    yk = v.ytLoggingTransportTokensToCttTargetIds_ || {},
    zk = v.ytLoggingTransportTokensToJspbCttTargetIds_ || {};
let Ak = {};

function Bk() {
    var a = z("yt.logging.ims");
    a || (a = new ik, A("yt.logging.ims", a));
    return a
}

function Ck(a, b) {
    if (a.endpoint === "log_event") {
        Dk();
        var c = Ek(a),
            d = Fk(a.payload) || "";
        a: {
            if (O("enable_web_tiered_gel")) {
                var e = pj[d || ""];
                var f, g;
                if (Ej().resolve(zj(Ui)) == null) var h = void 0;
                else {
                    let k;
                    h = (k = z("yt.gcf.config.hotConfigGroup")) != null ? k : N("RAW_HOT_CONFIG_GROUP");
                    h = h == null ? void 0 : (f = h.loggingHotConfig) == null ? void 0 : (g = f.eventLoggingConfig) == null ? void 0 : g.payloadPolicies
                }
                if (f = h)
                    for (g = 0; g < f.length; g++)
                        if (f[g].payloadNumber === e) {
                            e = f[g];
                            break a
                        }
            }
            e = void 0
        }
        f = 200;
        if (e) {
            if (e.enabled === !1 && !O("web_payload_policy_disabled_killswitch")) return;
            f = Gk(e.tier);
            if (f === 400) {
                Hk(a, b);
                return
            }
        }
        Ak[c] = !0;
        c = {
            cttAuthInfo: c,
            isJspb: !1,
            tier: f
        };
        Bk().storePayload(c, a.payload);
        Ik(b, c, Jk(d))
    }
}

function Ik(a, b, c = !1) {
    a && (ok = new a);
    a = Lg("tvhtml5_logging_max_batch_ads_fork") || Lg("tvhtml5_logging_max_batch") || Lg("web_logging_max_batch") || 100;
    var d = R(),
        e = Kk(!1, b.tier),
        f = e.l;
    c && (e.h = !0);
    c = 0;
    b && (c = Bk().getSequenceCount(b));
    c >= 1E3 ? Lk({
        writeThenSend: !0
    }, !1, b.tier) : c >= a ? uk || (uk = Mk(() => {
        Lk({
            writeThenSend: !0
        }, !1, b.tier);
        uk = void 0
    }, 0)) : d - f >= 10 && (Nk(!1, b.tier), e.l = d)
}

function Hk(a, b) {
    if (a.endpoint === "log_event") {
        O("more_accurate_gel_parser") && Bk().storePayload({
            isJspb: !1
        }, a.payload);
        Dk();
        var c = Ek(a),
            d = new Map;
        d.set(c, [a.payload]);
        var e = Fk(a.payload) || "";
        b && (ok = new b);
        return new Ne((f, g) => {
            ok && ok.isReady() ? Ok(d, ok, f, g, {
                bypassNetworkless: !0
            }, !0, Jk(e)) : f()
        })
    }
}

function Ek(a) {
    var b = "";
    if (a.dangerousLogToVisitorSession) b = "visitorOnlyApprovedKey";
    else if (a.cttAuthInfo) {
        b = a.cttAuthInfo;
        let c = {};
        b.videoId ? c.videoId = b.videoId : b.playlistId && (c.playlistId = b.playlistId);
        yk[a.cttAuthInfo.token] = c;
        b = a.cttAuthInfo.token
    }
    return b
}

function Lk(a = {}, b = !1, c) {
    new Ne((d, e) => {
        var f = Kk(b, c),
            g = f.h;
        f.h = !1;
        if (O("enable_web_tiered_gel") && O("web_vss_routing_check_all_tier_policies")) {
            let h = Kk(b, 300),
                k = Kk(b, 200);
            g = g || h.h || k.h;
            h.h = !1;
            k.h = !1
        }
        Pk(f.j);
        Pk(f.i);
        f.i = 0;
        ok && ok.isReady() ? c === void 0 && O("enable_web_tiered_gel") ? Qk(d, e, a, b, 300, g) : Qk(d, e, a, b, c, g) : (Nk(b, c), d())
    })
}

function Qk(a, b, c = {}, d = !1, e = 200, f = !1) {
    var g = ok,
        h = new Map,
        k = new Map,
        l = {
            isJspb: d,
            cttAuthInfo: void 0,
            tier: e
        },
        m = {
            isJspb: d,
            cttAuthInfo: void 0
        };
    if (d) {
        for (let p of Object.keys(Ak)) b = O("enable_web_tiered_gel") ? Bk().smartExtractMatchingEntries({
            keys: [l, m],
            sizeLimit: 1E3
        }) : Bk().extractMatchingEntries({
            isJspb: !0,
            cttAuthInfo: p
        }), b.length > 0 && h.set(p, b), (O("web_fp_via_jspb_and_json") && c.writeThenSend || !O("web_fp_via_jspb_and_json")) && delete Ak[p];
        Rk(h, g, a, c, f)
    } else {
        for (let p of Object.keys(Ak)) h = O("enable_web_tiered_gel") ?
            Bk().smartExtractMatchingEntries({
                keys: [{
                    isJspb: !1,
                    cttAuthInfo: p,
                    tier: e
                }, {
                    isJspb: !1,
                    cttAuthInfo: p
                }],
                sizeLimit: 1E3
            }) : Bk().extractMatchingEntries({
                isJspb: !1,
                cttAuthInfo: p
            }), h.length > 0 && k.set(p, h), (O("web_fp_via_jspb_and_json") && c.writeThenSend || !O("web_fp_via_jspb_and_json")) && delete Ak[p];
        Ok(k, g, a, b, c, !1, f)
    }
}

function Nk(a = !1, b = 200) {
    var c = () => {
            Lk({
                writeThenSend: !0
            }, a, b)
        },
        d = Kk(a, b),
        e = d === tk || d === sk ? 5E3 : mk;
    O("web_gel_timeout_cap") && !d.i && (e = Mk(() => {
        c()
    }, e), d.i = e);
    Pk(d.j);
    e = N("LOGGING_BATCH_TIMEOUT", Lg("web_gel_debounce_ms", 1E4));
    O("shorten_initial_gel_batch_timeout") && vk && (e = lk);
    e = Mk(() => {
        Lg("gel_min_batch_size") > 0 ? Bk().getSequenceCount({
            cttAuthInfo: void 0,
            isJspb: a,
            tier: b
        }) >= nk && c() : c()
    }, e);
    d.j = e
}

function Ok(a, b, c, d, e = {}, f, g) {
    var h = Math.round(R()),
        k = a.size,
        l = Sk(g);
    for (let [m, p] of a) {
        a = m;
        g = p;
        let q = le({
            context: Xi(b.config_ || Wi())
        });
        if (!ha(g) && !O("throw_err_when_logevent_malformed_killswitch")) {
            d();
            break
        }
        q.events = g;
        (g = yk[a]) && Tk(q, a, g);
        delete yk[a];
        let n = a === "visitorOnlyApprovedKey";
        Uk(q, h, n);
        Vk(e);
        let t = C => {
                O("start_client_gcf") && sh.h(() => u(function*() {
                    yield Wk(C)
                }));
                k--;
                k || c()
            },
            w = 0,
            x = () => {
                w++;
                if (e.bypassNetworkless && w === 1) try {
                    uj(b, l, q, Xk({
                        writeThenSend: !0
                    }, n, t, x, f)), vk = !1
                } catch (C) {
                    wg(C), d()
                }
                k--;
                k || c()
            };
        try {
            uj(b, l, q, Xk(e, n, t, x, f)), vk = !1
        } catch (C) {
            wg(C), d()
        }
    }
}

function Rk(a, b, c, d = {}, e) {
    var f = Math.round(R()),
        g = {
            value: a.size
        },
        h = new Map([...a]);
    for (let [w] of h) {
        var k = w,
            l = a.get(k);
        h = new Yf;
        var m = b.config_ || Wi(),
            p = new Sf,
            q = new Kf;
        I(q, 1, m.xa);
        I(q, 2, m.wa);
        Cd(q, 16, m.Xa);
        I(q, 17, m.innertubeContextClientVersion);
        if (m.ia) {
            var n = m.ia,
                t = new If;
            n.coldConfigData && I(t, 1, n.coldConfigData);
            n.appInstallData && I(t, 6, n.appInstallData);
            n.coldHashData && I(t, 3, n.coldHashData);
            n.hotHashData && I(t, 5, n.hotHashData);
            H(q, If, 62, t)
        }
        if ((n = v.devicePixelRatio) && n != 1) {
            if (n != null && typeof n !==
                "number") throw Error(`Value of float/double field must be a number, found ${typeof n}: ${n}`);
            kd(q, 65, n)
        }
        n = Mg();
        n !== "" && I(q, 54, n);
        n = Ng();
        if (n.length > 0) {
            t = new Of;
            for (let x = 0; x < n.length; x++) {
                let C = new Lf;
                I(C, 1, n[x].key);
                Bd(C, 2, Mf, n[x].value);
                wd(t, 15, Lf, C)
            }
            H(p, Of, 5, t)
        }
        Yi(p);
        Zi(m, q);
        O("start_client_gcf") && $i(q);
        N("DELEGATED_SESSION_ID") && !O("pageid_as_header_web") && (m = new Rf, I(m, 3, N("DELEGATED_SESSION_ID")));
        !O("fill_delegate_context_in_gel_killswitch") && (n = N("INNERTUBE_CONTEXT_SERIALIZED_DELEGATION_CONTEXT")) &&
            (t = td(p, Rf, 3) || new Rf, m = p, n = I(t, 18, n), H(m, Rf, 3, n));
        m = q;
        n = N("DEVICE", "");
        for (let [x, C] of Object.entries(Dg(n))) n = x, n === "cbrand" ? I(m, 12, C) : n === "cmodel" ? I(m, 13, C) : n === "cbr" ? I(m, 87, C) : n === "cbrver" ? I(m, 88, C) : n === "cos" ? I(m, 18, C) : n === "cosver" ? I(m, 19, C) : n === "cplatform" && Cd(m, 42, jh(C));
        p.j(q);
        H(h, Sf, 1, p);
        if (q = zk[k]) a: {
            if (yd(q, 1)) p = 1;
            else if (q.getPlaylistId()) p = 2;
            else break a;H(h, Xf, 4, q);q = td(h, Sf, 1) || new Sf;m = td(q, Rf, 3) || new Rf;n = new Qf;n.setToken(k);Cd(n, 1, p);wd(m, 12, Qf, n);H(q, Rf, 3, m)
        }
        delete zk[k];
        k = k ===
            "visitorOnlyApprovedKey";
        Yk() || kd(h, 2, f == null ? f : Cc(f));
        !k && (p = N("EVENT_ID")) && (q = Zk(), m = new Wf, I(m, 1, p), kd(m, 2, q == null ? q : Cc(q)), H(h, Wf, 5, m));
        Vk(d);
        if (O("jspb_serialize_with_worker")) {
            if (!ek) a: {
                p = N("WORKER_SERIALIZATION_URL");
                if (!p) {
                    ek = null;
                    break a
                }(p = p.privateDoNotAccessOrElseTrustedResourceUrlWrappedValue) ? (ra === void 0 && (ra = sa()), p = ra ? ra.createScriptURL(p) : p, p = new ta(p)) : p = null;ek = p
            }
            q = ek || void 0;
            if (!dk && q !== void 0) {
                p = Worker;
                if (q instanceof ta) q = q.h;
                else throw Error("");
                dk = new p(q, void 0)
            }
            if (dk &&
                d.writeThenSend) {
                xk.set(wk, {
                    client: b,
                    resolve: c,
                    networklessOptions: d,
                    isIsolated: !1,
                    useVSSEndpoint: e,
                    dangerousLogToVisitorSession: k,
                    requestsOutstanding: g
                });
                a = dk;
                b = a.postMessage;
                c = Uc(h);
                b.call(a, {
                    op: "gelBatchToSerialize",
                    batchRequest: c,
                    clientEvents: l,
                    key: wk
                });
                wk++;
                break
            }
        }
        if (l) {
            p = [];
            for (q = 0; q < l.length; q++) try {
                p.push(new Vf(l[q]))
            } catch (x) {
                wg(new L("Transport failed to deserialize " + String(l[q])))
            }
            l = p
        } else l = [];
        for (let x of l) wd(h, 3, Vf, x);
        l = {
            startTime: R(),
            ticks: {},
            infos: {}
        };
        h = JSON.stringify(Uc(h));
        l.ticks.geljspc =
            R();
        O("log_jspb_serialize_latency") && Math.random() < .001 && ij("meta_logging_csi_event", {
            timerName: "gel_jspb_serialize",
            timelineData: l
        });
        $k(h, b, c, d, e, k, g)
    }
}

function $k(a, b, c, d = {}, e, f, g = {
    value: 0
}) {
    e = Sk(e);
    d = Xk(d, f, h => {
        O("start_client_gcf") && sh.h(() => u(function*() {
            yield Wk(h)
        }));
        g.value--;
        g.value || c()
    }, () => {
        g.value--;
        g.value || c()
    }, !1);
    d.headers["Content-Type"] = "application/json+protobuf";
    d.postBodyFormat = "JSPB";
    d.postBody = a;
    uj(b, e, "", d);
    vk = !1
}

function Vk(a) {
    O("always_send_and_write") && (a.writeThenSend = !1)
}

function Xk(a, b, c, d, e) {
    a = {
        retry: !0,
        onSuccess: c,
        onError: d,
        networklessOptions: a,
        dangerousLogToVisitorSession: b,
        Wb: !!e,
        headers: {},
        postBodyFormat: "",
        postBody: "",
        compress: O("compress_gel") || O("compress_gel_lr")
    };
    Yk() && (a.headers["X-Goog-Request-Time"] = JSON.stringify(Math.round(R())));
    return a
}

function Uk(a, b, c) {
    Yk() || (a.requestTimeMs = String(b));
    O("unsplit_gel_payloads_in_logs") && (a.unsplitGelPayloadsInLogs = !0);
    !c && (b = N("EVENT_ID")) && (c = Zk(), a.serializedClientEventId = {
        serializedEventId: b,
        clientCounter: String(c)
    })
}

function Zk() {
    var a = N("BATCH_CLIENT_COUNTER") || 0;
    a || (a = Math.floor(Math.random() * 65535 / 2));
    a++;
    a > 65535 && (a = 1);
    M("BATCH_CLIENT_COUNTER", a);
    return a
}

function Tk(a, b, c) {
    if (c.videoId) var d = "VIDEO";
    else if (c.playlistId) d = "PLAYLIST";
    else return;
    a.credentialTransferTokenTargetId = c;
    a.context = a.context || {};
    a.context.user = a.context.user || {};
    a.context.user.credentialTransferTokens = [{
        token: b,
        scope: d
    }]
}

function Dk() {
    var a = z("yt.logging.transport.enableScrapingForTest"),
        b = Kg("il_payload_scraping");
    b = (b !== void 0 ? String(b) : "") === "enable_il_payload_scraping";
    !a && b && (ck = [], A("yt.logging.transport.enableScrapingForTest", !0), A("yt.logging.transport.scrapedPayloadsForTesting", ck), A("yt.logging.transport.payloadToScrape", "visualElementShown visualElementHidden visualElementAttached screenCreated visualElementGestured visualElementStateChanged".split(" ")), A("yt.logging.transport.getScrapedPayloadFromClientEventsFunction"),
        A("yt.logging.transport.scrapeClientEvent", !0))
}

function Yk() {
    return O("use_request_time_ms_header") || O("lr_use_request_time_ms_header")
}

function Mk(a, b) {
    return O("transport_use_scheduler") === !1 ? Hg(a, b) : O("logging_avoid_blocking_during_navigation") || O("lr_logging_avoid_blocking_during_navigation") ? mh(() => {
        Zj().currentState === "none" ? a() : Zj().install({
            none: {
                callback: a
            }
        })
    }, b) : mh(a, b)
}

function Pk(a) {
    O("transport_use_scheduler") ? sh.Y(a) : window.clearTimeout(a)
}

function Wk(a) {
    return u(function*() {
        var b, c = a == null ? void 0 : (b = a.responseContext) == null ? void 0 : b.globalConfigGroup;
        b = jk(c, Gf);
        var d = c == null ? void 0 : c.hotHashData,
            e = jk(c, Ff),
            f = c == null ? void 0 : c.coldHashData,
            g = Ej().resolve(zj(Ui));
        g && (d && (b ? yield Si(g, d, b): yield Si(g, d)), f && (e ? yield Ti(g, f, e): yield Ti(g, f)));
        b = c == null ? void 0 : c.rawFinchStaticConfigGroup;
        (c = c == null ? void 0 : c.finchStaticHashData) ? (d = Ej().resolve(zj(kk))) ? yield d.mc({
                config: b || {},
                Xb: c || ""
            }): (b || c) && xg(new L("FinchConfigManagerService is not present, but Finch config data is present.")):
            b && xg(new L("Finch config data is present, but hash is missing."))
    })
}

function Kk(a, b = 200) {
    return a ? b === 300 ? tk : rk : b === 300 ? sk : qk
}

function Fk(a) {
    a = Object.keys(a);
    for (let b of a)
        if (pj[b]) return b
}

function Gk(a) {
    switch (a) {
        case "DELAYED_EVENT_TIER_UNSPECIFIED":
            return 0;
        case "DELAYED_EVENT_TIER_DEFAULT":
            return 100;
        case "DELAYED_EVENT_TIER_DISPATCH_TO_EMPTY":
            return 200;
        case "DELAYED_EVENT_TIER_FAST":
            return 300;
        case "DELAYED_EVENT_TIER_IMMEDIATE":
            return 400;
        default:
            return 200
    }
}

function Jk(a) {
    return a === "gelDebuggingEvent" || a === "watchTimeSegment"
}

function Sk(a = !1) {
    return a && O("vss_through_gel_video_stats") ? "video_stats" : "log_event"
};
const al = v.ytLoggingGelSequenceIdObj_ || {};

function bl(a, b, c, d = {}) {
    var e = {},
        f = Math.round(d.timestamp || R());
    e.eventTimeMs = f < Number.MAX_SAFE_INTEGER ? f : 0;
    e[a] = b;
    a = z("_lact", window);
    a = a == null ? -1 : Math.max(Date.now() - a, 0);
    e.context = {
        lastActivityMs: String(d.timestamp || !isFinite(a) ? -1 : a)
    };
    d.sequenceGroup && !O("web_gel_sequence_info_killswitch") && (a = e.context, b = d.sequenceGroup, al[b] = b in al ? al[b] + 1 : 0, a.sequence = {
        index: al[b],
        groupKey: b
    }, d.endOfSequence && delete al[d.sequenceGroup]);
    O("web_tag_automated_log_events") && (e.context.automatedLogEventSource =
        d.automatedLogEventSource);
    (d.sendIsolatedPayload ? Hk : Ck)({
        endpoint: "log_event",
        payload: e,
        cttAuthInfo: d.cttAuthInfo,
        dangerousLogToVisitorSession: d.dangerousLogToVisitorSession
    }, c)
}

function cl(a = !1) {
    Lk(void 0, a)
};
let dl = [];

function V(a, b, c = {}) {
    var d = vj;
    N("ytLoggingEventsDefaultDisabled", !1) && vj === vj && (d = null);
    bl(a, b, d, c)
};

function el(a, b = {}) {
    var c = a.Ba;
    if (c) {
        a = c.Ta;
        let e = c.Zb;
        var d;
        c = [
            ["componentStack", c.Qa],
            ["wizTagName", c.tagName],
            ["wizOwnerTrace", (d = c.jc) == null ? void 0 : d.join(" > ")],
            ["errorSeverity", a == null ? void 0 : a.toString()],
            ["wizFeatureFlags", e ? Object.entries(e).join("\n") : void 0]
        ];
        for (let [f, g] of c) d = g, d !== void 0 && (b[f] = d)
    }
    return b
};
var fl = new Set,
    gl = 0,
    hl = 0,
    il = 0,
    jl = [];
const kl = [],
    ll = ["PhantomJS", "Googlebot", "TO STOP THIS SECURITY SCAN go/scan"];

function ml(a) {
    nl(a)
}

function ol(a) {
    nl(a, "WARNING")
}

function nl(a, b = "ERROR") {
    var c = {};
    c.name = N("INNERTUBE_CONTEXT_CLIENT_NAME", 1);
    c.version = N("INNERTUBE_CONTEXT_CLIENT_VERSION");
    pl(a, c, b)
}

function pl(a, b, c = "ERROR") {
    if (a) {
        a.hasOwnProperty("level") && a.level && (c = a.level);
        if (O("wiz_enable_metadata_extraction_killswitch")) {
            var d = b,
                e;
            if ((e = d) == null || !e.componentStack) {
                var f;
                if (e = (f = a.Ba) == null ? void 0 : f.Qa) d || (d = {}), d.componentStack = e
            }
            b = d || b
        } else b = el(a, b), f = (d = a.Ba) == null ? void 0 : d.Ta, f !== void 0 && c !== "IGNORED" && (c = f >= 3 ? "ERROR" : "WARNING");
        if (O("console_log_js_exceptions") || ["test", "dev", "autopush", "staging"].includes(N("SERVER_VERSION"))) f = [], f.push(`Name: ${a.name}`), f.push(`Message: ${a.message}`),
            a.hasOwnProperty("params") && f.push(`Error Params: ${JSON.stringify(a.params)}`), a.hasOwnProperty("args") && f.push(`Error args: ${JSON.stringify(a.args)}`), f.push(`File name: ${a.fileName}`), f.push(`Stacktrace: ${a.stack}`), window.console.log(f.join("\n"), a);
        if (!(gl >= 5)) {
            f = [];
            for (g of kl) try {
                g() && f.push(g())
            } catch (t) {}
            var g = f;
            g = [...jl, ...g];
            var h = Ca(a);
            f = h.message || "Unknown Error";
            d = h.name || "UnknownError";
            var k = h.stack || a.zc || "Not available";
            k.startsWith(`${d}: ${f}`) && (e = k.split("\n"), e.shift(), k =
                e.join("\n"));
            e = h.lineNumber || "Not available";
            h = h.fileName || "Not available";
            let n = 0;
            if (a.hasOwnProperty("args") && a.args && a.args.length)
                for (var l = 0; l < a.args.length && !(n = ch(a.args[l], `params.${l}`, b, n), n >= 500); l++);
            else if (a.hasOwnProperty("params") && a.params) {
                let t = a.params;
                if (typeof a.params === "object")
                    for (l in t) {
                        if (!t[l]) continue;
                        let w = `params.${l}`,
                            x = eh(t[l]);
                        b[w] = x;
                        n += w.length + x.length;
                        if (n > 500) break
                    } else b.params = eh(t)
            }
            if (g.length)
                for (l = 0; l < g.length && !(n = ch(g[l], `params.context.${l}`, b, n), n >=
                        500); l++);
            navigator.vendor && !b.hasOwnProperty("vendor") && (b["device.vendor"] = navigator.vendor);
            l = {
                message: f,
                name: d,
                lineNumber: e,
                fileName: h,
                stack: k,
                params: b,
                sampleWeight: 1
            };
            b = Number(a.columnNumber);
            isNaN(b) || (l.lineNumber = `${l.lineNumber}:${b}`);
            if (a.level === "IGNORED") var m = 0;
            else a: {
                a = Wg();
                for (m of a.K)
                    if (l.message && l.message.match(m.gb)) {
                        m = m.weight;
                        break a
                    }
                for (var p of a.J)
                    if (p.callback(l)) {
                        m = p.weight;
                        break a
                    }
                m = 1
            }
            l.sampleWeight = m;
            m = l;
            for (var q of Sg) {
                if (!q.aa[m.name]) continue;
                p = q.aa[m.name];
                for (let t of p) {
                    p =
                        m.message.match(t.C);
                    if (!p) continue;
                    m.params["params.error.original"] = p[0];
                    a = t.groups;
                    l = {};
                    for (b = 0; b < a.length; b++) l[a[b]] = p[b + 1], m.params[`params.error.${a[b]}`] = p[b + 1];
                    m.message = q.la(l);
                    break
                }
            }
            m.params || (m.params = {});
            q = Wg();
            m.params["params.errorServiceSignature"] = `msg=${q.K.length}&cb=${q.J.length}`;
            m.params["params.serviceWorker"] = "true";
            v.document && v.document.querySelectorAll && (m.params["params.fscripts"] = String(document.querySelectorAll("script:not([nonce])").length));
            (new pe(oe, "sample")).constructor !==
                pe && (m.params["params.fconst"] = "true");
            window.yterr && typeof window.yterr === "function" && window.yterr(m);
            m.sampleWeight === 0 || fl.has(m.message) || ql(m, c)
        }
    }
}

function ql(a, b = "ERROR") {
    if (b === "ERROR") {
        $g.na("handleError", a);
        if (O("record_app_crashed_web") && il === 0 && a.sampleWeight === 1) {
            il++;
            var c = {
                appCrashType: "APP_CRASH_TYPE_BREAKPAD"
            };
            O("report_client_error_with_app_crash_ks") || (c.systemHealth = {
                crashData: {
                    clientError: {
                        logMessage: {
                            message: a.message
                        }
                    }
                }
            });
            V("appCrashed", c)
        }
        hl++
    } else b === "WARNING" && $g.na("handleWarning", a);
    c = {};
    b: {
        for (d of ll)
            if (Ah(d.toLowerCase())) {
                var d = !0;
                break b
            }
        d = !1
    }
    if (d) c = void 0;
    else {
        var e = {
            stackTrace: a.stack
        };
        a.fileName && (e.filename = a.fileName);
        d = a.lineNumber && a.lineNumber.split ? a.lineNumber.split(":") : [];
        d.length !== 0 && (d.length !== 1 || isNaN(Number(d[0])) ? d.length !== 2 || isNaN(Number(d[0])) || isNaN(Number(d[1])) || (e.lineNumber = Number(d[0]), e.columnNumber = Number(d[1])) : e.lineNumber = Number(d[0]));
        d = {
            level: "ERROR_LEVEL_UNKNOWN",
            message: a.message,
            errorClassName: a.name,
            sampleWeight: a.sampleWeight
        };
        b === "ERROR" ? d.level = "ERROR_LEVEL_ERROR" : b === "WARNING" && (d.level = "ERROR_LEVEL_WARNNING");
        e = {
            isObfuscated: !0,
            browserStackInfo: e
        };
        c.pageUrl = window.location.href;
        c.kvPairs = [];
        N("FEXP_EXPERIMENTS") && (c.experimentIds = N("FEXP_EXPERIMENTS"));
        var f = N("LATEST_ECATCHER_SERVICE_TRACKING_PARAMS");
        let l = sg.EXPERIMENT_FLAGS;
        if ((!l || !l.web_disable_gel_stp_ecatcher_killswitch) && f)
            for (var g of Object.keys(f)) c.kvPairs.push({
                key: g,
                value: String(f[g])
            });
        if (g = a.params)
            for (var h of Object.keys(g)) c.kvPairs.push({
                key: `client.${h}`,
                value: String(g[h])
            });
        var k;
        if (h = (k = a.params) == null ? void 0 : k.sessionReplayId) c.sessionReplayId = String(h);
        k = N("SERVER_NAME");
        h = N("SERVER_VERSION");
        k &&
            h && (c.kvPairs.push({
                key: "server.name",
                value: k
            }), c.kvPairs.push({
                key: "server.version",
                value: h
            }));
        (k = N("PLAYER_CLIENT_VERSION")) && c.kvPairs.push({
            key: "client.player.version",
            value: k
        });
        c = {
            errorMetadata: c,
            stackTrace: e,
            logMessage: d
        }
    }
    if (c && (V("clientError", c), b === "ERROR" || O("errors_flush_gel_always_killswitch"))) a: {
        if (O("web_fp_via_jspb")) {
            b = dl;
            dl = [];
            if (b)
                for (let l of b) bl(l.W, l.payload, vj, l.options);
            cl(!0);
            if (!O("web_fp_via_jspb_and_json")) break a
        }
        cl()
    }
    try {
        fl.add(a.message)
    } catch (l) {}
    gl++
}

function rl(a, ...b) {
    a.args || (a.args = []);
    Array.isArray(a.args) && a.args.push(...b)
};

function sl(a) {
    return u(function*() {
        var b = yield v.fetch(a.i);
        if (b.status !== 200) return Promise.reject("Server error when retrieving AmbientData");
        b = yield b.text();
        if (!b.startsWith(")]}'\n")) return Promise.reject("Incorrect JSPB formatting");
        a: {
            b = JSON.parse(b.substring(5));
            for (let c = 0; c < b.length; c++)
                if (b[c][0] === og.messageId) {
                    b = new og(b[c]);
                    break a
                }
            b = null
        }
        return b ? b : Promise.reject("AmbientData missing from response")
    })
}

function tl(a = !1) {
    var b = ul.instance;
    return u(function*() {
        if (a || !b.h) b.h = sl(b).then(b.j).catch(c => {
            delete b.h;
            nl(c)
        });
        return b.h
    })
}
var ul = class {
    constructor() {
        this.i = vl("/sw.js_data")
    }
    j(a) {
        var b = td(a, ng, 2, Xb);
        if (b) {
            var c = xd(b, 5);
            c && (v.__SAPISID = c);
            Ic(G(b, 10)) != null ? M("EOM_VISITOR_DATA", xd(b, 10)) : Ic(G(b, 7)) != null && M("VISITOR_DATA", xd(b, 7));
            if (Bc(G(b, 4)) != null) {
                c = String;
                let e;
                var d = (e = Bc(G(b, 4))) != null ? e : 0;
                M("SESSION_INDEX", c(d))
            }
            Ic(G(b, 8)) != null && M("DELEGATED_SESSION_ID", xd(b, 8));
            Ic(G(b, 12)) != null && M("USER_SESSION_ID", xd(b, 12));
            Ic(G(b, 11)) != null && M("INNERTUBE_CONTEXT_SERIALIZED_DELEGATION_CONTEXT", xd(b, 11))
        }
        return a
    }
};

function wl(a, b) {
    b.encryptedTokenJarContents && (a.h[b.encryptedTokenJarContents] = b, typeof b.expirationSeconds === "string" && setTimeout(() => {
        delete a.h[b.encryptedTokenJarContents]
    }, Number(b.expirationSeconds) * 1E3))
}
var xl = class {
    constructor() {
        this.h = {}
    }
    handleResponse(a, b) {
        if (!b) throw Error("request needs to be passed into ConsistencyService");
        var c, d;
        b = ((c = b.innerTubeRequest.context) == null ? void 0 : (d = c.request) == null ? void 0 : d.consistencyTokenJars) || [];
        var e;
        (a = (e = a.responseContext) == null ? void 0 : e.consistencyTokenJar) && this.replace(b, a)
    }
    replace(a, b) {
        for (let c of a) delete this.h[c.encryptedTokenJarContents];
        wl(this, b)
    }
};
window.location.hostname.split(".");
let yl = Date.now().toString();

function zl() {
    if (window.crypto && window.crypto.getRandomValues) try {
        var a = Array(16),
            b = new Uint8Array(16);
        window.crypto.getRandomValues(b);
        for (var c = 0; c < a.length; c++) a[c] = b[c];
        return a
    } catch (d) {}
    a = Array(16);
    for (b = 0; b < 16; b++) {
        c = Date.now();
        for (let d = 0; d < c % 23; d++) a[b] = Math.random();
        a[b] = Math.floor(Math.random() * 256)
    }
    if (yl)
        for (b = 1, c = 0; c < yl.length; c++) a[b % 16] ^= a[(b - 1) % 16] / 4 ^ yl.charCodeAt(c), b++;
    return a
};
var Al;
let Bl = v.ytLoggingDocDocumentNonce_;
if (!Bl) {
    let a = zl(),
        b = [];
    for (let c = 0; c < a.length; c++) b.push("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_".charAt(a[c] & 63));
    Bl = b.join("")
}
Al = Bl;
var Cl = {
    ub: 0,
    rb: 1,
    tb: 2,
    Gb: 3,
    wb: 4,
    Rb: 5,
    Hb: 6,
    Ob: 7,
    Mb: 8,
    Nb: 9,
    Lb: 10,
    Fb: 11,
    0: "DEFAULT",
    1: "CHAT",
    2: "CONVERSATIONS",
    3: "MINIPLAYER",
    4: "DIALOG",
    5: "VOZ",
    6: "MUSIC_WATCH_TABS",
    7: "SHARE",
    8: "PUSH_NOTIFICATIONS",
    9: "RICH_GRID_WATCH",
    10: "PICTURE_IN_PICTURE",
    11: "MEDIA_CLIENT"
};
let Dl = 1;

function El(a) {
    return new Fl({
        trackingParams: a
    })
}

function Gl(a, b, c, d, e, f) {
    var g = Dl++;
    return new Fl({
        veType: a,
        veCounter: g,
        elementIndex: c,
        dataElement: b,
        youtubeData: d,
        jspbYoutubeData: e,
        loggingDirectives: f
    })
}
var Fl = class {
    constructor(a) {
        this.h = a
    }
    getAsJson() {
        var a = {};
        this.h.trackingParams !== void 0 ? a.trackingParams = this.h.trackingParams : (a.veType = this.h.veType, this.h.veCounter !== void 0 && (a.veCounter = this.h.veCounter), this.h.elementIndex !== void 0 && (a.elementIndex = this.h.elementIndex));
        this.h.dataElement !== void 0 && (a.dataElement = this.h.dataElement.getAsJson());
        this.h.youtubeData !== void 0 && (a.youtubeData = this.h.youtubeData);
        this.h.isCounterfactual && (a.isCounterfactual = !0);
        return a
    }
    getAsJspb() {
        var a = new Nf;
        this.h.trackingParams !== void 0 ? a.setTrackingParams(this.h.trackingParams) : (this.h.veType !== void 0 && Ad(a, 2, this.h.veType), this.h.veCounter !== void 0 && Ad(a, 6, this.h.veCounter), this.h.elementIndex !== void 0 && Ad(a, 3, this.h.elementIndex), this.h.isCounterfactual && kd(a, 5, !0));
        if (this.h.dataElement !== void 0) {
            var b = this.h.dataElement.getAsJspb();
            H(a, Nf, 7, b)
        }
        this.h.youtubeData !== void 0 && H(a, Hf, 8, this.h.jspbYoutubeData);
        return a
    }
    toString() {
        return JSON.stringify(this.getAsJson())
    }
    isClientVe() {
        return !this.h.trackingParams &&
            !!this.h.veType
    }
    getLoggingDirectives() {
        return this.h.loggingDirectives
    }
};

function Hl(a = 0) {
    return N("client-screen-nonce-store", {})[a]
}

function Il(a, b = 0) {
    var c = N("client-screen-nonce-store");
    c || (c = {}, M("client-screen-nonce-store", c));
    c[b] = a
}

function Jl(a = 0) {
    return a === 0 ? "ROOT_VE_TYPE" : `ROOT_VE_TYPE.${a}`
}

function Kl(a = 0) {
    return N(Jl(a))
}

function Ll(a = 0) {
    return (a = Kl(a)) ? new Fl({
        veType: a,
        youtubeData: void 0,
        jspbYoutubeData: void 0
    }) : null
}

function Ml() {
    var a = N("csn-to-ctt-auth-info");
    a || (a = {}, M("csn-to-ctt-auth-info", a));
    return a
}

function Nl() {
    return Object.values(N("client-screen-nonce-store", {})).filter(a => a !== void 0)
}

function W(a = 0) {
    a = Hl(a);
    if (!a && !N("USE_CSN_FALLBACK", !0)) return null;
    a || (a = "UNDEFINED_CSN");
    return a ? a : null
}

function Ol(a) {
    for (let b of Object.values(Cl))
        if (W(b) === a) return !0;
    return !1
}

function Pl(a, b, c) {
    var d = Ml();
    (c = W(c)) && delete d[c];
    b && (d[a] = b)
}

function Ql(a) {
    return Ml()[a]
}

function Rl(a, b, c = 0, d) {
    if (a !== Hl(c) || b !== N(Jl(c)))
        if (Pl(a, d, c), Il(a, c), M(Jl(c), b), b = () => {
                setTimeout(() => {
                    a && V("foregroundHeartbeatScreenAssociated", {
                        clientDocumentNonce: Al,
                        clientScreenNonce: a
                    })
                }, 0)
            }, "requestAnimationFrame" in window) try {
            window.requestAnimationFrame(b)
        } catch (e) {
            b()
        } else b()
};

function Sl() {
    var a = N("INNERTUBE_CONTEXT");
    if (!a) return nl(Error("Error: No InnerTubeContext shell provided in ytconfig.")), {};
    a = le(a);
    O("web_no_tracking_params_in_shell_killswitch") || delete a.clickTracking;
    a.client || (a.client = {});
    var b = a.client;
    b.utcOffsetMinutes = -Math.floor((new Date).getTimezoneOffset());
    var c = Mg();
    c ? b.experimentsToken = c : delete b.experimentsToken;
    xl.instance || (xl.instance = new xl);
    b = xl.instance.h;
    c = [];
    var d = 0;
    for (var e in b) c[d++] = b[e];
    a.request = Object.assign({}, a.request, {
        consistencyTokenJars: c
    });
    a.user = Object.assign({}, a.user);
    if (e = N("INNERTUBE_CONTEXT_SERIALIZED_DELEGATION_CONTEXT")) a.user.serializedDelegationContext = e;
    return a
};
var Tl = "tokens consistency service_params mss client_location entities adblock_detection response_received_commands store manifest player_preload shorts_prefetch resolve_url_prefetch".split(" ");

function Ul(a) {
    var b = N("INNERTUBE_HOST_OVERRIDE");
    b && (a = String(b) + String(Ia(a)));
    return a
}

function Vl(a) {
    var b = {};
    O("json_condensed_response") && (b.prettyPrint = "false");
    return a = Fg(a, b || {}, !1)
}

function Wl(a, b = "POST") {
    a = {
        method: b,
        mode: Gg(a) ? "same-origin" : "cors",
        credentials: Gg(a) ? "same-origin" : "include"
    };
    b = {};
    var c = {};
    for (let d of Object.keys(b)) b[d] && (c[d] = b[d]);
    Object.keys(c).length > 0 && (a.headers = c);
    return a
};

function Xl(a) {
    var b = {
        "Content-Type": "application/json"
    };
    N("EOM_VISITOR_DATA") ? b["X-Goog-EOM-Visitor-Id"] = N("EOM_VISITOR_DATA") : N("VISITOR_DATA") && (b["X-Goog-Visitor-Id"] = N("VISITOR_DATA"));
    b["X-Youtube-Bootstrap-Logged-In"] = N("LOGGED_IN", !1);
    N("DEBUG_SETTINGS_METADATA") && (b["X-Debug-Settings-Metadata"] = N("DEBUG_SETTINGS_METADATA"));
    a !== "cors" && ((a = N("INNERTUBE_CONTEXT_CLIENT_NAME")) && (b["X-Youtube-Client-Name"] = a), (a = N("INNERTUBE_CONTEXT_CLIENT_VERSION")) && (b["X-Youtube-Client-Version"] = a), (a = N("CHROME_CONNECTED_HEADER")) &&
        (b["X-Youtube-Chrome-Connected"] = a), (a = N("DOMAIN_ADMIN_STATE")) && (b["X-Youtube-Domain-Admin-State"] = a));
    (a = N("SERIALIZED_LAVA_DEVICE_CONTEXT")) && (b["X-YouTube-Lava-Device-Context"] = a);
    return b
};
var Yl = class {
    constructor() {
        this.h = {}
    }
    get(a) {
        if (Object.prototype.hasOwnProperty.call(this.h, a)) return this.h[a]
    }
    set(a, b) {
        this.h[a] = b
    }
    remove(a) {
        delete this.h[a]
    }
};
new class {
    constructor() {
        this.mappings = new Yl
    }
    get(a) {
        a: {
            var b = this.mappings.get(a.toString());
            switch (b.type) {
                case "mapping":
                    a = b.value;
                    break a;
                case "factory":
                    b = b.value();
                    this.mappings.set(a.toString(), {
                        type: "mapping",
                        value: b
                    });
                    a = b;
                    break a;
                default:
                    a = va(b, void 0)
            }
        }
        return a
    }
};
var Zl = class {
        l(a) {
            Sl();
            a = new L("Error: Failed to create Request from Command.", a);
            nl(a)
        }
    },
    $l = class extends Zl {};
const am = {
    GET_DATASYNC_IDS: function(a) {
        return () => new a
    }(class extends $l {
        l() {
            return {
                input: "/getDatasyncIdsEndpoint",
                H: Wl("/getDatasyncIdsEndpoint", "GET"),
                innerTubeRequest: {}
            }
        }
    })
};
var bm = new U("REQUEST_MACHINE_REGISTRY_TOKEN"),
    cm = new U("REQUEST_MACHINE_FACTORY_TOKEN"),
    dm = new U("INFLIGHT_REQUEST_MAP_TOKEN");
const em = "absolute_experiments app conditional_experiments debugcss debugjs expflag forced_experiments pbj pbjreload sbb spf spfreload sr_bns_address sttick".split(" ");

function fm(a, b, c) {
    a = gm(a);
    b = b ? Ma(b) : "";
    c = c || 5;
    (ye() || (gb || hb) && Ah("applewebkit") && !Ah("version") && (!Ah("safari") || Ah("gsa/")) || fb && Ah("version/") || !N("EOM_VISITOR_DATA")) && xe.set("" + a, b, {
        ka: c,
        path: "/",
        domain: "youtube.com",
        secure: !1
    })
}

function gm(a) {
    for (var b of em) {
        let d;
        var c = b;
        let e = a.search(Oa),
            f = 0,
            g = [];
        for (;
            (d = Na(a, f, c, e)) >= 0;) g.push(a.substring(f, d)), f = Math.min(a.indexOf("&", d) + 1 || e, e);
        g.push(a.slice(f));
        a = g.join("").replace(Pa, "$1")
    }
    b = 0;
    for (c = 0; c < a.length; ++c) b = 31 * b + a.charCodeAt(c) >>> 0;
    return "ST-" + b.toString(36)
};
class dj extends bj {
    constructor(a) {
        super(arguments);
        this.csn = a
    }
}
const lj = new cj,
    hm = [];
let jm = im,
    km = 0;
const lm = new Map,
    mm = new Map,
    nm = new Map;

function om(a, b, c, d, e, f, g, h, k) {
    var l = jm();
    f = new Fl({
        veType: b,
        youtubeData: f,
        jspbYoutubeData: void 0
    });
    k = pm({
        automatedLogEventSource: k
    }, l);
    e && (k.cttAuthInfo = e);
    e = {
        csn: l,
        pageVe: f.getAsJson()
    };
    O("expectation_logging") && h && h.screenCreatedLoggingExpectations && (e.screenCreatedLoggingExpectations = h.screenCreatedLoggingExpectations);
    c && c.visualElement ? (e.implicitGesture = {
        parentCsn: c.clientScreenNonce,
        gesturedVe: c.visualElement.getAsJson()
    }, g && (e.implicitGesture.gestureType = g)) : c && ol(new L("newScreen() parent element does not have a VE - rootVe",
        b));
    d && (e.cloneCsn = d);
    a ? bl("screenCreated", e, a, k) : V("screenCreated", e, k);
    ij(lj, new dj(l));
    lm.clear();
    mm.clear();
    nm.clear();
    return l
}

function qm(a, b, c, d, e = !1, f = {}) {
    rm(a, b, c, [d], e, f)
}

function rm(a, b, c, d, e = !1, f = {}) {
    Object.assign(f, pm({
        cttAuthInfo: Ql(b) || void 0
    }, b));
    for (let h of d) {
        var g = h.getAsJson();
        (ke(g) || !g.trackingParams && !g.veType) && ol(Error("Child VE logged with no data"));
        if (O("no_client_ve_attach_unless_shown")) {
            let k = sm(h, b);
            if (g.veType && !mm.has(k) && !nm.has(k) && !e) {
                if (!O("il_attach_cache_limit") || lm.size < 1E3) {
                    lm.set(k, [a, b, c, h]);
                    return
                }
                O("il_attach_cache_limit") && lm.size > 1E3 && ol(new L("IL Attach cache exceeded limit"))
            }
            g = sm(c, b);
            lm.has(g) ? tm(c, b) : nm.set(g, !0)
        }
    }
    d = d.filter(h => {
        h.csn !== b ? (h.csn = b, h = !0) : h = !1;
        return h
    });
    c = {
        csn: b,
        parentVe: c.getAsJson(),
        childVes: xa(d, h => h.getAsJson())
    };
    b === "UNDEFINED_CSN" ? um("visualElementAttached", f, c) : a ? bl("visualElementAttached", c, a, f) : V("visualElementAttached", c, f)
}

function vm(a, b, c, d, e, f, g) {
    wm(a, b, c, e, g)
}

function wm(a, b, c, d, e) {
    xm(c, b);
    e = pm({
        cttAuthInfo: Ql(b) || void 0,
        automatedLogEventSource: e
    }, b);
    c = {
        csn: b,
        ve: c.getAsJson(),
        eventType: 1
    };
    d && (c.clientData = d);
    b === "UNDEFINED_CSN" ? um("visualElementShown", e, c) : a ? bl("visualElementShown", c, a, e) : V("visualElementShown", c, e)
}

function ym(a, b, c, d = !1, e, f) {
    var g = d ? 16 : 8;
    d = pm({
        cttAuthInfo: Ql(b) || void 0,
        endOfSequence: d,
        automatedLogEventSource: f
    }, b);
    c = {
        csn: b,
        ve: c.getAsJson(),
        eventType: g
    };
    e && (c.clientData = e);
    b === "UNDEFINED_CSN" ? um("visualElementHidden", d, c) : a ? bl("visualElementHidden", c, a, d) : V("visualElementHidden", c, d)
}

function zm(a, b, c, d) {
    var e = void 0;
    xm(c, b);
    e = e || "INTERACTION_LOGGING_GESTURE_TYPE_GENERIC_CLICK";
    var f = pm({
        cttAuthInfo: Ql(b) || void 0,
        automatedLogEventSource: void 0
    }, b);
    c = {
        csn: b,
        ve: c.getAsJson(),
        gestureType: e
    };
    d && (c.clientData = d);
    b === "UNDEFINED_CSN" ? um("visualElementGestured", f, c) : a ? bl("visualElementGestured", c, a, f) : V("visualElementGestured", c, f)
}

function im() {
    var a = zl();
    var b = [];
    for (let c = 0; c < a.length; c++) b.push("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_".charAt(a[c] & 63));
    return b.join("")
}

function um(a, b, c) {
    hm.push({
        W: a,
        payload: c,
        ec: void 0,
        options: b
    });
    km || (km = mj())
}

function nj(a) {
    if (hm) {
        for (let b of hm) b.payload && (b.payload.csn = a.csn, V(b.W, b.payload, b.options));
        hm.length = 0
    }
    km = 0
}

function sm(a, b) {
    return `${a.getAsJson().veType}${a.getAsJson().veCounter}${b}`
}

function xm(a, b) {
    if (O("no_client_ve_attach_unless_shown")) {
        var c = sm(a, b);
        mm.set(c, !0);
        tm(a, b)
    }
}

function tm(a, b) {
    a = sm(a, b);
    lm.has(a) && (b = lm.get(a) || [], qm(b[0], b[1], b[2], b[3], !0), lm.delete(a))
}

function pm(a, b) {
    O("log_sequence_info_on_gel_web") && (a.sequenceGroup = b);
    return a
};

function Am() {
    var a = !1;
    try {
        a = !!window.sessionStorage.getItem("session_logininfo")
    } catch (b) {
        a = !0
    }
    return (N("INNERTUBE_CLIENT_NAME") === "WEB" || N("INNERTUBE_CLIENT_NAME") === "WEB_CREATOR") && a
}

function Bm() {
    try {
        window.sessionStorage.removeItem("stickiness_reload");
        window.sessionStorage.removeItem("session_logininfo");
        M("LOGIN_INFO", "");
        window.sessionStorage.setItem("from_switch_account", "1");
        var a;
        let c = Cm;
        c || (c = document.querySelector("#persist_identity"));
        if (a = c) {
            var b = a.src ? (new URL(a.src)).origin : "*";
            let d;
            (d = a.contentWindow) == null || d.postMessage({
                action: "clear"
            }, b)
        }
    } catch (c) {}
}
let Cm = null;
Object.assign({
    auto_search: "LATENCY_ACTION_AUTO_SEARCH",
    ad_to_ad: "LATENCY_ACTION_AD_TO_AD",
    ad_to_video: "LATENCY_ACTION_AD_TO_VIDEO",
    app_startup: "LATENCY_ACTION_APP_STARTUP",
    browse: "LATENCY_ACTION_BROWSE",
    cast_splash: "LATENCY_ACTION_CAST_SPLASH",
    call_to_cast: "LATENCY_ACTION_CALL_TO_CAST",
    channel_activity: "LATENCY_ACTION_FAMILY_CENTER_CHANNEL_ACTIVITY",
    channels: "LATENCY_ACTION_CHANNELS",
    chips: "LATENCY_ACTION_CHIPS",
    commerce_transaction: "LATENCY_ACTION_COMMERCE_TRANSACTION",
    direct_playback: "LATENCY_ACTION_DIRECT_PLAYBACK",
    editor: "LATENCY_ACTION_EDITOR",
    embed: "LATENCY_ACTION_EMBED",
    embed_no_video: "LATENCY_ACTION_EMBED_NO_VIDEO",
    entity_key_serialization_perf: "LATENCY_ACTION_ENTITY_KEY_SERIALIZATION_PERF",
    entity_key_deserialization_perf: "LATENCY_ACTION_ENTITY_KEY_DESERIALIZATION_PERF",
    explore: "LATENCY_ACTION_EXPLORE",
    favorites: "LATENCY_ACTION_FAVORITES",
    home: "LATENCY_ACTION_HOME",
    inboarding: "LATENCY_ACTION_INBOARDING",
    landing: "LATENCY_ACTION_LANDING",
    learning: "LATENCY_ACTION_LEARNING",
    learning_journey_browse: "LATENCY_ACTION_LEARNING_JOURNEY_BROWSE",
    learning_journey_watch: "LATENCY_ACTION_LEARNING_JOURNEY_WATCH",
    library: "LATENCY_ACTION_LIBRARY",
    live: "LATENCY_ACTION_LIVE",
    live_pagination: "LATENCY_ACTION_LIVE_PAGINATION",
    management: "LATENCY_ACTION_MANAGEMENT",
    mini_app: "LATENCY_ACTION_MINI_APP_PLAY",
    notification_settings: "LATENCY_ACTION_FAMILY_CENTER_NOTIFICATION_SETTINGS",
    onboarding: "LATENCY_ACTION_ONBOARDING",
    parent_profile_settings: "LATENCY_ACTION_KIDS_PARENT_PROFILE_SETTINGS",
    parent_tools_collection: "LATENCY_ACTION_PARENT_TOOLS_COLLECTION",
    parent_tools_dashboard: "LATENCY_ACTION_PARENT_TOOLS_DASHBOARD",
    player_att: "LATENCY_ACTION_PLAYER_ATTESTATION",
    prebuffer: "LATENCY_ACTION_PREBUFFER",
    prefetch: "LATENCY_ACTION_PREFETCH",
    profile_settings: "LATENCY_ACTION_KIDS_PROFILE_SETTINGS",
    profile_switcher: "LATENCY_ACTION_LOGIN",
    projects: "LATENCY_ACTION_PROJECTS",
    reel_watch: "LATENCY_ACTION_REEL_WATCH",
    results: "LATENCY_ACTION_RESULTS",
    red: "LATENCY_ACTION_PREMIUM_PAGE_GET_BROWSE",
    premium: "LATENCY_ACTION_PREMIUM_PAGE_GET_BROWSE",
    premium_lite_upsell: "LATENCY_ACTION_PREMIUM_LITE_UPSELL",
    privacy_policy: "LATENCY_ACTION_FAMILY_CENTER_PRIVACY_POLICY",
    review: "LATENCY_ACTION_REVIEW",
    search_overview_answer: "LATENCY_ACTION_SEARCH_OVERVIEW_ANSWER",
    search_ui: "LATENCY_ACTION_SEARCH_UI",
    search_suggest: "LATENCY_ACTION_SUGGEST",
    search_zero_state: "LATENCY_ACTION_SEARCH_ZERO_STATE",
    secret_code: "LATENCY_ACTION_KIDS_SECRET_CODE",
    switchplan: "LATENCY_ACTION_UNPLUGGED_SWITCH_PLAN",
    seek: "LATENCY_ACTION_PLAYER_SEEK",
    settings: "LATENCY_ACTION_SETTINGS",
    store: "LATENCY_ACTION_STORE",
    supervision_dashboard: "LATENCY_ACTION_FAMILY_CENTER_SUPERVISION_DASHBOARD",
    bedtime_reminder_settings: "LATENCY_ACTION_FAMILY_CENTER_BEDTIME_REMINDER_SETTINGS",
    break_reminder_settings: "LATENCY_ACTION_FAMILY_CENTER_BREAK_REMINDER_SETTINGS",
    supervision_settings_dashboard: "LATENCY_ACTION_FAMILY_CENTER_SUPERVISION_SETTINGS_DASHBOARD",
    time_management: "LATENCY_ACTION_FAMILY_CENTER_TIME_MANAGEMENT",
    update_profile: "LATENCY_ACTION_FAMILY_CENTER_UPDATE_PROFILE",
    viewing_permissions: "LATENCY_ACTION_FAMILY_CENTER_VIEWING_PERMISSIONS",
    shorts_settings: "LATENCY_ACTION_FAMILY_CENTER_SHORTS_SETTINGS",
    privacy_settings: "LATENCY_ACTION_FAMILY_CENTER_PRIVACY_SETTINGS",
    tenx: "LATENCY_ACTION_TENX",
    video_preview: "LATENCY_ACTION_VIDEO_PREVIEW",
    video_to_ad: "LATENCY_ACTION_VIDEO_TO_AD",
    watch: "LATENCY_ACTION_WATCH",
    watch_it_again: "LATENCY_ACTION_KIDS_WATCH_IT_AGAIN",
    "watch,watch7": "LATENCY_ACTION_WATCH",
    "watch,watch7_html5": "LATENCY_ACTION_WATCH",
    "watch,watch7ad": "LATENCY_ACTION_WATCH",
    "watch,watch7ad_html5": "LATENCY_ACTION_WATCH",
    wn_comments: "LATENCY_ACTION_LOAD_COMMENTS",
    ww_rqs: "LATENCY_ACTION_WHO_IS_WATCHING",
    voice_assistant: "LATENCY_ACTION_VOICE_ASSISTANT",
    cast_load_by_entity_to_watch: "LATENCY_ACTION_CAST_LOAD_BY_ENTITY_TO_WATCH",
    networkless_performance: "LATENCY_ACTION_NETWORKLESS_PERFORMANCE",
    gel_compression: "LATENCY_ACTION_GEL_COMPRESSION",
    gel_jspb_serialize: "LATENCY_ACTION_GEL_JSPB_SERIALIZE",
    attestation_challenge_fetch: "LATENCY_ACTION_ATTESTATION_CHALLENGE_FETCH"
}, {
    "analytics.explore": "LATENCY_ACTION_CREATOR_ANALYTICS_EXPLORE",
    "artist.analytics": "LATENCY_ACTION_CREATOR_ARTIST_ANALYTICS",
    "artist.events": "LATENCY_ACTION_CREATOR_ARTIST_CONCERTS",
    "artist.presskit": "LATENCY_ACTION_CREATOR_ARTIST_PROFILE",
    "asset.claimed_videos": "LATENCY_ACTION_CREATOR_CMS_ASSET_CLAIMED_VIDEOS",
    "asset.composition": "LATENCY_ACTION_CREATOR_CMS_ASSET_COMPOSITION",
    "asset.composition_ownership": "LATENCY_ACTION_CREATOR_CMS_ASSET_COMPOSITION_OWNERSHIP",
    "asset.composition_policy": "LATENCY_ACTION_CREATOR_CMS_ASSET_COMPOSITION_POLICY",
    "asset.embeds": "LATENCY_ACTION_CREATOR_CMS_ASSET_EMBEDS",
    "asset.history": "LATENCY_ACTION_CREATOR_CMS_ASSET_HISTORY",
    "asset.issues": "LATENCY_ACTION_CREATOR_CMS_ASSET_ISSUES",
    "asset.licenses": "LATENCY_ACTION_CREATOR_CMS_ASSET_LICENSES",
    "asset.metadata": "LATENCY_ACTION_CREATOR_CMS_ASSET_METADATA",
    "asset.ownership": "LATENCY_ACTION_CREATOR_CMS_ASSET_OWNERSHIP",
    "asset.potential_embeds": "LATENCY_ACTION_CREATOR_CMS_ASSET_POTENTIAL_EMBEDS",
    "asset.policy": "LATENCY_ACTION_CREATOR_CMS_ASSET_POLICY",
    "asset.references": "LATENCY_ACTION_CREATOR_CMS_ASSET_REFERENCES",
    "asset.shares": "LATENCY_ACTION_CREATOR_CMS_ASSET_SHARES",
    "asset.sound_recordings": "LATENCY_ACTION_CREATOR_CMS_ASSET_SOUND_RECORDINGS",
    "asset_group.assets": "LATENCY_ACTION_CREATOR_CMS_ASSET_GROUP_ASSETS",
    "asset_group.campaigns": "LATENCY_ACTION_CREATOR_CMS_ASSET_GROUP_CAMPAIGNS",
    "asset_group.claimed_videos": "LATENCY_ACTION_CREATOR_CMS_ASSET_GROUP_CLAIMED_VIDEOS",
    "asset_group.metadata": "LATENCY_ACTION_CREATOR_CMS_ASSET_GROUP_METADATA",
    "song.analytics": "LATENCY_ACTION_CREATOR_SONG_ANALYTICS",
    creator_channel_dashboard: "LATENCY_ACTION_CREATOR_CHANNEL_DASHBOARD",
    "channel.analytics": "LATENCY_ACTION_CREATOR_CHANNEL_ANALYTICS",
    channel_appeal: "LATENCY_ACTION_CREATOR_CHANNEL_APPEAL",
    "channel.comments": "LATENCY_ACTION_CREATOR_CHANNEL_COMMENTS",
    "channel.content": "LATENCY_ACTION_CREATOR_CONTENT",
    "channel.content.posts": "LATENCY_ACTION_CREATOR_POST_LIST",
    "channel.content.promotions": "LATENCY_ACTION_CREATOR_PROMOTION_LIST",
    "channel.copyright": "LATENCY_ACTION_CREATOR_CHANNEL_COPYRIGHT",
    "channel.editing": "LATENCY_ACTION_CREATOR_CHANNEL_EDITING",
    "channel.monetization": "LATENCY_ACTION_CREATOR_CHANNEL_MONETIZATION",
    "channel.music": "LATENCY_ACTION_CREATOR_CHANNEL_MUSIC",
    "channel.music_storefront": "LATENCY_ACTION_CREATOR_CHANNEL_MUSIC_STOREFRONT",
    "channel.playlists": "LATENCY_ACTION_CREATOR_CHANNEL_PLAYLISTS",
    "channel.translations": "LATENCY_ACTION_CREATOR_CHANNEL_TRANSLATIONS",
    "channel.videos": "LATENCY_ACTION_CREATOR_CHANNEL_VIDEOS",
    "channel.live_streaming": "LATENCY_ACTION_CREATOR_LIVE_STREAMING",
    "dialog.copyright_strikes": "LATENCY_ACTION_CREATOR_DIALOG_COPYRIGHT_STRIKES",
    "dialog.video_copyright": "LATENCY_ACTION_CREATOR_DIALOG_VIDEO_COPYRIGHT",
    "dialog.uploads": "LATENCY_ACTION_CREATOR_DIALOG_UPLOADS",
    owner: "LATENCY_ACTION_CREATOR_CMS_DASHBOARD",
    "owner.allowlist": "LATENCY_ACTION_CREATOR_CMS_ALLOWLIST",
    "owner.analytics": "LATENCY_ACTION_CREATOR_CMS_ANALYTICS",
    "owner.art_tracks": "LATENCY_ACTION_CREATOR_CMS_ART_TRACKS",
    "owner.assets": "LATENCY_ACTION_CREATOR_CMS_ASSETS",
    "owner.asset_groups": "LATENCY_ACTION_CREATOR_CMS_ASSET_GROUPS",
    "owner.bulk": "LATENCY_ACTION_CREATOR_CMS_BULK_HISTORY",
    "owner.campaigns": "LATENCY_ACTION_CREATOR_CMS_CAMPAIGNS",
    "owner.channel_invites": "LATENCY_ACTION_CREATOR_CMS_CHANNEL_INVITES",
    "owner.channels": "LATENCY_ACTION_CREATOR_CMS_CHANNELS",
    "owner.claimed_videos": "LATENCY_ACTION_CREATOR_CMS_CLAIMED_VIDEOS",
    "owner.claims": "LATENCY_ACTION_CREATOR_CMS_MANUAL_CLAIMING",
    "owner.claims.manual": "LATENCY_ACTION_CREATOR_CMS_MANUAL_CLAIMING",
    "owner.delivery": "LATENCY_ACTION_CREATOR_CMS_CONTENT_DELIVERY",
    "owner.delivery_templates": "LATENCY_ACTION_CREATOR_CMS_DELIVERY_TEMPLATES",
    "owner.issues": "LATENCY_ACTION_CREATOR_CMS_ISSUES",
    "owner.licenses": "LATENCY_ACTION_CREATOR_CMS_LICENSES",
    "owner.pitch_music": "LATENCY_ACTION_CREATOR_CMS_PITCH_MUSIC",
    "owner.policies": "LATENCY_ACTION_CREATOR_CMS_POLICIES",
    "owner.releases": "LATENCY_ACTION_CREATOR_CMS_RELEASES",
    "owner.reports": "LATENCY_ACTION_CREATOR_CMS_REPORTS",
    "owner.videos": "LATENCY_ACTION_CREATOR_CMS_VIDEOS",
    "playlist.videos": "LATENCY_ACTION_CREATOR_PLAYLIST_VIDEO_LIST",
    "post.comments": "LATENCY_ACTION_CREATOR_POST_COMMENTS",
    "post.edit": "LATENCY_ACTION_CREATOR_POST_EDIT",
    "promotion.edit": "LATENCY_ACTION_CREATOR_PROMOTION_EDIT",
    "video.analytics": "LATENCY_ACTION_CREATOR_VIDEO_ANALYTICS",
    "video.claims": "LATENCY_ACTION_CREATOR_VIDEO_CLAIMS",
    "video.comments": "LATENCY_ACTION_CREATOR_VIDEO_COMMENTS",
    "video.copyright": "LATENCY_ACTION_CREATOR_VIDEO_COPYRIGHT",
    "video.edit": "LATENCY_ACTION_CREATOR_VIDEO_EDIT",
    "video.editor": "LATENCY_ACTION_CREATOR_VIDEO_EDITOR",
    "video.editor_async": "LATENCY_ACTION_CREATOR_VIDEO_EDITOR_ASYNC",
    "video.live_settings": "LATENCY_ACTION_CREATOR_VIDEO_LIVE_SETTINGS",
    "video.live_streaming": "LATENCY_ACTION_CREATOR_VIDEO_LIVE_STREAMING",
    "video.monetization": "LATENCY_ACTION_CREATOR_VIDEO_MONETIZATION",
    "video.policy": "LATENCY_ACTION_CREATOR_VIDEO_POLICY",
    "video.rights_management": "LATENCY_ACTION_CREATOR_VIDEO_RIGHTS_MANAGEMENT",
    "video.translations": "LATENCY_ACTION_CREATOR_VIDEO_TRANSLATIONS"
});
A("ytLoggingLatencyUsageStats_", v.ytLoggingLatencyUsageStats_ || {});
const Dm = window;
class Em {
    constructor() {
        this.timing = {};
        this.clearResourceTimings = () => {};
        this.webkitClearResourceTimings = () => {};
        this.mozClearResourceTimings = () => {};
        this.msClearResourceTimings = () => {};
        this.oClearResourceTimings = () => {}
    }
}
var Fm = Dm.performance || Dm.mozPerformance || Dm.msPerformance || Dm.webkitPerformance || new Em;
ka(Fm.clearResourceTimings || Fm.webkitClearResourceTimings || Fm.mozClearResourceTimings || Fm.msClearResourceTimings || Fm.oClearResourceTimings || je, Fm);
const Gm = ["type.googleapis.com/youtube.api.pfiinnertube.YoutubeApiInnertube.BrowseResponse", "type.googleapis.com/youtube.api.pfiinnertube.YoutubeApiInnertube.PlayerResponse", "type.googleapis.com/youtube.api.pfiinnertube.YoutubeApiInnertube.PanelResponse"];

function Hm(a, b, c, d) {
    if (Im.instance !== void 0) {
        if (d = Im.instance, a = [a !== d.o, b !== d.m, c !== d.l, !1, !1, !1, void 0 !== d.i], a.some(e => e)) throw new L("InnerTubeTransportService is already initialized", a);
    } else Im.instance = new Im(a, b, c, d)
}

function Jm(a, b) {
    return u(function*() {
        var c, d = a == null ? void 0 : (c = a.U) == null ? void 0 : c.sessionIndex;
        c = yield Se(hh(0, {
            sessionIndex: d
        }));
        return Promise.resolve(Object.assign({}, Xl(b), c))
    })
}

function Km(a, b, c, d = () => {}) {
    return u(function*() {
        var e;
        if ((e = a.i) == null ? 0 : e.kb(b.input, b.innerTubeRequest)) {
            var f = yield a.i.eb(b.input, b.innerTubeRequest);
            Lm(a, f, b);
            return f
        }
        yield Mm(b);
        var g;
        if ((e = (g = b.config) == null ? void 0 : g.requestKey) && a.h.has(e)) var h = a.h.get(e);
        else {
            g = JSON.stringify(b.innerTubeRequest);
            let m, p = (m = (h = b.H) == null ? void 0 : h.headers) != null ? m : {};
            b.H = Object.assign({}, b.H, {
                headers: Object.assign({}, p, c)
            });
            h = Object.assign({}, b.H);
            b.H.method === "POST" && (h = Object.assign({}, h, {
                body: g
            }));
            h = a.m.fetch(b.input, h, b.config);
            e && a.h.set(e, h)
        }
        h = yield h;
        var k, l;
        if (h && "error" in h && ((k = h) == null ? 0 : (l = k.error) == null ? 0 : l.details)) {
            k = h.error.details;
            for (let m of k)(k = m["@type"]) && Gm.indexOf(k) > -1 && (delete m["@type"], h = m)
        }
        e && a.h.has(e) && a.h.delete(e);
        !h && ((f = a.i) == null ? 0 : f.Oa(b.input, b.innerTubeRequest)) && (h = yield a.i.cb(b.input, b.innerTubeRequest));
        Lm(a, h, b);
        d();
        return h || void 0
    })
}

function Nm(a, b, c) {
    var d = {
            U: {
                identity: ih
            }
        },
        e = () => {};
    b.context || (b.context = Sl());
    return new Ne(f => u(function*() {
        var g = Ul(c);
        g = Gg(g) ? "same-origin" : "cors";
        if (a.l.za) {
            var h;
            let k = d == null ? void 0 : (h = d.U) == null ? void 0 : h.sessionIndex;
            h = hh(0, {
                sessionIndex: k
            });
            g = Object.assign({}, Xl(g), h)
        } else g = yield Jm(d, g);
        h = Vl(Ul(c));
        h = {
            input: h,
            H: Wl(h),
            innerTubeRequest: b,
            config: d
        };
        f(Km(a, h, g, e))
    }))
}

function Mm(a) {
    return u(function*() {
        var b;
        if (a == null ? 0 : (b = a.innerTubeRequest) == null ? 0 : b.context) {
            b = a.innerTubeRequest.context;
            for (let c of []) yield c.ya(b)
        }
    })
}

function Lm(a, b, c) {
    var d;
    if (b && !(b == null ? 0 : (d = b.sequenceMetaData) == null ? 0 : d.skipProcessing) && a.j)
        for (let e of Tl) a.j[e] && a.j[e].handleResponse(b, c)
}
var Im = class {
    constructor(a, b, c, d) {
        this.o = a;
        this.m = b;
        this.l = c;
        this.j = d;
        this.i = void 0;
        this.h = new Map;
        a.X || (a.X = {});
        a.X = Object.assign({}, am, a.X)
    }
};
var Om = new U("INNERTUBE_TRANSPORT_TOKEN"),
    Pm = new U("RESPONSE_PROCESSOR_MAP_TOKEN");
var Qm = new U("ENDPOINT_MAP");
var Rm = class {};

function Sm() {
    var a, b;
    return {
        ga: new Tm((c, d) => {
            a = c;
            b = d
        }),
        resolve: a,
        reject: b
    }
}

function X(a) {
    return Um(a) ? a : bc(a) ? new Tm((b, c) => {
        a.then(b, c)
    }) : new Tm(b => {
        b(a)
    })
}

function Vm(a) {
    return new Tm((b, c) => {
        c(a)
    })
}

function Wm(a) {
    try {
        return X(a())
    } catch (b) {
        return Vm(b)
    }
}

function Xm(a) {
    if (a.h === "fulfilled") {
        var b = a.i;
        a.i = [];
        a.j = [];
        for (var c of b) c(a.result)
    } else if (a.h === "rejected") {
        c = a.j;
        a.i = [];
        a.j = [];
        for (b of c) b(a.error)
    }
}

function Ym(a, b, c) {
    var {
        ga: d,
        resolve: e,
        reject: f
    } = Sm();
    a.i.push(g => {
        if (b) try {
            let h = b(g);
            e(h)
        } catch (h) {
            f(h)
        } else e(g)
    });
    a.j.push(g => {
        if (c) try {
            let h = c(g);
            e(h)
        } catch (h) {
            f(h)
        } else f(g)
    });
    Xm(a);
    return d
}

function Zm(a, b) {
    return Ym(a, void 0, b)
}
var Tm = class {
        constructor(a) {
            this.h = "pending";
            this.i = [];
            this.j = [];
            try {
                a(this.m.bind(this), this.reject.bind(this))
            } catch (b) {
                this.reject(b)
            }
        }
        state() {
            return this.h === "fulfilled" ? {
                state: "fulfilled",
                value: this.result
            } : this.h === "rejected" ? {
                state: "rejected",
                reason: this.error
            } : {
                state: "pending"
            }
        }
        m(a) {
            bc(a) || Um(a) ? Ym(X(a), this.m.bind(this), this.reject.bind(this)) : (this.h = "fulfilled", this.result = a, Xm(this))
        }
        reject(a) {
            this.h = "rejected";
            this.error = a;
            Xm(this)
        }
    },
    Um = Yb(a => cc(a) ? a instanceof Tm : !1);

function Y(a, b) {
    return $m(b.call(a))
}

function Z(a) {
    return function*() {
        return yield {
            ga: X(a)
        }
    }()
}

function $m(a) {
    return Wm(() => an(a, a.next()))
}

function an(a, b) {
    return b.done ? X(b.value) : Zm(Ym(b.value.ga, c => an(a, a.next(c))), c => an(a, a.throw(c)))
};
var bn = new U("AUTH_SERVICE_TOKEN");

function cn(a, b, c) {
    return Y(a, function() {
        return function*() {
            var d, e = b == null ? void 0 : (d = b.U) == null ? void 0 : d.sessionIndex;
            d = Se(hh(0, {
                sessionIndex: e
            }));
            d = yield* Z(X(d));
            return Object.assign({}, Xl(c), d)
        }()
    })
}
var dn = class extends Rm {
    constructor(a) {
        super();
        this.h = a
    }
    execute(a) {
        return Y(this, function() {
            var b = this;
            return function*() {
                var c = a.ytRequest,
                    d = c.input;
                if (d)
                    if (d.startsWith("https://accounts.google.com/AddSession")) Bm();
                    else if (d.startsWith("https://accounts.google.com/ServiceLogin")) Bm();
                else {
                    var e;
                    if (e = d.startsWith("https://myaccount.google.com")) e = (d instanceof gf ? d.clone() : new gf(d)).h.endsWith("/youtubeoptions");
                    e && Bm()
                }
                if (N("LOGGED_IN", !0) && Am()) {
                    var f;
                    e = N("VALID_SESSION_TEMPDATA_DOMAINS", []);
                    (f = Ha(window.location.href)) && e.push(f);
                    f = Ha(d);
                    Array.prototype.indexOf.call(e, f, void 0) >= 0 || !f && d.lastIndexOf("/", 0) == 0 ? (e = Ia(d), (e = Ja(e)) ? (e = gm(e), e = (e = xe.get("" + e, void 0) || null) ? Dg(e) : {}) : e = null, f = e) : f = null;
                    f == null && (f = {});
                    e = f;
                    var g = void 0;
                    Am() ? (g || (g = N("LOGIN_INFO")), g ? (e.session_logininfo = g, e = !0) : e = !1) : e = !1;
                    if (e && (e = d, d = f, f = N("VALID_SESSION_TEMPDATA_DOMAINS", []), (g = Ha(window.location.href)) && f.push(g), g = Ha(e), Array.prototype.indexOf.call(f, g, void 0) >= 0 || !g && e.lastIndexOf("/", 0) == 0) && (f = document.createElement("a"),
                            e = ua.test(e) ? e : void 0, e !== void 0 && (f.href = e), e = f.href) && (e = Ia(e), e = Ja(e)))
                        if (!d.csn && (d.itct || d.ved) && (d = Object.assign({
                                csn: W()
                            }, d)), h) {
                            var h = parseInt(h, 10);
                            isFinite(h) && h > 0 && fm(e, d, h)
                        } else fm(e, d)
                }
                var k;
                h = ((k = c.H) == null ? void 0 : k.mode) === "cors" ? "cors" : void 0;
                var l;
                b.h.za ? (k = c.config, k = k == null ? void 0 : (l = k.U) == null ? void 0 : l.sessionIndex, l = hh(0, {
                    sessionIndex: k
                }), l = Object.assign({}, Xl(h), l)) : l = yield* Z(cn(b, c.config, h));
                var m, p;
                k = (p = (m = c.H) == null ? void 0 : m.headers) != null ? p : {};
                c.H = Object.assign({}, c.H, {
                    headers: Object.assign({},
                        k, l)
                });
                return {
                    nextState: "DEDUPE",
                    params: a
                }
            }()
        })
    }
};
dn[S] = [bn];
var en = new U("RESPONSE_MACHINE_REGISTRY_TOKEN"),
    fn = new U("RESPONSE_MACHINE_FACTORY_TOKEN");
var hn = class extends Rm {
    constructor(a, b) {
        super();
        this.h = a;
        this.i = b
    }
    execute(a) {
        var b = this.i,
            c = this.h;
        return Y(this, function() {
            return function*() {
                var d = a.ytRequest,
                    e, f, g = (e = d.config) == null ? void 0 : (f = e.lb) == null ? void 0 : f.Ac,
                    h, k;
                return g && b && b.has(g) && !((h = d.config) == null ? 0 : (k = h.lb) == null ? 0 : k.disableCache) && (e = yield* Z(X(b.get(g)))) && !e.isExpired() ? (d = e.h(), O("web_process_response_store_responses") && !e.isProcessed() ? (e = c(), d = yield* Z(gn(e, {
                    wireResponse: d,
                    ytRequest: a.ytRequest,
                    chunkCallback: a.chunkCallback,
                    responsePayload: {
                        type: "PAGE_CONTRACT"
                    },
                    extractedResponse: d
                })), yield* Z(X(b.h(g))), {
                    nextState: "DONE",
                    value: d
                }) : {
                    nextState: "DONE",
                    value: d
                }) : {
                    nextState: "LOCAL_ROUTER",
                    params: a
                }
            }()
        })
    }
};
hn[S] = [fn, zj(new U("EPHEMERAL_STORE_TOKEN"))];
var jn = class extends Rm {
    constructor(a, b) {
        super();
        this.i = a;
        this.h = b
    }
    execute(a) {
        var b = this.i,
            c = this.h,
            d = a.ytRequest,
            e, f = d == null ? void 0 : (e = d.innerTubeRequest) == null ? void 0 : e.context;
        if (!f) return X({
            nextState: "AUTH",
            params: a
        });
        var g = [];
        if (c && c.length > 0)
            for (let h of c) c = h.ya(d), c.h && g.push(c.h);
        for (let h of b || []) h.ya(f);
        return g.length > 0 ? Y(this, function() {
            return function*() {
                yield* Z(X(Promise.all(g)));
                return {
                    nextState: "AUTH",
                    params: a
                }
            }()
        }) : X({
            nextState: "AUTH",
            params: a
        })
    }
};
jn[S] = [zj(new U("CONTEXT_PROCESSOR_MAP")), zj(new U("ASYNC_CONTEXT_PROCESSOR_MAP"))];
var kn = class extends Rm {
    constructor(a) {
        super();
        this.h = a
    }
    execute(a) {
        var b = this.h;
        return Y(this, function() {
            return function*() {
                var c, d = (c = a.ytRequest.config) == null ? void 0 : c.requestKey;
                return d && b.has(d) && (c = b.get(d), c = yield* Z(X(c))) ? {
                    nextState: "DONE",
                    value: c
                } : {
                    nextState: "FETCH",
                    params: a
                }
            }()
        })
    }
};
kn[S] = [dm];
var ln = new U("LOCAL_INNERTUBE_ROUTER_TOKEN");
var mn = class extends Rm {
    constructor(a, b) {
        super();
        this.i = a;
        this.h = b
    }
    execute(a) {
        var b = this.h,
            c = this.i;
        return Y(this, function() {
            return function*() {
                var d = a.ytRequest,
                    e = a.chunkCallback,
                    f = {
                        type: "PAGE_CONTRACT"
                    };
                if (b == null ? 0 : b.Oa(d.input, d.innerTubeRequest)) {
                    let h = yield* Z(X(b.cb(d.input, d.innerTubeRequest)));
                    if (h) {
                        let k = !1;
                        var g = function(l, m) {
                            return function*() {
                                var p = c();
                                yield* Z(gn(p, {
                                    wireResponse: m,
                                    ytRequest: d,
                                    chunkCallback: e,
                                    responsePayload: f
                                }));
                                k = !0
                            }()
                        };
                        h.playerResponse && (yield* g(h.playerResponse, {
                            playerResponse: h.playerResponse
                        }));
                        h.watchNextResponse && (yield* g(h.watchNextResponse, {
                            watchNextResponse: h.watchNextResponse
                        }));
                        k || (g = c(), yield* Z(gn(g, {
                            wireResponse: h,
                            ytRequest: d,
                            chunkCallback: e,
                            responsePayload: f
                        })));
                        if (e) return {
                            nextState: "DONE",
                            value: f
                        };
                        g = f.content || f.player || f.oa;
                        return f.type === "PAGE_CONTRACT" && g ? {
                            nextState: "DONE",
                            value: g
                        } : {
                            nextState: "DONE",
                            value: h
                        }
                    }
                }
                return {
                    nextState: "FAILED",
                    error: Error("FallbackNode failed to produce a valid response")
                }
            }()
        })
    }
};
mn[S] = [fn, zj(ln)];
var nn = class extends L {
    constructor(a, b, c) {
        super(b, Object.assign({}, {
            status: c
        }, []));
        this.type = a;
        this.status = c;
        Object.setPrototypeOf(this, new.target.prototype)
    }
};

function on(a) {
    return a === 1 || a === 2
};
var pn = new U("NETWORK_MANAGER_TOKEN");
var rn = class extends Rm {
    constructor(a, b, c, d) {
        super();
        this.i = a;
        this.h = b;
        this.l = c;
        this.j = d
    }
    execute(a) {
        var b = this.i,
            c = this.h,
            d = this.l,
            e = this.j;
        return Y(this, function() {
            return function*() {
                var f = a.ytRequest,
                    g = a.chunkCallback,
                    h, k = (h = f.config) == null ? void 0 : h.requestKey;
                h = JSON.stringify(f.innerTubeRequest);
                var l = Object.assign({}, f.H, {
                        body: f.H.method === "POST" ? h : void 0
                    }),
                    m = {
                        type: "PAGE_CONTRACT"
                    },
                    p = 0,
                    q = x => {
                        qn(d(), {
                            wireResponse: x,
                            ytRequest: f,
                            chunkCallback: g,
                            responsePayload: m
                        }, p++)
                    };
                h = () => g ? b.fetch(f.input, l, f.config, q) : b.fetch(f.input, l, f.config);
                try {
                    var n = e ? e.wc(f, h) : h()
                } catch (x) {
                    n = Promise.reject(x)
                }
                k && c && c.set(k, n);
                try {
                    var t = yield* Z(X(n))
                } catch (x) {
                    return O("web_enable_retries") && (t = x instanceof TypeError && x.message === "Failed to fetch" ? 1 : 0, on(t)) ? {
                        nextState: "RETRY",
                        params: Object.assign({}, a, {
                            error: new nn(t, x.message),
                            attempt: (a.attempt || 0) + 1
                        })
                    } : {
                        nextState: "FALLBACK",
                        params: Object.assign({}, a)
                    }
                }
                k && c && c.delete(k);
                if (!t) return {
                    nextState: "FALLBACK",
                    params: Object.assign({}, a)
                };
                if (t && typeof t === "object" && !Array.isArray(t)) {
                    k = t;
                    var w;
                    if ((w = k.errorMetadata) ==
                        null ? 0 : w.status)
                        if (w = k.errorMetadata.status, k = w === 503 || w === 504 || w === 429 ? 2 : w >= 400 && w < 500 || w >= 500 ? 3 : 0, on(k) && O("web_enable_retries")) return {
                            nextState: "RETRY",
                            params: Object.assign({}, a, {
                                error: new nn(k, `HTTP Status ${w}`, w),
                                attempt: (a.attempt || 0) + 1
                            })
                        }
                }!g && t && (w = d(), w = yield* Z(qn(w, {
                    wireResponse: t,
                    ytRequest: f,
                    responsePayload: {
                        type: "PAGE_CONTRACT"
                    }
                })), k = w.content || w.player || w.oa, w.type === "PAGE_CONTRACT" && k && (t = k));
                w = t;
                if (Array.isArray(t))
                    if (t = t.filter(x => {
                            var C;
                            return !((C = (x.playerResponse || x.watchNextResponse ||
                                x).responseContext) == null ? 0 : C.frameworkOnly)
                        }), t.length === 1) w = t[0];
                    else if (t.length > 1) w = t.find(x => x.watchNextResponse) || t[0];
                else return {
                    nextState: "FAILED",
                    error: Error("FetchNode produced only framework-only responses")
                };
                return {
                    nextState: "DONE",
                    value: w
                }
            }()
        })
    }
};
rn[S] = [pn, dm, fn, zj(new U("REQUEST_SEQUENCING"))];
var sn = class extends Rm {
    constructor(a, b) {
        super();
        this.i = a;
        this.h = b
    }
    execute(a) {
        var b = this.h,
            c = this.i,
            d = a.ytRequest;
        return (b == null ? 0 : b.kb(d.input, d.innerTubeRequest)) ? Y(this, function() {
            return function*() {
                var e = yield* Z(X(b.eb(d.input, d.innerTubeRequest)));
                var f = c();
                e.playerResponse && e.watchNextResponse ? (yield* Z(gn(f, {
                    wireResponse: {
                        playerResponse: e.playerResponse
                    },
                    ytRequest: a.ytRequest,
                    chunkCallback: a.chunkCallback,
                    responsePayload: {
                        type: "PAGE_CONTRACT"
                    },
                    extractedResponse: e.playerResponse
                })), f = yield* Z(gn(f, {
                    wireResponse: {
                        watchNextResponse: e.watchNextResponse
                    },
                    ytRequest: a.ytRequest,
                    chunkCallback: a.chunkCallback,
                    responsePayload: {
                        type: "PAGE_CONTRACT"
                    },
                    extractedResponse: e.watchNextResponse
                }))) : f = yield* Z(gn(f, {
                    wireResponse: e,
                    ytRequest: a.ytRequest,
                    chunkCallback: a.chunkCallback,
                    responsePayload: {
                        type: "PAGE_CONTRACT"
                    },
                    extractedResponse: e
                }));
                var g = f.content || f.player || f.oa;
                f.type === "PAGE_CONTRACT" && g && (e = g);
                return {
                    nextState: "DONE",
                    value: e
                }
            }()
        }) : X({
            nextState: "CONTEXT",
            params: a
        })
    }
};
sn[S] = [fn, zj(ln)];

function tn(a, b, c = !1) {
    var d, e, f = (e = jk(b, Tf)) == null ? void 0 : e.request;
    f && a.h.Ra && (d = a.h.Ra[f]);
    if (!d && !c) {
        let g;
        (e = (g = jk(b, Uf)) == null ? void 0 : g.signal) && a.h.X && (d = a.h.X[e])
    }
    if (!d && (a = c ? a.h.Bc : a.h.Pa))
        for (let g in b)
            if (a[g]) {
                d = a[g];
                break
            }
    if (!d) {
        if (c) throw Error("Error: No streaming request builder found for command");
        throw Error("Error: No request builder found for command.");
    }
    b = d();
    return X(b)
}
var un = class extends Rm {
    constructor(a) {
        super();
        this.h = a
    }
    execute(a) {
        return Y(this, function() {
            var b = this;
            return function*() {
                try {
                    var c = yield* Z(tn(b, a.command, !!a.chunkCallback))
                } catch (d) {
                    return {
                        nextState: "FAILED",
                        error: d
                    }
                }
                return (c = c.l(a.command)) ? {
                    nextState: "CACHE",
                    params: {
                        ytRequest: c,
                        chunkCallback: a.chunkCallback
                    }
                } : {
                    nextState: "FAILED",
                    error: Error("Failed to build request for command")
                }
            }()
        })
    }
};
un[S] = [Qm];
var vn = class extends Rm {
    execute(a) {
        return Y(this, function() {
            return function*() {
                var {
                    innerTubeRequest: b,
                    apiPath: c,
                    config: d = {
                        U: {
                            identity: ih
                        }
                    },
                    chunkCallback: e
                } = a;
                b.context || (b.context = Sl());
                var f = Vl(Ul(c));
                return {
                    nextState: "CACHE",
                    params: {
                        ytRequest: {
                            input: f,
                            H: Wl(f),
                            innerTubeRequest: b,
                            config: d
                        },
                        chunkCallback: e
                    }
                }
            }()
        })
    }
};
var wn = class {
    constructor(a) {
        this.h = a
    }
    run(a, b) {
        return Y(this, function() {
            var c = this;
            return function*() {
                for (var d = a, e = b, f = [];;) {
                    f.push(String(d));
                    e = yield* Z(c.h[d].execute(e));
                    if (e.nextState === "DONE") return f.push("DONE"), e.value;
                    if (e.nextState === "FAILED") throw f.push(`FAILED(${e.error.message||"error"})`), e.error;
                    d = e.nextState;
                    e = e.params
                }
            }()
        })
    }
};
var xn = class extends wn {};
xn[S] = [bm];
var yn = class extends Rm {
    execute(a) {
        return Y(this, function() {
            return function*() {
                var b = a.ytRequest,
                    c = a.error,
                    d = a.attempt,
                    e = a.chunkCallback,
                    f, g = (f = b.config) == null ? void 0 : f.tc;
                if (!(g && c instanceof nn && on(c.type))) return {
                    nextState: "FALLBACK",
                    params: {
                        ytRequest: b,
                        chunkCallback: e
                    }
                };
                var h;
                c = (h = g.maxRetries) != null ? h : 0;
                if (d > c) return {
                    nextState: "FALLBACK",
                    params: {
                        ytRequest: b,
                        chunkCallback: e
                    }
                };
                var k = (h = g.Ub) ? h.ac(d) : -1;
                k === -1 && (k = 1E3);
                g.fb !== void 0 && (k = Math.min(k, g.fb));
                yield* Z(X(new Promise(l => {
                    nh(l, 4, k)
                })));
                return {
                    nextState: "FETCH",
                    params: {
                        ytRequest: b,
                        chunkCallback: e,
                        attempt: d
                    }
                }
            }()
        })
    }
};
var zn = class extends Rm {
    execute(a) {
        return Y(this, function() {
            return function*() {
                var b = a.chunkCallback,
                    c = a.responsePayload,
                    d = a.wireResponse;
                b && (b(c), "playerResponse" in d && d.playerResponse && (qh(), (b = z("yt.scheduler.instance.setPriorityThreshold")) && b(4)));
                return {
                    nextState: "DONE",
                    value: c
                }
            }()
        })
    }
};
const An = ["type.googleapis.com/youtube.api.pfiinnertube.YoutubeApiInnertube.BrowseResponse", "type.googleapis.com/youtube.api.pfiinnertube.YoutubeApiInnertube.PlayerResponse", "type.googleapis.com/youtube.api.pfiinnertube.YoutubeApiInnertube.PanelResponse"];
var Bn = class extends Rm {
    execute(a) {
        return Y(this, function() {
            return function*() {
                var b = a.onePlatformError;
                if (b && "details" in b && b.details) {
                    b = b.details;
                    for (let c of b)
                        if ((b = c["@type"]) && An.indexOf(b) > -1) return delete c["@type"], {
                            nextState: "PROCESS_RESPONSE",
                            params: Object.assign({}, a, {
                                extractedResponse: c
                            })
                        }
                }
                return {
                    nextState: "FAILED",
                    error: Error("Error response could not be unpacked")
                }
            }()
        })
    }
};
var Cn = class extends Rm {
    constructor(a) {
        super();
        this.h = a
    }
    execute(a) {
        var b = this.h;
        return Y(this, function() {
            return function*() {
                var c = a.extractedResponse,
                    d = a.ytRequest,
                    e = a.responsePayload,
                    f = a.wireResponse,
                    g;
                if (!(!c || "code" in c || "error" in c || (g = c.sequenceMetaData) != null && g.skipProcessing))
                    for (let h of Tl) b[h] && b[h].handleResponse(c, d);
                f.watchNextResponse || f.reelItemWatchResponse ? f.watchNextResponse ? e.content = f.watchNextResponse : e.content = f.reelItemWatchResponse : f.playerResponse ? e.player = f.playerResponse :
                    f.reelWatchSequenceResponse ? e.oa = f.reelWatchSequenceResponse : e.content = f;
                return {
                    nextState: "CALLBACK_DISPATCHER",
                    params: a
                }
            }()
        })
    }
};
Cn[S] = [Pm];

function gn(a, b) {
    return a.run("PROCESS_RESPONSE", b, "ResponseMachine (Cache)")
}

function qn(a, b, c) {
    return a.run("INIT", b, c !== void 0 ? `ResponseMachine (Chunk ${c})` : "ResponseMachine")
}
var Dn = class extends wn {};
Dn[S] = [en];
var En = class extends Rm {
    execute(a) {
        return Y(this, function() {
            return function*() {
                var b = a.wireResponse,
                    c;
                Array.isArray(b) ? c = b[0] : typeof b === "object" && b !== null && ("playerResponse" in b || "watchNextResponse" in b || "reelItemWatchResponse" in b || "reelWatchSequenceResponse" in b) ? c = b.playerResponse || b.watchNextResponse || b.reelItemWatchResponse || b.reelWatchSequenceResponse : c = b;
                return c && "error" in c ? {
                    nextState: "ERROR_UNPACKER",
                    params: Object.assign({}, a, {
                        onePlatformError: c.error
                    })
                } : {
                    nextState: "PROCESS_RESPONSE",
                    params: Object.assign({},
                        a, {
                            extractedResponse: c
                        })
                }
            }()
        })
    }
};

function Fn() {
    var a = Ej();
    T(a, {
        u: dm,
        O: () => new Map
    });
    T(a, {
        u: dn,
        D: dn,
        B: !0
    });
    T(a, {
        u: hn,
        D: hn,
        B: !0
    });
    T(a, {
        u: jn,
        D: jn,
        B: !0
    });
    T(a, {
        u: kn,
        D: kn,
        B: !0
    });
    T(a, {
        u: mn,
        D: mn,
        B: !0
    });
    T(a, {
        u: rn,
        D: rn,
        B: !0
    });
    T(a, {
        u: sn,
        D: sn,
        B: !0
    });
    T(a, {
        u: un,
        D: un,
        B: !0
    });
    T(a, {
        u: vn,
        D: vn,
        B: !0
    });
    T(a, {
        u: yn,
        D: yn,
        B: !0
    });
    T(a, {
        u: bm,
        O: (b, c, d, e, f, g, h, k, l, m) => ({
            COMMAND_INIT: k,
            REQUEST_INIT: l,
            CACHE: c,
            LOCAL_ROUTER: h,
            CONTEXT: d,
            AUTH: b,
            DEDUPE: e,
            FETCH: g,
            RETRY: m,
            FALLBACK: f
        }),
        [S]: [dn, hn, jn, kn, mn, rn, sn, un, vn, yn],
        B: !0
    });
    T(a, {
        u: cm,
        O: b => () => new xn(b),
        [S]: [bm],
        B: !0
    });
    T(a, {
        u: zn,
        D: zn,
        B: !0
    });
    T(a, {
        u: Bn,
        D: Bn,
        B: !0
    });
    T(a, {
        u: Cn,
        D: Cn,
        B: !0
    });
    T(a, {
        u: En,
        D: En,
        B: !0
    });
    T(a, {
        u: en,
        O: (b, c, d, e) => ({
            INIT: e,
            ERROR_UNPACKER: c,
            PROCESS_RESPONSE: d,
            CALLBACK_DISPATCHER: b
        }),
        [S]: [zn, Bn, Cn, En],
        B: !0
    });
    T(a, {
        u: fn,
        O: b => () => new Dn(b),
        [S]: [en],
        B: !0
    })
};
let Gn;

function Hn() {
    if (!Gn) {
        let a = Ej();
        T(a, {
            u: Qm,
            S: {
                Pa: {}
            }
        });
        T(a, {
            u: pn,
            S: {
                fetch: (b, c) => Se(fetch(new Request(b, c)))
            }
        });
        T(a, {
            u: bn,
            S: fh()
        });
        T(a, {
            u: Pm,
            S: {}
        });
        O("web_all_enable_network_machine") && Fn();
        Hm(a.resolve(Qm), a.resolve(pn), a.resolve(bn), a.resolve(Pm));
        T(a, {
            u: Om,
            S: Im.instance
        });
        Gn = a.resolve(Om)
    }
    return Gn
};

function In(a) {
    return u(function*() {
        yield Jn();
        ol(a)
    })
}

function Kn(a) {
    return u(function*() {
        yield Jn();
        nl(a)
    })
}

function Ln(a) {
    u(function*() {
        var b = yield Bi();
        b ? yield tj(a, b): (yield tl(), b = {
            timestamp: a.timestamp
        }, b = a.appShellAssetLoadReport ? {
            W: "appShellAssetLoadReport",
            payload: a.appShellAssetLoadReport,
            options: b
        } : a.clientError ? {
            W: "clientError",
            payload: a.clientError,
            options: b
        } : void 0, b && V(b.W, b.payload))
    })
}

function Jn() {
    return u(function*() {
        try {
            yield tl()
        } catch (a) {}
    })
};
var Mn = Symbol("trackingData"),
    Nn = new WeakMap;

function On() {
    Pn.instance || (Pn.instance = new Pn);
    return Pn.instance
}

function Qn(a) {
    var b = Rn(a),
        c, d;
    if (O("il_use_view_model_logging_context") && (b == null ? 0 : (c = b.context) == null ? 0 : (d = c.loggingContext) == null ? 0 : d.loggingDirectives)) return b.context.loggingContext.loggingDirectives.trackingParams || "";
    var e, f;
    if (b == null ? 0 : (e = b.rendererContext) == null ? 0 : (f = e.loggingContext) == null ? 0 : f.loggingDirectives) return b.rendererContext.loggingContext.loggingDirectives.trackingParams || "";
    if (b == null ? 0 : b.loggingDirectives) return b.loggingDirectives.trackingParams || "";
    var g;
    return ((g = a.veContainer) ==
        null ? 0 : g.trackingParams) ? a.veContainer.trackingParams : (b == null ? void 0 : b.trackingParams) || ""
}

function Sn(a, b, c) {
    var d = W(c);
    return a.csn === null || d === a.csn || c ? d : (a = new L("VisibilityLogger called before newScreen", {
        caller: b.tagName,
        previous_csn: a.csn,
        current_csn: d
    }), ol(a), null)
}

function Tn(a) {
    var b;
    return !((b = Rn(a)) == null || !b.loggingDirectives)
}

function Un(a) {
    a = Rn(a);
    return Math.floor(Number(a && a.loggingDirectives && a.loggingDirectives.visibility && a.loggingDirectives.visibility.types || "")) || 1
}

function Rn(a) {
    var b, c = a.data || ((b = a.props) == null ? void 0 : b.data);
    if (!c || a.isWebComponentWrapper) {
        let d;
        c = (d = Nn.get(a)) == null ? void 0 : d[Mn]
    }
    return c
}
var Pn = class {
    constructor() {
        this.l = new Set;
        this.i = new Set;
        this.h = new Map;
        this.client = void 0;
        this.csn = null
    }
    j(a) {
        this.client = a
    }
    m() {
        this.clear();
        this.csn = W()
    }
    clear() {
        this.l.clear();
        this.i.clear();
        this.h.clear();
        this.csn = null
    }
    A(a, b, c, d) {
        var e = Qn(a),
            f = a.visualElement ? a.visualElement : e;
        b = this.l.has(f);
        var g = this.h.get(f);
        this.l.add(f);
        this.h.set(f, !0);
        a.impressionLog && !b && a.impressionLog();
        if (e || a.visualElement)
            if (c = Sn(this, a, c)) {
                var h = Tn(a);
                if (Un(a) || h) f = a.visualElement ? a.visualElement : El(e), a.interactionLoggingClientData ||
                    (a.interactionLoggingClientData = {}), e = a.interactionLoggingClientData, h || b ? Un(a) & 4 ? g || (a = this.client, xm(f, c), d = pm({
                        cttAuthInfo: Ql(c) || void 0,
                        automatedLogEventSource: void 0
                    }, c), b = {
                        csn: c,
                        ve: f.getAsJson(),
                        eventType: 4
                    }, e && (b.clientData = e), c === "UNDEFINED_CSN" ? um("visualElementShown", d, b) : a ? bl("visualElementShown", b, a, d) : V("visualElementShown", b, d)) : Un(a) & 1 && !b && wm(this.client, c, f, e, d) : wm(this.client, c, f, e, d)
            }
    }
    o(a, b, c, d) {
        var e = Qn(a),
            f = a.visualElement ? a.visualElement : e;
        b = this.i.has(f);
        var g = this.h.get(f);
        this.i.add(f);
        this.h.set(f, !1);
        if (g === !1) return !0;
        if (!e && !a.visualElement) return !1;
        c = Sn(this, a, c);
        if (!c || !Un(a) && Tn(a)) return !1;
        e = a.visualElement ? a.visualElement : El(e);
        Un(a) & 8 ? ym(this.client, c, e, void 0, void 0, d) : Un(a) & 2 && !b && (a = this.client, d = pm({
            cttAuthInfo: Ql(c) || void 0,
            automatedLogEventSource: d
        }, c), b = {
            csn: c,
            ve: e.getAsJson(),
            eventType: 2
        }, c === "UNDEFINED_CSN" ? um("visualElementHidden", d, b) : a ? bl("visualElementHidden", b, a, d) : V("visualElementHidden", b, d));
        return !0
    }
};

function Vn() {
    Wn.instance || (Wn.instance = new Wn)
}

function Xn(a) {
    Vn();
    vg(On().A).bind(On())(a, void 0, 8, void 0)
}

function Yn(a) {
    Vn();
    vg(On().o).bind(On())(a, void 0, 8, void 0)
}
var Wn = class {
    j(a) {
        vg(On().j).bind(On())(a)
    }
    clear() {
        vg(On().clear).bind(On())()
    }
};

function Zn() {
    $n.instance || ($n.instance = new $n);
    return $n.instance
}

function ao(a, b) {
    a.A.has(b) || a.A.set(b, []);
    return a.A.get(b)
}

function bo(a, b, c = {}) {
    a.h.add(c.layer || 0);
    a.m = () => {
        co(a, b, c);
        var d = Ll(c.layer);
        if (d) {
            let e = W(c.layer);
            for (let f of a.T) {
                let g = f[0],
                    h = f[1] || d;
                O("dedupping_server_ve") && e ? eo(a, g, h, c.layer, e) : fo(a, g, h, c.layer)
            }
            for (let f of a.ea) go(a, f[0], f[1])
        }
    };
    W(c.layer) || a.m();
    if (c.ta)
        for (let d of c.ta) ho(a, d, c.layer);
    else nl(Error("Delayed screen needs a data promise."))
}

function co(a, b, c = {}) {
    var d = void 0;
    c.layer || (c.layer = 0);
    d = c.hb !== void 0 ? c.hb : c.layer;
    var e = W(d);
    d = Ll(d);
    var f;
    d && (c.parentCsn !== void 0 ? f = {
        clientScreenNonce: c.parentCsn,
        visualElement: d
    } : e && e !== "UNDEFINED_CSN" && (f = {
        clientScreenNonce: e,
        visualElement: d
    }));
    var g, h = N("EVENT_ID");
    e === "UNDEFINED_CSN" && h && (g = {
        servletData: {
            serializedServletEventId: h
        }
    });
    O("combine_ve_grafts") && e && io(a, e);
    O("no_client_ve_attach_unless_shown") && d && e && tm(d, e);
    try {
        var k = om(a.client, b, f, c.sa, c.cttAuthInfo, g, c.bc, c.loggingExpectations,
            c.automatedLogEventSource)
    } catch (p) {
        rl(p, {
            vc: b,
            rootVe: d,
            lc: void 0,
            Yb: e,
            kc: f,
            sa: c.sa
        });
        nl(p);
        return
    }
    Rl(k, b, c.layer, c.cttAuthInfo);
    e && e !== "UNDEFINED_CSN" && d && !Ol(e) && (ym(a.client, e, d, !0), O("dedupping_server_ve") && a.i.delete(e));
    b = ao(a, c.layer || 0);
    b.length > 0 && !b[b.length - 1].csn && (b[b.length - 1].csn = k || "");
    Vn();
    vg(On().m).bind(On())();
    var l = Ll(c.layer);
    e && e !== "UNDEFINED_CSN" && l && O("music_web_mark_root_visible") && vg(vm)(void 0, k, l, void 0, void 0, void 0);
    a.h.delete(c.layer || 0);
    a.m = void 0;
    var m;
    (m = a.Ga.get(c.layer)) ==
    null || m.forEach((p, q) => {
        p ? fo(a, q, p, c.layer) : l && fo(a, q, l, c.layer)
    });
    jo(a)
}

function ko(a) {
    var b = 28631,
        c = {
            layer: 8
        };
    vg(() => {
        [28631].includes(b) || (ol(new L("createClientScreen() called with a non-page VE", b)), b = 83769);
        if (!c.isHistoryNavigation) {
            let d = c.layer || 0;
            a.Fa.set(d, []);
            ao(a, d).push({
                rootVe: b,
                key: c.key || ""
            })
        }
        a.T = [];
        a.ea = [];
        c.ta ? bo(a, b, c) : co(a, b, c)
    })()
}

function ho(a, b, c = 0) {
    vg(() => {
        b.then(d => {
            a.h.has(c) && a.m && a.m();
            var e = W(c),
                f = Ll(c);
            if (e && f) {
                var g = {
                        automatedLogEventSource: 3
                    },
                    h;
                (d == null ? 0 : (h = d.response) == null ? 0 : h.trackingParams) && qm(a.client, e, f, El(d.response.trackingParams), !1, g);
                var k;
                (d == null ? 0 : (k = d.playerResponse) == null ? 0 : k.trackingParams) && qm(a.client, e, f, El(d.playerResponse.trackingParams), !1, g)
            }
        })
    })()
}

function eo(a, b, c, d = 0, e) {
    a.i.has(e) || a.i.set(e, new Set);
    var f = c || Ll(d);
    f = `${b.toString()}|${f?f.toString():""}`;
    a.i.get(e).has(f) || (fo(a, b, c, d), a.i.get(e).add(f))
}

function fo(a, b, c, d = 0) {
    return vg(() => {
        if (a.h.has(d)) return a.T.push([b, c]), !0;
        var e = W(d),
            f = c || Ll(d);
        if (e && f) {
            if (O("combine_ve_grafts")) {
                let g = a.l.get(f.toString());
                g ? g.push(b) : (a.G.set(f.toString(), f), a.l.set(f.toString(), [b]));
                a.ra || (a.ra = mh(() => {
                    io(a, e)
                }, 1200))
            } else qm(a.client, e, f, b);
            return !0
        }
        return !1
    })()
}

function lo(a, b) {
    return vg(() => {
        var c = El(b),
            d = W(8);
        d && O("dedupping_server_ve") && !a.h.has(8) ? eo(a, c, void 0, 8, d) : fo(a, c, void 0, 8);
        return c
    })()
}

function io(a, b) {
    if (b === void 0) {
        let c = Nl();
        for (let d = 0; d < c.length; d++) c[d] !== void 0 && io(a, c[d])
    } else a.l.forEach((c, d) => {
        (d = a.G.get(d)) && rm(a.client, b, d, c)
    }), a.l.clear(), a.G.clear(), a.ra = void 0
}

function mo(a, b, c, d = 0) {
    if (!b) return !1;
    d = W(d);
    if (!d) return !1;
    zm(a.client, d, El(b), c);
    return !0
}

function go(a, b, c, d = 0) {
    var e = W(d);
    b = b || Ll(d);
    e && b && (a = a.client, d = pm({
        cttAuthInfo: Ql(e) || void 0
    }, e), c = {
        csn: e,
        ve: b.getAsJson(),
        clientData: c
    }, e === "UNDEFINED_CSN" ? um("visualElementStateChanged", d, c) : a ? bl("visualElementStateChanged", c, a, d) : V("visualElementStateChanged", c, d))
}

function jo(a) {
    for (var b = 0; b < a.o.length; b++) {
        var c = a.o[b];
        try {
            c()
        } catch (d) {
            nl(d)
        }
    }
    a.o.length = 0;
    for (b = 0; b < a.qa.length; b++) {
        c = a.qa[b];
        try {
            c()
        } catch (d) {
            nl(d)
        }
    }
}
var $n = class {
    constructor() {
        this.T = [];
        this.ea = [];
        this.A = new Map;
        this.Fa = new Map;
        this.o = [];
        this.qa = [];
        this.l = new Map;
        this.G = new Map;
        this.i = new Map;
        this.h = new Set;
        this.Ga = new Map
    }
    j(a) {
        this.client = a
    }
    clickCommand(a, b, c = 0) {
        return mo(this, a.clickTrackingParams, b, c)
    }
    stateChanged(a, b, c = 0) {
        this.visualElementStateChanged(El(a), b, c)
    }
    visualElementStateChanged(a, b, c = 0) {
        c === 0 && this.h.has(c) ? this.ea.push([a, b]) : go(this, a, b, c)
    }
};
const no = {
        granted: "GRANTED",
        denied: "DENIED",
        unknown: "UNKNOWN"
    },
    oo = RegExp("^(?:[a-z]+:)?//", "i");

function po(a) {
    var b = a.data;
    a = b.type;
    b = b.data;
    a === "notifications_register" ? (fg("IDToken", b), qo()) : a === "notifications_check_registration" && ro(b)
}

function so() {
    return self.clients.matchAll({
        type: "window",
        includeUncontrolled: !0
    }).then(a => {
        if (a)
            for (let b of a) b.postMessage({
                type: "update_unseen_notifications_count_signal"
            })
    })
}

function to(a) {
    var b = [];
    a.forEach(c => {
        b.push({
            key: c.key,
            value: c.value
        })
    });
    return b
}

function uo(a) {
    return u(function*() {
        var b = to(a.payload.chrome.extraUrlParams),
            c = {
                recipientId: a.recipientId,
                endpoint: a.payload.chrome.endpoint,
                extraUrlParams: b
            },
            d = mg($f);
        return vo().then(e => Nm(e, c, d).then(f => {
            f.json().then(g => g && g.endpointUrl ? wo(a, g.endpointUrl) : Promise.resolve()).catch(g => {
                Kn(g);
                Promise.reject(g)
            })
        }))
    })
}

function xo(a, b) {
    var c = W(8);
    if (c == null || !b) return a;
    a = oo.test(a) ? new URL(a) : new URL(a, self.registration.scope);
    a.searchParams.set("parentCsn", c);
    a.searchParams.set("parentTrackingParams", b);
    return a.toString()
}

function wo(a, b) {
    a.deviceId && fg("DeviceId", a.deviceId);
    a.timestampSec && fg("TimestampLowerBound", a.timestampSec);
    var c = a.payload.chrome,
        d = Zn();
    ko(d);
    var e, f = (e = c.postedEndpoint) == null ? void 0 : e.clickTrackingParams;
    e = c == null ? void 0 : c.loggingDirectives;
    var g = c.title,
        h = {
            body: c.body,
            icon: c.iconUrl,
            data: {
                nav: xo(b, e == null ? void 0 : e.trackingParams),
                id: c.notificationId,
                attributionTag: c.attributionTag,
                clickEndpoint: c.clickEndpoint,
                postedEndpoint: c.postedEndpoint,
                clickTrackingParams: f,
                isDismissed: !0,
                loggingDirectives: e
            },
            tag: c.notificationTag || c.title + c.body + c.iconUrl,
            requireInteraction: !0
        };
    return self.registration.showNotification(g, h).then(() => {
        var k;
        ((k = h.data) == null ? 0 : k.postedEndpoint) && yo(h.data.postedEndpoint);
        var l;
        if ((l = h.data) == null ? 0 : l.loggingDirectives) k = h.data.loggingDirectives, O("enable_client_ve_spec") && k.clientVeSpec ? (k = Gl(k.clientVeSpec.uiType, void 0, k.clientVeSpec.elementIndex, k.clientVeSpec.clientYoutubeData, void 0, k), k = fo(d, k, void 0, 8) ? k : null) : k = k.trackingParams ? lo(d, k.trackingParams) : null, Xn({
            screenLayer: 8,
            visualElement: k
        });
        zo(a.displayCap)
    }).catch(() => {})
}

function yo(a) {
    if (!jk(a, Zf)) return Promise.reject();
    var b = {
            serializedRecordNotificationInteractionsRequest: jk(a, Zf).serializedInteractionsRequest
        },
        c = mg(ag);
    return vo().then(d => Nm(d, b, c)).then(d => d)
}

function zo(a) {
    a !== -1 && self.registration.getNotifications().then(b => {
        for (let d = 0; d < b.length - a; d++) {
            b[d].data.isDismissed = !1;
            b[d].close();
            let e, f;
            if ((e = b[d].data) == null ? 0 : (f = e.loggingDirectives) == null ? 0 : f.trackingParams) {
                var c = El(b[d].data.loggingDirectives.trackingParams);
                let g = {
                        screenLayer: 8,
                        visualElement: c
                    },
                    h = Gl(82046),
                    k = Zn();
                fo(k, h, c, 8);
                Xn({
                    screenLayer: 8,
                    visualElement: h
                });
                (c = W(8)) && zm(k.client, c, h);
                Yn(g)
            }
        }
    })
}

function ro(a) {
    var b = [Ao(a), ig("RegistrationTimestamp").then(Bo), Co(), Do(), Eo()];
    Promise.all(b).catch(() => {
        fg("IDToken", a);
        qo();
        return Promise.resolve()
    })
}

function Bo(a) {
    return Date.now() - (a || 0) <= 9E7 ? Promise.resolve() : Promise.reject()
}

function Ao(a) {
    return ig("IDToken").then(b => a === b ? Promise.resolve() : Promise.reject())
}

function Co() {
    return ig("Permission").then(a => Notification.permission === a ? Promise.resolve() : Promise.reject())
}

function Do() {
    return ig("Endpoint").then(a => Fo().then(b => a === b ? Promise.resolve() : Promise.reject()))
}

function Eo() {
    return ig("application_server_key").then(a => Go().then(b => a === b ? Promise.resolve() : Promise.reject()))
}

function Ho() {
    var a = Notification.permission;
    if (no[a]) return no[a]
}

function qo() {
    fg("RegistrationTimestamp", 0);
    Promise.all([Fo(), Io(), Jo(), Go()]).then(([a, b, c, d]) => {
        b = b ? cg(b) : null;
        c = c ? cg(c) : null;
        d = d ? lb(new Uint8Array(d), 4) : null;
        Ko(a, b, c, d)
    }).catch(() => {
        Ko()
    })
}

function Ko(a = null, b = null, c = null, d = null) {
    hg().then(e => {
        e && (fg("Endpoint", a), fg("P256dhKey", b), fg("AuthKey", c), fg("application_server_key", d), fg("Permission", Notification.permission), Promise.all([ig("DeviceId"), ig("NotificationsDisabled")]).then(([f, g]) => {
            if (f != null) var h = f;
            else {
                f = [];
                var k;
                h = h || Df.length;
                for (k = 0; k < 256; k++) f[k] = Df[0 | Math.random() * h];
                h = f.join("")
            }
            Lo(h, a != null ? a : void 0, b != null ? b : void 0, c != null ? c : void 0, d != null ? d : void 0, g != null ? g : void 0)
        }))
    })
}

function Lo(a, b, c, d, e, f) {
    u(function*() {
        var g = {
                notificationRegistration: {
                    chromeRegistration: {
                        deviceId: a,
                        pushParams: {
                            applicationServerKey: e,
                            authKey: d,
                            p256dhKey: c,
                            browserEndpoint: b
                        },
                        notificationsDisabledInApp: f,
                        permission: Ho()
                    }
                }
            },
            h = mg(bg);
        return vo().then(k => Nm(k, g, h).then(() => {
            fg("DeviceId", a);
            fg("RegistrationTimestamp", Date.now());
            fg("TimestampLowerBound", Date.now())
        }, l => {
            In(l)
        }))
    })
}

function Fo() {
    return self.registration.pushManager.getSubscription().then(a => a ? Promise.resolve(a.endpoint) : Promise.resolve(null))
}

function Io() {
    return self.registration.pushManager.getSubscription().then(a => a && a.getKey ? Promise.resolve(a.getKey("p256dh")) : Promise.resolve(null))
}

function Jo() {
    return self.registration.pushManager.getSubscription().then(a => a && a.getKey ? Promise.resolve(a.getKey("auth")) : Promise.resolve(null))
}

function Go() {
    return self.registration.pushManager.getSubscription().then(a => a ? Promise.resolve(a.options.applicationServerKey) : Promise.resolve(null))
}

function vo() {
    return u(function*() {
        try {
            return yield tl(!0), Hn()
        } catch (a) {
            return yield In(a), Promise.reject(a)
        }
    })
};
let Mo = self.location.origin + "/";

function vl(a) {
    var b = typeof ServiceWorkerGlobalScope !== "undefined" && self instanceof ServiceWorkerGlobalScope ? df.registration.scope : Mo;
    b.endsWith("/") && (b = b.slice(0, -1));
    return a === "/" ? b : b + a
};
let No = void 0;

function Oo(a) {
    return u(function*() {
        No || (No = yield a.open("yt-appshell-assets"));
        return No
    })
}

function Po(a, b) {
    return u(function*() {
        var c = yield Oo(a), d = b.map(e => Qo(c, e));
        return Promise.all(d)
    })
}

function Ro(a, b) {
    return u(function*() {
        try {
            var c = yield a.match(b, {
                cacheName: "yt-appshell-assets"
            })
        } catch (d) {}
        return c
    })
}

function So(a, b) {
    return u(function*() {
        var c = yield Oo(a), d = (yield c.keys()).filter(e => !b.includes(e.url)).map(e => c.delete(e));
        return Promise.all(d)
    })
}

function To(a, b, c) {
    return u(function*() {
        yield(yield Oo(a)).put(b, c)
    })
}

function Uo(a, b) {
    u(function*() {
        yield(yield Oo(a)).delete(b)
    })
}

function Qo(a, b) {
    return u(function*() {
        return (yield a.match(b)) ? Promise.resolve() : a.add(b)
    })
};
var Vo = Ki("yt-serviceworker-metadata", {
    N: {
        auth: {
            M: 1
        },
        ["resource-manifest-assets"]: {
            M: 2
        }
    },
    shared: !0,
    upgrade(a, b) {
        b(1) && Zh(a, "resource-manifest-assets");
        b(2) && Zh(a, "auth")
    },
    version: 2
});
let Wo = null;

function Xo(a) {
    return ri(Vo(), a)
}

function Yo() {
    return u(function*() {
        var a = yield Bi();
        if (a) return Zo.instance || (Zo.instance = new Zo(a)), Zo.instance
    })
}

function $o(a, b) {
    return u(function*() {
        yield Vh(yield Xo(a.token), ["resource-manifest-assets"], "readwrite", c => {
            var d = c.objectStore("resource-manifest-assets"),
                e = Date.now();
            return Q(d.h.put(b, e)).then(() => {
                Wo = e;
                var f = !0;
                return di(d, {
                    query: IDBKeyRange.bound(0, Date.now()),
                    direction: "prev"
                }, g => f ? (f = !1, mi(g)) : d.delete(g.cursor.key).then(() => gi(g)))
            })
        })
    })
}

function ap(a, b) {
    return u(function*() {
        var c = !1,
            d = 0;
        yield Vh(yield Xo(a.token), ["resource-manifest-assets"], "readonly", e => di(e.objectStore("resource-manifest-assets"), {
            query: IDBKeyRange.bound(0, Date.now()),
            direction: "prev"
        }, f => {
            if (f.cursor.value.includes(b)) c = !0;
            else return d += 1, gi(f)
        }));
        return c ? d : -1
    })
}

function bp(a) {
    return u(function*() {
        Wo || (yield Vh(yield Xo(a.token), ["resource-manifest-assets"], "readonly", b => di(b.objectStore("resource-manifest-assets"), {
            query: IDBKeyRange.bound(0, Date.now()),
            direction: "prev"
        }, c => {
            Wo = c.cursor.key
        })));
        return Wo
    })
}
var Zo = class {
    constructor(a) {
        this.token = a
    }
};

function cp() {
    return u(function*() {
        var a = yield Bi();
        if (a) return dp.instance || (dp.instance = new dp(a)), dp.instance
    })
}

function ep(a, b) {
    return u(function*() {
        yield ai(yield Xo(a.token), "auth", b, "shell_identifier_key")
    })
}

function fp(a) {
    return u(function*() {
        return (yield(yield Xo(a.token)).get("auth", "shell_identifier_key")) || ""
    })
}

function gp(a) {
    return u(function*() {
        yield(yield Xo(a.token)).clear("auth")
    })
}
var dp = class {
    constructor(a) {
        this.token = a
    }
};

function hp() {
    u(function*() {
        var a = yield cp();
        a && (yield gp(a))
    })
};
var ip = class extends J {
    constructor(a) {
        super(a)
    }
    hasUrl() {
        return Ic(G(this, 1)) != null
    }
};

function jp(a) {
    var b = a.v;
    return ud(a, b, b[D] | 0, ip, 1, void 0 === Vb ? 2 : 4, !1, !0)
}
var kp = function(a, b) {
    return (c, d) => {
        {
            let f = {
                pa: !0
            };
            d && Object.assign(f, d);
            c = Kd(c, void 0, void 0, f);
            try {
                let g = new a,
                    h = g.v;
                ee(b)(h, c);
                var e = g
            } finally {
                c.free()
            }
        }
        return e
    }
}(class extends J {
    constructor(a) {
        super(a)
    }
}, [0,
    ie, [0, he]
]);

function lp(a) {
    return u(function*() {
        var b = a.headers.get("X-Resource-Manifest");
        return b ? Promise.resolve(mp(b)) : Promise.reject(Error("No resource manifest header"))
    })
}

function mp(a) {
    return jp(kp(decodeURIComponent(a))).reduce((b, c) => {
        (c = xd(c, 1)) && b.push(c);
        return b
    }, [])
};

function np(a) {
    return u(function*() {
        var b = yield tl();
        if (b && Ic(G(b, 3, Xb)) != null) {
            var c = yield cp();
            c && (c = yield fp(c), Ic(G(b, 3, Xb, id)) !== c && (Uo(a.caches, a.L), hp()))
        }
    })
}

function op(a) {
    return u(function*() {
        try {
            var b = yield pp(a.h);
            var c = yield lp(b);
            yield Po(a.caches, c)
        } catch (d) {
            return Promise.reject(d)
        }
        try {
            yield qp(), yield To(a.caches, a.L, b)
        } catch (d) {
            return Promise.reject(d)
        }
        if (c) try {
            yield rp(a, c, a.L)
        } catch (d) {}
        return Promise.resolve()
    })
}

function pp(a) {
    return u(function*() {
        try {
            return yield v.fetch(new Request(a))
        } catch (b) {
            return Promise.reject(b)
        }
    })
}

function qp() {
    return u(function*() {
        var a = yield tl(), b;
        a && Ic(G(a, 3, Xb)) != null && (b = xd(a, 3, void 0, Xb));
        return b ? (a = yield cp()) ? Promise.resolve(ep(a, b)) : Promise.reject(Error("Could not get AuthMonitor instance")) : Promise.reject(Error("Could not get datasync ID"))
    })
}

function rp(a, b, c) {
    return u(function*() {
        var d = yield Yo();
        if (d) try {
            yield $o(d, b)
        } catch (e) {
            yield In(e)
        }
        b.push(c);
        try {
            yield So(a.caches, b)
        } catch (e) {
            yield In(e)
        }
        return Promise.resolve()
    })
}

function sp(a, b) {
    return u(function*() {
        return Ro(a.caches, b)
    })
}

function tp(a) {
    return u(function*() {
        return Ro(a.caches, a.L)
    })
}
var up = class {
    constructor() {
        var a = self.caches;
        var b = vl("/app_shell");
        O("service_worker_forward_exp_params") && (b += self.location.search);
        var c = vl("/app_shell_home");
        this.caches = a;
        this.h = b;
        this.L = c
    }
    initialize() {
        var a = this;
        return u(function*() {
            yield np(a);
            return op(a)
        })
    }
};
var vp = class {
    constructor() {
        var a = this;
        this.i = new ReadableStream({
            start(b) {
                a.close = () => void b.close();
                a.h = c => {
                    var d = c.getReader();
                    return d.read().then(function h({
                        done: f,
                        value: g
                    }) {
                        if (f) return Promise.resolve();
                        b.enqueue(g);
                        return d.read().then(h)
                    })
                };
                a.j = () => {
                    var c = (new TextEncoder).encode("<script>if (window.fetchInitialData) { window.fetchInitialData(); } else { window.getInitialData = undefined; }\x3c/script>");
                    b.enqueue(c)
                }
            }
        })
    }
};

function wp(a, b) {
    return u(function*() {
        var c = b.request,
            d = yield sp(a.h, c.url);
        if (d) return a.i && Ln({
            appShellAssetLoadReport: {
                assetPath: c.url,
                cacheHit: !0
            },
            timestamp: R()
        }), d;
        xp(a, c);
        return yp(b)
    })
}

function zp(a, b) {
    return u(function*() {
        var c = yield Ap(b);
        if (c.response && (c.response.ok || c.response.type === "opaqueredirect" || c.response.status === 429 || c.response.status === 303 || c.response.status >= 300 && c.response.status < 400)) return c.response;
        var d = yield tp(a.h);
        if (d) return Bp(a), Cp(d, b);
        Dp(a);
        return c.response ? c.response : Promise.reject(c.error)
    })
}

function Ep(a, b) {
    b = new URL(b);
    if (!a.config.Ha.includes(b.pathname)) return !1;
    if (!b.search) return !0;
    b = new URLSearchParams(b.search);
    for (let c of a.config.Ja) {
        if (c.key === "*") return !0;
        a = b.get(c.key);
        if (c.value === void 0 || a === c.value)
            if (b.delete(c.key), !b.toString()) return !0
    }
    return !1
}

function Fp(a, b) {
    return u(function*() {
        var c = yield tp(a.h);
        if (!c) return Dp(a), yp(b);
        Bp(a);
        var d;
        a: {
            if (c.headers && (d = c.headers.get("date")) && (d = Date.parse(d), !isNaN(d))) {
                d = Math.round(R() - d);
                break a
            }
            d = -1
        }
        if (!(d > -1 && d / 864E5 >= 7)) return Cp(c, b);
        d = yield Ap(b);
        return d.response && d.response.ok ? d.response : Cp(c, b)
    })
}

function yp(a) {
    return Promise.resolve(a.preloadResponse).then(b => b && !Gp(b) ? b : v.fetch(a.request))
}

function xp(a, b) {
    if (a.i) {
        var c = {
            assetPath: b.url,
            cacheHit: !1
        };
        Yo().then(d => {
            if (d) {
                var e = bp(d).then(f => {
                    f && (c.currentAppBundleTimestampSec = String(Math.floor(f / 1E3)))
                });
                d = ap(d, b.url).then(f => {
                    c.appBundleVersionDiffCount = f
                });
                Promise.all([e, d]).catch(f => {
                    In(f)
                }).finally(() => {
                    Ln({
                        appShellAssetLoadReport: c,
                        timestamp: R()
                    })
                })
            } else Ln({
                appShellAssetLoadReport: c,
                timestamp: R()
            })
        })
    }
}

function Bp(a) {
    a.i && Ln({
        appShellAssetLoadReport: {
            assetPath: a.h.L,
            cacheHit: !0
        },
        timestamp: R()
    })
}

function Dp(a) {
    a.i && Ln({
        appShellAssetLoadReport: {
            assetPath: a.h.L,
            cacheHit: !1
        },
        timestamp: R()
    })
}

function Cp(a, b) {
    if (!O("sw_nav_preload_pbj")) return a;
    var c = new vp,
        d = c.h(a.body);
    Promise.resolve(b.preloadResponse).then(e => {
        if (!e || !Gp(e)) throw Error("no pbj preload response available");
        d.then(() => c.h(e.body)).then(() => void c.close())
    }).catch(() => {
        d.then(() => {
            c.j();
            c.close()
        })
    });
    return new Response(c.i, {
        status: a.status,
        statusText: a.statusText,
        headers: a.headers
    })
}

function Ap(a) {
    return u(function*() {
        try {
            return {
                response: yield yp(a)
            }
        } catch (b) {
            return {
                error: b
            }
        }
    })
}

function Gp(a) {
    return a.headers.get("x-navigation-preload-response-type") === "pbj"
}
var Pp = class {
    constructor() {
        var a = Hp;
        var b = {
            Na: Ip,
            ib: Jp([Kp, /\/signin/, /\/logout/]),
            Ha: ["/", "/feed/downloads"],
            Ja: Lp([{
                key: "feature",
                value: "ytca"
            }]),
            Ia: Mp(O("kevlar_sw_app_wide_fallback") ? Np : Op)
        };
        this.h = a;
        this.config = b;
        a = Lg("app_shell_asset_log_fraction");
        this.i = !0;
        a && (this.i = Math.random() < a)
    }
};
const Qp = /^\/$/,
    Op = [Qp, /^\/feed\/downloads$/],
    Np = [Qp, /^\/feed\/\w*/, /^\/results$/, /^\/playlist$/, /^\/watch$/, /^\/channel\/\w*/];

function Mp(a) {
    return new RegExp(a.map(b => b.source).join("|"))
}
const Rp = /^https:\/\/([\w-]*\.)*youtube\.com.*/;
Mp([Rp, /^https:\/\/([\w-]*\.)*gstatic\.com.*/]);
Mp([/\.css$/, /\.js$/, /\.webm$/, /\.png$/]);

function Jp(a) {
    a = Mp(a);
    return new RegExp(`${Rp.source}(${a.source})`)
}
const Sp = Mp([/\.css$/, /\.js$/, /\.ico$/, /\/ytmweb\/_\/js\//, /\/ytmweb\/_\/ss\//, /\/kabuki\/_\/js\//, /\/kabuki\/_\/ss\//, /\/ytmainappweb\/_\/js\//, /\/ytmainappweb\/_\/ss\//, /\/ytmusicweb\/_\/js\//, /\/ytmusicweb\/_\/ss\//, /\/music_integrations\/_\/js\//, /\/music_integrations\/_\/ss\//]),
    Ip = new RegExp(`${Rp.source}(${Sp.source})`),
    Kp = /purge_shell=1/;

function Lp(a = []) {
    var b = [];
    for (let c of Jg) b.push({
        key: c
    });
    for (let c of a) b.push(c);
    return b
}
Jp([Kp]);
Lp();
var Up = class {
    constructor() {
        var a = Hp,
            b = Tp,
            c = self;
        if (v.URLPattern) {
            var d = [];
            d.push({
                condition: {
                    urlPattern: new URLPattern({
                        pathname: "/embed*"
                    })
                },
                source: "network"
            });
            O("service_worker_static_routing_exclude_innertube") && d.push({
                condition: {
                    urlPattern: new URLPattern({
                        pathname: "/youtubei/v1/*"
                    })
                },
                source: "network"
            })
        } else d = [];
        this.h = c;
        this.i = a;
        this.o = b;
        this.T = dg;
        this.j = d
    }
    init() {
        this.h.oninstall = this.A.bind(this);
        this.h.onactivate = this.l.bind(this);
        this.h.onfetch = this.m.bind(this);
        this.h.onmessage = this.G.bind(this)
    }
    A(a) {
        this.h.skipWaiting();
        if (this.j.length > 0 && a.addRoutes) try {
            a.addRoutes(this.j)
        } catch (c) {}
        var b = this.i.initialize().catch(c => {
            In(c);
            return Promise.resolve()
        });
        a.waitUntil(b)
    }
    l(a) {
        var b = [this.h.clients.claim()],
            c = this.h.registration;
        c.navigationPreload && (b.push(c.navigationPreload.enable()), O("sw_nav_preload_pbj") && b.push(c.navigationPreload.setHeaderValue("pbj")));
        a.waitUntil(Promise.all(b))
    }
    m(a) {
        var b = this;
        return u(function*() {
            var c = b.o,
                d = !!b.h.registration.navigationPreload,
                e = a.request;
            if (c.config.ib.test(e.url)) ul.instance && (delete ul.instance.h, v.__SAPISID = void 0, M("VISITOR_DATA", void 0), M("SESSION_INDEX", void 0), M("DELEGATED_SESSION_ID", void 0), M("USER_SESSION_ID",
                void 0), M("INNERTUBE_CONTEXT_SERIALIZED_DELEGATION_CONTEXT", void 0)), d = a.respondWith, c = c.h, Uo(c.caches, c.L), hp(), c = yp(a), d.call(a, c);
            else if (c.config.Na.test(e.url)) a.respondWith(wp(c, a));
            else if (e.mode === "navigate") {
                let f = new URL(e.url);
                c.config.Ia.test(f.pathname) ? a.respondWith(zp(c, a)) : Ep(c, e.url) ? a.respondWith(Fp(c, a)) : d && a.respondWith(yp(a))
            }
        })
    }
    G(a) {
        var b = a.data;
        this.T.includes(b.type) ? po(a) : b.type === "refresh_shell" && op(this.i).catch(c => {
            In(c)
        })
    }
};

function Vp() {
    var a = z("ytglobal.storage_");
    a || (a = new Wp, A("ytglobal.storage_", a));
    return a
}
var Wp = class {
    estimate() {
        return u(function*() {
            var a = navigator,
                b;
            if ((b = a.storage) == null ? 0 : b.estimate) return a.storage.estimate();
            var c;
            if ((c = a.webkitTemporaryStorage) == null ? 0 : c.queryUsageAndQuota) return Xp()
        })
    }
};

function Xp() {
    var a = navigator;
    return new Promise((b, c) => {
        var d;
        (d = a.webkitTemporaryStorage) != null && d.queryUsageAndQuota ? a.webkitTemporaryStorage.queryUsageAndQuota((e, f) => {
            b({
                usage: e,
                quota: f
            })
        }, e => {
            c(e)
        }) : c(Error("webkitTemporaryStorage is not supported."))
    })
}
A("ytglobal.storageClass_", Wp);

function Yp(a, b) {
    Vp().estimate().then(c => {
        c = Object.assign({}, b, {
            isSw: self.document === void 0,
            isIframe: self !== self.top,
            deviceStorageUsageMbytes: Zp(c == null ? void 0 : c.usage),
            deviceStorageQuotaMbytes: Zp(c == null ? void 0 : c.quota)
        });
        a.h("idbQuotaExceeded", c)
    })
}
class $p {
    constructor() {
        var a = aq;
        this.handleError = bq;
        this.h = a;
        this.i = !1;
        self.document === void 0 || self.addEventListener("beforeunload", () => {
            this.i = !0
        });
        this.j = Math.random() <= .2
    }
    Z(a, b) {
        switch (a) {
            case "IDB_DATA_CORRUPTED":
                O("idb_data_corrupted_killswitch") || this.h("idbDataCorrupted", b);
                break;
            case "IDB_UNEXPECTEDLY_CLOSED":
                this.h("idbUnexpectedlyClosed", b);
                break;
            case "IS_SUPPORTED_COMPLETED":
                O("idb_is_supported_completed_killswitch") || this.h("idbIsSupportedCompleted", b);
                break;
            case "QUOTA_EXCEEDED":
                Yp(this, b);
                break;
            case "TRANSACTION_ENDED":
                this.j && Math.random() <= .1 && this.h("idbTransactionEnded", b);
                break;
            case "TRANSACTION_UNEXPECTEDLY_ABORTED":
                a = Object.assign({},
                    b, {
                        hasWindowUnloaded: this.i
                    }), this.h("idbTransactionAborted", a)
        }
    }
}

function Zp(a) {
    return typeof a === "undefined" ? "-1" : String(Math.ceil(a / 1048576))
};
Zg(Wg(), {
    K: [{
        gb: /Failed to fetch/,
        weight: 500
    }],
    J: []
});
({
    handleError: bq = ml,
    Z: aq = V
} = {
    handleError: Kn,
    Z: function(a, b) {
        return u(function*() {
            yield Jn();
            V(a, b)
        })
    }
});
var aq, bq;
for (uh = new $p; th.length > 0;) {
    let a = th.shift();
    switch (a.type) {
        case "ERROR":
            uh.handleError(a.payload);
            break;
        case "EVENT":
            uh.Z(a.eventType, a.payload)
    }
}
ul.instance = new ul;
self.onnotificationclick = function(a) {
    a.notification.close();
    var b = a.notification.data;
    b.isDismissed = !1;
    var c = self.clients.matchAll({
        type: "window",
        includeUncontrolled: !0
    });
    c.then(d => {
        a: {
            var e = b.nav;
            for (let f of d)
                if (f.url === e) {
                    f.focus();
                    break a
                }
            self.clients.openWindow(e)
        }
    });
    a.waitUntil(c);
    a.waitUntil(yo(b.clickEndpoint))
};
self.onnotificationclose = function(a) {
    var b = a.notification.data,
        c;
    if (b == null ? 0 : (c = b.loggingDirectives) == null ? 0 : c.trackingParams) {
        a = El(b.loggingDirectives.trackingParams);
        c = {
            screenLayer: 8,
            visualElement: a
        };
        if (b.isDismissed) {
            b = Gl(74726);
            let d = Zn();
            fo(d, b, a, 8);
            Xn({
                screenLayer: 8,
                visualElement: b
            });
            (a = W(8)) && zm(d.client, a, b)
        }
        Yn(c)
    }
};
self.onpush = function(a) {
    a.waitUntil(ig("NotificationsDisabled").then(b => {
        if (b) return Promise.resolve();
        if (a.data && a.data.text().length) try {
            return uo(a.data.json())
        } catch (c) {
            return Promise.resolve(c.message)
        }
        return Promise.resolve()
    }));
    a.waitUntil(so())
};
self.onpushsubscriptionchange = function() {
    qo()
};
const Hp = new up,
    Tp = new Pp;
(new Up).init();