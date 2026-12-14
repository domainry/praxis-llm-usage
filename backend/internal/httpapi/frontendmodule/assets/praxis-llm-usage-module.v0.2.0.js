var ey = (n) => {
  throw TypeError(n);
};
var ty = (n, a, o) => a.has(n) || ey("Cannot " + o);
var _t = (n, a, o) => (ty(n, a, "read from private field"), o ? o.call(n) : a.get(n)), ny = (n, a, o) => a.has(n) ? ey("Cannot add the same private member more than once") : a instanceof WeakSet ? a.add(n) : a.set(n, o), Yf = (n, a, o, r) => (ty(n, a, "write to private field"), r ? r.call(n, o) : a.set(n, o), o);
function mC(n, a) {
  for (var o = 0; o < a.length; o++) {
    const r = a[o];
    if (typeof r != "string" && !Array.isArray(r)) {
      for (const s in r)
        if (s !== "default" && !(s in n)) {
          const f = Object.getOwnPropertyDescriptor(r, s);
          f && Object.defineProperty(n, s, f.get ? f : {
            enumerable: !0,
            get: () => r[s]
          });
        }
    }
  }
  return Object.freeze(Object.defineProperty(n, Symbol.toStringTag, { value: "Module" }));
}
function hC(n) {
  return n && n.__esModule && Object.prototype.hasOwnProperty.call(n, "default") ? n.default : n;
}
var Ff = { exports: {} }, No = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ly;
function vC() {
  if (ly) return No;
  ly = 1;
  var n = Symbol.for("react.transitional.element"), a = Symbol.for("react.fragment");
  function o(r, s, f) {
    var d = null;
    if (f !== void 0 && (d = "" + f), s.key !== void 0 && (d = "" + s.key), "key" in s) {
      f = {};
      for (var p in s)
        p !== "key" && (f[p] = s[p]);
    } else f = s;
    return s = f.ref, {
      $$typeof: n,
      type: r,
      key: d,
      ref: s !== void 0 ? s : null,
      props: f
    };
  }
  return No.Fragment = a, No.jsx = o, No.jsxs = o, No;
}
var iy;
function yC() {
  return iy || (iy = 1, Ff.exports = vC()), Ff.exports;
}
var b = yC(), Xf = { exports: {} }, zo = {}, kf = { exports: {} }, $f = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ay;
function SC() {
  return ay || (ay = 1, (function(n) {
    function a(G, Y) {
      var F = G.length;
      G.push(Y);
      e: for (; 0 < F; ) {
        var te = F - 1 >>> 1, ne = G[te];
        if (0 < s(ne, Y))
          G[te] = Y, G[F] = ne, F = te;
        else break e;
      }
    }
    function o(G) {
      return G.length === 0 ? null : G[0];
    }
    function r(G) {
      if (G.length === 0) return null;
      var Y = G[0], F = G.pop();
      if (F !== Y) {
        G[0] = F;
        e: for (var te = 0, ne = G.length, Se = ne >>> 1; te < Se; ) {
          var Ue = 2 * (te + 1) - 1, ke = G[Ue], M = Ue + 1, Q = G[M];
          if (0 > s(ke, F))
            M < ne && 0 > s(Q, ke) ? (G[te] = Q, G[M] = F, te = M) : (G[te] = ke, G[Ue] = F, te = Ue);
          else if (M < ne && 0 > s(Q, F))
            G[te] = Q, G[M] = F, te = M;
          else break e;
        }
      }
      return Y;
    }
    function s(G, Y) {
      var F = G.sortIndex - Y.sortIndex;
      return F !== 0 ? F : G.id - Y.id;
    }
    if (n.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var f = performance;
      n.unstable_now = function() {
        return f.now();
      };
    } else {
      var d = Date, p = d.now();
      n.unstable_now = function() {
        return d.now() - p;
      };
    }
    var m = [], v = [], C = 1, h = null, y = 3, _ = !1, w = !1, E = !1, R = !1, O = typeof setTimeout == "function" ? setTimeout : null, L = typeof clearTimeout == "function" ? clearTimeout : null, N = typeof setImmediate < "u" ? setImmediate : null;
    function j(G) {
      for (var Y = o(v); Y !== null; ) {
        if (Y.callback === null) r(v);
        else if (Y.startTime <= G)
          r(v), Y.sortIndex = Y.expirationTime, a(m, Y);
        else break;
        Y = o(v);
      }
    }
    function D(G) {
      if (E = !1, j(G), !w)
        if (o(m) !== null)
          w = !0, V || (V = !0, le());
        else {
          var Y = o(v);
          Y !== null && de(D, Y.startTime - G);
        }
    }
    var V = !1, B = -1, X = 5, Z = -1;
    function K() {
      return R ? !0 : !(n.unstable_now() - Z < X);
    }
    function ae() {
      if (R = !1, V) {
        var G = n.unstable_now();
        Z = G;
        var Y = !0;
        try {
          e: {
            w = !1, E && (E = !1, L(B), B = -1), _ = !0;
            var F = y;
            try {
              t: {
                for (j(G), h = o(m); h !== null && !(h.expirationTime > G && K()); ) {
                  var te = h.callback;
                  if (typeof te == "function") {
                    h.callback = null, y = h.priorityLevel;
                    var ne = te(
                      h.expirationTime <= G
                    );
                    if (G = n.unstable_now(), typeof ne == "function") {
                      h.callback = ne, j(G), Y = !0;
                      break t;
                    }
                    h === o(m) && r(m), j(G);
                  } else r(m);
                  h = o(m);
                }
                if (h !== null) Y = !0;
                else {
                  var Se = o(v);
                  Se !== null && de(
                    D,
                    Se.startTime - G
                  ), Y = !1;
                }
              }
              break e;
            } finally {
              h = null, y = F, _ = !1;
            }
            Y = void 0;
          }
        } finally {
          Y ? le() : V = !1;
        }
      }
    }
    var le;
    if (typeof N == "function")
      le = function() {
        N(ae);
      };
    else if (typeof MessageChannel < "u") {
      var ce = new MessageChannel(), fe = ce.port2;
      ce.port1.onmessage = ae, le = function() {
        fe.postMessage(null);
      };
    } else
      le = function() {
        O(ae, 0);
      };
    function de(G, Y) {
      B = O(function() {
        G(n.unstable_now());
      }, Y);
    }
    n.unstable_IdlePriority = 5, n.unstable_ImmediatePriority = 1, n.unstable_LowPriority = 4, n.unstable_NormalPriority = 3, n.unstable_Profiling = null, n.unstable_UserBlockingPriority = 2, n.unstable_cancelCallback = function(G) {
      G.callback = null;
    }, n.unstable_forceFrameRate = function(G) {
      0 > G || 125 < G ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : X = 0 < G ? Math.floor(1e3 / G) : 5;
    }, n.unstable_getCurrentPriorityLevel = function() {
      return y;
    }, n.unstable_next = function(G) {
      switch (y) {
        case 1:
        case 2:
        case 3:
          var Y = 3;
          break;
        default:
          Y = y;
      }
      var F = y;
      y = Y;
      try {
        return G();
      } finally {
        y = F;
      }
    }, n.unstable_requestPaint = function() {
      R = !0;
    }, n.unstable_runWithPriority = function(G, Y) {
      switch (G) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          G = 3;
      }
      var F = y;
      y = G;
      try {
        return Y();
      } finally {
        y = F;
      }
    }, n.unstable_scheduleCallback = function(G, Y, F) {
      var te = n.unstable_now();
      switch (typeof F == "object" && F !== null ? (F = F.delay, F = typeof F == "number" && 0 < F ? te + F : te) : F = te, G) {
        case 1:
          var ne = -1;
          break;
        case 2:
          ne = 250;
          break;
        case 5:
          ne = 1073741823;
          break;
        case 4:
          ne = 1e4;
          break;
        default:
          ne = 5e3;
      }
      return ne = F + ne, G = {
        id: C++,
        callback: Y,
        priorityLevel: G,
        startTime: F,
        expirationTime: ne,
        sortIndex: -1
      }, F > te ? (G.sortIndex = F, a(v, G), o(m) === null && G === o(v) && (E ? (L(B), B = -1) : E = !0, de(D, F - te))) : (G.sortIndex = ne, a(m, G), w || _ || (w = !0, V || (V = !0, le()))), G;
    }, n.unstable_shouldYield = K, n.unstable_wrapCallback = function(G) {
      var Y = y;
      return function() {
        var F = y;
        y = Y;
        try {
          return G.apply(this, arguments);
        } finally {
          y = F;
        }
      };
    };
  })($f)), $f;
}
var oy;
function xC() {
  return oy || (oy = 1, kf.exports = SC()), kf.exports;
}
var Qf = { exports: {} }, ve = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ry;
function bC() {
  if (ry) return ve;
  ry = 1;
  var n = Symbol.for("react.transitional.element"), a = Symbol.for("react.portal"), o = Symbol.for("react.fragment"), r = Symbol.for("react.strict_mode"), s = Symbol.for("react.profiler"), f = Symbol.for("react.consumer"), d = Symbol.for("react.context"), p = Symbol.for("react.forward_ref"), m = Symbol.for("react.suspense"), v = Symbol.for("react.memo"), C = Symbol.for("react.lazy"), h = Symbol.for("react.activity"), y = Symbol.for("react.view_transition"), _ = Symbol.iterator;
  function w(M) {
    return M === null || typeof M != "object" ? null : (M = _ && M[_] || M["@@iterator"], typeof M == "function" ? M : null);
  }
  var E = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, R = Object.assign, O = {};
  function L(M, Q, ie) {
    this.props = M, this.context = Q, this.refs = O, this.updater = ie || E;
  }
  L.prototype.isReactComponent = {}, L.prototype.setState = function(M, Q) {
    if (typeof M != "object" && typeof M != "function" && M != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, M, Q, "setState");
  }, L.prototype.forceUpdate = function(M) {
    this.updater.enqueueForceUpdate(this, M, "forceUpdate");
  };
  function N() {
  }
  N.prototype = L.prototype;
  function j(M, Q, ie) {
    this.props = M, this.context = Q, this.refs = O, this.updater = ie || E;
  }
  var D = j.prototype = new N();
  D.constructor = j, R(D, L.prototype), D.isPureReactComponent = !0;
  var V = Array.isArray;
  function B() {
  }
  var X = { H: null, A: null, T: null, S: null }, Z = Object.prototype.hasOwnProperty;
  function K(M, Q, ie) {
    var oe = ie.ref;
    return {
      $$typeof: n,
      type: M,
      key: Q,
      ref: oe !== void 0 ? oe : null,
      props: ie
    };
  }
  function ae(M, Q) {
    return K(M.type, Q, M.props);
  }
  function le(M) {
    return typeof M == "object" && M !== null && M.$$typeof === n;
  }
  function ce(M) {
    var Q = { "=": "=0", ":": "=2" };
    return "$" + M.replace(/[=:]/g, function(ie) {
      return Q[ie];
    });
  }
  var fe = /\/+/g;
  function de(M, Q) {
    return typeof M == "object" && M !== null && M.key != null ? ce("" + M.key) : Q.toString(36);
  }
  function G(M) {
    switch (M.status) {
      case "fulfilled":
        return M.value;
      case "rejected":
        throw M.reason;
      default:
        switch (typeof M.status == "string" ? M.then(B, B) : (M.status = "pending", M.then(
          function(Q) {
            M.status === "pending" && (M.status = "fulfilled", M.value = Q);
          },
          function(Q) {
            M.status === "pending" && (M.status = "rejected", M.reason = Q);
          }
        )), M.status) {
          case "fulfilled":
            return M.value;
          case "rejected":
            throw M.reason;
        }
    }
    throw M;
  }
  function Y(M, Q, ie, oe, xe) {
    var be = typeof M;
    (be === "undefined" || be === "boolean") && (M = null);
    var ee = !1;
    if (M === null) ee = !0;
    else
      switch (be) {
        case "bigint":
        case "string":
        case "number":
          ee = !0;
          break;
        case "object":
          switch (M.$$typeof) {
            case n:
            case a:
              ee = !0;
              break;
            case C:
              return ee = M._init, Y(
                ee(M._payload),
                Q,
                ie,
                oe,
                xe
              );
          }
      }
    if (ee)
      return xe = xe(M), ee = oe === "" ? "." + de(M, 0) : oe, V(xe) ? (ie = "", ee != null && (ie = ee.replace(fe, "$&/") + "/"), Y(xe, Q, ie, "", function(ye) {
        return ye;
      })) : xe != null && (le(xe) && (xe = ae(
        xe,
        ie + (xe.key == null || M && M.key === xe.key ? "" : ("" + xe.key).replace(
          fe,
          "$&/"
        ) + "/") + ee
      )), Q.push(xe)), 1;
    ee = 0;
    var J = oe === "" ? "." : oe + ":";
    if (V(M))
      for (var re = 0; re < M.length; re++)
        oe = M[re], be = J + de(oe, re), ee += Y(
          oe,
          Q,
          ie,
          be,
          xe
        );
    else if (re = w(M), typeof re == "function")
      for (M = re.call(M), re = 0; !(oe = M.next()).done; )
        oe = oe.value, be = J + de(oe, re++), ee += Y(
          oe,
          Q,
          ie,
          be,
          xe
        );
    else if (be === "object") {
      if (typeof M.then == "function")
        return Y(
          G(M),
          Q,
          ie,
          oe,
          xe
        );
      throw Q = String(M), Error(
        "Objects are not valid as a React child (found: " + (Q === "[object Object]" ? "object with keys {" + Object.keys(M).join(", ") + "}" : Q) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return ee;
  }
  function F(M, Q, ie) {
    if (M == null) return M;
    var oe = [], xe = 0;
    return Y(M, oe, "", "", function(be) {
      return Q.call(ie, be, xe++);
    }), oe;
  }
  function te(M) {
    if (M._status === -1) {
      var Q = M._result, ie = Q();
      ie.then(
        function(oe) {
          (M._status === 0 || M._status === -1) && (M._status = 1, M._result = oe, ie.status === void 0 && (ie.status = "fulfilled", ie.value = oe));
        },
        function(oe) {
          (M._status === 0 || M._status === -1) && (M._status = 2, M._result = oe, ie.status === void 0 && (ie.status = "rejected", ie.reason = oe));
        }
      ), M._status === -1 && (M._status = 0, M._result = ie);
    }
    if (M._status === 1) return M._result.default;
    throw M._result;
  }
  var ne = typeof reportError == "function" ? reportError : function(M) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var Q = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof M == "object" && M !== null && typeof M.message == "string" ? String(M.message) : String(M),
        error: M
      });
      if (!window.dispatchEvent(Q)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", M);
      return;
    }
    console.error(M);
  };
  function Se(M) {
    var Q = X.T, ie = {};
    ie.types = Q !== null ? Q.types : null, X.T = ie;
    try {
      var oe = M(), xe = X.S;
      xe !== null && xe(ie, oe), typeof oe == "object" && oe !== null && typeof oe.then == "function" && oe.then(B, ne);
    } catch (be) {
      ne(be);
    } finally {
      Q !== null && ie.types !== null && (Q.types = ie.types), X.T = Q;
    }
  }
  function Ue(M) {
    var Q = X.T;
    if (Q !== null) {
      var ie = Q.types;
      ie === null ? Q.types = [M] : ie.indexOf(M) === -1 && ie.push(M);
    } else Se(Ue.bind(null, M));
  }
  var ke = {
    map: F,
    forEach: function(M, Q, ie) {
      F(
        M,
        function() {
          Q.apply(this, arguments);
        },
        ie
      );
    },
    count: function(M) {
      var Q = 0;
      return F(M, function() {
        Q++;
      }), Q;
    },
    toArray: function(M) {
      return F(M, function(Q) {
        return Q;
      }) || [];
    },
    only: function(M) {
      if (!le(M))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return M;
    }
  };
  return ve.Activity = h, ve.Children = ke, ve.Component = L, ve.Fragment = o, ve.Profiler = s, ve.PureComponent = j, ve.StrictMode = r, ve.Suspense = m, ve.ViewTransition = y, ve.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = X, ve.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(M) {
      return X.H.useMemoCache(M);
    }
  }, ve.addTransitionType = Ue, ve.cache = function(M) {
    return function() {
      return M.apply(null, arguments);
    };
  }, ve.cacheSignal = function() {
    return null;
  }, ve.cloneElement = function(M, Q, ie) {
    if (M == null)
      throw Error(
        "The argument must be a React element, but you passed " + M + "."
      );
    var oe = R({}, M.props), xe = M.key;
    if (Q != null)
      for (be in Q.key !== void 0 && (xe = "" + Q.key), Q)
        !Z.call(Q, be) || be === "key" || be === "__self" || be === "__source" || be === "ref" && Q.ref === void 0 || (oe[be] = Q[be]);
    var be = arguments.length - 2;
    if (be === 1) oe.children = ie;
    else if (1 < be) {
      for (var ee = Array(be), J = 0; J < be; J++)
        ee[J] = arguments[J + 2];
      oe.children = ee;
    }
    return K(M.type, xe, oe);
  }, ve.createContext = function(M) {
    return M = {
      $$typeof: d,
      _currentValue: M,
      _currentValue2: M,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, M.Provider = M, M.Consumer = {
      $$typeof: f,
      _context: M
    }, M;
  }, ve.createElement = function(M, Q, ie) {
    var oe, xe = {}, be = null;
    if (Q != null)
      for (oe in Q.key !== void 0 && (be = "" + Q.key), Q)
        Z.call(Q, oe) && oe !== "key" && oe !== "__self" && oe !== "__source" && (xe[oe] = Q[oe]);
    var ee = arguments.length - 2;
    if (ee === 1) xe.children = ie;
    else if (1 < ee) {
      for (var J = Array(ee), re = 0; re < ee; re++)
        J[re] = arguments[re + 2];
      xe.children = J;
    }
    if (M && M.defaultProps)
      for (oe in ee = M.defaultProps, ee)
        xe[oe] === void 0 && (xe[oe] = ee[oe]);
    return K(M, be, xe);
  }, ve.createRef = function() {
    return { current: null };
  }, ve.forwardRef = function(M) {
    return { $$typeof: p, render: M };
  }, ve.isValidElement = le, ve.lazy = function(M) {
    return {
      $$typeof: C,
      _payload: { _status: -1, _result: M },
      _init: te
    };
  }, ve.memo = function(M, Q) {
    return {
      $$typeof: v,
      type: M,
      compare: Q === void 0 ? null : Q
    };
  }, ve.startTransition = Se, ve.unstable_useCacheRefresh = function() {
    return X.H.useCacheRefresh();
  }, ve.use = function(M) {
    return X.H.use(M);
  }, ve.useActionState = function(M, Q, ie) {
    return X.H.useActionState(M, Q, ie);
  }, ve.useCallback = function(M, Q) {
    return X.H.useCallback(M, Q);
  }, ve.useContext = function(M) {
    return X.H.useContext(M);
  }, ve.useDebugValue = function() {
  }, ve.useDeferredValue = function(M, Q) {
    return X.H.useDeferredValue(M, Q);
  }, ve.useEffect = function(M, Q) {
    return X.H.useEffect(M, Q);
  }, ve.useEffectEvent = function(M) {
    return X.H.useEffectEvent(M);
  }, ve.useId = function() {
    return X.H.useId();
  }, ve.useImperativeHandle = function(M, Q, ie) {
    return X.H.useImperativeHandle(M, Q, ie);
  }, ve.useInsertionEffect = function(M, Q) {
    return X.H.useInsertionEffect(M, Q);
  }, ve.useLayoutEffect = function(M, Q) {
    return X.H.useLayoutEffect(M, Q);
  }, ve.useMemo = function(M, Q) {
    return X.H.useMemo(M, Q);
  }, ve.useOptimistic = function(M, Q) {
    return X.H.useOptimistic(M, Q);
  }, ve.useReducer = function(M, Q, ie) {
    return X.H.useReducer(M, Q, ie);
  }, ve.useRef = function(M) {
    return X.H.useRef(M);
  }, ve.useState = function(M) {
    return X.H.useState(M);
  }, ve.useSyncExternalStore = function(M, Q, ie) {
    return X.H.useSyncExternalStore(
      M,
      Q,
      ie
    );
  }, ve.useTransition = function() {
    return X.H.useTransition();
  }, ve.version = "19.3.1", ve;
}
var uy;
function Id() {
  return uy || (uy = 1, Qf.exports = bC()), Qf.exports;
}
var Zf = { exports: {} }, wt = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var cy;
function CC() {
  if (cy) return wt;
  cy = 1;
  var n = Id();
  function a(C) {
    var h = "https://react.dev/errors/" + C;
    if (1 < arguments.length) {
      h += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var y = 2; y < arguments.length; y++)
        h += "&args[]=" + encodeURIComponent(arguments[y]);
    }
    return "Minified React error #" + C + "; visit " + h + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function o() {
  }
  var r = {
    d: {
      f: o,
      r: function() {
        throw Error(a(522));
      },
      D: o,
      C: o,
      L: o,
      m: o,
      X: o,
      S: o,
      M: o
    },
    p: 0,
    findDOMNode: null
  }, s = Symbol.for("react.portal"), f = Symbol.for("react.recoverable"), d = Symbol.for("react.optimistic_key");
  function p(C, h, y) {
    var _ = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: s,
      key: _ == null ? null : _ === d ? d : "" + _,
      children: C,
      containerInfo: h,
      implementation: y
    };
  }
  var m = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function v(C, h) {
    if (C === "font") return "";
    if (typeof h == "string")
      return h === "use-credentials" ? h : "";
  }
  return wt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = r, wt.browser = function(C) {
    return { $$typeof: f, _reason: C };
  }, wt.createPortal = function(C, h) {
    var y = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!h || h.nodeType !== 1 && h.nodeType !== 9 && h.nodeType !== 11)
      throw Error(a(299));
    return p(C, h, null, y);
  }, wt.flushSync = function(C) {
    var h = m.T, y = r.p;
    try {
      if (m.T = null, r.p = 2, C) return C();
    } finally {
      m.T = h, r.p = y, r.d.f();
    }
  }, wt.preconnect = function(C, h) {
    typeof C == "string" && (h ? (h = h.crossOrigin, h = typeof h == "string" ? h === "use-credentials" ? h : "" : void 0) : h = null, r.d.C(C, h));
  }, wt.prefetchDNS = function(C) {
    typeof C == "string" && r.d.D(C);
  }, wt.preinit = function(C, h) {
    if (typeof C == "string" && h && typeof h.as == "string") {
      var y = h.as, _ = v(y, h.crossOrigin), w = typeof h.integrity == "string" ? h.integrity : void 0, E = typeof h.fetchPriority == "string" ? h.fetchPriority : void 0;
      y === "style" ? r.d.S(
        C,
        typeof h.precedence == "string" ? h.precedence : void 0,
        {
          crossOrigin: _,
          integrity: w,
          fetchPriority: E
        }
      ) : y === "script" && r.d.X(C, {
        crossOrigin: _,
        integrity: w,
        fetchPriority: E,
        nonce: typeof h.nonce == "string" ? h.nonce : void 0
      });
    }
  }, wt.preinitModule = function(C, h) {
    if (typeof C == "string")
      if (typeof h == "object" && h !== null) {
        if (h.as == null || h.as === "script") {
          var y = v(
            h.as,
            h.crossOrigin
          );
          r.d.M(C, {
            crossOrigin: y,
            integrity: typeof h.integrity == "string" ? h.integrity : void 0,
            nonce: typeof h.nonce == "string" ? h.nonce : void 0,
            fetchPriority: typeof h.fetchPriority == "string" ? h.fetchPriority : void 0
          });
        }
      } else h == null && r.d.M(C);
  }, wt.preload = function(C, h) {
    if (typeof C == "string" && typeof h == "object" && h !== null && typeof h.as == "string") {
      var y = h.as, _ = v(y, h.crossOrigin);
      r.d.L(C, y, {
        crossOrigin: _,
        integrity: typeof h.integrity == "string" ? h.integrity : void 0,
        nonce: typeof h.nonce == "string" ? h.nonce : void 0,
        type: typeof h.type == "string" ? h.type : void 0,
        fetchPriority: typeof h.fetchPriority == "string" ? h.fetchPriority : void 0,
        referrerPolicy: typeof h.referrerPolicy == "string" ? h.referrerPolicy : void 0,
        imageSrcSet: typeof h.imageSrcSet == "string" ? h.imageSrcSet : void 0,
        imageSizes: typeof h.imageSizes == "string" ? h.imageSizes : void 0,
        media: typeof h.media == "string" ? h.media : void 0
      });
    }
  }, wt.preloadModule = function(C, h) {
    if (typeof C == "string")
      if (h) {
        var y = v(h.as, h.crossOrigin);
        r.d.m(C, {
          as: typeof h.as == "string" && h.as !== "script" ? h.as : void 0,
          crossOrigin: y,
          integrity: typeof h.integrity == "string" ? h.integrity : void 0,
          nonce: typeof h.nonce == "string" ? h.nonce : void 0,
          fetchPriority: typeof h.fetchPriority == "string" ? h.fetchPriority : void 0
        });
      } else r.d.m(C);
  }, wt.requestFormReset = function(C) {
    r.d.r(C);
  }, wt.unstable_batchedUpdates = function(C, h) {
    return C(h);
  }, wt.useFormState = function(C, h, y) {
    return m.H.useFormState(C, h, y);
  }, wt.useFormStatus = function() {
    return m.H.useHostTransitionStatus();
  }, wt.version = "19.3.1", wt;
}
var sy;
function Zy() {
  if (sy) return Zf.exports;
  sy = 1;
  function n() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
      } catch (a) {
        console.error(a);
      }
  }
  return n(), Zf.exports = CC(), Zf.exports;
}
/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var fy;
function _C() {
  if (fy) return zo;
  fy = 1;
  var n = xC(), a = Id(), o = Zy();
  function r(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var l = 2; l < arguments.length; l++)
        t += "&args[]=" + encodeURIComponent(arguments[l]);
    }
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function s(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function f(e) {
    for (var t = e, l = t; l && !l.alternate; )
      t = l, (t.flags & 4098) !== 0 && (e = t.return), l = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? e : null;
  }
  function d(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function p(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function m(e) {
    if (f(e) !== e)
      throw Error(r(188));
  }
  function v(e) {
    var t = e.alternate;
    if (!t) {
      if (t = f(e), t === null) throw Error(r(188));
      return t !== e ? null : e;
    }
    for (var l = e, i = t; ; ) {
      var u = l.return;
      if (u === null) break;
      var c = u.alternate;
      if (c === null) {
        if (i = u.return, i !== null) {
          l = i;
          continue;
        }
        break;
      }
      if (u.child === c.child) {
        for (c = u.child; c; ) {
          if (c === l) return m(u), e;
          if (c === i) return m(u), t;
          c = c.sibling;
        }
        throw Error(r(188));
      }
      if (l.return !== i.return) l = u, i = c;
      else {
        for (var g = !1, S = u.child; S; ) {
          if (S === l) {
            g = !0, l = u, i = c;
            break;
          }
          if (S === i) {
            g = !0, i = u, l = c;
            break;
          }
          S = S.sibling;
        }
        if (!g) {
          for (S = c.child; S; ) {
            if (S === l) {
              g = !0, l = c, i = u;
              break;
            }
            if (S === i) {
              g = !0, i = c, l = u;
              break;
            }
            S = S.sibling;
          }
          if (!g) throw Error(r(189));
        }
      }
      if (l.alternate !== i) throw Error(r(190));
    }
    if (l.tag !== 3) throw Error(r(188));
    return l.stateNode.current === l ? e : t;
  }
  function C(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = C(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  function h(e, t, l, i, u, c) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && l(e, i, u, c) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && h(
        e.child,
        t,
        l,
        i,
        u,
        c
      ))
        return !0;
      e = e.sibling;
    }
    return !1;
  }
  function y(e) {
    for (e = e.return; e !== null; ) {
      if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
      e = e.return;
    }
    return null;
  }
  function _(e) {
    var t = !1;
    for (e = e.return; e !== null && (e.tag === 4 && (t = !0), !(e.tag === 3 || e.tag === 5 || e.tag === 27)); )
      e = e.return;
    return t;
  }
  function w(e) {
    var t = [null, null], l = y(e);
    return l === null || E(
      t,
      e,
      l.child,
      { foundSelf: !1 }
    ), t;
  }
  function E(e, t, l, i) {
    for (; l !== null; ) {
      if (l === t) i.foundSelf = !0;
      else if (l.tag === 5 || l.tag === 27 || l.tag === 6) {
        if (i.foundSelf) return e[1] = l, !0;
        e[0] = l;
      } else if ((l.tag !== 22 || l.memoizedState === null) && E(
        e,
        t,
        l.child,
        i
      ))
        return !0;
      l = l.sibling;
    }
    return !1;
  }
  function R(e) {
    switch (e.tag) {
      case 5:
      case 27:
      case 6:
        return e.stateNode;
      case 3:
        return e.stateNode.containerInfo;
      default:
        throw Error(r(559));
    }
  }
  var O = null, L = null;
  function N(e, t, l) {
    return e === l ? !0 : e === t ? (O = e, !0) : !1;
  }
  function j(e, t, l) {
    return e === l ? (L = e, !1) : e === t ? (L !== null && (O = e), !0) : !1;
  }
  function D(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function V(e, t, l) {
    for (var i = 0, u = e; u; u = l(u)) i++;
    u = 0;
    for (var c = t; c; c = l(c)) u++;
    for (; 0 < i - u; ) e = l(e), i--;
    for (; 0 < u - i; ) t = l(t), u--;
    for (; i--; ) {
      if (e === t || t !== null && e === t.alternate)
        return e;
      e = l(e), t = l(t);
    }
    return null;
  }
  var B = Object.assign, X = Symbol.for("react.element"), Z = Symbol.for("react.transitional.element"), K = Symbol.for("react.portal"), ae = Symbol.for("react.fragment"), le = Symbol.for("react.strict_mode"), ce = Symbol.for("react.profiler"), fe = Symbol.for("react.consumer"), de = Symbol.for("react.context"), G = Symbol.for("react.forward_ref"), Y = Symbol.for("react.suspense"), F = Symbol.for("react.suspense_list"), te = Symbol.for("react.memo"), ne = Symbol.for("react.lazy"), Se = Symbol.for("react.activity"), Ue = Symbol.for("react.legacy_hidden"), ke = Symbol.for("react.memo_cache_sentinel"), M = Symbol.for("react.view_transition"), Q = Symbol.for("react.recoverable"), ie = Symbol.iterator;
  function oe(e) {
    return e === null || typeof e != "object" ? null : (e = ie && e[ie] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var xe = Symbol.for("react.client.reference");
  function be(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === xe ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case ae:
        return "Fragment";
      case ce:
        return "Profiler";
      case le:
        return "StrictMode";
      case Y:
        return "Suspense";
      case F:
        return "SuspenseList";
      case Se:
        return "Activity";
      case M:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case K:
          return "Portal";
        case de:
          return e.displayName || "Context";
        case fe:
          return (e._context.displayName || "Context") + ".Consumer";
        case G:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case te:
          return t = e.displayName || null, t !== null ? t : be(e.type) || "Memo";
        case ne:
          t = e._payload, e = e._init;
          try {
            return be(e(t));
          } catch {
          }
      }
    return null;
  }
  var ee = Array.isArray, J = a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, re = o.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ye = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Ee = [], Oe = -1;
  function dt(e) {
    return { current: e };
  }
  function $e(e) {
    0 > Oe || (e.current = Ee[Oe], Ee[Oe] = null, Oe--);
  }
  function Ne(e, t) {
    Oe++, Ee[Oe] = e.current, e.current = t;
  }
  var en = dt(null), ni = dt(null), _n = dt(null), Fn = dt(null);
  function $o(e, t) {
    switch (Ne(_n, t), Ne(ni, e), Ne(en, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? cv(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = cv(t), e = sv(t, e);
        else
          switch (e) {
            case "svg":
              e = 1;
              break;
            case "math":
              e = 2;
              break;
            default:
              e = 0;
          }
    }
    $e(en), Ne(en, e);
  }
  function zi() {
    $e(en), $e(ni), $e(_n);
  }
  function cc(e) {
    var t = e.memoizedState;
    t !== null && (xa._currentValue = t.memoizedState, Ne(Fn, e)), t = en.current;
    var l = sv(t, e.type);
    t !== l && (Ne(ni, e), Ne(en, l));
  }
  function Qo(e) {
    ni.current === e && ($e(en), $e(ni)), Fn.current === e && ($e(Fn), xa._currentValue = ye);
  }
  var sc, Dg;
  function Sl(e) {
    if (sc === void 0)
      try {
        throw Error();
      } catch (l) {
        var t = l.stack.trim().match(/\n( *(at )?)/);
        sc = t && t[1] || "", Dg = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + sc + e + Dg;
  }
  var fc = !1;
  function dc(e, t) {
    if (!e || fc) return "";
    fc = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var i = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var $ = function() {
                throw Error();
              };
              if (Object.defineProperty($.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct($, []);
                } catch (W) {
                  var z = W;
                }
                Reflect.construct(e, [], $);
              } else {
                try {
                  $.call();
                } catch (W) {
                  z = W;
                }
                $ = !1;
                try {
                  var P = Object.getOwnPropertyDescriptor(
                    e.prototype,
                    "props"
                  );
                  Object.defineProperty(e.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), $ = !0, new e();
                } finally {
                  $ && (P !== void 0 ? Object.defineProperty(e.prototype, "props", P) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (W) {
                z = W;
              }
              ($ = e()) && typeof $.catch == "function" && $.catch(function() {
              });
            }
          } catch (W) {
            if (W && z && typeof W.stack == "string")
              return [W.stack, z.stack];
          }
          return [null, null];
        }
      };
      i.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var u = Object.getOwnPropertyDescriptor(
        i.DetermineComponentFrameRoot,
        "name"
      );
      u && u.configurable && Object.defineProperty(
        i.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var c = i.DetermineComponentFrameRoot(), g = c[0], S = c[1];
      if (g && S) {
        var T = g.split(`
`), H = S.split(`
`);
        for (u = i = 0; i < T.length && !T[i].includes("DetermineComponentFrameRoot"); )
          i++;
        for (; u < H.length && !H[u].includes(
          "DetermineComponentFrameRoot"
        ); )
          u++;
        if (i === T.length || u === H.length)
          for (i = T.length - 1, u = H.length - 1; 1 <= i && 0 <= u && T[i] !== H[u]; )
            u--;
        for (; 1 <= i && 0 <= u; i--, u--)
          if (T[i] !== H[u]) {
            if (i !== 1 || u !== 1)
              do
                if (i--, u--, 0 > u || T[i] !== H[u]) {
                  var q = `
` + T[i].replace(" at new ", " at ");
                  return e.displayName && q.includes("<anonymous>") && (q = q.replace("<anonymous>", e.displayName)), q;
                }
              while (1 <= i && 0 <= u);
            break;
          }
      }
    } finally {
      fc = !1, Error.prepareStackTrace = l;
    }
    return (l = e ? e.displayName || e.name : "") ? Sl(l) : "";
  }
  function Sx(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return Sl(e.type);
      case 16:
        return Sl("Lazy");
      case 13:
        return e.child !== t && t !== null ? Sl("Suspense Fallback") : Sl("Suspense");
      case 19:
        return Sl("SuspenseList");
      case 0:
      case 15:
        return dc(e.type, !1);
      case 11:
        return dc(e.type.render, !1);
      case 1:
        return dc(e.type, !0);
      case 31:
        return Sl("Activity");
      case 30:
        return Sl("ViewTransition");
      default:
        return "";
    }
  }
  function Mg(e) {
    try {
      var t = "", l = null;
      do
        t += Sx(e, l), l = e, e = e.return;
      while (e);
      return t;
    } catch (i) {
      return `
Error generating stack: ` + i.message + `
` + i.stack;
    }
  }
  var gc = Object.prototype.hasOwnProperty, pc = n.unstable_scheduleCallback, mc = n.unstable_cancelCallback, xx = n.unstable_shouldYield, bx = n.unstable_requestPaint, It = n.unstable_now, Cx = n.unstable_getCurrentPriorityLevel, Ng = n.unstable_ImmediatePriority, zg = n.unstable_UserBlockingPriority, Zo = n.unstable_NormalPriority, _x = n.unstable_LowPriority, jg = n.unstable_IdlePriority, wx = n.log, Ex = n.unstable_setDisableYieldValue, Va = null, Pt = null;
  function xl(e) {
    if (typeof wx == "function" && Ex(e), Pt && typeof Pt.setStrictMode == "function")
      try {
        Pt.setStrictMode(Va, e);
      } catch {
      }
  }
  var qt = Math.clz32 ? Math.clz32 : Ox, Rx = Math.log, Tx = Math.LN2;
  function Ox(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Rx(e) / Tx | 0) | 0;
  }
  var Ko = 256, Jo = 262144, Wo = 4194304;
  function li(e) {
    var t = e & 42;
    if (t !== 0) return t;
    switch (e & -e) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return e & -e;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return e & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return e;
    }
  }
  function er(e, t, l) {
    var i = e.pendingLanes;
    if (i === 0) return 0;
    var u = 0, c = e.suspendedLanes, g = e.pingedLanes;
    e = e.warmLanes;
    var S = i & 134217727;
    return S !== 0 ? (i = S & ~c, i !== 0 ? u = li(i) : (g &= S, g !== 0 ? u = li(g) : l || (l = S & ~e, l !== 0 && (u = li(l))))) : (S = i & ~c, S !== 0 ? u = li(S) : g !== 0 ? u = li(g) : l || (l = i & ~e, l !== 0 && (u = li(l)))), u === 0 ? 0 : t !== 0 && t !== u && (t & c) === 0 && (c = u & -u, l = t & -t, c >= l || c === 32 && (l & 4194048) !== 0) ? t : u;
  }
  function Ba(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function Ug(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var l = e.entangledLanes;
    if (l !== 0)
      for (e = e.entanglements, l &= t; 0 < l; ) {
        var i = 31 - qt(l), u = 1 << i;
        t |= e[i], l &= ~u;
      }
    return t;
  }
  function Ax(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return t + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function Hg() {
    var e = Wo;
    return Wo <<= 1, (Wo & 62914560) === 0 && (Wo = 4194304), e;
  }
  function hc(e) {
    for (var t = [], l = 0; 31 > l; l++) t.push(e);
    return t;
  }
  function Ia(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function Dx(e, t, l, i, u, c) {
    var g = e.pendingLanes;
    e.pendingLanes = l, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= l, e.entangledLanes &= l, e.errorRecoveryDisabledLanes &= l, e.shellSuspendCounter = 0;
    var S = e.entanglements, T = e.expirationTimes, H = e.hiddenUpdates;
    for (l = g & ~l; 0 < l; ) {
      var q = 31 - qt(l), $ = 1 << q;
      S[q] = 0, T[q] = -1;
      var z = H[q];
      if (z !== null)
        for (H[q] = null, q = 0; q < z.length; q++) {
          var P = z[q];
          P !== null && (P.lane &= -536870913);
        }
      l &= ~$;
    }
    i !== 0 && Lg(e, i, 0), c !== 0 && u === 0 && e.tag !== 0 && (e.suspendedLanes |= c & ~(g & ~t));
  }
  function Lg(e, t, l) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var i = 31 - qt(t);
    e.entangledLanes |= t, e.entanglements[i] = e.entanglements[i] | 1073741824 | l & 261930;
  }
  function Vg(e, t) {
    var l = e.entangledLanes |= t;
    for (e = e.entanglements; l; ) {
      var i = 31 - qt(l), u = 1 << i;
      u & t | e[i] & t && (e[i] |= t), l &= ~u;
    }
  }
  function Bg(e, t) {
    var l = t & -t;
    return l = (l & 42) !== 0 ? 1 : vc(l), (l & (e.suspendedLanes | t)) !== 0 ? 0 : l;
  }
  function vc(e) {
    switch (e) {
      case 2:
        e = 1;
        break;
      case 8:
        e = 4;
        break;
      case 32:
        e = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        e = 128;
        break;
      case 268435456:
        e = 134217728;
        break;
      default:
        e = 0;
    }
    return e;
  }
  function yc(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Ig() {
    var e = re.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : kv(e.type));
  }
  function Pg(e, t) {
    var l = re.p;
    try {
      return re.p = e, t();
    } finally {
      re.p = l;
    }
  }
  var Xn = Math.random().toString(36).slice(2), vt = "__reactFiber$" + Xn, Mt = "__reactProps$" + Xn, ji = "__reactContainer$" + Xn, qg = "__reactEvents$" + Xn, Mx = "__reactListeners$" + Xn, Nx = "__reactHandles$" + Xn, Gg = "__reactResources$" + Xn, Pa = "__reactMarker$" + Xn, tr = "__reactLoad$" + Xn;
  function nr(e) {
    delete e[vt], delete e[Mt], delete e[Mx], delete e[Nx];
  }
  function ii(e) {
    var t;
    if (t = e[vt]) return t;
    for (var l = e.parentNode; l; ) {
      if (t = l[ji] || l[vt]) {
        if (l = t.alternate, t.child !== null || l !== null && l.child !== null)
          for (e = Tv(e); e !== null; ) {
            if (l = e[vt]) return l;
            e = Tv(e);
          }
        return t;
      }
      e = l, l = e.parentNode;
    }
    return null;
  }
  function Ui(e) {
    if (e = e[vt] || e[ji]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function qa(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(r(33));
  }
  function Hi(e) {
    var t = e[Gg];
    return t || (t = e[Gg] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function gt(e) {
    e[Pa] = !0;
  }
  function Yg(e) {
    e[tr] = void 0;
  }
  var Fg = /* @__PURE__ */ new Set(), Xg = {};
  function ai(e, t) {
    Li(e, t), Li(e + "Capture", t);
  }
  function Li(e, t) {
    for (Xg[e] = t, e = 0; e < t.length; e++)
      Fg.add(t[e]);
  }
  var zx = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), kg = {}, $g = {};
  function jx(e) {
    return gc.call($g, e) ? !0 : gc.call(kg, e) ? !1 : zx.test(e) ? $g[e] = !0 : (kg[e] = !0, !1);
  }
  var ze = !1;
  function Qg() {
    var e = ze;
    return ze = !1, e;
  }
  function lr(e, t, l) {
    if (jx(t))
      if (l === null) e.removeAttribute(t);
      else {
        switch (typeof l) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(t);
            return;
          case "boolean":
            var i = t.toLowerCase().slice(0, 5);
            if (i !== "data-" && i !== "aria-") {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, l);
      }
  }
  function ir(e, t, l) {
    if (l === null) e.removeAttribute(t);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(t);
          return;
      }
      e.setAttribute(t, l);
    }
  }
  function kn(e, t, l, i) {
    if (i === null) e.removeAttribute(l);
    else {
      switch (typeof i) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(l);
          return;
      }
      e.setAttributeNS(t, l, i);
    }
  }
  function Gt(e) {
    switch (typeof e) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function Zg(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function Ux(e, t, l) {
    var i = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof i < "u" && typeof i.get == "function" && typeof i.set == "function") {
      var u = i.get, c = i.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return u.call(this);
        },
        set: function(g) {
          l = "" + g, c.call(this, g);
        }
      }), Object.defineProperty(e, t, {
        enumerable: i.enumerable
      }), {
        getValue: function() {
          return l;
        },
        setValue: function(g) {
          l = "" + g;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[t];
        }
      };
    }
  }
  function Sc(e) {
    if (!e._valueTracker) {
      var t = Zg(e) ? "checked" : "value";
      e._valueTracker = Ux(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function Kg(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var l = t.getValue(), i = "";
    return e && (i = Zg(e) ? e.checked ? "true" : "false" : e.value), e = i, e !== l ? (t.setValue(e), !0) : !1;
  }
  var Hx = /[\n"\\]/g;
  function tn(e) {
    return e.replace(
      Hx,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function xc(e, t, l, i, u, c, g, S) {
    e.name = "", g != null && typeof g != "function" && typeof g != "symbol" && typeof g != "boolean" ? e.type = g : e.removeAttribute("type"), t != null ? g === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Gt(t)) : e.value !== "" + Gt(t) && (e.value = "" + Gt(t)) : g !== "submit" && g !== "reset" || e.removeAttribute("value"), t != null ? g === "number" && e.value == t ? bc(e, Gt(e.value)) : bc(e, Gt(t)) : l != null ? bc(e, Gt(l)) : i != null && e.removeAttribute("value"), u == null && c != null && (e.defaultChecked = !!c), u != null && (e.checked = u && typeof u != "function" && typeof u != "symbol"), S != null && typeof S != "function" && typeof S != "symbol" && typeof S != "boolean" ? e.name = "" + Gt(S) : e.removeAttribute("name");
  }
  function Jg(e, t, l, i, u, c, g, S) {
    if (c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" && (e.type = c), t != null || l != null) {
      if (!(c !== "submit" && c !== "reset" || t != null)) {
        Sc(e);
        return;
      }
      l = l != null ? "" + Gt(l) : "", t = t != null ? "" + Gt(t) : l, S || t === e.value || (e.value = t), e.defaultValue = t;
    }
    i = i ?? u, i = typeof i != "function" && typeof i != "symbol" && !!i, e.checked = S ? e.checked : !!i, e.defaultChecked = !!i, g != null && typeof g != "function" && typeof g != "symbol" && typeof g != "boolean" && (e.name = g), Sc(e);
  }
  function bc(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function Vi(e, t, l, i) {
    if (e = e.options, t) {
      t = {};
      for (var u = 0; u < l.length; u++)
        t["$" + l[u]] = !0;
      for (l = 0; l < e.length; l++)
        u = t.hasOwnProperty("$" + e[l].value), e[l].selected !== u && (e[l].selected = u), u && i && (e[l].defaultSelected = !0);
    } else {
      for (l = "" + Gt(l), t = null, u = 0; u < e.length; u++) {
        if (e[u].value === l) {
          e[u].selected = !0, i && (e[u].defaultSelected = !0);
          return;
        }
        t !== null || e[u].disabled || (t = e[u]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Wg(e, t, l) {
    if (t != null && (t = "" + Gt(t), t !== e.value && (e.value = t), l == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = l != null ? "" + Gt(l) : "";
  }
  function ep(e, t, l, i) {
    if (t == null) {
      if (i != null) {
        if (l != null) throw Error(r(92));
        if (ee(i)) {
          if (1 < i.length) throw Error(r(93));
          i = i[0];
        }
        l = i;
      }
      l == null && (l = ""), t = l;
    }
    l = Gt(t), e.defaultValue = l, i = e.textContent, i === l && i !== "" && i !== null && (e.value = i), Sc(e);
  }
  function Bi(e, t) {
    if (t) {
      var l = e.firstChild;
      if (l && l === e.lastChild && l.nodeType === 3) {
        l.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Lx = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function tp(e, t, l) {
    var i = t.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? i ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : i ? e.setProperty(t, l) : typeof l != "number" || l === 0 || Lx.has(t) ? t === "float" ? e.cssFloat = l : e[t] = ("" + l).trim() : e[t] = l + "px";
  }
  function np(e, t, l) {
    if (t != null && typeof t != "object")
      throw Error(r(62));
    if (e = e.style, l != null) {
      for (var i in l)
        !l.hasOwnProperty(i) || t != null && t.hasOwnProperty(i) || (i.indexOf("--") === 0 ? e.setProperty(i, "") : i === "float" ? e.cssFloat = "" : e[i] = "", ze = !0);
      for (var u in t)
        i = t[u], t.hasOwnProperty(u) && l[u] !== i && (tp(e, u, i), ze = !0);
    } else
      for (var c in t)
        t.hasOwnProperty(c) && tp(e, c, t[c]);
  }
  function Cc(e) {
    if (e.indexOf("-") === -1) return !1;
    switch (e) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var Vx = /* @__PURE__ */ new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["maskType", "mask-type"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"]
  ]), Bx = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function ar(e) {
    return Bx.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function wn() {
  }
  var _c = null;
  function wc(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Ii = null, Pi = null;
  function lp(e) {
    var t = Ui(e);
    if (t && (e = t.stateNode)) {
      var l = e[Mt] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (xc(
            e,
            l.value,
            l.defaultValue,
            l.defaultValue,
            l.checked,
            l.defaultChecked,
            l.type,
            l.name
          ), t = l.name, l.type === "radio" && t != null) {
            for (l = e; l.parentNode; ) l = l.parentNode;
            for (l = l.querySelectorAll(
              'input[name="' + tn(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < l.length; t++) {
              var i = l[t];
              if (i !== e && i.form === e.form) {
                var u = i[Mt] || null;
                if (!u) throw Error(r(90));
                xc(
                  i,
                  u.value,
                  u.defaultValue,
                  u.defaultValue,
                  u.checked,
                  u.defaultChecked,
                  u.type,
                  u.name
                );
              }
            }
            for (t = 0; t < l.length; t++)
              i = l[t], i.form === e.form && Kg(i);
          }
          break e;
        case "textarea":
          Wg(e, l.value, l.defaultValue);
          break e;
        case "select":
          t = l.value, t != null && Vi(e, !!l.multiple, t, !1);
      }
    }
  }
  var Ec = !1;
  function ip(e, t, l) {
    if (Ec) return e(t, l);
    Ec = !0;
    try {
      var i = e(t);
      return i;
    } finally {
      if (Ec = !1, (Ii !== null || Pi !== null) && (au(), Ii && (t = Ii, e = Pi, Pi = Ii = null, lp(t), e)))
        for (t = 0; t < e.length; t++) lp(e[t]);
    }
  }
  function Ga(e, t) {
    var l = e.stateNode;
    if (l === null) return null;
    var i = l[Mt] || null;
    if (i === null) return null;
    l = i[t];
    e: switch (t) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (i = !i.disabled) || (e = e.type, i = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !i;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (l && typeof l != "function")
      throw Error(
        r(231, t, typeof l)
      );
    return l;
  }
  var $n = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Rc = !1;
  if ($n)
    try {
      var Ya = {};
      Object.defineProperty(Ya, "passive", {
        get: function() {
          Rc = !0;
        }
      }), window.addEventListener("test", Ya, Ya), window.removeEventListener("test", Ya, Ya);
    } catch {
      Rc = !1;
    }
  var bl = null, Tc = null, or = null;
  function ap() {
    if (or) return or;
    var e, t = Tc, l = t.length, i, u = "value" in bl ? bl.value : bl.textContent, c = u.length;
    for (e = 0; e < l && t[e] === u[e]; e++) ;
    var g = l - e;
    for (i = 1; i <= g && t[l - i] === u[c - i]; i++) ;
    return or = u.slice(e, 1 < i ? 1 - i : void 0);
  }
  function rr(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function ur() {
    return !0;
  }
  function op() {
    return !1;
  }
  function Tt(e) {
    function t(l, i, u, c, g) {
      this._reactName = l, this._targetInst = u, this.type = i, this.nativeEvent = c, this.target = g, this.currentTarget = null;
      for (var S in e)
        e.hasOwnProperty(S) && (l = e[S], this[S] = l ? l(c) : c[S]);
      return this.isDefaultPrevented = (c.defaultPrevented != null ? c.defaultPrevented : c.returnValue === !1) ? ur : op, this.isPropagationStopped = op, this;
    }
    return B(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var l = this.nativeEvent;
        l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = ur);
      },
      stopPropagation: function() {
        var l = this.nativeEvent;
        l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = ur);
      },
      persist: function() {
      },
      isPersistent: ur
    }), t;
  }
  var Cl = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, cr = Tt(Cl), Fa = B({}, Cl, { view: 0, detail: 0 }), Ix = Tt(Fa), Oc, Ac, Xa, sr = B({}, Fa, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: Mc,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== Xa && (Xa && e.type === "mousemove" ? (Oc = e.screenX - Xa.screenX, Ac = e.screenY - Xa.screenY) : Ac = Oc = 0, Xa = e), Oc);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : Ac;
    }
  }), rp = Tt(sr), Px = B({}, sr, { dataTransfer: 0 }), qx = Tt(Px), Gx = B({}, Fa, { relatedTarget: 0 }), Dc = Tt(Gx), Yx = B({}, Cl, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Fx = Tt(Yx), Xx = B({}, Cl, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), kx = Tt(Xx), $x = B({}, Cl, { data: 0 }), up = Tt($x), Qx = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, Zx = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, Kx = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function Jx(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Kx[e]) ? !!t[e] : !1;
  }
  function Mc() {
    return Jx;
  }
  var Wx = B({}, Fa, {
    key: function(e) {
      if (e.key) {
        var t = Qx[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = rr(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Zx[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Mc,
    charCode: function(e) {
      return e.type === "keypress" ? rr(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? rr(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), eb = Tt(Wx), tb = B({}, sr, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  }), cp = Tt(tb), nb = B({}, Cl, { submitter: 0 }), lb = Tt(nb), ib = B({}, Fa, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Mc
  }), ab = Tt(ib), ob = B({}, Cl, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), rb = Tt(ob), ub = B({}, sr, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), cb = Tt(ub), sb = B({}, Cl, {
    newState: 0,
    oldState: 0,
    source: 0
  }), fb = Tt(sb), db = [9, 13, 27, 32], Nc = $n && "CompositionEvent" in window, ka = null;
  $n && "documentMode" in document && (ka = document.documentMode);
  var gb = $n && "TextEvent" in window && !ka, sp = $n && (!Nc || ka && 8 < ka && 11 >= ka), fp = " ", dp = !1;
  function gp(e, t) {
    switch (e) {
      case "keyup":
        return db.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function pp(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var qi = !1;
  function pb(e, t) {
    switch (e) {
      case "compositionend":
        return pp(t);
      case "keypress":
        return t.which !== 32 ? null : (dp = !0, fp);
      case "textInput":
        return e = t.data, e === fp && dp ? null : e;
      default:
        return null;
    }
  }
  function mb(e, t) {
    if (qi)
      return e === "compositionend" || !Nc && gp(e, t) ? (e = ap(), or = Tc = bl = null, qi = !1, e) : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
          if (t.char && 1 < t.char.length)
            return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return sp && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var hb = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
  };
  function mp(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!hb[e.type] : t === "textarea";
  }
  function hp(e, t, l, i) {
    Ii ? Pi ? Pi.push(i) : Pi = [i] : Ii = i, t = fu(t, "onChange"), 0 < t.length && (l = new cr(
      "onChange",
      "change",
      null,
      l,
      i
    ), e.push({ event: l, listeners: t }));
  }
  var $a = null, Qa = null;
  function vb(e) {
    lv(e, 0);
  }
  function fr(e) {
    var t = qa(e);
    if (Kg(t)) return e;
  }
  function vp(e, t) {
    if (e === "change") return t;
  }
  var yp = !1;
  if ($n) {
    var zc;
    if ($n) {
      var jc = "oninput" in document;
      if (!jc) {
        var Sp = document.createElement("div");
        Sp.setAttribute("oninput", "return;"), jc = typeof Sp.oninput == "function";
      }
      zc = jc;
    } else zc = !1;
    yp = zc && (!document.documentMode || 9 < document.documentMode);
  }
  function xp() {
    $a && ($a.detachEvent("onpropertychange", bp), Qa = $a = null);
  }
  function bp(e) {
    if (e.propertyName === "value" && fr(Qa)) {
      var t = [];
      hp(
        t,
        Qa,
        e,
        wc(e)
      ), ip(vb, t);
    }
  }
  function yb(e, t, l) {
    e === "focusin" ? (xp(), $a = t, Qa = l, $a.attachEvent("onpropertychange", bp)) : e === "focusout" && xp();
  }
  function Sb(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return fr(Qa);
  }
  function xb(e, t) {
    if (e === "click") return fr(t);
  }
  function bb(e, t) {
    if (e === "input" || e === "change")
      return fr(t);
  }
  function Cb(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Yt = typeof Object.is == "function" ? Object.is : Cb;
  function Za(e, t) {
    if (Yt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var l = Object.keys(e), i = Object.keys(t);
    if (l.length !== i.length) return !1;
    for (i = 0; i < l.length; i++) {
      var u = l[i];
      if (!gc.call(t, u) || !Yt(e[u], t[u]))
        return !1;
    }
    return !0;
  }
  function Uc(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function Cp(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function _p(e, t) {
    var l = Cp(e);
    e = 0;
    for (var i; l; ) {
      if (l.nodeType === 3) {
        if (i = e + l.textContent.length, e <= t && i >= t)
          return { node: l, offset: t - e };
        e = i;
      }
      e: {
        for (; l; ) {
          if (l.nextSibling) {
            l = l.nextSibling;
            break e;
          }
          l = l.parentNode;
        }
        l = void 0;
      }
      l = Cp(l);
    }
  }
  function wp(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? wp(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Ep(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = Uc(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var l = typeof t.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) e = t.contentWindow;
      else break;
      t = Uc(e.document);
    }
    return t;
  }
  function Hc(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var _b = $n && "documentMode" in document && 11 >= document.documentMode, Gi = null, Lc = null, Ka = null, Vc = !1;
  function Rp(e, t, l) {
    var i = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    Vc || Gi == null || Gi !== Uc(i) || (i = Gi, "selectionStart" in i && Hc(i) ? i = { start: i.selectionStart, end: i.selectionEnd } : (i = (i.ownerDocument && i.ownerDocument.defaultView || window).getSelection(), i = {
      anchorNode: i.anchorNode,
      anchorOffset: i.anchorOffset,
      focusNode: i.focusNode,
      focusOffset: i.focusOffset
    }), Ka && Za(Ka, i) || (Ka = i, i = fu(Lc, "onSelect"), 0 < i.length && (t = new cr(
      "onSelect",
      "select",
      null,
      t,
      l
    ), e.push({ event: t, listeners: i }), t.target = Gi)));
  }
  function oi(e, t) {
    var l = {};
    return l[e.toLowerCase()] = t.toLowerCase(), l["Webkit" + e] = "webkit" + t, l["Moz" + e] = "moz" + t, l;
  }
  var Yi = {
    animationend: oi("Animation", "AnimationEnd"),
    animationiteration: oi("Animation", "AnimationIteration"),
    animationstart: oi("Animation", "AnimationStart"),
    transitionrun: oi("Transition", "TransitionRun"),
    transitionstart: oi("Transition", "TransitionStart"),
    transitioncancel: oi("Transition", "TransitionCancel"),
    transitionend: oi("Transition", "TransitionEnd")
  }, Bc = {}, Tp = {};
  $n && (Tp = document.createElement("div").style, "AnimationEvent" in window || (delete Yi.animationend.animation, delete Yi.animationiteration.animation, delete Yi.animationstart.animation), "TransitionEvent" in window || delete Yi.transitionend.transition);
  function ri(e) {
    if (Bc[e]) return Bc[e];
    if (!Yi[e]) return e;
    var t = Yi[e], l;
    for (l in t)
      if (t.hasOwnProperty(l) && l in Tp)
        return Bc[e] = t[l];
    return e;
  }
  var Op = ri("animationend"), Ap = ri("animationiteration"), Dp = ri("animationstart"), wb = ri("transitionrun"), Eb = ri("transitionstart"), Rb = ri("transitioncancel"), Mp = ri("transitionend"), Np = /* @__PURE__ */ new Map(), Ic = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Ic.push("scrollEnd");
  function pn(e, t) {
    Np.set(e, t), ai(t, [e]);
  }
  var Tb = 0;
  function Qn(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = yn.identifierPrefix;
    var l = Tb++;
    return e = "_" + e + "t_" + l.toString(32) + "_", t.autoName = e;
  }
  function zp(e) {
    if (e == null || typeof e == "string")
      return e;
    var t = null, l = sa;
    if (l !== null)
      for (var i = 0; i < l.length; i++) {
        var u = e[l[i]];
        if (u != null) {
          if (u === "none") return "none";
          t = t == null ? u : t + (" " + u);
        }
      }
    return t ?? e.default;
  }
  function Zn(e, t) {
    return e = zp(e), t = zp(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
  }
  var dr = typeof reportError == "function" ? reportError : function(e) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var t = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof e == "object" && e !== null && typeof e.message == "string" ? String(e.message) : String(e),
        error: e
      });
      if (!window.dispatchEvent(t)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", e);
      return;
    }
    console.error(e);
  }, nn = [], Fi = 0, Pc = 0;
  function gr() {
    for (var e = Fi, t = Pc = Fi = 0; t < e; ) {
      var l = nn[t];
      nn[t++] = null;
      var i = nn[t];
      nn[t++] = null;
      var u = nn[t];
      nn[t++] = null;
      var c = nn[t];
      if (nn[t++] = null, i !== null && u !== null) {
        var g = i.pending;
        g === null ? u.next = u : (u.next = g.next, g.next = u), i.pending = u;
      }
      c !== 0 && jp(l, u, c);
    }
  }
  function pr(e, t, l, i) {
    nn[Fi++] = e, nn[Fi++] = t, nn[Fi++] = l, nn[Fi++] = i, Pc |= i, e.lanes |= i, e = e.alternate, e !== null && (e.lanes |= i);
  }
  function qc(e, t, l, i) {
    return pr(e, t, l, i), mr(e);
  }
  function ui(e, t) {
    return pr(e, null, null, t), mr(e);
  }
  function jp(e, t, l) {
    e.lanes |= l;
    var i = e.alternate;
    i !== null && (i.lanes |= l);
    for (var u = !1, c = e.return; c !== null; )
      c.childLanes |= l, i = c.alternate, i !== null && (i.childLanes |= l), c.tag === 22 && (e = c.stateNode, e === null || e._visibility & 1 || (u = !0)), e = c, c = c.return;
    return e.tag === 3 ? (c = e.stateNode, u && t !== null && (u = 31 - qt(l), e = c.hiddenUpdates, i = e[u], i === null ? e[u] = [t] : i.push(t), t.lane = l | 536870912), c) : null;
  }
  function mr(e) {
    if (50 < xo)
      throw xo = 0, iu = null, Error(r(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var Xi = {};
  function Ob(e, t, l, i) {
    this.tag = e, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = i, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Nt(e, t, l, i) {
    return new Ob(e, t, l, i);
  }
  function Gc(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Kn(e, t) {
    var l = e.alternate;
    return l === null ? (l = Nt(
      e.tag,
      t,
      e.key,
      e.mode
    ), l.elementType = e.elementType, l.type = e.type, l.stateNode = e.stateNode, l.alternate = e, e.alternate = l) : (l.pendingProps = t, l.type = e.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = e.flags & 1206910976, l.childLanes = e.childLanes, l.lanes = e.lanes, l.child = e.child, l.memoizedProps = e.memoizedProps, l.memoizedState = e.memoizedState, l.updateQueue = e.updateQueue, t = e.dependencies, l.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, l.sibling = e.sibling, l.index = e.index, l.ref = e.ref, l.refCleanup = e.refCleanup, l;
  }
  function Up(e, t) {
    e.flags &= 1206910978;
    var l = e.alternate;
    return l === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = l.childLanes, e.lanes = l.lanes, e.child = l.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = l.memoizedProps, e.memoizedState = l.memoizedState, e.updateQueue = l.updateQueue, e.type = l.type, t = l.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function hr(e, t, l, i, u, c) {
    var g = 0;
    if (i = e, typeof i == "function") Gc(i) && (g = 1);
    else if (typeof i == "string")
      g = nC(
        e,
        l,
        en.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (i) {
        case Se:
          return e = Nt(31, l, t, u), e.elementType = Se, e.lanes = c, e;
        case ae:
          return ci(l.children, u, c, t);
        case le:
          g = 8, u |= 24;
          break;
        case ce:
          return e = Nt(12, l, t, u | 2), e.elementType = ce, e.lanes = c, e;
        case Y:
          return e = Nt(13, l, t, u), e.elementType = Y, e.lanes = c, e;
        case F:
          return e = Nt(19, l, t, u), e.elementType = F, e.lanes = c, e;
        case Ue:
        case M:
          return e = u | 32, e = Nt(30, l, t, e), e.elementType = M, e.lanes = c, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof i == "object" && i !== null)
            switch (i.$$typeof) {
              case de:
                g = 10;
                break e;
              case fe:
                g = 9;
                break e;
              case G:
                g = 11;
                break e;
              case te:
                g = 14;
                break e;
              case ne:
                g = 16, i = null;
                break e;
            }
          g = 29, l = Error(
            r(130, e === null ? "null" : typeof e, "")
          ), i = null;
      }
    return t = Nt(g, l, t, u), t.elementType = e, t.type = i, t.lanes = c, t;
  }
  function ci(e, t, l, i) {
    return e = Nt(7, e, i, t), e.lanes = l, e;
  }
  function Yc(e, t, l) {
    return e = Nt(6, e, null, t), e.lanes = l, e;
  }
  function Hp(e) {
    var t = Nt(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function Fc(e, t, l) {
    return t = Nt(
      4,
      e.children !== null ? e.children : [],
      e.key,
      t
    ), t.lanes = l, t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation
    }, t;
  }
  var Lp = /* @__PURE__ */ new WeakMap();
  function ln(e, t) {
    if (typeof e == "object" && e !== null) {
      var l = Lp.get(e);
      return l !== void 0 ? l : (t = {
        value: e,
        source: t,
        stack: Mg(t)
      }, Lp.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: Mg(t)
    };
  }
  var ki = [], $i = 0, vr = null, Ja = 0, an = [], on = 0, _l = null, En = 1, Rn = "";
  function Jn(e, t) {
    ki[$i++] = Ja, ki[$i++] = vr, vr = e, Ja = t;
  }
  function Vp(e, t, l) {
    an[on++] = En, an[on++] = Rn, an[on++] = _l, _l = e;
    var i = En;
    e = Rn;
    var u = 32 - qt(i) - 1;
    i &= ~(1 << u), l += 1;
    var c = 32 - qt(t) + u;
    if (30 < c) {
      var g = u - u % 5;
      c = (i & (1 << g) - 1).toString(32), i >>= g, u -= g, En = 1 << 32 - qt(t) + u | l << u | i, Rn = c + e;
    } else
      En = 1 << c | l << u | i, Rn = e;
  }
  function yr(e) {
    e.return !== null && (Jn(e, 1), Vp(e, 1, 0));
  }
  function Xc(e) {
    for (; e === vr; )
      vr = ki[--$i], ki[$i] = null, Ja = ki[--$i], ki[$i] = null;
    for (; e === _l; )
      _l = an[--on], an[on] = null, Rn = an[--on], an[on] = null, En = an[--on], an[on] = null;
  }
  function Bp(e, t) {
    an[on++] = En, an[on++] = Rn, an[on++] = _l, En = t.id, Rn = t.overflow, _l = e;
  }
  var pt = null, Ye = null, we = !1, wl = null, rn = !1, kc = Error(r(519));
  function El(e) {
    var t = Error(
      r(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Wa(ln(t, e)), kc;
  }
  function Ip(e) {
    var t = e.stateNode, l = e.type, i = e.memoizedProps;
    switch (t[vt] = e, t[Mt] = i, l) {
      case "dialog":
        Te("cancel", t), Te("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        Te("load", t);
        break;
      case "video":
      case "audio":
        for (l = 0; l < Co.length; l++)
          Te(Co[l], t);
        break;
      case "source":
        Te("error", t);
        break;
      case "img":
      case "image":
      case "link":
        Te("error", t), Te("load", t);
        break;
      case "details":
        Te("toggle", t);
        break;
      case "input":
        Te("invalid", t), Jg(
          t,
          i.value,
          i.defaultValue,
          i.checked,
          i.defaultChecked,
          i.type,
          i.name,
          !0
        );
        break;
      case "select":
        Te("invalid", t);
        break;
      case "textarea":
        Te("invalid", t), ep(t, i.value, i.defaultValue, i.children);
    }
    l = i.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || t.textContent === "" + l || i.suppressHydrationWarning === !0 || rv(t.textContent, l) ? (i.popover != null && (Te("beforetoggle", t), Te("toggle", t)), i.onScroll != null && Te("scroll", t), i.onScrollEnd != null && Te("scrollend", t), i.onClick != null && (t.onclick = wn), t = !0) : t = !1, t || El(e, !0);
  }
  function Sr(e) {
    for (pt = e.return; pt; )
      switch (pt.tag) {
        case 5:
        case 31:
        case 13:
          rn = !1;
          return;
        case 27:
        case 3:
          rn = !0;
          return;
        default:
          pt = pt.return;
      }
  }
  function Qi(e) {
    if (e !== pt) return !1;
    if (!we) return Sr(e), we = !0, !1;
    var t = e.tag, l;
    if ((l = t !== 3 && t !== 27) && ((l = t === 5) && (l = e.type, l = !(l !== "form" && l !== "button") || wf(e.type, e.memoizedProps)), l = !l), l && Ye && El(e), Sr(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(317));
      Ye = Rv(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(317));
      Ye = Rv(e);
    } else
      t === 27 ? (t = Ye, Pl(e.type) ? (e = zf, zf = null, Ye = e) : Ye = t) : Ye = pt ? cn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function si() {
    Ye = pt = null, we = !1;
  }
  function $c() {
    var e = wl;
    return e !== null && (Ut === null ? Ut = e : Ut.push.apply(
      Ut,
      e
    ), wl = null), e;
  }
  function Wa(e) {
    wl === null ? wl = [e] : wl.push(e);
  }
  var Qc = dt(null), fi = null, Wn = null;
  function Rl(e, t, l) {
    Ne(Qc, t._currentValue), t._currentValue = l;
  }
  function el(e) {
    e._currentValue = Qc.current, $e(Qc);
  }
  function xr(e, t, l) {
    for (; e !== null; ) {
      var i = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, i !== null && (i.childLanes |= t)) : i !== null && (i.childLanes & t) !== t && (i.childLanes |= t), e === l) break;
      e = e.return;
    }
  }
  function Zc(e, t, l, i) {
    var u = e.child;
    for (u !== null && (u.return = e); u !== null; ) {
      var c = u.dependencies;
      if (c !== null) {
        var g = u.child;
        c = c.firstContext;
        e: for (; c !== null; ) {
          var S = c;
          c = u;
          for (var T = 0; T < t.length; T++)
            if (S.context === t[T]) {
              c.lanes |= l, S = c.alternate, S !== null && (S.lanes |= l), xr(
                c.return,
                l,
                e
              ), i || (g = null);
              break e;
            }
          c = S.next;
        }
      } else if (u.tag === 18) {
        if (g = u.return, g === null) throw Error(r(341));
        g.lanes |= l, c = g.alternate, c !== null && (c.lanes |= l), xr(g, l, e), g = null;
      } else
        u.tag === 13 && u.memoizedState !== null && u.memoizedState.dehydrated === null ? (u.lanes |= l, g = u.alternate, g !== null && (g.lanes |= l), xr(
          u.return,
          l,
          e
        ), g = u.child, g = g !== null ? g.sibling : null) : g = u.child;
      if (g !== null) g.return = u;
      else
        for (g = u; g !== null; ) {
          if (g === e) {
            g = null;
            break;
          }
          if (u = g.sibling, u !== null) {
            u.return = g.return, g = u;
            break;
          }
          g = g.return;
        }
      u = g;
    }
  }
  function di(e, t, l, i) {
    e = null;
    for (var u = t, c = !1; u !== null; ) {
      if (!c) {
        if ((u.flags & 524288) !== 0) c = !0;
        else if ((u.flags & 262144) !== 0) break;
      }
      if (u.tag === 10) {
        var g = u.alternate;
        if (g === null) throw Error(r(387));
        if (g = g.memoizedProps, g !== null) {
          var S = u.type;
          Yt(u.pendingProps.value, g.value) || (e !== null ? e.push(S) : e = [S]);
        }
      } else if (u === Fn.current) {
        if (g = u.alternate, g === null) throw Error(r(387));
        g.memoizedState.memoizedState !== u.memoizedState.memoizedState && (e !== null ? e.push(xa) : e = [xa]);
      }
      u = u.return;
    }
    return e !== null && Zc(
      t,
      e,
      l,
      i
    ), t.flags |= 262144, e !== null;
  }
  function br(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!Yt(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function gi(e) {
    fi = e, Wn = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function yt(e) {
    return Pp(fi, e);
  }
  function Cr(e, t) {
    return fi === null && gi(e), Pp(e, t);
  }
  function Pp(e, t) {
    var l = t._currentValue;
    if (t = { context: t, memoizedValue: l, next: null }, Wn === null) {
      if (e === null) throw Error(r(308));
      Wn = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else Wn = Wn.next = t;
    return l;
  }
  var Ab = typeof AbortController < "u" ? AbortController : function() {
    var e = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(l, i) {
        e.push(i);
      }
    };
    this.abort = function() {
      t.aborted = !0, e.forEach(function(l) {
        return l();
      });
    };
  }, Db = n.unstable_scheduleCallback, Mb = n.unstable_NormalPriority, lt = {
    $$typeof: de,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Kc() {
    return {
      controller: new Ab(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function eo(e) {
    e.refCount--, e.refCount === 0 && Db(Mb, function() {
      e.controller.abort();
    });
  }
  function qp(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var l = e.transitionTypes;
      for (l === null && (l = e.transitionTypes = []), e = 0; e < t.length; e++) {
        var i = t[e];
        l.indexOf(i) === -1 && l.push(i);
      }
    }
  }
  var to = null;
  function Nb(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var no = null, Jc = 0, pi = 0, Zi = null;
  function zb(e, t) {
    if (no === null) {
      var l = no = [];
      Jc = 0, pi = mf(), Zi = {
        status: "pending",
        value: void 0,
        then: function(i) {
          l.push(i);
        }
      };
    }
    return Jc++, t.then(Gp, Gp), t;
  }
  function Gp() {
    if (--Jc === 0 && (to = null, no !== null)) {
      Zi !== null && (Zi.status = "fulfilled");
      var e = no;
      no = null, pi = 0, Zi = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function jb(e, t) {
    var l = [], i = {
      status: "pending",
      value: null,
      reason: null,
      then: function(u) {
        l.push(u);
      }
    };
    return e.then(
      function() {
        i.status = "fulfilled", i.value = t;
        for (var u = 0; u < l.length; u++) (0, l[u])(t);
      },
      function(u) {
        for (i.status = "rejected", i.reason = u, u = 0; u < l.length; u++)
          (0, l[u])(void 0);
      }
    ), i;
  }
  var Yp = J.S;
  J.S = function(e, t) {
    if (Hh = It(), typeof t == "object" && t !== null && typeof t.then == "function" && zb(e, t), to !== null)
      for (var l = pa; l !== null; )
        qp(l, to), l = l.next;
    if (l = e.types, l !== null) {
      for (var i = pa; i !== null; )
        qp(i, l), i = i.next;
      if (pi !== 0) {
        i = to, i === null && (i = to = []);
        for (var u = 0; u < l.length; u++) {
          var c = l[u];
          i.indexOf(c) === -1 && i.push(c);
        }
      }
    }
    Yp !== null && Yp(e, t);
  };
  var mi = dt(null);
  function Wc() {
    var e = mi.current;
    return e !== null ? e : Ge.pooledCache;
  }
  function _r(e, t) {
    t === null ? Ne(mi, mi.current) : Ne(mi, t.pool);
  }
  function Fp() {
    var e = Wc();
    return e === null ? null : { parent: lt._currentValue, pool: e };
  }
  var Ki = Error(r(460)), es = Error(r(474)), wr = Error(r(542)), Er = { then: function() {
  } };
  function Xp(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function kp(e, t, l) {
    switch (l = e[l], l === void 0 ? e.push(t) : l !== t && (t.then(wn, wn), t = l), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, Qp(e), e === void 0 && !("reason" in t) ? Error(r(600)) : e;
      default:
        if (typeof t.status == "string") t.then(wn, wn);
        else {
          if (e = Ge, e !== null && 100 < e.shellSuspendCounter)
            throw Error(r(482));
          e = t, e.status = "pending", e.then(
            function(i) {
              if (t.status === "pending") {
                var u = t;
                u.status = "fulfilled", u.value = i;
              }
            },
            function(i) {
              if (t.status === "pending") {
                var u = t;
                u.status = "rejected", u.reason = i;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw e = t.reason, Qp(e), e;
        }
        throw vi = t, Ki;
    }
  }
  function hi(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (vi = l, Ki) : l;
    }
  }
  var vi = null;
  function $p() {
    if (vi === null) throw Error(r(459));
    var e = vi;
    return vi = null, e;
  }
  function Qp(e) {
    if (e === Ki || e === wr)
      throw Error(r(483));
  }
  var Ji = null, lo = 0;
  function Rr(e) {
    var t = lo;
    return lo += 1, Ji === null && (Ji = []), kp(Ji, e, t);
  }
  function Tl(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function Tr(e, t) {
    throw t.$$typeof === X ? Error(r(525)) : (e = Object.prototype.toString.call(t), Error(
      r(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function Zp(e) {
    function t(U, A) {
      if (e) {
        var I = U.deletions;
        I === null ? (U.deletions = [A], U.flags |= 16) : I.push(A);
      }
    }
    function l(U, A) {
      if (!e) return null;
      for (; A !== null; )
        t(U, A), A = A.sibling;
      return null;
    }
    function i(U) {
      for (var A = /* @__PURE__ */ new Map(); U !== null; )
        U.key === null ? A.set(U.index, U) : A.set(U.key, U), U = U.sibling;
      return A;
    }
    function u(U, A) {
      return U = Kn(U, A), U.index = 0, U.sibling = null, U;
    }
    function c(U, A, I) {
      return U.index = I, e ? (I = U.alternate, I !== null ? (I = I.index, I < A ? (U.flags |= 2, A) : I) : (U.flags |= 134217730, A)) : (U.flags |= 1048576, A);
    }
    function g(U) {
      return e && U.alternate === null && (U.flags |= 134217730), U;
    }
    function S(U, A, I, k) {
      return A === null || A.tag !== 6 ? (A = Yc(I, U.mode, k), A.return = U, A) : (A = u(A, I), A.return = U, A);
    }
    function T(U, A, I, k) {
      var ue = I.type;
      return ue === ae ? (U = q(
        U,
        A,
        I.props.children,
        k,
        I.key
      ), Tl(U, I), U) : A !== null && (A.elementType === ue || typeof ue == "object" && ue !== null && ue.$$typeof === ne && hi(ue) === A.type) ? (A = u(A, I.props), Tl(A, I), A.return = U, A) : (A = hr(
        I.type,
        I.key,
        I.props,
        null,
        U.mode,
        k
      ), Tl(A, I), A.return = U, A);
    }
    function H(U, A, I, k) {
      return A === null || A.tag !== 4 || A.stateNode.containerInfo !== I.containerInfo || A.stateNode.implementation !== I.implementation ? (A = Fc(I, U.mode, k), A.return = U, A) : (A = u(A, I.children || []), A.return = U, A);
    }
    function q(U, A, I, k, ue) {
      return A === null || A.tag !== 7 ? (A = ci(
        I,
        U.mode,
        k,
        ue
      ), A.return = U, A) : (A = u(A, I), A.return = U, A);
    }
    function $(U, A, I) {
      if (typeof A == "string" && A !== "" || typeof A == "number" || typeof A == "bigint")
        return A = Yc(
          "" + A,
          U.mode,
          I
        ), A.return = U, A;
      if (typeof A == "object" && A !== null) {
        switch (A.$$typeof) {
          case Z:
            return I = hr(
              A.type,
              A.key,
              A.props,
              null,
              U.mode,
              I
            ), Tl(I, A), I.return = U, I;
          case K:
            return A = Fc(
              A,
              U.mode,
              I
            ), A.return = U, A;
          case ne:
            return A = hi(A), $(U, A, I);
        }
        if (ee(A) || oe(A))
          return A = ci(
            A,
            U.mode,
            I,
            null
          ), A.return = U, A;
        if (typeof A.then == "function")
          return $(U, Rr(A), I);
        if (A.$$typeof === de)
          return $(
            U,
            Cr(U, A),
            I
          );
        Tr(U, A);
      }
      return null;
    }
    function z(U, A, I, k) {
      var ue = A !== null ? A.key : null;
      if (typeof I == "string" && I !== "" || typeof I == "number" || typeof I == "bigint")
        return ue !== null ? null : S(U, A, "" + I, k);
      if (typeof I == "object" && I !== null) {
        switch (I.$$typeof) {
          case Z:
            return I.key === ue ? T(U, A, I, k) : null;
          case K:
            return I.key === ue ? H(U, A, I, k) : null;
          case ne:
            return I = hi(I), z(U, A, I, k);
        }
        if (ee(I) || oe(I))
          return ue !== null ? null : q(U, A, I, k, null);
        if (typeof I.then == "function")
          return z(
            U,
            A,
            Rr(I),
            k
          );
        if (I.$$typeof === de)
          return z(
            U,
            A,
            Cr(U, I),
            k
          );
        Tr(U, I);
      }
      return null;
    }
    function P(U, A, I, k, ue) {
      if (typeof k == "string" && k !== "" || typeof k == "number" || typeof k == "bigint")
        return U = U.get(I) || null, S(A, U, "" + k, ue);
      if (typeof k == "object" && k !== null) {
        switch (k.$$typeof) {
          case Z:
            return U = U.get(
              k.key === null ? I : k.key
            ) || null, T(A, U, k, ue);
          case K:
            return U = U.get(
              k.key === null ? I : k.key
            ) || null, H(A, U, k, ue);
          case ne:
            return k = hi(k), P(
              U,
              A,
              I,
              k,
              ue
            );
        }
        if (ee(k) || oe(k))
          return U = U.get(I) || null, q(A, U, k, ue, null);
        if (typeof k.then == "function")
          return P(
            U,
            A,
            I,
            Rr(k),
            ue
          );
        if (k.$$typeof === de)
          return P(
            U,
            A,
            I,
            Cr(A, k),
            ue
          );
        Tr(A, k);
      }
      return null;
    }
    function W(U, A, I, k) {
      for (var ue = null, De = null, ge = A, pe = A = 0, ot = null; ge !== null && pe < I.length; pe++) {
        ge.index > pe ? (ot = ge, ge = null) : ot = ge.sibling;
        var Me = z(
          U,
          ge,
          I[pe],
          k
        );
        if (Me === null) {
          ge === null && (ge = ot);
          break;
        }
        e && ge && Me.alternate === null && t(U, ge), A = c(Me, A, pe), De === null ? ue = Me : De.sibling = Me, De = Me, ge = ot;
      }
      if (pe === I.length)
        return l(U, ge), we && Jn(U, pe), ue;
      if (ge === null) {
        for (; pe < I.length; pe++)
          ge = $(U, I[pe], k), ge !== null && (A = c(
            ge,
            A,
            pe
          ), De === null ? ue = ge : De.sibling = ge, De = ge);
        return we && Jn(U, pe), ue;
      }
      for (ge = i(ge); pe < I.length; pe++)
        ot = P(
          ge,
          U,
          pe,
          I[pe],
          k
        ), ot !== null && (e && (Me = ot.alternate, Me !== null && ge.delete(Me.key === null ? pe : Me.key)), A = c(
          ot,
          A,
          pe
        ), De === null ? ue = ot : De.sibling = ot, De = ot);
      return e && ge.forEach(function(Xl) {
        return t(U, Xl);
      }), we && Jn(U, pe), ue;
    }
    function se(U, A, I, k) {
      if (I == null) throw Error(r(151));
      for (var ue = null, De = null, ge = A, pe = A = 0, ot = null, Me = I.next(); ge !== null && !Me.done; pe++, Me = I.next()) {
        ge.index > pe ? (ot = ge, ge = null) : ot = ge.sibling;
        var Xl = z(U, ge, Me.value, k);
        if (Xl === null) {
          ge === null && (ge = ot);
          break;
        }
        e && ge && Xl.alternate === null && t(U, ge), A = c(Xl, A, pe), De === null ? ue = Xl : De.sibling = Xl, De = Xl, ge = ot;
      }
      if (Me.done)
        return l(U, ge), we && Jn(U, pe), ue;
      if (ge === null) {
        for (; !Me.done; pe++, Me = I.next())
          Me = $(U, Me.value, k), Me !== null && (A = c(Me, A, pe), De === null ? ue = Me : De.sibling = Me, De = Me);
        return we && Jn(U, pe), ue;
      }
      for (ge = i(ge); !Me.done; pe++, Me = I.next())
        Me = P(ge, U, pe, Me.value, k), Me !== null && (e && (ot = Me.alternate, ot !== null && ge.delete(
          ot.key === null ? pe : ot.key
        )), A = c(Me, A, pe), De === null ? ue = Me : De.sibling = Me, De = Me);
      return e && ge.forEach(function(pC) {
        return t(U, pC);
      }), we && Jn(U, pe), ue;
    }
    function _e(U, A, I, k) {
      if (typeof I == "object" && I !== null && I.type === ae && I.key === null && I.props.ref === void 0 && (I = I.props.children), typeof I == "object" && I !== null) {
        switch (I.$$typeof) {
          case Z:
            e: {
              for (var ue = I.key; A !== null; ) {
                if (A.key === ue) {
                  if (ue = I.type, ue === ae) {
                    if (A.tag === 7) {
                      l(
                        U,
                        A.sibling
                      ), k = u(
                        A,
                        I.props.children
                      ), Tl(k, I), k.return = U, U = k;
                      break e;
                    }
                  } else if (A.elementType === ue || typeof ue == "object" && ue !== null && ue.$$typeof === ne && hi(ue) === A.type) {
                    l(
                      U,
                      A.sibling
                    ), k = u(A, I.props), Tl(k, I), k.return = U, U = k;
                    break e;
                  }
                  l(U, A);
                  break;
                } else t(U, A);
                A = A.sibling;
              }
              I.type === ae ? (k = ci(
                I.props.children,
                U.mode,
                k,
                I.key
              ), Tl(k, I), k.return = U, U = k) : (k = hr(
                I.type,
                I.key,
                I.props,
                null,
                U.mode,
                k
              ), Tl(k, I), k.return = U, U = k);
            }
            return g(U);
          case K:
            e: {
              for (ue = I.key; A !== null; ) {
                if (A.key === ue)
                  if (A.tag === 4 && A.stateNode.containerInfo === I.containerInfo && A.stateNode.implementation === I.implementation) {
                    l(
                      U,
                      A.sibling
                    ), k = u(A, I.children || []), k.return = U, U = k;
                    break e;
                  } else {
                    l(U, A);
                    break;
                  }
                else t(U, A);
                A = A.sibling;
              }
              k = Fc(I, U.mode, k), k.return = U, U = k;
            }
            return g(U);
          case ne:
            return I = hi(I), _e(
              U,
              A,
              I,
              k
            );
        }
        if (ee(I))
          return W(
            U,
            A,
            I,
            k
          );
        if (oe(I)) {
          if (ue = oe(I), typeof ue != "function") throw Error(r(150));
          return I = ue.call(I), se(
            U,
            A,
            I,
            k
          );
        }
        if (typeof I.then == "function")
          return _e(
            U,
            A,
            Rr(I),
            k
          );
        if (I.$$typeof === de)
          return _e(
            U,
            A,
            Cr(U, I),
            k
          );
        Tr(U, I);
      }
      return typeof I == "string" && I !== "" || typeof I == "number" || typeof I == "bigint" ? (I = "" + I, A !== null && A.tag === 6 ? (l(U, A.sibling), k = u(A, I), k.return = U, U = k) : (l(U, A), k = Yc(I, U.mode, k), k.return = U, U = k), g(U)) : l(U, A);
    }
    return function(U, A, I, k) {
      try {
        lo = 0;
        var ue = _e(
          U,
          A,
          I,
          k
        );
        return Ji = null, ue;
      } catch (ge) {
        if (ge === Ki || ge === wr) throw ge;
        var De = Nt(29, ge, null, U.mode);
        return De.lanes = k, De.return = U, De;
      } finally {
      }
    };
  }
  var yi = Zp(!0), Kp = Zp(!1), Ol = !1;
  function ts(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function ns(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function Al(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function Dl(e, t, l) {
    var i = e.updateQueue;
    if (i === null) return null;
    if (i = i.shared, (je & 2) !== 0) {
      var u = i.pending;
      return u === null ? t.next = t : (t.next = u.next, u.next = t), i.pending = t, t = mr(e), jp(e, null, l), t;
    }
    return pr(e, i, t, l), mr(e);
  }
  function io(e, t, l) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (l & 4194048) !== 0)) {
      var i = t.lanes;
      i &= e.pendingLanes, l |= i, t.lanes = l, Vg(e, l);
    }
  }
  function ls(e, t) {
    var l = e.updateQueue, i = e.alternate;
    if (i !== null && (i = i.updateQueue, l === i)) {
      var u = null, c = null;
      if (l = l.firstBaseUpdate, l !== null) {
        do {
          var g = {
            lane: l.lane,
            tag: l.tag,
            payload: l.payload,
            callback: null,
            next: null
          };
          c === null ? u = c = g : c = c.next = g, l = l.next;
        } while (l !== null);
        c === null ? u = c = t : c = c.next = t;
      } else u = c = t;
      l = {
        baseState: i.baseState,
        firstBaseUpdate: u,
        lastBaseUpdate: c,
        shared: i.shared,
        callbacks: i.callbacks
      }, e.updateQueue = l;
      return;
    }
    e = l.lastBaseUpdate, e === null ? l.firstBaseUpdate = t : e.next = t, l.lastBaseUpdate = t;
  }
  var is = !1;
  function ao() {
    if (is) {
      var e = Zi;
      if (e !== null) throw e;
    }
  }
  function oo(e, t, l, i) {
    is = !1;
    var u = e.updateQueue;
    Ol = !1;
    var c = u.firstBaseUpdate, g = u.lastBaseUpdate, S = u.shared.pending;
    if (S !== null) {
      u.shared.pending = null;
      var T = S, H = T.next;
      T.next = null, g === null ? c = H : g.next = H, g = T;
      var q = e.alternate;
      q !== null && (q = q.updateQueue, S = q.lastBaseUpdate, S !== g && (S === null ? q.firstBaseUpdate = H : S.next = H, q.lastBaseUpdate = T));
    }
    if (c !== null) {
      var $ = u.baseState;
      g = 0, q = H = T = null, S = c;
      do {
        var z = S.lane & -536870913, P = z !== S.lane;
        if (P ? (Ae & z) === z : (i & z) === z) {
          z !== 0 && z === pi && (is = !0), q !== null && (q = q.next = {
            lane: 0,
            tag: S.tag,
            payload: S.payload,
            callback: null,
            next: null
          });
          e: {
            var W = e, se = S;
            z = t;
            var _e = l;
            switch (se.tag) {
              case 1:
                if (W = se.payload, typeof W == "function") {
                  $ = W.call(_e, $, z);
                  break e;
                }
                $ = W;
                break e;
              case 3:
                W.flags = W.flags & -65537 | 128;
              case 0:
                if (W = se.payload, z = typeof W == "function" ? W.call(_e, $, z) : W, z == null) break e;
                $ = B({}, $, z);
                break e;
              case 2:
                Ol = !0;
            }
          }
          z = S.callback, z !== null && (e.flags |= 64, P && (e.flags |= 8192), P = u.callbacks, P === null ? u.callbacks = [z] : P.push(z));
        } else
          P = {
            lane: z,
            tag: S.tag,
            payload: S.payload,
            callback: S.callback,
            next: null
          }, q === null ? (H = q = P, T = $) : q = q.next = P, g |= z;
        if (S = S.next, S === null) {
          if (S = u.shared.pending, S === null)
            break;
          P = S, S = P.next, P.next = null, u.lastBaseUpdate = P, u.shared.pending = null;
        }
      } while (!0);
      q === null && (T = $), u.baseState = T, u.firstBaseUpdate = H, u.lastBaseUpdate = q, c === null && (u.shared.lanes = 0), Ll |= g, e.lanes = g, e.memoizedState = $;
    }
  }
  function Jp(e, t) {
    if (typeof e != "function")
      throw Error(r(191, e));
    e.call(t);
  }
  function Wp(e, t) {
    var l = e.callbacks;
    if (l !== null)
      for (e.callbacks = null, e = 0; e < l.length; e++)
        Jp(l[e], t);
  }
  var Ml = dt(null), Or = dt(0);
  function em(e, t) {
    e = al, Ne(Or, e), Ne(Ml, t), al = e | t.baseLanes;
  }
  function as() {
    Ne(Or, al), Ne(Ml, Ml.current);
  }
  function os() {
    al = Or.current, $e(Ml), $e(Or);
  }
  var St = dt(null), Et = null;
  function Nl(e) {
    var t = e.alternate;
    Ne(xt, xt.current & 1), Ne(St, e), Et === null && (t === null || Ml.current !== null || t.memoizedState !== null) && (Et = e);
  }
  function rs(e) {
    Ne(xt, xt.current), Ne(St, e), Et === null && (Et = e);
  }
  function tm(e) {
    e.tag === 22 ? (Ne(xt, xt.current), Ne(St, e), Et === null && (Et = e)) : zl();
  }
  function zl() {
    Ne(xt, xt.current), Ne(St, St.current);
  }
  function Ft(e) {
    $e(St), Et === e && (Et = null), $e(xt);
  }
  var xt = dt(0);
  function ro(e, t) {
    Ne(St, St.current), Ne(xt, t);
  }
  function us(e) {
    $e(xt), $e(St), Et === e && (Et = null);
  }
  function Ar(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var l = t.memoizedState;
        if (l !== null && (l = l.dehydrated, l === null || Mf(l) || Nf(l)))
          return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var tl = 0, Ce = null, qe = null, it = null, Dr = !1, Wi = !1, Si = !1, Mr = 0, uo = 0, ea = null, Ub = 0;
  function Ke() {
    throw Error(r(321));
  }
  function cs(e, t) {
    if (t === null) return !1;
    for (var l = 0; l < t.length && l < e.length; l++)
      if (!Yt(e[l], t[l])) return !1;
    return !0;
  }
  function ss(e, t, l, i, u, c) {
    return tl = c, Ce = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, J.H = e === null || e.memoizedState === null ? Vm : Bm, Si = !1, c = l(i, u), Si = !1, Wi && (c = lm(
      t,
      l,
      i,
      u
    )), nm(e), c;
  }
  function nm(e) {
    J.H = Vr;
    var t = qe !== null && qe.next !== null;
    if (tl = 0, it = qe = Ce = null, Dr = !1, uo = 0, ea = null, t) throw Error(r(300));
    e === null || at || (e = e.dependencies, e !== null && br(e) && (at = !0));
  }
  function lm(e, t, l, i) {
    Ce = e;
    var u = 0;
    do {
      if (Wi && (ea = null), uo = 0, Wi = !1, 25 <= u) throw Error(r(301));
      if (u += 1, it = qe = null, e.updateQueue != null) {
        var c = e.updateQueue;
        c.lastEffect = null, c.events = null, c.stores = null, c.memoCache != null && (c.memoCache.index = 0);
      }
      J.H = Gb, c = t(l, i);
    } while (Wi);
    return c;
  }
  function Hb() {
    var e = J.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? co(t) : t, e = e.useState()[0], (qe !== null ? qe.memoizedState : null) !== e && (Ce.flags |= 1024), t;
  }
  function fs() {
    var e = Mr !== 0;
    return Mr = 0, e;
  }
  function ds(e, t, l) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l;
  }
  function gs(e) {
    if (Dr) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      Dr = !1;
    }
    tl = 0, it = qe = Ce = null, Wi = !1, uo = Mr = 0, ea = null;
  }
  function Ot() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return it === null ? Ce.memoizedState = it = e : it = it.next = e, it;
  }
  function et() {
    if (qe === null) {
      var e = Ce.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = qe.next;
    var t = it === null ? Ce.memoizedState : it.next;
    if (t !== null)
      it = t, qe = e;
    else {
      if (e === null)
        throw Ce.alternate === null ? Error(r(467)) : Error(r(310));
      qe = e, e = {
        memoizedState: qe.memoizedState,
        baseState: qe.baseState,
        baseQueue: qe.baseQueue,
        queue: qe.queue,
        next: null
      }, it === null ? Ce.memoizedState = it = e : it = it.next = e;
    }
    return it;
  }
  function Nr() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function co(e) {
    var t = uo;
    return uo += 1, ea === null && (ea = []), e = kp(ea, e, t), t = Ce, (it === null ? t.memoizedState : it.next) === null && (t = t.alternate, J.H = t === null || t.memoizedState === null ? Vm : Bm), e;
  }
  function zr(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return co(e);
      if (e.$$typeof === Q) return;
      if (e.$$typeof === de) return yt(e);
    }
    throw Error(r(438, String(e)));
  }
  function ps(e) {
    var t = null, l = Ce.updateQueue;
    if (l !== null && (t = l.memoCache), t == null) {
      var i = Ce.alternate;
      i !== null && (i = i.updateQueue, i !== null && (i = i.memoCache, i != null && (t = {
        data: i.data.map(function(u) {
          return u.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), l === null && (l = Nr(), Ce.updateQueue = l), l.memoCache = t, l = t.data[t.index], l === void 0)
      for (l = t.data[t.index] = Array(e), i = 0; i < e; i++)
        l[i] = ke;
    return t.index++, l;
  }
  function nl(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function jr(e) {
    var t = et();
    return ms(t, qe, e);
  }
  function ms(e, t, l) {
    var i = e.queue;
    if (i === null) throw Error(r(311));
    i.lastRenderedReducer = l;
    var u = e.baseQueue, c = i.pending;
    if (c !== null) {
      if (u !== null) {
        var g = u.next;
        u.next = c.next, c.next = g;
      }
      t.baseQueue = u = c, i.pending = null;
    }
    if (c = e.baseState, u === null) e.memoizedState = c;
    else {
      t = u.next;
      var S = g = null, T = null, H = t, q = !1;
      do {
        var $ = H.lane & -536870913;
        if ($ !== H.lane ? (Ae & $) === $ : (tl & $) === $) {
          var z = H.revertLane;
          if (z === 0)
            T !== null && (T = T.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: H.action,
              hasEagerState: H.hasEagerState,
              eagerState: H.eagerState,
              next: null
            }), $ === pi && (q = !0);
          else if ((tl & z) === z) {
            H = H.next, z === pi && (q = !0);
            continue;
          } else
            $ = {
              lane: 0,
              revertLane: H.revertLane,
              gesture: null,
              action: H.action,
              hasEagerState: H.hasEagerState,
              eagerState: H.eagerState,
              next: null
            }, T === null ? (S = T = $, g = c) : T = T.next = $, Ce.lanes |= z, Ll |= z;
          $ = H.action, Si && l(c, $), c = H.hasEagerState ? H.eagerState : l(c, $);
        } else
          z = {
            lane: $,
            revertLane: H.revertLane,
            gesture: H.gesture,
            action: H.action,
            hasEagerState: H.hasEagerState,
            eagerState: H.eagerState,
            next: null
          }, T === null ? (S = T = z, g = c) : T = T.next = z, Ce.lanes |= $, Ll |= $;
        H = H.next;
      } while (H !== null && H !== t);
      if (T === null ? g = c : T.next = S, !Yt(c, e.memoizedState) && (at = !0, q && (l = Zi, l !== null)))
        throw l;
      e.memoizedState = c, e.baseState = g, e.baseQueue = T, i.lastRenderedState = c;
    }
    return u === null && (i.lanes = 0), [e.memoizedState, i.dispatch];
  }
  function hs(e) {
    var t = et(), l = t.queue;
    if (l === null) throw Error(r(311));
    l.lastRenderedReducer = e;
    var i = l.dispatch, u = l.pending, c = t.memoizedState;
    if (u !== null) {
      l.pending = null;
      var g = u = u.next;
      do
        c = e(c, g.action), g = g.next;
      while (g !== u);
      Yt(c, t.memoizedState) || (at = !0), t.memoizedState = c, t.baseQueue === null && (t.baseState = c), l.lastRenderedState = c;
    }
    return [c, i];
  }
  function im(e, t, l) {
    var i = Ce, u = et(), c = we;
    if (c) {
      if (l === void 0) throw Error(r(407));
      l = l();
    } else l = t();
    var g = !Yt(
      (qe || u).memoizedState,
      l
    );
    if (g && (u.memoizedState = l, at = !0), u = u.queue, Ss(rm.bind(null, i, u, e), [
      e
    ]), e = u.getSnapshot !== t || g || it !== null && (it.memoizedState.tag & 1) !== 0, ta(
      e ? 9 : 8,
      { destroy: void 0 },
      om.bind(null, i, u, l, t),
      null
    ), e) {
      if (i.flags |= 2048, Ge === null) throw Error(r(349));
      c || (tl & 127) !== 0 || am(i, t, l);
    }
    return l;
  }
  function am(e, t, l) {
    e.flags |= 16384, e = { getSnapshot: t, value: l }, t = Ce.updateQueue, t === null ? (t = Nr(), Ce.updateQueue = t, t.stores = [e]) : (l = t.stores, l === null ? t.stores = [e] : l.push(e));
  }
  function om(e, t, l, i) {
    t.value = l, t.getSnapshot = i, um(t) && cm(e);
  }
  function rm(e, t, l) {
    return l(function() {
      um(t) && cm(e);
    });
  }
  function um(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var l = t();
      return !Yt(e, l);
    } catch {
      return !0;
    }
  }
  function cm(e) {
    var t = ui(e, 2);
    t !== null && Ht(t, e, 2);
  }
  function vs(e) {
    var t = Ot();
    if (typeof e == "function") {
      var l = e;
      if (e = l(), Si) {
        xl(!0);
        try {
          l();
        } finally {
          xl(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: nl,
      lastRenderedState: e
    }, t;
  }
  function sm(e, t, l, i) {
    return e.baseState = l, ms(
      e,
      qe,
      typeof i == "function" ? i : nl
    );
  }
  function Lb(e, t, l, i, u) {
    if (Lr(e)) throw Error(r(485));
    if (e = t.action, e !== null) {
      var c = {
        payload: u,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(g) {
          c.listeners.push(g);
        }
      };
      J.T !== null ? l(!0) : c.isTransition = !1, i(c), l = t.pending, l === null ? (c.next = t.pending = c, fm(t, c)) : (c.next = l.next, t.pending = l.next = c);
    }
  }
  function fm(e, t) {
    var l = t.action, i = t.payload, u = e.state;
    if (t.isTransition) {
      var c = J.T, g = {};
      g.types = c !== null ? c.types : null, J.T = g;
      try {
        var S = l(u, i), T = J.S;
        T !== null && T(g, S), dm(e, t, S);
      } catch (H) {
        ys(e, t, H);
      } finally {
        c !== null && g.types !== null && (c.types = g.types), J.T = c;
      }
    } else
      try {
        c = l(u, i), dm(e, t, c);
      } catch (H) {
        ys(e, t, H);
      }
  }
  function dm(e, t, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(i) {
        gm(e, t, i);
      },
      function(i) {
        return ys(e, t, i);
      }
    ) : gm(e, t, l);
  }
  function gm(e, t, l) {
    t.status = "fulfilled", t.value = l, pm(t), e.state = l, t = e.pending, t !== null && (l = t.next, l === t ? e.pending = null : (l = l.next, t.next = l, fm(e, l)));
  }
  function ys(e, t, l) {
    var i = e.pending;
    if (e.pending = null, i !== null) {
      i = i.next;
      do
        t.status = "rejected", t.reason = l, pm(t), t = t.next;
      while (t !== i);
    }
    e.action = null;
  }
  function pm(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function mm(e, t) {
    return t;
  }
  function hm(e, t) {
    if (we) {
      var l = Ge.formState;
      if (l !== null) {
        e: {
          var i = Ce;
          if (we) {
            if (Ye) {
              t: {
                for (var u = Ye, c = rn; u.nodeType !== 8; ) {
                  if (!c) {
                    u = null;
                    break t;
                  }
                  if (u = cn(
                    u.nextSibling
                  ), u === null) {
                    u = null;
                    break t;
                  }
                }
                c = u.data, u = c === "F!" || c === "F" ? u : null;
              }
              if (u) {
                Ye = cn(
                  u.nextSibling
                ), i = u.data === "F!";
                break e;
              }
            }
            El(i);
          }
          i = !1;
        }
        i && (t = l[0]);
      }
    }
    return l = Ot(), l.memoizedState = l.baseState = t, i = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: mm,
      lastRenderedState: t
    }, l.queue = i, l = Um.bind(
      null,
      Ce,
      i
    ), i.dispatch = l, i = vs(!1), c = ws.bind(
      null,
      Ce,
      !1,
      i.queue
    ), i = Ot(), u = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, i.queue = u, l = Lb.bind(
      null,
      Ce,
      u,
      c,
      l
    ), u.dispatch = l, i.memoizedState = e, [t, l, !1];
  }
  function vm(e) {
    var t = et();
    return ym(t, qe, e);
  }
  function ym(e, t, l) {
    if (t = ms(
      e,
      t,
      mm
    )[0], e = jr(nl)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var i = co(t);
      } catch (g) {
        throw g === Ki ? wr : g;
      }
    else i = t;
    t = et();
    var u = t.queue, c = u.dispatch;
    return l !== t.memoizedState && (Ce.flags |= 2048, ta(
      9,
      { destroy: void 0 },
      Vb.bind(null, u, l),
      null
    )), [i, c, e];
  }
  function Vb(e, t) {
    e.action = t;
  }
  function Sm(e) {
    var t = et(), l = qe;
    if (l !== null)
      return ym(t, l, e);
    et(), t = t.memoizedState, l = et();
    var i = l.queue.dispatch;
    return l.memoizedState = e, [t, i, !1];
  }
  function ta(e, t, l, i) {
    return e = { tag: e, create: l, deps: i, inst: t, next: null }, t = Ce.updateQueue, t === null && (t = Nr(), Ce.updateQueue = t), l = t.lastEffect, l === null ? t.lastEffect = e.next = e : (i = l.next, l.next = e, e.next = i, t.lastEffect = e), e;
  }
  function xm() {
    return et().memoizedState;
  }
  function Ur(e, t, l, i) {
    var u = Ot();
    Ce.flags |= e, u.memoizedState = ta(
      1 | t,
      { destroy: void 0 },
      l,
      i === void 0 ? null : i
    );
  }
  function Hr(e, t, l, i) {
    var u = et();
    i = i === void 0 ? null : i;
    var c = u.memoizedState.inst;
    qe !== null && i !== null && cs(i, qe.memoizedState.deps) ? u.memoizedState = ta(t, c, l, i) : (Ce.flags |= e, u.memoizedState = ta(
      1 | t,
      c,
      l,
      i
    ));
  }
  function bm(e, t) {
    Ur(8390656, 8, e, t);
  }
  function Ss(e, t) {
    Hr(2048, 8, e, t);
  }
  function Bb(e) {
    Ce.flags |= 4;
    var t = Ce.updateQueue;
    if (t === null)
      t = Nr(), Ce.updateQueue = t, t.events = [e];
    else {
      var l = t.events;
      l === null ? t.events = [e] : l.push(e);
    }
  }
  function Cm(e) {
    var t = et().memoizedState;
    return Bb({ ref: t, nextImpl: e }), function() {
      if ((je & 2) !== 0) throw Error(r(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function _m(e, t) {
    return Hr(4, 2, e, t);
  }
  function wm(e, t) {
    return Hr(4, 4, e, t);
  }
  function Em(e, t) {
    if (typeof t == "function") {
      e = e();
      var l = t(e);
      return function() {
        typeof l == "function" ? l() : t(null);
      };
    }
    if (t != null)
      return e = e(), t.current = e, function() {
        t.current = null;
      };
  }
  function Rm(e, t, l) {
    l = l != null ? l.concat([e]) : null, Hr(4, 4, Em.bind(null, t, e), l);
  }
  function xs() {
  }
  function Tm(e, t) {
    var l = et();
    t = t === void 0 ? null : t;
    var i = l.memoizedState;
    return t !== null && cs(t, i[1]) ? i[0] : (l.memoizedState = [e, t], e);
  }
  function Om(e, t) {
    var l = et();
    t = t === void 0 ? null : t;
    var i = l.memoizedState;
    if (t !== null && cs(t, i[1]))
      return i[0];
    if (i = e(), Si) {
      xl(!0);
      try {
        e();
      } finally {
        xl(!1);
      }
    }
    return l.memoizedState = [i, t], i;
  }
  function bs(e, t, l) {
    return l === void 0 || (tl & 1073741824) !== 0 && (Ae & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = l, e = Vh(), Ce.lanes |= e, Ll |= e, l);
  }
  function Am(e, t, l, i) {
    return Yt(l, t) ? l : Ml.current !== null ? (e = bs(e, l, i), Yt(e, t) || (at = !0), e) : (tl & 106) === 0 || (tl & 1073741824) !== 0 && (Ae & 261930) === 0 ? (at = !0, e.memoizedState = l) : (e = Vh(), Ce.lanes |= e, Ll |= e, t);
  }
  function Dm(e, t, l, i, u) {
    var c = re.p;
    re.p = c !== 0 && 8 > c ? c : 8;
    var g = J.T, S = {};
    S.types = g !== null ? g.types : null, J.T = S, ws(e, !1, t, l);
    try {
      var T = u(), H = J.S;
      if (H !== null && H(S, T), T !== null && typeof T == "object" && typeof T.then == "function") {
        var q = jb(
          T,
          i
        );
        so(
          e,
          t,
          q,
          Qt(e)
        );
      } else
        so(
          e,
          t,
          i,
          Qt(e)
        );
    } catch ($) {
      so(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: $ },
        Qt()
      );
    } finally {
      re.p = c, g !== null && S.types !== null && (g.types = S.types), J.T = g;
    }
  }
  function Ib() {
  }
  function Cs(e, t, l, i) {
    if (e.tag !== 5) throw Error(r(476));
    var u = Mm(e).queue;
    Dm(
      e,
      u,
      t,
      ye,
      l === null ? Ib : function() {
        return Nm(e), l(i);
      }
    );
  }
  function Mm(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: ye,
      baseState: ye,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: nl,
        lastRenderedState: ye
      },
      next: null
    };
    var l = {};
    return t.next = {
      memoizedState: l,
      baseState: l,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: nl,
        lastRenderedState: l
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function Nm(e) {
    var t = Mm(e);
    t.next === null && (t = e.alternate.memoizedState), so(
      e,
      t.next.queue,
      {},
      Qt()
    );
  }
  function _s() {
    return yt(xa);
  }
  function zm() {
    return et().memoizedState;
  }
  function jm() {
    return et().memoizedState;
  }
  function Pb(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var l = Qt();
          e = Al(l);
          var i = Dl(t, e, l);
          i !== null && (Ht(i, t, l), io(i, t, l)), t = { cache: Kc() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function qb(e, t, l) {
    var i = Qt();
    l = {
      lane: i,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Lr(e) ? Hm(t, l) : (l = qc(e, t, l, i), l !== null && (Ht(l, e, i), Lm(l, t, i)));
  }
  function Um(e, t, l) {
    var i = Qt();
    so(e, t, l, i);
  }
  function so(e, t, l, i) {
    var u = {
      lane: i,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Lr(e)) Hm(t, u);
    else {
      var c = e.alternate;
      if (e.lanes === 0 && (c === null || c.lanes === 0) && (c = t.lastRenderedReducer, c !== null))
        try {
          var g = t.lastRenderedState, S = c(g, l);
          if (u.hasEagerState = !0, u.eagerState = S, Yt(S, g))
            return pr(e, t, u, 0), Ge === null && gr(), !1;
        } catch {
        } finally {
        }
      if (l = qc(e, t, u, i), l !== null)
        return Ht(l, e, i), Lm(l, t, i), !0;
    }
    return !1;
  }
  function ws(e, t, l, i) {
    if (i = {
      lane: 2,
      revertLane: mf(),
      gesture: null,
      action: i,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Lr(e)) {
      if (t) throw Error(r(479));
    } else
      t = qc(
        e,
        l,
        i,
        2
      ), t !== null && Ht(t, e, 2);
  }
  function Lr(e) {
    var t = e.alternate;
    return e === Ce || t !== null && t === Ce;
  }
  function Hm(e, t) {
    Wi = Dr = !0;
    var l = e.pending;
    l === null ? t.next = t : (t.next = l.next, l.next = t), e.pending = t;
  }
  function Lm(e, t, l) {
    if ((l & 4194048) !== 0) {
      var i = t.lanes;
      i &= e.pendingLanes, l |= i, t.lanes = l, Vg(e, l);
    }
  }
  var Vr = {
    readContext: yt,
    use: zr,
    useCallback: Ke,
    useContext: Ke,
    useEffect: Ke,
    useImperativeHandle: Ke,
    useLayoutEffect: Ke,
    useInsertionEffect: Ke,
    useMemo: Ke,
    useReducer: Ke,
    useRef: Ke,
    useState: Ke,
    useDebugValue: Ke,
    useDeferredValue: Ke,
    useTransition: Ke,
    useSyncExternalStore: Ke,
    useId: Ke,
    useHostTransitionStatus: Ke,
    useFormState: Ke,
    useActionState: Ke,
    useOptimistic: Ke,
    useMemoCache: Ke,
    useCacheRefresh: Ke,
    useEffectEvent: Ke
  }, Vm = {
    readContext: yt,
    use: zr,
    useCallback: function(e, t) {
      return Ot().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: yt,
    useEffect: bm,
    useImperativeHandle: function(e, t, l) {
      l = l != null ? l.concat([e]) : null, Ur(
        4194308,
        4,
        Em.bind(null, t, e),
        l
      );
    },
    useLayoutEffect: function(e, t) {
      return Ur(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      Ur(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var l = Ot();
      t = t === void 0 ? null : t;
      var i = e();
      if (Si) {
        xl(!0);
        try {
          e();
        } finally {
          xl(!1);
        }
      }
      return l.memoizedState = [i, t], i;
    },
    useReducer: function(e, t, l) {
      var i = Ot();
      if (l !== void 0) {
        var u = l(t);
        if (Si) {
          xl(!0);
          try {
            l(t);
          } finally {
            xl(!1);
          }
        }
      } else u = t;
      return i.memoizedState = i.baseState = u, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: u
      }, i.queue = e, e = e.dispatch = qb.bind(
        null,
        Ce,
        e
      ), [i.memoizedState, e];
    },
    useRef: function(e) {
      var t = Ot();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = vs(e);
      var t = e.queue, l = Um.bind(null, Ce, t);
      return t.dispatch = l, [e.memoizedState, l];
    },
    useDebugValue: xs,
    useDeferredValue: function(e, t) {
      var l = Ot();
      return bs(l, e, t);
    },
    useTransition: function() {
      var e = vs(!1);
      return e = Dm.bind(
        null,
        Ce,
        e.queue,
        !0,
        !1
      ), Ot().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, l) {
      var i = Ce, u = Ot();
      if (we) {
        if (l === void 0)
          throw Error(r(407));
        l = l();
      } else {
        if (l = t(), Ge === null)
          throw Error(r(349));
        (Ae & 127) !== 0 || am(i, t, l);
      }
      u.memoizedState = l;
      var c = { value: l, getSnapshot: t };
      return u.queue = c, bm(rm.bind(null, i, c, e), [
        e
      ]), i.flags |= 2048, ta(
        9,
        { destroy: void 0 },
        om.bind(
          null,
          i,
          c,
          l,
          t
        ),
        null
      ), l;
    },
    useId: function() {
      var e = Ot(), t = Ge.identifierPrefix;
      if (we) {
        var l = Rn, i = En;
        l = (i & ~(1 << 32 - qt(i) - 1)).toString(32) + l, t = "_" + t + "R_" + l, l = Mr++, 0 < l && (t += "H" + l.toString(32)), t += "_";
      } else
        l = Ub++, t = "_" + t + "r_" + l.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: _s,
    useFormState: hm,
    useActionState: hm,
    useOptimistic: function(e) {
      var t = Ot();
      t.memoizedState = t.baseState = e;
      var l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = l, t = ws.bind(
        null,
        Ce,
        !0,
        l
      ), l.dispatch = t, [e, t];
    },
    useMemoCache: ps,
    useCacheRefresh: function() {
      return Ot().memoizedState = Pb.bind(
        null,
        Ce
      );
    },
    useEffectEvent: function(e) {
      var t = Ot(), l = { impl: e };
      return t.memoizedState = l, function() {
        if ((je & 2) !== 0)
          throw Error(r(440));
        return l.impl.apply(void 0, arguments);
      };
    }
  }, Bm = {
    readContext: yt,
    use: zr,
    useCallback: Tm,
    useContext: yt,
    useEffect: Ss,
    useImperativeHandle: Rm,
    useInsertionEffect: _m,
    useLayoutEffect: wm,
    useMemo: Om,
    useReducer: jr,
    useRef: xm,
    useState: function() {
      return jr(nl);
    },
    useDebugValue: xs,
    useDeferredValue: function(e, t) {
      var l = et();
      return Am(
        l,
        qe.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = jr(nl)[0], t = et().memoizedState;
      return [
        typeof e == "boolean" ? e : co(e),
        t
      ];
    },
    useSyncExternalStore: im,
    useId: zm,
    useHostTransitionStatus: _s,
    useFormState: vm,
    useActionState: vm,
    useOptimistic: function(e, t) {
      var l = et();
      return sm(l, qe, e, t);
    },
    useMemoCache: ps,
    useCacheRefresh: jm,
    useEffectEvent: Cm
  }, Gb = {
    readContext: yt,
    use: zr,
    useCallback: Tm,
    useContext: yt,
    useEffect: Ss,
    useImperativeHandle: Rm,
    useInsertionEffect: _m,
    useLayoutEffect: wm,
    useMemo: Om,
    useReducer: hs,
    useRef: xm,
    useState: function() {
      return hs(nl);
    },
    useDebugValue: xs,
    useDeferredValue: function(e, t) {
      var l = et();
      return qe === null ? bs(l, e, t) : Am(
        l,
        qe.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = hs(nl)[0], t = et().memoizedState;
      return [
        typeof e == "boolean" ? e : co(e),
        t
      ];
    },
    useSyncExternalStore: im,
    useId: zm,
    useHostTransitionStatus: _s,
    useFormState: Sm,
    useActionState: Sm,
    useOptimistic: function(e, t) {
      var l = et();
      return qe !== null ? sm(l, qe, e, t) : (l.baseState = e, [e, l.queue.dispatch]);
    },
    useMemoCache: ps,
    useCacheRefresh: jm,
    useEffectEvent: Cm
  };
  function Es(e, t, l, i) {
    t = e.memoizedState, l = l(i, t), l = l == null ? t : B({}, t, l), e.memoizedState = l, e.lanes === 0 && (e.updateQueue.baseState = l);
  }
  var Rs = {
    enqueueSetState: function(e, t, l) {
      e = e._reactInternals;
      var i = Qt(), u = Al(i);
      u.payload = t, l != null && (u.callback = l), t = Dl(e, u, i), t !== null && (Ht(t, e, i), io(t, e, i));
    },
    enqueueReplaceState: function(e, t, l) {
      e = e._reactInternals;
      var i = Qt(), u = Al(i);
      u.tag = 1, u.payload = t, l != null && (u.callback = l), t = Dl(e, u, i), t !== null && (Ht(t, e, i), io(t, e, i));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var l = Qt(), i = Al(l);
      i.tag = 2, t != null && (i.callback = t), t = Dl(e, i, l), t !== null && (Ht(t, e, l), io(t, e, l));
    }
  };
  function Im(e, t, l, i, u, c, g) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(i, c, g) : t.prototype && t.prototype.isPureReactComponent ? !Za(l, i) || !Za(u, c) : !0;
  }
  function Pm(e, t, l, i) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(l, i), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(l, i), t.state !== e && Rs.enqueueReplaceState(t, t.state, null);
  }
  function xi(e, t) {
    var l = t;
    if ("ref" in t) {
      l = {};
      for (var i in t)
        i !== "ref" && (l[i] = t[i]);
    }
    if (e = e.defaultProps) {
      l === t && (l = B({}, l));
      for (var u in e)
        l[u] === void 0 && (l[u] = e[u]);
    }
    return l;
  }
  function qm(e) {
    dr(e);
  }
  function Gm(e) {
    console.error(e);
  }
  function Ym(e) {
    dr(e);
  }
  function Br(e, t) {
    try {
      var l = e.onUncaughtError;
      l(t.value, { componentStack: t.stack });
    } catch (i) {
      setTimeout(function() {
        throw i;
      });
    }
  }
  function Fm(e, t, l) {
    try {
      var i = e.onCaughtError;
      i(l.value, {
        componentStack: l.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (u) {
      setTimeout(function() {
        throw u;
      });
    }
  }
  function Ts(e, t, l) {
    return l = Al(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      Br(e, t);
    }, l;
  }
  function Xm(e) {
    return e = Al(e), e.tag = 3, e;
  }
  function km(e, t, l, i) {
    var u = l.type.getDerivedStateFromError;
    if (typeof u == "function") {
      var c = i.value;
      e.payload = function() {
        return u(c);
      }, e.callback = function() {
        Fm(t, l, i);
      };
    }
    var g = l.stateNode;
    g !== null && typeof g.componentDidCatch == "function" && (e.callback = function() {
      Fm(t, l, i), typeof u != "function" && (Vl === null ? Vl = /* @__PURE__ */ new Set([this]) : Vl.add(this));
      var S = i.stack;
      this.componentDidCatch(i.value, {
        componentStack: S !== null ? S : ""
      });
    });
  }
  function Yb(e, t, l, i, u) {
    if (l.flags |= 32768, i !== null && typeof i == "object" && typeof i.then == "function") {
      if (t = l.alternate, t !== null && di(
        t,
        l,
        u,
        !0
      ), l = St.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
          case 19:
            return Et === null ? ou() : l.alternate === null && Je === 0 && (Je = 3), l.flags &= -257, l.flags |= 65536, l.lanes = u, i === Er ? l.flags |= 16384 : (t = l.updateQueue, t === null ? l.updateQueue = /* @__PURE__ */ new Set([i]) : t.add(i), df(e, i, u)), !1;
          case 22:
            return l.flags |= 65536, i === Er ? l.flags |= 16384 : (t = l.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([i])
            }, l.updateQueue = t) : (l = t.retryQueue, l === null ? t.retryQueue = /* @__PURE__ */ new Set([i]) : l.add(i)), df(e, i, u)), !1;
        }
        throw Error(r(435, l.tag));
      }
      return df(e, i, u), ou(), !1;
    }
    if (we)
      return t = St.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = u, i !== kc && (e = Error(r(422), { cause: i }), Wa(ln(e, l)))) : (i !== kc && (t = Error(r(423), {
        cause: i
      }), Wa(
        ln(t, l)
      )), e = e.current.alternate, e.flags |= 65536, u &= -u, e.lanes |= u, i = ln(i, l), u = Ts(
        e.stateNode,
        i,
        u
      ), ls(e, u), Je !== 4 && (Je = 2)), !1;
    var c = Error(r(520), { cause: i });
    if (c = ln(c, l), So === null ? So = [c] : So.push(c), Je !== 4 && (Je = 2), t === null) return !0;
    i = ln(i, l), l = t;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, e = u & -u, l.lanes |= e, e = Ts(l.stateNode, i, e), ls(l, e), !1;
        case 1:
          if (t = l.type, c = l.stateNode, (l.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || c !== null && typeof c.componentDidCatch == "function" && (Vl === null || !Vl.has(c))))
            return l.flags |= 65536, u &= -u, l.lanes |= u, u = Xm(u), km(
              u,
              e,
              l,
              i
            ), ls(l, u), !1;
          break;
        case 22:
          if (l.memoizedState !== null)
            return l.flags |= 65536, !1;
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var Os = Error(r(461)), at = !1;
  function ut(e, t, l, i) {
    t.child = e === null ? Kp(t, null, l, i) : yi(
      t,
      e.child,
      l,
      i
    );
  }
  function $m(e, t, l, i, u) {
    l = l.render;
    var c = t.ref;
    if ("ref" in i) {
      var g = {};
      for (var S in i)
        S !== "ref" && (g[S] = i[S]);
    } else g = i;
    return gi(t), i = ss(
      e,
      t,
      l,
      g,
      c,
      u
    ), S = fs(), e !== null && !at ? (ds(e, t, u), ll(e, t, u)) : (we && S && yr(t), t.flags |= 1, ut(e, t, i, u), t.child);
  }
  function Qm(e, t, l, i, u) {
    if (e === null) {
      var c = l.type;
      return typeof c == "function" && !Gc(c) && c.defaultProps === void 0 && l.compare === null ? (t.tag = 15, t.type = c, Zm(
        e,
        t,
        c,
        i,
        u
      )) : (e = hr(
        l.type,
        null,
        i,
        t,
        t.mode,
        u
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (c = e.child, !Hs(e, u)) {
      var g = c.memoizedProps;
      if (l = l.compare, l = l !== null ? l : Za, l(g, i) && e.ref === t.ref)
        return ll(e, t, u);
    }
    return t.flags |= 1, e = Kn(c, i), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Zm(e, t, l, i, u) {
    if (e !== null) {
      var c = e.memoizedProps;
      if (Za(c, i) && e.ref === t.ref)
        if (at = !1, t.pendingProps = i = c, Hs(e, u))
          (e.flags & 131072) !== 0 && (at = !0);
        else
          return t.lanes = e.lanes, ll(e, t, u);
    }
    return As(
      e,
      t,
      l,
      i,
      u
    );
  }
  function Km(e, t, l, i) {
    var u = i.children, c = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), i.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (c = c !== null ? c.baseLanes | l : l, e !== null) {
          for (i = t.child = e.child, u = 0; i !== null; )
            u = u | i.lanes | i.childLanes, i = i.sibling;
          i = u & ~c;
        } else i = 0, t.child = null;
        return Jm(
          e,
          t,
          c,
          l,
          i
        );
      }
      if ((l & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && _r(
          t,
          c !== null ? c.cachePool : null
        ), c !== null ? em(t, c) : as(), tm(t);
      else
        return i = t.lanes = 536870912, Jm(
          e,
          t,
          c !== null ? c.baseLanes | l : l,
          l,
          i
        );
    } else
      c !== null ? (_r(t, c.cachePool), em(t, c), zl(), t.memoizedState = null) : (e !== null && _r(t, null), as(), zl());
    return ut(e, t, u, l), t.child;
  }
  function fo(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function Jm(e, t, l, i, u) {
    var c = Wc();
    return c = c === null ? null : { parent: lt._currentValue, pool: c }, t.memoizedState = {
      baseLanes: l,
      cachePool: c
    }, e !== null && _r(t, null), as(), tm(t), e !== null && di(e, t, i, !0), t.childLanes = u, null;
  }
  function Ir(e, t) {
    return t = Pr(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Wm(e, t, l) {
    return yi(t, e.child, null, l), e = Ir(t, t.pendingProps), e.flags |= 2, Ft(t), t.memoizedState = null, e;
  }
  function Fb(e, t, l) {
    var i = t.pendingProps, u = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (we) {
        if (i.mode === "hidden")
          return e = Ir(t, i), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, fo(null, e);
        if (rs(t), (e = Ye) ? (e = Ev(
          e,
          rn
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: _l !== null ? { id: En, overflow: Rn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = Hp(e), l.return = t, t.child = l, pt = t, Ye = null)) : e = null, e === null) throw El(t);
        return t.lanes = 536870912, null;
      }
      return Ir(t, i);
    }
    var c = e.memoizedState;
    if (c !== null) {
      var g = c.dehydrated;
      if (rs(t), u)
        if (t.flags & 256)
          t.flags &= -257, t = Wm(
            e,
            t,
            l
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(r(558));
      else if (at || di(e, t, l, !1), u = (l & e.childLanes) !== 0, at || u) {
        if (Ml.current === null) {
          if (i = Ge, i !== null && (g = Bg(i, l), g !== 0 && g !== c.retryLane))
            throw c.retryLane = g, ui(e, g), Ht(i, e, g), Os;
          ou();
        }
        t = Wm(
          e,
          t,
          l
        );
      } else
        e = c.treeContext, Ye = cn(g.nextSibling), pt = t, we = !0, wl = null, rn = !1, e !== null && Bp(t, e), t = Ir(t, i), t.flags |= 134221824;
      return t;
    }
    return e = Kn(e.child, {
      mode: i.mode,
      children: i.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function na(e, t) {
    var l = t.ref;
    if (l === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object")
        throw Error(r(284));
      (e === null || e.ref !== l) && (t.flags |= 4194816);
    }
  }
  function As(e, t, l, i, u) {
    return gi(t), l = ss(
      e,
      t,
      l,
      i,
      void 0,
      u
    ), i = fs(), e !== null && !at ? (ds(e, t, u), ll(e, t, u)) : (we && i && yr(t), t.flags |= 1, ut(e, t, l, u), t.child);
  }
  function eh(e, t, l, i, u, c) {
    return gi(t), t.updateQueue = null, l = lm(
      t,
      i,
      l,
      u
    ), nm(e), i = fs(), e !== null && !at ? (ds(e, t, c), ll(e, t, c)) : (we && i && yr(t), t.flags |= 1, ut(e, t, l, c), t.child);
  }
  function th(e, t, l, i, u) {
    if (gi(t), t.stateNode === null) {
      var c = Xi, g = l.contextType;
      typeof g == "object" && g !== null && (c = yt(g)), c = new l(i, c), t.memoizedState = c.state !== null && c.state !== void 0 ? c.state : null, c.updater = Rs, t.stateNode = c, c._reactInternals = t, c = t.stateNode, c.props = i, c.state = t.memoizedState, c.refs = {}, ts(t), g = l.contextType, c.context = typeof g == "object" && g !== null ? yt(g) : Xi, c.state = t.memoizedState, g = l.getDerivedStateFromProps, typeof g == "function" && (Es(
        t,
        l,
        g,
        i
      ), c.state = t.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof c.getSnapshotBeforeUpdate == "function" || typeof c.UNSAFE_componentWillMount != "function" && typeof c.componentWillMount != "function" || (g = c.state, typeof c.componentWillMount == "function" && c.componentWillMount(), typeof c.UNSAFE_componentWillMount == "function" && c.UNSAFE_componentWillMount(), g !== c.state && Rs.enqueueReplaceState(c, c.state, null), oo(t, i, c, u), ao(), c.state = t.memoizedState), typeof c.componentDidMount == "function" && (t.flags |= 4194308), i = !0;
    } else if (e === null) {
      c = t.stateNode;
      var S = t.memoizedProps, T = xi(l, S);
      c.props = T;
      var H = c.context, q = l.contextType;
      g = Xi, typeof q == "object" && q !== null && (g = yt(q));
      var $ = l.getDerivedStateFromProps;
      q = typeof $ == "function" || typeof c.getSnapshotBeforeUpdate == "function", S = t.pendingProps !== S, q || typeof c.UNSAFE_componentWillReceiveProps != "function" && typeof c.componentWillReceiveProps != "function" || (S || H !== g) && Pm(
        t,
        c,
        i,
        g
      ), Ol = !1;
      var z = t.memoizedState;
      c.state = z, oo(t, i, c, u), ao(), H = t.memoizedState, S || z !== H || Ol ? (typeof $ == "function" && (Es(
        t,
        l,
        $,
        i
      ), H = t.memoizedState), (T = Ol || Im(
        t,
        l,
        T,
        i,
        z,
        H,
        g
      )) ? (q || typeof c.UNSAFE_componentWillMount != "function" && typeof c.componentWillMount != "function" || (typeof c.componentWillMount == "function" && c.componentWillMount(), typeof c.UNSAFE_componentWillMount == "function" && c.UNSAFE_componentWillMount()), typeof c.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof c.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = i, t.memoizedState = H), c.props = i, c.state = H, c.context = g, i = T) : (typeof c.componentDidMount == "function" && (t.flags |= 4194308), i = !1);
    } else {
      c = t.stateNode, ns(e, t), g = t.memoizedProps, q = xi(l, g), c.props = q, $ = t.pendingProps, z = c.context, H = l.contextType, T = Xi, typeof H == "object" && H !== null && (T = yt(H)), S = l.getDerivedStateFromProps, (H = typeof S == "function" || typeof c.getSnapshotBeforeUpdate == "function") || typeof c.UNSAFE_componentWillReceiveProps != "function" && typeof c.componentWillReceiveProps != "function" || (g !== $ || z !== T) && Pm(
        t,
        c,
        i,
        T
      ), Ol = !1, z = t.memoizedState, c.state = z, oo(t, i, c, u), ao();
      var P = t.memoizedState;
      g !== $ || z !== P || Ol || e !== null && e.dependencies !== null && br(e.dependencies) ? (typeof S == "function" && (Es(
        t,
        l,
        S,
        i
      ), P = t.memoizedState), (q = Ol || Im(
        t,
        l,
        q,
        i,
        z,
        P,
        T
      ) || e !== null && e.dependencies !== null && br(e.dependencies)) ? (H || typeof c.UNSAFE_componentWillUpdate != "function" && typeof c.componentWillUpdate != "function" || (typeof c.componentWillUpdate == "function" && c.componentWillUpdate(i, P, T), typeof c.UNSAFE_componentWillUpdate == "function" && c.UNSAFE_componentWillUpdate(
        i,
        P,
        T
      )), typeof c.componentDidUpdate == "function" && (t.flags |= 4), typeof c.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof c.componentDidUpdate != "function" || g === e.memoizedProps && z === e.memoizedState || (t.flags |= 4), typeof c.getSnapshotBeforeUpdate != "function" || g === e.memoizedProps && z === e.memoizedState || (t.flags |= 1024), t.memoizedProps = i, t.memoizedState = P), c.props = i, c.state = P, c.context = T, i = q) : (typeof c.componentDidUpdate != "function" || g === e.memoizedProps && z === e.memoizedState || (t.flags |= 4), typeof c.getSnapshotBeforeUpdate != "function" || g === e.memoizedProps && z === e.memoizedState || (t.flags |= 1024), i = !1);
    }
    return c = i, na(e, t), i = (t.flags & 128) !== 0, c || i ? (c = t.stateNode, l = i && typeof l.getDerivedStateFromError != "function" ? null : c.render(), t.flags |= 1, e !== null && i ? (t.child = yi(
      t,
      e.child,
      null,
      u
    ), t.child = yi(
      t,
      null,
      l,
      u
    )) : ut(e, t, l, u), t.memoizedState = c.state, e = t.child) : e = ll(
      e,
      t,
      u
    ), e;
  }
  function nh(e, t, l, i) {
    return si(), t.flags |= 256, ut(e, t, l, i), t.child;
  }
  var Ds = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Ms(e) {
    return { baseLanes: e, cachePool: Fp() };
  }
  function Ns(e, t, l) {
    return e = e !== null ? e.childLanes & ~l : 0, t && (e |= $t), e;
  }
  function lh(e, t, l) {
    var i = t.pendingProps, u = !1, c = (t.flags & 128) !== 0, g;
    if ((g = c) || (g = e !== null && e.memoizedState === null ? !1 : (xt.current & 2) !== 0), g && (u = !0, t.flags &= -129), g = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (we) {
        if (u ? Nl(t) : zl(), (e = Ye) ? (e = Ev(
          e,
          rn
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: _l !== null ? { id: En, overflow: Rn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = Hp(e), l.return = t, t.child = l, pt = t, Ye = null)) : e = null, e === null) throw El(t);
        return Nf(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return c = i.children, i = i.fallback, u ? (zl(), u = t.mode, c = Pr(
        { mode: "hidden", children: c },
        u
      ), i = ci(
        i,
        u,
        l,
        null
      ), c.return = t, i.return = t, c.sibling = i, t.child = c, i = t.child, i.memoizedState = Ms(l), i.childLanes = Ns(
        e,
        g,
        l
      ), t.memoizedState = Ds, fo(null, i)) : (Nl(t), zs(t, c));
    }
    var S = e.memoizedState;
    if (S !== null) {
      var T = S.dehydrated;
      if (T !== null)
        return Xb(
          e,
          t,
          c,
          g,
          i,
          T,
          S,
          l
        );
    }
    return u ? (zl(), u = i.fallback, c = t.mode, S = e.child, T = S.sibling, i = Kn(S, {
      mode: "hidden",
      children: i.children
    }), i.subtreeFlags = S.subtreeFlags & 1206910976, T !== null ? u = Kn(T, u) : (u = ci(
      u,
      c,
      l,
      null
    ), u.flags |= 2), u.return = t, i.return = t, i.sibling = u, t.child = i, fo(null, i), i = t.child, u = e.child.memoizedState, u === null ? u = Ms(l) : (c = u.cachePool, c !== null ? (S = lt._currentValue, c = c.parent !== S ? { parent: S, pool: S } : c) : c = Fp(), u = {
      baseLanes: u.baseLanes | l,
      cachePool: c
    }), i.memoizedState = u, i.childLanes = Ns(
      e,
      g,
      l
    ), t.memoizedState = Ds, fo(e.child, i)) : (Nl(t), l = e.child, e = l.sibling, l = Kn(l, {
      mode: "visible",
      children: i.children
    }), l.return = t, l.sibling = null, e !== null && (g = t.deletions, g === null ? (t.deletions = [e], t.flags |= 16) : g.push(e)), t.child = l, t.memoizedState = null, l);
  }
  function zs(e, t) {
    return t = Pr(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function Pr(e, t) {
    return e = Nt(22, e, null, t), e.lanes = 0, e;
  }
  function qr(e, t, l) {
    return yi(t, e.child, null, l), e = zs(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function Xb(e, t, l, i, u, c, g, S) {
    if (l)
      return t.flags & 256 ? (Nl(t), t.flags &= -257, qr(
        e,
        t,
        S
      )) : t.memoizedState !== null ? (zl(), t.child = e.child, t.flags |= 128, null) : (zl(), c = u.fallback, g = t.mode, u = Pr(
        { mode: "visible", children: u.children },
        g
      ), c = ci(
        c,
        g,
        S,
        null
      ), c.flags |= 2, u.return = t, c.return = t, u.sibling = c, t.child = u, yi(t, e.child, null, S), u = t.child, u.memoizedState = Ms(S), u.childLanes = Ns(
        e,
        i,
        S
      ), t.memoizedState = Ds, fo(null, u));
    if (Nl(t), Nf(c)) {
      if (i = c.nextSibling && c.nextSibling.dataset, i) var T = i.dgst;
      return i = T, i !== "" && (u = Error(r(419)), u.stack = "", u.digest = i, Wa({ value: u, source: null, stack: null })), qr(
        e,
        t,
        S
      );
    }
    if (at || di(e, t, S, !1), i = (S & e.childLanes) !== 0, at || i) {
      if (Ml.current !== null)
        return qr(
          e,
          t,
          S
        );
      if (i = Ge, i !== null && (u = Bg(
        i,
        S
      ), u !== 0 && u !== g.retryLane))
        throw g.retryLane = u, ui(e, u), Ht(i, e, u), Os;
      return Mf(c) || ou(), qr(
        e,
        t,
        S
      );
    }
    return Mf(c) ? (t.flags |= 192, t.child = e.child, null) : (e = g.treeContext, Ye = cn(c.nextSibling), pt = t, we = !0, wl = null, rn = !1, e !== null && Bp(t, e), t = zs(
      t,
      u.children
    ), t.flags |= 134221824, t);
  }
  function ih(e, t, l) {
    e.lanes |= t;
    var i = e.alternate;
    i !== null && (i.lanes |= t), xr(e.return, t, l);
  }
  function ah(e) {
    for (var t = null; e !== null; ) {
      var l = e.alternate;
      l !== null && Ar(l) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function Gr(e, t, l, i, u, c) {
    var g = e.memoizedState;
    g === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: i,
      tail: l,
      tailMode: u,
      treeForkCount: c
    } : (g.isBackwards = t, g.rendering = null, g.renderingStartTime = 0, g.last = i, g.tail = l, g.tailMode = u, g.treeForkCount = c);
  }
  function js(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var l = t.sibling;
      t.sibling = e.child, e.child = t, t = l;
    }
  }
  function Us(e, t, l) {
    var i = t.pendingProps, u = i.revealOrder, c = i.tail;
    i = i.children;
    var g = xt.current;
    if (t.flags & 128)
      return ro(t, g), null;
    var S = (g & 2) !== 0;
    if (S ? (g = g & 1 | 2, t.flags |= 128) : g &= 1, ro(t, g), u === "backwards" && e !== null ? (js(e), ut(e, t, i, l), js(e)) : ut(e, t, i, l), i = we ? Ja : 0, !S && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && ih(e, l, t);
        else if (e.tag === 19)
          ih(e, l, t);
        else if (e.child !== null) {
          e.child.return = e, e = e.child;
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t)
            break e;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
    switch (u) {
      case "backwards":
        l = ah(t.child), l === null ? (u = t.child, t.child = null) : (u = l.sibling, l.sibling = null, js(t)), Gr(
          t,
          !0,
          u,
          null,
          c,
          i
        );
        break;
      case "unstable_legacy-backwards":
        for (l = null, u = t.child, t.child = null; u !== null; ) {
          if (e = u.alternate, e !== null && Ar(e) === null) {
            t.child = u;
            break;
          }
          e = u.sibling, u.sibling = l, l = u, u = e;
        }
        Gr(
          t,
          !0,
          l,
          null,
          c,
          i
        );
        break;
      case "together":
        Gr(
          t,
          !1,
          null,
          null,
          void 0,
          i
        );
        break;
      case "independent":
        t.memoizedState = null;
        break;
      default:
        l = ah(t.child), l === null ? (u = t.child, t.child = null) : (u = l.sibling, l.sibling = null), Gr(
          t,
          !1,
          u,
          l,
          c,
          i
        );
    }
    return t.child;
  }
  function oh(e, t, l) {
    var i = t.pendingProps;
    return Rl(t, t.type, i.value), ut(e, t, i.children, l), t.child;
  }
  function ll(e, t, l) {
    if (e !== null && (t.dependencies = e.dependencies), Ll |= t.lanes, (l & t.childLanes) === 0)
      if (e !== null) {
        if (di(
          e,
          t,
          l,
          !1
        ), (l & t.childLanes) === 0)
          return null;
      } else return null;
    if (e !== null && t.child !== e.child)
      throw Error(r(153));
    if (t.child !== null) {
      for (e = t.child, l = Kn(e, e.pendingProps), t.child = l, l.return = t; e.sibling !== null; )
        e = e.sibling, l = l.sibling = Kn(e, e.pendingProps), l.return = t;
      l.sibling = null;
    }
    return t.child;
  }
  function Hs(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && br(e)));
  }
  function kb(e, t, l) {
    switch (t.tag) {
      case 3:
        $o(t, t.stateNode.containerInfo), Rl(t, lt, e.memoizedState.cache), si();
        break;
      case 27:
      case 5:
        cc(t);
        break;
      case 4:
        $o(t, t.stateNode.containerInfo);
        break;
      case 10:
        Rl(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, rs(t), null;
        break;
      case 13:
        var i = t.memoizedState;
        if (i !== null) {
          if (i.dehydrated !== null)
            return Nl(t), t.flags |= 128, null;
          i = di(
            e,
            t,
            l,
            !1
          );
          var u = t.child.childLanes;
          return i || (l & u) !== 0 ? lh(e, t, l) : (Nl(t), e = ll(
            e,
            t,
            l
          ), e !== null ? e.sibling : null);
        }
        Nl(t);
        break;
      case 19:
        if (t.flags & 128)
          return Us(
            e,
            t,
            l
          );
        if (u = (e.flags & 128) !== 0, i = (l & t.childLanes) !== 0, i || (di(
          e,
          t,
          l,
          !1
        ), i = (l & t.childLanes) !== 0), u) {
          if (i)
            return Us(
              e,
              t,
              l
            );
          t.flags |= 128;
        }
        if (u = t.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), ro(t, xt.current), i) break;
        return null;
      case 22:
        return t.lanes = 0, Km(
          e,
          t,
          l,
          t.pendingProps
        );
      case 24:
        Rl(t, lt, e.memoizedState.cache);
    }
    return ll(e, t, l);
  }
  function rh(e, t, l) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        at = !0;
      else {
        if (!Hs(e, l) && (t.flags & 128) === 0)
          return at = !1, kb(
            e,
            t,
            l
          );
        at = (e.flags & 131072) !== 0;
      }
    else
      at = !1, we && (t.flags & 1048576) !== 0 && Vp(t, Ja, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var i = t.pendingProps;
          if (e = hi(t.elementType), t.type = e, typeof e == "function")
            Gc(e) ? (i = xi(e, i), t.tag = 1, t = th(
              null,
              t,
              e,
              i,
              l
            )) : (t.tag = 0, t = As(
              null,
              t,
              e,
              i,
              l
            ));
          else {
            if (e != null) {
              var u = e.$$typeof;
              if (u === G) {
                t.tag = 11, t = $m(
                  null,
                  t,
                  e,
                  i,
                  l
                );
                break e;
              } else if (u === te) {
                t.tag = 14, t = Qm(
                  null,
                  t,
                  e,
                  i,
                  l
                );
                break e;
              } else if (u === de) {
                t.tag = 10, t.type = e, t = oh(
                  null,
                  t,
                  l
                );
                break e;
              }
            }
            throw t = be(e) || e, Error(r(306, t, ""));
          }
        }
        return t;
      case 0:
        return As(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 1:
        return i = t.type, u = xi(
          i,
          t.pendingProps
        ), th(
          e,
          t,
          i,
          u,
          l
        );
      case 3:
        e: {
          if ($o(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(r(387));
          i = t.pendingProps;
          var c = t.memoizedState;
          u = c.element, ns(e, t), oo(t, i, null, l);
          var g = t.memoizedState;
          if (i = g.cache, Rl(t, lt, i), i !== c.cache && Zc(
            t,
            [lt],
            l,
            !0
          ), ao(), i = g.element, c.isDehydrated)
            if (c = {
              element: i,
              isDehydrated: !1,
              cache: g.cache
            }, t.updateQueue.baseState = c, t.memoizedState = c, t.flags & 256) {
              t = nh(
                e,
                t,
                i,
                l
              );
              break e;
            } else if (i !== u) {
              u = ln(
                Error(r(424)),
                t
              ), Wa(u), t = nh(
                e,
                t,
                i,
                l
              );
              break e;
            } else {
              switch (e = t.stateNode.containerInfo, e.nodeType) {
                case 9:
                  e = e.body;
                  break;
                default:
                  e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
              }
              for (Ye = cn(e.firstChild), pt = t, we = !0, wl = null, rn = !0, l = Kp(
                t,
                null,
                i,
                l
              ), t.child = l; l; )
                l.flags = l.flags & -3 | 134221824, l = l.sibling;
            }
          else {
            if (si(), i === u) {
              t = ll(
                e,
                t,
                l
              );
              break e;
            }
            ut(e, t, i, l);
          }
          t = t.child;
        }
        return t;
      case 26:
        return na(e, t), e === null ? (l = Nv(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = l : we || (t.stateNode = fv(
          t.type,
          t.pendingProps,
          _n.current,
          t
        )) : t.memoizedState = Nv(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return cc(t), e === null && we && (i = t.stateNode = Ov(
          t.type,
          t.pendingProps,
          _n.current
        ), pt = t, rn = !0, u = Ye, Pl(t.type) ? (zf = u, Ye = cn(i.firstChild)) : Ye = u), ut(
          e,
          t,
          t.pendingProps.children,
          l
        ), na(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && we && ((u = i = Ye) && (i = P1(
          i,
          t.type,
          t.pendingProps,
          rn
        ), i !== null ? (t.stateNode = i, pt = t, Ye = cn(i.firstChild), rn = !1, u = !0) : u = !1), u || El(t)), cc(t), u = t.type, c = t.pendingProps, g = e !== null ? e.memoizedProps : null, i = c.children, wf(u, c) ? i = null : g !== null && wf(u, g) && (t.flags |= 32), t.memoizedState !== null && (u = ss(
          e,
          t,
          Hb,
          null,
          null,
          l
        ), xa._currentValue = u), na(e, t), ut(e, t, i, l), t.child;
      case 6:
        return e === null && we && ((e = l = Ye) && (l = q1(
          l,
          t.pendingProps,
          rn
        ), l !== null ? (t.stateNode = l, pt = t, Ye = null, e = !0) : e = !1), e || El(t)), null;
      case 13:
        return lh(e, t, l);
      case 4:
        return $o(
          t,
          t.stateNode.containerInfo
        ), i = t.pendingProps, e === null ? t.child = yi(
          t,
          null,
          i,
          l
        ) : ut(e, t, i, l), t.child;
      case 11:
        return $m(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 7:
        return i = t.pendingProps, na(e, t), ut(e, t, i, l), t.child;
      case 8:
        return ut(
          e,
          t,
          t.pendingProps.children,
          l
        ), t.child;
      case 12:
        return ut(
          e,
          t,
          t.pendingProps.children,
          l
        ), t.child;
      case 10:
        return oh(e, t, l);
      case 9:
        return u = t.type._context, i = t.pendingProps.children, gi(t), u = yt(u), i = i(u), t.flags |= 1, ut(e, t, i, l), t.child;
      case 14:
        return Qm(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 15:
        return Zm(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 19:
        return Us(e, t, l);
      case 31:
        return Fb(e, t, l);
      case 22:
        return Km(
          e,
          t,
          l,
          t.pendingProps
        );
      case 24:
        return gi(t), i = yt(lt), e === null ? (u = Wc(), u === null && (u = Ge, c = Kc(), u.pooledCache = c, c.refCount++, c !== null && (u.pooledCacheLanes |= l), u = c), t.memoizedState = { parent: i, cache: u }, ts(t), Rl(t, lt, u)) : ((e.lanes & l) !== 0 && (ns(e, t), oo(t, null, null, l), ao()), u = e.memoizedState, c = t.memoizedState, u.parent !== i ? (u = { parent: i, cache: i }, t.memoizedState = u, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = u), Rl(t, lt, i)) : (i = c.cache, Rl(t, lt, i), i !== u.cache && Zc(
          t,
          [lt],
          l,
          !0
        ))), ut(
          e,
          t,
          t.pendingProps.children,
          l
        ), t.child;
      case 30:
        return t.stateNode === null && (t.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), i = t.pendingProps, i.name != null && i.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : we && yr(t), e !== null && e.memoizedProps.name !== i.name ? t.flags |= 4194816 : na(e, t), ut(e, t, i.children, l), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(r(156, t.tag));
  }
  function il(e) {
    e.flags |= 4;
  }
  function Ls(e, t, l, i, u) {
    var c;
    if ((c = (e.mode & 32) !== 0) && (c = l === null ? Hv(t, i) : Hv(t, i) && (i.src !== l.src || i.srcSet !== l.srcSet)), c) {
      if (e.flags |= 16777216, (u & 335544128) === u)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (qh()) e.flags |= 8192;
        else
          throw vi = Er, es;
    } else e.flags &= -16777217;
  }
  function uh(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !Lv(t))
      if (qh()) e.flags |= 8192;
      else
        throw vi = Er, es;
  }
  function Yr(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? Hg() : 536870912, e.lanes |= t, ra |= t);
  }
  function go(e, t) {
    if (!we)
      switch (e.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var l = e.tail, i = null; l !== null; )
            l.alternate !== null && (i = l), l = l.sibling;
          i === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : i.sibling = null;
          break;
        default:
          for (t = e.tail, l = null; t !== null; )
            t.alternate !== null && (l = t), t = t.sibling;
          l === null ? e.tail = null : l.sibling = null;
      }
  }
  function Fe(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, l = 0, i = 0;
    if (t)
      for (var u = e.child; u !== null; )
        l |= u.lanes | u.childLanes, i |= u.subtreeFlags & 1206910976, i |= u.flags & 1206910976, u.return = e, u = u.sibling;
    else
      for (u = e.child; u !== null; )
        l |= u.lanes | u.childLanes, i |= u.subtreeFlags, i |= u.flags, u.return = e, u = u.sibling;
    return e.subtreeFlags |= i, e.childLanes = l, t;
  }
  function $b(e, t, l) {
    var i = t.pendingProps;
    switch (Xc(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Fe(t), null;
      case 1:
        return Fe(t), null;
      case 3:
        return l = t.stateNode, i = null, e !== null && (i = e.memoizedState.cache), t.memoizedState.cache !== i && (t.flags |= 2048), el(lt), zi(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (e === null || e.child === null) && (Qi(t) ? il(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, $c())), Fe(t), null;
      case 26:
        var u = t.type, c = t.memoizedState;
        return e === null ? (il(t), c !== null ? (Fe(t), uh(t, c)) : (Fe(t), Ls(
          t,
          u,
          null,
          i,
          l
        ))) : c ? c !== e.memoizedState ? (il(t), Fe(t), uh(t, c)) : (Fe(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== i && il(t), Fe(t), Ls(
          t,
          u,
          e,
          i,
          l
        )), null;
      case 27:
        if (Qo(t), l = _n.current, u = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== i && il(t);
        else {
          if (!i) {
            if (t.stateNode === null)
              throw Error(r(166));
            return Fe(t), t.subtreeFlags &= -33554433, null;
          }
          e = en.current, Qi(t) ? Ip(t) : (e = Ov(u, i, l), t.stateNode = e, il(t));
        }
        return Fe(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (Qo(t), u = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== i && il(t);
        else {
          if (!i) {
            if (t.stateNode === null)
              throw Error(r(166));
            return Fe(t), t.subtreeFlags &= -33554433, null;
          }
          if (c = en.current, Qi(t))
            Ip(t);
          else {
            var g = wo(
              _n.current
            );
            switch (c) {
              case 1:
                c = g.createElementNS(
                  "http://www.w3.org/2000/svg",
                  u
                );
                break;
              case 2:
                c = g.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  u
                );
                break;
              default:
                switch (u) {
                  case "svg":
                    c = g.createElementNS(
                      "http://www.w3.org/2000/svg",
                      u
                    );
                    break;
                  case "math":
                    c = g.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      u
                    );
                    break;
                  case "script":
                    c = g.createElement("div"), c.innerHTML = "<script><\/script>", c = c.removeChild(
                      c.firstChild
                    );
                    break;
                  case "select":
                    c = typeof i.is == "string" ? g.createElement("select", {
                      is: i.is
                    }) : g.createElement("select"), i.multiple ? c.multiple = !0 : i.size && (c.size = i.size);
                    break;
                  default:
                    c = typeof i.is == "string" ? g.createElement(u, { is: i.is }) : g.createElement(u);
                }
            }
            c[vt] = t, c[Mt] = i;
            e: for (g = t.child; g !== null; ) {
              if (g.tag === 5 || g.tag === 6)
                c.appendChild(g.stateNode);
              else if (g.tag !== 4 && g.tag !== 27 && g.child !== null) {
                g.child.return = g, g = g.child;
                continue;
              }
              if (g === t) break e;
              for (; g.sibling === null; ) {
                if (g.return === null || g.return === t)
                  break e;
                g = g.return;
              }
              g.sibling.return = g.return, g = g.sibling;
            }
            t.stateNode = c;
            e: switch (Ct(c, u, i), u) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                i = !!i.autoFocus;
                break e;
              case "img":
                i = !0;
                break e;
              default:
                i = !1;
            }
            i && il(t);
          }
        }
        return Fe(t), t.subtreeFlags &= -33554433, Ls(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          l
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== i && il(t);
        else {
          if (typeof i != "string" && t.stateNode === null)
            throw Error(r(166));
          if (e = _n.current, Qi(t)) {
            if (e = t.stateNode, l = t.memoizedProps, i = null, u = pt, u !== null)
              switch (u.tag) {
                case 27:
                case 5:
                  i = u.memoizedProps;
              }
            e[vt] = t, e = !!(e.nodeValue === l || i !== null && i.suppressHydrationWarning === !0 || rv(e.nodeValue, l)), e || El(t, !0);
          } else
            e = wo(e).createTextNode(
              i
            ), e[vt] = t, t.stateNode = e;
        }
        return Fe(t), null;
      case 31:
        if (l = t.memoizedState, e === null || e.memoizedState !== null) {
          if (i = Qi(t), l !== null) {
            if (e === null) {
              if (!i) throw Error(r(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(557));
              e[vt] = t;
            } else
              si(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Fe(t), e = !1;
          } else
            l = $c(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = l), e = !0;
          if (!e)
            return t.flags & 256 ? (Ft(t), t) : (Ft(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(r(558));
        }
        return Fe(t), null;
      case 13:
        if (i = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (u = Qi(t), i !== null && i.dehydrated !== null) {
            if (e === null) {
              if (!u) throw Error(r(318));
              if (u = t.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(r(317));
              u[vt] = t;
            } else
              si(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Fe(t), u = !1;
          } else
            u = $c(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = u), u = !0;
          if (!u)
            return t.flags & 256 ? (Ft(t), t) : (Ft(t), null);
        }
        return Ft(t), (t.flags & 128) !== 0 ? (t.lanes = l, t) : (l = i !== null, e = e !== null && e.memoizedState !== null, l && (i = t.child, u = null, i.alternate !== null && i.alternate.memoizedState !== null && i.alternate.memoizedState.cachePool !== null && (u = i.alternate.memoizedState.cachePool.pool), c = null, i.memoizedState !== null && i.memoizedState.cachePool !== null && (c = i.memoizedState.cachePool.pool), c !== u && (i.flags |= 2048)), l !== e && l && (t.child.flags |= 8192), Yr(t, t.updateQueue), Fe(t), null);
      case 4:
        return zi(), e === null && Sf(t.stateNode.containerInfo), t.flags |= 67108864, Fe(t), null;
      case 10:
        return el(t.type), Fe(t), null;
      case 19:
        if (us(t), i = t.memoizedState, i === null) return Fe(t), null;
        if (u = (t.flags & 128) !== 0, c = i.rendering, c === null)
          if (u) go(i, !1);
          else {
            if (Je !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (c = Ar(e), c !== null) {
                  for (t.flags |= 128, go(i, !1), e = c.updateQueue, t.updateQueue = e, Yr(t, e), t.subtreeFlags = 0, e = l, l = t.child; l !== null; )
                    Up(l, e), l = l.sibling;
                  return ro(
                    t,
                    xt.current & 1 | 2
                  ), we && Jn(t, i.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            i.tail !== null && It() > nu && (t.flags |= 128, u = !0, go(i, !1), t.lanes = 4194304);
          }
        else {
          if (!u)
            if (e = Ar(c), e !== null) {
              if (t.flags |= 128, u = !0, e = e.updateQueue, t.updateQueue = e, Yr(t, e), go(i, !0), i.tail === null && i.tailMode !== "collapsed" && i.tailMode !== "visible" && !c.alternate && !we)
                return Fe(t), null;
            } else
              2 * It() - i.renderingStartTime > nu && l !== 536870912 && (t.flags |= 128, u = !0, go(i, !1), t.lanes = 4194304);
          i.isBackwards ? (c.sibling = t.child, t.child = c) : (e = i.last, e !== null ? e.sibling = c : t.child = c, i.last = c);
        }
        if (i.tail !== null) {
          e = i.tail;
          e: {
            for (l = e; l !== null; ) {
              if (l.alternate !== null) {
                l = !1;
                break e;
              }
              l = l.sibling;
            }
            l = !0;
          }
          return i.rendering = e, i.tail = e.sibling, i.renderingStartTime = It(), e.sibling = null, c = xt.current, c = u ? c & 1 | 2 : c & 1, i.tailMode === "visible" || i.tailMode === "collapsed" || !l || we ? ro(t, c) : (l = c, Ne(St, t), Ne(xt, l), Et === null && (Et = t)), we && Jn(t, i.treeForkCount), e;
        }
        return Fe(t), null;
      case 22:
      case 23:
        return Ft(t), os(), i = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== i && (t.flags |= 8192) : i && (t.flags |= 8192), i ? (l & 536870912) !== 0 && (t.flags & 128) === 0 && (Fe(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Fe(t), l = t.updateQueue, l !== null && Yr(t, l.retryQueue), l = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), i = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (i = t.memoizedState.cachePool.pool), i !== l && (t.flags |= 2048), e !== null && $e(mi), null;
      case 24:
        return l = null, e !== null && (l = e.memoizedState.cache), t.memoizedState.cache !== l && (t.flags |= 2048), el(lt), Fe(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, Fe(t), null;
    }
    throw Error(r(156, t.tag));
  }
  function Qb(e, t) {
    switch (Xc(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return el(lt), zi(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return Qo(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (Ft(t), t.alternate === null)
            throw Error(r(340));
          si();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (Ft(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(r(340));
          si();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return us(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return zi(), null;
      case 10:
        return el(t.type), null;
      case 22:
      case 23:
        return Ft(t), os(), e !== null && $e(mi), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return el(lt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function ch(e, t) {
    switch (Xc(t), t.tag) {
      case 3:
        el(lt), zi();
        break;
      case 26:
      case 27:
      case 5:
        Qo(t);
        break;
      case 4:
        zi();
        break;
      case 31:
        t.memoizedState !== null && Ft(t);
        break;
      case 13:
        Ft(t);
        break;
      case 19:
        us(t);
        break;
      case 10:
        el(t.type);
        break;
      case 22:
      case 23:
        Ft(t), os(), e !== null && $e(mi);
        break;
      case 24:
        el(lt);
    }
  }
  function po(e, t) {
    try {
      var l = t.updateQueue, i = l !== null ? l.lastEffect : null;
      if (i !== null) {
        var u = i.next;
        l = u;
        do {
          if ((l.tag & e) === e) {
            i = void 0;
            var c = l.create, g = l.inst;
            i = c(), g.destroy = i;
          }
          l = l.next;
        } while (l !== u);
      }
    } catch (S) {
      Ve(t, t.return, S);
    }
  }
  function jl(e, t, l) {
    try {
      var i = t.updateQueue, u = i !== null ? i.lastEffect : null;
      if (u !== null) {
        var c = u.next;
        i = c;
        do {
          if ((i.tag & e) === e) {
            var g = i.inst, S = g.destroy;
            if (S !== void 0) {
              g.destroy = void 0, u = t;
              var T = l, H = S;
              try {
                H();
              } catch (q) {
                Ve(
                  u,
                  T,
                  q
                );
              }
            }
          }
          i = i.next;
        } while (i !== c);
      }
    } catch (q) {
      Ve(t, t.return, q);
    }
  }
  function sh(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var l = e.stateNode;
      try {
        Wp(t, l);
      } catch (i) {
        Ve(e, e.return, i);
      }
    }
  }
  function fh(e, t, l) {
    l.props = xi(
      e.type,
      e.memoizedProps
    ), l.state = e.memoizedState;
    try {
      l.componentWillUnmount();
    } catch (i) {
      Ve(e, t, i);
    }
  }
  function Tn(e, t) {
    try {
      var l = e.ref;
      if (l !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var i = e.stateNode;
            break;
          case 30:
            var u = e.stateNode, c = Qn(e.memoizedProps, u);
            (u.ref === null || u.ref.name !== c) && (u.ref = yv(c)), i = u.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var g = new Zt(e);
              h(
                e.child,
                !1,
                B1,
                g,
                void 0,
                void 0
              ), e.stateNode = g;
            }
            i = e.stateNode;
            break;
          default:
            i = e.stateNode;
        }
        typeof l == "function" ? e.refCleanup = l(i) : l.current = i;
      }
    } catch (S) {
      Ve(e, t, S);
    }
  }
  function bt(e, t) {
    var l = e.ref, i = e.refCleanup;
    if (l !== null)
      if (typeof i == "function")
        try {
          i();
        } catch (u) {
          Ve(e, t, u);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (u) {
          Ve(e, t, u);
        }
      else l.current = null;
  }
  function Fr(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
      for (var l = 0; l < t.length; l++)
        wv(
          e.stateNode,
          t[l]
        );
  }
  function dh(e) {
    for (var t = e.return; t !== null && (Bs(t) && wv(e.stateNode, t.stateNode), !Vs(t)); )
      t = t.return;
  }
  function mo(e) {
    for (var t = e.return; t !== null && (Bs(t) && I1(e.stateNode, t.stateNode), !Vs(t)); )
      t = t.return;
  }
  function Vs(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function Bs(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function Is(e) {
    var t = e.type, l = e.memoizedProps, i = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          l.autoFocus && i.focus();
          break e;
        case "img":
          l.src ? i.src = l.src : l.srcSet && (i.srcset = l.srcSet);
      }
    } catch (u) {
      Ve(e, e.return, u);
    }
  }
  function Ps(e, t, l) {
    try {
      var i = e.stateNode;
      b1(i, e.type, l, t), i[Mt] = t;
    } catch (u) {
      Ve(e, e.return, u);
    }
  }
  function gh(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Pl(e.type) || e.tag === 4;
  }
  function qs(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || gh(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && Pl(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Gs(e, t, l, i) {
    var u = e.tag;
    if (u === 5 || u === 6)
      u = e.stateNode, t ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(u, t) : (t = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, t.appendChild(u), l = l._reactRootContainer, l != null || t.onclick !== null || (t.onclick = wn)), Fr(e, i), ze = !0;
    else if (u !== 4 && (u === 27 && (Fr(e, i), i = null, Pl(e.type) && (l = e.stateNode, t = null)), e = e.child, e !== null))
      for (Gs(
        e,
        t,
        l,
        i
      ), e = e.sibling; e !== null; )
        Gs(
          e,
          t,
          l,
          i
        ), e = e.sibling;
  }
  function Xr(e, t, l, i) {
    var u = e.tag;
    if (u === 5 || u === 6)
      u = e.stateNode, t ? l.insertBefore(u, t) : l.appendChild(u), Fr(e, i), ze = !0;
    else if (u !== 4 && (u === 27 && (Fr(e, i), i = null, Pl(e.type) && (l = e.stateNode)), e = e.child, e !== null))
      for (Xr(
        e,
        t,
        l,
        i
      ), e = e.sibling; e !== null; )
        Xr(
          e,
          t,
          l,
          i
        ), e = e.sibling;
  }
  function ph(e) {
    var t = e.stateNode, l = e.memoizedProps;
    try {
      for (var i = e.type, u = t.attributes; u.length; )
        t.removeAttributeNode(u[0]);
      Ct(t, i, l), t[vt] = e, t[Mt] = l;
    } catch (c) {
      Ve(e, e.return, c);
    }
  }
  var kr = !1, Xt = null;
  function mh(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (kr = !0);
  }
  var On = null;
  function hh() {
    var e = On;
    return On = null, e;
  }
  var zt = 0;
  function la(e, t, l, i, u) {
    return zt = 0, vh(
      e.child,
      t,
      l,
      i,
      u
    );
  }
  function vh(e, t, l, i, u) {
    for (var c = !1; e !== null; ) {
      if (e.tag === 5) {
        var g = e.stateNode;
        if (i !== null) {
          var S = Tf(g);
          i.push(S), S.view && (c = !0);
        } else
          c || Tf(g).view && (c = !0);
        kr = !0, hv(
          g,
          zt === 0 ? t : t + "_" + zt,
          l
        ), zt++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && u || vh(
        e.child,
        t,
        l,
        i,
        u
      ) && (c = !0));
      e = e.sibling;
    }
    return c;
  }
  function An(e, t) {
    for (; e !== null; )
      e.tag === 5 ? vv(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || An(
        e.child,
        t
      )), e = e.sibling;
  }
  function $r(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && ($r(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(r(544));
          var l = t.name;
          t = Zn(t.default, t.share), t !== "none" && (la(
            e,
            l,
            t,
            null,
            !1
          ) || An(e.child, !1));
        }
        e = e.sibling;
      }
  }
  function Ys(e, t) {
    if (e.tag === 30) {
      var l = e.stateNode, i = e.memoizedProps, u = Qn(i, l), c = Zn(
        i.default,
        l.paired ? i.share : i.enter
      );
      c !== "none" ? la(e, u, c, null, !1) ? ($r(e), l.paired || t || fa(e, i.onEnter)) : An(e.child, !1) : $r(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Ys(e, t), e = e.sibling;
    else $r(e);
  }
  function Fs(e) {
    if (Xt !== null && Xt.size !== 0) {
      var t = Xt;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var l = e.memoizedProps, i = l.name;
              if (i != null && i !== "auto") {
                var u = t.get(i);
                if (u !== void 0) {
                  var c = Zn(
                    l.default,
                    l.share
                  );
                  if (c !== "none" && (la(
                    e,
                    i,
                    c,
                    null,
                    !1
                  ) ? (c = e.stateNode, u.paired = c, c.paired = u, fa(e, l.onShare)) : An(e.child, !1)), t.delete(i), t.size === 0) break;
                }
              }
            }
            Fs(e);
          }
          e = e.sibling;
        }
    }
  }
  function Xs(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps, l = Qn(t, e.stateNode), i = Xt !== null ? Xt.get(l) : void 0, u = Zn(
        t.default,
        i !== void 0 ? t.share : t.exit
      );
      u !== "none" && (la(e, l, u, null, !1) ? i !== void 0 ? (u = e.stateNode, i.paired = u, u.paired = i, Xt.delete(l), fa(e, t.onShare)) : fa(e, t.onExit) : An(e.child, !1)), Xt !== null && Fs(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Xs(e), e = e.sibling;
    else
      Xt !== null && Fs(e);
  }
  function yh(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, l = Qn(t, e.stateNode);
        t = Zn(t.default, t.update), e.flags &= -5, t !== "none" && la(
          e,
          l,
          t,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && yh(e);
      e = e.sibling;
    }
  }
  function ks(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && (t.paired = null, An(e.child, !1));
          }
          ks(e);
        }
        e = e.sibling;
      }
  }
  function Qr(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, An(e.child, !1), ks(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Qr(e), e = e.sibling;
    else ks(e);
  }
  function Sh(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? An(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && Sh(e), e = e.sibling;
  }
  function $s(e, t, l, i, u, c, g) {
    for (var S = !1; t !== null; ) {
      if (t.tag === 5) {
        var T = t.stateNode;
        if (c !== null && zt < c.length) {
          var H = c[zt], q = Tf(T);
          (H.view || q.view) && (S = !0);
          var $;
          if ($ = (e.flags & 4) === 0)
            if (q.clip) $ = !0;
            else {
              $ = H.rect;
              var z = q.rect;
              $ = $.y !== z.y || $.x !== z.x || $.height !== z.height || $.width !== z.width;
            }
          $ && (e.flags |= 4), q.abs ? q = !H.abs : (H = H.rect, q = q.rect, q = H.height !== q.height || H.width !== q.width), q && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && hv(
          T,
          zt === 0 ? l : l + "_" + zt,
          u
        ), S && (e.flags & 4) !== 0 || (On === null && (On = []), On.push(
          T,
          zt === 0 ? i : i + "_" + zt,
          t.memoizedProps
        )), zt++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && g ? e.flags |= t.flags & 32 : $s(
        e,
        t.child,
        l,
        i,
        u,
        c,
        g
      ) && (S = !0));
      t = t.sibling;
    }
    return S;
  }
  function xh(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var l = e.memoizedProps, i = e.stateNode, u = Qn(l, i), c = Zn(l.default, l.update), g;
        g = e.memoizedState, e.memoizedState = null, i = e;
        var S = e.child;
        zt = 0, u = $s(
          i,
          S,
          u,
          u,
          c,
          g,
          !1
        ), (e.flags & 4) !== 0 && u && fa(e, l.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && xh(e);
      e = e.sibling;
    }
  }
  var mt = !1, He = !1, Dn = !1, Qs = !1, bh = typeof WeakSet == "function" ? WeakSet : Set, ht = null, Mn = !1, ho = !1, Zr = !1, Zs = !1;
  function Zb(e, t, l) {
    if (e = e.containerInfo, Cf = ba, e = Ep(e), Hc(e)) {
      if ("selectionStart" in e)
        var i = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      else
        e: {
          i = (i = e.ownerDocument) && i.defaultView || window;
          var u = i.getSelection && i.getSelection();
          if (u && u.rangeCount !== 0) {
            i = u.anchorNode;
            var c = u.anchorOffset, g = u.focusNode;
            u = u.focusOffset;
            try {
              i.nodeType, g.nodeType;
            } catch {
              i = null;
              break e;
            }
            var S = 0, T = -1, H = -1, q = 0, $ = 0, z = e, P = null;
            t: for (; ; ) {
              for (var W; z !== i || c !== 0 && z.nodeType !== 3 || (T = S + c), z !== g || u !== 0 && z.nodeType !== 3 || (H = S + u), z.nodeType === 3 && (S += z.nodeValue.length), (W = z.firstChild) !== null; )
                P = z, z = W;
              for (; ; ) {
                if (z === e) break t;
                if (P === i && ++q === c && (T = S), P === g && ++$ === u && (H = S), (W = z.nextSibling) !== null) break;
                z = P, P = z.parentNode;
              }
              z = W;
            }
            i = T === -1 || H === -1 ? null : { start: T, end: H };
          } else i = null;
        }
      i = i || { start: 0, end: 0 };
    } else i = null;
    for (_f = { focusedElem: e, selectionRange: i }, ba = !1, l = (l & 335544064) === l, ht = t, t = l ? 9270 : 1024; ht !== null; ) {
      if (e = ht, l && (i = e.deletions, i !== null))
        for (c = 0; c < i.length; c++)
          l && Xs(i[c]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        l && mh(e), Kr(l);
      else {
        if (e.tag === 22) {
          if (i = e.alternate, e.memoizedState !== null) {
            i !== null && i.memoizedState === null && l && Xs(i), Kr(l);
            continue;
          } else if (i !== null && i.memoizedState !== null) {
            l && mh(e), Kr(l);
            continue;
          }
        }
        i = e.child, (e.subtreeFlags & t) !== 0 && i !== null ? (i.return = e, ht = i) : (l && yh(e), Kr(l));
      }
    }
    Xt = null;
  }
  function Kr(e) {
    for (; ht !== null; ) {
      var t = ht, l = e, i = t.alternate, u = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((u & 1024) !== 0 && i !== null) {
            l = void 0, u = i.memoizedProps, i = i.memoizedState;
            var c = t.stateNode;
            try {
              var g = xi(
                t.type,
                u
              );
              l = c.getSnapshotBeforeUpdate(
                g,
                i
              ), c.__reactInternalSnapshotBeforeUpdate = l;
            } catch (S) {
              Ve(t, t.return, S);
            }
          }
          break;
        case 3:
          if ((u & 1024) !== 0) {
            if (i = t.stateNode.containerInfo, l = i.nodeType, l === 9)
              Df(i);
            else if (l === 1)
              switch (i.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Df(i);
                  break;
                default:
                  i.textContent = "";
              }
          }
          break;
        case 5:
        case 26:
        case 27:
        case 6:
        case 4:
        case 17:
          break;
        case 30:
          l && i !== null && (l = Qn(
            i.memoizedProps,
            i.stateNode
          ), u = t.memoizedProps, u = Zn(u.default, u.update), u !== "none" && la(
            i,
            l,
            u,
            i.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((u & 1024) !== 0) throw Error(r(163));
      }
      if (i = t.sibling, i !== null) {
        i.return = t.return, ht = i;
        break;
      }
      ht = t.return;
    }
  }
  function Ch(e, t, l) {
    var i = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        Nn(e, l), i & 4 && po(5, l);
        break;
      case 1:
        if (Nn(e, l), i & 4)
          if (e = l.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (g) {
              Ve(l, l.return, g);
            }
          else {
            var u = xi(
              l.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              e.componentDidUpdate(
                u,
                t,
                e.__reactInternalSnapshotBeforeUpdate
              );
            } catch (g) {
              Ve(
                l,
                l.return,
                g
              );
            }
          }
        i & 64 && sh(l), i & 512 && Tn(l, l.return);
        break;
      case 3:
        if (Nn(e, l), i & 64 && (e = l.updateQueue, e !== null)) {
          if (t = null, l.child !== null)
            switch (l.child.tag) {
              case 27:
              case 5:
                t = l.child.stateNode;
                break;
              case 1:
                t = l.child.stateNode;
            }
          try {
            Wp(e, t);
          } catch (g) {
            Ve(l, l.return, g);
          }
        }
        break;
      case 27:
        t === null && i & 4 && ph(l);
      case 26:
      case 5:
        Nn(e, l), t === null && i & 4 && Is(l), i & 512 && Tn(l, l.return);
        break;
      case 12:
        Nn(e, l);
        break;
      case 31:
        Nn(e, l), i & 4 && Rh(e, l);
        break;
      case 13:
        Nn(e, l), i & 4 && Th(e, l), i & 64 && (e = l.memoizedState, e !== null && (e = e.dehydrated, e !== null && (l = u1.bind(
          null,
          l
        ), G1(e, l))));
        break;
      case 22:
        if (i = l.memoizedState !== null || mt, !i) {
          var c = t !== null && t.memoizedState !== null || He;
          t = mt, u = He, mt = i, (He = c) && !u ? (i = 2, (l.subtreeFlags & 8772) !== 0 && (i |= 1), vn(
            e,
            l,
            i
          )) : Nn(e, l), mt = t, He = u;
        }
        break;
      case 30:
        Nn(e, l), i & 512 && Tn(l, l.return);
        break;
      case 7:
        i & 512 && Tn(l, l.return);
      default:
        Nn(e, l);
    }
  }
  function Ks(e, t) {
    for (e = e.child; e !== null; )
      _h(e, t), e = e.sibling;
  }
  function _h(e, t) {
    switch (e.tag) {
      case 5:
      case 26:
        try {
          var l = e.stateNode;
          if (t) {
            var i = l.style;
            typeof i.setProperty == "function" ? i.setProperty("display", "none", "important") : i.display = "none";
          } else {
            var u = e.stateNode, c = e.memoizedProps.style, g = c != null && c.hasOwnProperty("display") ? c.display : null;
            u.style.display = g == null || typeof g == "boolean" ? "" : ("" + g).trim();
          }
        } catch (T) {
          Ve(e, e.return, T);
        }
        Js(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, ze = !0;
        } catch (T) {
          Ve(e, e.return, T);
        }
        break;
      case 18:
        try {
          var S = e.stateNode;
          t ? mv(S, !0) : mv(e.stateNode, !1);
        } catch (T) {
          Ve(e, e.return, T);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && Ks(e, t);
        break;
      default:
        Ks(e, t);
    }
  }
  function Js(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var l = e, i = t;
          switch (l.tag) {
            case 4:
              _h(l, i);
              break e;
            case 22:
              l.memoizedState === null && Js(l, i);
              break e;
            default:
              Js(l, i);
          }
        }
        e = e.sibling;
      }
  }
  function wh(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, wh(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && nr(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var Qe = null, jt = !1;
  function mn(e, t, l) {
    for (l = l.child; l !== null; )
      Eh(e, t, l), l = l.sibling;
  }
  function Eh(e, t, l) {
    if (Pt && typeof Pt.onCommitFiberUnmount == "function")
      try {
        Pt.onCommitFiberUnmount(Va, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        He || bt(l, t), mn(
          e,
          t,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && !He && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        He || bt(l, t), mo(l);
        var i = Qe, u = jt;
        Pl(l.type) && (Qe = l.stateNode, jt = !1), mn(
          e,
          t,
          l
        ), Av(
          l.stateNode,
          l.type,
          l.memoizedProps
        ), Qe = i, jt = u;
        break;
      case 5:
        He || bt(l, t), mo(l);
      case 6:
        if (l.tag === 6 && mo(l), i = Qe, u = jt, Qe = null, mn(
          e,
          t,
          l
        ), Qe = i, jt = u, Qe !== null)
          if (jt)
            try {
              (Qe.nodeType === 9 ? Qe.body : Qe.nodeName === "HTML" ? Qe.ownerDocument.body : Qe).removeChild(l.stateNode), ze = !0;
            } catch (c) {
              Ve(
                l,
                t,
                c
              );
            }
          else
            try {
              Qe.removeChild(l.stateNode), ze = !0;
            } catch (c) {
              Ve(
                l,
                t,
                c
              );
            }
        break;
      case 18:
        Qe !== null && (jt ? (e = Qe, pv(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          l.stateNode
        ), Ca(e)) : pv(Qe, l.stateNode));
        break;
      case 4:
        i = Qe, u = jt, Qe = l.stateNode.containerInfo, jt = !0, mn(
          e,
          t,
          l
        ), Qe = i, jt = u;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        jl(2, l, t), He || jl(4, l, t), mn(
          e,
          t,
          l
        );
        break;
      case 1:
        He || (bt(l, t), i = l.stateNode, typeof i.componentWillUnmount == "function" && fh(
          l,
          t,
          i
        )), mn(
          e,
          t,
          l
        );
        break;
      case 21:
        mn(
          e,
          t,
          l
        );
        break;
      case 22:
        He = (i = He) || l.memoizedState !== null, mn(
          e,
          t,
          l
        ), He = i;
        break;
      case 30:
        bt(l, t), mn(
          e,
          t,
          l
        );
        break;
      case 7:
        He || bt(l, t), mn(
          e,
          t,
          l
        );
        break;
      default:
        mn(
          e,
          t,
          l
        );
    }
  }
  function Rh(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        Ca(e);
      } catch (l) {
        Ve(t, t.return, l);
      }
    }
  }
  function Th(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        Ca(e);
      } catch (l) {
        Ve(t, t.return, l);
      }
  }
  function Kb(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new bh()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new bh()), t;
      default:
        throw Error(r(435, e.tag));
    }
  }
  function Jr(e, t) {
    var l = Kb(e);
    t.forEach(function(i) {
      if (!l.has(i)) {
        l.add(i);
        var u = c1.bind(null, e, i);
        i.then(u, u);
      }
    });
  }
  function At(e, t, l) {
    var i = t.deletions;
    if (i !== null)
      for (var u = 0; u < i.length; u++) {
        var c = i[u], g = e, S = t, T = S;
        e: for (; T !== null; ) {
          switch (T.tag) {
            case 27:
              if (Pl(T.type)) {
                Qe = T.stateNode, jt = !1;
                break e;
              }
              break;
            case 5:
              Qe = T.stateNode, jt = !1;
              break e;
            case 3:
            case 4:
              Qe = T.stateNode.containerInfo, jt = !0;
              break e;
          }
          T = T.return;
        }
        if (Qe === null) throw Error(r(160));
        Eh(g, S, c), Qe = null, jt = !1, g = c.alternate, g !== null && (g.return = null), c.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        Oh(t, e, l), t = t.sibling;
  }
  var hn = null;
  function Oh(e, t, l) {
    var i = e.alternate, u = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (u & 4 && (i = e.updateQueue, i = i !== null ? i.events : null, i !== null))
          for (var c = 0; c < i.length; c++) {
            var g = i[c];
            g.ref.impl = g.nextImpl;
          }
        At(t, e, l), Dt(e), u & 4 && (jl(3, e, e.return), po(3, e), jl(5, e, e.return));
        break;
      case 1:
        At(t, e, l), Dt(e), u & 512 && (He || i === null || bt(i, i.return)), u & 64 && mt && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (l = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = l === null ? t : l.concat(t))));
        break;
      case 26:
        if (c = hn, At(t, e, l), Dt(e), u & 512 && (He || i === null || bt(i, i.return)), u & 4)
          if (u = i !== null ? i.memoizedState : null, l = e.memoizedState, i === null)
            if (l === null)
              if (e.stateNode === null)
                if (mt)
                  e.stateNode = fv(
                    e.type,
                    e.memoizedProps,
                    t.containerInfo,
                    e
                  );
                else {
                  e: {
                    t = e.type, l = e.memoizedProps, u = c.ownerDocument || c;
                    t: switch (t) {
                      case "title":
                        i = u.getElementsByTagName("title")[0], (!i || i[Pa] || i[vt] || i.namespaceURI === "http://www.w3.org/2000/svg" || i.hasAttribute("itemprop")) && (i = u.createElement(t), u.head.insertBefore(
                          i,
                          u.querySelector("head > title")
                        )), Ct(i, t, l), i[vt] = e, gt(i), t = i;
                        break e;
                      case "link":
                        if (c = Uv(
                          "link",
                          "href",
                          u
                        ).get(t + (l.href || ""))) {
                          for (g = 0; g < c.length; g++)
                            if (i = c[g], i.getAttribute("href") === (l.href == null || l.href === "" ? null : l.href) && i.getAttribute("rel") === (l.rel == null ? null : l.rel) && i.getAttribute("title") === (l.title == null ? null : l.title) && i.getAttribute("crossorigin") === (l.crossOrigin == null ? null : l.crossOrigin)) {
                              c.splice(g, 1);
                              break t;
                            }
                        }
                        i = u.createElement(t), Ct(i, t, l), u.head.appendChild(i);
                        break;
                      case "meta":
                        if (c = Uv(
                          "meta",
                          "content",
                          u
                        ).get(t + (l.content || ""))) {
                          for (g = 0; g < c.length; g++)
                            if (i = c[g], i.getAttribute("content") === (l.content == null ? null : "" + l.content) && i.getAttribute("name") === (l.name == null ? null : l.name) && i.getAttribute("property") === (l.property == null ? null : l.property) && i.getAttribute("http-equiv") === (l.httpEquiv == null ? null : l.httpEquiv) && i.getAttribute("charset") === (l.charSet == null ? null : l.charSet)) {
                              c.splice(g, 1);
                              break t;
                            }
                        }
                        i = u.createElement(t), Ct(i, t, l), u.head.appendChild(i);
                        break;
                      default:
                        throw Error(r(468, t));
                    }
                    i[vt] = e, gt(i), t = i;
                  }
                  e.stateNode = t;
                }
              else
                mt || Lf(c, e.type, e.stateNode);
            else
              e.stateNode = jv(
                c,
                l,
                e.memoizedProps
              );
          else
            u !== l ? (u === null ? (t = i.stateNode, t === null || He || t.parentNode.removeChild(t)) : u.count--, l === null ? mt || Lf(c, e.type, e.stateNode) : jv(c, l, e.memoizedProps)) : l === null && e.stateNode !== null && Ps(
              e,
              e.memoizedProps,
              i.memoizedProps
            );
        break;
      case 27:
        At(t, e, l), Dt(e), u & 512 && (He || i === null || bt(i, i.return)), i !== null && u & 4 && Ps(
          e,
          e.memoizedProps,
          i.memoizedProps
        );
        break;
      case 5:
        if (c = Dn, Dn = !1, At(t, e, l), Dn = c, Dt(e), u & 512 && (He || i === null || bt(i, i.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            Bi(t, ""), ze = !0;
          } catch (q) {
            Ve(e, e.return, q);
          }
        }
        u & 4 && e.stateNode != null && (t = e.memoizedProps, Ps(
          e,
          t,
          i !== null ? i.memoizedProps : t
        )), u & 1024 && (Qs = !0);
        break;
      case 6:
        if (At(t, e, l), Dt(e), u & 4) {
          if (e.stateNode === null)
            throw Error(r(162));
          t = e.memoizedProps, l = e.stateNode;
          try {
            l.nodeValue = t, ze = !0;
          } catch (q) {
            Ve(e, e.return, q);
          }
        }
        break;
      case 3:
        if (ze = !1, gu = null, c = hn, hn = Eo(t.containerInfo), At(t, e, l), hn = c, Dt(e), u & 4 && i !== null && i.memoizedState.isDehydrated)
          try {
            Ca(t.containerInfo);
          } catch (q) {
            Ve(e, e.return, q);
          }
        Qs && (Qs = !1, Ah(e)), ze = !1;
        break;
      case 4:
        u = Dn, Dn = mt, i = Qg(), c = hn, hn = Eo(
          e.stateNode.containerInfo
        ), At(t, e, l), Dt(e), hn = c, ze && ho && (Zr = !0), ze = i, Dn = u;
        break;
      case 12:
        At(t, e, l), Dt(e);
        break;
      case 31:
        At(t, e, l), Dt(e), u & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Jr(e, t)));
        break;
      case 13:
        At(t, e, l), Dt(e), e.child.flags & 8192 && e.memoizedState !== null != (i !== null && i.memoizedState !== null) && (tu = It()), u & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Jr(e, t)));
        break;
      case 22:
        c = e.memoizedState !== null, g = i !== null && i.memoizedState !== null;
        var S = mt, T = He, H = Dn;
        mt = S || c, Dn = H || c, He = T || g, At(t, e, l), He = T, Dn = H, mt = S, Dt(e), u & 8192 && (t = e.stateNode, t._visibility = c ? t._visibility & -2 : t._visibility | 1, !c || i === null || g || mt || He || (t = g || He, l = mt, i = He, mt = c || mt, He = t, Ul(e, 2), mt = l, He = i), !c && Dn || Ks(e, c)), u & 4 && (t = e.updateQueue, t !== null && (l = t.retryQueue, l !== null && (t.retryQueue = null, Jr(e, l))));
        break;
      case 19:
        At(t, e, l), Dt(e), u & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Jr(e, t)));
        break;
      case 30:
        u & 512 && (He || i === null || bt(i, i.return)), u = Qg(), c = ho, g = (l & 335544064) === l, S = e.memoizedProps, ho = g && Zn(
          S.default,
          S.update
        ) !== "none", At(t, e, l), Dt(e), g && i !== null && ze && (e.flags |= 4), ho = c, ze = u;
        break;
      case 21:
        break;
      case 7:
        u & 512 && (He || i === null || bt(i, i.return)), i && i.stateNode !== null && (i.stateNode._fragmentFiber = e);
      default:
        At(t, e, l), Dt(e);
    }
  }
  function Dt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var l, i = e.return; i !== null; ) {
          if (gh(i)) {
            l = i;
            break;
          }
          i = i.return;
        }
        i = null;
        for (var u = e.return; u !== null; ) {
          if (Bs(u)) {
            var c = u.stateNode;
            i === null ? i = [c] : i.push(c);
          }
          if (Vs(u)) break;
          u = u.return;
        }
        var g = i;
        if (l == null) throw Error(r(160));
        switch (l.tag) {
          case 27:
            var S = l.stateNode, T = qs(e);
            Xr(
              e,
              T,
              S,
              g
            );
            break;
          case 5:
            var H = l.stateNode;
            l.flags & 32 && (Bi(H, ""), l.flags &= -33);
            var q = qs(e);
            Xr(
              e,
              q,
              H,
              g
            );
            break;
          case 3:
          case 4:
            var $ = l.stateNode.containerInfo, z = qs(e);
            Gs(
              e,
              z,
              $,
              g
            );
            break;
          default:
            throw Error(r(161));
        }
      } catch (P) {
        Ve(e, e.return, P);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Ah(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        Ah(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, ba = !0, t.reset(), ba = !1), e = e.sibling;
      }
  }
  function ia(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        Dh(t, e), t = t.sibling;
    else xh(t);
  }
  function Dh(e, t) {
    var l = e.alternate;
    if (l === null) Ys(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (Zs = Mn = !1, hh(), ia(t, e), !Mn && !Zr) {
            if (e = On, e !== null)
              for (var i = 0; i < e.length; i += 3) {
                l = e[i];
                var u = e[i + 1];
                vv(l, e[i + 2]), l = l.ownerDocument.documentElement, l !== null && l.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + u + ")"
                  }
                );
              }
            e = t.containerInfo, e = e.nodeType === 9 ? e.documentElement : e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "" && (e.style.viewTransitionName = "none", e.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), e.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            )), Zs = !0;
          }
          On = null;
          break;
        case 5:
          ia(t, e);
          break;
        case 4:
          i = Mn, Mn = !1, ia(t, e), Mn && (Zr = !0), Mn = i;
          break;
        case 22:
          e.memoizedState === null && (l.memoizedState !== null ? Ys(e, !1) : ia(t, e));
          break;
        case 30:
          i = Mn, u = hh(), Mn = !1, ia(t, e), Mn && (e.flags |= 4);
          var c = e.memoizedProps, g = e.stateNode;
          t = Qn(c, g), g = Qn(l.memoizedProps, g);
          var S = Zn(c.default, c.update);
          S === "none" ? t = !1 : (c = l.memoizedState, l.memoizedState = null, l = e.child, zt = 0, t = $s(
            e,
            l,
            t,
            g,
            S,
            c,
            !0
          ), zt !== (c === null ? 0 : c.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (fa(
            e,
            e.memoizedProps.onUpdate
          ), On = u) : u !== null && (u.push.apply(u, On), On = u), Mn = (e.flags & 32) !== 0 ? !0 : i;
          break;
        default:
          ia(t, e);
      }
  }
  function Nn(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        Ch(e, t.alternate, t), t = t.sibling;
  }
  function Ul(e, t) {
    for (e = e.child; e !== null; ) {
      var l = e, i = t;
      switch (l.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          jl(4, l, l.return), Ul(
            l,
            i
          );
          break;
        case 1:
          bt(l, l.return);
          var u = l.stateNode;
          typeof u.componentWillUnmount == "function" && fh(
            l,
            l.return,
            u
          ), Ul(
            l,
            i
          );
          break;
        case 27:
          (i & 2) !== 0 && Av(
            l.stateNode,
            l.type,
            l.memoizedProps
          );
        case 5:
          bt(l, l.return), l.tag !== 5 && l.tag !== 27 || mo(l), Ul(
            l,
            i
          );
          break;
        case 6:
          mo(l);
          break;
        case 26:
          bt(l, l.return), u = l.stateNode, l.memoizedState !== null || u === null || He || u.parentNode.removeChild(u), Ul(
            l,
            i
          );
          break;
        case 22:
          l.memoizedState === null && Ul(
            l,
            i
          );
          break;
        case 30:
          bt(l, l.return), Ul(
            l,
            i
          );
          break;
        case 7:
          bt(l, l.return);
        default:
          Ul(
            l,
            i
          );
      }
      e = e.sibling;
    }
  }
  function vn(e, t, l) {
    for (l = (t.subtreeFlags & 8772) !== 0 ? l : l & -2, t = t.child; t !== null; ) {
      var i = t.alternate, u = e, c = t, g = c.flags, S = (l & 1) !== 0;
      switch (c.tag) {
        case 0:
        case 11:
        case 15:
          vn(
            u,
            c,
            l
          ), po(4, c);
          break;
        case 1:
          if (vn(
            u,
            c,
            l
          ), i = c, u = i.stateNode, typeof u.componentDidMount == "function")
            try {
              u.componentDidMount();
            } catch (q) {
              Ve(i, i.return, q);
            }
          if (i = c, u = i.updateQueue, u !== null) {
            var T = i.stateNode;
            try {
              var H = u.shared.hiddenCallbacks;
              if (H !== null)
                for (u.shared.hiddenCallbacks = null, u = 0; u < H.length; u++)
                  Jp(H[u], T);
            } catch (q) {
              Ve(i, i.return, q);
            }
          }
          S && g & 64 && sh(c), Tn(c, c.return);
          break;
        case 27:
          (l & 2) !== 0 && ph(c);
        case 5:
          c.tag !== 5 && c.tag !== 27 || dh(c), vn(
            u,
            c,
            l
          ), S && i === null && g & 4 && Is(c), Tn(c, c.return);
          break;
        case 6:
          dh(c);
          break;
        case 26:
          T = c.stateNode, c.memoizedState !== null || T === null || mt || Lf(
            Eo(T.ownerDocument),
            c.type,
            T
          ), vn(
            u,
            c,
            l
          ), S && i === null && g & 4 && Is(c), Tn(c, c.return);
          break;
        case 12:
          vn(
            u,
            c,
            l
          );
          break;
        case 31:
          vn(
            u,
            c,
            l
          ), S && g & 4 && Rh(u, c);
          break;
        case 13:
          vn(
            u,
            c,
            l
          ), S && g & 4 && Th(u, c);
          break;
        case 22:
          c.memoizedState === null && vn(
            u,
            c,
            l
          ), Tn(c, c.return);
          break;
        case 30:
          vn(
            u,
            c,
            l
          ), Tn(c, c.return);
          break;
        case 7:
          Tn(c, c.return);
        default:
          vn(
            u,
            c,
            l
          );
      }
      t = t.sibling;
    }
  }
  function Ws(e, t) {
    var l = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== l && (e != null && e.refCount++, l != null && eo(l));
  }
  function ef(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && eo(e));
  }
  function un(e, t, l, i) {
    var u = (l & 335544064) === l;
    if (t.subtreeFlags & (u ? 10262 : 10256))
      for (t = t.child; t !== null; )
        Mh(
          e,
          t,
          l,
          i
        ), t = t.sibling;
    else u && Sh(t);
  }
  function Mh(e, t, l, i) {
    var u = (l & 335544064) === l;
    u && t.alternate === null && t.return !== null && t.return.alternate !== null && Qr(t);
    var c = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        un(
          e,
          t,
          l,
          i
        ), c & 2048 && po(9, t);
        break;
      case 1:
        un(
          e,
          t,
          l,
          i
        );
        break;
      case 3:
        un(
          e,
          t,
          l,
          i
        ), u && Zs && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), c & 2048 && (c = null, t.alternate !== null && (c = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== c && (t.refCount++, c != null && eo(c)));
        break;
      case 12:
        if (c & 2048) {
          un(
            e,
            t,
            l,
            i
          ), c = t.stateNode;
          try {
            var g = t.memoizedProps, S = g.id, T = g.onPostCommit;
            typeof T == "function" && T(
              S,
              t.alternate === null ? "mount" : "update",
              c.passiveEffectDuration,
              -0
            );
          } catch (H) {
            Ve(t, t.return, H);
          }
        } else
          un(
            e,
            t,
            l,
            i
          );
        break;
      case 31:
        un(
          e,
          t,
          l,
          i
        );
        break;
      case 13:
        un(
          e,
          t,
          l,
          i
        );
        break;
      case 23:
        break;
      case 22:
        g = t.stateNode, S = t.alternate, t.memoizedState !== null ? (u && S !== null && S.memoizedState === null && Qr(S), g._visibility & 2 ? un(
          e,
          t,
          l,
          i
        ) : vo(
          e,
          t
        )) : (u && S !== null && S.memoizedState !== null && Qr(t), g._visibility & 2 ? un(
          e,
          t,
          l,
          i
        ) : (g._visibility |= 2, aa(
          e,
          t,
          l,
          i,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), c & 2048 && Ws(S, t);
        break;
      case 24:
        un(
          e,
          t,
          l,
          i
        ), c & 2048 && ef(t.alternate, t);
        break;
      case 30:
        u && (c = t.alternate, c !== null && (An(c.child, !0), An(t.child, !0))), un(
          e,
          t,
          l,
          i
        );
        break;
      default:
        un(
          e,
          t,
          l,
          i
        );
    }
  }
  function aa(e, t, l, i, u) {
    for (u = u && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var c = e, g = t, S = l, T = i, H = g.flags;
      switch (g.tag) {
        case 0:
        case 11:
        case 15:
          aa(
            c,
            g,
            S,
            T,
            u
          ), po(8, g);
          break;
        case 23:
          break;
        case 22:
          var q = g.stateNode;
          g.memoizedState !== null ? q._visibility & 2 ? aa(
            c,
            g,
            S,
            T,
            u
          ) : vo(
            c,
            g
          ) : (q._visibility |= 2, aa(
            c,
            g,
            S,
            T,
            u
          )), u && H & 2048 && Ws(
            g.alternate,
            g
          );
          break;
        case 24:
          aa(
            c,
            g,
            S,
            T,
            u
          ), u && H & 2048 && ef(g.alternate, g);
          break;
        default:
          aa(
            c,
            g,
            S,
            T,
            u
          );
      }
      t = t.sibling;
    }
  }
  function vo(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var l = e, i = t, u = i.flags;
        switch (i.tag) {
          case 22:
            vo(l, i), u & 2048 && Ws(
              i.alternate,
              i
            );
            break;
          case 24:
            vo(l, i), u & 2048 && ef(i.alternate, i);
            break;
          default:
            vo(l, i);
        }
        t = t.sibling;
      }
  }
  var bi = 8192;
  function Ci(e, t, l) {
    if (e.subtreeFlags & bi)
      for (e = e.child; e !== null; )
        Nh(
          e,
          t,
          l
        ), e = e.sibling;
  }
  function Nh(e, t, l) {
    switch (e.tag) {
      case 26:
        Ci(
          e,
          t,
          l
        ), e.flags & bi && (e.memoizedState !== null ? lC(
          l,
          hn,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (t & 335544128) === t && Bv(l, e)));
        break;
      case 5:
        Ci(
          e,
          t,
          l
        ), e.flags & bi && (e = e.stateNode, (t & 335544128) === t && Bv(l, e));
        break;
      case 3:
      case 4:
        var i = hn;
        hn = Eo(e.stateNode.containerInfo), Ci(
          e,
          t,
          l
        ), hn = i;
        break;
      case 22:
        e.memoizedState === null && (i = e.alternate, i !== null && i.memoizedState !== null ? (i = bi, bi = 16777216, Ci(
          e,
          t,
          l
        ), bi = i) : Ci(
          e,
          t,
          l
        ));
        break;
      case 30:
        if ((e.flags & bi) !== 0 && (i = e.memoizedProps.name, i != null && i !== "auto")) {
          var u = e.stateNode;
          u.paired = null, Xt === null && (Xt = /* @__PURE__ */ new Map()), Xt.set(i, u);
        }
        Ci(
          e,
          t,
          l
        );
        break;
      default:
        Ci(
          e,
          t,
          l
        );
    }
  }
  function zh(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function yo(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var i = t[l];
          ht = i, Uh(
            i,
            e
          );
        }
      zh(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        jh(e), e = e.sibling;
  }
  function jh(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        yo(e), e.flags & 2048 && jl(9, e, e.return);
        break;
      case 3:
        yo(e);
        break;
      case 12:
        yo(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Wr(e)) : yo(e);
        break;
      default:
        yo(e);
    }
  }
  function Wr(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var i = t[l];
          ht = i, Uh(
            i,
            e
          );
        }
      zh(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          jl(8, t, t.return), Wr(t);
          break;
        case 22:
          l = t.stateNode, l._visibility & 2 && (l._visibility &= -3, Wr(t));
          break;
        default:
          Wr(t);
      }
      e = e.sibling;
    }
  }
  function Uh(e, t) {
    for (; ht !== null; ) {
      var l = ht;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          jl(8, l, t);
          break;
        case 23:
        case 22:
          if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
            var i = l.memoizedState.cachePool.pool;
            i != null && i.refCount++;
          }
          break;
        case 24:
          eo(l.memoizedState.cache);
      }
      if (i = l.child, i !== null) i.return = l, ht = i;
      else
        e: for (l = e; ht !== null; ) {
          i = ht;
          var u = i.sibling, c = i.return;
          if (wh(i), i === l) {
            ht = null;
            break e;
          }
          if (u !== null) {
            u.return = c, ht = u;
            break e;
          }
          ht = c;
        }
    }
  }
  var Jb = {
    getCacheForType: function(e) {
      var t = yt(lt), l = t.data.get(e);
      return l === void 0 && (l = e(), t.data.set(e, l)), l;
    },
    cacheSignal: function() {
      return yt(lt).controller.signal;
    }
  }, Wb = typeof WeakMap == "function" ? WeakMap : Map, je = 0, Ge = null, Re = null, Ae = 0, Le = 0, kt = null, Hl = !1, oa = !1, tf = !1, al = 0, Je = 0, Ll = 0, _i = 0, eu = 0, $t = 0, ra = 0, So = null, Ut = null, nf = !1, tu = 0, Hh = 0, nu = 1 / 0, lu = null, Vl = null, Ze = 0, yn = null, wi = null, zn = 0, lf = 0, af = null, Lh = null, ua = null, ca = null, sa = null, xo = 0, iu = null;
  function Qt() {
    return (je & 2) !== 0 && Ae !== 0 ? Ae & -Ae : J.T !== null ? mf() : Ig();
  }
  function Vh() {
    if ($t === 0)
      if ((Ae & 536870912) === 0 || we) {
        var e = Jo;
        Jo <<= 1, (Jo & 3932160) === 0 && (Jo = 262144), $t = e;
      } else $t = 536870912;
    return e = St.current, e !== null && (e.flags |= 32), $t;
  }
  function fa(e, t) {
    if (t != null) {
      var l = e.stateNode, i = l.ref;
      i === null && (i = l.ref = yv(
        Qn(e.memoizedProps, l)
      )), ca === null && (ca = []), ca.push(t.bind(null, i));
    }
  }
  function Ht(e, t, l) {
    (e === Ge && (Le === 2 || Le === 9) || e.cancelPendingCommit !== null) && (da(e, 0), Bl(
      e,
      Ae,
      $t,
      !1
    )), Ia(e, l), ((je & 2) === 0 || e !== Ge) && (e === Ge && ((je & 2) === 0 && (_i |= l), Je === 4 && Bl(
      e,
      Ae,
      $t,
      !1
    )), jn(e));
  }
  function Bh(e, t, l) {
    if ((je & 6) !== 0) throw Error(r(327));
    var i = !l && (t & 127) === 0 && (t & e.expiredLanes) === 0 || Ba(e, t), u = i ? n1(e, t) : rf(e, t, !0), c = i;
    do {
      if (u === 0) {
        oa && !i && Bl(e, t, 0, !1);
        break;
      } else {
        if (l = e.current.alternate, c && !e1(l)) {
          u = rf(e, t, !1), c = !1;
          continue;
        }
        if (u === 2) {
          if (c = t, e.errorRecoveryDisabledLanes & c)
            var g = 0;
          else
            g = e.pendingLanes & -536870913, g = g !== 0 ? g : g & 536870912 ? 536870912 : 0;
          if (g !== 0) {
            t = g;
            e: {
              var S = e;
              u = So;
              var T = S.current.memoizedState.isDehydrated;
              if (T && (da(S, g).flags |= 256), g = rf(
                S,
                g,
                !1
              ), g !== 2 && g !== 6) {
                if (tf && !T) {
                  S.errorRecoveryDisabledLanes |= c, _i |= c, u = 4;
                  break e;
                }
                c = Ut, Ut = u, c !== null && (Ut === null ? Ut = c : Ut.push.apply(
                  Ut,
                  c
                ));
              }
              u = g;
            }
            if (c = !1, u !== 2) continue;
          }
        }
        if (u === 1) {
          da(e, 0), Bl(e, t, 0, !0);
          break;
        }
        e: {
          switch (i = e, c = u, c) {
            case 0:
            case 1:
              throw Error(r(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              Bl(
                i,
                t,
                $t,
                !Hl
              );
              break e;
            case 2:
              Ut = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(r(329));
          }
          if ((t & 62914560) === t && (u = tu + 300 - It(), 10 < u)) {
            if (Bl(
              i,
              t,
              $t,
              !Hl
            ), er(i, 0, !0) !== 0) break e;
            zn = t, i.timeoutHandle = Rf(
              Ih.bind(
                null,
                i,
                l,
                Ut,
                lu,
                nf,
                t,
                $t,
                _i,
                ra,
                Hl,
                c,
                "Throttled",
                -0,
                0
              ),
              u
            );
            break e;
          }
          Ih(
            i,
            l,
            Ut,
            lu,
            nf,
            t,
            $t,
            _i,
            ra,
            Hl,
            c,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    jn(e);
  }
  function Ih(e, t, l, i, u, c, g, S, T, H, q, $, z, P) {
    e.timeoutHandle = -1;
    var W = t.subtreeFlags, se = (c & 335544064) === c;
    if ($ = null, (se || W & 8192 || (W & 16785408) === 16785408) && ($ = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: wn
    }, Xt = null, Nh(
      t,
      c,
      $
    ), se && (W = $, se = e.containerInfo, se = (se.nodeType === 9 ? se : se.ownerDocument).__reactViewTransition, se != null && (W.count++, W.waitingForViewTransition = !0, W = Oo.bind(W), se.finished.then(W, W))), W = (c & 62914560) === c ? tu - It() : (c & 4194048) === c ? Hh - It() : 0, W = iC(
      $,
      W
    ), W !== null)) {
      zn = c, e.cancelPendingCommit = W(
        $h.bind(
          null,
          e,
          t,
          c,
          l,
          i,
          u,
          g,
          S,
          T,
          H,
          q,
          $,
          null,
          z,
          P
        )
      ), Bl(e, c, g, !H);
      return;
    }
    $h(
      e,
      t,
      c,
      l,
      i,
      u,
      g,
      S,
      T,
      H,
      q,
      $
    );
  }
  function e1(e) {
    for (var t = e; ; ) {
      var l = t.tag;
      if ((l === 0 || l === 11 || l === 15) && t.flags & 16384 && (l = t.updateQueue, l !== null && (l = l.stores, l !== null)))
        for (var i = 0; i < l.length; i++) {
          var u = l[i], c = u.getSnapshot;
          u = u.value;
          try {
            if (!Yt(c(), u)) return !1;
          } catch {
            return !1;
          }
        }
      if (l = t.child, t.subtreeFlags & 16384 && l !== null)
        l.return = t, t = l;
      else {
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return !0;
  }
  function Bl(e, t, l, i) {
    t = Ug(e, t), t &= ~eu, t &= ~_i, e.suspendedLanes |= t, e.pingedLanes &= ~t, i && (e.warmLanes |= t), i = e.expirationTimes;
    for (var u = t; 0 < u; ) {
      var c = 31 - qt(u), g = 1 << c;
      i[c] = -1, u &= ~g;
    }
    l !== 0 && Lg(e, l, t);
  }
  function au() {
    return (je & 6) === 0 ? (bo(0), !1) : !0;
  }
  function of() {
    if (Re !== null) {
      if (Le === 0)
        var e = Re.return;
      else
        e = Re, Wn = fi = null, gs(e), Ji = null, lo = 0, e = Re;
      for (; e !== null; )
        ch(e.alternate, e), e = e.return;
      Re = null;
    }
  }
  function da(e, t) {
    var l = e.timeoutHandle;
    return l !== -1 && (e.timeoutHandle = -1, w1(l)), l = e.cancelPendingCommit, l !== null && (e.cancelPendingCommit = null, l()), zn = 0, of(), Ge = e, Re = l = Kn(e.current, null), Ae = t, Le = 0, kt = null, Hl = !1, oa = Ba(e, t), tf = !1, ra = $t = eu = _i = Ll = Je = 0, Ut = So = null, nf = !1, al = Ug(e, t), gr(), l;
  }
  function Ph(e, t) {
    Ce = null, J.H = Vr, t === Ki || t === wr ? (t = $p(), Le = 3) : t === es ? (t = $p(), Le = 4) : Le = t === Os ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, kt = t, Re === null && (Je = 1, Br(
      e,
      ln(t, e.current)
    ));
  }
  function qh() {
    var e = St.current;
    return e === null ? !0 : (Ae & 4194048) === Ae ? Et === null : (Ae & 62914560) === Ae || (Ae & 536870912) !== 0 ? e === Et : !1;
  }
  function Gh() {
    var e = J.H;
    return J.H = Vr, e === null ? Vr : e;
  }
  function Yh() {
    var e = J.A;
    return J.A = Jb, e;
  }
  function ou() {
    Je = 4, Hl || (Ae & 4194048) !== Ae && St.current !== null || (oa = !0), (Ll & 134217727) === 0 && (_i & 134217727) === 0 || Ge === null || Bl(
      Ge,
      Ae,
      $t,
      !1
    );
  }
  function rf(e, t, l) {
    var i = je;
    je |= 2;
    var u = Gh(), c = Yh();
    (Ge !== e || Ae !== t) && (lu = null, da(e, t)), t = !1;
    var g = Je;
    e: do
      try {
        if (Le !== 0 && Re !== null) {
          var S = Re, T = kt;
          switch (Le) {
            case 8:
              of(), g = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              St.current === null && (t = !0);
              var H = Le;
              if (Le = 0, kt = null, ga(e, S, T, H), l && oa) {
                g = 0;
                break e;
              }
              break;
            default:
              H = Le, Le = 0, kt = null, ga(e, S, T, H);
          }
        }
        t1(), g = Je;
        break;
      } catch (q) {
        Ph(e, q);
      }
    while (!0);
    return t && e.shellSuspendCounter++, Wn = fi = null, je = i, J.H = u, J.A = c, Re === null && (Ge = null, Ae = 0, gr()), g;
  }
  function t1() {
    for (; Re !== null; ) Fh(Re);
  }
  function n1(e, t) {
    var l = je;
    je |= 2;
    var i = Gh(), u = Yh();
    Ge !== e || Ae !== t ? (lu = null, nu = It() + 500, da(e, t)) : oa = Ba(
      e,
      t
    );
    e: do
      try {
        if (Le !== 0 && Re !== null) {
          t = Re;
          var c = kt;
          t: switch (Le) {
            case 1:
              Le = 0, kt = null, ga(e, t, c, 1);
              break;
            case 2:
            case 9:
              if (Xp(c)) {
                Le = 0, kt = null, Xh(t);
                break;
              }
              t = function() {
                Le !== 2 && Le !== 9 || Ge !== e || (Le = 7), jn(e);
              }, c.then(t, t);
              break e;
            case 3:
              Le = 7;
              break e;
            case 4:
              Le = 5;
              break e;
            case 7:
              Xp(c) ? (Le = 0, kt = null, Xh(t)) : (Le = 0, kt = null, ga(e, t, c, 7));
              break;
            case 5:
              var g = null;
              switch (Re.tag) {
                case 26:
                  g = Re.memoizedState;
                case 5:
                case 27:
                  var S = Re;
                  if (g ? Lv(g) : S.stateNode.complete) {
                    Le = 0, kt = null;
                    var T = S.sibling;
                    if (T !== null) Re = T;
                    else {
                      var H = S.return;
                      H !== null ? (Re = H, ru(H)) : Re = null;
                    }
                    break t;
                  }
              }
              Le = 0, kt = null, ga(e, t, c, 5);
              break;
            case 6:
              Le = 0, kt = null, ga(e, t, c, 6);
              break;
            case 8:
              of(), Je = 6;
              break e;
            default:
              throw Error(r(462));
          }
        }
        l1();
        break;
      } catch (q) {
        Ph(e, q);
      }
    while (!0);
    return Wn = fi = null, J.H = i, J.A = u, je = l, Re !== null ? 0 : (Ge = null, Ae = 0, gr(), Je);
  }
  function l1() {
    for (; Re !== null && !xx(); )
      Fh(Re);
  }
  function Fh(e) {
    var t = rh(e.alternate, e, al);
    e.memoizedProps = e.pendingProps, t === null ? ru(e) : Re = t;
  }
  function Xh(e) {
    var t = e, l = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = eh(
          l,
          t,
          t.pendingProps,
          t.type,
          void 0,
          Ae
        );
        break;
      case 11:
        t = eh(
          l,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          Ae
        );
        break;
      case 5:
        gs(t);
        var i = t;
        i === pt && (we ? (Sr(i), i.tag === 5 && i.stateNode != null && (Ye = i.stateNode)) : (Sr(i), we = !0));
      default:
        ch(l, t), t = Re = Up(t, al), t = rh(l, t, al);
    }
    e.memoizedProps = e.pendingProps, t === null ? ru(e) : Re = t;
  }
  function ga(e, t, l, i) {
    Wn = fi = null, gs(t), Ji = null, lo = 0;
    var u = t.return;
    try {
      if (Yb(
        e,
        u,
        t,
        l,
        Ae
      )) {
        Je = 1, Br(
          e,
          ln(l, e.current)
        ), Re = null;
        return;
      }
    } catch (c) {
      if (u !== null) throw Re = u, c;
      Je = 1, Br(
        e,
        ln(l, e.current)
      ), Re = null;
      return;
    }
    t.flags & 32768 ? (we || i === 1 ? e = !0 : oa || (Ae & 536870912) !== 0 ? e = !1 : (Hl = e = !0, (i === 2 || i === 9 || i === 3 || i === 6) && (i = St.current, i !== null && i.tag === 13 && (i.flags |= 16384))), kh(t, e)) : ru(t);
  }
  function ru(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        kh(
          t,
          Hl
        );
        return;
      }
      e = t.return;
      var l = $b(
        t.alternate,
        t,
        al
      );
      if (l !== null) {
        Re = l;
        return;
      }
      if (t = t.sibling, t !== null) {
        Re = t;
        return;
      }
      Re = t = e;
    } while (t !== null);
    Je === 0 && (Je = 5);
  }
  function kh(e, t) {
    do {
      var l = Qb(e.alternate, e);
      if (l !== null) {
        l.flags &= 32767, Re = l;
        return;
      }
      if (l = e.return, l !== null && (l.flags |= 32768, l.subtreeFlags = 0, l.deletions = null), !t && (e = e.sibling, e !== null)) {
        Re = e;
        return;
      }
      Re = e = l;
    } while (e !== null);
    Je = 6, Re = null;
  }
  function $h(e, t, l, i, u, c, g, S, T, H, q, $) {
    e.cancelPendingCommit = null;
    do
      uu();
    while (Ze !== 0);
    if ((je & 6) !== 0) throw Error(r(327));
    if (t !== null) {
      if (t === e.current) throw Error(r(177));
      e === Ge && (Re = Ge = null, Ae = 0), wi = t, yn = e, zn = l, af = u, Lh = i, i1(
        e,
        t,
        l,
        g,
        S,
        T,
        $
      );
    }
  }
  function i1(e, t, l, i, u, c, g) {
    var S = t.lanes | t.childLanes;
    if (lf = S, S |= Pc, Dx(
      e,
      l,
      S,
      i,
      u,
      c
    ), ca = null, (l & 335544064) === l ? (sa = Nb(e), i = 10262) : (sa = null, i = 10256), (t.subtreeFlags & i) !== 0 || (t.flags & i) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, s1(Zo, function() {
      return ff(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), kr = !1, i = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || i) {
      i = J.T, J.T = null, u = re.p, re.p = 2, c = je, je |= 4;
      try {
        Zb(e, t, l);
      } finally {
        je = c, re.p = u, J.T = i;
      }
    }
    Ze = 1, kr ? ua = D1(
      g,
      e.containerInfo,
      sa,
      uf,
      cf,
      o1,
      sf,
      ff,
      a1
    ) : (uf(), cf(), sf());
  }
  function a1(e) {
    if (Ze !== 0) {
      var t = yn.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function o1() {
    Ze === 3 && (Ze = 0, Dh(wi, yn), Ze = 4);
  }
  function uf() {
    if (Ze === 1) {
      Ze = 0;
      var e = yn, t = wi, l = zn, i = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || i) {
        i = J.T, J.T = null;
        var u = re.p;
        re.p = 2;
        var c = je;
        je |= 4;
        try {
          ho = Zr = !1, Oh(t, e, l), l = _f;
          var g = Ep(e.containerInfo), S = l.focusedElem, T = l.selectionRange;
          if (g !== S && S && S.ownerDocument && wp(
            S.ownerDocument.documentElement,
            S
          )) {
            if (T !== null && Hc(S)) {
              var H = T.start, q = T.end;
              if (q === void 0 && (q = H), "selectionStart" in S)
                S.selectionStart = H, S.selectionEnd = Math.min(
                  q,
                  S.value.length
                );
              else {
                var $ = S.ownerDocument || document, z = $ && $.defaultView || window;
                if (z.getSelection) {
                  var P = z.getSelection(), W = S.textContent.length, se = Math.min(T.start, W), _e = T.end === void 0 ? se : Math.min(T.end, W);
                  !P.extend && se > _e && (g = _e, _e = se, se = g);
                  var U = _p(
                    S,
                    se
                  ), A = _p(
                    S,
                    _e
                  );
                  if (U && A && (P.rangeCount !== 1 || P.anchorNode !== U.node || P.anchorOffset !== U.offset || P.focusNode !== A.node || P.focusOffset !== A.offset)) {
                    var I = $.createRange();
                    I.setStart(U.node, U.offset), P.removeAllRanges(), se > _e ? (P.addRange(I), P.extend(A.node, A.offset)) : (I.setEnd(A.node, A.offset), P.addRange(I));
                  }
                }
              }
            }
            for ($ = [], P = S; P = P.parentNode; )
              P.nodeType === 1 && $.push({
                element: P,
                left: P.scrollLeft,
                top: P.scrollTop
              });
            for (typeof S.focus == "function" && S.focus(), S = 0; S < $.length; S++) {
              var k = $[S];
              k.element.scrollLeft = k.left, k.element.scrollTop = k.top;
            }
          }
          ba = !!Cf, _f = Cf = null;
        } finally {
          je = c, re.p = u, J.T = i;
        }
      }
      e.current = t, Ze = 2;
    }
  }
  function cf() {
    if (Ze === 2) {
      Ze = 0;
      var e = yn, t = wi, l = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || l) {
        l = J.T, J.T = null;
        var i = re.p;
        re.p = 2;
        var u = je;
        je |= 4;
        try {
          Ch(e, t.alternate, t);
        } finally {
          je = u, re.p = i, J.T = l;
        }
      }
      Ze = 3;
    }
  }
  function sf() {
    if (Ze === 4 || Ze === 3) {
      Ze = 0;
      var e = ua;
      ua = null, bx();
      var t = yn, l = wi, i = zn, u = Lh, c = (i & 335544064) === i ? 10262 : 10256;
      if ((l.subtreeFlags & c) !== 0 || (l.flags & c) !== 0 ? Ze = 5 : (Ze = 0, wi = yn = null, Qh(t, t.pendingLanes)), c = t.pendingLanes, c === 0 && (Vl = null), yc(i), l = l.stateNode, Pt && typeof Pt.onCommitFiberRoot == "function")
        try {
          Pt.onCommitFiberRoot(
            Va,
            l,
            void 0,
            (l.current.flags & 128) === 128
          );
        } catch {
        }
      if (u !== null) {
        l = J.T, c = re.p, re.p = 2, J.T = null;
        try {
          for (var g = t.onRecoverableError, S = 0; S < u.length; S++) {
            var T = u[S];
            g(T.value, {
              componentStack: T.stack
            });
          }
        } finally {
          J.T = l, re.p = c;
        }
      }
      if (u = ca, g = sa, sa = null, u !== null && (ca = null, g === null && (g = []), e !== null))
        for (T = 0; T < u.length; T++)
          l = (0, u[T])(
            g
          ), l !== void 0 && e.finished.finally(l);
      (zn & 3) !== 0 && uu(), jn(t), c = t.pendingLanes, (i & 261930) !== 0 && (c & 42) !== 0 ? t === iu ? xo++ : (xo = 0, iu = t) : (xo = 0, iu = null), bo(0);
    }
  }
  function Qh(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, eo(t)));
  }
  function uu() {
    return ua !== null && (ua.skipTransition(), ua = null), uf(), cf(), sf(), ff();
  }
  function ff() {
    if (Ze !== 5) return !1;
    var e = yn, t = lf;
    lf = 0;
    var l = yc(zn), i = J.T, u = re.p;
    try {
      re.p = 32 > l ? 32 : l, J.T = null, l = af, af = null;
      var c = yn, g = zn;
      if (Ze = 0, wi = yn = null, zn = 0, (je & 6) !== 0) throw Error(r(331));
      var S = je;
      if (je |= 4, jh(c.current), Mh(
        c,
        c.current,
        g,
        l
      ), je = S, bo(0, !1), Pt && typeof Pt.onPostCommitFiberRoot == "function")
        try {
          Pt.onPostCommitFiberRoot(Va, c);
        } catch {
        }
      return !0;
    } finally {
      re.p = u, J.T = i, Qh(e, t);
    }
  }
  function Zh(e, t, l) {
    t = ln(l, t), t = Ts(e.stateNode, t, 2), e = Dl(e, t, 2), e !== null && (Ia(e, 2), jn(e));
  }
  function Ve(e, t, l) {
    if (e.tag === 3)
      Zh(e, e, l);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Zh(
            t,
            e,
            l
          );
          break;
        } else if (t.tag === 1) {
          var i = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof i.componentDidCatch == "function" && (Vl === null || !Vl.has(i))) {
            e = ln(l, e), l = Xm(2), i = Dl(t, l, 2), i !== null && (km(
              l,
              i,
              t,
              e
            ), Ia(i, 2), jn(i));
            break;
          }
        }
        t = t.return;
      }
  }
  function df(e, t, l) {
    var i = e.pingCache;
    if (i === null) {
      i = e.pingCache = new Wb();
      var u = /* @__PURE__ */ new Set();
      i.set(t, u);
    } else
      u = i.get(t), u === void 0 && (u = /* @__PURE__ */ new Set(), i.set(t, u));
    u.has(l) || (tf = !0, u.add(l), e = r1.bind(null, e, t, l), t.then(e, e));
  }
  function r1(e, t, l) {
    var i = e.pingCache;
    i !== null && i.delete(t), e.pingedLanes |= e.suspendedLanes & l, e.warmLanes &= ~l, Ge === e && (Ae & l) === l && ((Je === 4 || Je === 3 && (Ae & 62914560) === Ae && 300 > It() - tu) && (je & 2) === 0 ? da(e, 0) : eu |= l, ra === Ae && (ra = 0)), jn(e);
  }
  function Kh(e, t) {
    t === 0 && (t = Hg()), e = ui(e, t), e !== null && (Ia(e, t), jn(e));
  }
  function u1(e) {
    var t = e.memoizedState, l = 0;
    t !== null && (l = t.retryLane), Kh(e, l);
  }
  function c1(e, t) {
    var l = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var i = e.stateNode, u = e.memoizedState;
        u !== null && (l = u.retryLane);
        break;
      case 19:
        i = e.stateNode;
        break;
      case 22:
        i = e.stateNode._retryCache;
        break;
      default:
        throw Error(r(314));
    }
    i !== null && i.delete(t), Kh(e, l);
  }
  function s1(e, t) {
    return pc(e, t);
  }
  var pa = null, ma = null, gf = !1, cu = !1, pf = !1, Il = 0;
  function jn(e) {
    e !== ma && e.next === null && (ma === null ? pa = ma = e : ma = ma.next = e), cu = !0, gf || (gf = !0, d1());
  }
  function bo(e, t) {
    if (!pf && cu) {
      pf = !0;
      do
        for (var l = !1, i = pa; i !== null; ) {
          if (e !== 0) {
            var u = i.pendingLanes;
            if (u === 0) var c = 0;
            else {
              var g = i.suspendedLanes, S = i.pingedLanes;
              c = (1 << 31 - qt(42 | e) + 1) - 1, c &= u & ~(g & ~S), c = c & 201326741 ? c & 201326741 | 1 : c ? c | 2 : 0;
            }
            c !== 0 && (l = !0, tv(i, c));
          } else
            c = Ae, c = er(
              i,
              i === Ge ? c : 0,
              i.cancelPendingCommit !== null || i.timeoutHandle !== -1
            ), (c & 3) === 0 || Ba(i, c) || (l = !0, tv(i, c));
          i = i.next;
        }
      while (l);
      pf = !1;
    }
  }
  function f1() {
    Jh();
  }
  function Jh() {
    cu = gf = !1;
    var e = 0;
    Il !== 0 && _1() && (e = Il);
    for (var t = It(), l = null, i = pa; i !== null; ) {
      var u = i.next, c = Wh(i, t);
      c === 0 ? (i.next = null, l === null ? pa = u : l.next = u, u === null && (ma = l)) : (l = i, (e !== 0 || (c & 3) !== 0) && (cu = !0)), i = u;
    }
    Ze !== 0 && Ze !== 5 || bo(e), Il !== 0 && (Il = 0);
  }
  function Wh(e, t) {
    for (var l = e.suspendedLanes, i = e.pingedLanes, u = e.expirationTimes, c = e.pendingLanes & -62914561; 0 < c; ) {
      var g = 31 - qt(c), S = 1 << g, T = u[g];
      T === -1 ? ((S & l) === 0 || (S & i) !== 0) && (u[g] = Ax(S, t)) : T <= t && (e.expiredLanes |= S), c &= ~S;
    }
    if (t = Ge, l = Ae, l = er(
      e,
      e === t ? l : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), i = e.callbackNode, l === 0 || e === t && (Le === 2 || Le === 9) || e.cancelPendingCommit !== null)
      return i !== null && i !== null && mc(i), e.callbackNode = null, e.callbackPriority = 0;
    if ((l & 3) === 0 || Ba(e, l)) {
      if (t = l & -l, t === e.callbackPriority) return t;
      switch (i !== null && mc(i), yc(l)) {
        case 2:
        case 8:
          l = zg;
          break;
        case 32:
          l = Zo;
          break;
        case 268435456:
          l = jg;
          break;
        default:
          l = Zo;
      }
      return i = ev.bind(null, e), l = pc(l, i), e.callbackPriority = t, e.callbackNode = l, t;
    }
    return i !== null && i !== null && mc(i), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function ev(e, t) {
    if (Ze !== 0 && Ze !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var l = e.callbackNode;
    if (uu() && e.callbackNode !== l)
      return null;
    var i = Ae;
    return i = er(
      e,
      e === Ge ? i : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), i === 0 ? null : (Bh(e, i, t), Wh(e, It()), e.callbackNode != null && e.callbackNode === l ? ev.bind(null, e) : null);
  }
  function tv(e, t) {
    if (uu()) return null;
    Bh(e, t, !0);
  }
  function d1() {
    E1(function() {
      (je & 6) !== 0 ? pc(
        Ng,
        f1
      ) : Jh();
    });
  }
  function mf() {
    if (Il === 0) {
      var e = pi;
      e === 0 && (e = Ko, Ko <<= 1, (Ko & 261888) === 0 && (Ko = 256)), Il = e;
    }
    return Il;
  }
  function nv(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : ar(e);
  }
  function g1(e, t, l, i, u) {
    if (t === "submit" && l && l.stateNode === u) {
      var c = nv(
        (u[Mt] || null).action
      ), g = i.submitter;
      g && (t = (t = g[Mt] || null) ? nv(t.formAction) : g.getAttribute("formAction"), t !== null && (c = t, g = null));
      var S = new cr(
        "action",
        "action",
        null,
        i,
        u
      );
      e.push({
        event: S,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (i.defaultPrevented) {
                if (Il !== 0) {
                  var T = new FormData(u, g);
                  Cs(
                    l,
                    {
                      pending: !0,
                      data: T,
                      method: u.method,
                      action: c
                    },
                    null,
                    T
                  );
                }
              } else
                typeof c == "function" && (S.preventDefault(), T = new FormData(u, g), Cs(
                  l,
                  {
                    pending: !0,
                    data: T,
                    method: u.method,
                    action: c
                  },
                  c,
                  T
                ));
            },
            currentTarget: u
          }
        ]
      });
    }
  }
  for (var hf = 0; hf < Ic.length; hf++) {
    var vf = Ic[hf], p1 = vf.toLowerCase(), m1 = vf[0].toUpperCase() + vf.slice(1);
    pn(
      p1,
      "on" + m1
    );
  }
  pn(Op, "onAnimationEnd"), pn(Ap, "onAnimationIteration"), pn(Dp, "onAnimationStart"), pn("dblclick", "onDoubleClick"), pn("focusin", "onFocus"), pn("focusout", "onBlur"), pn(wb, "onTransitionRun"), pn(Eb, "onTransitionStart"), pn(Rb, "onTransitionCancel"), pn(Mp, "onTransitionEnd"), Li("onMouseEnter", ["mouseout", "mouseover"]), Li("onMouseLeave", ["mouseout", "mouseover"]), Li("onPointerEnter", ["pointerout", "pointerover"]), Li("onPointerLeave", ["pointerout", "pointerover"]), ai(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), ai(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), ai("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), ai(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), ai(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), ai(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var Co = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), h1 = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Co)
  );
  function lv(e, t) {
    t = (t & 4) !== 0;
    for (var l = 0; l < e.length; l++) {
      var i = e[l], u = i.event;
      i = i.listeners;
      e: {
        var c = void 0;
        if (t)
          for (var g = i.length - 1; 0 <= g; g--) {
            var S = i[g], T = S.instance, H = S.currentTarget;
            if (S = S.listener, T !== c && u.isPropagationStopped())
              break e;
            c = S, u.currentTarget = H;
            try {
              c(u);
            } catch (q) {
              dr(q);
            }
            u.currentTarget = null, c = T;
          }
        else
          for (g = 0; g < i.length; g++) {
            if (S = i[g], T = S.instance, H = S.currentTarget, S = S.listener, T !== c && u.isPropagationStopped())
              break e;
            c = S, u.currentTarget = H;
            try {
              c(u);
            } catch (q) {
              dr(q);
            }
            u.currentTarget = null, c = T;
          }
      }
    }
  }
  function Te(e, t) {
    var l = t[qg];
    l === void 0 && (l = t[qg] = /* @__PURE__ */ new Set());
    var i = e + "__bubble";
    l.has(i) || (iv(t, e, 2, !1), l.add(i));
  }
  function yf(e, t, l) {
    var i = 0;
    t && (i |= 4), iv(
      l,
      e,
      i,
      t
    );
  }
  var su = "_reactListening" + Math.random().toString(36).slice(2);
  function Sf(e) {
    if (!e[su]) {
      e[su] = !0, Fg.forEach(function(l) {
        l !== "selectionchange" && (h1.has(l) || yf(l, !1, e), yf(l, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[su] || (t[su] = !0, yf("selectionchange", !1, t));
    }
  }
  function iv(e, t, l, i) {
    switch (kv(t)) {
      case 2:
        var u = uC;
        break;
      case 8:
        u = cC;
        break;
      default:
        u = Bf;
    }
    l = u.bind(
      null,
      t,
      l,
      e
    ), u = void 0, !Rc || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (u = !0), i ? u !== void 0 ? e.addEventListener(t, l, {
      capture: !0,
      passive: u
    }) : e.addEventListener(t, l, !0) : u !== void 0 ? e.addEventListener(t, l, {
      passive: u
    }) : e.addEventListener(t, l, !1);
  }
  function xf(e, t, l, i, u) {
    var c = i;
    if ((t & 1) === 0 && (t & 2) === 0 && i !== null)
      e: for (; ; ) {
        if (i === null) return;
        var g = i.tag;
        if (g === 3 || g === 4) {
          var S = i.stateNode.containerInfo;
          if (S === u) break;
          if (g === 4)
            for (g = i.return; g !== null; ) {
              var T = g.tag;
              if ((T === 3 || T === 4) && g.stateNode.containerInfo === u)
                return;
              g = g.return;
            }
          for (; S !== null; ) {
            if (g = ii(S), g === null) return;
            if (T = g.tag, T === 5 || T === 6 || T === 26 || T === 27) {
              i = c = g;
              continue e;
            }
            S = S.parentNode;
          }
        }
        i = i.return;
      }
    ip(function() {
      var H = c, q = wc(l), $ = [];
      e: {
        var z = Np.get(e);
        if (z !== void 0) {
          var P = cr, W = e;
          switch (e) {
            case "keypress":
              if (rr(l) === 0) break e;
            case "keydown":
            case "keyup":
              P = eb;
              break;
            case "focusin":
              W = "focus", P = Dc;
              break;
            case "focusout":
              W = "blur", P = Dc;
              break;
            case "beforeblur":
            case "afterblur":
              P = Dc;
              break;
            case "click":
              if (l.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              P = rp;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              P = qx;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              P = ab;
              break;
            case Op:
            case Ap:
            case Dp:
              P = Fx;
              break;
            case Mp:
              P = rb;
              break;
            case "scroll":
            case "scrollend":
              P = Ix;
              break;
            case "wheel":
              P = cb;
              break;
            case "copy":
            case "cut":
            case "paste":
              P = kx;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              P = cp;
              break;
            case "submit":
              P = lb;
              break;
            case "toggle":
            case "beforetoggle":
              P = fb;
          }
          var se = (t & 4) !== 0, _e = !se && (e === "scroll" || e === "scrollend"), U = se ? z !== null ? z + "Capture" : null : z;
          se = [];
          for (var A = H, I; A !== null; ) {
            var k = A;
            if (I = k.stateNode, k = k.tag, k !== 5 && k !== 26 && k !== 27 || I === null || U === null || (k = Ga(A, U), k != null && se.push(
              _o(A, k, I)
            )), _e) break;
            A = A.return;
          }
          0 < se.length && (z = new P(
            z,
            W,
            null,
            l,
            q
          ), $.push({ event: z, listeners: se }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (P = e === "mouseover" || e === "pointerover", z = e === "mouseout" || e === "pointerout", P && l !== _c && (W = l.relatedTarget || l.fromElement) && (ii(W) || W[ji]))
            break e;
          (z || P) && (W = q.window === q ? q : (P = q.ownerDocument) ? P.defaultView || P.parentWindow : window, z ? (P = l.relatedTarget || l.toElement, z = H, P = P ? ii(P) : null, P !== null && (_e = f(P), se = P.tag, P !== _e || se !== 5 && se !== 27 && se !== 6) && (P = null)) : (z = null, P = H), z !== P && (se = rp, k = "onMouseLeave", U = "onMouseEnter", A = "mouse", (e === "pointerout" || e === "pointerover") && (se = cp, k = "onPointerLeave", U = "onPointerEnter", A = "pointer"), _e = z == null ? W : qa(z), I = P == null ? W : qa(P), W = new se(
            k,
            A + "leave",
            z,
            l,
            q
          ), W.target = _e, W.relatedTarget = I, k = null, ii(q) === H && (se = new se(
            U,
            A + "enter",
            P,
            l,
            q
          ), se.target = I, se.relatedTarget = _e, k = se), _e = k, se = z && P ? V(
            z,
            P,
            v1
          ) : null, z !== null && av(
            $,
            W,
            z,
            se,
            !1
          ), P !== null && _e !== null && av(
            $,
            _e,
            P,
            se,
            !0
          )));
        }
        e: {
          if (z = H ? qa(H) : window, P = z.nodeName && z.nodeName.toLowerCase(), P === "select" || P === "input" && z.type === "file")
            var ue = vp;
          else if (mp(z))
            if (yp)
              ue = bb;
            else {
              ue = Sb;
              var De = yb;
            }
          else
            P = z.nodeName, !P || P.toLowerCase() !== "input" || z.type !== "checkbox" && z.type !== "radio" ? H && Cc(H.elementType) && (ue = vp) : ue = xb;
          if (ue && (ue = ue(e, H))) {
            hp(
              $,
              ue,
              l,
              q
            );
            break e;
          }
          De && De(e, z, H);
        }
        switch (De = H ? qa(H) : window, e) {
          case "focusin":
            (mp(De) || De.contentEditable === "true") && (Gi = De, Lc = H, Ka = null);
            break;
          case "focusout":
            Ka = Lc = Gi = null;
            break;
          case "mousedown":
            Vc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Vc = !1, Rp($, l, q);
            break;
          case "selectionchange":
            if (_b) break;
          case "keydown":
          case "keyup":
            Rp($, l, q);
        }
        var ge;
        if (Nc)
          e: {
            switch (e) {
              case "compositionstart":
                var pe = "onCompositionStart";
                break e;
              case "compositionend":
                pe = "onCompositionEnd";
                break e;
              case "compositionupdate":
                pe = "onCompositionUpdate";
                break e;
            }
            pe = void 0;
          }
        else
          qi ? gp(e, l) && (pe = "onCompositionEnd") : e === "keydown" && l.keyCode === 229 && (pe = "onCompositionStart");
        pe && (sp && l.locale !== "ko" && (qi || pe !== "onCompositionStart" ? pe === "onCompositionEnd" && qi && (ge = ap()) : (bl = q, Tc = "value" in bl ? bl.value : bl.textContent, qi = !0)), De = fu(H, pe), 0 < De.length && (pe = new up(
          pe,
          e,
          null,
          l,
          q
        ), $.push({ event: pe, listeners: De }), ge ? pe.data = ge : (ge = pp(l), ge !== null && (pe.data = ge)))), (ge = gb ? pb(e, l) : mb(e, l)) && (pe = fu(H, "onBeforeInput"), 0 < pe.length && (De = new up(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          q
        ), $.push({
          event: De,
          listeners: pe
        }), De.data = ge)), g1(
          $,
          e,
          H,
          l,
          q
        );
      }
      lv($, t);
    });
  }
  function _o(e, t, l) {
    return {
      instance: e,
      listener: t,
      currentTarget: l
    };
  }
  function fu(e, t) {
    for (var l = t + "Capture", i = []; e !== null; ) {
      var u = e, c = u.stateNode;
      if (u = u.tag, u !== 5 && u !== 26 && u !== 27 || c === null || (u = Ga(e, l), u != null && i.unshift(
        _o(e, u, c)
      ), u = Ga(e, t), u != null && i.push(
        _o(e, u, c)
      )), e.tag === 3) return i;
      e = e.return;
    }
    return [];
  }
  function v1(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function av(e, t, l, i, u) {
    for (var c = t._reactName, g = []; l !== null && l !== i; ) {
      var S = l, T = S.alternate, H = S.stateNode;
      if (S = S.tag, T !== null && T === i) break;
      S !== 5 && S !== 26 && S !== 27 || H === null || (T = H, u ? (H = Ga(l, c), H != null && g.unshift(
        _o(l, H, T)
      )) : u || (H = Ga(l, c), H != null && g.push(
        _o(l, H, T)
      ))), l = l.return;
    }
    g.length !== 0 && e.push({ event: t, listeners: g });
  }
  var y1 = /\r\n?/g, S1 = /\u0000|\uFFFD/g;
  function ov(e) {
    return (typeof e == "string" ? e : "" + e).replace(y1, `
`).replace(S1, "");
  }
  function rv(e, t) {
    return t = ov(t), ov(e) === t;
  }
  function Be(e, t, l, i, u, c) {
    switch (l) {
      case "children":
        if (typeof i == "string")
          t === "body" || t === "textarea" && i === "" || Bi(e, i);
        else if (typeof i == "number" || typeof i == "bigint")
          t !== "body" && Bi(e, "" + i);
        else return;
        break;
      case "className":
        ir(e, "class", i);
        break;
      case "tabIndex":
        ir(e, "tabindex", i);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        ir(e, l, i);
        break;
      case "style":
        np(e, i, c);
        return;
      case "data":
        if (t !== "object") {
          ir(e, "data", i);
          break;
        }
      case "src":
      case "href":
        if (i === "" && (t !== "a" || l !== "href")) {
          e.removeAttribute(l);
          break;
        }
        if (i == null || typeof i == "function" || typeof i == "symbol" || typeof i == "boolean") {
          e.removeAttribute(l);
          break;
        }
        i = ar(i), e.setAttribute(l, i);
        break;
      case "action":
      case "formAction":
        if (typeof i == "function") {
          e.setAttribute(
            l,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof c == "function" && (l === "formAction" ? (t !== "input" && Be(e, t, "name", u.name, u, null), Be(
            e,
            t,
            "formEncType",
            u.formEncType,
            u,
            null
          ), Be(
            e,
            t,
            "formMethod",
            u.formMethod,
            u,
            null
          ), Be(
            e,
            t,
            "formTarget",
            u.formTarget,
            u,
            null
          )) : (Be(e, t, "encType", u.encType, u, null), Be(e, t, "method", u.method, u, null), Be(e, t, "target", u.target, u, null)));
        if (i == null || typeof i == "symbol" || typeof i == "boolean") {
          e.removeAttribute(l);
          break;
        }
        i = ar(i), e.setAttribute(l, i);
        break;
      case "onClick":
        i != null && (e.onclick = wn);
        return;
      case "onScroll":
        i != null && Te("scroll", e);
        return;
      case "onScrollEnd":
        i != null && Te("scrollend", e);
        return;
      case "dangerouslySetInnerHTML":
        if (i != null) {
          if (typeof i != "object" || !("__html" in i))
            throw Error(r(61));
          if (l = i.__html, l != null) {
            if (u.children != null) throw Error(r(60));
            (c != null ? c.__html : void 0) !== l && (e.innerHTML = l);
          }
        }
        break;
      case "multiple":
        e.multiple = i && typeof i != "function" && typeof i != "symbol";
        break;
      case "muted":
        e.muted = i && typeof i != "function" && typeof i != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (i == null || typeof i == "function" || typeof i == "boolean" || typeof i == "symbol") {
          e.removeAttribute("xlink:href");
          break;
        }
        l = ar(i), e.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          l
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        i != null && typeof i != "function" && typeof i != "symbol" ? e.setAttribute(l, i) : e.removeAttribute(l);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "credentialless":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        i && typeof i != "function" && typeof i != "symbol" ? e.setAttribute(l, "") : e.removeAttribute(l);
        break;
      case "capture":
      case "download":
        i === !0 ? e.setAttribute(l, "") : i !== !1 && i != null && typeof i != "function" && typeof i != "symbol" ? e.setAttribute(l, i) : e.removeAttribute(l);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        i != null && typeof i != "function" && typeof i != "symbol" && !isNaN(i) && 1 <= i ? e.setAttribute(l, i) : e.removeAttribute(l);
        break;
      case "rowSpan":
      case "start":
        i == null || typeof i == "function" || typeof i == "symbol" || isNaN(i) ? e.removeAttribute(l) : e.setAttribute(l, i);
        break;
      case "popover":
        Te("beforetoggle", e), Te("toggle", e), lr(e, "popover", i);
        break;
      case "xlinkActuate":
        kn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          i
        );
        break;
      case "xlinkArcrole":
        kn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          i
        );
        break;
      case "xlinkRole":
        kn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          i
        );
        break;
      case "xlinkShow":
        kn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          i
        );
        break;
      case "xlinkTitle":
        kn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          i
        );
        break;
      case "xlinkType":
        kn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          i
        );
        break;
      case "xmlBase":
        kn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          i
        );
        break;
      case "xmlLang":
        kn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          i
        );
        break;
      case "xmlSpace":
        kn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          i
        );
        break;
      case "is":
        lr(e, "is", i);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N")
          l = Vx.get(l) || l, lr(e, l, i);
        else return;
    }
    ze = !0;
  }
  function bf(e, t, l, i, u, c) {
    switch (l) {
      case "style":
        np(e, i, c);
        return;
      case "dangerouslySetInnerHTML":
        if (i != null) {
          if (typeof i != "object" || !("__html" in i))
            throw Error(r(61));
          if (l = i.__html, l != null) {
            if (u.children != null) throw Error(r(60));
            (c != null ? c.__html : void 0) !== l && (e.innerHTML = l);
          }
        }
        break;
      case "children":
        if (typeof i == "string") Bi(e, i);
        else if (typeof i == "number" || typeof i == "bigint")
          Bi(e, "" + i);
        else return;
        break;
      case "onScroll":
        i != null && Te("scroll", e);
        return;
      case "onScrollEnd":
        i != null && Te("scrollend", e);
        return;
      case "onClick":
        i != null && (e.onclick = wn);
        return;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        return;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!Xg.hasOwnProperty(l))
          e: {
            if (l[0] === "o" && l[1] === "n" && (u = l.endsWith("Capture"), c = l.slice(2, u ? l.length - 7 : void 0), t = e[Mt] || null, t = t != null ? t[l] : null, typeof t == "function" && e.removeEventListener(c, t, u), typeof i == "function")) {
              typeof t != "function" && t !== null && (l in e ? e[l] = null : e.hasAttribute(l) && e.removeAttribute(l)), e.addEventListener(c, i, u);
              break e;
            }
            ze = !0, l in e ? e[l] = i : i === !0 ? e.setAttribute(l, "") : lr(e, l, i);
          }
        return;
    }
    ze = !0;
  }
  function Ct(e, t, l) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        Te("error", e), Te("load", e);
        var i = !1, u = !1, c;
        for (c in l)
          if (l.hasOwnProperty(c)) {
            var g = l[c];
            if (g != null)
              switch (c) {
                case "src":
                  i = !0;
                  break;
                case "srcSet":
                  u = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(r(137, t));
                default:
                  Be(e, t, c, g, l, null);
              }
          }
        u && Be(e, t, "srcSet", l.srcSet, l, null), i && Be(e, t, "src", l.src, l, null);
        return;
      case "input":
        Te("invalid", e);
        var S = c = g = u = null, T = null, H = null;
        for (i in l)
          if (l.hasOwnProperty(i)) {
            var q = l[i];
            if (q != null)
              switch (i) {
                case "name":
                  u = q;
                  break;
                case "type":
                  g = q;
                  break;
                case "checked":
                  T = q;
                  break;
                case "defaultChecked":
                  H = q;
                  break;
                case "value":
                  c = q;
                  break;
                case "defaultValue":
                  S = q;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (q != null)
                    throw Error(r(137, t));
                  break;
                default:
                  Be(e, t, i, q, l, null);
              }
          }
        Jg(
          e,
          c,
          S,
          T,
          H,
          g,
          u,
          !1
        );
        return;
      case "select":
        Te("invalid", e), i = g = c = null;
        for (u in l)
          if (l.hasOwnProperty(u) && (S = l[u], S != null))
            switch (u) {
              case "value":
                c = S;
                break;
              case "defaultValue":
                g = S;
                break;
              case "multiple":
                i = S;
              default:
                Be(e, t, u, S, l, null);
            }
        t = c, l = g, e.multiple = !!i, t != null ? Vi(e, !!i, t, !1) : l != null && Vi(e, !!i, l, !0);
        return;
      case "textarea":
        Te("invalid", e), c = u = i = null;
        for (g in l)
          if (l.hasOwnProperty(g) && (S = l[g], S != null))
            switch (g) {
              case "value":
                i = S;
                break;
              case "defaultValue":
                u = S;
                break;
              case "children":
                c = S;
                break;
              case "dangerouslySetInnerHTML":
                if (S != null) throw Error(r(91));
                break;
              default:
                Be(e, t, g, S, l, null);
            }
        ep(e, i, u, c);
        return;
      case "option":
        for (T in l)
          if (l.hasOwnProperty(T) && (i = l[T], i != null))
            switch (T) {
              case "selected":
                e.selected = i && typeof i != "function" && typeof i != "symbol";
                break;
              default:
                Be(e, t, T, i, l, null);
            }
        return;
      case "dialog":
        Te("beforetoggle", e), Te("toggle", e), Te("cancel", e), Te("close", e);
        break;
      case "iframe":
      case "object":
        Te("load", e);
        break;
      case "video":
      case "audio":
        for (i = 0; i < Co.length; i++)
          Te(Co[i], e);
        break;
      case "image":
        Te("error", e), Te("load", e);
        break;
      case "details":
        Te("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        Te("error", e), Te("load", e);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (H in l)
          if (l.hasOwnProperty(H) && (i = l[H], i != null))
            switch (H) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(r(137, t));
              default:
                Be(e, t, H, i, l, null);
            }
        return;
      default:
        if (Cc(t)) {
          for (q in l)
            l.hasOwnProperty(q) && (i = l[q], i !== void 0 && bf(
              e,
              t,
              q,
              i,
              l,
              void 0
            ));
          return;
        }
    }
    for (S in l)
      l.hasOwnProperty(S) && (i = l[S], i != null && Be(e, t, S, i, l, null));
  }
  var x1 = {};
  function b1(e, t, l, i) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var u = null, c = null, g = null, S = null, T = null, H = null, q = null;
        for (P in l) {
          var $ = l[P];
          if (l.hasOwnProperty(P) && $ != null)
            switch (P) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                T = $;
              default:
                i.hasOwnProperty(P) || Be(e, t, P, null, i, $);
            }
        }
        for (var z in i) {
          var P = i[z];
          if ($ = l[z], i.hasOwnProperty(z) && (P != null || $ != null))
            switch (z) {
              case "type":
                P !== $ && (ze = !0), c = P;
                break;
              case "name":
                P !== $ && (ze = !0), u = P;
                break;
              case "checked":
                P !== $ && (ze = !0), H = P;
                break;
              case "defaultChecked":
                P !== $ && (ze = !0), q = P;
                break;
              case "value":
                P !== $ && (ze = !0), g = P;
                break;
              case "defaultValue":
                P !== $ && (ze = !0), S = P;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (P != null)
                  throw Error(r(137, t));
                break;
              default:
                P !== $ && Be(
                  e,
                  t,
                  z,
                  P,
                  i,
                  $
                );
            }
        }
        xc(
          e,
          g,
          S,
          T,
          H,
          q,
          c,
          u
        );
        return;
      case "select":
        P = g = S = z = null;
        for (c in l)
          if (T = l[c], l.hasOwnProperty(c) && T != null)
            switch (c) {
              case "value":
                break;
              case "multiple":
                P = T;
              default:
                i.hasOwnProperty(c) || Be(
                  e,
                  t,
                  c,
                  null,
                  i,
                  T
                );
            }
        for (u in i)
          if (c = i[u], T = l[u], i.hasOwnProperty(u) && (c != null || T != null))
            switch (u) {
              case "value":
                c !== T && (ze = !0), z = c;
                break;
              case "defaultValue":
                c !== T && (ze = !0), S = c;
                break;
              case "multiple":
                c !== T && (ze = !0), g = c;
              default:
                c !== T && Be(
                  e,
                  t,
                  u,
                  c,
                  i,
                  T
                );
            }
        t = S, l = g, i = P, z != null ? Vi(e, !!l, z, !1) : !!i != !!l && (t != null ? Vi(e, !!l, t, !0) : Vi(e, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        P = z = null;
        for (S in l)
          if (u = l[S], l.hasOwnProperty(S) && u != null && !i.hasOwnProperty(S))
            switch (S) {
              case "value":
                break;
              case "children":
                break;
              default:
                Be(e, t, S, null, i, u);
            }
        for (g in i)
          if (u = i[g], c = l[g], i.hasOwnProperty(g) && (u != null || c != null))
            switch (g) {
              case "value":
                u !== c && (ze = !0), z = u;
                break;
              case "defaultValue":
                u !== c && (ze = !0), P = u;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (u != null) throw Error(r(91));
                break;
              default:
                u !== c && Be(e, t, g, u, i, c);
            }
        Wg(e, z, P);
        return;
      case "option":
        for (var W in l)
          if (z = l[W], l.hasOwnProperty(W) && z != null && !i.hasOwnProperty(W))
            switch (W) {
              case "selected":
                e.selected = !1;
                break;
              default:
                Be(
                  e,
                  t,
                  W,
                  null,
                  i,
                  z
                );
            }
        for (T in i)
          if (z = i[T], P = l[T], i.hasOwnProperty(T) && z !== P && (z != null || P != null))
            switch (T) {
              case "selected":
                z !== P && (ze = !0), e.selected = z && typeof z != "function" && typeof z != "symbol";
                break;
              default:
                Be(
                  e,
                  t,
                  T,
                  z,
                  i,
                  P
                );
            }
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var se in l)
          z = l[se], l.hasOwnProperty(se) && z != null && !i.hasOwnProperty(se) && Be(e, t, se, null, i, z);
        for (H in i)
          if (z = i[H], P = l[H], i.hasOwnProperty(H) && z !== P && (z != null || P != null))
            switch (H) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (z != null)
                  throw Error(r(137, t));
                break;
              default:
                Be(
                  e,
                  t,
                  H,
                  z,
                  i,
                  P
                );
            }
        return;
      default:
        if (Cc(t)) {
          for (var _e in l)
            z = l[_e], l.hasOwnProperty(_e) && z !== void 0 && !i.hasOwnProperty(_e) && bf(
              e,
              t,
              _e,
              void 0,
              i,
              z
            );
          for (q in i)
            z = i[q], P = l[q], !i.hasOwnProperty(q) || z === P || z === void 0 && P === void 0 || bf(
              e,
              t,
              q,
              z,
              i,
              P
            );
          return;
        }
    }
    for (var U in l)
      z = l[U], l.hasOwnProperty(U) && z != null && !i.hasOwnProperty(U) && Be(e, t, U, null, i, z);
    for ($ in i)
      z = i[$], P = l[$], !i.hasOwnProperty($) || z === P || z == null && P == null || Be(e, t, $, z, i, P);
  }
  function uv(e) {
    switch (e) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function C1() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, l = performance.getEntriesByType("resource"), i = 0; i < l.length; i++) {
        var u = l[i], c = u.transferSize, g = u.initiatorType, S = u.duration;
        if (c && S && uv(g)) {
          for (g = 0, S = u.responseEnd, i += 1; i < l.length; i++) {
            var T = l[i], H = T.startTime;
            if (H > S) break;
            var q = T.transferSize, $ = T.initiatorType;
            q && uv($) && (T = T.responseEnd, g += q * (T < S ? 1 : (S - H) / (T - H)));
          }
          if (--i, t += 8 * (c + g) / (u.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var Cf = null, _f = null;
  function wo(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function cv(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function sv(e, t) {
    if (e === 0)
      switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return e === 1 && t === "foreignObject" ? 0 : e;
  }
  function fv(e, t, l, i) {
    return l = wo(
      l
    ).createElement(e), l[vt] = i, l[Mt] = t, Ct(l, e, t), gt(l), l;
  }
  function wf(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Ef = null;
  function _1() {
    var e = window.event;
    return e && e.type === "popstate" ? e === Ef ? !1 : (Ef = e, !0) : (Ef = null, !1);
  }
  var Rf = typeof setTimeout == "function" ? setTimeout : void 0, w1 = typeof clearTimeout == "function" ? clearTimeout : void 0, dv = typeof Promise == "function" ? Promise : void 0, gv = typeof requestAnimationFrame == "function" ? requestAnimationFrame : Rf, E1 = typeof queueMicrotask == "function" ? queueMicrotask : typeof dv < "u" ? function(e) {
    return dv.resolve(null).then(e).catch(R1);
  } : Rf;
  function R1(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Pl(e) {
    return e === "head";
  }
  function pv(e, t) {
    var l = t, i = 0;
    do {
      var u = l.nextSibling;
      if (e.removeChild(l), u && u.nodeType === 8)
        if (l = u.data, l === "/$" || l === "/&") {
          if (i === 0) {
            e.removeChild(u), Ca(t);
            return;
          }
          i--;
        } else if (l === "$" || l === "$?" || l === "$~" || l === "$!" || l === "&")
          i++;
        else if (l === "html")
          jf(
            e.ownerDocument.documentElement
          );
        else if (l === "head") {
          l = e.ownerDocument.head, jf(l);
          for (var c = l.firstChild; c; ) {
            var g = c.nextSibling, S = c.nodeName;
            c[Pa] || S === "SCRIPT" || S === "STYLE" || S === "LINK" && c.rel.toLowerCase() === "stylesheet" || l.removeChild(c), c = g;
          }
        } else
          l === "body" && jf(e.ownerDocument.body);
      l = u;
    } while (l);
    Ca(t);
  }
  function mv(e, t) {
    var l = e;
    e = 0;
    do {
      var i = l.nextSibling;
      if (l.nodeType === 1 ? t ? (l._stashedDisplay = l.style.display, l.style.display = "none") : (l.style.display = l._stashedDisplay || "", l.getAttribute("style") === "" && l.removeAttribute("style")) : l.nodeType === 3 && (t ? (l._stashedText = l.nodeValue, l.nodeValue = "") : l.nodeValue = l._stashedText || ""), i && i.nodeType === 8)
        if (l = i.data, l === "/$") {
          if (e === 0) break;
          e--;
        } else
          l !== "$" && l !== "$?" && l !== "$~" && l !== "$!" || e++;
      l = i;
    } while (l);
  }
  function hv(e, t, l) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, e.style.viewTransitionName = t, l != null && (e.style.viewTransitionClass = l), l = getComputedStyle(e), l.display === "inline") {
      if (t = e.getClientRects(), t.length === 1) var i = 1;
      else
        for (var u = i = 0; u < t.length; u++) {
          var c = t[u];
          0 < c.width && 0 < c.height && i++;
        }
      i === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + l.paddingTop, e.marginBottom = "-" + l.paddingBottom);
    }
  }
  function vv(e, t) {
    e = e.style, t = t.style;
    var l = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    e.viewTransitionName = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), l = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, e.viewTransitionClass = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (l = t.display, e.display = l == null || typeof l == "boolean" ? "" : l, l = t.margin, l != null ? e.margin = l : (l = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = l == null || typeof l == "boolean" ? "" : l, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function T1(e, t, l) {
    return l = l.ownerDocument.defaultView, {
      rect: e,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= l.innerHeight && e.left <= l.innerWidth
    };
  }
  function Tf(e) {
    var t = e.getBoundingClientRect(), l = getComputedStyle(e);
    return T1(t, l, e);
  }
  function O1(e) {
    return e.documentElement.clientHeight;
  }
  function A1(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function D1(e, t, l, i, u, c, g, S, T) {
    var H = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var q = H.startViewTransition({
        update: function() {
          var z = H.defaultView, P = z.navigation && z.navigation.transition, W = H.fonts.status;
          i();
          var se = [];
          if (W === "loaded" && (O1(H), H.fonts.status === "loading" && se.push(H.fonts.ready)), W = se.length, e !== null)
            for (var _e = e.suspenseyImages, U = 0, A = 0; A < _e.length; A++) {
              var I = _e[A];
              if (!I.complete) {
                var k = I.getBoundingClientRect();
                if (0 < k.bottom && 0 < k.right && k.top < z.innerHeight && k.left < z.innerWidth) {
                  if (U += Vv(I), U > pu) {
                    se.length = W;
                    break;
                  }
                  I = new Promise(
                    A1.bind(I)
                  ), se.push(I);
                }
              }
            }
          if (0 < se.length)
            return z = Promise.race([
              Promise.all(se),
              new Promise(function(ue) {
                return setTimeout(ue, 500);
              })
            ]).then(u, u), (P ? Promise.allSettled([P.finished, z]) : z).then(c, c);
          if (u(), P)
            return P.finished.then(
              c,
              c
            );
          c();
        },
        types: l
      });
      H.__reactViewTransition = q;
      var $ = [];
      return q.ready.then(
        function() {
          for (var z = H.documentElement.getAnimations({
            subtree: !0
          }), P = 0; P < z.length; P++) {
            var W = z[P], se = W.effect, _e = se.pseudoElement;
            if (_e != null && _e.startsWith("::view-transition")) {
              $.push(W), W = se.getKeyframes();
              for (var U = _e = void 0, A = !0, I = 0; I < W.length; I++) {
                var k = W[I], ue = k.width;
                if (_e === void 0) _e = ue;
                else if (_e !== ue) {
                  A = !1;
                  break;
                }
                if (ue = k.height, U === void 0) U = ue;
                else if (U !== ue) {
                  A = !1;
                  break;
                }
                delete k.width, delete k.height, k.transform === "none" && delete k.transform;
              }
              A && _e !== void 0 && U !== void 0 && (se.setKeyframes(W), A = getComputedStyle(
                se.target,
                se.pseudoElement
              ), A.width !== _e || A.height !== U) && (A = W[0], A.width = _e, A.height = U, A = W[W.length - 1], A.width = _e, A.height = U, se.setKeyframes(W));
            }
          }
          g();
        },
        function(z) {
          H.__reactViewTransition === q && (H.__reactViewTransition = null);
          try {
            if (typeof z == "object" && z !== null)
              switch (z.name) {
                case "InvalidStateError":
                  (z.message === "View transition was skipped because document visibility state is hidden." || z.message === "Skipping view transition because document visibility state has become hidden." || z.message === "Skipping view transition because viewport size changed." || z.message === "Transition was aborted because of invalid state") && (z = null);
              }
            z !== null && T(z);
          } finally {
            i(), u(), g();
          }
        }
      ), q.finished.finally(function() {
        for (var z = 0; z < $.length; z++)
          $[z].cancel();
        H.__reactViewTransition === q && (H.__reactViewTransition = null), S();
      }), q;
    } catch {
      return i(), u(), g(), null;
    }
  }
  function Ei(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  Ei.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : B({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
  }, Ei.prototype.getAnimations = function() {
    for (var e = this._scope, t = this._selector, l = e.getAnimations({ subtree: !0 }), i = [], u = 0; u < l.length; u++) {
      var c = l[u].effect;
      c !== null && c.target === e && c.pseudoElement === t && i.push(l[u]);
    }
    return i;
  }, Ei.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function yv(e) {
    return {
      name: e,
      group: new Ei("group", e),
      imagePair: new Ei("image-pair", e),
      old: new Ei("old", e),
      new: new Ei("new", e)
    };
  }
  function Zt(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  Zt.prototype.addEventListener = function(e, t, l) {
    var i = null, u = null;
    if (!(l != null && typeof l != "boolean" && (i = l.signal || null, i !== null && i.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var c = this._eventListeners;
      if (xv(c, e, t, l) === -1) {
        var g = this, S = t;
        l != null && typeof l != "boolean" && l.once === !0 && (S = function(T) {
          g.removeEventListener(
            e,
            t,
            l
          ), typeof t == "function" ? t.call(this, T) : t.handleEvent(T);
        }), i !== null && (u = g.removeEventListener.bind(
          g,
          e,
          t,
          l
        ), i.addEventListener("abort", u, { once: !0 }), u = i.removeEventListener.bind(i, "abort", u)), i = ha(l), c.push({
          type: e,
          listener: t,
          optionsOrUseCapture: l,
          attachedListener: S,
          cleanup: u
        }), h(
          this._fragmentFiber.child,
          !1,
          M1,
          e,
          S,
          i
        );
      }
      this._eventListeners = c;
    }
  };
  function M1(e, t, l, i) {
    return R(e).addEventListener(
      t,
      l,
      i
    ), !1;
  }
  Zt.prototype.removeEventListener = function(e, t, l) {
    var i = this._eventListeners;
    if (i !== null && (t = xv(
      i,
      e,
      t,
      l
    ), t !== -1)) {
      var u = i[t];
      l = u.attachedListener;
      var c = u.cleanup;
      u = ha(u.optionsOrUseCapture), h(
        this._fragmentFiber.child,
        !1,
        N1,
        e,
        l,
        u
      ), i.splice(t, 1), c !== null && c();
    }
  };
  function N1(e, t, l, i) {
    return R(e).removeEventListener(
      t,
      l,
      i
    ), !1;
  }
  function ha(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function Sv(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function xv(e, t, l, i) {
    if (e.length === 0) return -1;
    i = Sv(i);
    for (var u = 0; u < e.length; u++) {
      var c = e[u];
      if (c.type === t && c.listener === l && Sv(c.optionsOrUseCapture) === i)
        return u;
    }
    return -1;
  }
  Zt.prototype.dispatchEvent = function(e) {
    var t = y(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = R(t);
    var l = this._eventListeners;
    if (l !== null && 0 < l.length || !e.bubbles) {
      var i = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (l)
        for (var u = 0; u < l.length; u++) {
          var c = l[u];
          i.addEventListener(
            c.type,
            c.attachedListener,
            ha(c.optionsOrUseCapture)
          );
        }
      if (t.appendChild(i), e = i.dispatchEvent(e), l)
        for (u = 0; u < l.length; u++)
          c = l[u], i.removeEventListener(
            c.type,
            c.attachedListener,
            ha(c.optionsOrUseCapture)
          );
      return t.removeChild(i), e;
    }
    return t.dispatchEvent(e);
  }, Zt.prototype.focus = function(e) {
    h(
      this._fragmentFiber.child,
      !0,
      bv,
      e,
      void 0,
      void 0
    );
  };
  function bv(e, t) {
    return e.tag === 6 ? !1 : (e = R(e), Y1(e, t));
  }
  Zt.prototype.focusLast = function(e) {
    var t = [];
    h(
      this._fragmentFiber.child,
      !0,
      Of,
      t,
      void 0,
      void 0
    );
    for (var l = t.length - 1; 0 <= l && !bv(t[l], e); l--) ;
  };
  function Of(e, t) {
    return t.push(e), !1;
  }
  Zt.prototype.blur = function() {
    var e = y(
      this._fragmentFiber
    );
    e !== null && (e = R(e), e = wo(e).activeElement, e !== null && h(
      this._fragmentFiber.child,
      !1,
      z1,
      e,
      void 0,
      void 0
    ));
  };
  function z1(e, t) {
    return e.tag === 6 ? !1 : (e = R(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  Zt.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), h(
      this._fragmentFiber.child,
      !1,
      j1,
      e,
      void 0,
      void 0
    );
  };
  function j1(e, t) {
    return e.tag === 6 || (e = R(e), t.observe(e)), !1;
  }
  Zt.prototype.unobserveUsing = function(e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      t.delete(e), h(
        this._fragmentFiber.child,
        !1,
        U1,
        e,
        void 0,
        void 0
      );
      for (var l = t = 0; l < Sn.length; l++) {
        var i = Sn[l];
        i.fragmentInstance === this && i.observer === e ? e.unobserve(i.instance) : Sn[t++] = i;
      }
      Sn.length = t;
    }
  };
  function U1(e, t) {
    return e.tag === 6 || (e = R(e), t.unobserve(e)), !1;
  }
  var Sn = [], Af = !1;
  function H1(e, t, l) {
    Sn.push({
      fragmentInstance: e,
      observer: t,
      instance: l
    }), Af || (Af = !0, F1(function() {
      Af = !1;
      var i = Sn;
      Sn = [];
      for (var u = 0; u < i.length; u++) {
        var c = i[u];
        c.observer.unobserve(c.instance);
      }
    }));
  }
  Zt.prototype.getClientRects = function() {
    var e = [];
    return h(
      this._fragmentFiber.child,
      !1,
      L1,
      e,
      void 0,
      void 0
    ), e;
  };
  function L1(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var l = e.ownerDocument.createRange();
      l.selectNodeContents(e), t.push.apply(t, l.getClientRects());
    } else
      e = R(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  Zt.prototype.getRootNode = function(e) {
    var t = y(
      this._fragmentFiber
    );
    return t === null ? this : R(t).getRootNode(e);
  }, Zt.prototype.compareDocumentPosition = function(e) {
    var t = y(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var l = [];
    h(
      this._fragmentFiber.child,
      !1,
      Of,
      l,
      void 0,
      void 0
    );
    var i = R(t);
    if (l.length === 0) {
      if (l = i, _(this._fragmentFiber)) {
        e: {
          for (t = this._fragmentFiber.return; t !== null; ) {
            if (t.tag === 4) {
              t = t.stateNode.containerInfo;
              break e;
            }
            if (t.tag === 3 || t.tag === 5 || t.tag === 27)
              break;
            t = t.return;
          }
          t = null;
        }
        t != null && (l = t);
      }
      t = this._fragmentFiber;
      var u = i = l.compareDocumentPosition(e);
      return l === e ? u = Node.DOCUMENT_POSITION_CONTAINS : i & Node.DOCUMENT_POSITION_CONTAINED_BY && (l = w(t)[1], l === null ? u = Node.DOCUMENT_POSITION_PRECEDING : (e = R(l).compareDocumentPosition(
        e
      ), u = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), u |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = R(l[0]), u = R(l[l.length - 1]);
    var c = _(this._fragmentFiber) ? t.parentElement : i;
    if (c == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    i = c.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, c = c.compareDocumentPosition(u) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var g = t.compareDocumentPosition(e), S = u.compareDocumentPosition(e), T = g & Node.DOCUMENT_POSITION_CONTAINED_BY || S & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return S = i && c && g & Node.DOCUMENT_POSITION_FOLLOWING && S & Node.DOCUMENT_POSITION_PRECEDING, t = i && t === e || c && u === e || T || S ? Node.DOCUMENT_POSITION_CONTAINED_BY : !i && t === e || !c && u === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : g, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || V1(
      t,
      this._fragmentFiber,
      l[0],
      l[l.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function V1(e, t, l, i, u) {
    var c = ii(u);
    if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (l = !!c)
        e: {
          for (; c !== null; ) {
            if (c.tag === 7 && (c === t || c.alternate === t)) {
              l = !0;
              break e;
            }
            c = c.return;
          }
          l = !1;
        }
      return l;
    }
    if (e & Node.DOCUMENT_POSITION_CONTAINS) {
      if (c === null)
        return c = u.ownerDocument, u === c || u === c.documentElement || u === c.body;
      e: {
        for (c = t, t = y(t); c !== null; ) {
          if (!(c.tag !== 5 && c.tag !== 3 && c.tag !== 27 || c !== t && c.alternate !== t)) {
            c = !0;
            break e;
          }
          c = c.return;
        }
        c = !1;
      }
      return c;
    }
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!c) && !(t = c === l) && (t = V(
      l,
      c,
      D
    ), t === null ? t = !1 : (h(
      t,
      !0,
      N,
      c,
      l
    ), c = O, O = null, t = c !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!c) && !(t = c === i) && (t = V(
      i,
      c,
      D
    ), t === null ? t = !1 : (h(
      t,
      !0,
      j,
      c,
      i
    ), c = O, L = O = null, t = c !== null)), t) : !1;
  }
  function Cv(e, t) {
    var l = e.ownerDocument.createRange();
    l.selectNodeContents(e), e = l.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  Zt.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(r(566));
    var t = [];
    h(
      this._fragmentFiber.child,
      !1,
      Of,
      t,
      void 0,
      void 0
    );
    var l = e !== !1;
    if (t.length === 0) {
      var i = w(
        this._fragmentFiber
      );
      if (i = l ? i[1] || i[0] || y(this._fragmentFiber) : i[0] || i[1], i === null) return;
      if (i.tag === 6) {
        e = R(i), Cv(e, l);
        return;
      }
      if (i = R(i), i.nodeType !== 9) {
        if (i.nodeType === 11) {
          l = "host" in i ? i.host : null, l !== null && l.scrollIntoView(e);
          return;
        }
        i.scrollIntoView(e);
      }
    }
    for (i = l ? t.length - 1 : 0; i !== (l ? -1 : t.length); ) {
      var u = t[i];
      u.tag === 6 ? (u = R(u), Cv(u, l)) : R(u).scrollIntoView(e), i += l ? -1 : 1;
    }
  };
  function B1(e, t) {
    return e = R(e), _v(e, t), !1;
  }
  function _v(e, t) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(t);
  }
  function wv(e, t) {
    var l = t._eventListeners;
    if (l !== null)
      for (var i = 0; i < l.length; i++) {
        var u = l[i];
        e.addEventListener(
          u.type,
          u.attachedListener,
          ha(u.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (l = t._observers, l !== null && l.forEach(function(c) {
      for (var g = 0, S = 0; S < Sn.length; S++) {
        var T = Sn[S];
        (T.fragmentInstance !== t || T.observer !== c || T.instance !== e) && (Sn[g++] = T);
      }
      Sn.length = g, c.observe(e);
    }), _v(e, t));
  }
  function I1(e, t) {
    var l = t._eventListeners;
    if (l !== null)
      for (var i = 0; i < l.length; i++) {
        var u = l[i];
        e.removeEventListener(
          u.type,
          u.attachedListener,
          ha(u.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (l = t._observers, l !== null && l.forEach(function(c) {
      typeof c.rootMargin == "string" ? H1(
        t,
        c,
        e
      ) : c.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(t));
  }
  function Df(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var l = t;
      switch (t = t.nextSibling, l.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Df(l), nr(l);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (l.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(l);
    }
  }
  function P1(e, t, l, i) {
    for (; e.nodeType === 1; ) {
      var u = l;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!i && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (i) {
        if (!e[Pa])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (c = e.getAttribute("rel"), c === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (c !== u.rel || e.getAttribute("href") !== (u.href == null || u.href === "" ? null : u.href) || e.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin) || e.getAttribute("title") !== (u.title == null ? null : u.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (c = e.getAttribute("src"), (c !== (u.src == null ? null : u.src) || e.getAttribute("type") !== (u.type == null ? null : u.type) || e.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin)) && c && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var c = u.name == null ? null : "" + u.name;
        if (u.type === "hidden" && e.getAttribute("name") === c)
          return e;
      } else return e;
      if (e = cn(e.nextSibling), e === null) break;
    }
    return null;
  }
  function q1(e, t, l) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !l || (e = cn(e.nextSibling), e === null)) return null;
    return e;
  }
  function Ev(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = cn(e.nextSibling), e === null)) return null;
    return e;
  }
  function Mf(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function Nf(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function G1(e, t) {
    var l = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || l.readyState !== "loading")
      t();
    else {
      var i = function() {
        t(), l.removeEventListener("DOMContentLoaded", i);
      };
      l.addEventListener("DOMContentLoaded", i), e._reactRetry = i;
    }
  }
  function cn(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = e.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F")
          break;
        if (t === "/$" || t === "/&") return null;
      }
    }
    return e;
  }
  var zf = null;
  function Rv(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var l = e.data;
        if (l === "/$" || l === "/&") {
          if (t === 0)
            return cn(e.nextSibling);
          t--;
        } else
          l !== "$" && l !== "$!" && l !== "$?" && l !== "$~" && l !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function Tv(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var l = e.data;
        if (l === "$" || l === "$!" || l === "$?" || l === "$~" || l === "&") {
          if (t === 0) return e;
          t--;
        } else l !== "/$" && l !== "/&" || t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function Y1(e, t) {
    function l() {
      i = !0;
    }
    if (e.ownerDocument.activeElement === e) return !0;
    var i = !1;
    try {
      e.ownerDocument.addEventListener("focus", l, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
    } finally {
      e.ownerDocument.removeEventListener("focus", l, !0);
    }
    return i;
  }
  function F1(e) {
    gv(function() {
      gv(function(t) {
        return e(t);
      });
    });
  }
  function Ov(e, t, l) {
    switch (t = wo(l), e) {
      case "html":
        if (e = t.documentElement, !e) throw Error(r(452));
        return e;
      case "head":
        if (e = t.head, !e) throw Error(r(453));
        return e;
      case "body":
        if (e = t.body, !e) throw Error(r(454));
        return e;
      default:
        throw Error(r(451));
    }
  }
  function Av(e, t, l) {
    for (var i in l) {
      var u = l[i];
      l.hasOwnProperty(i) && u != null && Be(e, t, i, null, x1, u);
    }
    l.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === wn && (e.onclick = null), nr(e);
  }
  function jf(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    nr(e);
  }
  var sn = /* @__PURE__ */ new Map(), Dv = /* @__PURE__ */ new Set();
  function Eo(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var ol = re.d;
  re.d = {
    f: X1,
    r: k1,
    D: $1,
    C: Q1,
    L: Z1,
    m: K1,
    X: W1,
    S: J1,
    M: eC
  };
  function X1() {
    var e = ol.f(), t = au();
    return e || t;
  }
  function k1(e) {
    var t = Ui(e);
    t !== null && t.tag === 5 && t.type === "form" ? Nm(t) : ol.r(e);
  }
  var va = typeof document > "u" ? null : document;
  function Mv(e, t, l) {
    var i = va;
    if (i && typeof t == "string" && t) {
      var u = tn(t);
      u = 'link[rel="' + e + '"][href="' + u + '"]', typeof l == "string" && (u += '[crossorigin="' + l + '"]'), Dv.has(u) || (Dv.add(u), e = { rel: e, crossOrigin: l, href: t }, i.querySelector(u) === null && (t = i.createElement("link"), Ct(t, "link", e), gt(t), i.head.appendChild(t)));
    }
  }
  function $1(e) {
    ol.D(e), Mv("dns-prefetch", e, null);
  }
  function Q1(e, t) {
    ol.C(e, t), Mv("preconnect", e, t);
  }
  function Z1(e, t, l) {
    ol.L(e, t, l);
    var i = va;
    if (i && e && t) {
      var u = 'link[rel="preload"][as="' + tn(t) + '"]';
      t === "image" && l && l.imageSrcSet ? (u += '[imagesrcset="' + tn(
        l.imageSrcSet
      ) + '"]', typeof l.imageSizes == "string" && (u += '[imagesizes="' + tn(
        l.imageSizes
      ) + '"]')) : u += '[href="' + tn(e) + '"]';
      var c = u;
      switch (t) {
        case "style":
          c = ya(e);
          break;
        case "script":
          c = Sa(e);
      }
      if (!(sn.has(c) || (e = B(
        {
          rel: "preload",
          href: t === "image" && l && l.imageSrcSet ? void 0 : e,
          as: t
        },
        l
      ), sn.set(c, e), i.querySelector(u) !== null || t === "style" && i.querySelector(Ro(c)) || t === "script" && i.querySelector(To(c))))) {
        var g = i.createElement("link");
        Ct(g, "link", e), t === "style" && (g[tr] = !0, g.onload = g.onerror = function() {
          Yg(g);
        }), gt(g), i.head.appendChild(g);
      }
    }
  }
  function K1(e, t) {
    ol.m(e, t);
    var l = va;
    if (l && e) {
      var i = t && typeof t.as == "string" ? t.as : "script", u = 'link[rel="modulepreload"][as="' + tn(i) + '"][href="' + tn(e) + '"]', c = u;
      switch (i) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          c = Sa(e);
      }
      if (!sn.has(c) && (e = B({ rel: "modulepreload", href: e }, t), sn.set(c, e), l.querySelector(u) === null)) {
        switch (i) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(To(c)))
              return;
        }
        i = l.createElement("link"), Ct(i, "link", e), gt(i), l.head.appendChild(i);
      }
    }
  }
  function J1(e, t, l) {
    ol.S(e, t, l);
    var i = va;
    if (i && e) {
      var u = Hi(i).hoistableStyles, c = ya(e);
      t = t || "default";
      var g = u.get(c);
      if (!g) {
        var S = { loading: 0, preload: null };
        if (g = i.querySelector(
          Ro(c)
        ))
          S.loading = 5;
        else {
          e = B(
            { rel: "stylesheet", href: e, "data-precedence": t },
            l
          ), (l = sn.get(c)) && Uf(e, l);
          var T = g = i.createElement("link");
          gt(T), Ct(T, "link", e), T._p = new Promise(function(H, q) {
            T.onload = H, T.onerror = q;
          }), T.addEventListener("load", function() {
            S.loading |= 1;
          }), T.addEventListener("error", function() {
            S.loading |= 2;
          }), S.loading |= 4, du(g, t, i);
        }
        g = {
          type: "stylesheet",
          instance: g,
          count: 1,
          state: S
        }, u.set(c, g);
      }
    }
  }
  function W1(e, t) {
    ol.X(e, t);
    var l = va;
    if (l && e) {
      var i = Hi(l).hoistableScripts, u = Sa(e), c = i.get(u);
      c || (c = l.querySelector(To(u)), c || (e = B({ src: e, async: !0 }, t), (t = sn.get(u)) && Hf(e, t), c = l.createElement("script"), gt(c), Ct(c, "link", e), l.head.appendChild(c)), c = {
        type: "script",
        instance: c,
        count: 1,
        state: null
      }, i.set(u, c));
    }
  }
  function eC(e, t) {
    ol.M(e, t);
    var l = va;
    if (l && e) {
      var i = Hi(l).hoistableScripts, u = Sa(e), c = i.get(u);
      c || (c = l.querySelector(To(u)), c || (e = B({ src: e, async: !0, type: "module" }, t), (t = sn.get(u)) && Hf(e, t), c = l.createElement("script"), gt(c), Ct(c, "link", e), l.head.appendChild(c)), c = {
        type: "script",
        instance: c,
        count: 1,
        state: null
      }, i.set(u, c));
    }
  }
  function Nv(e, t, l, i) {
    var u = (u = _n.current) ? Eo(u) : null;
    if (!u) throw Error(r(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string" ? (l = ya(l.href), t = Hi(
          u
        ).hoistableStyles, i = t.get(l), i || (i = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(l, i)), i) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (l.rel === "stylesheet" && typeof l.href == "string" && typeof l.precedence == "string") {
          e = ya(l.href);
          var c = Hi(
            u
          ).hoistableStyles, g = c.get(e);
          if (g || (u = u.ownerDocument || u, g = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, c.set(e, g), (c = u.querySelector(
            Ro(e)
          )) ? c._p || (g.instance = c, g.state.loading = 5) : (c = sn.get(e), c || (c = {
            rel: "preload",
            as: "style",
            href: l.href,
            crossOrigin: l.crossOrigin,
            integrity: l.integrity,
            media: l.media,
            hrefLang: l.hrefLang,
            referrerPolicy: l.referrerPolicy
          }, sn.set(e, c)), tC(
            u,
            e,
            c,
            g.state
          ))), t && i === null)
            throw Error(r(528, ""));
          return g;
        }
        if (t && i !== null)
          throw Error(r(529, ""));
        return null;
      case "script":
        return t = l.async, l = l.src, typeof l == "string" && t && typeof t != "function" && typeof t != "symbol" ? (l = Sa(l), t = Hi(
          u
        ).hoistableScripts, i = t.get(l), i || (i = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(l, i)), i) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(r(444, e));
    }
  }
  function ya(e) {
    return 'href="' + tn(e) + '"';
  }
  function Ro(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function zv(e) {
    return B({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function tC(e, t, l, i) {
    if (t = e.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[tr] !== !0) {
        i.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[tr] = !0, t.onload = t.onerror = Yg.bind(null, t), Ct(t, "link", l), gt(t), e.head.appendChild(t);
    i.preload = t, t.addEventListener("load", function() {
      return i.loading |= 1;
    }), t.addEventListener("error", function() {
      return i.loading |= 2;
    });
  }
  function Sa(e) {
    return '[src="' + tn(e) + '"]';
  }
  function To(e) {
    return "script[async]" + e;
  }
  function jv(e, t, l) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var i = e.querySelector(
            'style[data-href~="' + tn(l.href) + '"]'
          );
          if (i)
            return t.instance = i, gt(i), i;
          var u = B({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return i = (e.ownerDocument || e).createElement(
            "style"
          ), gt(i), Ct(i, "style", u), du(i, l.precedence, e), t.instance = i;
        case "stylesheet":
          u = ya(l.href);
          var c = e.querySelector(
            Ro(u)
          );
          if (c)
            return t.state.loading |= 4, t.instance = c, gt(c), c;
          i = zv(l), (u = sn.get(u)) && Uf(i, u), c = (e.ownerDocument || e).createElement("link"), gt(c);
          var g = c;
          return g._p = new Promise(function(S, T) {
            g.onload = S, g.onerror = T;
          }), Ct(c, "link", i), t.state.loading |= 4, du(c, l.precedence, e), t.instance = c;
        case "script":
          return c = Sa(l.src), (u = e.querySelector(
            To(c)
          )) ? (t.instance = u, gt(u), u) : (i = l, (u = sn.get(c)) && (i = B({}, l), Hf(i, u)), e = e.ownerDocument || e, u = e.createElement("script"), gt(u), Ct(u, "link", i), e.head.appendChild(u), t.instance = u);
        case "void":
          return null;
        default:
          throw Error(r(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (i = t.instance, t.state.loading |= 4, du(i, l.precedence, e));
    return t.instance;
  }
  function du(e, t, l) {
    for (var i = l.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), u = i.length ? i[i.length - 1] : null, c = u, g = 0; g < i.length; g++) {
      var S = i[g];
      if (S.dataset.precedence === t) c = S;
      else if (c !== u) break;
    }
    c ? c.parentNode.insertBefore(e, c.nextSibling) : (t = l.nodeType === 9 ? l.head : l, t.insertBefore(e, t.firstChild));
  }
  function Uf(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function Hf(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var gu = null;
  function Uv(e, t, l) {
    if (gu === null) {
      var i = /* @__PURE__ */ new Map(), u = gu = /* @__PURE__ */ new Map();
      u.set(l, i);
    } else
      u = gu, i = u.get(l), i || (i = /* @__PURE__ */ new Map(), u.set(l, i));
    if (i.has(e)) return i;
    for (i.set(e, null), l = l.getElementsByTagName(e), u = 0; u < l.length; u++) {
      var c = l[u];
      if (!(c[Pa] || c[vt] || e === "link" && c.getAttribute("rel") === "stylesheet") && c.namespaceURI !== "http://www.w3.org/2000/svg") {
        var g = c.getAttribute(t) || "";
        g = e + g;
        var S = i.get(g);
        S ? S.push(c) : i.set(g, [c]);
      }
    }
    return i;
  }
  function Lf(e, t, l) {
    e = e.ownerDocument || e, e.head.insertBefore(
      l,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function nC(e, t, l) {
    if (l === 1 || t.itemProp != null) return !1;
    switch (e) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "")
          break;
        return !0;
      case "link":
        if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError)
          break;
        switch (t.rel) {
          case "stylesheet":
            return e = t.disabled, typeof t.precedence == "string" && e == null;
          default:
            return !0;
        }
      case "script":
        if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string")
          return !0;
    }
    return !1;
  }
  function Hv(e, t) {
    return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function Lv(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function Vv(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Bv(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += Vv(t), e.suspenseyImages.push(t)), e = aC.bind(e), t.decode().then(e, e));
  }
  function lC(e, t, l, i) {
    if (l.type === "stylesheet" && (typeof i.media != "string" || matchMedia(i.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var u = ya(i.href), c = t.querySelector(
          Ro(u)
        );
        if (c) {
          t = c._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = Oo.bind(e), t.then(e, e)), l.state.loading |= 4, l.instance = c, gt(c);
          return;
        }
        c = t.ownerDocument || t, i = zv(i), (u = sn.get(u)) && Uf(i, u), c = c.createElement("link"), gt(c);
        var g = c;
        g._p = new Promise(function(S, T) {
          g.onload = S, g.onerror = T;
        }), Ct(c, "link", i), l.instance = c;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(l, t), (t = l.state.preload) && (l.state.loading & 3) === 0 && (e.count++, l = Oo.bind(e), t.addEventListener("load", l), t.addEventListener("error", l));
    }
  }
  var pu = 0;
  function iC(e, t) {
    return e.stylesheets && e.count === 0 && hu(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(l) {
      var i = setTimeout(function() {
        if (e.stylesheets && hu(e, e.stylesheets), e.unsuspend) {
          var c = e.unsuspend;
          e.unsuspend = null, c();
        }
      }, 6e4 + t);
      0 < e.imgBytes && pu === 0 && (pu = 62500 * C1());
      var u = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && hu(e, e.stylesheets), e.unsuspend)) {
            var c = e.unsuspend;
            e.unsuspend = null, c();
          }
        },
        (e.imgBytes > pu ? 50 : 800) + t
      );
      return e.unsuspend = l, function() {
        e.unsuspend = null, clearTimeout(i), clearTimeout(u);
      };
    } : null;
  }
  function Iv(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) hu(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function Oo() {
    this.count--, Iv(this);
  }
  function aC() {
    this.imgCount--, Iv(this);
  }
  var mu = null;
  function hu(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, mu = /* @__PURE__ */ new Map(), t.forEach(oC, e), mu = null, Oo.call(e));
  }
  function oC(e, t) {
    if (!(t.state.loading & 4)) {
      var l = mu.get(e);
      if (l) var i = l.get(null);
      else {
        l = /* @__PURE__ */ new Map(), mu.set(e, l);
        for (var u = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), c = 0; c < u.length; c++) {
          var g = u[c];
          (g.nodeName === "LINK" || g.getAttribute("media") !== "not all") && (l.set(g.dataset.precedence, g), i = g);
        }
        i && l.set(null, i);
      }
      u = t.instance, g = u.getAttribute("data-precedence"), c = l.get(g) || i, c === i && l.set(null, u), l.set(g, u), this.count++, i = Oo.bind(this), u.addEventListener("load", i), u.addEventListener("error", i), c ? c.parentNode.insertBefore(u, c.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(u, e.firstChild)), t.state.loading |= 4;
    }
  }
  var xa = {
    $$typeof: de,
    Provider: null,
    Consumer: null,
    _currentValue: ye,
    _currentValue2: ye,
    _threadCount: 0
  };
  function rC(e, t, l, i, u, c, g, S, T) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = hc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = hc(0), this.hiddenUpdates = hc(null), this.identifierPrefix = i, this.onUncaughtError = u, this.onCaughtError = c, this.onRecoverableError = g, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = T, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Pv(e, t, l, i, u, c, g, S, T, H, q, $) {
    return e = new rC(
      e,
      t,
      l,
      g,
      T,
      H,
      q,
      $,
      S
    ), t = 1, c === !0 && (t |= 24), c = Nt(3, null, null, t), e.current = c, c.stateNode = e, t = Kc(), t.refCount++, e.pooledCache = t, t.refCount++, c.memoizedState = {
      element: i,
      isDehydrated: l,
      cache: t
    }, ts(c), e;
  }
  function qv(e) {
    return e ? (e = Xi, e) : Xi;
  }
  function Gv(e, t, l, i, u, c) {
    u = qv(u), i.context === null ? i.context = u : i.pendingContext = u, i = Al(t), i.payload = { element: l }, c = c === void 0 ? null : c, c !== null && (i.callback = c), l = Dl(e, i, t), l !== null && (Ht(l, e, t), io(l, e, t));
  }
  function Yv(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var l = e.retryLane;
      e.retryLane = l !== 0 && l < t ? l : t;
    }
  }
  function Vf(e, t) {
    Yv(e, t), (e = e.alternate) && Yv(e, t);
  }
  function Fv(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = ui(e, 67108864);
      t !== null && Ht(t, e, 67108864), Vf(e, 67108864);
    }
  }
  function Xv(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Qt();
      t = vc(t);
      var l = ui(e, t);
      l !== null && Ht(l, e, t), Vf(e, t);
    }
  }
  var ba = !0;
  function uC(e, t, l, i) {
    var u = J.T;
    J.T = null;
    var c = re.p;
    try {
      re.p = 2, Bf(e, t, l, i);
    } finally {
      re.p = c, J.T = u;
    }
  }
  function cC(e, t, l, i) {
    var u = J.T;
    J.T = null;
    var c = re.p;
    try {
      re.p = 8, Bf(e, t, l, i);
    } finally {
      re.p = c, J.T = u;
    }
  }
  function Bf(e, t, l, i) {
    if (ba) {
      var u = If(i);
      if (u === null)
        xf(
          e,
          t,
          i,
          vu,
          l
        ), $v(e, i);
      else if (fC(
        u,
        e,
        t,
        l,
        i
      ))
        i.stopPropagation();
      else if ($v(e, i), t & 4 && -1 < sC.indexOf(e)) {
        for (; u !== null; ) {
          var c = Ui(u);
          if (c !== null)
            switch (c.tag) {
              case 3:
                if (c = c.stateNode, c.current.memoizedState.isDehydrated) {
                  var g = li(c.pendingLanes);
                  if (g !== 0) {
                    var S = c;
                    for (S.pendingLanes |= 2, S.entangledLanes |= 2; g; ) {
                      var T = 1 << 31 - qt(g);
                      S.entanglements[1] |= T, g &= ~T;
                    }
                    jn(c), (je & 6) === 0 && (nu = It() + 500, bo(0));
                  }
                }
                break;
              case 31:
              case 13:
                S = ui(c, 2), S !== null && Ht(S, c, 2), au(), Vf(c, 2);
            }
          if (c = If(i), c === null && xf(
            e,
            t,
            i,
            vu,
            l
          ), c === u) break;
          u = c;
        }
        u !== null && i.stopPropagation();
      } else
        xf(
          e,
          t,
          i,
          null,
          l
        );
    }
  }
  function If(e) {
    return e = wc(e), Pf(e);
  }
  var vu = null;
  function Pf(e) {
    if (vu = null, e = ii(e), e !== null) {
      var t = f(e);
      if (t === null) e = null;
      else {
        var l = t.tag;
        if (l === 13) {
          if (e = d(t), e !== null) return e;
          e = null;
        } else if (l === 31) {
          if (e = p(t), e !== null) return e;
          e = null;
        } else if (l === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return vu = e, null;
  }
  function kv(e) {
    switch (e) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "fullscreenerror":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "resize":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (Cx()) {
          case Ng:
            return 2;
          case zg:
            return 8;
          case Zo:
          case _x:
            return 32;
          case jg:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var qf = !1, ql = null, Gl = null, Yl = null, Ao = /* @__PURE__ */ new Map(), Do = /* @__PURE__ */ new Map(), Fl = [], sC = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function $v(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        ql = null;
        break;
      case "dragenter":
      case "dragleave":
        Gl = null;
        break;
      case "mouseover":
      case "mouseout":
        Yl = null;
        break;
      case "pointerover":
      case "pointerout":
        Ao.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Do.delete(t.pointerId);
    }
  }
  function Mo(e, t, l, i, u, c) {
    return e === null || e.nativeEvent !== c ? (e = {
      blockedOn: t,
      domEventName: l,
      eventSystemFlags: i,
      nativeEvent: c,
      targetContainers: [u]
    }, t !== null && (t = Ui(t), t !== null && Fv(t)), e) : (e.eventSystemFlags |= i, t = e.targetContainers, u !== null && t.indexOf(u) === -1 && t.push(u), e);
  }
  function fC(e, t, l, i, u) {
    switch (t) {
      case "focusin":
        return ql = Mo(
          ql,
          e,
          t,
          l,
          i,
          u
        ), !0;
      case "dragenter":
        return Gl = Mo(
          Gl,
          e,
          t,
          l,
          i,
          u
        ), !0;
      case "mouseover":
        return Yl = Mo(
          Yl,
          e,
          t,
          l,
          i,
          u
        ), !0;
      case "pointerover":
        var c = u.pointerId;
        return Ao.set(
          c,
          Mo(
            Ao.get(c) || null,
            e,
            t,
            l,
            i,
            u
          )
        ), !0;
      case "gotpointercapture":
        return c = u.pointerId, Do.set(
          c,
          Mo(
            Do.get(c) || null,
            e,
            t,
            l,
            i,
            u
          )
        ), !0;
    }
    return !1;
  }
  function Qv(e) {
    var t = ii(e.target);
    if (t !== null) {
      var l = f(t);
      if (l !== null) {
        if (t = l.tag, t === 13) {
          if (t = d(l), t !== null) {
            e.blockedOn = t, Pg(e.priority, function() {
              Xv(l);
            });
            return;
          }
        } else if (t === 31) {
          if (t = p(l), t !== null) {
            e.blockedOn = t, Pg(e.priority, function() {
              Xv(l);
            });
            return;
          }
        } else if (t === 3 && l.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = l.tag === 3 ? l.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function yu(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var l = If(e.nativeEvent);
      if (l === null) {
        l = e.nativeEvent;
        var i = new l.constructor(
          l.type,
          l
        );
        _c = i, l.target.dispatchEvent(i), _c = null;
      } else
        return t = Ui(l), t !== null && Fv(t), e.blockedOn = l, !1;
      t.shift();
    }
    return !0;
  }
  function Zv(e, t, l) {
    yu(e) && l.delete(t);
  }
  function dC() {
    qf = !1, ql !== null && yu(ql) && (ql = null), Gl !== null && yu(Gl) && (Gl = null), Yl !== null && yu(Yl) && (Yl = null), Ao.forEach(Zv), Do.forEach(Zv);
  }
  function Su(e, t) {
    e.blockedOn === t && (e.blockedOn = null, qf || (qf = !0, n.unstable_scheduleCallback(
      n.unstable_NormalPriority,
      dC
    )));
  }
  var xu = null;
  function Kv(e) {
    xu !== e && (xu = e, n.unstable_scheduleCallback(
      n.unstable_NormalPriority,
      function() {
        xu === e && (xu = null);
        for (var t = 0; t < e.length; t += 3) {
          var l = e[t], i = e[t + 1], u = e[t + 2];
          if (typeof i != "function") {
            if (Pf(i || l) === null)
              continue;
            break;
          }
          var c = Ui(l);
          c !== null && (e.splice(t, 3), t -= 3, Cs(
            c,
            {
              pending: !0,
              data: u,
              method: l.method,
              action: i
            },
            i,
            u
          ));
        }
      }
    ));
  }
  function Ca(e) {
    function t(T) {
      return Su(T, e);
    }
    ql !== null && Su(ql, e), Gl !== null && Su(Gl, e), Yl !== null && Su(Yl, e), Ao.forEach(t), Do.forEach(t);
    for (var l = 0; l < Fl.length; l++) {
      var i = Fl[l];
      i.blockedOn === e && (i.blockedOn = null);
    }
    for (; 0 < Fl.length && (l = Fl[0], l.blockedOn === null); )
      Qv(l), l.blockedOn === null && Fl.shift();
    if (l = (e.ownerDocument || e).$$reactFormReplay, l != null)
      for (i = 0; i < l.length; i += 3) {
        var u = l[i], c = l[i + 1], g = u[Mt] || null;
        if (typeof c == "function")
          g || Kv(l);
        else if (g) {
          var S = null;
          if (c && c.hasAttribute("formAction")) {
            if (u = c, g = c[Mt] || null)
              S = g.formAction;
            else if (Pf(u) !== null) continue;
          } else S = g.action;
          typeof S == "function" ? l[i + 1] = S : (l.splice(i, 3), i -= 3), Kv(l);
        }
      }
  }
  function Jv() {
    function e(c) {
      c.canIntercept && c.info === "react-transition" && c.intercept({
        handler: function() {
          return new Promise(function(g) {
            return u = g;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      u !== null && (u(), u = null), i || setTimeout(l, 20);
    }
    function l() {
      if (!i && !navigation.transition) {
        var c = navigation.currentEntry;
        c && c.url != null && navigation.navigate(c.url, {
          state: c.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var i = !1, u = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(l, 100), function() {
        i = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), u !== null && (u(), u = null);
      };
    }
  }
  function Gf(e) {
    this._internalRoot = e;
  }
  bu.prototype.render = Gf.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(r(409));
    var l = t.current, i = Qt();
    Gv(l, i, e, t, null, null);
  }, bu.prototype.unmount = Gf.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Gv(e.current, 2, null, e, null, null), au(), t[ji] = null;
    }
  };
  function bu(e) {
    this._internalRoot = e;
  }
  bu.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Ig();
      e = { blockedOn: null, target: e, priority: t };
      for (var l = 0; l < Fl.length && t !== 0 && t < Fl[l].priority; l++) ;
      Fl.splice(l, 0, e), l === 0 && Qv(e);
    }
  };
  var Wv = a.version;
  if (Wv !== "19.3.1")
    throw Error(
      r(
        527,
        Wv,
        "19.3.1"
      )
    );
  re.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(r(188)) : (e = Object.keys(e).join(","), Error(r(268, e)));
    return e = v(t), e = e !== null ? C(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var gC = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: J,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Cu = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Cu.isDisabled && Cu.supportsFiber)
      try {
        Va = Cu.inject(
          gC
        ), Pt = Cu;
      } catch {
      }
  }
  return zo.createRoot = function(e, t) {
    if (!s(e)) throw Error(r(299));
    var l = !1, i = "", u = qm, c = Gm, g = Ym;
    return t != null && (t.unstable_strictMode === !0 && (l = !0), t.identifierPrefix !== void 0 && (i = t.identifierPrefix), t.onUncaughtError !== void 0 && (u = t.onUncaughtError), t.onCaughtError !== void 0 && (c = t.onCaughtError), t.onRecoverableError !== void 0 && (g = t.onRecoverableError)), t = Pv(
      e,
      1,
      !1,
      null,
      null,
      l,
      i,
      null,
      u,
      c,
      g,
      Jv
    ), e[ji] = t.current, Sf(e), new Gf(t);
  }, zo.hydrateRoot = function(e, t, l) {
    if (!s(e)) throw Error(r(299));
    var i = !1, u = "", c = qm, g = Gm, S = Ym, T = null;
    return l != null && (l.unstable_strictMode === !0 && (i = !0), l.identifierPrefix !== void 0 && (u = l.identifierPrefix), l.onUncaughtError !== void 0 && (c = l.onUncaughtError), l.onCaughtError !== void 0 && (g = l.onCaughtError), l.onRecoverableError !== void 0 && (S = l.onRecoverableError), l.formState !== void 0 && (T = l.formState)), t = Pv(
      e,
      1,
      !0,
      t,
      l ?? null,
      i,
      u,
      T,
      c,
      g,
      S,
      Jv
    ), t.context = qv(null), l = t.current, i = Qt(), i = vc(i), u = Al(i), u.callback = null, Dl(l, u, i), l = i, t.current.lanes = l, Ia(t, l), jn(t), e[ji] = t.current, Sf(e), new bu(t);
  }, zo.version = "19.3.1", zo;
}
var dy;
function wC() {
  if (dy) return Xf.exports;
  dy = 1;
  function n() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
      } catch (a) {
        console.error(a);
      }
  }
  return n(), Xf.exports = _C(), Xf.exports;
}
var Ky = wC();
const EC = '/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */@layer utilities;:where(.pu-page,.pu-drawer,.pu-modal,.pu-select-content,.pu-popover),:where(.pu-page,.pu-drawer,.pu-modal,.pu-select-content,.pu-popover) *{box-sizing:border-box}:where(.pu-page,.pu-drawer,.pu-modal,.pu-select-content,.pu-popover){--pu-canvas:#f5f6f8;--pu-surface:#fff;--pu-subtle:#f8f9fb;--pu-muted:#f1f3f7;--pu-text:#17191c;--pu-secondary:#60656f;--pu-tertiary:#8a9099;--pu-border:#e2e5e9;--pu-border-strong:#cbd0d7;--pu-action:#2457d6;--pu-action-hover:#1e49b5;--pu-action-soft:#eaf0ff;--pu-focus:#7ea2ff;--pu-success:#137a50;--pu-success-bg:#137a5014;--pu-warning:#a15c08;--pu-warning-bg:#f59e0b1a;--pu-danger:#b6362e;--pu-danger-bg:#b6362e14;color:var(--pu-text);font-feature-settings:"kern" 1,"tnum" 1;font-family:Avenir Next,Inter,SF Pro Text,PingFang SC,Hiragino Sans,Yu Gothic UI,Microsoft YaHei,system-ui,sans-serif;font-size:14px;line-height:1.55}.pu-page{background:var(--pu-canvas);width:min(100%,1440px);min-height:100%;margin:0 auto;padding:28px 32px}.pu-page-header{justify-content:space-between;align-items:flex-start;gap:28px;margin-bottom:20px;display:flex}.pu-eyebrow{color:var(--pu-action);letter-spacing:.16em;text-transform:uppercase;margin:0 0 4px;font-size:12px;font-weight:700}.pu-page-header h1{letter-spacing:-.025em;margin:0;font-size:24px;font-weight:600;line-height:1.25}.pu-page-description{max-width:720px;color:var(--pu-secondary);margin:5px 0 0}.pu-range-control{color:var(--pu-secondary);flex:0 0 184px;gap:5px;font-size:12px;display:grid}.pu-select{border:1px solid var(--pu-border-strong);width:100%;height:40px;color:var(--pu-text);background:var(--pu-surface);font:inherit;text-align:left;cursor:pointer;border-radius:10px;outline:none;justify-content:space-between;align-items:center;gap:8px;padding:0 12px;font-weight:500;display:inline-flex;box-shadow:0 1px 2px #17191c0a}.pu-select[data-disabled],.pu-select:disabled{color:var(--pu-secondary);background:var(--pu-subtle);cursor:not-allowed;opacity:.72}.pu-select-icon{color:var(--pu-secondary);flex:none;align-items:center;display:inline-flex}.pu-select-content{z-index:950;min-width:var(--radix-select-trigger-width);max-height:min(320px,var(--radix-select-content-available-height,320px));color:var(--pu-text);background:var(--pu-surface);border:1px solid #17191c1f;border-radius:12px;overflow:hidden;box-shadow:0 14px 36px #17191c29}.pu-select-viewport{padding:4px}.pu-select-item{min-height:32px;color:var(--pu-text);-webkit-user-select:none;-moz-user-select:none;user-select:none;cursor:pointer;border-radius:5px;outline:none;align-items:center;padding:6px 10px 6px 28px;font-size:13px;line-height:1.35;display:flex;position:relative}.pu-select-item[data-highlighted]{color:var(--pu-action);background:var(--pu-action-soft)}.pu-select-item[data-disabled]{color:var(--pu-tertiary);pointer-events:none}.pu-select-indicator{color:var(--pu-action);justify-content:center;align-items:center;display:inline-flex;position:absolute;left:8px}.pu-checkbox{border:1px solid var(--pu-border-strong);color:#fff;background:var(--pu-surface);cursor:pointer;border-radius:4px;flex:0 0 16px;place-items:center;width:16px;height:16px;padding:0;transition:background-color .12s,border-color .12s;display:inline-grid}.pu-checkbox[data-state=checked],.pu-checkbox[data-state=indeterminate]{border-color:var(--pu-action);background:var(--pu-action)}.pu-checkbox[data-disabled]{opacity:.45;cursor:not-allowed}.pu-checkbox-indicator{color:currentColor;justify-content:center;align-items:center;display:inline-flex}.pu-select:focus-visible,.pu-checkbox:focus-visible,.pu-button:focus-visible,.pu-segment button:focus-visible,.pu-table tbody tr:focus-visible,.pu-icon-button:focus-visible{outline:3px solid var(--pu-focus)}@supports (color:color-mix(in lab,red,red)){.pu-select:focus-visible,.pu-checkbox:focus-visible,.pu-button:focus-visible,.pu-segment button:focus-visible,.pu-table tbody tr:focus-visible,.pu-icon-button:focus-visible{outline:3px solid color-mix(in srgb,var(--pu-focus) 45%,transparent)}}.pu-select:focus-visible,.pu-checkbox:focus-visible,.pu-button:focus-visible,.pu-segment button:focus-visible,.pu-table tbody tr:focus-visible,.pu-icon-button:focus-visible{outline-offset:1px}.pu-authority{color:#2e5188;background:#f5f8fe;border:1px solid #dbe4f4;border-radius:8px;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:11px;min-height:60px;margin-bottom:14px;padding:10px 13px;display:grid}.pu-authority h2,.pu-authority p{margin:0}.pu-authority h2{font-size:13px;font-weight:680}.pu-authority p,.pu-authority-range{color:#597097;font-size:12px}.pu-authority-range{white-space:nowrap;font-variant-numeric:tabular-nums}.pu-summary{border:1px solid var(--pu-border);background:var(--pu-surface);border-radius:9px;grid-template-columns:repeat(5,minmax(0,1fr));margin-bottom:14px;display:grid;position:relative;overflow:hidden}.pu-summary-item{border-right:1px solid var(--pu-border);align-content:center;min-height:108px;padding:16px 18px;display:grid}.pu-summary-item:last-of-type{border-right:0}.pu-summary-item>span{color:var(--pu-secondary);font-size:12px}.pu-summary-item strong{letter-spacing:-.025em;text-overflow:ellipsis;font-variant-numeric:tabular-nums;margin-top:4px;font-size:clamp(22px,2vw,29px);font-weight:670;line-height:1.15;overflow:hidden}.pu-summary-item small{color:var(--pu-tertiary);margin-top:4px;font-size:12px}.pu-summary-warning{color:var(--pu-warning);background:var(--pu-warning-bg);border-radius:5px;padding:4px 7px;font-size:12px;position:absolute;bottom:7px;right:10px}.pu-summary-warning button,.pu-inline-error button{color:inherit;font:inherit;cursor:pointer;background:0 0;border:0;padding:0;font-weight:700;text-decoration:underline}.pu-workspace{background:var(--pu-surface);border:1px solid #17191c1f;border-radius:16px;overflow:visible;box-shadow:0 10px 30px #17191c0e}.pu-workspace-toolbar{border-bottom:1px solid var(--pu-border);justify-content:space-between;align-items:center;gap:16px;min-height:58px;padding-block:10px;padding-inline:16px;display:flex}.pu-segment{background:0 0;border:0;border-bottom:1px solid #17191c1a;border-radius:0;gap:4px;padding:0;display:inline-flex}.pu-segment button{min-height:40px;color:var(--pu-secondary);font:inherit;cursor:pointer;background:0 0;border:0;border-radius:0;padding:0 14px;font-size:13px;font-weight:600;transition:color .15s;position:relative}.pu-segment button:hover{color:var(--pu-text)}.pu-segment button[aria-selected=true]{color:var(--pu-text);box-shadow:none;background:0 0}.pu-segment button[aria-selected=true]:after{content:"";background:var(--pu-action);height:2px;position:absolute;bottom:-1px;left:0;right:0}.pu-source-note{color:var(--pu-tertiary);align-items:center;gap:6px;font-size:12px;display:inline-flex}.pu-table-actions{border-bottom:1px solid var(--pu-border);min-height:46px;color:var(--pu-tertiary);justify-content:space-between;align-items:center;padding:6px 14px;font-size:12px;display:flex}.pu-columns{color:var(--pu-secondary);position:relative}.pu-columns-trigger{align-items:center;gap:6px;min-height:32px;padding:0 10px;font-weight:550;display:inline-flex}.pu-popover{z-index:950;border:1px solid var(--pu-border);color:var(--pu-text);background:var(--pu-surface);border-radius:8px;outline:none;box-shadow:0 10px 28px #151d2824}.pu-columns-menu{gap:8px;min-width:192px;padding:10px;display:grid}.pu-columns-menu label{color:var(--pu-text);-webkit-user-select:none;-moz-user-select:none;user-select:none;cursor:pointer;align-items:center;gap:8px;font-size:12px;display:flex}.pu-table-boundary{min-height:310px;position:relative;overflow-x:auto}.pu-table{border-collapse:collapse;table-layout:auto;width:100%;min-width:840px}.pu-table th{border-bottom:1px solid var(--pu-border);height:38px;color:var(--pu-secondary);background:var(--pu-subtle);letter-spacing:.015em;text-align:left;white-space:nowrap;padding:0 12px;font-size:12px;font-weight:650}.pu-table td{border-bottom:1px solid var(--pu-border);color:#383b40;vertical-align:middle;white-space:nowrap;font-variant-numeric:tabular-nums;height:51px;padding:7px 12px;font-size:12px}.pu-table tbody tr[tabindex]{cursor:pointer;outline:none}.pu-table tbody tr[tabindex]:hover,.pu-table tbody tr[tabindex]:focus-visible{background:#f7f9fc}.pu-table tbody tr:last-child td{border-bottom:0}.pu-table code{color:#51555b;text-overflow:ellipsis;vertical-align:middle;max-width:210px;font-family:SFMono-Regular,Cascadia Code,ui-monospace,monospace;font-size:12px;display:inline-block;overflow:hidden}.pu-primary-cell{max-width:260px;display:grid}.pu-primary-cell strong,.pu-primary-cell small{text-overflow:ellipsis;overflow:hidden}.pu-primary-cell strong{color:var(--pu-text);font-weight:630}.pu-primary-cell small{color:var(--pu-tertiary);font-size:12px}.pu-badge{border:1px solid #17191c1a;border-radius:9999px;align-items:center;gap:6px;min-height:24px;padding:2px 10px;font-size:12px;font-weight:600;line-height:1.2;display:inline-flex}.pu-badge:before{content:"";opacity:.7;background:currentColor;border-radius:9999px;width:6px;height:6px}.pu-badge--success{color:var(--pu-success);background:var(--pu-success-bg);border-color:#137a5033}.pu-badge--warning{color:var(--pu-warning);background:var(--pu-warning-bg);border-color:#a15c0838}.pu-badge--danger{color:var(--pu-danger);background:var(--pu-danger-bg);border-color:#b6362e38}.pu-badge--neutral{color:var(--pu-secondary);background:var(--pu-subtle);border-color:#17191c1a}.pu-positive{color:var(--pu-success)}.pu-negative{color:var(--pu-danger)}.pu-table-loading{color:var(--pu-secondary);-webkit-backdrop-filter:blur(1px);backdrop-filter:blur(1px);background:#ffffffb8;place-items:center;display:grid;position:absolute;top:0;right:0;bottom:0;left:0}.pu-pagination{border-top:1px solid var(--pu-border);min-height:54px;color:var(--pu-secondary);justify-content:space-between;align-items:center;gap:12px;padding:8px 14px;font-size:12px;display:flex}.pu-pagination>div{gap:7px;display:flex}.pu-button{border:1px solid var(--pu-border);min-height:40px;color:var(--pu-text);background:var(--pu-surface);font:inherit;cursor:pointer;border-radius:10px;padding:0 16px;font-size:13px;font-weight:600;transition:background-color .15s,border-color .15s,color .15s,box-shadow .15s;box-shadow:0 1px 2px #17191c0d}.pu-button--primary{border-color:var(--pu-action);color:#fff;background:var(--pu-action);box-shadow:0 1px 1px #1c3d9126,0 6px 18px #2457d624}.pu-button--ghost{box-shadow:none;background:0 0;border-color:#0000}.pu-button:hover:not(:disabled){color:var(--pu-action);background:#fff;border-color:#2457d659}.pu-button--primary:hover:not(:disabled){border-color:var(--pu-action-hover);background:var(--pu-action-hover);color:#fff}.pu-button:disabled{opacity:.45;cursor:not-allowed}.pu-state{min-height:180px;color:var(--pu-secondary);text-align:center;align-content:center;place-items:center;gap:10px;padding:24px;display:grid}.pu-state p{margin:0}.pu-state--error,.pu-state--denied{color:var(--pu-danger)}.pu-inline-error{color:var(--pu-danger);background:var(--pu-danger-bg);border-top:1px solid #f1d6d2;padding:7px 14px;font-size:12px}.pu-skeleton{background:linear-gradient(90deg,#eceef0 25%,#f6f7f8,#eceef0 75%) 0 0/200% 100%;border-radius:4px;animation:1.3s linear infinite pu-shimmer;display:block}.pu-skeleton-label{width:68%;height:11px}.pu-skeleton-value{width:52%;height:27px;margin-top:9px}.pu-skeleton-row{width:min(100%,140px);height:13px}@keyframes pu-shimmer{to{background-position:-200% 0}}.pu-overlay{z-index:900;-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);background:#17191c73;position:fixed;top:0;right:0;bottom:0;left:0}.pu-drawer{z-index:901;border-left:1px solid var(--pu-border);background:var(--pu-surface);outline:none;grid-template-rows:auto minmax(0,1fr);width:min(520px,100vw - 24px);height:100vh;display:grid;position:fixed;top:0;right:0;box-shadow:-12px 0 36px #14192029}.pu-drawer-heading{border-bottom:1px solid var(--pu-border);justify-content:space-between;align-items:flex-start;gap:20px;min-height:78px;padding:18px 20px 15px;display:flex}.pu-drawer-title{margin:0;font-size:17px;font-weight:680}.pu-drawer-description{color:var(--pu-secondary);margin:3px 0 0;font-size:12px}.pu-icon-button{border:1px solid var(--pu-border);width:34px;height:34px;color:var(--pu-secondary);background:var(--pu-surface);cursor:pointer;border-radius:6px;flex:0 0 34px;place-items:center;display:grid}.pu-drawer-body{padding:16px 20px 28px;overflow-y:auto}.pu-modal{z-index:901;background:var(--pu-surface);border:1px solid #17191c1f;border-radius:18px;outline:none;width:min(560px,100vw - 28px);max-height:min(760px,100vh - 28px);position:fixed;top:50%;left:50%;overflow-y:auto;transform:translate(-50%,-50%);box-shadow:0 28px 90px #17191c3d}.pu-modal-heading{border-bottom:1px solid var(--pu-border);justify-content:space-between;align-items:flex-start;gap:20px;padding:20px 22px 16px;display:flex}.pu-form{gap:16px;padding:20px 22px 22px;display:grid}.pu-form label{color:var(--pu-text);gap:6px;font-size:12px;font-weight:620;display:grid}.pu-form input,.pu-form textarea,.pu-policy-toolbar input{box-sizing:border-box;border:1px solid var(--pu-border-strong);min-height:38px;color:var(--pu-text);background:var(--pu-surface);font:inherit;border-radius:6px;padding:8px 10px;font-weight:450}.pu-form textarea{resize:vertical}.pu-form input:focus,.pu-form textarea:focus,.pu-policy-toolbar input:focus{border-color:var(--pu-action);outline:2px solid var(--pu-focus)}@supports (color:color-mix(in lab,red,red)){.pu-form input:focus,.pu-form textarea:focus,.pu-policy-toolbar input:focus{outline:2px solid color-mix(in srgb,var(--pu-focus) 35%,transparent)}}.pu-form input:focus,.pu-form textarea:focus,.pu-policy-toolbar input:focus{outline-offset:1px}.pu-form input:disabled,.pu-form .pu-select:disabled{color:var(--pu-secondary);background:var(--pu-subtle)}.pu-form-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;display:grid}.pu-form-errors{border-left:3px solid var(--pu-danger);color:var(--pu-danger);background:var(--pu-danger);padding:9px 12px}@supports (color:color-mix(in lab,red,red)){.pu-form-errors{background:color-mix(in srgb,var(--pu-danger) 7%,var(--pu-surface))}}.pu-form-errors{font-size:12px}.pu-form-errors:focus{outline:2px solid var(--pu-danger);outline-offset:2px}.pu-form-errors ul{margin:5px 0 0;padding-left:18px}.pu-field-error{color:var(--pu-danger);font-weight:520}.pu-modal-actions{justify-content:flex-end;gap:8px;padding-top:4px;display:flex}.pu-policy-toolbar{border-bottom:1px solid var(--pu-border);align-items:center;gap:8px;padding:12px;display:flex}.pu-policy-toolbar label{flex:280px}.pu-policy-toolbar input{width:100%}.pu-policy-toolbar .pu-select{flex:none;width:auto;min-width:148px}.pu-row-actions{white-space:nowrap;align-items:center;gap:4px;display:flex}.pu-row-actions .pu-button{gap:5px}.pu-notice{border:1px solid var(--pu-success);margin-bottom:14px}@supports (color:color-mix(in lab,red,red)){.pu-notice{border:1px solid color-mix(in srgb,var(--pu-success) 35%,var(--pu-border))}}.pu-notice{color:var(--pu-success);background:var(--pu-success);border-radius:7px;padding:10px 12px}@supports (color:color-mix(in lab,red,red)){.pu-notice{background:color-mix(in srgb,var(--pu-success) 6%,var(--pu-surface))}}.pu-notice{font-size:12px}.pu-context-row{border:1px solid var(--pu-border);color:var(--pu-secondary);background:var(--pu-subtle);border-radius:7px;gap:5px;padding:10px 12px;font-size:12px;display:grid}.pu-context-row code{color:var(--pu-text)}.pu-sr-only{clip:rect(0,0,0,0);white-space:nowrap;clip-path:inset(50%);width:1px;height:1px;position:absolute;overflow:hidden}.pu-detail-list{border:1px solid var(--pu-border);border-radius:8px;margin:0;display:grid;overflow:hidden}.pu-detail-list>div{border-bottom:1px solid var(--pu-border);grid-template-columns:minmax(128px,.42fr) minmax(0,1fr);gap:14px;padding:10px 12px;display:grid}.pu-detail-list>div:last-child{border-bottom:0}.pu-detail-list dt{color:var(--pu-secondary);font-size:12px}.pu-detail-list dd{overflow-wrap:anywhere;min-width:0;color:var(--pu-text);font-variant-numeric:tabular-nums;margin:0;font-family:SFMono-Regular,Cascadia Code,ui-monospace,monospace;font-size:12px}@media(max-width:1120px){.pu-summary{grid-template-columns:repeat(3,minmax(0,1fr))}.pu-summary-item:nth-child(3){border-right:0}.pu-summary-item:nth-child(n+4){border-top:1px solid var(--pu-border)}}@media(max-width:760px){.pu-page{padding:16px}.pu-page-header{gap:14px;display:grid}.pu-range-control{width:100%}.pu-authority{grid-template-columns:auto minmax(0,1fr)}.pu-authority-range{white-space:normal;grid-column:2}.pu-summary{grid-template-columns:repeat(2,minmax(0,1fr))}.pu-summary-item,.pu-summary-item:nth-child(3){border-right:1px solid var(--pu-border);min-height:94px}.pu-summary-item:nth-child(2n){border-right:0}.pu-summary-item:nth-child(n+3){border-top:1px solid var(--pu-border)}.pu-workspace-toolbar{flex-direction:column;align-items:flex-start}.pu-source-note{padding-left:3px}.pu-drawer{width:calc(100vw - 12px)}.pu-policy-toolbar{flex-direction:column;align-items:stretch}.pu-policy-toolbar label{flex-basis:auto}.pu-policy-toolbar .pu-select{width:100%}.pu-form-grid{grid-template-columns:1fr}}@media(prefers-reduced-motion:reduce){.pu-skeleton{animation:none}}';
var x = Id();
const Ti = /* @__PURE__ */ hC(x), Jl = /* @__PURE__ */ mC({
  __proto__: null,
  default: Ti
}, [x]);
/**
   * table-core
   *
   * Copyright (c) TanStack
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE.md file in the root directory of this source tree.
   *
   * @license MIT
   */
function kl(n, a) {
  return typeof n == "function" ? n(a) : n;
}
function Wt(n, a) {
  return (o) => {
    a.setState((r) => ({
      ...r,
      [n]: kl(o, r[n])
    }));
  };
}
function $u(n) {
  return n instanceof Function;
}
function RC(n) {
  return Array.isArray(n) && n.every((a) => typeof a == "number");
}
function TC(n, a) {
  const o = [], r = (s) => {
    s.forEach((f) => {
      o.push(f);
      const d = a(f);
      d != null && d.length && r(d);
    });
  };
  return r(n), o;
}
function me(n, a, o) {
  let r = [], s;
  return (f) => {
    let d;
    o.key && o.debug && (d = Date.now());
    const p = n(f);
    if (!(p.length !== r.length || p.some((C, h) => r[h] !== C)))
      return s;
    r = p;
    let v;
    if (o.key && o.debug && (v = Date.now()), s = a(...p), o == null || o.onChange == null || o.onChange(s), o.key && o.debug && o != null && o.debug()) {
      const C = Math.round((Date.now() - d) * 100) / 100, h = Math.round((Date.now() - v) * 100) / 100, y = h / 16, _ = (w, E) => {
        for (w = String(w); w.length < E; )
          w = " " + w;
        return w;
      };
      console.info(`%c⏱ ${_(h, 5)} /${_(C, 5)} ms`, `
            font-size: .6rem;
            font-weight: bold;
            color: hsl(${Math.max(0, Math.min(120 - 120 * y, 120))}deg 100% 31%);`, o == null ? void 0 : o.key);
    }
    return s;
  };
}
function he(n, a, o, r) {
  return {
    debug: () => {
      var s;
      return (s = n == null ? void 0 : n.debugAll) != null ? s : n[a];
    },
    key: !1,
    onChange: r
  };
}
function OC(n, a, o, r) {
  const s = () => {
    var d;
    return (d = f.getValue()) != null ? d : n.options.renderFallbackValue;
  }, f = {
    id: `${a.id}_${o.id}`,
    row: a,
    column: o,
    getValue: () => a.getValue(r),
    renderValue: s,
    getContext: me(() => [n, o, a, f], (d, p, m, v) => ({
      table: d,
      column: p,
      row: m,
      cell: v,
      getValue: v.getValue,
      renderValue: v.renderValue
    }), he(n.options, "debugCells"))
  };
  return n._features.forEach((d) => {
    d.createCell == null || d.createCell(f, o, a, n);
  }, {}), f;
}
function AC(n, a, o, r) {
  var s, f;
  const p = {
    ...n._getDefaultColumnDef(),
    ...a
  }, m = p.accessorKey;
  let v = (s = (f = p.id) != null ? f : m ? typeof String.prototype.replaceAll == "function" ? m.replaceAll(".", "_") : m.replace(/\./g, "_") : void 0) != null ? s : typeof p.header == "string" ? p.header : void 0, C;
  if (p.accessorFn ? C = p.accessorFn : m && (m.includes(".") ? C = (y) => {
    let _ = y;
    for (const E of m.split(".")) {
      var w;
      _ = (w = _) == null ? void 0 : w[E];
    }
    return _;
  } : C = (y) => y[p.accessorKey]), !v)
    throw new Error();
  let h = {
    id: `${String(v)}`,
    accessorFn: C,
    parent: r,
    depth: o,
    columnDef: p,
    columns: [],
    getFlatColumns: me(() => [!0], () => {
      var y;
      return [h, ...(y = h.columns) == null ? void 0 : y.flatMap((_) => _.getFlatColumns())];
    }, he(n.options, "debugColumns")),
    getLeafColumns: me(() => [n._getOrderColumnsFn()], (y) => {
      var _;
      if ((_ = h.columns) != null && _.length) {
        let w = h.columns.flatMap((E) => E.getLeafColumns());
        return y(w);
      }
      return [h];
    }, he(n.options, "debugColumns"))
  };
  for (const y of n._features)
    y.createColumn == null || y.createColumn(h, n);
  return h;
}
const Rt = "debugHeaders";
function gy(n, a, o) {
  var r;
  let f = {
    id: (r = o.id) != null ? r : a.id,
    column: a,
    index: o.index,
    isPlaceholder: !!o.isPlaceholder,
    placeholderId: o.placeholderId,
    depth: o.depth,
    subHeaders: [],
    colSpan: 0,
    rowSpan: 0,
    headerGroup: null,
    getLeafHeaders: () => {
      const d = [], p = (m) => {
        m.subHeaders && m.subHeaders.length && m.subHeaders.map(p), d.push(m);
      };
      return p(f), d;
    },
    getContext: () => ({
      table: n,
      header: f,
      column: a
    })
  };
  return n._features.forEach((d) => {
    d.createHeader == null || d.createHeader(f, n);
  }), f;
}
const DC = {
  createTable: (n) => {
    n.getHeaderGroups = me(() => [n.getAllColumns(), n.getVisibleLeafColumns(), n.getState().columnPinning.left, n.getState().columnPinning.right], (a, o, r, s) => {
      var f, d;
      const p = (f = r == null ? void 0 : r.map((h) => o.find((y) => y.id === h)).filter(Boolean)) != null ? f : [], m = (d = s == null ? void 0 : s.map((h) => o.find((y) => y.id === h)).filter(Boolean)) != null ? d : [], v = o.filter((h) => !(r != null && r.includes(h.id)) && !(s != null && s.includes(h.id)));
      return _u(a, [...p, ...v, ...m], n);
    }, he(n.options, Rt)), n.getCenterHeaderGroups = me(() => [n.getAllColumns(), n.getVisibleLeafColumns(), n.getState().columnPinning.left, n.getState().columnPinning.right], (a, o, r, s) => (o = o.filter((f) => !(r != null && r.includes(f.id)) && !(s != null && s.includes(f.id))), _u(a, o, n, "center")), he(n.options, Rt)), n.getLeftHeaderGroups = me(() => [n.getAllColumns(), n.getVisibleLeafColumns(), n.getState().columnPinning.left], (a, o, r) => {
      var s;
      const f = (s = r == null ? void 0 : r.map((d) => o.find((p) => p.id === d)).filter(Boolean)) != null ? s : [];
      return _u(a, f, n, "left");
    }, he(n.options, Rt)), n.getRightHeaderGroups = me(() => [n.getAllColumns(), n.getVisibleLeafColumns(), n.getState().columnPinning.right], (a, o, r) => {
      var s;
      const f = (s = r == null ? void 0 : r.map((d) => o.find((p) => p.id === d)).filter(Boolean)) != null ? s : [];
      return _u(a, f, n, "right");
    }, he(n.options, Rt)), n.getFooterGroups = me(() => [n.getHeaderGroups()], (a) => [...a].reverse(), he(n.options, Rt)), n.getLeftFooterGroups = me(() => [n.getLeftHeaderGroups()], (a) => [...a].reverse(), he(n.options, Rt)), n.getCenterFooterGroups = me(() => [n.getCenterHeaderGroups()], (a) => [...a].reverse(), he(n.options, Rt)), n.getRightFooterGroups = me(() => [n.getRightHeaderGroups()], (a) => [...a].reverse(), he(n.options, Rt)), n.getFlatHeaders = me(() => [n.getHeaderGroups()], (a) => a.map((o) => o.headers).flat(), he(n.options, Rt)), n.getLeftFlatHeaders = me(() => [n.getLeftHeaderGroups()], (a) => a.map((o) => o.headers).flat(), he(n.options, Rt)), n.getCenterFlatHeaders = me(() => [n.getCenterHeaderGroups()], (a) => a.map((o) => o.headers).flat(), he(n.options, Rt)), n.getRightFlatHeaders = me(() => [n.getRightHeaderGroups()], (a) => a.map((o) => o.headers).flat(), he(n.options, Rt)), n.getCenterLeafHeaders = me(() => [n.getCenterFlatHeaders()], (a) => a.filter((o) => {
      var r;
      return !((r = o.subHeaders) != null && r.length);
    }), he(n.options, Rt)), n.getLeftLeafHeaders = me(() => [n.getLeftFlatHeaders()], (a) => a.filter((o) => {
      var r;
      return !((r = o.subHeaders) != null && r.length);
    }), he(n.options, Rt)), n.getRightLeafHeaders = me(() => [n.getRightFlatHeaders()], (a) => a.filter((o) => {
      var r;
      return !((r = o.subHeaders) != null && r.length);
    }), he(n.options, Rt)), n.getLeafHeaders = me(() => [n.getLeftHeaderGroups(), n.getCenterHeaderGroups(), n.getRightHeaderGroups()], (a, o, r) => {
      var s, f, d, p, m, v;
      return [...(s = (f = a[0]) == null ? void 0 : f.headers) != null ? s : [], ...(d = (p = o[0]) == null ? void 0 : p.headers) != null ? d : [], ...(m = (v = r[0]) == null ? void 0 : v.headers) != null ? m : []].map((C) => C.getLeafHeaders()).flat();
    }, he(n.options, Rt));
  }
};
function _u(n, a, o, r) {
  var s, f;
  let d = 0;
  const p = function(y, _) {
    _ === void 0 && (_ = 1), d = Math.max(d, _), y.filter((w) => w.getIsVisible()).forEach((w) => {
      var E;
      (E = w.columns) != null && E.length && p(w.columns, _ + 1);
    }, 0);
  };
  p(n);
  let m = [];
  const v = (y, _) => {
    const w = {
      depth: _,
      id: [r, `${_}`].filter(Boolean).join("_"),
      headers: []
    }, E = [];
    y.forEach((R) => {
      const O = [...E].reverse()[0], L = R.column.depth === w.depth;
      let N, j = !1;
      if (L && R.column.parent ? N = R.column.parent : (N = R.column, j = !0), O && (O == null ? void 0 : O.column) === N)
        O.subHeaders.push(R);
      else {
        const D = gy(o, N, {
          id: [r, _, N.id, R == null ? void 0 : R.id].filter(Boolean).join("_"),
          isPlaceholder: j,
          placeholderId: j ? `${E.filter((V) => V.column === N).length}` : void 0,
          depth: _,
          index: E.length
        });
        D.subHeaders.push(R), E.push(D);
      }
      w.headers.push(R), R.headerGroup = w;
    }), m.push(w), _ > 0 && v(E, _ - 1);
  }, C = a.map((y, _) => gy(o, y, {
    depth: d,
    index: _
  }));
  v(C, d - 1), m.reverse();
  const h = (y) => y.filter((w) => w.column.getIsVisible()).map((w) => {
    let E = 0, R = 0, O = [0];
    w.subHeaders && w.subHeaders.length ? (O = [], h(w.subHeaders).forEach((N) => {
      let {
        colSpan: j,
        rowSpan: D
      } = N;
      E += j, O.push(D);
    })) : E = 1;
    const L = Math.min(...O);
    return R = R + L, w.colSpan = E, w.rowSpan = R, {
      colSpan: E,
      rowSpan: R
    };
  });
  return h((s = (f = m[0]) == null ? void 0 : f.headers) != null ? s : []), m;
}
const MC = (n, a, o, r, s, f, d) => {
  let p = {
    id: a,
    index: r,
    original: o,
    depth: s,
    parentId: d,
    _valuesCache: {},
    _uniqueValuesCache: {},
    getValue: (m) => {
      if (p._valuesCache.hasOwnProperty(m))
        return p._valuesCache[m];
      const v = n.getColumn(m);
      if (v != null && v.accessorFn)
        return p._valuesCache[m] = v.accessorFn(p.original, r), p._valuesCache[m];
    },
    getUniqueValues: (m) => {
      if (p._uniqueValuesCache.hasOwnProperty(m))
        return p._uniqueValuesCache[m];
      const v = n.getColumn(m);
      if (v != null && v.accessorFn)
        return v.columnDef.getUniqueValues ? (p._uniqueValuesCache[m] = v.columnDef.getUniqueValues(p.original, r), p._uniqueValuesCache[m]) : (p._uniqueValuesCache[m] = [p.getValue(m)], p._uniqueValuesCache[m]);
    },
    renderValue: (m) => {
      var v;
      return (v = p.getValue(m)) != null ? v : n.options.renderFallbackValue;
    },
    subRows: [],
    getLeafRows: () => TC(p.subRows, (m) => m.subRows),
    getParentRow: () => p.parentId ? n.getRow(p.parentId, !0) : void 0,
    getParentRows: () => {
      let m = [], v = p;
      for (; ; ) {
        const C = v.getParentRow();
        if (!C) break;
        m.push(C), v = C;
      }
      return m.reverse();
    },
    getAllCells: me(() => [n.getAllLeafColumns()], (m) => m.map((v) => OC(n, p, v, v.id)), he(n.options, "debugRows")),
    _getAllCellsByColumnId: me(() => [p.getAllCells()], (m) => m.reduce((v, C) => (v[C.column.id] = C, v), {}), he(n.options, "debugRows"))
  };
  for (let m = 0; m < n._features.length; m++) {
    const v = n._features[m];
    v == null || v.createRow == null || v.createRow(p, n);
  }
  return p;
}, NC = {
  createColumn: (n, a) => {
    n._getFacetedRowModel = a.options.getFacetedRowModel && a.options.getFacetedRowModel(a, n.id), n.getFacetedRowModel = () => n._getFacetedRowModel ? n._getFacetedRowModel() : a.getPreFilteredRowModel(), n._getFacetedUniqueValues = a.options.getFacetedUniqueValues && a.options.getFacetedUniqueValues(a, n.id), n.getFacetedUniqueValues = () => n._getFacetedUniqueValues ? n._getFacetedUniqueValues() : /* @__PURE__ */ new Map(), n._getFacetedMinMaxValues = a.options.getFacetedMinMaxValues && a.options.getFacetedMinMaxValues(a, n.id), n.getFacetedMinMaxValues = () => {
      if (n._getFacetedMinMaxValues)
        return n._getFacetedMinMaxValues();
    };
  }
}, Jy = (n, a, o) => {
  var r, s;
  const f = o == null || (r = o.toString()) == null ? void 0 : r.toLowerCase();
  return !!(!((s = n.getValue(a)) == null || (s = s.toString()) == null || (s = s.toLowerCase()) == null) && s.includes(f));
};
Jy.autoRemove = (n) => bn(n);
const Wy = (n, a, o) => {
  var r;
  return !!(!((r = n.getValue(a)) == null || (r = r.toString()) == null) && r.includes(o));
};
Wy.autoRemove = (n) => bn(n);
const e0 = (n, a, o) => {
  var r;
  return ((r = n.getValue(a)) == null || (r = r.toString()) == null ? void 0 : r.toLowerCase()) === (o == null ? void 0 : o.toLowerCase());
};
e0.autoRemove = (n) => bn(n);
const t0 = (n, a, o) => {
  var r;
  return (r = n.getValue(a)) == null ? void 0 : r.includes(o);
};
t0.autoRemove = (n) => bn(n);
const n0 = (n, a, o) => !o.some((r) => {
  var s;
  return !((s = n.getValue(a)) != null && s.includes(r));
});
n0.autoRemove = (n) => bn(n) || !(n != null && n.length);
const l0 = (n, a, o) => o.some((r) => {
  var s;
  return (s = n.getValue(a)) == null ? void 0 : s.includes(r);
});
l0.autoRemove = (n) => bn(n) || !(n != null && n.length);
const i0 = (n, a, o) => n.getValue(a) === o;
i0.autoRemove = (n) => bn(n);
const a0 = (n, a, o) => n.getValue(a) == o;
a0.autoRemove = (n) => bn(n);
const Pd = (n, a, o) => {
  let [r, s] = o;
  const f = n.getValue(a);
  return f >= r && f <= s;
};
Pd.resolveFilterValue = (n) => {
  let [a, o] = n, r = typeof a != "number" ? parseFloat(a) : a, s = typeof o != "number" ? parseFloat(o) : o, f = a === null || Number.isNaN(r) ? -1 / 0 : r, d = o === null || Number.isNaN(s) ? 1 / 0 : s;
  if (f > d) {
    const p = f;
    f = d, d = p;
  }
  return [f, d];
};
Pd.autoRemove = (n) => bn(n) || bn(n[0]) && bn(n[1]);
const rl = {
  includesString: Jy,
  includesStringSensitive: Wy,
  equalsString: e0,
  arrIncludes: t0,
  arrIncludesAll: n0,
  arrIncludesSome: l0,
  equals: i0,
  weakEquals: a0,
  inNumberRange: Pd
};
function bn(n) {
  return n == null || n === "";
}
const zC = {
  getDefaultColumnDef: () => ({
    filterFn: "auto"
  }),
  getInitialState: (n) => ({
    columnFilters: [],
    ...n
  }),
  getDefaultOptions: (n) => ({
    onColumnFiltersChange: Wt("columnFilters", n),
    filterFromLeafRows: !1,
    maxLeafRowFilterDepth: 100
  }),
  createColumn: (n, a) => {
    n.getAutoFilterFn = () => {
      const o = a.getCoreRowModel().flatRows[0], r = o == null ? void 0 : o.getValue(n.id);
      return typeof r == "string" ? rl.includesString : typeof r == "number" ? rl.inNumberRange : typeof r == "boolean" || r !== null && typeof r == "object" ? rl.equals : Array.isArray(r) ? rl.arrIncludes : rl.weakEquals;
    }, n.getFilterFn = () => {
      var o, r;
      return $u(n.columnDef.filterFn) ? n.columnDef.filterFn : n.columnDef.filterFn === "auto" ? n.getAutoFilterFn() : (
        // @ts-ignore
        (o = (r = a.options.filterFns) == null ? void 0 : r[n.columnDef.filterFn]) != null ? o : rl[n.columnDef.filterFn]
      );
    }, n.getCanFilter = () => {
      var o, r, s;
      return ((o = n.columnDef.enableColumnFilter) != null ? o : !0) && ((r = a.options.enableColumnFilters) != null ? r : !0) && ((s = a.options.enableFilters) != null ? s : !0) && !!n.accessorFn;
    }, n.getIsFiltered = () => n.getFilterIndex() > -1, n.getFilterValue = () => {
      var o;
      return (o = a.getState().columnFilters) == null || (o = o.find((r) => r.id === n.id)) == null ? void 0 : o.value;
    }, n.getFilterIndex = () => {
      var o, r;
      return (o = (r = a.getState().columnFilters) == null ? void 0 : r.findIndex((s) => s.id === n.id)) != null ? o : -1;
    }, n.setFilterValue = (o) => {
      a.setColumnFilters((r) => {
        const s = n.getFilterFn(), f = r == null ? void 0 : r.find((C) => C.id === n.id), d = kl(o, f ? f.value : void 0);
        if (py(s, d, n)) {
          var p;
          return (p = r == null ? void 0 : r.filter((C) => C.id !== n.id)) != null ? p : [];
        }
        const m = {
          id: n.id,
          value: d
        };
        if (f) {
          var v;
          return (v = r == null ? void 0 : r.map((C) => C.id === n.id ? m : C)) != null ? v : [];
        }
        return r != null && r.length ? [...r, m] : [m];
      });
    };
  },
  createRow: (n, a) => {
    n.columnFilters = {}, n.columnFiltersMeta = {};
  },
  createTable: (n) => {
    n.setColumnFilters = (a) => {
      const o = n.getAllLeafColumns(), r = (s) => {
        var f;
        return (f = kl(a, s)) == null ? void 0 : f.filter((d) => {
          const p = o.find((m) => m.id === d.id);
          if (p) {
            const m = p.getFilterFn();
            if (py(m, d.value, p))
              return !1;
          }
          return !0;
        });
      };
      n.options.onColumnFiltersChange == null || n.options.onColumnFiltersChange(r);
    }, n.resetColumnFilters = (a) => {
      var o, r;
      n.setColumnFilters(a ? [] : (o = (r = n.initialState) == null ? void 0 : r.columnFilters) != null ? o : []);
    }, n.getPreFilteredRowModel = () => n.getCoreRowModel(), n.getFilteredRowModel = () => (!n._getFilteredRowModel && n.options.getFilteredRowModel && (n._getFilteredRowModel = n.options.getFilteredRowModel(n)), n.options.manualFiltering || !n._getFilteredRowModel ? n.getPreFilteredRowModel() : n._getFilteredRowModel());
  }
};
function py(n, a, o) {
  return (n && n.autoRemove ? n.autoRemove(a, o) : !1) || typeof a > "u" || typeof a == "string" && !a;
}
const jC = (n, a, o) => o.reduce((r, s) => {
  const f = s.getValue(n);
  return r + (typeof f == "number" ? f : 0);
}, 0), UC = (n, a, o) => {
  let r;
  return o.forEach((s) => {
    const f = s.getValue(n);
    f != null && (r > f || r === void 0 && f >= f) && (r = f);
  }), r;
}, HC = (n, a, o) => {
  let r;
  return o.forEach((s) => {
    const f = s.getValue(n);
    f != null && (r < f || r === void 0 && f >= f) && (r = f);
  }), r;
}, LC = (n, a, o) => {
  let r, s;
  return o.forEach((f) => {
    const d = f.getValue(n);
    d != null && (r === void 0 ? d >= d && (r = s = d) : (r > d && (r = d), s < d && (s = d)));
  }), [r, s];
}, VC = (n, a) => {
  let o = 0, r = 0;
  if (a.forEach((s) => {
    let f = s.getValue(n);
    f != null && (f = +f) >= f && (++o, r += f);
  }), o) return r / o;
}, BC = (n, a) => {
  if (!a.length)
    return;
  const o = a.map((f) => f.getValue(n));
  if (!RC(o))
    return;
  if (o.length === 1)
    return o[0];
  const r = Math.floor(o.length / 2), s = o.sort((f, d) => f - d);
  return o.length % 2 !== 0 ? s[r] : (s[r - 1] + s[r]) / 2;
}, IC = (n, a) => Array.from(new Set(a.map((o) => o.getValue(n))).values()), PC = (n, a) => new Set(a.map((o) => o.getValue(n))).size, qC = (n, a) => a.length, Kf = {
  sum: jC,
  min: UC,
  max: HC,
  extent: LC,
  mean: VC,
  median: BC,
  unique: IC,
  uniqueCount: PC,
  count: qC
}, GC = {
  getDefaultColumnDef: () => ({
    aggregatedCell: (n) => {
      var a, o;
      return (a = (o = n.getValue()) == null || o.toString == null ? void 0 : o.toString()) != null ? a : null;
    },
    aggregationFn: "auto"
  }),
  getInitialState: (n) => ({
    grouping: [],
    ...n
  }),
  getDefaultOptions: (n) => ({
    onGroupingChange: Wt("grouping", n),
    groupedColumnMode: "reorder"
  }),
  createColumn: (n, a) => {
    n.toggleGrouping = () => {
      a.setGrouping((o) => o != null && o.includes(n.id) ? o.filter((r) => r !== n.id) : [...o ?? [], n.id]);
    }, n.getCanGroup = () => {
      var o, r;
      return ((o = n.columnDef.enableGrouping) != null ? o : !0) && ((r = a.options.enableGrouping) != null ? r : !0) && (!!n.accessorFn || !!n.columnDef.getGroupingValue);
    }, n.getIsGrouped = () => {
      var o;
      return (o = a.getState().grouping) == null ? void 0 : o.includes(n.id);
    }, n.getGroupedIndex = () => {
      var o;
      return (o = a.getState().grouping) == null ? void 0 : o.indexOf(n.id);
    }, n.getToggleGroupingHandler = () => {
      const o = n.getCanGroup();
      return () => {
        o && n.toggleGrouping();
      };
    }, n.getAutoAggregationFn = () => {
      const o = a.getCoreRowModel().flatRows[0], r = o == null ? void 0 : o.getValue(n.id);
      if (typeof r == "number")
        return Kf.sum;
      if (Object.prototype.toString.call(r) === "[object Date]")
        return Kf.extent;
    }, n.getAggregationFn = () => {
      var o, r;
      if (!n)
        throw new Error();
      return $u(n.columnDef.aggregationFn) ? n.columnDef.aggregationFn : n.columnDef.aggregationFn === "auto" ? n.getAutoAggregationFn() : (o = (r = a.options.aggregationFns) == null ? void 0 : r[n.columnDef.aggregationFn]) != null ? o : Kf[n.columnDef.aggregationFn];
    };
  },
  createTable: (n) => {
    n.setGrouping = (a) => n.options.onGroupingChange == null ? void 0 : n.options.onGroupingChange(a), n.resetGrouping = (a) => {
      var o, r;
      n.setGrouping(a ? [] : (o = (r = n.initialState) == null ? void 0 : r.grouping) != null ? o : []);
    }, n.getPreGroupedRowModel = () => n.getFilteredRowModel(), n.getGroupedRowModel = () => (!n._getGroupedRowModel && n.options.getGroupedRowModel && (n._getGroupedRowModel = n.options.getGroupedRowModel(n)), n.options.manualGrouping || !n._getGroupedRowModel ? n.getPreGroupedRowModel() : n._getGroupedRowModel());
  },
  createRow: (n, a) => {
    n.getIsGrouped = () => !!n.groupingColumnId, n.getGroupingValue = (o) => {
      if (n._groupingValuesCache.hasOwnProperty(o))
        return n._groupingValuesCache[o];
      const r = a.getColumn(o);
      return r != null && r.columnDef.getGroupingValue ? (n._groupingValuesCache[o] = r.columnDef.getGroupingValue(n.original), n._groupingValuesCache[o]) : n.getValue(o);
    }, n._groupingValuesCache = {};
  },
  createCell: (n, a, o, r) => {
    n.getIsGrouped = () => a.getIsGrouped() && a.id === o.groupingColumnId, n.getIsPlaceholder = () => !n.getIsGrouped() && a.getIsGrouped(), n.getIsAggregated = () => {
      var s;
      return !n.getIsGrouped() && !n.getIsPlaceholder() && !!((s = o.subRows) != null && s.length);
    };
  }
};
function YC(n, a, o) {
  if (!(a != null && a.length) || !o)
    return n;
  const r = n.filter((f) => !a.includes(f.id));
  return o === "remove" ? r : [...a.map((f) => n.find((d) => d.id === f)).filter(Boolean), ...r];
}
const FC = {
  getInitialState: (n) => ({
    columnOrder: [],
    ...n
  }),
  getDefaultOptions: (n) => ({
    onColumnOrderChange: Wt("columnOrder", n)
  }),
  createColumn: (n, a) => {
    n.getIndex = me((o) => [Ho(a, o)], (o) => o.findIndex((r) => r.id === n.id), he(a.options, "debugColumns")), n.getIsFirstColumn = (o) => {
      var r;
      return ((r = Ho(a, o)[0]) == null ? void 0 : r.id) === n.id;
    }, n.getIsLastColumn = (o) => {
      var r;
      const s = Ho(a, o);
      return ((r = s[s.length - 1]) == null ? void 0 : r.id) === n.id;
    };
  },
  createTable: (n) => {
    n.setColumnOrder = (a) => n.options.onColumnOrderChange == null ? void 0 : n.options.onColumnOrderChange(a), n.resetColumnOrder = (a) => {
      var o;
      n.setColumnOrder(a ? [] : (o = n.initialState.columnOrder) != null ? o : []);
    }, n._getOrderColumnsFn = me(() => [n.getState().columnOrder, n.getState().grouping, n.options.groupedColumnMode], (a, o, r) => (s) => {
      let f = [];
      if (!(a != null && a.length))
        f = s;
      else {
        const d = [...a], p = [...s];
        for (; p.length && d.length; ) {
          const m = d.shift(), v = p.findIndex((C) => C.id === m);
          v > -1 && f.push(p.splice(v, 1)[0]);
        }
        f = [...f, ...p];
      }
      return YC(f, o, r);
    }, he(n.options, "debugTable"));
  }
}, Jf = () => ({
  left: [],
  right: []
}), XC = {
  getInitialState: (n) => ({
    columnPinning: Jf(),
    ...n
  }),
  getDefaultOptions: (n) => ({
    onColumnPinningChange: Wt("columnPinning", n)
  }),
  createColumn: (n, a) => {
    n.pin = (o) => {
      const r = n.getLeafColumns().map((s) => s.id).filter(Boolean);
      a.setColumnPinning((s) => {
        var f, d;
        if (o === "right") {
          var p, m;
          return {
            left: ((p = s == null ? void 0 : s.left) != null ? p : []).filter((h) => !(r != null && r.includes(h))),
            right: [...((m = s == null ? void 0 : s.right) != null ? m : []).filter((h) => !(r != null && r.includes(h))), ...r]
          };
        }
        if (o === "left") {
          var v, C;
          return {
            left: [...((v = s == null ? void 0 : s.left) != null ? v : []).filter((h) => !(r != null && r.includes(h))), ...r],
            right: ((C = s == null ? void 0 : s.right) != null ? C : []).filter((h) => !(r != null && r.includes(h)))
          };
        }
        return {
          left: ((f = s == null ? void 0 : s.left) != null ? f : []).filter((h) => !(r != null && r.includes(h))),
          right: ((d = s == null ? void 0 : s.right) != null ? d : []).filter((h) => !(r != null && r.includes(h)))
        };
      });
    }, n.getCanPin = () => n.getLeafColumns().some((r) => {
      var s, f, d;
      return ((s = r.columnDef.enablePinning) != null ? s : !0) && ((f = (d = a.options.enableColumnPinning) != null ? d : a.options.enablePinning) != null ? f : !0);
    }), n.getIsPinned = () => {
      const o = n.getLeafColumns().map((p) => p.id), {
        left: r,
        right: s
      } = a.getState().columnPinning, f = o.some((p) => r == null ? void 0 : r.includes(p)), d = o.some((p) => s == null ? void 0 : s.includes(p));
      return f ? "left" : d ? "right" : !1;
    }, n.getPinnedIndex = () => {
      var o, r;
      const s = n.getIsPinned();
      return s ? (o = (r = a.getState().columnPinning) == null || (r = r[s]) == null ? void 0 : r.indexOf(n.id)) != null ? o : -1 : 0;
    };
  },
  createRow: (n, a) => {
    n.getCenterVisibleCells = me(() => [n._getAllVisibleCells(), a.getState().columnPinning.left, a.getState().columnPinning.right], (o, r, s) => {
      const f = [...r ?? [], ...s ?? []];
      return o.filter((d) => !f.includes(d.column.id));
    }, he(a.options, "debugRows")), n.getLeftVisibleCells = me(() => [n._getAllVisibleCells(), a.getState().columnPinning.left], (o, r) => (r ?? []).map((f) => o.find((d) => d.column.id === f)).filter(Boolean).map((f) => ({
      ...f,
      position: "left"
    })), he(a.options, "debugRows")), n.getRightVisibleCells = me(() => [n._getAllVisibleCells(), a.getState().columnPinning.right], (o, r) => (r ?? []).map((f) => o.find((d) => d.column.id === f)).filter(Boolean).map((f) => ({
      ...f,
      position: "right"
    })), he(a.options, "debugRows"));
  },
  createTable: (n) => {
    n.setColumnPinning = (a) => n.options.onColumnPinningChange == null ? void 0 : n.options.onColumnPinningChange(a), n.resetColumnPinning = (a) => {
      var o, r;
      return n.setColumnPinning(a ? Jf() : (o = (r = n.initialState) == null ? void 0 : r.columnPinning) != null ? o : Jf());
    }, n.getIsSomeColumnsPinned = (a) => {
      var o;
      const r = n.getState().columnPinning;
      if (!a) {
        var s, f;
        return !!((s = r.left) != null && s.length || (f = r.right) != null && f.length);
      }
      return !!((o = r[a]) != null && o.length);
    }, n.getLeftLeafColumns = me(() => [n.getAllLeafColumns(), n.getState().columnPinning.left], (a, o) => (o ?? []).map((r) => a.find((s) => s.id === r)).filter(Boolean), he(n.options, "debugColumns")), n.getRightLeafColumns = me(() => [n.getAllLeafColumns(), n.getState().columnPinning.right], (a, o) => (o ?? []).map((r) => a.find((s) => s.id === r)).filter(Boolean), he(n.options, "debugColumns")), n.getCenterLeafColumns = me(() => [n.getAllLeafColumns(), n.getState().columnPinning.left, n.getState().columnPinning.right], (a, o, r) => {
      const s = [...o ?? [], ...r ?? []];
      return a.filter((f) => !s.includes(f.id));
    }, he(n.options, "debugColumns"));
  }
};
function kC(n) {
  return n || (typeof document < "u" ? document : null);
}
const wu = {
  size: 150,
  minSize: 20,
  maxSize: Number.MAX_SAFE_INTEGER
}, Wf = () => ({
  startOffset: null,
  startSize: null,
  deltaOffset: null,
  deltaPercentage: null,
  isResizingColumn: !1,
  columnSizingStart: []
}), $C = {
  getDefaultColumnDef: () => wu,
  getInitialState: (n) => ({
    columnSizing: {},
    columnSizingInfo: Wf(),
    ...n
  }),
  getDefaultOptions: (n) => ({
    columnResizeMode: "onEnd",
    columnResizeDirection: "ltr",
    onColumnSizingChange: Wt("columnSizing", n),
    onColumnSizingInfoChange: Wt("columnSizingInfo", n)
  }),
  createColumn: (n, a) => {
    n.getSize = () => {
      var o, r, s;
      const f = a.getState().columnSizing[n.id];
      return Math.min(Math.max((o = n.columnDef.minSize) != null ? o : wu.minSize, (r = f ?? n.columnDef.size) != null ? r : wu.size), (s = n.columnDef.maxSize) != null ? s : wu.maxSize);
    }, n.getStart = me((o) => [o, Ho(a, o), a.getState().columnSizing], (o, r) => r.slice(0, n.getIndex(o)).reduce((s, f) => s + f.getSize(), 0), he(a.options, "debugColumns")), n.getAfter = me((o) => [o, Ho(a, o), a.getState().columnSizing], (o, r) => r.slice(n.getIndex(o) + 1).reduce((s, f) => s + f.getSize(), 0), he(a.options, "debugColumns")), n.resetSize = () => {
      a.setColumnSizing((o) => {
        let {
          [n.id]: r,
          ...s
        } = o;
        return s;
      });
    }, n.getCanResize = () => {
      var o, r;
      return ((o = n.columnDef.enableResizing) != null ? o : !0) && ((r = a.options.enableColumnResizing) != null ? r : !0);
    }, n.getIsResizing = () => a.getState().columnSizingInfo.isResizingColumn === n.id;
  },
  createHeader: (n, a) => {
    n.getSize = () => {
      let o = 0;
      const r = (s) => {
        if (s.subHeaders.length)
          s.subHeaders.forEach(r);
        else {
          var f;
          o += (f = s.column.getSize()) != null ? f : 0;
        }
      };
      return r(n), o;
    }, n.getStart = () => {
      if (n.index > 0) {
        const o = n.headerGroup.headers[n.index - 1];
        return o.getStart() + o.getSize();
      }
      return 0;
    }, n.getResizeHandler = (o) => {
      const r = a.getColumn(n.column.id), s = r == null ? void 0 : r.getCanResize();
      return (f) => {
        if (!r || !s || (f.persist == null || f.persist(), ed(f) && f.touches && f.touches.length > 1))
          return;
        const d = n.getSize(), p = n ? n.getLeafHeaders().map((O) => [O.column.id, O.column.getSize()]) : [[r.id, r.getSize()]], m = ed(f) ? Math.round(f.touches[0].clientX) : f.clientX, v = {}, C = (O, L) => {
          typeof L == "number" && (a.setColumnSizingInfo((N) => {
            var j, D;
            const V = a.options.columnResizeDirection === "rtl" ? -1 : 1, B = (L - ((j = N == null ? void 0 : N.startOffset) != null ? j : 0)) * V, X = Math.max(B / ((D = N == null ? void 0 : N.startSize) != null ? D : 0), -0.999999);
            return N.columnSizingStart.forEach((Z) => {
              let [K, ae] = Z;
              v[K] = Math.round(Math.max(ae + ae * X, 0) * 100) / 100;
            }), {
              ...N,
              deltaOffset: B,
              deltaPercentage: X
            };
          }), (a.options.columnResizeMode === "onChange" || O === "end") && a.setColumnSizing((N) => ({
            ...N,
            ...v
          })));
        }, h = (O) => C("move", O), y = (O) => {
          C("end", O), a.setColumnSizingInfo((L) => ({
            ...L,
            isResizingColumn: !1,
            startOffset: null,
            startSize: null,
            deltaOffset: null,
            deltaPercentage: null,
            columnSizingStart: []
          }));
        }, _ = kC(o), w = {
          moveHandler: (O) => h(O.clientX),
          upHandler: (O) => {
            _ == null || _.removeEventListener("mousemove", w.moveHandler), _ == null || _.removeEventListener("mouseup", w.upHandler), y(O.clientX);
          }
        }, E = {
          moveHandler: (O) => (O.cancelable && (O.preventDefault(), O.stopPropagation()), h(O.touches[0].clientX), !1),
          upHandler: (O) => {
            var L;
            _ == null || _.removeEventListener("touchmove", E.moveHandler), _ == null || _.removeEventListener("touchend", E.upHandler), O.cancelable && (O.preventDefault(), O.stopPropagation()), y((L = O.touches[0]) == null ? void 0 : L.clientX);
          }
        }, R = QC() ? {
          passive: !1
        } : !1;
        ed(f) ? (_ == null || _.addEventListener("touchmove", E.moveHandler, R), _ == null || _.addEventListener("touchend", E.upHandler, R)) : (_ == null || _.addEventListener("mousemove", w.moveHandler, R), _ == null || _.addEventListener("mouseup", w.upHandler, R)), a.setColumnSizingInfo((O) => ({
          ...O,
          startOffset: m,
          startSize: d,
          deltaOffset: 0,
          deltaPercentage: 0,
          columnSizingStart: p,
          isResizingColumn: r.id
        }));
      };
    };
  },
  createTable: (n) => {
    n.setColumnSizing = (a) => n.options.onColumnSizingChange == null ? void 0 : n.options.onColumnSizingChange(a), n.setColumnSizingInfo = (a) => n.options.onColumnSizingInfoChange == null ? void 0 : n.options.onColumnSizingInfoChange(a), n.resetColumnSizing = (a) => {
      var o;
      n.setColumnSizing(a ? {} : (o = n.initialState.columnSizing) != null ? o : {});
    }, n.resetHeaderSizeInfo = (a) => {
      var o;
      n.setColumnSizingInfo(a ? Wf() : (o = n.initialState.columnSizingInfo) != null ? o : Wf());
    }, n.getTotalSize = () => {
      var a, o;
      return (a = (o = n.getHeaderGroups()[0]) == null ? void 0 : o.headers.reduce((r, s) => r + s.getSize(), 0)) != null ? a : 0;
    }, n.getLeftTotalSize = () => {
      var a, o;
      return (a = (o = n.getLeftHeaderGroups()[0]) == null ? void 0 : o.headers.reduce((r, s) => r + s.getSize(), 0)) != null ? a : 0;
    }, n.getCenterTotalSize = () => {
      var a, o;
      return (a = (o = n.getCenterHeaderGroups()[0]) == null ? void 0 : o.headers.reduce((r, s) => r + s.getSize(), 0)) != null ? a : 0;
    }, n.getRightTotalSize = () => {
      var a, o;
      return (a = (o = n.getRightHeaderGroups()[0]) == null ? void 0 : o.headers.reduce((r, s) => r + s.getSize(), 0)) != null ? a : 0;
    };
  }
};
let Eu = null;
function QC() {
  if (typeof Eu == "boolean") return Eu;
  let n = !1;
  try {
    const a = {
      get passive() {
        return n = !0, !1;
      }
    }, o = () => {
    };
    window.addEventListener("test", o, a), window.removeEventListener("test", o);
  } catch {
    n = !1;
  }
  return Eu = n, Eu;
}
function ed(n) {
  return n.type === "touchstart";
}
const ZC = {
  getInitialState: (n) => ({
    columnVisibility: {},
    ...n
  }),
  getDefaultOptions: (n) => ({
    onColumnVisibilityChange: Wt("columnVisibility", n)
  }),
  createColumn: (n, a) => {
    n.toggleVisibility = (o) => {
      n.getCanHide() && a.setColumnVisibility((r) => ({
        ...r,
        [n.id]: o ?? !n.getIsVisible()
      }));
    }, n.getIsVisible = () => {
      var o, r;
      const s = n.columns;
      return (o = s.length ? s.some((f) => f.getIsVisible()) : (r = a.getState().columnVisibility) == null ? void 0 : r[n.id]) != null ? o : !0;
    }, n.getCanHide = () => {
      var o, r;
      return ((o = n.columnDef.enableHiding) != null ? o : !0) && ((r = a.options.enableHiding) != null ? r : !0);
    }, n.getToggleVisibilityHandler = () => (o) => {
      n.toggleVisibility == null || n.toggleVisibility(o.target.checked);
    };
  },
  createRow: (n, a) => {
    n._getAllVisibleCells = me(() => [n.getAllCells(), a.getState().columnVisibility], (o) => o.filter((r) => r.column.getIsVisible()), he(a.options, "debugRows")), n.getVisibleCells = me(() => [n.getLeftVisibleCells(), n.getCenterVisibleCells(), n.getRightVisibleCells()], (o, r, s) => [...o, ...r, ...s], he(a.options, "debugRows"));
  },
  createTable: (n) => {
    const a = (o, r) => me(() => [r(), r().filter((s) => s.getIsVisible()).map((s) => s.id).join("_")], (s) => s.filter((f) => f.getIsVisible == null ? void 0 : f.getIsVisible()), he(n.options, "debugColumns"));
    n.getVisibleFlatColumns = a("getVisibleFlatColumns", () => n.getAllFlatColumns()), n.getVisibleLeafColumns = a("getVisibleLeafColumns", () => n.getAllLeafColumns()), n.getLeftVisibleLeafColumns = a("getLeftVisibleLeafColumns", () => n.getLeftLeafColumns()), n.getRightVisibleLeafColumns = a("getRightVisibleLeafColumns", () => n.getRightLeafColumns()), n.getCenterVisibleLeafColumns = a("getCenterVisibleLeafColumns", () => n.getCenterLeafColumns()), n.setColumnVisibility = (o) => n.options.onColumnVisibilityChange == null ? void 0 : n.options.onColumnVisibilityChange(o), n.resetColumnVisibility = (o) => {
      var r;
      n.setColumnVisibility(o ? {} : (r = n.initialState.columnVisibility) != null ? r : {});
    }, n.toggleAllColumnsVisible = (o) => {
      var r;
      o = (r = o) != null ? r : !n.getIsAllColumnsVisible(), n.setColumnVisibility(n.getAllLeafColumns().reduce((s, f) => ({
        ...s,
        [f.id]: o || !(f.getCanHide != null && f.getCanHide())
      }), {}));
    }, n.getIsAllColumnsVisible = () => !n.getAllLeafColumns().some((o) => !(o.getIsVisible != null && o.getIsVisible())), n.getIsSomeColumnsVisible = () => n.getAllLeafColumns().some((o) => o.getIsVisible == null ? void 0 : o.getIsVisible()), n.getToggleAllColumnsVisibilityHandler = () => (o) => {
      var r;
      n.toggleAllColumnsVisible((r = o.target) == null ? void 0 : r.checked);
    };
  }
};
function Ho(n, a) {
  return a ? a === "center" ? n.getCenterVisibleLeafColumns() : a === "left" ? n.getLeftVisibleLeafColumns() : n.getRightVisibleLeafColumns() : n.getVisibleLeafColumns();
}
const KC = {
  createTable: (n) => {
    n._getGlobalFacetedRowModel = n.options.getFacetedRowModel && n.options.getFacetedRowModel(n, "__global__"), n.getGlobalFacetedRowModel = () => n.options.manualFiltering || !n._getGlobalFacetedRowModel ? n.getPreFilteredRowModel() : n._getGlobalFacetedRowModel(), n._getGlobalFacetedUniqueValues = n.options.getFacetedUniqueValues && n.options.getFacetedUniqueValues(n, "__global__"), n.getGlobalFacetedUniqueValues = () => n._getGlobalFacetedUniqueValues ? n._getGlobalFacetedUniqueValues() : /* @__PURE__ */ new Map(), n._getGlobalFacetedMinMaxValues = n.options.getFacetedMinMaxValues && n.options.getFacetedMinMaxValues(n, "__global__"), n.getGlobalFacetedMinMaxValues = () => {
      if (n._getGlobalFacetedMinMaxValues)
        return n._getGlobalFacetedMinMaxValues();
    };
  }
}, JC = {
  getInitialState: (n) => ({
    globalFilter: void 0,
    ...n
  }),
  getDefaultOptions: (n) => ({
    onGlobalFilterChange: Wt("globalFilter", n),
    globalFilterFn: "auto",
    getColumnCanGlobalFilter: (a) => {
      var o;
      const r = (o = n.getCoreRowModel().flatRows[0]) == null || (o = o._getAllCellsByColumnId()[a.id]) == null ? void 0 : o.getValue();
      return typeof r == "string" || typeof r == "number";
    }
  }),
  createColumn: (n, a) => {
    n.getCanGlobalFilter = () => {
      var o, r, s, f;
      return ((o = n.columnDef.enableGlobalFilter) != null ? o : !0) && ((r = a.options.enableGlobalFilter) != null ? r : !0) && ((s = a.options.enableFilters) != null ? s : !0) && ((f = a.options.getColumnCanGlobalFilter == null ? void 0 : a.options.getColumnCanGlobalFilter(n)) != null ? f : !0) && !!n.accessorFn;
    };
  },
  createTable: (n) => {
    n.getGlobalAutoFilterFn = () => rl.includesString, n.getGlobalFilterFn = () => {
      var a, o;
      const {
        globalFilterFn: r
      } = n.options;
      return $u(r) ? r : r === "auto" ? n.getGlobalAutoFilterFn() : (a = (o = n.options.filterFns) == null ? void 0 : o[r]) != null ? a : rl[r];
    }, n.setGlobalFilter = (a) => {
      n.options.onGlobalFilterChange == null || n.options.onGlobalFilterChange(a);
    }, n.resetGlobalFilter = (a) => {
      n.setGlobalFilter(a ? void 0 : n.initialState.globalFilter);
    };
  }
}, WC = {
  getInitialState: (n) => ({
    expanded: {},
    ...n
  }),
  getDefaultOptions: (n) => ({
    onExpandedChange: Wt("expanded", n),
    paginateExpandedRows: !0
  }),
  createTable: (n) => {
    let a = !1, o = !1;
    n._autoResetExpanded = () => {
      var r, s;
      if (!a) {
        n._queue(() => {
          a = !0;
        });
        return;
      }
      if ((r = (s = n.options.autoResetAll) != null ? s : n.options.autoResetExpanded) != null ? r : !n.options.manualExpanding) {
        if (o) return;
        o = !0, n._queue(() => {
          n.resetExpanded(), o = !1;
        });
      }
    }, n.setExpanded = (r) => n.options.onExpandedChange == null ? void 0 : n.options.onExpandedChange(r), n.toggleAllRowsExpanded = (r) => {
      r ?? !n.getIsAllRowsExpanded() ? n.setExpanded(!0) : n.setExpanded({});
    }, n.resetExpanded = (r) => {
      var s, f;
      n.setExpanded(r ? {} : (s = (f = n.initialState) == null ? void 0 : f.expanded) != null ? s : {});
    }, n.getCanSomeRowsExpand = () => n.getPrePaginationRowModel().flatRows.some((r) => r.getCanExpand()), n.getToggleAllRowsExpandedHandler = () => (r) => {
      r.persist == null || r.persist(), n.toggleAllRowsExpanded();
    }, n.getIsSomeRowsExpanded = () => {
      const r = n.getState().expanded;
      return r === !0 || Object.values(r).some(Boolean);
    }, n.getIsAllRowsExpanded = () => {
      const r = n.getState().expanded;
      return typeof r == "boolean" ? r === !0 : !(!Object.keys(r).length || n.getRowModel().flatRows.some((s) => !s.getIsExpanded()));
    }, n.getExpandedDepth = () => {
      let r = 0;
      return (n.getState().expanded === !0 ? Object.keys(n.getRowModel().rowsById) : Object.keys(n.getState().expanded)).forEach((f) => {
        const d = f.split(".");
        r = Math.max(r, d.length);
      }), r;
    }, n.getPreExpandedRowModel = () => n.getSortedRowModel(), n.getExpandedRowModel = () => (!n._getExpandedRowModel && n.options.getExpandedRowModel && (n._getExpandedRowModel = n.options.getExpandedRowModel(n)), n.options.manualExpanding || !n._getExpandedRowModel ? n.getPreExpandedRowModel() : n._getExpandedRowModel());
  },
  createRow: (n, a) => {
    n.toggleExpanded = (o) => {
      a.setExpanded((r) => {
        var s;
        const f = r === !0 ? !0 : !!(r != null && r[n.id]);
        let d = {};
        if (r === !0 ? Object.keys(a.getRowModel().rowsById).forEach((p) => {
          d[p] = !0;
        }) : d = r, o = (s = o) != null ? s : !f, !f && o)
          return {
            ...d,
            [n.id]: !0
          };
        if (f && !o) {
          const {
            [n.id]: p,
            ...m
          } = d;
          return m;
        }
        return r;
      });
    }, n.getIsExpanded = () => {
      var o;
      const r = a.getState().expanded;
      return !!((o = a.options.getIsRowExpanded == null ? void 0 : a.options.getIsRowExpanded(n)) != null ? o : r === !0 || r != null && r[n.id]);
    }, n.getCanExpand = () => {
      var o, r, s;
      return (o = a.options.getRowCanExpand == null ? void 0 : a.options.getRowCanExpand(n)) != null ? o : ((r = a.options.enableExpanding) != null ? r : !0) && !!((s = n.subRows) != null && s.length);
    }, n.getIsAllParentsExpanded = () => {
      let o = !0, r = n;
      for (; o && r.parentId; )
        r = a.getRow(r.parentId, !0), o = r.getIsExpanded();
      return o;
    }, n.getToggleExpandedHandler = () => {
      const o = n.getCanExpand();
      return () => {
        o && n.toggleExpanded();
      };
    };
  }
}, vd = 0, yd = 10, td = () => ({
  pageIndex: vd,
  pageSize: yd
}), e_ = {
  getInitialState: (n) => ({
    ...n,
    pagination: {
      ...td(),
      ...n == null ? void 0 : n.pagination
    }
  }),
  getDefaultOptions: (n) => ({
    onPaginationChange: Wt("pagination", n)
  }),
  createTable: (n) => {
    let a = !1, o = !1;
    n._autoResetPageIndex = () => {
      var r, s;
      if (!a) {
        n._queue(() => {
          a = !0;
        });
        return;
      }
      if ((r = (s = n.options.autoResetAll) != null ? s : n.options.autoResetPageIndex) != null ? r : !n.options.manualPagination) {
        if (o) return;
        o = !0, n._queue(() => {
          n.resetPageIndex(), o = !1;
        });
      }
    }, n.setPagination = (r) => {
      const s = (f) => kl(r, f);
      return n.options.onPaginationChange == null ? void 0 : n.options.onPaginationChange(s);
    }, n.resetPagination = (r) => {
      var s;
      n.setPagination(r ? td() : (s = n.initialState.pagination) != null ? s : td());
    }, n.setPageIndex = (r) => {
      n.setPagination((s) => {
        let f = kl(r, s.pageIndex);
        const d = typeof n.options.pageCount > "u" || n.options.pageCount === -1 ? Number.MAX_SAFE_INTEGER : n.options.pageCount - 1;
        return f = Math.max(0, Math.min(f, d)), {
          ...s,
          pageIndex: f
        };
      });
    }, n.resetPageIndex = (r) => {
      var s, f;
      n.setPageIndex(r ? vd : (s = (f = n.initialState) == null || (f = f.pagination) == null ? void 0 : f.pageIndex) != null ? s : vd);
    }, n.resetPageSize = (r) => {
      var s, f;
      n.setPageSize(r ? yd : (s = (f = n.initialState) == null || (f = f.pagination) == null ? void 0 : f.pageSize) != null ? s : yd);
    }, n.setPageSize = (r) => {
      n.setPagination((s) => {
        const f = Math.max(1, kl(r, s.pageSize)), d = s.pageSize * s.pageIndex, p = Math.floor(d / f);
        return {
          ...s,
          pageIndex: p,
          pageSize: f
        };
      });
    }, n.setPageCount = (r) => n.setPagination((s) => {
      var f;
      let d = kl(r, (f = n.options.pageCount) != null ? f : -1);
      return typeof d == "number" && (d = Math.max(-1, d)), {
        ...s,
        pageCount: d
      };
    }), n.getPageOptions = me(() => [n.getPageCount()], (r) => {
      let s = [];
      return r && r > 0 && (s = [...new Array(r)].fill(null).map((f, d) => d)), s;
    }, he(n.options, "debugTable")), n.getCanPreviousPage = () => n.getState().pagination.pageIndex > 0, n.getCanNextPage = () => {
      const {
        pageIndex: r
      } = n.getState().pagination, s = n.getPageCount();
      return s === -1 ? !0 : s === 0 ? !1 : r < s - 1;
    }, n.previousPage = () => n.setPageIndex((r) => r - 1), n.nextPage = () => n.setPageIndex((r) => r + 1), n.firstPage = () => n.setPageIndex(0), n.lastPage = () => n.setPageIndex(n.getPageCount() - 1), n.getPrePaginationRowModel = () => n.getExpandedRowModel(), n.getPaginationRowModel = () => (!n._getPaginationRowModel && n.options.getPaginationRowModel && (n._getPaginationRowModel = n.options.getPaginationRowModel(n)), n.options.manualPagination || !n._getPaginationRowModel ? n.getPrePaginationRowModel() : n._getPaginationRowModel()), n.getPageCount = () => {
      var r;
      return (r = n.options.pageCount) != null ? r : Math.ceil(n.getRowCount() / n.getState().pagination.pageSize);
    }, n.getRowCount = () => {
      var r;
      return (r = n.options.rowCount) != null ? r : n.getPrePaginationRowModel().rows.length;
    };
  }
}, nd = () => ({
  top: [],
  bottom: []
}), t_ = {
  getInitialState: (n) => ({
    rowPinning: nd(),
    ...n
  }),
  getDefaultOptions: (n) => ({
    onRowPinningChange: Wt("rowPinning", n)
  }),
  createRow: (n, a) => {
    n.pin = (o, r, s) => {
      const f = r ? n.getLeafRows().map((m) => {
        let {
          id: v
        } = m;
        return v;
      }) : [], d = s ? n.getParentRows().map((m) => {
        let {
          id: v
        } = m;
        return v;
      }) : [], p = /* @__PURE__ */ new Set([...d, n.id, ...f]);
      a.setRowPinning((m) => {
        var v, C;
        if (o === "bottom") {
          var h, y;
          return {
            top: ((h = m == null ? void 0 : m.top) != null ? h : []).filter((E) => !(p != null && p.has(E))),
            bottom: [...((y = m == null ? void 0 : m.bottom) != null ? y : []).filter((E) => !(p != null && p.has(E))), ...Array.from(p)]
          };
        }
        if (o === "top") {
          var _, w;
          return {
            top: [...((_ = m == null ? void 0 : m.top) != null ? _ : []).filter((E) => !(p != null && p.has(E))), ...Array.from(p)],
            bottom: ((w = m == null ? void 0 : m.bottom) != null ? w : []).filter((E) => !(p != null && p.has(E)))
          };
        }
        return {
          top: ((v = m == null ? void 0 : m.top) != null ? v : []).filter((E) => !(p != null && p.has(E))),
          bottom: ((C = m == null ? void 0 : m.bottom) != null ? C : []).filter((E) => !(p != null && p.has(E)))
        };
      });
    }, n.getCanPin = () => {
      var o;
      const {
        enableRowPinning: r,
        enablePinning: s
      } = a.options;
      return typeof r == "function" ? r(n) : (o = r ?? s) != null ? o : !0;
    }, n.getIsPinned = () => {
      const o = [n.id], {
        top: r,
        bottom: s
      } = a.getState().rowPinning, f = o.some((p) => r == null ? void 0 : r.includes(p)), d = o.some((p) => s == null ? void 0 : s.includes(p));
      return f ? "top" : d ? "bottom" : !1;
    }, n.getPinnedIndex = () => {
      var o, r;
      const s = n.getIsPinned();
      if (!s) return -1;
      const f = (o = s === "top" ? a.getTopRows() : a.getBottomRows()) == null ? void 0 : o.map((d) => {
        let {
          id: p
        } = d;
        return p;
      });
      return (r = f == null ? void 0 : f.indexOf(n.id)) != null ? r : -1;
    };
  },
  createTable: (n) => {
    n.setRowPinning = (a) => n.options.onRowPinningChange == null ? void 0 : n.options.onRowPinningChange(a), n.resetRowPinning = (a) => {
      var o, r;
      return n.setRowPinning(a ? nd() : (o = (r = n.initialState) == null ? void 0 : r.rowPinning) != null ? o : nd());
    }, n.getIsSomeRowsPinned = (a) => {
      var o;
      const r = n.getState().rowPinning;
      if (!a) {
        var s, f;
        return !!((s = r.top) != null && s.length || (f = r.bottom) != null && f.length);
      }
      return !!((o = r[a]) != null && o.length);
    }, n._getPinnedRows = (a, o, r) => {
      var s;
      return ((s = n.options.keepPinnedRows) == null || s ? (
        //get all rows that are pinned even if they would not be otherwise visible
        //account for expanded parent rows, but not pagination or filtering
        (o ?? []).map((d) => {
          const p = n.getRow(d, !0);
          return p.getIsAllParentsExpanded() ? p : null;
        })
      ) : (
        //else get only visible rows that are pinned
        (o ?? []).map((d) => a.find((p) => p.id === d))
      )).filter(Boolean).map((d) => ({
        ...d,
        position: r
      }));
    }, n.getTopRows = me(() => [n.getRowModel().rows, n.getState().rowPinning.top], (a, o) => n._getPinnedRows(a, o, "top"), he(n.options, "debugRows")), n.getBottomRows = me(() => [n.getRowModel().rows, n.getState().rowPinning.bottom], (a, o) => n._getPinnedRows(a, o, "bottom"), he(n.options, "debugRows")), n.getCenterRows = me(() => [n.getRowModel().rows, n.getState().rowPinning.top, n.getState().rowPinning.bottom], (a, o, r) => {
      const s = /* @__PURE__ */ new Set([...o ?? [], ...r ?? []]);
      return a.filter((f) => !s.has(f.id));
    }, he(n.options, "debugRows"));
  }
}, n_ = {
  getInitialState: (n) => ({
    rowSelection: {},
    ...n
  }),
  getDefaultOptions: (n) => ({
    onRowSelectionChange: Wt("rowSelection", n),
    enableRowSelection: !0,
    enableMultiRowSelection: !0,
    enableSubRowSelection: !0
    // enableGroupingRowSelection: false,
    // isAdditiveSelectEvent: (e: unknown) => !!e.metaKey,
    // isInclusiveSelectEvent: (e: unknown) => !!e.shiftKey,
  }),
  createTable: (n) => {
    n.setRowSelection = (a) => n.options.onRowSelectionChange == null ? void 0 : n.options.onRowSelectionChange(a), n.resetRowSelection = (a) => {
      var o;
      return n.setRowSelection(a ? {} : (o = n.initialState.rowSelection) != null ? o : {});
    }, n.toggleAllRowsSelected = (a) => {
      n.setRowSelection((o) => {
        a = typeof a < "u" ? a : !n.getIsAllRowsSelected();
        const r = {
          ...o
        }, s = n.getPreGroupedRowModel().flatRows;
        return a ? s.forEach((f) => {
          f.getCanSelect() && (r[f.id] = !0);
        }) : s.forEach((f) => {
          delete r[f.id];
        }), r;
      });
    }, n.toggleAllPageRowsSelected = (a) => n.setRowSelection((o) => {
      const r = typeof a < "u" ? a : !n.getIsAllPageRowsSelected(), s = {
        ...o
      };
      return n.getRowModel().rows.forEach((f) => {
        Sd(s, f.id, r, !0, n);
      }), s;
    }), n.getPreSelectedRowModel = () => n.getCoreRowModel(), n.getSelectedRowModel = me(() => [n.getState().rowSelection, n.getCoreRowModel()], (a, o) => Object.keys(a).length ? ld(n, o) : {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, he(n.options, "debugTable")), n.getFilteredSelectedRowModel = me(() => [n.getState().rowSelection, n.getFilteredRowModel()], (a, o) => Object.keys(a).length ? ld(n, o) : {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, he(n.options, "debugTable")), n.getGroupedSelectedRowModel = me(() => [n.getState().rowSelection, n.getSortedRowModel()], (a, o) => Object.keys(a).length ? ld(n, o) : {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, he(n.options, "debugTable")), n.getIsAllRowsSelected = () => {
      const a = n.getFilteredRowModel().flatRows, {
        rowSelection: o
      } = n.getState();
      let r = !!(a.length && Object.keys(o).length);
      return r && a.some((s) => s.getCanSelect() && !o[s.id]) && (r = !1), r;
    }, n.getIsAllPageRowsSelected = () => {
      const a = n.getPaginationRowModel().flatRows.filter((s) => s.getCanSelect()), {
        rowSelection: o
      } = n.getState();
      let r = !!a.length;
      return r && a.some((s) => !o[s.id]) && (r = !1), r;
    }, n.getIsSomeRowsSelected = () => {
      var a;
      const o = Object.keys((a = n.getState().rowSelection) != null ? a : {}).length;
      return o > 0 && o < n.getFilteredRowModel().flatRows.length;
    }, n.getIsSomePageRowsSelected = () => {
      const a = n.getPaginationRowModel().flatRows;
      return n.getIsAllPageRowsSelected() ? !1 : a.filter((o) => o.getCanSelect()).some((o) => o.getIsSelected() || o.getIsSomeSelected());
    }, n.getToggleAllRowsSelectedHandler = () => (a) => {
      n.toggleAllRowsSelected(a.target.checked);
    }, n.getToggleAllPageRowsSelectedHandler = () => (a) => {
      n.toggleAllPageRowsSelected(a.target.checked);
    };
  },
  createRow: (n, a) => {
    n.toggleSelected = (o, r) => {
      const s = n.getIsSelected();
      a.setRowSelection((f) => {
        var d;
        if (o = typeof o < "u" ? o : !s, n.getCanSelect() && s === o)
          return f;
        const p = {
          ...f
        };
        return Sd(p, n.id, o, (d = r == null ? void 0 : r.selectChildren) != null ? d : !0, a), p;
      });
    }, n.getIsSelected = () => {
      const {
        rowSelection: o
      } = a.getState();
      return qd(n, o);
    }, n.getIsSomeSelected = () => {
      const {
        rowSelection: o
      } = a.getState();
      return xd(n, o) === "some";
    }, n.getIsAllSubRowsSelected = () => {
      const {
        rowSelection: o
      } = a.getState();
      return xd(n, o) === "all";
    }, n.getCanSelect = () => {
      var o;
      return typeof a.options.enableRowSelection == "function" ? a.options.enableRowSelection(n) : (o = a.options.enableRowSelection) != null ? o : !0;
    }, n.getCanSelectSubRows = () => {
      var o;
      return typeof a.options.enableSubRowSelection == "function" ? a.options.enableSubRowSelection(n) : (o = a.options.enableSubRowSelection) != null ? o : !0;
    }, n.getCanMultiSelect = () => {
      var o;
      return typeof a.options.enableMultiRowSelection == "function" ? a.options.enableMultiRowSelection(n) : (o = a.options.enableMultiRowSelection) != null ? o : !0;
    }, n.getToggleSelectedHandler = () => {
      const o = n.getCanSelect();
      return (r) => {
        var s;
        o && n.toggleSelected((s = r.target) == null ? void 0 : s.checked);
      };
    };
  }
}, Sd = (n, a, o, r, s) => {
  var f;
  const d = s.getRow(a, !0);
  o ? (d.getCanMultiSelect() || Object.keys(n).forEach((p) => delete n[p]), d.getCanSelect() && (n[a] = !0)) : delete n[a], r && (f = d.subRows) != null && f.length && d.getCanSelectSubRows() && d.subRows.forEach((p) => Sd(n, p.id, o, r, s));
};
function ld(n, a) {
  const o = n.getState().rowSelection, r = [], s = {}, f = function(d, p) {
    return d.map((m) => {
      var v;
      const C = qd(m, o);
      if (C && (r.push(m), s[m.id] = m), (v = m.subRows) != null && v.length && (m = {
        ...m,
        subRows: f(m.subRows)
      }), C)
        return m;
    }).filter(Boolean);
  };
  return {
    rows: f(a.rows),
    flatRows: r,
    rowsById: s
  };
}
function qd(n, a) {
  var o;
  return (o = a[n.id]) != null ? o : !1;
}
function xd(n, a, o) {
  var r;
  if (!((r = n.subRows) != null && r.length)) return !1;
  let s = !0, f = !1;
  return n.subRows.forEach((d) => {
    if (!(f && !s) && (d.getCanSelect() && (qd(d, a) ? f = !0 : s = !1), d.subRows && d.subRows.length)) {
      const p = xd(d, a);
      p === "all" ? f = !0 : (p === "some" && (f = !0), s = !1);
    }
  }), s ? "all" : f ? "some" : !1;
}
const bd = /([0-9]+)/gm, l_ = (n, a, o) => o0(Ql(n.getValue(o)).toLowerCase(), Ql(a.getValue(o)).toLowerCase()), i_ = (n, a, o) => o0(Ql(n.getValue(o)), Ql(a.getValue(o))), a_ = (n, a, o) => Gd(Ql(n.getValue(o)).toLowerCase(), Ql(a.getValue(o)).toLowerCase()), o_ = (n, a, o) => Gd(Ql(n.getValue(o)), Ql(a.getValue(o))), r_ = (n, a, o) => {
  const r = n.getValue(o), s = a.getValue(o);
  return r > s ? 1 : r < s ? -1 : 0;
}, u_ = (n, a, o) => Gd(n.getValue(o), a.getValue(o));
function Gd(n, a) {
  return n === a ? 0 : n > a ? 1 : -1;
}
function Ql(n) {
  return typeof n == "number" ? isNaN(n) || n === 1 / 0 || n === -1 / 0 ? "" : String(n) : typeof n == "string" ? n : "";
}
function o0(n, a) {
  const o = n.split(bd).filter(Boolean), r = a.split(bd).filter(Boolean);
  for (; o.length && r.length; ) {
    const s = o.shift(), f = r.shift(), d = parseInt(s, 10), p = parseInt(f, 10), m = [d, p].sort();
    if (isNaN(m[0])) {
      if (s > f)
        return 1;
      if (f > s)
        return -1;
      continue;
    }
    if (isNaN(m[1]))
      return isNaN(d) ? -1 : 1;
    if (d > p)
      return 1;
    if (p > d)
      return -1;
  }
  return o.length - r.length;
}
const jo = {
  alphanumeric: l_,
  alphanumericCaseSensitive: i_,
  text: a_,
  textCaseSensitive: o_,
  datetime: r_,
  basic: u_
}, c_ = {
  getInitialState: (n) => ({
    sorting: [],
    ...n
  }),
  getDefaultColumnDef: () => ({
    sortingFn: "auto",
    sortUndefined: 1
  }),
  getDefaultOptions: (n) => ({
    onSortingChange: Wt("sorting", n),
    isMultiSortEvent: (a) => a.shiftKey
  }),
  createColumn: (n, a) => {
    n.getAutoSortingFn = () => {
      const o = a.getFilteredRowModel().flatRows.slice(10);
      let r = !1;
      for (const s of o) {
        const f = s == null ? void 0 : s.getValue(n.id);
        if (Object.prototype.toString.call(f) === "[object Date]")
          return jo.datetime;
        if (typeof f == "string" && (r = !0, f.split(bd).length > 1))
          return jo.alphanumeric;
      }
      return r ? jo.text : jo.basic;
    }, n.getAutoSortDir = () => {
      const o = a.getFilteredRowModel().flatRows[0];
      return typeof (o == null ? void 0 : o.getValue(n.id)) == "string" ? "asc" : "desc";
    }, n.getSortingFn = () => {
      var o, r;
      if (!n)
        throw new Error();
      return $u(n.columnDef.sortingFn) ? n.columnDef.sortingFn : n.columnDef.sortingFn === "auto" ? n.getAutoSortingFn() : (o = (r = a.options.sortingFns) == null ? void 0 : r[n.columnDef.sortingFn]) != null ? o : jo[n.columnDef.sortingFn];
    }, n.toggleSorting = (o, r) => {
      const s = n.getNextSortingOrder(), f = typeof o < "u" && o !== null;
      a.setSorting((d) => {
        const p = d == null ? void 0 : d.find((_) => _.id === n.id), m = d == null ? void 0 : d.findIndex((_) => _.id === n.id);
        let v = [], C, h = f ? o : s === "desc";
        if (d != null && d.length && n.getCanMultiSort() && r ? p ? C = "toggle" : C = "add" : d != null && d.length && m !== d.length - 1 ? C = "replace" : p ? C = "toggle" : C = "replace", C === "toggle" && (f || s || (C = "remove")), C === "add") {
          var y;
          v = [...d, {
            id: n.id,
            desc: h
          }], v.splice(0, v.length - ((y = a.options.maxMultiSortColCount) != null ? y : Number.MAX_SAFE_INTEGER));
        } else C === "toggle" ? v = d.map((_) => _.id === n.id ? {
          ..._,
          desc: h
        } : _) : C === "remove" ? v = d.filter((_) => _.id !== n.id) : v = [{
          id: n.id,
          desc: h
        }];
        return v;
      });
    }, n.getFirstSortDir = () => {
      var o, r;
      return ((o = (r = n.columnDef.sortDescFirst) != null ? r : a.options.sortDescFirst) != null ? o : n.getAutoSortDir() === "desc") ? "desc" : "asc";
    }, n.getNextSortingOrder = (o) => {
      var r, s;
      const f = n.getFirstSortDir(), d = n.getIsSorted();
      return d ? d !== f && ((r = a.options.enableSortingRemoval) == null || r) && // If enableSortRemove, enable in general
      (!(o && (s = a.options.enableMultiRemove) != null) || s) ? !1 : d === "desc" ? "asc" : "desc" : f;
    }, n.getCanSort = () => {
      var o, r;
      return ((o = n.columnDef.enableSorting) != null ? o : !0) && ((r = a.options.enableSorting) != null ? r : !0) && !!n.accessorFn;
    }, n.getCanMultiSort = () => {
      var o, r;
      return (o = (r = n.columnDef.enableMultiSort) != null ? r : a.options.enableMultiSort) != null ? o : !!n.accessorFn;
    }, n.getIsSorted = () => {
      var o;
      const r = (o = a.getState().sorting) == null ? void 0 : o.find((s) => s.id === n.id);
      return r ? r.desc ? "desc" : "asc" : !1;
    }, n.getSortIndex = () => {
      var o, r;
      return (o = (r = a.getState().sorting) == null ? void 0 : r.findIndex((s) => s.id === n.id)) != null ? o : -1;
    }, n.clearSorting = () => {
      a.setSorting((o) => o != null && o.length ? o.filter((r) => r.id !== n.id) : []);
    }, n.getToggleSortingHandler = () => {
      const o = n.getCanSort();
      return (r) => {
        o && (r.persist == null || r.persist(), n.toggleSorting == null || n.toggleSorting(void 0, n.getCanMultiSort() ? a.options.isMultiSortEvent == null ? void 0 : a.options.isMultiSortEvent(r) : !1));
      };
    };
  },
  createTable: (n) => {
    n.setSorting = (a) => n.options.onSortingChange == null ? void 0 : n.options.onSortingChange(a), n.resetSorting = (a) => {
      var o, r;
      n.setSorting(a ? [] : (o = (r = n.initialState) == null ? void 0 : r.sorting) != null ? o : []);
    }, n.getPreSortedRowModel = () => n.getGroupedRowModel(), n.getSortedRowModel = () => (!n._getSortedRowModel && n.options.getSortedRowModel && (n._getSortedRowModel = n.options.getSortedRowModel(n)), n.options.manualSorting || !n._getSortedRowModel ? n.getPreSortedRowModel() : n._getSortedRowModel());
  }
}, s_ = [
  DC,
  ZC,
  FC,
  XC,
  NC,
  zC,
  KC,
  //depends on ColumnFaceting
  JC,
  //depends on ColumnFiltering
  c_,
  GC,
  //depends on RowSorting
  WC,
  e_,
  t_,
  n_,
  $C
];
function f_(n) {
  var a, o;
  const r = [...s_, ...(a = n._features) != null ? a : []];
  let s = {
    _features: r
  };
  const f = s._features.reduce((y, _) => Object.assign(y, _.getDefaultOptions == null ? void 0 : _.getDefaultOptions(s)), {}), d = (y) => s.options.mergeOptions ? s.options.mergeOptions(f, y) : {
    ...f,
    ...y
  };
  let m = {
    ...{},
    ...(o = n.initialState) != null ? o : {}
  };
  s._features.forEach((y) => {
    var _;
    m = (_ = y.getInitialState == null ? void 0 : y.getInitialState(m)) != null ? _ : m;
  });
  const v = [];
  let C = !1;
  const h = {
    _features: r,
    options: {
      ...f,
      ...n
    },
    initialState: m,
    _queue: (y) => {
      v.push(y), C || (C = !0, Promise.resolve().then(() => {
        for (; v.length; )
          v.shift()();
        C = !1;
      }).catch((_) => setTimeout(() => {
        throw _;
      })));
    },
    reset: () => {
      s.setState(s.initialState);
    },
    setOptions: (y) => {
      const _ = kl(y, s.options);
      s.options = d(_);
    },
    getState: () => s.options.state,
    setState: (y) => {
      s.options.onStateChange == null || s.options.onStateChange(y);
    },
    _getRowId: (y, _, w) => {
      var E;
      return (E = s.options.getRowId == null ? void 0 : s.options.getRowId(y, _, w)) != null ? E : `${w ? [w.id, _].join(".") : _}`;
    },
    getCoreRowModel: () => (s._getCoreRowModel || (s._getCoreRowModel = s.options.getCoreRowModel(s)), s._getCoreRowModel()),
    // The final calls start at the bottom of the model,
    // expanded rows, which then work their way up
    getRowModel: () => s.getPaginationRowModel(),
    //in next version, we should just pass in the row model as the optional 2nd arg
    getRow: (y, _) => {
      let w = (_ ? s.getPrePaginationRowModel() : s.getRowModel()).rowsById[y];
      if (!w && (w = s.getCoreRowModel().rowsById[y], !w))
        throw new Error();
      return w;
    },
    _getDefaultColumnDef: me(() => [s.options.defaultColumn], (y) => {
      var _;
      return y = (_ = y) != null ? _ : {}, {
        header: (w) => {
          const E = w.header.column.columnDef;
          return E.accessorKey ? E.accessorKey : E.accessorFn ? E.id : null;
        },
        // footer: props => props.header.column.id,
        cell: (w) => {
          var E, R;
          return (E = (R = w.renderValue()) == null || R.toString == null ? void 0 : R.toString()) != null ? E : null;
        },
        ...s._features.reduce((w, E) => Object.assign(w, E.getDefaultColumnDef == null ? void 0 : E.getDefaultColumnDef()), {}),
        ...y
      };
    }, he(n, "debugColumns")),
    _getColumnDefs: () => s.options.columns,
    getAllColumns: me(() => [s._getColumnDefs()], (y) => {
      const _ = function(w, E, R) {
        return R === void 0 && (R = 0), w.map((O) => {
          const L = AC(s, O, R, E), N = O;
          return L.columns = N.columns ? _(N.columns, L, R + 1) : [], L;
        });
      };
      return _(y);
    }, he(n, "debugColumns")),
    getAllFlatColumns: me(() => [s.getAllColumns()], (y) => y.flatMap((_) => _.getFlatColumns()), he(n, "debugColumns")),
    _getAllFlatColumnsById: me(() => [s.getAllFlatColumns()], (y) => y.reduce((_, w) => (_[w.id] = w, _), {}), he(n, "debugColumns")),
    getAllLeafColumns: me(() => [s.getAllColumns(), s._getOrderColumnsFn()], (y, _) => {
      let w = y.flatMap((E) => E.getLeafColumns());
      return _(w);
    }, he(n, "debugColumns")),
    getColumn: (y) => s._getAllFlatColumnsById()[y]
  };
  Object.assign(s, h);
  for (let y = 0; y < s._features.length; y++) {
    const _ = s._features[y];
    _ == null || _.createTable == null || _.createTable(s);
  }
  return s;
}
function Yd() {
  return (n) => me(() => [n.options.data], (a) => {
    const o = {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, r = function(s, f, d) {
      f === void 0 && (f = 0);
      const p = [];
      for (let v = 0; v < s.length; v++) {
        const C = MC(n, n._getRowId(s[v], v, d), s[v], v, f, void 0, d == null ? void 0 : d.id);
        if (o.flatRows.push(C), o.rowsById[C.id] = C, p.push(C), n.options.getSubRows) {
          var m;
          C.originalSubRows = n.options.getSubRows(s[v], v), (m = C.originalSubRows) != null && m.length && (C.subRows = r(C.originalSubRows, f + 1, C));
        }
      }
      return p;
    };
    return o.rows = r(a), o;
  }, he(n.options, "debugTable", "getRowModel", () => n._autoResetPageIndex()));
}
/**
   * react-table
   *
   * Copyright (c) TanStack
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE.md file in the root directory of this source tree.
   *
   * @license MIT
   */
function Bu(n, a) {
  return n ? d_(n) ? /* @__PURE__ */ x.createElement(n, a) : n : null;
}
function d_(n) {
  return g_(n) || typeof n == "function" || p_(n);
}
function g_(n) {
  return typeof n == "function" && (() => {
    const a = Object.getPrototypeOf(n);
    return a.prototype && a.prototype.isReactComponent;
  })();
}
function p_(n) {
  return typeof n == "object" && typeof n.$$typeof == "symbol" && ["react.memo", "react.forward_ref"].includes(n.$$typeof.description);
}
function Fd(n) {
  const a = {
    state: {},
    // Dummy state
    onStateChange: () => {
    },
    // noop
    renderFallbackValue: null,
    ...n
  }, [o] = x.useState(() => ({
    current: f_(a)
  })), [r, s] = x.useState(() => o.current.initialState);
  return o.current.setOptions((f) => ({
    ...f,
    ...n,
    state: {
      ...r,
      ...n.state
    },
    // Similarly, we'll maintain both our internal state and any user-provided
    // state.
    onStateChange: (d) => {
      s(d), n.onStateChange == null || n.onStateChange(d);
    }
  })), o.current;
}
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const m_ = (n) => n.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), r0 = (...n) => n.filter((a, o, r) => !!a && a.trim() !== "" && r.indexOf(a) === o).join(" ").trim();
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var h_ = {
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
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const v_ = x.forwardRef(
  ({
    color: n = "currentColor",
    size: a = 24,
    strokeWidth: o = 2,
    absoluteStrokeWidth: r,
    className: s = "",
    children: f,
    iconNode: d,
    ...p
  }, m) => x.createElement(
    "svg",
    {
      ref: m,
      ...h_,
      width: a,
      height: a,
      stroke: n,
      strokeWidth: r ? Number(o) * 24 / Number(a) : o,
      className: r0("lucide", s),
      ...p
    },
    [
      ...d.map(([v, C]) => x.createElement(v, C)),
      ...Array.isArray(f) ? f : [f]
    ]
  )
);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Cn = (n, a) => {
  const o = x.forwardRef(
    ({ className: r, ...s }, f) => x.createElement(v_, {
      ref: f,
      iconNode: a,
      className: r0(`lucide-${m_(n)}`, r),
      ...s
    })
  );
  return o.displayName = `${n}`, o;
};
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const u0 = Cn("Check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const y_ = Cn("ChevronDown", [
  ["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const c0 = Cn("ChevronRight", [
  ["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const S_ = Cn("Columns3", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M9 3v18", key: "fh3hqa" }],
  ["path", { d: "M15 3v18", key: "14nvp0" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const x_ = Cn("Database", [
  ["ellipse", { cx: "12", cy: "5", rx: "9", ry: "3", key: "msslwz" }],
  ["path", { d: "M3 5V19A9 3 0 0 0 21 19V5", key: "1wlel7" }],
  ["path", { d: "M3 12A9 3 0 0 0 21 12", key: "mv7ke4" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const b_ = Cn("Pencil", [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ],
  ["path", { d: "m15 5 4 4", key: "1mk7zo" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const C_ = Cn("Plus", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __ = Cn("RefreshCw", [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const w_ = Cn("ShieldCheck", [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const E_ = Cn("SlidersHorizontal", [
  ["line", { x1: "21", x2: "14", y1: "4", y2: "4", key: "obuewd" }],
  ["line", { x1: "10", x2: "3", y1: "4", y2: "4", key: "1q6298" }],
  ["line", { x1: "21", x2: "12", y1: "12", y2: "12", key: "1iu8h1" }],
  ["line", { x1: "8", x2: "3", y1: "12", y2: "12", key: "ntss68" }],
  ["line", { x1: "21", x2: "16", y1: "20", y2: "20", key: "14d8ph" }],
  ["line", { x1: "12", x2: "3", y1: "20", y2: "20", key: "m0wm8r" }],
  ["line", { x1: "14", x2: "14", y1: "2", y2: "6", key: "14e1ph" }],
  ["line", { x1: "8", x2: "8", y1: "10", y2: "14", key: "1i6ji0" }],
  ["line", { x1: "16", x2: "16", y1: "18", y2: "22", key: "1lctlv" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const s0 = Cn("X", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]), Xd = "praxis-llm-usage", f0 = {
  own: "usage.own.read",
  tenant: "usage.tenant.read"
}, Cd = {
  policyManage: "usage.policy.manage",
  creditAdjust: "usage.credit.adjust"
};
function d0(n) {
  if (!n || typeof n.locale != "string" || typeof n.hasCapability != "function" || typeof n.request != "function")
    throw new TypeError("Praxis Usage host contract is invalid");
}
class Vt extends Error {
  constructor(a, o) {
    super(o), this.status = a, this.code = o, this.name = "ApiFailure";
  }
}
const kd = "/api/usage-management/v1", R_ = /^[A-Za-z0-9][A-Za-z0-9_.:/-]{0,255}$/, Qu = /^[A-Za-z0-9_-]{1,2048}$/, g0 = 200;
async function T_(n, a, o, r) {
  const s = await $d(n, a, "overview", o, void 0, r);
  return H_(await za(s), a, o);
}
async function O_(n, a, o, r, s) {
  const f = await $d(n, a, "invocations", o, r, s);
  return L_(await za(f), a);
}
async function A_(n, a, o, r, s) {
  const f = await $d(n, a, "ledger", o, r, s);
  return V_(await za(f), a);
}
async function D_(n, a, o) {
  if (a !== void 0 && !Qu.test(a)) throw new Vt(400, "invalid_query");
  const r = new URLSearchParams({ limit: "100" });
  a && r.set("cursor", a);
  const s = await n.request({
    audience: Xd,
    path: `${kd}/tenant/policies?${r.toString()}`,
    init: { method: "GET", headers: { Accept: "application/json" }, signal: o }
  });
  return U_(await za(s));
}
function M_(n, a, o) {
  return p0(n, "/tenant/policies/create", a.policyId, {
    policy_id: a.policyId,
    scope_type: a.scopeType,
    subject_id: a.scopeType === "user" ? a.subjectId : "",
    period: a.period,
    base_credit_units: a.baseCreditUnits
  }, o);
}
function N_(n, a, o) {
  return p0(n, "/tenant/policies/update", `${a.policyId}:revision:${a.expectedRevision}`, {
    policy_id: a.policyId,
    base_credit_units: a.baseCreditUnits,
    status: a.status
  }, o, a.expectedRevision);
}
async function z_(n, a, o) {
  const r = await m0(n, "/tenant/credit-adjustments", a.adjustmentId, {
    adjustment_id: a.adjustmentId,
    policy_id: a.policyId,
    credit_delta_units: a.creditDeltaUnits,
    reason: a.reason
  }, o);
  await za(r);
}
function $d(n, a, o, r, s, f) {
  if (q_(r), s !== void 0 && !Qu.test(s)) throw new Vt(400, "invalid_query");
  const d = new URLSearchParams({ from_ms: String(r.fromMs), to_ms: String(r.toMs) });
  o !== "overview" && (d.set("limit", "50"), s && d.set("cursor", s));
  const p = a === "own" ? "me" : "tenant";
  return n.request({
    audience: Xd,
    path: `${kd}/${p}/${o}?${d.toString()}`,
    init: { method: "GET", headers: { Accept: "application/json" }, signal: f }
  });
}
async function p0(n, a, o, r, s, f) {
  const d = await m0(n, a, o, r, s, f), p = await za(d), m = j_(d), v = h0(p, !0);
  return v.revision !== m && Jt(), v;
}
function m0(n, a, o, r, s, f) {
  if (!Da(o) || f !== void 0 && !x0(f)) throw new Vt(400, "invalid_request");
  return n.request({
    audience: Xd,
    path: `${kd}${a}`,
    init: {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        "Idempotency-Key": o,
        ...f === void 0 ? {} : { "If-Match": `"${f}"` }
      },
      body: JSON.stringify(r),
      signal: s
    }
  });
}
function j_(n) {
  const a = n.headers.get("ETag");
  (a === null || !/^"[1-9][0-9]*"$/.test(a)) && Jt();
  const o = a.slice(1, -1), r = Number(o);
  return (!x0(r) || String(r) !== o) && Jt(), r;
}
function U_(n) {
  return (!Bn(n) || !(gn(n, ["items"]) || gn(n, ["items", "next_cursor"])) || !Array.isArray(n.items) || n.items.length > g0 || "next_cursor" in n && (typeof n.next_cursor != "string" || !Qu.test(n.next_cursor))) && Jt(), {
    items: n.items.map((a) => h0(a, !1)),
    ...typeof n.next_cursor == "string" ? { nextCursor: n.next_cursor } : {}
  };
}
function h0(n, a) {
  Bn(n) || Jt();
  const o = ["policy_id", "scope_type", ...n.scope_type === "user" ? ["subject_id"] : [], "period", "base_credit_units", "status", "revision", ...a ? ["replayed"] : []];
  return (!gn(n, o) || !Da(n.policy_id) || n.scope_type !== "tenant" && n.scope_type !== "user" || n.scope_type === "user" && !Da(n.subject_id) || n.period !== "daily" && n.period !== "monthly" || !Vn(n.base_credit_units) || n.base_credit_units < 1 || n.status !== "active" && n.status !== "disabled" || !Vn(n.revision) || n.revision < 1 || a && typeof n.replayed != "boolean") && Jt(), {
    policyId: n.policy_id,
    scopeType: n.scope_type,
    ...n.scope_type === "user" ? { subjectId: n.subject_id } : {},
    period: n.period,
    baseCreditUnits: n.base_credit_units,
    status: n.status,
    revision: n.revision
  };
}
function H_(n, a, o) {
  (!Bn(n) || !gn(n, ["scope", "from_ms", "to_ms", "balance", "usage"]) || n.scope !== a || n.from_ms !== o.fromMs || n.to_ms !== o.toMs || !Bn(n.balance) || !Bn(n.usage) || !gn(n.balance, ["account_count", "base_credit_units", "adjusted_credit_units", "available_credit_units", "consumed_credit_units", "remaining_credit_units"])) && Jt();
  const r = a === "tenant" ? ["invocation_count", "input_tokens", "output_tokens", "cache_read_tokens", "cache_write_tokens", "charged_credit_units", "provider_cost_micros"] : ["invocation_count", "input_tokens", "output_tokens", "cache_read_tokens", "cache_write_tokens", "charged_credit_units"];
  gn(n.usage, r) || Jt();
  const s = [
    n.balance.account_count,
    n.balance.base_credit_units,
    n.balance.adjusted_credit_units,
    n.balance.available_credit_units,
    n.balance.consumed_credit_units,
    n.balance.remaining_credit_units
  ], f = [
    n.usage.invocation_count,
    n.usage.input_tokens,
    n.usage.output_tokens,
    n.usage.cache_read_tokens,
    n.usage.cache_write_tokens,
    n.usage.charged_credit_units
  ];
  return (!s.every(Vn) || !f.every(Vn) || !Number.isSafeInteger(f.map(Number).reduce((d, p) => d + p, 0)) || a === "tenant" && !Vn(n.usage.provider_cost_micros)) && Jt(), {
    scope: a,
    range: o,
    balance: {
      accountCount: n.balance.account_count,
      baseCreditUnits: n.balance.base_credit_units,
      adjustedCreditUnits: n.balance.adjusted_credit_units,
      availableCreditUnits: n.balance.available_credit_units,
      consumedCreditUnits: n.balance.consumed_credit_units,
      remainingCreditUnits: n.balance.remaining_credit_units
    },
    usage: {
      invocationCount: n.usage.invocation_count,
      inputTokens: n.usage.input_tokens,
      outputTokens: n.usage.output_tokens,
      cacheReadTokens: n.usage.cache_read_tokens,
      cacheWriteTokens: n.usage.cache_write_tokens,
      chargedCreditUnits: n.usage.charged_credit_units,
      ...a === "tenant" ? { providerCostMicros: n.usage.provider_cost_micros } : {}
    }
  };
}
function L_(n, a) {
  const o = v0(n, a);
  return { items: o.items.map((r) => B_(r, a)), ...o.nextCursor ? { nextCursor: o.nextCursor } : {} };
}
function V_(n, a) {
  const o = v0(n, a);
  return { items: o.items.map(I_), ...o.nextCursor ? { nextCursor: o.nextCursor } : {} };
}
function B_(n, a) {
  Bn(n) || Jt();
  const o = [
    "invocation_id",
    "request_id",
    ...a === "tenant" ? ["user_id"] : [],
    "route_key",
    "protocol",
    "provider",
    "provider_model",
    "outcome",
    "reached_provider",
    "usage_source",
    "usage_trusted",
    "tokens",
    "charged_credit_units",
    ...a === "tenant" ? ["provider_cost_micros"] : [],
    "occurred_at_ms",
    "recorded_at_ms"
  ];
  return (!gn(n, o) || !Bn(n.tokens) || !gn(n.tokens, ["input", "output", "cache_read", "cache_write"]) || ![n.invocation_id, n.request_id, n.route_key, n.protocol, n.provider, n.provider_model, n.outcome, n.usage_source].every(Da) || a === "tenant" && !Da(n.user_id) || typeof n.reached_provider != "boolean" || typeof n.usage_trusted != "boolean" || ![n.tokens.input, n.tokens.output, n.tokens.cache_read, n.tokens.cache_write, n.charged_credit_units].every(Vn) || !Number.isSafeInteger([n.tokens.input, n.tokens.output, n.tokens.cache_read, n.tokens.cache_write].map(Number).reduce((r, s) => r + s, 0)) || a === "tenant" && !Vn(n.provider_cost_micros) || !Vo(n.occurred_at_ms) || !Vo(n.recorded_at_ms)) && Jt(), {
    invocationId: n.invocation_id,
    requestId: n.request_id,
    ...a === "tenant" ? { userId: n.user_id } : {},
    routeKey: n.route_key,
    protocol: n.protocol,
    provider: n.provider,
    providerModel: n.provider_model,
    outcome: n.outcome,
    reachedProvider: n.reached_provider,
    usageSource: n.usage_source,
    usageTrusted: n.usage_trusted,
    tokens: {
      input: n.tokens.input,
      output: n.tokens.output,
      cacheRead: n.tokens.cache_read,
      cacheWrite: n.tokens.cache_write
    },
    chargedCreditUnits: n.charged_credit_units,
    ...a === "tenant" ? { providerCostMicros: n.provider_cost_micros } : {},
    occurredAtMs: n.occurred_at_ms,
    recordedAtMs: n.recorded_at_ms
  };
}
function I_(n) {
  return (!Bn(n) || !gn(n, [
    "entry_id",
    "account_id",
    "reference_id",
    "entry_type",
    "credit_delta_units",
    "consumed_after_units",
    "remaining_after_units",
    "created_at_ms"
  ]) || ![n.entry_id, n.account_id, n.reference_id, n.entry_type].every(Da) || !_d(n.credit_delta_units) || !Vn(n.consumed_after_units) || !_d(n.remaining_after_units) || !Vo(n.created_at_ms)) && Jt(), {
    entryId: n.entry_id,
    accountId: n.account_id,
    referenceId: n.reference_id,
    entryType: n.entry_type,
    creditDeltaUnits: n.credit_delta_units,
    consumedAfterUnits: n.consumed_after_units,
    remainingAfterUnits: n.remaining_after_units,
    createdAtMs: n.created_at_ms
  };
}
function v0(n, a) {
  return (!Bn(n) || !(gn(n, ["scope", "items"]) || gn(n, ["scope", "items", "next_cursor"])) || n.scope !== a || !Array.isArray(n.items) || n.items.length > g0 || "next_cursor" in n && (typeof n.next_cursor != "string" || !Qu.test(n.next_cursor))) && Jt(), { items: n.items, ...typeof n.next_cursor == "string" ? { nextCursor: n.next_cursor } : {} };
}
async function za(n) {
  if (!n.ok) throw await P_(n);
  if (S0(n) !== "application/json") throw new Vt(502, "invalid_response");
  const a = await y0(n, 256 * 1024);
  try {
    return JSON.parse(a);
  } catch {
    throw new Vt(502, "invalid_response");
  }
}
async function P_(n) {
  let a = "request_failed";
  try {
    if (S0(n) === "application/json") {
      const o = JSON.parse(await y0(n, 8192));
      Bn(o) && gn(o, ["code"]) && G_(o.code) && (a = o.code);
    }
  } catch {
  }
  return new Vt(n.status, a);
}
async function y0(n, a) {
  const o = Number(n.headers.get("Content-Length"));
  if (Number.isFinite(o) && o > a) throw new Vt(502, "response_too_large");
  if (!n.body) return "";
  const r = n.body.getReader(), s = new TextDecoder();
  let f = 0, d = "";
  for (; ; ) {
    const { done: p, value: m } = await r.read();
    if (p) break;
    if (f += m.byteLength, f > a)
      throw await r.cancel(), new Vt(502, "response_too_large");
    d += s.decode(m, { stream: !0 });
  }
  return d + s.decode();
}
function S0(n) {
  var a, o;
  return ((o = (a = n.headers.get("Content-Type")) == null ? void 0 : a.split(";", 1)[0]) == null ? void 0 : o.trim().toLowerCase()) ?? "";
}
function q_(n) {
  if (!Vo(n.fromMs) || !Vo(n.toMs) || n.toMs <= n.fromMs || n.toMs - n.fromMs > 316224e5)
    throw new Vt(400, "invalid_query");
}
function gn(n, a) {
  return Object.keys(n).length === a.length && a.every((r) => Object.prototype.hasOwnProperty.call(n, r));
}
function Da(n) {
  return typeof n == "string" && R_.test(n);
}
function G_(n) {
  return typeof n == "string" && /^[a-z][a-z0-9_.:-]{0,127}$/.test(n);
}
function _d(n) {
  return typeof n == "number" && Number.isSafeInteger(n);
}
function Vn(n) {
  return _d(n) && n >= 0;
}
function x0(n) {
  return Vn(n) && n > 0;
}
function Vo(n) {
  return Vn(n) && n > 0;
}
function Bn(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function Jt() {
  throw new Vt(502, "invalid_response");
}
var Y_ = Object.defineProperty, Qd = (n, a) => Y_(n, "name", { value: a, configurable: !0 });
function wd(n, a) {
  if (typeof n == "function")
    return n(a);
  n != null && (n.current = a);
}
Qd(wd, "setRef");
function b0(...n) {
  return (a) => {
    let o = !1;
    const r = n.map((s) => {
      const f = wd(s, a);
      return !o && typeof f == "function" && (o = !0), f;
    });
    if (o)
      return () => {
        for (let s = 0; s < r.length; s++) {
          const f = r[s];
          typeof f == "function" ? f() : wd(n[s], null);
        }
      };
  };
}
Qd(b0, "composeRefs");
function Xe(...n) {
  return x.useCallback(b0(...n), n);
}
Qd(Xe, "useComposedRefs");
var F_ = Object.defineProperty, fn = (n, a) => F_(n, "name", { value: a, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function X_(n, a) {
  const o = x.createContext(a);
  o.displayName = n + "Context";
  const r = /* @__PURE__ */ fn((f) => {
    const { children: d, ...p } = f, m = x.useMemo(() => p, Object.values(p));
    return /* @__PURE__ */ b.jsx(o.Provider, { value: m, children: d });
  }, "Provider");
  r.displayName = n + "Provider";
  function s(f, d = {}) {
    const { optional: p = !1 } = d, m = x.useContext(o);
    if (m) return m;
    if (a !== void 0) return a;
    if (!p)
      throw new Error(`\`${f}\` must be used within \`${n}\``);
  }
  return fn(s, "useContext"), [r, s];
}
fn(X_, "createContext");
// @__NO_SIDE_EFFECTS__
function Wl(n, a = []) {
  let o = [];
  function r(f, d) {
    const p = x.createContext(d);
    p.displayName = f + "Context";
    const m = o.length;
    o = [...o, d];
    const v = /* @__PURE__ */ fn((h) => {
      var O;
      const { scope: y, children: _, ...w } = h, E = ((O = y == null ? void 0 : y[n]) == null ? void 0 : O[m]) || p, R = x.useMemo(() => w, Object.values(w));
      return /* @__PURE__ */ b.jsx(E.Provider, { value: R, children: _ });
    }, "Provider");
    v.displayName = f + "Provider";
    function C(h, y, _ = {}) {
      var O;
      const { optional: w = !1 } = _, E = ((O = y == null ? void 0 : y[n]) == null ? void 0 : O[m]) || p, R = x.useContext(E);
      if (R) return R;
      if (d !== void 0) return d;
      if (!w)
        throw new Error(`\`${h}\` must be used within \`${f}\``);
    }
    return fn(C, "useContext"), [v, C];
  }
  fn(r, "createContext");
  const s = /* @__PURE__ */ fn(() => {
    const f = o.map((d) => x.createContext(d));
    return /* @__PURE__ */ fn(function(p) {
      const m = (p == null ? void 0 : p[n]) || f;
      return x.useMemo(
        () => ({ [`__scope${n}`]: { ...p, [n]: m } }),
        [p, m]
      );
    }, "useScope");
  }, "createScope");
  return s.scopeName = n, [r, C0(s, ...a)];
}
fn(Wl, "createContextScope");
function C0(...n) {
  const a = n[0];
  if (n.length === 1) return a;
  const o = /* @__PURE__ */ fn(() => {
    const r = n.map((s) => ({
      useScope: s(),
      scopeName: s.scopeName
    }));
    return /* @__PURE__ */ fn(function(f) {
      const d = r.reduce((p, { useScope: m, scopeName: v }) => {
        const h = m(f)[`__scope${v}`];
        return { ...p, ...h };
      }, {});
      return x.useMemo(() => ({ [`__scope${a.scopeName}`]: d }), [d]);
    }, "useComposedScopes");
  }, "createScope");
  return o.scopeName = a.scopeName, o;
}
fn(C0, "composeContextScopes");
var _0 = !!(typeof window < "u" && window.document && window.document.createElement), k_ = Object.defineProperty, ja = (n, a) => k_(n, "name", { value: a, configurable: !0 });
function Ie(n, a, { checkForDefaultPrevented: o = !0 } = {}) {
  return /* @__PURE__ */ ja(function(s) {
    if (n == null || n(s), o === !1 || !s || !s.defaultPrevented)
      return a == null ? void 0 : a(s);
  }, "handleEvent");
}
ja(Ie, "composeEventHandlers");
function $_(n) {
  var a;
  if (!_0)
    throw new Error("Cannot access window outside of the DOM");
  return ((a = n == null ? void 0 : n.ownerDocument) == null ? void 0 : a.defaultView) ?? window;
}
ja($_, "getOwnerWindow");
function Ed(n) {
  if (!_0)
    throw new Error("Cannot access document outside of the DOM");
  return (n == null ? void 0 : n.ownerDocument) ?? document;
}
ja(Ed, "getOwnerDocument");
function w0(n, a = !1) {
  const { activeElement: o } = Ed(n);
  if (!(o != null && o.nodeName))
    return null;
  if (E0(o) && o.contentDocument)
    return w0(o.contentDocument.body, a);
  if (a) {
    const r = o.getAttribute("aria-activedescendant");
    if (r) {
      const s = Ed(o).getElementById(r);
      if (s)
        return s;
    }
  }
  return o;
}
ja(w0, "getActiveElement");
function E0(n) {
  return n.tagName === "IFRAME";
}
ja(E0, "isFrame");
var nt = globalThis != null && globalThis.document ? x.useLayoutEffect : () => {
}, Q_ = Object.defineProperty, Z_ = (n, a) => Q_(n, "name", { value: a, configurable: !0 }), my = Jl[" useEffectEvent ".trim().toString()], hy = Jl[" useInsertionEffect ".trim().toString()];
function R0(n) {
  if (typeof my == "function")
    return my(n);
  const a = x.useRef(() => {
    throw new Error("Cannot call an event handler while rendering.");
  });
  return typeof hy == "function" ? hy(() => {
    a.current = n;
  }) : nt(() => {
    a.current = n;
  }), x.useMemo(() => ((...o) => {
    var r;
    return (r = a.current) == null ? void 0 : r.call(a, ...o);
  }), []);
}
Z_(R0, "useEffectEvent");
var K_ = Object.defineProperty, Go = (n, a) => K_(n, "name", { value: a, configurable: !0 }), J_ = Jl[" useInsertionEffect ".trim().toString()] || nt;
function Ma({
  prop: n,
  defaultProp: a,
  onChange: o = /* @__PURE__ */ Go(() => {
  }, "onChange"),
  caller: r
}) {
  const [s, f, d] = T0({
    defaultProp: a,
    onChange: o
  }), p = n !== void 0, m = p ? n : s, v = x.useCallback(
    (C) => {
      var h;
      if (p) {
        const y = O0(C) ? C(n) : C;
        y !== n && ((h = d.current) == null || h.call(d, y));
      } else
        f(C);
    },
    [p, n, f, d]
  );
  return [m, v];
}
Go(Ma, "useControllableState");
function T0({
  defaultProp: n,
  onChange: a
}) {
  const [o, r] = x.useState(n), s = x.useRef(o), f = x.useRef(a);
  return J_(() => {
    f.current = a;
  }, [a]), x.useEffect(() => {
    var d;
    s.current !== o && ((d = f.current) == null || d.call(f, o), s.current = o);
  }, [o, s]), [o, r, f];
}
Go(T0, "useUncontrolledState");
function O0(n) {
  return typeof n == "function";
}
Go(O0, "isFunction");
var vy = Symbol("RADIX:SYNC_STATE");
function W_(n, a, o, r) {
  const { prop: s, defaultProp: f, onChange: d, caller: p } = a, m = s !== void 0, v = R0(d), C = [{ ...o, state: f }];
  r && C.push(r);
  const [h, y] = x.useReducer(
    (R, O) => {
      if (O.type === vy)
        return { ...R, state: O.state };
      const L = n(R, O);
      return m && !Object.is(L.state, R.state) && v(L.state), L;
    },
    ...C
  ), _ = h.state, w = x.useRef(_);
  x.useEffect(() => {
    w.current !== _ && (w.current = _, m || v(_));
  }, [_, w, m]);
  const E = x.useMemo(() => s !== void 0 ? { ...h, state: s } : h, [h, s]);
  return x.useEffect(() => {
    m && !Object.is(s, h.state) && y({ type: vy, state: s });
  }, [s, h.state, m]), [E, y];
}
Go(W_, "useControllableStateReducer");
var ew = Object.defineProperty, Zd = (n, a) => ew(n, "name", { value: a, configurable: !0 }), id = !1;
function A0() {
  const [n, a] = x.useState(id);
  return x.useEffect(() => {
    id || (id = !0, a(!0));
  }, []), n;
}
Zd(A0, "useIsHydrated");
var D0 = Jl[" useSyncExternalStore ".trim().toString()];
function M0() {
  return () => {
  };
}
Zd(M0, "subscribe");
function N0() {
  return D0(
    M0,
    () => !0,
    () => !1
  );
}
Zd(N0, "useIsHydratedModern");
var tw = typeof D0 == "function" ? N0 : A0, nw = Object.defineProperty, lw = (n, a) => nw(n, "name", { value: a, configurable: !0 });
function Kd(n) {
  const [a, o] = x.useState(void 0);
  return nt(() => {
    if (n) {
      o({ width: n.offsetWidth, height: n.offsetHeight });
      let r = 0;
      const s = new ResizeObserver((f) => {
        if (!Array.isArray(f) || !f.length)
          return;
        const d = f[0];
        window.cancelAnimationFrame(r), r = window.requestAnimationFrame(() => {
          let p, m;
          if ("borderBoxSize" in d) {
            const v = d.borderBoxSize, C = Array.isArray(v) ? v[0] : v;
            p = C.inlineSize, m = C.blockSize;
          } else
            p = n.offsetWidth, m = n.offsetHeight;
          o({ width: p, height: m });
        });
      });
      return s.observe(n, { box: "border-box" }), () => {
        window.cancelAnimationFrame(r), s.unobserve(n);
      };
    } else
      o(void 0);
  }, [n]), a;
}
lw(Kd, "useSize");
var iw = Object.defineProperty, dl = (n, a) => iw(n, "name", { value: a, configurable: !0 });
function z0(n, a) {
  return x.useReducer((o, r) => a[o][r] ?? o, n);
}
dl(z0, "useStateMachine");
var Mi = /* @__PURE__ */ dl((n) => {
  const { present: a, children: o } = n, r = j0(a), s = typeof o == "function" ? o({ present: r.isPresent }) : x.Children.only(o), f = U0(r.ref, H0(s));
  return typeof o == "function" || r.isPresent ? x.cloneElement(s, { ref: f }) : null;
}, "Presence");
function j0(n) {
  const [a, o] = x.useState(), r = x.useRef(null), s = x.useRef(n), f = x.useRef("none"), d = x.useRef(void 0), p = n ? "mounted" : "unmounted", [m, v] = z0(p, {
    mounted: {
      UNMOUNT: "unmounted",
      ANIMATION_OUT: "unmountSuspended"
    },
    unmountSuspended: {
      MOUNT: "mounted",
      ANIMATION_END: "unmounted"
    },
    unmounted: {
      MOUNT: "mounted"
    }
  });
  return x.useEffect(() => {
    m === "mounted" ? (f.current = d.current ?? Ea(r.current), d.current = void 0) : f.current = "none";
  }, [m]), nt(() => {
    const C = r.current, h = s.current;
    if (h !== n) {
      const _ = f.current, w = Ea(C);
      n ? (d.current = w, v("MOUNT")) : w === "none" || (C == null ? void 0 : C.display) === "none" ? v("UNMOUNT") : v(h && _ !== w ? "ANIMATION_OUT" : "UNMOUNT"), s.current = n;
    }
  }, [n, v]), nt(() => {
    if (a) {
      let C;
      const h = a.ownerDocument.defaultView ?? window, y = /* @__PURE__ */ dl((w) => {
        const R = Ea(r.current).includes(CSS.escape(w.animationName));
        if (w.target === a && R && (v("ANIMATION_END"), !s.current)) {
          const O = a.style.animationFillMode;
          a.style.animationFillMode = "forwards", C = h.setTimeout(() => {
            a.style.animationFillMode === "forwards" && (a.style.animationFillMode = O);
          });
        }
      }, "handleAnimationEnd"), _ = /* @__PURE__ */ dl((w) => {
        w.target === a && (f.current = Ea(r.current));
      }, "handleAnimationStart");
      return a.addEventListener("animationstart", _), a.addEventListener("animationcancel", y), a.addEventListener("animationend", y), () => {
        h.clearTimeout(C), a.removeEventListener("animationstart", _), a.removeEventListener("animationcancel", y), a.removeEventListener("animationend", y);
      };
    } else
      v("ANIMATION_END");
  }, [a, v]), {
    isPresent: ["mounted", "unmountSuspended"].includes(m),
    ref: x.useCallback((C) => {
      if (C) {
        const h = getComputedStyle(C);
        r.current = h, d.current = Ea(h);
      } else
        r.current = null;
      o(C);
    }, [])
  };
}
dl(j0, "usePresence");
function Rd(n, a) {
  if (typeof n == "function")
    return n(a);
  n != null && (n.current = a);
}
dl(Rd, "setRef");
function U0(...n) {
  const a = x.useRef(n);
  return a.current = n, x.useCallback((o) => {
    const r = a.current;
    let s = !1;
    const f = r.map((d) => {
      const p = Rd(d, o);
      return !s && typeof p == "function" && (s = !0), p;
    });
    if (s)
      return () => {
        for (let d = 0; d < f.length; d++) {
          const p = f[d];
          typeof p == "function" ? p() : Rd(r[d], null);
        }
      };
  }, []);
}
dl(U0, "useStableComposedRefs");
function Ea(n) {
  return (n == null ? void 0 : n.animationName) || "none";
}
dl(Ea, "getAnimationName");
function H0(n) {
  var r, s;
  let a = (r = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : r.get, o = a && "isReactWarning" in a && a.isReactWarning;
  return o ? n.ref : (a = (s = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : s.get, o = a && "isReactWarning" in a && a.isReactWarning, o ? n.props.ref : n.props.ref || n.ref);
}
dl(H0, "getElementRef");
var Yo = Zy(), aw = Object.defineProperty, L0 = (n, a) => aw(n, "name", { value: a, configurable: !0 });
function ow(n) {
  return !(!n || {}.toString.call(n) !== "[object Function]");
}
L0(ow, "isFunction");
function V0(n) {
  return typeof n == "object" && n !== null && "then" in n;
}
L0(V0, "isPromiseLike");
var rw = Object.defineProperty, B0 = (n, a) => rw(n, "name", { value: a, configurable: !0 }), yy = Jl[" use ".trim().toString()], uw = Symbol.for("react.lazy");
function Jd(n) {
  return n != null && typeof n == "object" && "$$typeof" in n && n.$$typeof === uw && "_payload" in n && V0(n._payload);
}
B0(Jd, "isLazyComponent");
function I0(n) {
  let a = n;
  for (; Jd(a) && typeof yy == "function"; )
    a = yy(a._payload);
  return a;
}
B0(I0, "useUnwrappedLazy");
var cw = Object.defineProperty, Gn = (n, a) => cw(n, "name", { value: a, configurable: !0 }), Sy = Jl[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function gl(n) {
  const a = x.forwardRef((o, r) => {
    let { children: s, ...f } = o, d = null, p = !1;
    const m = [];
    s = I0(s), x.Children.forEach(s, (y) => {
      var _;
      if (Y0(y)) {
        p = !0;
        const w = y;
        let E = "child" in w.props ? w.props.child : w.props.children;
        for (; Jd(E) && typeof Sy == "function"; )
          E = Sy(E._payload);
        d = fw(w, E), m.push((_ = d == null ? void 0 : d.props) == null ? void 0 : _.children);
      } else
        m.push(y);
    }), d ? d = x.cloneElement(d, void 0, m) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && x.Children.count(s) === 1 && x.isValidElement(s) && (d = s)
    );
    const v = d ? G0(d) : void 0, C = Xe(r, v);
    if (!d) {
      if (s || s === 0)
        throw new Error(
          p ? gw(n) : dw(n)
        );
      return s;
    }
    const h = q0(f, d.props ?? {});
    return d.type !== x.Fragment && (h.ref = r ? C : v), x.cloneElement(d, h);
  });
  return a.displayName = `${n}.Slot`, a;
}
Gn(gl, "createSlot");
var P0 = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function sw(n) {
  const a = /* @__PURE__ */ Gn((o) => "child" in o ? o.children(o.child) : o.children, "Slottable");
  return a.displayName = `${n}.Slottable`, a.__radixId = P0, a;
}
Gn(sw, "createSlottable");
var fw = /* @__PURE__ */ Gn((n, a) => "child" in n.props ? x.isValidElement(a) ? x.cloneElement(a, void 0, n.props.children(a.props.children)) : null : x.isValidElement(a) ? a : null, "getSlottableElementFromSlottable");
function q0(n, a) {
  const o = { ...a };
  for (const r in a) {
    const s = n[r], f = a[r];
    /^on[A-Z]/.test(r) ? s && f ? o[r] = (...p) => {
      const m = f(...p);
      return s(...p), m;
    } : s && (o[r] = s) : r === "style" ? o[r] = { ...s, ...f } : r === "className" ? o[r] = [s, f].filter(Boolean).join(" ") : r === "aria-describedby" && (o[r] = F0(f, s));
  }
  return { ...n, ...o };
}
Gn(q0, "mergeProps");
function G0(n) {
  var r, s;
  let a = (r = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : r.get, o = a && "isReactWarning" in a && a.isReactWarning;
  return o ? n.ref : (a = (s = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : s.get, o = a && "isReactWarning" in a && a.isReactWarning, o ? n.props.ref : n.props.ref || n.ref);
}
Gn(G0, "getElementRef");
function Y0(n) {
  return x.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === P0;
}
Gn(Y0, "isSlottable");
function F0(...n) {
  const a = /* @__PURE__ */ new Set();
  for (const o of n)
    if (typeof o == "string")
      for (const r of String(o).trim().split(/\s+/))
        r && a.add(r);
  return a.size > 0 ? Array.from(a).join(" ") : void 0;
}
Gn(F0, "concatAriaDescribedby");
var dw = /* @__PURE__ */ Gn((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), gw = /* @__PURE__ */ Gn((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), pw = Object.defineProperty, mw = (n, a) => pw(n, "name", { value: a, configurable: !0 }), hw = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "select",
  "span",
  "svg",
  "ul"
], We = hw.reduce((n, a) => {
  const o = /* @__PURE__ */ gl(`Primitive.${a}`), r = x.forwardRef((s, f) => {
    const { asChild: d, ...p } = s, m = d ? o : a;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ b.jsx(m, { ...p, ref: f });
  });
  return r.displayName = `Primitive.${a}`, { ...n, [a]: r };
}, {});
function X0(n, a) {
  n && Yo.flushSync(() => n.dispatchEvent(a));
}
mw(X0, "dispatchDiscreteCustomEvent");
var vw = Object.defineProperty, pl = (n, a) => vw(n, "name", { value: a, configurable: !0 }), Wd = "Checkbox", [yw, E2] = /* @__PURE__ */ Wl(Wd), [Sw, eg] = yw(Wd);
function k0(n) {
  const {
    __scopeCheckbox: a,
    checked: o,
    children: r,
    defaultChecked: s,
    disabled: f,
    form: d,
    name: p,
    onCheckedChange: m,
    required: v,
    value: C = "on",
    // @ts-expect-error
    internal_do_not_use_render: h
  } = n, [y, _] = Ma({
    prop: o,
    defaultProp: s ?? !1,
    onChange: m,
    caller: Wd
  }), [w, E] = x.useState(null), [R, O] = x.useState(null), [L, N] = x.useState(null), j = tw(), D = w ? !!d || !!w.closest("form") : (
    // We set this to true by default so that events bubble to forms without JS (SSR)
    !j
  ), V = {
    checked: y,
    disabled: f,
    setChecked: _,
    control: w,
    setControl: E,
    name: p,
    form: d,
    value: C,
    userClick: L,
    onUserClick: N,
    required: v,
    defaultChecked: dn(s) ? !1 : s,
    isFormControl: D,
    bubbleInput: R,
    setBubbleInput: O
  };
  return /* @__PURE__ */ b.jsx(
    Sw,
    {
      scope: a,
      ...V,
      children: $0(h) ? h(V) : r
    }
  );
}
pl(k0, "CheckboxProvider");
var xw = "CheckboxTrigger", bw = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ pl(function({ __scopeCheckbox: a, onKeyDown: o, onClick: r, ...s }, f) {
    const {
      control: d,
      value: p,
      disabled: m,
      checked: v,
      required: C,
      setControl: h,
      setChecked: y,
      onUserClick: _,
      isFormControl: w,
      bubbleInput: E
    } = eg(xw, a), R = Xe(f, h), O = x.useRef(v);
    return x.useEffect(() => {
      const L = d == null ? void 0 : d.form;
      if (L) {
        const N = /* @__PURE__ */ pl(() => y(O.current), "reset");
        return L.addEventListener("reset", N), () => L.removeEventListener("reset", N);
      }
    }, [d, y]), /* @__PURE__ */ b.jsx(
      We.button,
      {
        type: "button",
        role: "checkbox",
        "aria-checked": dn(v) ? "mixed" : v,
        "aria-required": C,
        "data-state": tg(v),
        "data-disabled": m ? "" : void 0,
        disabled: m,
        value: p,
        ...s,
        ref: R,
        onKeyDown: Ie(o, (L) => {
          L.key === "Enter" && L.preventDefault();
        }),
        onClick: Ie(r, (L) => {
          const N = L.isPropagationStopped();
          _({
            requestedChecked: dn(v) ? !0 : !v,
            hasConsumerStoppedPropagation: N
          }), y((j) => dn(j) ? !0 : !j), E && w && (N || L.stopPropagation());
        })
      }
    );
  }, "CheckboxTrigger")
), Cw = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ pl(function(a, o) {
    const {
      __scopeCheckbox: r,
      name: s,
      checked: f,
      defaultChecked: d,
      required: p,
      disabled: m,
      value: v,
      onCheckedChange: C,
      form: h,
      ...y
    } = a;
    return /* @__PURE__ */ b.jsx(
      k0,
      {
        __scopeCheckbox: r,
        checked: f,
        defaultChecked: d,
        disabled: m,
        required: p,
        onCheckedChange: C,
        name: s,
        form: h,
        value: v,
        internal_do_not_use_render: ({ isFormControl: _ }) => /* @__PURE__ */ b.jsxs(b.Fragment, { children: [
          /* @__PURE__ */ b.jsx(
            bw,
            {
              ...y,
              ref: o,
              __scopeCheckbox: r
            }
          ),
          _ && /* @__PURE__ */ b.jsx(
            Rw,
            {
              __scopeCheckbox: r
            }
          )
        ] })
      }
    );
  }, "Checkbox")
), _w = "CheckboxIndicator", ww = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ pl(function(a, o) {
    const { __scopeCheckbox: r, forceMount: s, ...f } = a, d = eg(_w, r);
    return /* @__PURE__ */ b.jsx(
      Mi,
      {
        present: s || dn(d.checked) || d.checked === !0,
        children: /* @__PURE__ */ b.jsx(
          We.span,
          {
            "data-state": tg(d.checked),
            "data-disabled": d.disabled ? "" : void 0,
            ...f,
            ref: o,
            style: { pointerEvents: "none", ...a.style }
          }
        )
      }
    );
  }, "CheckboxIndicator")
), Ew = "CheckboxBubbleInput", Rw = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ pl(function({ __scopeCheckbox: a, onClick: o, ...r }, s) {
    const {
      control: f,
      userClick: d,
      checked: p,
      defaultChecked: m,
      required: v,
      disabled: C,
      name: h,
      value: y,
      form: _,
      bubbleInput: w,
      setBubbleInput: E
    } = eg(Ew, a), R = Xe(s, E), O = Kd(f), L = x.useRef(!1), N = x.useRef(p), j = x.useRef(d), D = x.useRef(null);
    x.useEffect(() => {
      const B = w;
      if (!B) return;
      const X = window.HTMLInputElement.prototype, K = Object.getOwnPropertyDescriptor(
        X,
        "checked"
      ).set;
      if (!K) return;
      const ae = N.current !== p;
      N.current = p;
      const le = d !== null && d !== j.current;
      if (j.current = d, le)
        D.current = ae ? null : d, ae && (B.indeterminate = dn(p), K.call(B, dn(p) ? !1 : p)), B.dispatchEvent(
          new Event("click", { bubbles: !d.hasConsumerStoppedPropagation })
        );
      else if (ae) {
        const ce = D.current;
        D.current = null;
        const fe = (ce == null ? void 0 : ce.requestedChecked) === p;
        L.current = !0, B.indeterminate = dn(p), K.call(B, dn(p) ? !1 : p), B.dispatchEvent(
          new Event("click", {
            bubbles: !(fe && ce.hasConsumerStoppedPropagation)
          })
        ), L.current = !1;
      }
    }, [w, p, d]);
    const V = x.useRef(dn(p) ? !1 : p);
    return /* @__PURE__ */ b.jsx(
      We.input,
      {
        type: "checkbox",
        "aria-hidden": !0,
        defaultChecked: m ?? V.current,
        required: v,
        disabled: C,
        name: h,
        value: y,
        form: _,
        ...r,
        tabIndex: -1,
        ref: R,
        onClick: Ie(o, (B) => {
          L.current && B.stopPropagation();
        }),
        style: {
          ...r.style,
          ...O,
          position: "absolute",
          pointerEvents: "none",
          opacity: 0,
          margin: 0,
          // We transform because the input is absolutely positioned but we have
          // rendered it **after** the button. This pulls it back to sit on top
          // of the button.
          transform: "translateX(-100%)"
        }
      }
    );
  }, "CheckboxBubbleInput")
);
function $0(n) {
  return typeof n == "function";
}
pl($0, "isFunction");
function dn(n) {
  return n === "indeterminate";
}
pl(dn, "isIndeterminate");
function tg(n) {
  return dn(n) ? "indeterminate" : n ? "checked" : "unchecked";
}
pl(tg, "getState");
var Tw = Object.defineProperty, Ow = (n, a) => Tw(n, "name", { value: a, configurable: !0 }), Aw = Jl[" useId ".trim().toString()] || (() => {
}), Dw = 0;
function cl(n) {
  const [a, o] = x.useState(Aw());
  return nt(() => {
    n || o((r) => r ?? String(Dw++));
  }, [n]), n || (a ? `radix-${a}` : "");
}
Ow(cl, "useId");
var Mw = Object.defineProperty, Nw = (n, a) => Mw(n, "name", { value: a, configurable: !0 }), xy = Jl[" useInsertionEffect ".trim().toString()];
function In(n) {
  const a = x.useRef(n);
  return typeof xy == "function" ? xy(() => {
    a.current = n;
  }) : nt(() => {
    a.current = n;
  }), x.useMemo(() => ((...o) => {
    var r;
    return (r = a.current) == null ? void 0 : r.call(a, ...o);
  }), []);
}
Nw(In, "useCallbackRef");
var zw = Object.defineProperty, ct = (n, a) => zw(n, "name", { value: a, configurable: !0 }), Td = "dismissableLayer.update", jw = "dismissableLayer.pointerDownOutside", Uw = "dismissableLayer.focusOutside", by, Q0 = x.createContext({
  layers: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set(),
  // Outside elements that belong to a layer's own dismiss affordance (eg, a
  // dialog overlay). Pressing them should dismiss the layer regardless of
  // whether or not they stop propagation.
  //
  // See https://github.com/radix-ui/primitives/issues/3346
  dismissableSurfaces: /* @__PURE__ */ new Set()
}), ng = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ ct(function(a, o) {
    const {
      disableOutsidePointerEvents: r = !1,
      deferPointerDownOutside: s = !1,
      onEscapeKeyDown: f,
      onPointerDownOutside: d,
      onFocusOutside: p,
      onInteractOutside: m,
      onDismiss: v,
      ...C
    } = a, h = x.useContext(Q0), [y, _] = x.useState(null), w = (y == null ? void 0 : y.ownerDocument) ?? (globalThis == null ? void 0 : globalThis.document), [, E] = x.useState({}), R = Xe(o, _), O = Array.from(h.layers), [L] = [
      ...h.layersWithOutsidePointerEventsDisabled
    ].slice(-1), N = L ? O.indexOf(L) : -1, j = y ? O.indexOf(y) : -1, D = h.layersWithOutsidePointerEventsDisabled.size > 0 || r, V = j >= N, B = x.useRef(!1), X = K0(
      (le) => {
        d == null || d(le), m == null || m(le), le.defaultPrevented || v == null || v();
      },
      {
        ownerDocument: w,
        deferPointerDownOutside: s,
        isDeferredPointerDownOutsideRef: B,
        dismissableSurfaces: h.dismissableSurfaces,
        shouldHandlePointerDownOutside: x.useCallback(
          (le) => {
            if (!(le instanceof Node))
              return !1;
            const ce = [...h.branches].some(
              (fe) => fe.contains(le)
            );
            return V && !ce;
          },
          [h.branches, V]
        )
      }
    ), Z = J0((le) => {
      if (s && B.current)
        return;
      const ce = le.target;
      [...h.branches].some((de) => de.contains(ce)) || (p == null || p(le), m == null || m(le), le.defaultPrevented || v == null || v());
    }, w), K = y ? j === O.length - 1 : !1, ae = In((le) => {
      le.key === "Escape" && (le.isComposing || le.keyCode === 229 || (f == null || f(le), !le.defaultPrevented && v && (le.preventDefault(), v())));
    });
    return x.useEffect(() => {
      if (K)
        return w.addEventListener("keydown", ae, { capture: !0 }), () => w.removeEventListener("keydown", ae, { capture: !0 });
    }, [w, K, ae]), x.useEffect(() => {
      if (y)
        return r && (h.layersWithOutsidePointerEventsDisabled.size === 0 && (by = w.body.style.pointerEvents, w.body.style.pointerEvents = "none"), h.layersWithOutsidePointerEventsDisabled.add(y)), h.layers.add(y), Od(), () => {
          r && (h.layersWithOutsidePointerEventsDisabled.delete(y), h.layersWithOutsidePointerEventsDisabled.size === 0 && (w.body.style.pointerEvents = by));
        };
    }, [y, w, r, h]), x.useEffect(() => () => {
      y && (h.layers.delete(y), h.layersWithOutsidePointerEventsDisabled.delete(y), Od());
    }, [y, h]), x.useEffect(() => {
      const le = /* @__PURE__ */ ct(() => E({}), "handleUpdate");
      return document.addEventListener(Td, le), () => document.removeEventListener(Td, le);
    }, []), /* @__PURE__ */ b.jsx(
      We.div,
      {
        ...C,
        ref: R,
        style: {
          pointerEvents: D ? V ? "auto" : "none" : void 0,
          ...a.style
        },
        onFocusCapture: Ie(a.onFocusCapture, Z.onFocusCapture),
        onBlurCapture: Ie(a.onBlurCapture, Z.onBlurCapture),
        onPointerDownCapture: Ie(
          a.onPointerDownCapture,
          X.onPointerDownCapture
        )
      }
    );
  }, "DismissableLayer")
), Cy = /* @__PURE__ */ ct(() => {
}, "NOOP_CLICK_LISTENER_FOR_IOS_SAFARI_TAPS");
function Z0() {
  const n = x.useContext(Q0), [a, o] = x.useState(null);
  return x.useEffect(() => {
    if (a)
      return n.dismissableSurfaces.add(a), a.addEventListener("click", Cy), () => {
        n.dismissableSurfaces.delete(a), a.removeEventListener("click", Cy);
      };
  }, [a, n.dismissableSurfaces]), o;
}
ct(Z0, "useDismissableLayerSurface");
var Hw = /* @__PURE__ */ ct(() => !0, "IS_TRUE");
function K0(n, a) {
  const {
    ownerDocument: o = globalThis == null ? void 0 : globalThis.document,
    deferPointerDownOutside: r = !1,
    isDeferredPointerDownOutsideRef: s,
    dismissableSurfaces: f,
    shouldHandlePointerDownOutside: d = Hw
  } = a, p = In(n), m = x.useRef(!1), v = x.useRef(!1), C = x.useRef(/* @__PURE__ */ new Map()), h = x.useRef((y) => {
  });
  return x.useEffect(() => {
    let y = !0;
    const _ = /* @__PURE__ */ new Set();
    function w() {
      v.current = !1, s.current = !1, C.current.clear();
    }
    ct(w, "resetOutsideInteraction");
    function E() {
      return Array.from(C.current.values()).some(Boolean);
    }
    ct(E, "isOutsideInteractionIntercepted");
    function R(D) {
      if (!v.current)
        return;
      const V = D.target;
      if (V instanceof Node && [...f].some((X) => X.contains(V)) || C.current.set(D.type, !0), D.type === "click") {
        const X = window.setTimeout(() => {
          _.delete(X), v.current && h.current(D);
        }, 0);
        _.add(X);
      }
    }
    ct(R, "handleInteractionCapture");
    function O(D) {
      v.current && C.current.set(D.type, !1);
    }
    ct(O, "handleInteractionBubble");
    const L = /* @__PURE__ */ ct((D) => {
      if (D.target && !m.current) {
        let V = function() {
          o.removeEventListener("click", h.current);
          const X = E();
          w(), X || lg(
            jw,
            p,
            B,
            { discrete: !0 }
          );
        };
        if (ct(V, "handleAndDispatchPointerDownOutsideEvent"), !d(D.target)) {
          o.removeEventListener("click", h.current), w(), m.current = !1;
          return;
        }
        const B = { originalEvent: D };
        v.current = !0, s.current = r && D.button === 0, C.current.clear(), !r || D.button !== 0 ? V() : (o.removeEventListener("click", h.current), h.current = (X) => {
          if (X.isTrusted) {
            V();
            return;
          }
          queueMicrotask(() => {
            y && v.current && V();
          });
        }, o.addEventListener("click", h.current, { once: !0 }));
      } else
        o.removeEventListener("click", h.current), w();
      m.current = !1;
    }, "handlePointerDown"), N = [
      "pointerup",
      "mousedown",
      "mouseup",
      "touchstart",
      "touchend",
      "click"
    ];
    for (const D of N)
      o.addEventListener(D, R, !0), o.addEventListener(D, O);
    const j = window.setTimeout(() => {
      _.delete(j), o.addEventListener("pointerdown", L);
    }, 0);
    return _.add(j), () => {
      y = !1, w();
      for (const D of _)
        window.clearTimeout(D);
      o.removeEventListener("pointerdown", L), o.removeEventListener("click", h.current);
      for (const D of N)
        o.removeEventListener(D, R, !0), o.removeEventListener(D, O);
    };
  }, [
    o,
    p,
    r,
    s,
    f,
    d
  ]), {
    // ensures we check React component tree (not just DOM tree)
    onPointerDownCapture: /* @__PURE__ */ ct(() => m.current = !0, "onPointerDownCapture")
  };
}
ct(K0, "usePointerDownOutside");
function J0(n, a = globalThis == null ? void 0 : globalThis.document) {
  const o = In(n), r = x.useRef(!1);
  return x.useEffect(() => {
    const s = /* @__PURE__ */ ct((f) => {
      f.target && !r.current && lg(Uw, o, { originalEvent: f }, {
        discrete: !1
      });
    }, "handleFocus");
    return a.addEventListener("focusin", s), () => a.removeEventListener("focusin", s);
  }, [a, o]), {
    onFocusCapture: /* @__PURE__ */ ct(() => r.current = !0, "onFocusCapture"),
    onBlurCapture: /* @__PURE__ */ ct(() => r.current = !1, "onBlurCapture")
  };
}
ct(J0, "useFocusOutside");
function Od() {
  const n = new CustomEvent(Td);
  document.dispatchEvent(n);
}
ct(Od, "dispatchUpdate");
function lg(n, a, o, { discrete: r }) {
  const s = o.originalEvent.target, f = new CustomEvent(n, { bubbles: !1, cancelable: !0, detail: o });
  a && s.addEventListener(n, a, { once: !0 }), r ? X0(s, f) : s.dispatchEvent(f);
}
ct(lg, "handleAndDispatchCustomEvent");
var Lw = Object.defineProperty, rt = (n, a) => Lw(n, "name", { value: a, configurable: !0 }), ad = "focusScope.autoFocusOnMount", od = "focusScope.autoFocusOnUnmount", _y = { bubbles: !1, cancelable: !0 }, ig = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ rt(function(a, o) {
    const {
      loop: r = !1,
      trapped: s = !1,
      branches: f,
      onMountAutoFocus: d,
      onUnmountAutoFocus: p,
      ...m
    } = a, [v, C] = x.useState(null), h = In(d), y = In(p), _ = x.useRef(null), w = Xe(o, C), E = x.useRef(f);
    x.useEffect(() => {
      E.current = f;
    });
    const R = x.useCallback(
      (N) => {
        if (!N)
          return !1;
        if (v != null && v.contains(N))
          return !0;
        const j = E.current;
        return j ? j.some((D) => D.contains(N)) : !1;
      },
      [v]
    ), O = x.useRef({
      paused: !1,
      pause() {
        this.paused = !0;
      },
      resume() {
        this.paused = !1;
      }
    }).current;
    x.useEffect(() => {
      if (!s)
        return;
      function N(B) {
        if (O.paused || !v)
          return;
        const X = B.target;
        R(X) ? _.current = X : ul(_.current, { select: !0 });
      }
      rt(N, "handleFocusIn");
      function j(B) {
        if (O.paused || !v)
          return;
        const X = B.relatedTarget;
        X !== null && (R(X) || ul(_.current, { select: !0 }));
      }
      rt(j, "handleFocusOut");
      function D(B) {
        if (document.activeElement === document.body && !R(_.current)) {
          for (const Z of B)
            if (Z.removedNodes.length > 0) {
              ul(v);
              return;
            }
        }
      }
      rt(D, "handleMutations"), document.addEventListener("focusin", N), document.addEventListener("focusout", j);
      const V = new MutationObserver(D);
      return v && V.observe(v, { childList: !0, subtree: !0 }), () => {
        document.removeEventListener("focusin", N), document.removeEventListener("focusout", j), V.disconnect();
      };
    }, [s, v, O.paused, R]), x.useEffect(() => {
      if (v) {
        wy.add(O);
        const N = document.activeElement;
        if (!v.contains(N)) {
          const D = new CustomEvent(ad, _y);
          v.addEventListener(ad, h), v.dispatchEvent(D), D.defaultPrevented || (tS(oS(rg(v)), { select: !0 }), document.activeElement === N && ul(v));
        }
        return () => {
          v.removeEventListener(ad, h);
          const D = v.ownerDocument, V = CustomEvent;
          setTimeout(() => {
            const B = new V(od, _y);
            v.addEventListener(od, y), v.dispatchEvent(B), B.defaultPrevented || ul(N ?? D.body, { select: !0 }), v.removeEventListener(od, y), wy.remove(O);
          }, 0);
        };
      }
    }, [v, h, y, O]);
    const L = x.useCallback(
      (N) => {
        if (!r && !s || O.paused || N.nativeEvent.isComposing || N.keyCode === 229)
          return;
        const j = N.key === "Tab" && !N.altKey && !N.ctrlKey && !N.metaKey, D = document.activeElement;
        if (j && D) {
          const V = N.currentTarget, [B, X] = nS(V);
          B && X ? !N.shiftKey && D === X ? (N.preventDefault(), r && ul(B, { select: !0 })) : N.shiftKey && D === B && (N.preventDefault(), r && ul(X, { select: !0 })) : D === V && N.preventDefault();
        }
      },
      [r, s, O.paused]
    );
    return /* @__PURE__ */ b.jsx(We.div, { tabIndex: -1, ...m, ref: w, onKeyDown: L });
  }, "FocusScope")
), W0 = x.createContext(null);
function ag({ registry: n, children: a }) {
  return n ? /* @__PURE__ */ b.jsx(W0.Provider, { value: n, children: a }) : a;
}
rt(ag, "FocusScopeBranchProvider");
function og() {
  const [n, a] = x.useState([]), o = x.useMemo(
    () => ({
      add: /* @__PURE__ */ rt((r) => a((s) => s.includes(r) ? s : [...s, r]), "add"),
      remove: /* @__PURE__ */ rt((r) => a((s) => s.filter((f) => f !== r)), "remove")
    }),
    []
  );
  return { nodes: n, registry: o };
}
rt(og, "useFocusScopeBranchRegistry");
function eS(n) {
  const a = x.useContext(W0);
  x.useEffect(() => {
    if (!(!n || !a))
      return a.add(n), () => a.remove(n);
  }, [n, a]);
}
rt(eS, "useFocusScopeBranch");
function tS(n, { select: a = !1 } = {}) {
  const o = document.activeElement;
  for (const r of n)
    if (ul(r, { select: a }), document.activeElement !== o) return;
}
rt(tS, "focusFirst");
function nS(n) {
  const a = rg(n), o = Ad(a, n), r = Ad(a.reverse(), n);
  return [o, r];
}
rt(nS, "getTabbableEdges");
function rg(n) {
  const a = [], r = n.ownerDocument.createTreeWalker(n, NodeFilter.SHOW_ELEMENT, {
    acceptNode: /* @__PURE__ */ rt((s) => {
      const f = s.tagName === "INPUT" && s.type === "hidden";
      return s.disabled || s.hidden || f ? NodeFilter.FILTER_SKIP : s.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
    }, "acceptNode")
  });
  for (; r.nextNode(); )
    a.push(r.currentNode);
  return a;
}
rt(rg, "getTabbableCandidates");
function Ad(n, a) {
  const o = typeof a.checkVisibility == "function" && a.checkVisibility({ checkVisibilityCSS: !0 });
  for (const r of n)
    if (!(o ? !r.checkVisibility({ checkVisibilityCSS: !0 }) : lS(r, { upTo: a })))
      return r;
}
rt(Ad, "findVisible");
function lS(n, { upTo: a }) {
  if (getComputedStyle(n).visibility === "hidden") return !0;
  for (; n; ) {
    if (a !== void 0 && n === a) return !1;
    if (getComputedStyle(n).display === "none") return !0;
    n = n.parentElement;
  }
  return !1;
}
rt(lS, "isHidden");
function iS(n) {
  return n.tagName === "INPUT" && typeof n.select == "function";
}
rt(iS, "isSelectableInput");
function ul(n, { select: a = !1 } = {}) {
  if (n && n.focus) {
    const r = (n.ownerDocument ?? document).activeElement;
    n.focus({ preventScroll: !0 }), n !== r && iS(n) && a && n.select();
  }
}
rt(ul, "focus");
var wy = aS();
function aS() {
  let n = [];
  return {
    add(a) {
      const o = n[0];
      a !== o && (o == null || o.pause()), n = Dd(n, a), n.unshift(a);
    },
    remove(a) {
      var o;
      n = Dd(n, a), (o = n[0]) == null || o.resume();
    }
  };
}
rt(aS, "createFocusScopesStack");
function Dd(n, a) {
  const o = [...n], r = o.indexOf(a);
  return r !== -1 && o.splice(r, 1), o;
}
rt(Dd, "arrayRemove");
function oS(n) {
  return n.filter((a) => a.tagName !== "A");
}
rt(oS, "removeLinks");
var Vw = Object.defineProperty, Bw = (n, a) => Vw(n, "name", { value: a, configurable: !0 }), ug = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ Bw(function(a, o) {
    var m;
    const { container: r, ...s } = a, [f, d] = x.useState(!1);
    nt(() => d(!0), []);
    const p = r || f && ((m = globalThis == null ? void 0 : globalThis.document) == null ? void 0 : m.body);
    return p ? Yo.createPortal(/* @__PURE__ */ b.jsx(We.div, { ...s, ref: o }), p) : null;
  }, "Portal")
), Iw = Object.defineProperty, cg = (n, a) => Iw(n, "name", { value: a, configurable: !0 }), Ru = 0, Un = null;
function Pw(n) {
  return Fo(), n.children;
}
cg(Pw, "FocusGuards");
function Fo() {
  x.useEffect(() => {
    Un || (Un = { start: Md(), end: Md() });
    const { start: n, end: a } = Un;
    return document.body.firstElementChild !== n && document.body.insertAdjacentElement("afterbegin", n), document.body.lastElementChild !== a && document.body.insertAdjacentElement("beforeend", a), Ru++, () => {
      Ru === 1 && (Un == null || Un.start.remove(), Un == null || Un.end.remove(), Un = null), Ru = Math.max(0, Ru - 1);
    };
  }, []);
}
cg(Fo, "useFocusGuards");
function Md() {
  const n = document.createElement("span");
  return n.setAttribute("data-radix-focus-guard", ""), n.tabIndex = 0, n.style.outline = "none", n.style.opacity = "0", n.style.position = "fixed", n.style.pointerEvents = "none", n;
}
cg(Md, "createFocusGuard");
var Hn = function() {
  return Hn = Object.assign || function(a) {
    for (var o, r = 1, s = arguments.length; r < s; r++) {
      o = arguments[r];
      for (var f in o) Object.prototype.hasOwnProperty.call(o, f) && (a[f] = o[f]);
    }
    return a;
  }, Hn.apply(this, arguments);
};
function rS(n, a) {
  var o = {};
  for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && a.indexOf(r) < 0 && (o[r] = n[r]);
  if (n != null && typeof Object.getOwnPropertySymbols == "function")
    for (var s = 0, r = Object.getOwnPropertySymbols(n); s < r.length; s++)
      a.indexOf(r[s]) < 0 && Object.prototype.propertyIsEnumerable.call(n, r[s]) && (o[r[s]] = n[r[s]]);
  return o;
}
function qw(n, a, o) {
  if (o || arguments.length === 2) for (var r = 0, s = a.length, f; r < s; r++)
    (f || !(r in a)) && (f || (f = Array.prototype.slice.call(a, 0, r)), f[r] = a[r]);
  return n.concat(f || Array.prototype.slice.call(a));
}
var ju = "right-scroll-bar-position", Uu = "width-before-scroll-bar", Gw = "with-scroll-bars-hidden", Yw = "--removed-body-scroll-bar-size";
function rd(n, a) {
  return typeof n == "function" ? n(a) : n && (n.current = a), n;
}
function Fw(n, a) {
  var o = x.useState(function() {
    return {
      // value
      value: n,
      // last callback
      callback: a,
      // "memoized" public interface
      facade: {
        get current() {
          return o.value;
        },
        set current(r) {
          var s = o.value;
          s !== r && (o.value = r, o.callback(r, s));
        }
      }
    };
  })[0];
  return o.callback = a, o.facade;
}
var Xw = typeof window < "u" ? x.useLayoutEffect : x.useEffect, Ey = /* @__PURE__ */ new WeakMap();
function kw(n, a) {
  var o = Fw(null, function(r) {
    return n.forEach(function(s) {
      return rd(s, r);
    });
  });
  return Xw(function() {
    var r = Ey.get(o);
    if (r) {
      var s = new Set(r), f = new Set(n), d = o.current;
      s.forEach(function(p) {
        f.has(p) || rd(p, null);
      }), f.forEach(function(p) {
        s.has(p) || rd(p, d);
      });
    }
    Ey.set(o, n);
  }, [n]), o;
}
function $w(n) {
  return n;
}
function Qw(n, a) {
  a === void 0 && (a = $w);
  var o = [], r = !1, s = {
    read: function() {
      if (r)
        throw new Error("Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`.");
      return o.length ? o[o.length - 1] : n;
    },
    useMedium: function(f) {
      var d = a(f, r);
      return o.push(d), function() {
        o = o.filter(function(p) {
          return p !== d;
        });
      };
    },
    assignSyncMedium: function(f) {
      for (r = !0; o.length; ) {
        var d = o;
        o = [], d.forEach(f);
      }
      o = {
        push: function(p) {
          return f(p);
        },
        filter: function() {
          return o;
        }
      };
    },
    assignMedium: function(f) {
      r = !0;
      var d = [];
      if (o.length) {
        var p = o;
        o = [], p.forEach(f), d = o;
      }
      var m = function() {
        var C = d;
        d = [], C.forEach(f);
      }, v = function() {
        return Promise.resolve().then(m);
      };
      v(), o = {
        push: function(C) {
          d.push(C), v();
        },
        filter: function(C) {
          return d = d.filter(C), o;
        }
      };
    }
  };
  return s;
}
function Zw(n) {
  n === void 0 && (n = {});
  var a = Qw(null);
  return a.options = Hn({ async: !0, ssr: !1 }, n), a;
}
var uS = function(n) {
  var a = n.sideCar, o = rS(n, ["sideCar"]);
  if (!a)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var r = a.read();
  if (!r)
    throw new Error("Sidecar medium not found");
  return x.createElement(r, Hn({}, o));
};
uS.isSideCarExport = !0;
function Kw(n, a) {
  return n.useMedium(a), uS;
}
var cS = Zw(), ud = function() {
}, Zu = x.forwardRef(function(n, a) {
  var o = x.useRef(null), r = x.useState({
    onScrollCapture: ud,
    onWheelCapture: ud,
    onTouchMoveCapture: ud
  }), s = r[0], f = r[1], d = n.forwardProps, p = n.children, m = n.className, v = n.removeScrollBar, C = n.enabled, h = n.shards, y = n.sideCar, _ = n.noRelative, w = n.noIsolation, E = n.inert, R = n.allowPinchZoom, O = n.as, L = O === void 0 ? "div" : O, N = n.gapMode, j = rS(n, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), D = y, V = kw([o, a]), B = Hn(Hn({}, j), s);
  return x.createElement(
    x.Fragment,
    null,
    C && x.createElement(D, { sideCar: cS, removeScrollBar: v, shards: h, noRelative: _, noIsolation: w, inert: E, setCallbacks: f, allowPinchZoom: !!R, lockRef: o, gapMode: N }),
    d ? x.cloneElement(x.Children.only(p), Hn(Hn({}, B), { ref: V })) : x.createElement(L, Hn({}, B, { className: m, ref: V }), p)
  );
});
Zu.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
Zu.classNames = {
  fullWidth: Uu,
  zeroRight: ju
};
var Jw = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function Ww() {
  if (!document)
    return null;
  var n = document.createElement("style");
  n.type = "text/css";
  var a = Jw();
  return a && n.setAttribute("nonce", a), n;
}
function eE(n, a) {
  n.styleSheet ? n.styleSheet.cssText = a : n.appendChild(document.createTextNode(a));
}
function tE(n) {
  var a = document.head || document.getElementsByTagName("head")[0];
  a.appendChild(n);
}
var nE = function() {
  var n = 0, a = null;
  return {
    add: function(o) {
      n == 0 && (a = Ww()) && (eE(a, o), tE(a)), n++;
    },
    remove: function() {
      n--, !n && a && (a.parentNode && a.parentNode.removeChild(a), a = null);
    }
  };
}, lE = function() {
  var n = nE();
  return function(a, o) {
    x.useEffect(function() {
      return n.add(a), function() {
        n.remove();
      };
    }, [a && o]);
  };
}, sS = function() {
  var n = lE(), a = function(o) {
    var r = o.styles, s = o.dynamic;
    return n(r, s), null;
  };
  return a;
}, iE = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, cd = function(n) {
  return parseInt(n || "", 10) || 0;
}, aE = function(n) {
  var a = window.getComputedStyle(document.body), o = a[n === "padding" ? "paddingLeft" : "marginLeft"], r = a[n === "padding" ? "paddingTop" : "marginTop"], s = a[n === "padding" ? "paddingRight" : "marginRight"];
  return [cd(o), cd(r), cd(s)];
}, oE = function(n) {
  if (n === void 0 && (n = "margin"), typeof window > "u")
    return iE;
  var a = aE(n), o = document.documentElement.clientWidth, r = window.innerWidth;
  return {
    left: a[0],
    top: a[1],
    right: a[2],
    gap: Math.max(0, r - o + a[2] - a[0])
  };
}, rE = sS(), Ra = "data-scroll-locked", uE = function(n, a, o, r) {
  var s = n.left, f = n.top, d = n.right, p = n.gap;
  return o === void 0 && (o = "margin"), `
  .`.concat(Gw, ` {
   overflow: hidden `).concat(r, `;
   padding-right: `).concat(p, "px ").concat(r, `;
  }
  body[`).concat(Ra, `] {
    overflow: hidden `).concat(r, `;
    overscroll-behavior: contain;
    `).concat([
    a && "position: relative ".concat(r, ";"),
    o === "margin" && `
    padding-left: `.concat(s, `px;
    padding-top: `).concat(f, `px;
    padding-right: `).concat(d, `px;
    margin-left:0;
    margin-top:0;
    margin-right: `).concat(p, "px ").concat(r, `;
    `),
    o === "padding" && "padding-right: ".concat(p, "px ").concat(r, ";")
  ].filter(Boolean).join(""), `
  }
  
  .`).concat(ju, ` {
    right: `).concat(p, "px ").concat(r, `;
  }
  
  .`).concat(Uu, ` {
    margin-right: `).concat(p, "px ").concat(r, `;
  }
  
  .`).concat(ju, " .").concat(ju, ` {
    right: 0 `).concat(r, `;
  }
  
  .`).concat(Uu, " .").concat(Uu, ` {
    margin-right: 0 `).concat(r, `;
  }
  
  body[`).concat(Ra, `] {
    `).concat(Yw, ": ").concat(p, `px;
  }
`);
}, Ry = function() {
  var n = parseInt(document.body.getAttribute(Ra) || "0", 10);
  return isFinite(n) ? n : 0;
}, cE = function() {
  x.useEffect(function() {
    return document.body.setAttribute(Ra, (Ry() + 1).toString()), function() {
      var n = Ry() - 1;
      n <= 0 ? document.body.removeAttribute(Ra) : document.body.setAttribute(Ra, n.toString());
    };
  }, []);
}, sE = function(n) {
  var a = n.noRelative, o = n.noImportant, r = n.gapMode, s = r === void 0 ? "margin" : r;
  cE();
  var f = x.useMemo(function() {
    return oE(s);
  }, [s]);
  return x.createElement(rE, { styles: uE(f, !a, s, o ? "" : "!important") });
}, Nd = !1;
if (typeof window < "u")
  try {
    var Tu = Object.defineProperty({}, "passive", {
      get: function() {
        return Nd = !0, !0;
      }
    });
    window.addEventListener("test", Tu, Tu), window.removeEventListener("test", Tu, Tu);
  } catch {
    Nd = !1;
  }
var _a = Nd ? { passive: !1 } : !1, fE = function(n) {
  return n.tagName === "TEXTAREA";
}, fS = function(n, a) {
  if (!(n instanceof Element))
    return !1;
  var o = window.getComputedStyle(n);
  return (
    // not-not-scrollable
    o[a] !== "hidden" && // contains scroll inside self
    !(o.overflowY === o.overflowX && !fE(n) && o[a] === "visible")
  );
}, dE = function(n) {
  return fS(n, "overflowY");
}, gE = function(n) {
  return fS(n, "overflowX");
}, Ty = function(n, a) {
  var o = a.ownerDocument, r = a;
  do {
    typeof ShadowRoot < "u" && r instanceof ShadowRoot && (r = r.host);
    var s = dS(n, r);
    if (s) {
      var f = gS(n, r), d = f[1], p = f[2];
      if (d > p)
        return !0;
    }
    r = r.parentNode;
  } while (r && r !== o.body);
  return !1;
}, pE = function(n) {
  var a = n.scrollTop, o = n.scrollHeight, r = n.clientHeight;
  return [
    a,
    o,
    r
  ];
}, mE = function(n) {
  var a = n.scrollLeft, o = n.scrollWidth, r = n.clientWidth;
  return [
    a,
    o,
    r
  ];
}, dS = function(n, a) {
  return n === "v" ? dE(a) : gE(a);
}, gS = function(n, a) {
  return n === "v" ? pE(a) : mE(a);
}, hE = function(n, a) {
  return n === "h" && a === "rtl" ? -1 : 1;
}, vE = function(n, a, o, r, s) {
  var f = hE(n, window.getComputedStyle(a).direction), d = f * r, p = o.target, m = a.contains(p), v = !1, C = d > 0, h = 0, y = 0;
  do {
    if (!p)
      break;
    var _ = gS(n, p), w = _[0], E = _[1], R = _[2], O = E - R - f * w;
    (w || O) && dS(n, p) && (h += O, y += w);
    var L = p.parentNode;
    p = L && L.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? L.host : L;
  } while (
    // portaled content
    !m && p !== document.body || // self content
    m && (a.contains(p) || a === p)
  );
  return (C && Math.abs(h) < 1 || !C && Math.abs(y) < 1) && (v = !0), v;
}, Ou = function(n) {
  return "changedTouches" in n ? [n.changedTouches[0].clientX, n.changedTouches[0].clientY] : [0, 0];
}, Oy = function(n) {
  return [n.deltaX, n.deltaY];
}, Ay = function(n) {
  return n && "current" in n ? n.current : n;
}, yE = function(n, a) {
  return n[0] === a[0] && n[1] === a[1];
}, SE = function(n) {
  return `
  .block-interactivity-`.concat(n, ` {pointer-events: none;}
  .allow-interactivity-`).concat(n, ` {pointer-events: all;}
`);
}, xE = 0, wa = [];
function bE(n) {
  var a = x.useRef([]), o = x.useRef([0, 0]), r = x.useRef(), s = x.useState(xE++)[0], f = x.useState(sS)[0], d = x.useRef(n);
  x.useEffect(function() {
    d.current = n;
  }, [n]), x.useEffect(function() {
    if (n.inert) {
      document.body.classList.add("block-interactivity-".concat(s));
      var E = qw([n.lockRef.current], (n.shards || []).map(Ay), !0).filter(Boolean);
      return E.forEach(function(R) {
        return R.classList.add("allow-interactivity-".concat(s));
      }), function() {
        document.body.classList.remove("block-interactivity-".concat(s)), E.forEach(function(R) {
          return R.classList.remove("allow-interactivity-".concat(s));
        });
      };
    }
  }, [n.inert, n.lockRef.current, n.shards]);
  var p = x.useCallback(function(E, R) {
    if ("touches" in E && E.touches.length === 2 || E.type === "wheel" && E.ctrlKey)
      return !d.current.allowPinchZoom;
    var O = Ou(E), L = o.current, N = "deltaX" in E ? E.deltaX : L[0] - O[0], j = "deltaY" in E ? E.deltaY : L[1] - O[1], D, V = E.target, B = Math.abs(N) > Math.abs(j) ? "h" : "v";
    if ("touches" in E && B === "h" && V.type === "range")
      return !1;
    var X = window.getSelection(), Z = X && X.anchorNode, K = Z ? Z === V || Z.contains(V) : !1;
    if (K)
      return !1;
    var ae = Ty(B, V);
    if (!ae)
      return !0;
    if (ae ? D = B : (D = B === "v" ? "h" : "v", ae = Ty(B, V)), !ae)
      return !1;
    if (!r.current && "changedTouches" in E && (N || j) && (r.current = D), !D)
      return !0;
    var le = r.current || D;
    return vE(le, R, E, le === "h" ? N : j);
  }, []), m = x.useCallback(function(E) {
    var R = E;
    if (!(!wa.length || wa[wa.length - 1] !== f)) {
      var O = "deltaY" in R ? Oy(R) : Ou(R), L = a.current.filter(function(D) {
        return D.name === R.type && (D.target === R.target || R.target === D.shadowParent) && yE(D.delta, O);
      })[0];
      if (L && L.should) {
        R.cancelable && R.preventDefault();
        return;
      }
      if (!L) {
        var N = (d.current.shards || []).map(Ay).filter(Boolean).filter(function(D) {
          return D.contains(R.target);
        }), j = N.length > 0 ? p(R, N[0]) : !d.current.noIsolation;
        j && R.cancelable && R.preventDefault();
      }
    }
  }, []), v = x.useCallback(function(E, R, O, L) {
    var N = { name: E, delta: R, target: O, should: L, shadowParent: CE(O) };
    a.current.push(N), setTimeout(function() {
      a.current = a.current.filter(function(j) {
        return j !== N;
      });
    }, 1);
  }, []), C = x.useCallback(function(E) {
    o.current = Ou(E), r.current = void 0;
  }, []), h = x.useCallback(function(E) {
    v(E.type, Oy(E), E.target, p(E, n.lockRef.current));
  }, []), y = x.useCallback(function(E) {
    v(E.type, Ou(E), E.target, p(E, n.lockRef.current));
  }, []);
  x.useEffect(function() {
    return wa.push(f), n.setCallbacks({
      onScrollCapture: h,
      onWheelCapture: h,
      onTouchMoveCapture: y
    }), document.addEventListener("wheel", m, _a), document.addEventListener("touchmove", m, _a), document.addEventListener("touchstart", C, _a), function() {
      wa = wa.filter(function(E) {
        return E !== f;
      }), document.removeEventListener("wheel", m, _a), document.removeEventListener("touchmove", m, _a), document.removeEventListener("touchstart", C, _a);
    };
  }, []);
  var _ = n.removeScrollBar, w = n.inert;
  return x.createElement(
    x.Fragment,
    null,
    w ? x.createElement(f, { styles: SE(s) }) : null,
    _ ? x.createElement(sE, { noRelative: n.noRelative, gapMode: n.gapMode }) : null
  );
}
function CE(n) {
  for (var a = null; n !== null; )
    n instanceof ShadowRoot && (a = n.host, n = n.host), n = n.parentNode;
  return a;
}
const _E = Kw(cS, bE);
var Ku = x.forwardRef(function(n, a) {
  return x.createElement(Zu, Hn({}, n, { ref: a, sideCar: _E }));
});
Ku.classNames = Zu.classNames;
var wE = Object.defineProperty, hl = (n, a) => wE(n, "name", { value: a, configurable: !0 }), Uo = /* @__PURE__ */ new WeakMap(), Au = /* @__PURE__ */ new WeakMap(), sd = 0, fd = /* @__PURE__ */ new Map(), EE = /* @__PURE__ */ new Set([
  //
  "link",
  "meta",
  "noscript",
  "script",
  "style",
  "template"
]), RE = "[aria-live], [data-radix-aria-hidden-exclude]", zd = "radix-aria-hidden-exclude-mount", jd = "radix-aria-hidden-exclude-unmount";
function TE(n) {
  n.dispatchEvent(new Event(zd, { bubbles: !0, composed: !0 }));
}
hl(TE, "notifyExcludedElementMounted");
function OE(n) {
  n.dispatchEvent(
    new Event(jd, { bubbles: !0, composed: !0 })
  );
}
hl(OE, "notifyExcludedElementUnmounting");
function sg(n) {
  return n && (n.host || sg(n.parentNode));
}
hl(sg, "unwrapHost");
function pS(n, a) {
  const o = /* @__PURE__ */ new Set();
  for (const r of a)
    if (n.contains(r))
      o.add(r);
    else {
      const s = sg(r);
      s && n.contains(s) && o.add(s);
    }
  return o;
}
hl(pS, "correctTargets");
function fg(n, a, o, r) {
  const s = pS(a, n), f = fd.get(o) ?? /* @__PURE__ */ new WeakMap();
  fd.set(o, f);
  const d = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new WeakSet(), m = new Set(s);
  for (const D of a.querySelectorAll(RE))
    m.add(D);
  let v = /* @__PURE__ */ new Set(), C = /* @__PURE__ */ new Set(), h = !1;
  return y(a, m), sd++, a.addEventListener(zd, O), a.addEventListener(jd, L), () => {
    h = !0, a.removeEventListener(zd, O), a.removeEventListener(jd, L);
    for (const D of d)
      w(D);
    sd--, sd || (Uo = /* @__PURE__ */ new WeakMap(), Au = /* @__PURE__ */ new WeakMap(), fd.clear());
  };
  function y(D, V) {
    v = /* @__PURE__ */ new Set(), C = new Set(m);
    for (const B of V)
      N(B);
    j(D), v.clear(), C.clear();
  }
  function _(D) {
    const V = D.getAttribute(r), B = r === "inert" ? V !== null : V !== null && V !== "false", X = (Uo.get(D) || 0) + 1, Z = (f.get(D) || 0) + 1;
    Uo.set(D, X), f.set(D, Z), d.add(D), X === 1 && B && Au.set(D, !0), Z === 1 && D.setAttribute(o, "true"), B || D.setAttribute(r, "true");
  }
  function w(D) {
    const V = Uo.get(D) - 1, B = f.get(D) - 1;
    Uo.set(D, V), f.set(D, B), d.delete(D), V || (Au.has(D) || D.removeAttribute(r), Au.delete(D)), B || D.removeAttribute(o);
  }
  function E(D) {
    for (const V of m)
      if (D.contains(V))
        return !0;
    return !1;
  }
  function R(D) {
    for (const V of m)
      if (V.contains(D))
        return !0;
    return !1;
  }
  function O(D) {
    const V = D.target;
    let B = null, X = !1, Z = V;
    for (; Z && Z !== a; ) {
      if (d.has(Z)) {
        B = Z;
        break;
      }
      p.has(Z) && (X = !0), Z = Z.parentElement;
    }
    B ? (m.add(V), w(B), y(B, [V])) : X && m.add(V);
  }
  function L(D) {
    const V = D.target;
    if (!m.has(V))
      return;
    const B = [];
    let X = V.parentElement;
    for (; X && X !== a; )
      B.push(X), X = X.parentElement;
    queueMicrotask(() => {
      if (h || V.isConnected)
        return;
      m.delete(V);
      let Z = null;
      for (const K of B)
        if (K.isConnected) {
          if (E(K) || R(K))
            break;
          p.has(K) && (Z = K);
        }
      if (Z) {
        for (const K of d)
          Z.contains(K) && w(K);
        _(Z);
      }
    });
  }
  function N(D) {
    !D || v.has(D) || (v.add(D), N(D.parentNode));
  }
  function j(D) {
    if (!(!D || C.has(D))) {
      p.add(D);
      for (const V of D.children)
        if (!EE.has(V.localName))
          if (v.has(V))
            j(V);
          else
            try {
              _(V);
            } catch {
            }
    }
  }
}
hl(fg, "applyAttributeToOthers");
function Xo(n, a, o = "data-aria-hidden") {
  return fg(n, a, o, "aria-hidden");
}
hl(Xo, "hideOthers");
function mS(n, a, o = "data-inert-ed") {
  return fg(n, a, o, "inert");
}
hl(mS, "inertOthers");
function hS() {
  return typeof HTMLElement < "u" && HTMLElement.prototype.hasOwnProperty("inert");
}
hl(hS, "supportsInert");
function AE(n, a, o = "data-suppressed") {
  return (hS() ? mS : Xo)(n, a, o);
}
hl(AE, "suppressOthers");
var DE = Object.defineProperty, Bt = (n, a) => DE(n, "name", { value: a, configurable: !0 }), dg = "Dialog", [vS, R2] = /* @__PURE__ */ Wl(dg), [ME, Yn] = vS(dg), NE = /* @__PURE__ */ Bt((n) => {
  const {
    __scopeDialog: a,
    children: o,
    open: r,
    defaultOpen: s,
    onOpenChange: f,
    modal: d = !0
  } = n, p = x.useRef(null), m = x.useRef(null), { nodes: v, registry: C } = og(), [h, y] = Ma({
    prop: r,
    defaultProp: s ?? !1,
    onChange: f,
    caller: dg
  }), _ = cl(), w = cl(), [E, R] = x.useState(_), [O, L] = x.useState(w), [N, j] = x.useState(() => /* @__PURE__ */ new Set()), [D, V] = x.useState(0);
  return /* @__PURE__ */ b.jsx(
    ME,
    {
      scope: a,
      triggerRef: p,
      contentRef: m,
      contentId: O || w,
      setContentId: L,
      titleId: E || _,
      setTitleId: R,
      descriptionIds: N,
      setDescriptionIds: j,
      titlePresent: D > 0,
      descriptionPresent: N.size > 0,
      setTitleCount: V,
      open: h,
      onOpenChange: y,
      onOpenToggle: x.useCallback(() => y((B) => !B), [y]),
      modal: d,
      branchNodes: v,
      branchRegistry: C,
      children: o
    }
  );
}, "Dialog"), yS = "DialogPortal", [zE, SS] = vS(yS, {
  forceMount: void 0
}), xS = /* @__PURE__ */ Bt((n) => {
  const { __scopeDialog: a, forceMount: o, children: r, container: s } = n, f = Yn(yS, a);
  return /* @__PURE__ */ b.jsx(zE, { scope: a, forceMount: o, children: x.Children.map(r, (d) => /* @__PURE__ */ b.jsx(Mi, { present: o || f.open, children: /* @__PURE__ */ b.jsx(ug, { asChild: !0, container: s, children: d }) })) });
}, "DialogPortal"), Ud = "DialogOverlay", bS = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ Bt(function(a, o) {
    const r = SS(Ud, a.__scopeDialog), { forceMount: s = r.forceMount, ...f } = a, d = Yn(Ud, a.__scopeDialog);
    return d.modal ? /* @__PURE__ */ b.jsx(Mi, { present: s || d.open, children: /* @__PURE__ */ b.jsx(UE, { ...f, ref: o }) }) : null;
  }, "DialogOverlay")
), jE = /* @__PURE__ */ gl("DialogOverlay.RemoveScroll"), UE = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Bt(function(a, o) {
    const { __scopeDialog: r, ...s } = a, f = Yn(Ud, r), d = Z0(), p = Xe(o, d);
    return (
      // Make sure `Content` is scrollable even when it doesn't live inside
      // `RemoveScroll` (eg. when `Overlay` and `Content` are siblings). Nested
      // layers are registered as branches and added as shards so they remain
      // scrollable too. See https://github.com/radix-ui/primitives/issues/3423
      /* @__PURE__ */ b.jsx(
        Ku,
        {
          as: jE,
          allowPinchZoom: !0,
          shards: x.useMemo(
            () => [f.contentRef, ...f.branchNodes.map((m) => ({ current: m }))],
            [f.contentRef, f.branchNodes]
          ),
          children: /* @__PURE__ */ b.jsx(
            We.div,
            {
              "data-state": gg(f.open),
              ...s,
              ref: p,
              style: { pointerEvents: "auto", ...s.style }
            }
          )
        }
      )
    );
  }, "DialogOverlayImpl")
), Bo = "DialogContent", CS = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ Bt(function(a, o) {
    const r = SS(Bo, a.__scopeDialog), { forceMount: s = r.forceMount, ...f } = a, d = Yn(Bo, a.__scopeDialog);
    return /* @__PURE__ */ b.jsx(Mi, { present: s || d.open, children: d.modal ? /* @__PURE__ */ b.jsx(HE, { ...f, ref: o }) : /* @__PURE__ */ b.jsx(LE, { ...f, ref: o }) });
  }, "DialogContent")
), HE = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Bt(function(a, o) {
    const r = Yn(Bo, a.__scopeDialog), s = x.useRef(null), f = Xe(o, r.contentRef, s);
    return x.useEffect(() => {
      const d = s.current;
      if (d) {
        const p = d.ownerDocument;
        return Xo(/* @__PURE__ */ new Set([d]), p.body);
      }
    }, []), /* @__PURE__ */ b.jsx(
      _S,
      {
        ...a,
        ref: f,
        trapFocus: r.open,
        disableOutsidePointerEvents: r.open,
        onCloseAutoFocus: Ie(a.onCloseAutoFocus, (d) => {
          var p;
          d.preventDefault(), (p = r.triggerRef.current) == null || p.focus();
        }),
        onPointerDownOutside: Ie(a.onPointerDownOutside, (d) => {
          const p = d.detail.originalEvent, m = p.button === 0 && p.ctrlKey === !0;
          (p.button === 2 || m) && d.preventDefault();
        }),
        onFocusOutside: Ie(
          a.onFocusOutside,
          (d) => d.preventDefault()
        )
      }
    );
  }, "DialogContentModal")
), LE = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Bt(function(a, o) {
    const r = Yn(Bo, a.__scopeDialog), s = x.useRef(!1), f = x.useRef(!1);
    return /* @__PURE__ */ b.jsx(
      _S,
      {
        ...a,
        ref: o,
        trapFocus: !1,
        disableOutsidePointerEvents: !1,
        onCloseAutoFocus: (d) => {
          var p, m;
          (p = a.onCloseAutoFocus) == null || p.call(a, d), d.defaultPrevented || (s.current || (m = r.triggerRef.current) == null || m.focus(), d.preventDefault()), s.current = !1, f.current = !1;
        },
        onInteractOutside: (d) => {
          var v, C;
          (v = a.onInteractOutside) == null || v.call(a, d), d.defaultPrevented || (s.current = !0, d.detail.originalEvent.type === "pointerdown" && (f.current = !0));
          const p = d.target;
          ((C = r.triggerRef.current) == null ? void 0 : C.contains(p)) && d.preventDefault(), d.detail.originalEvent.type === "focusin" && f.current && d.preventDefault();
        }
      }
    );
  }, "DialogContentNonModal")
), _S = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Bt(function(a, o) {
    const {
      __scopeDialog: r,
      trapFocus: s,
      onOpenAutoFocus: f,
      onCloseAutoFocus: d,
      "aria-describedby": p,
      children: m,
      id: v,
      ...C
    } = a, h = Yn(Bo, r);
    Fo();
    const { setContentId: y } = h;
    return nt(() => (y(Ju(v) || void 0), () => y(void 0)), [v, y]), /* @__PURE__ */ b.jsx(ag, { registry: h.branchRegistry, children: /* @__PURE__ */ b.jsx(
      ig,
      {
        asChild: !0,
        loop: !0,
        trapped: s,
        branches: h.branchNodes,
        onMountAutoFocus: f,
        onUnmountAutoFocus: d,
        children: /* @__PURE__ */ b.jsx(
          ng,
          {
            role: "dialog",
            id: h.contentId,
            "aria-labelledby": h.titlePresent ? h.titleId : void 0,
            "aria-describedby": h.descriptionPresent ? TS(p, ...h.descriptionIds) : p,
            "data-state": gg(h.open),
            ...C,
            ref: o,
            deferPointerDownOutside: !0,
            onDismiss: () => h.onOpenChange(!1),
            children: m
          }
        )
      }
    ) });
  }, "DialogContentImpl")
), wS = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ Bt(function(a, o) {
    const { __scopeDialog: r, id: s, ...f } = a, d = Yn("DialogTitle", r), { setTitleCount: p, setTitleId: m } = d;
    return nt(() => (p((v) => v + 1), () => p((v) => v - 1)), [p]), nt(() => (m(Ju(s) || void 0), () => m(void 0)), [s, m]), /* @__PURE__ */ b.jsx(We.h2, { id: d.titleId, ...f, ref: o });
  }, "DialogTitle")
), ES = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Bt(function(a, o) {
    const { __scopeDialog: r, id: s, ...f } = a, d = Yn("DialogDescription", r), { setDescriptionIds: p } = d, m = cl(), v = Ju(s) || m;
    return nt(() => (p((C) => {
      if (C.has(v))
        return C;
      const h = new Set(C);
      return h.add(v), h;
    }), () => {
      p((C) => {
        const h = new Set(C);
        return h.delete(v), h.size === C.size ? C : h;
      });
    }), [p, v]), /* @__PURE__ */ b.jsx(We.p, { id: v, ...f, ref: o });
  }, "DialogDescription")
), VE = "DialogClose", RS = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ Bt(function(a, o) {
    const { __scopeDialog: r, ...s } = a, f = Yn(VE, r);
    return /* @__PURE__ */ b.jsx(
      We.button,
      {
        type: "button",
        ...s,
        ref: o,
        onClick: Ie(a.onClick, () => f.onOpenChange(!1))
      }
    );
  }, "DialogClose")
);
function TS(...n) {
  const a = /* @__PURE__ */ new Set();
  for (const o of n)
    if (typeof o == "string")
      for (const r of o.trim().split(/\s+/))
        r && a.add(r);
  return a.size > 0 ? Array.from(a).join(" ") : void 0;
}
Bt(TS, "concatAriaDescribedby");
function gg(n) {
  return n ? "open" : "closed";
}
Bt(gg, "getState");
function Ju(n) {
  return typeof n == "number" ? String(n) : n;
}
Bt(Ju, "toValidId");
const BE = ["top", "right", "bottom", "left"], Zl = Math.min, sl = Math.max, Iu = Math.round, Du = Math.floor, fl = (n) => ({
  x: n,
  y: n
}), IE = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function OS(n, a, o) {
  return sl(n, Zl(a, o));
}
function ml(n, a) {
  return typeof n == "function" ? n(a) : n;
}
function Kl(n) {
  return n.split("-")[0];
}
function Ua(n) {
  return n.split("-")[1];
}
function pg(n) {
  return n === "x" ? "y" : "x";
}
function mg(n) {
  return n === "y" ? "height" : "width";
}
function Ln(n) {
  const a = n[0];
  return a === "t" || a === "b" ? "y" : "x";
}
function hg(n) {
  return pg(Ln(n));
}
function PE(n, a, o) {
  o === void 0 && (o = !1);
  const r = Ua(n), s = hg(n), f = mg(s);
  let d = s === "x" ? r === (o ? "end" : "start") ? "right" : "left" : r === "start" ? "bottom" : "top";
  return a.reference[f] > a.floating[f] && (d = Pu(d)), [d, Pu(d)];
}
function qE(n) {
  const a = Pu(n);
  return [Hd(n), a, Hd(a)];
}
function Hd(n) {
  return n.includes("start") ? n.replace("start", "end") : n.replace("end", "start");
}
const Dy = ["left", "right"], My = ["right", "left"], GE = ["top", "bottom"], YE = ["bottom", "top"];
function FE(n, a, o) {
  switch (n) {
    case "top":
    case "bottom":
      return o ? a ? My : Dy : a ? Dy : My;
    case "left":
    case "right":
      return a ? GE : YE;
    default:
      return [];
  }
}
function XE(n, a, o, r) {
  const s = Ua(n);
  let f = FE(Kl(n), o === "start", r);
  return s && (f = f.map((d) => d + "-" + s), a && (f = f.concat(f.map(Hd)))), f;
}
function Pu(n) {
  const a = Kl(n);
  return IE[a] + n.slice(a.length);
}
function kE(n) {
  var a, o, r, s;
  return {
    top: (a = n.top) != null ? a : 0,
    right: (o = n.right) != null ? o : 0,
    bottom: (r = n.bottom) != null ? r : 0,
    left: (s = n.left) != null ? s : 0
  };
}
function AS(n) {
  return typeof n != "number" ? kE(n) : {
    top: n,
    right: n,
    bottom: n,
    left: n
  };
}
function qu(n) {
  const {
    x: a,
    y: o,
    width: r,
    height: s
  } = n;
  return {
    width: r,
    height: s,
    top: o,
    left: a,
    right: a + r,
    bottom: o + s,
    x: a,
    y: o
  };
}
function Ny(n, a, o) {
  let {
    reference: r,
    floating: s
  } = n;
  const f = Ln(a), d = hg(a), p = mg(d), m = Kl(a), v = f === "y", C = r.x + r.width / 2 - s.width / 2, h = r.y + r.height / 2 - s.height / 2, y = r[p] / 2 - s[p] / 2;
  let _;
  switch (m) {
    case "top":
      _ = {
        x: C,
        y: r.y - s.height
      };
      break;
    case "bottom":
      _ = {
        x: C,
        y: r.y + r.height
      };
      break;
    case "right":
      _ = {
        x: r.x + r.width,
        y: h
      };
      break;
    case "left":
      _ = {
        x: r.x - s.width,
        y: h
      };
      break;
    default:
      _ = {
        x: r.x,
        y: r.y
      };
  }
  const w = Ua(a);
  return w && (_[d] += y * (w === "end" ? 1 : -1) * (o && v ? -1 : 1)), _;
}
async function $E(n, a) {
  var o;
  a === void 0 && (a = {});
  const {
    x: r,
    y: s,
    platform: f,
    rects: d,
    elements: p,
    strategy: m
  } = n, {
    boundary: v = "clippingAncestors",
    rootBoundary: C = "viewport",
    elementContext: h = "floating",
    altBoundary: y = !1,
    padding: _ = 0
  } = ml(a, n), w = AS(_), R = p[y ? h === "floating" ? "reference" : "floating" : h], O = qu(await f.getClippingRect({
    element: (o = await (f.isElement == null ? void 0 : f.isElement(R))) == null || o ? R : R.contextElement || await (f.getDocumentElement == null ? void 0 : f.getDocumentElement(p.floating)),
    boundary: v,
    rootBoundary: C,
    strategy: m
  })), L = h === "floating" ? {
    x: r,
    y: s,
    width: d.floating.width,
    height: d.floating.height
  } : d.reference, N = await (f.getOffsetParent == null ? void 0 : f.getOffsetParent(p.floating)), j = await (f.isElement == null ? void 0 : f.isElement(N)) && await (f.getScale == null ? void 0 : f.getScale(N)) || {
    x: 1,
    y: 1
  }, D = qu(f.convertOffsetParentRelativeRectToViewportRelativeRect ? await f.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: p,
    rect: L,
    offsetParent: N,
    strategy: m
  }) : L);
  return {
    top: (O.top - D.top + w.top) / j.y,
    bottom: (D.bottom - O.bottom + w.bottom) / j.y,
    left: (O.left - D.left + w.left) / j.x,
    right: (D.right - O.right + w.right) / j.x
  };
}
const QE = 50, ZE = async (n, a, o) => {
  const {
    placement: r = "bottom",
    strategy: s = "absolute",
    middleware: f = [],
    platform: d
  } = o, p = d.detectOverflow ? d : {
    ...d,
    detectOverflow: $E
  }, m = await (d.isRTL == null ? void 0 : d.isRTL(a));
  let v = await d.getElementRects({
    reference: n,
    floating: a,
    strategy: s
  }), {
    x: C,
    y: h
  } = Ny(v, r, m), y = r, _ = 0;
  const w = {};
  for (let E = 0; E < f.length; E++) {
    const R = f[E];
    if (!R)
      continue;
    const {
      name: O,
      fn: L
    } = R, {
      x: N,
      y: j,
      data: D,
      reset: V
    } = await L({
      x: C,
      y: h,
      initialPlacement: r,
      placement: y,
      strategy: s,
      middlewareData: w,
      rects: v,
      platform: p,
      elements: {
        reference: n,
        floating: a
      }
    });
    C = N ?? C, h = j ?? h, w[O] = {
      ...w[O],
      ...D
    }, V && _ < QE && (_++, typeof V == "object" && (V.placement && (y = V.placement), V.rects && (v = V.rects === !0 ? await d.getElementRects({
      reference: n,
      floating: a,
      strategy: s
    }) : V.rects), {
      x: C,
      y: h
    } = Ny(v, y, m)), E = -1);
  }
  return {
    x: C,
    y: h,
    placement: y,
    strategy: s,
    middlewareData: w
  };
}, KE = (n) => ({
  name: "arrow",
  options: n,
  async fn(a) {
    const {
      x: o,
      y: r,
      placement: s,
      rects: f,
      platform: d,
      elements: p,
      middlewareData: m
    } = a, {
      element: v,
      padding: C = 0
    } = ml(n, a) || {};
    if (v == null)
      return {};
    const h = AS(C), y = {
      x: o,
      y: r
    }, _ = hg(s), w = mg(_), E = await d.getDimensions(v), R = _ === "y", O = R ? "top" : "left", L = R ? "bottom" : "right", N = R ? "clientHeight" : "clientWidth", j = f.reference[w] + f.reference[_] - y[_] - f.floating[w], D = y[_] - f.reference[_], V = await (d.getOffsetParent == null ? void 0 : d.getOffsetParent(v));
    let B = V ? V[N] : 0;
    (!B || !await (d.isElement == null ? void 0 : d.isElement(V))) && (B = p.floating[N] || f.floating[w]);
    const X = j / 2 - D / 2, Z = B / 2 - E[w] / 2 - 1, K = Zl(h[O], Z), ae = Zl(h[L], Z), le = B - E[w] - ae, ce = B / 2 - E[w] / 2 + X, fe = OS(K, ce, le), de = !m.arrow && Ua(s) != null && ce !== fe && f.reference[w] / 2 - (ce < K ? K : ae) - E[w] / 2 < 0, G = de ? ce < K ? ce - K : ce - le : 0;
    return {
      [_]: y[_] + G,
      data: {
        [_]: fe,
        centerOffset: ce - fe - G,
        ...de && {
          alignmentOffset: G
        }
      },
      reset: de
    };
  }
}), JE = function(n) {
  return n === void 0 && (n = {}), {
    name: "flip",
    options: n,
    async fn(a) {
      var o, r;
      const {
        placement: s,
        middlewareData: f,
        rects: d,
        initialPlacement: p,
        platform: m,
        elements: v
      } = a, {
        mainAxis: C = !0,
        crossAxis: h = !0,
        fallbackPlacements: y,
        fallbackStrategy: _ = "bestFit",
        fallbackAxisSideDirection: w = "none",
        flipAlignment: E = !0,
        ...R
      } = ml(n, a);
      if ((o = f.arrow) != null && o.alignmentOffset)
        return {};
      const O = Kl(s), L = Ln(p), N = Kl(p) === p, j = await (m.isRTL == null ? void 0 : m.isRTL(v.floating)), D = y || (N || !E ? [Pu(p)] : qE(p)), V = w !== "none";
      !y && V && D.push(...XE(p, E, w, j));
      const B = [p, ...D], X = await m.detectOverflow(a, R), Z = [];
      let K = ((r = f.flip) == null ? void 0 : r.overflows) || [];
      if (C && Z.push(X[O]), h) {
        const fe = PE(s, d, j);
        Z.push(X[fe[0]], X[fe[1]]);
      }
      if (K = [...K, {
        placement: s,
        overflows: Z
      }], !Z.every((fe) => fe <= 0)) {
        var ae, le;
        const fe = (((ae = f.flip) == null ? void 0 : ae.index) || 0) + 1, de = B[fe];
        if (de && (!(h === "alignment" ? L !== Ln(de) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        K.every((F) => Ln(F.placement) === L ? F.overflows[0] > 0 : !0)))
          return {
            data: {
              index: fe,
              overflows: K
            },
            reset: {
              placement: de
            }
          };
        let G = (le = K.filter((Y) => Y.overflows[0] <= 0).sort((Y, F) => Y.overflows[1] - F.overflows[1])[0]) == null ? void 0 : le.placement;
        if (!G)
          switch (_) {
            case "bestFit": {
              var ce;
              const Y = (ce = K.filter((F) => {
                if (V) {
                  const te = Ln(F.placement);
                  return te === L || // Create a bias to the `y` side axis due to horizontal
                  // reading directions favoring greater width.
                  te === "y";
                }
                return !0;
              }).map((F) => [F.placement, F.overflows.filter((te) => te > 0).reduce((te, ne) => te + ne, 0)]).sort((F, te) => F[1] - te[1])[0]) == null ? void 0 : ce[0];
              Y && (G = Y);
              break;
            }
            case "initialPlacement":
              G = p;
              break;
          }
        if (s !== G)
          return {
            reset: {
              placement: G
            }
          };
      }
      return {};
    }
  };
};
function zy(n, a) {
  return {
    top: n.top - a.height,
    right: n.right - a.width,
    bottom: n.bottom - a.height,
    left: n.left - a.width
  };
}
function jy(n) {
  return BE.some((a) => n[a] >= 0);
}
const WE = function(n) {
  return n === void 0 && (n = {}), {
    name: "hide",
    options: n,
    async fn(a) {
      const {
        rects: o,
        platform: r
      } = a, {
        strategy: s = "referenceHidden",
        ...f
      } = ml(n, a);
      switch (s) {
        case "referenceHidden": {
          const d = await r.detectOverflow(a, {
            ...f,
            elementContext: "reference"
          }), p = zy(d, o.reference);
          return {
            data: {
              referenceHiddenOffsets: p,
              referenceHidden: jy(p)
            }
          };
        }
        case "escaped": {
          const d = await r.detectOverflow(a, {
            ...f,
            altBoundary: !0
          }), p = zy(d, o.floating);
          return {
            data: {
              escapedOffsets: p,
              escaped: jy(p)
            }
          };
        }
        default:
          return {};
      }
    }
  };
}, DS = /* @__PURE__ */ new Set(["left", "top"]);
async function eR(n, a) {
  const {
    placement: o,
    platform: r,
    elements: s
  } = n, f = await (r.isRTL == null ? void 0 : r.isRTL(s.floating)), d = Kl(o), p = Ua(o), m = Ln(o) === "y", v = DS.has(d) ? -1 : 1, C = f && m ? -1 : 1, h = ml(a, n);
  let {
    mainAxis: y,
    crossAxis: _,
    alignmentAxis: w
  } = typeof h == "number" ? {
    mainAxis: h,
    crossAxis: 0,
    alignmentAxis: null
  } : {
    mainAxis: h.mainAxis || 0,
    crossAxis: h.crossAxis || 0,
    alignmentAxis: h.alignmentAxis
  };
  return p && typeof w == "number" && (_ = p === "end" ? w * -1 : w), m ? {
    x: _ * C,
    y: y * v
  } : {
    x: y * v,
    y: _ * C
  };
}
const tR = function(n) {
  return n === void 0 && (n = 0), {
    name: "offset",
    options: n,
    async fn(a) {
      var o, r;
      const {
        x: s,
        y: f,
        placement: d,
        middlewareData: p
      } = a, m = await eR(a, n);
      return d === ((o = p.offset) == null ? void 0 : o.placement) && (r = p.arrow) != null && r.alignmentOffset ? {} : {
        x: s + m.x,
        y: f + m.y,
        data: {
          ...m,
          placement: d
        }
      };
    }
  };
}, nR = function(n) {
  return n === void 0 && (n = {}), {
    name: "shift",
    options: n,
    async fn(a) {
      const {
        x: o,
        y: r,
        placement: s,
        platform: f
      } = a, {
        mainAxis: d = !0,
        crossAxis: p = !1,
        limiter: m = {
          fn: (L) => {
            let {
              x: N,
              y: j
            } = L;
            return {
              x: N,
              y: j
            };
          }
        },
        ...v
      } = ml(n, a), C = {
        x: o,
        y: r
      }, h = await f.detectOverflow(a, v), y = Ln(s), _ = pg(y);
      let w = C[_], E = C[y];
      const R = (L, N) => OS(N + h[L === "y" ? "top" : "left"], N, N - h[L === "y" ? "bottom" : "right"]);
      d && (w = R(_, w)), p && (E = R(y, E));
      const O = m.fn({
        ...a,
        [_]: w,
        [y]: E
      });
      return {
        ...O,
        data: {
          x: O.x - o,
          y: O.y - r,
          enabled: {
            [_]: d,
            [y]: p
          }
        }
      };
    }
  };
}, lR = function(n) {
  return n === void 0 && (n = {}), {
    options: n,
    fn(a) {
      var o, r;
      const {
        x: s,
        y: f,
        placement: d,
        rects: p,
        middlewareData: m
      } = a, {
        offset: v = 0,
        mainAxis: C = !0,
        crossAxis: h = !0
      } = ml(n, a), y = {
        x: s,
        y: f
      }, _ = Ln(d), w = pg(_);
      let E = y[w], R = y[_];
      const O = ml(v, a), L = typeof O == "number" ? {
        mainAxis: O,
        crossAxis: 0
      } : {
        mainAxis: (o = O.mainAxis) != null ? o : 0,
        crossAxis: (r = O.crossAxis) != null ? r : 0
      };
      if (C) {
        const D = w === "y" ? "height" : "width", V = p.reference[w] - p.floating[D] + L.mainAxis, B = p.reference[w] + p.reference[D] - L.mainAxis;
        E < V ? E = V : E > B && (E = B);
      }
      if (h) {
        var N, j;
        const D = w === "y" ? "width" : "height", V = DS.has(Kl(d)), B = p.reference[_] - p.floating[D] + (V && ((N = m.offset) == null ? void 0 : N[_]) || 0) + (V ? 0 : L.crossAxis), X = p.reference[_] + p.reference[D] + (V ? 0 : ((j = m.offset) == null ? void 0 : j[_]) || 0) - (V ? L.crossAxis : 0);
        R < B ? R = B : R > X && (R = X);
      }
      return {
        [w]: E,
        [_]: R
      };
    }
  };
}, iR = function(n) {
  return n === void 0 && (n = {}), {
    name: "size",
    options: n,
    async fn(a) {
      const {
        placement: o,
        rects: r,
        platform: s,
        elements: f
      } = a, {
        apply: d = () => {
        },
        ...p
      } = ml(n, a), m = await s.detectOverflow(a, p), v = Kl(o), C = Ua(o), h = Ln(o) === "y", {
        width: y,
        height: _
      } = r.floating;
      let w, E;
      v === "top" || v === "bottom" ? (w = v, E = C === (await (s.isRTL == null ? void 0 : s.isRTL(f.floating)) ? "start" : "end") ? "left" : "right") : (E = v, w = C === "end" ? "top" : "bottom");
      const R = _ - m.top - m.bottom, O = y - m.left - m.right, L = Zl(_ - m[w], R), N = Zl(y - m[E], O), j = a.middlewareData.shift, D = !j;
      let V = L, B = N;
      j != null && j.enabled.x && (B = O), j != null && j.enabled.y && (V = R), D && !C && (h ? B = y - 2 * sl(m.left, m.right) : V = _ - 2 * sl(m.top, m.bottom)), await d({
        ...a,
        availableWidth: B,
        availableHeight: V
      });
      const X = await s.getDimensions(f.floating);
      return y !== X.width || _ !== X.height ? {
        reset: {
          rects: !0
        }
      } : {};
    }
  };
};
function Wu() {
  return typeof window < "u";
}
function Ha(n) {
  return MS(n) ? (n.nodeName || "").toLowerCase() : "#document";
}
function Lt(n) {
  var a;
  return (n == null || (a = n.ownerDocument) == null ? void 0 : a.defaultView) || window;
}
function vl(n) {
  var a;
  return (a = (MS(n) ? n.ownerDocument : n.document) || window.document) == null ? void 0 : a.documentElement;
}
function MS(n) {
  return Wu() ? n instanceof Node || n instanceof Lt(n).Node : !1;
}
function Pn(n) {
  return Wu() ? n instanceof Element || n instanceof Lt(n).Element : !1;
}
function ei(n) {
  return Wu() ? n instanceof HTMLElement || n instanceof Lt(n).HTMLElement : !1;
}
function Uy(n) {
  return !Wu() || typeof ShadowRoot > "u" ? !1 : n instanceof ShadowRoot || n instanceof Lt(n).ShadowRoot;
}
function ec(n) {
  const {
    overflow: a,
    overflowX: o,
    overflowY: r,
    display: s
  } = qn(n);
  return /auto|scroll|overlay|hidden|clip/.test(a + r + o) && s !== "inline" && s !== "contents";
}
function aR(n) {
  return /^(table|td|th)$/.test(Ha(n));
}
function tc(n) {
  try {
    if (n.matches(":popover-open"))
      return !0;
  } catch {
  }
  try {
    return n.matches(":modal");
  } catch {
    return !1;
  }
}
const oR = /transform|translate|scale|rotate|perspective|filter/, rR = /paint|layout|strict|content/, Ri = (n) => !!n && n !== "none";
let dd;
function vg(n) {
  const a = Pn(n) ? qn(n) : n;
  return Ri(a.transform) || Ri(a.translate) || Ri(a.scale) || Ri(a.rotate) || Ri(a.perspective) || !yg() && (Ri(a.backdropFilter) || Ri(a.filter)) || oR.test(a.willChange || "") || rR.test(a.contain || "");
}
function uR(n) {
  let a = Oi(n);
  for (; ei(a) && !Io(a); ) {
    if (vg(a))
      return a;
    if (tc(a))
      return null;
    a = Oi(a);
  }
  return null;
}
function yg() {
  return dd == null && (dd = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), dd;
}
function Io(n) {
  return /^(html|body|#document)$/.test(Ha(n));
}
function qn(n) {
  return Lt(n).getComputedStyle(n);
}
function nc(n) {
  return Pn(n) ? {
    scrollLeft: n.scrollLeft,
    scrollTop: n.scrollTop
  } : {
    scrollLeft: n.scrollX,
    scrollTop: n.scrollY
  };
}
function Oi(n) {
  if (Ha(n) === "html")
    return n;
  const a = (
    // Step into the shadow DOM of the parent of a slotted node.
    n.assignedSlot || // DOM Element detected.
    n.parentNode || // ShadowRoot detected.
    Uy(n) && n.host || // Fallback.
    vl(n)
  );
  return Uy(a) ? a.host : a;
}
function NS(n) {
  const a = Oi(n);
  return Io(a) ? (n.ownerDocument || n).body : ei(a) && ec(a) ? a : NS(a);
}
function Po(n, a, o) {
  var r;
  a === void 0 && (a = []), o === void 0 && (o = !0);
  const s = NS(n), f = s === ((r = n.ownerDocument) == null ? void 0 : r.body), d = Lt(s);
  if (f) {
    const p = Ld(d);
    return a.concat(d, d.visualViewport || [], ec(s) ? s : [], p && o ? Po(p) : []);
  } else
    return a.concat(s, Po(s, [], o));
}
function Ld(n) {
  return n.parent && Object.getPrototypeOf(n.parent) ? n.frameElement : null;
}
function zS(n) {
  const a = qn(n);
  let o = parseFloat(a.width) || 0, r = parseFloat(a.height) || 0;
  const s = ei(n), f = s ? n.offsetWidth : o, d = s ? n.offsetHeight : r, p = Iu(o) !== f || Iu(r) !== d;
  return p && (o = f, r = d), {
    width: o,
    height: r,
    $: p
  };
}
function Sg(n) {
  return Pn(n) ? n : n.contextElement;
}
function Ta(n) {
  const a = Sg(n);
  if (!ei(a))
    return fl(1);
  const o = a.getBoundingClientRect(), {
    width: r,
    height: s,
    $: f
  } = zS(a);
  let d = (f ? Iu(o.width) : o.width) / r, p = (f ? Iu(o.height) : o.height) / s;
  return (!d || !Number.isFinite(d)) && (d = 1), (!p || !Number.isFinite(p)) && (p = 1), {
    x: d,
    y: p
  };
}
const cR = /* @__PURE__ */ fl(0);
function jS(n) {
  const a = Lt(n);
  return !yg() || !a.visualViewport ? cR : {
    x: a.visualViewport.offsetLeft,
    y: a.visualViewport.offsetTop
  };
}
function sR(n, a, o) {
  return a === void 0 && (a = !1), !!o && a && o === Lt(n);
}
function Ai(n, a, o, r) {
  a === void 0 && (a = !1), o === void 0 && (o = !1);
  const s = n.getBoundingClientRect(), f = Sg(n);
  let d = fl(1);
  a && (r ? Pn(r) && (d = Ta(r)) : d = Ta(n));
  const p = sR(f, o, r) ? jS(f) : fl(0);
  let m = (s.left + p.x) / d.x, v = (s.top + p.y) / d.y, C = s.width / d.x, h = s.height / d.y;
  if (f && r) {
    const y = Lt(f), _ = Pn(r) ? Lt(r) : r;
    let w = y, E = Ld(w);
    for (; E && _ !== w; ) {
      const R = Ta(E), O = E.getBoundingClientRect(), L = qn(E), N = O.left + (E.clientLeft + parseFloat(L.paddingLeft)) * R.x, j = O.top + (E.clientTop + parseFloat(L.paddingTop)) * R.y;
      m *= R.x, v *= R.y, C *= R.x, h *= R.y, m += N, v += j, w = Lt(E), E = Ld(w);
    }
  }
  return qu({
    width: C,
    height: h,
    x: m,
    y: v
  });
}
function lc(n, a) {
  const o = nc(n).scrollLeft;
  return a ? a.left + o : Ai(vl(n)).left + o;
}
function US(n, a) {
  const o = n.getBoundingClientRect(), r = o.left + a.scrollLeft - lc(n, o), s = o.top + a.scrollTop;
  return {
    x: r,
    y: s
  };
}
function fR(n) {
  let {
    elements: a,
    rect: o,
    offsetParent: r,
    strategy: s
  } = n;
  const f = s === "fixed", d = vl(r), p = a ? tc(a.floating) : !1;
  if (r === d || p && f)
    return o;
  let m = {
    scrollLeft: 0,
    scrollTop: 0
  }, v = fl(1);
  const C = fl(0), h = ei(r);
  if ((h || !f) && ((Ha(r) !== "body" || ec(d)) && (m = nc(r)), h)) {
    const _ = Ai(r);
    v = Ta(r), C.x = _.x + r.clientLeft, C.y = _.y + r.clientTop;
  }
  const y = d && !h && !f ? US(d, m) : fl(0);
  return {
    width: o.width * v.x,
    height: o.height * v.y,
    x: o.x * v.x - m.scrollLeft * v.x + C.x + y.x,
    y: o.y * v.y - m.scrollTop * v.y + C.y + y.y
  };
}
function dR(n) {
  return n.getClientRects ? Array.from(n.getClientRects()) : [];
}
function gR(n) {
  const a = nc(n), o = n.ownerDocument.body, r = sl(n.scrollWidth, n.clientWidth, o.scrollWidth, o.clientWidth), s = sl(n.scrollHeight, n.clientHeight, o.scrollHeight, o.clientHeight);
  let f = -a.scrollLeft + lc(n);
  const d = -a.scrollTop;
  return qn(o).direction === "rtl" && (f += sl(n.clientWidth, o.clientWidth) - r), {
    width: r,
    height: s,
    x: f,
    y: d
  };
}
const pR = 25;
function mR(n, a, o) {
  o === void 0 && (o = "viewport");
  const r = o === "layoutViewport", s = Lt(n), f = vl(n), d = s.visualViewport;
  let p = f.clientWidth, m = f.clientHeight, v = 0, C = 0;
  if (d) {
    const y = !yg() || a === "fixed";
    r ? y || (v = -d.offsetLeft, C = -d.offsetTop) : (p = d.width, m = d.height, y && (v = d.offsetLeft, C = d.offsetTop));
  }
  if (lc(f) <= 0) {
    const y = f.ownerDocument, _ = y.body, w = getComputedStyle(_), E = y.compatMode === "CSS1Compat" && parseFloat(w.marginLeft) + parseFloat(w.marginRight) || 0, R = Math.abs(f.clientWidth - _.clientWidth - E), O = getComputedStyle(f).scrollbarGutter === "stable both-edges" ? R / 2 : R;
    O <= pR && (p -= O);
  }
  return {
    width: p,
    height: m,
    x: v,
    y: C
  };
}
function hR(n, a) {
  const o = Ai(n, !0, a === "fixed"), r = o.top + n.clientTop, s = o.left + n.clientLeft, f = Ta(n), d = n.clientWidth * f.x, p = n.clientHeight * f.y, m = s * f.x, v = r * f.y;
  return {
    width: d,
    height: p,
    x: m,
    y: v
  };
}
function Hy(n, a, o) {
  let r;
  if (a === "viewport" || a === "layoutViewport")
    r = mR(n, o, a);
  else if (a === "document")
    r = gR(vl(n));
  else if (Pn(a))
    r = hR(a, o);
  else {
    const s = jS(n);
    r = {
      x: a.x - s.x,
      y: a.y - s.y,
      width: a.width,
      height: a.height
    };
  }
  return qu(r);
}
function vR(n, a) {
  const o = a.get(n);
  if (o)
    return o;
  let r = Po(n, [], !1).filter((p) => Pn(p) && Ha(p) !== "body"), s = null;
  const f = qn(n).position === "fixed";
  let d = f ? Oi(n) : n;
  for (; Pn(d) && !Io(d); ) {
    const p = qn(d), m = vg(d), v = s ? s.position : f ? "fixed" : "";
    !m && (v === "fixed" || v === "absolute" && p.position === "static") ? r = r.filter((h) => h !== d) : s = p, d = Oi(d);
  }
  return a.set(n, r), r;
}
function yR(n) {
  let {
    element: a,
    boundary: o,
    rootBoundary: r,
    strategy: s
  } = n;
  const d = [...o === "clippingAncestors" ? tc(a) ? [] : vR(a, this._c) : [].concat(o), r], p = Hy(a, d[0], s);
  let m = p.top, v = p.right, C = p.bottom, h = p.left;
  for (let y = 1; y < d.length; y++) {
    const _ = Hy(a, d[y], s);
    m = sl(_.top, m), v = Zl(_.right, v), C = Zl(_.bottom, C), h = sl(_.left, h);
  }
  return {
    width: v - h,
    height: C - m,
    x: h,
    y: m
  };
}
function SR(n) {
  const {
    width: a,
    height: o
  } = zS(n);
  return {
    width: a,
    height: o
  };
}
function xR(n, a, o) {
  const r = ei(a), s = vl(a), f = o === "fixed", d = Ai(n, !0, f, a);
  let p = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const m = fl(0);
  if ((r || !f) && ((Ha(a) !== "body" || ec(s)) && (p = nc(a)), r)) {
    const y = Ai(a, !0, f, a);
    m.x = y.x + a.clientLeft, m.y = y.y + a.clientTop;
  }
  !r && s && (m.x = lc(s));
  const v = s && !r && !f ? US(s, p) : fl(0), C = d.left + p.scrollLeft - m.x - v.x, h = d.top + p.scrollTop - m.y - v.y;
  return {
    x: C,
    y: h,
    width: d.width,
    height: d.height
  };
}
function gd(n) {
  return qn(n).position === "static";
}
function Ly(n, a) {
  if (!ei(n) || qn(n).position === "fixed")
    return null;
  if (a)
    return a(n);
  let o = n.offsetParent;
  return vl(n) === o && (o = o.ownerDocument.body), o;
}
function HS(n, a) {
  const o = Lt(n);
  if (tc(n))
    return o;
  if (!ei(n)) {
    let s = Oi(n);
    for (; s && !Io(s); ) {
      if (Pn(s) && !gd(s))
        return s;
      s = Oi(s);
    }
    return o;
  }
  let r = Ly(n, a);
  for (; r && aR(r) && gd(r); )
    r = Ly(r, a);
  return r && Io(r) && gd(r) && !vg(r) ? o : r || uR(n) || o;
}
const bR = async function(n) {
  const a = this.getOffsetParent || HS, o = this.getDimensions, r = await o(n.floating);
  return {
    reference: xR(n.reference, await a(n.floating), n.strategy),
    floating: {
      x: 0,
      y: 0,
      width: r.width,
      height: r.height
    }
  };
};
function CR(n) {
  return qn(n).direction === "rtl";
}
const _R = {
  convertOffsetParentRelativeRectToViewportRelativeRect: fR,
  getDocumentElement: vl,
  getClippingRect: yR,
  getOffsetParent: HS,
  getElementRects: bR,
  getClientRects: dR,
  getDimensions: SR,
  getScale: Ta,
  isElement: Pn,
  isRTL: CR
};
function LS(n, a) {
  return n.x === a.x && n.y === a.y && n.width === a.width && n.height === a.height;
}
function wR(n, a, o) {
  let r = null, s;
  const f = vl(n);
  function d() {
    var C;
    clearTimeout(s), (C = r) == null || C.disconnect(), r = null;
  }
  function p(C, h) {
    C === void 0 && (C = !1), h === void 0 && (h = 1), d();
    const y = n.getBoundingClientRect(), {
      left: _,
      top: w,
      width: E,
      height: R
    } = y;
    if (C || a(), !E || !R)
      return;
    const O = Du(w), L = Du(f.clientWidth - (_ + E)), N = Du(f.clientHeight - (w + R)), j = Du(_), V = {
      rootMargin: -O + "px " + -L + "px " + -N + "px " + -j + "px",
      threshold: sl(0, Zl(1, h)) || 1
    };
    let B = !0;
    function X(Z) {
      const K = Z[0].intersectionRatio;
      if (!LS(y, n.getBoundingClientRect()))
        return p();
      if (K !== h) {
        if (!B)
          return p();
        K ? p(!1, K) : s = setTimeout(() => {
          p(!1, 1e-7);
        }, 1e3);
      }
      B = !1;
    }
    try {
      r = new IntersectionObserver(X, {
        ...V,
        // Handle <iframe>s
        root: f.ownerDocument
      });
    } catch {
      r = new IntersectionObserver(X, V);
    }
    r.observe(n);
  }
  const m = Lt(n), v = () => p(o);
  return m.addEventListener("resize", v), p(!0), () => {
    m.removeEventListener("resize", v), d();
  };
}
function ER(n, a, o, r) {
  r === void 0 && (r = {});
  const {
    ancestorScroll: s = !0,
    ancestorResize: f = !0,
    elementResize: d = typeof ResizeObserver == "function",
    layoutShift: p = typeof IntersectionObserver == "function",
    animationFrame: m = !1
  } = r, v = Sg(n), C = s || f ? [...v ? Po(v) : [], ...a ? Po(a) : []] : [];
  C.forEach((O) => {
    s && O.addEventListener("scroll", o), f && O.addEventListener("resize", o);
  });
  const h = v && p ? wR(v, o, f) : null;
  let y = -1, _ = null;
  d && (_ = new ResizeObserver((O) => {
    let [L] = O;
    L && L.target === v && _ && a && (_.unobserve(a), cancelAnimationFrame(y), y = requestAnimationFrame(() => {
      var N;
      (N = _) == null || N.observe(a);
    })), o();
  }), v && !m && _.observe(v), a && _.observe(a));
  let w, E = m ? Ai(n) : null;
  m && R();
  function R() {
    const O = Ai(n);
    E && !LS(E, O) && o(), E = O, w = requestAnimationFrame(R);
  }
  return o(), () => {
    var O;
    C.forEach((L) => {
      s && L.removeEventListener("scroll", o), f && L.removeEventListener("resize", o);
    }), h == null || h(), (O = _) == null || O.disconnect(), _ = null, m && cancelAnimationFrame(w);
  };
}
const RR = tR, TR = nR, OR = JE, AR = iR, DR = WE, Vy = KE, MR = lR, NR = (n, a, o) => {
  const r = /* @__PURE__ */ new Map(), s = o ?? {}, f = {
    ..._R,
    ...s.platform,
    _c: r
  };
  return ZE(n, a, {
    ...s,
    platform: f
  });
};
var zR = typeof document < "u", jR = function() {
}, Hu = zR ? x.useLayoutEffect : jR;
function Gu(n, a) {
  if (n === a)
    return !0;
  if (typeof n != typeof a)
    return !1;
  if (typeof n == "function" && n.toString() === a.toString())
    return !0;
  let o, r, s;
  if (n && a && typeof n == "object") {
    if (Array.isArray(n)) {
      if (o = n.length, o !== a.length) return !1;
      for (r = o; r-- !== 0; )
        if (!Gu(n[r], a[r]))
          return !1;
      return !0;
    }
    if (s = Object.keys(n), o = s.length, o !== Object.keys(a).length)
      return !1;
    for (r = o; r-- !== 0; )
      if (!{}.hasOwnProperty.call(a, s[r]))
        return !1;
    for (r = o; r-- !== 0; ) {
      const f = s[r];
      if (!(f === "_owner" && n.$$typeof) && !Gu(n[f], a[f]))
        return !1;
    }
    return !0;
  }
  return n !== n && a !== a;
}
function VS(n) {
  return typeof window > "u" ? 1 : (n.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function By(n, a) {
  const o = VS(n);
  return Math.round(a * o) / o;
}
function pd(n) {
  const a = x.useRef(n);
  return Hu(() => {
    a.current = n;
  }), a;
}
function UR(n) {
  n === void 0 && (n = {});
  const {
    placement: a = "bottom",
    strategy: o = "absolute",
    middleware: r = [],
    platform: s,
    elements: {
      reference: f,
      floating: d
    } = {},
    transform: p = !0,
    whileElementsMounted: m,
    open: v
  } = n, [C, h] = x.useState({
    x: 0,
    y: 0,
    strategy: o,
    placement: a,
    middlewareData: {},
    isPositioned: !1
  }), [y, _] = x.useState(r);
  Gu(y, r) || _(r);
  const [w, E] = x.useState(null), [R, O] = x.useState(null), L = x.useCallback((F) => {
    F !== V.current && (V.current = F, E(F));
  }, []), N = x.useCallback((F) => {
    F !== B.current && (B.current = F, O(F));
  }, []), j = f || w, D = d || R, V = x.useRef(null), B = x.useRef(null), X = x.useRef(C), Z = m != null, K = pd(m), ae = pd(s), le = pd(v), ce = x.useCallback(() => {
    if (!V.current || !B.current)
      return;
    const F = {
      placement: a,
      strategy: o,
      middleware: y
    };
    ae.current && (F.platform = ae.current), NR(V.current, B.current, F).then((te) => {
      const ne = {
        ...te,
        // The floating element's position may be recomputed while it's closed
        // but still mounted (such as when transitioning out). To ensure
        // `isPositioned` will be `false` initially on the next open, avoid
        // setting it to `true` when `open === false` (must be specified).
        isPositioned: le.current !== !1
      };
      fe.current && !Gu(X.current, ne) && (X.current = ne, Yo.flushSync(() => {
        h(ne);
      }));
    });
  }, [y, a, o, ae, le]);
  Hu(() => {
    v === !1 && X.current.isPositioned && (X.current.isPositioned = !1, h((F) => ({
      ...F,
      isPositioned: !1
    })));
  }, [v]);
  const fe = x.useRef(!1);
  Hu(() => (fe.current = !0, () => {
    fe.current = !1;
  }), []), Hu(() => {
    if (j && (V.current = j), D && (B.current = D), j && D) {
      if (K.current)
        return K.current(j, D, ce);
      ce();
    }
  }, [j, D, ce, K, Z]);
  const de = x.useMemo(() => ({
    reference: V,
    floating: B,
    setReference: L,
    setFloating: N
  }), [L, N]), G = x.useMemo(() => ({
    reference: j,
    floating: D
  }), [j, D]), Y = x.useMemo(() => {
    const F = {
      position: o,
      left: 0,
      top: 0
    };
    if (!G.floating)
      return F;
    const te = By(G.floating, C.x), ne = By(G.floating, C.y);
    return p ? {
      ...F,
      transform: "translate(" + te + "px, " + ne + "px)",
      ...VS(G.floating) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: o,
      left: te,
      top: ne
    };
  }, [o, p, G.floating, C.x, C.y]);
  return x.useMemo(() => ({
    ...C,
    update: ce,
    refs: de,
    elements: G,
    floatingStyles: Y
  }), [C, ce, de, G, Y]);
}
const HR = (n) => {
  function a(o) {
    return {}.hasOwnProperty.call(o, "current");
  }
  return {
    name: "arrow",
    options: n,
    fn(o) {
      const {
        element: r,
        padding: s
      } = typeof n == "function" ? n(o) : n;
      return r && a(r) ? r.current != null ? Vy({
        element: r.current,
        padding: s
      }).fn(o) : {} : r ? Vy({
        element: r,
        padding: s
      }).fn(o) : {};
    }
  };
}, LR = (n, a) => {
  const o = RR(n);
  return {
    name: o.name,
    fn: o.fn,
    options: [n, a]
  };
}, VR = (n, a) => {
  const o = TR(n);
  return {
    name: o.name,
    fn: o.fn,
    options: [n, a]
  };
}, BR = (n, a) => ({
  fn: MR(n).fn,
  options: [n, a]
}), IR = (n, a) => {
  const o = OR(n);
  return {
    name: o.name,
    fn: o.fn,
    options: [n, a]
  };
}, PR = (n, a) => {
  const o = AR(n);
  return {
    name: o.name,
    fn: o.fn,
    options: [n, a]
  };
}, qR = (n, a) => {
  const o = DR(n);
  return {
    name: o.name,
    fn: o.fn,
    options: [n, a]
  };
}, GR = (n, a) => {
  const o = HR(n);
  return {
    name: o.name,
    fn: o.fn,
    options: [n, a]
  };
};
var YR = Object.defineProperty, $l = (n, a) => YR(n, "name", { value: a, configurable: !0 }), Iy = {
  Partial: "partial"
}, Py = {
  Optimized: "optimized",
  Always: "always"
}, BS = "Popper", [IS, ic] = /* @__PURE__ */ Wl(BS), [FR, PS] = IS(BS), qS = /* @__PURE__ */ $l((n) => {
  const { __scopePopper: a, children: o } = n, [r, s] = x.useState(null), [f, d] = x.useState(void 0);
  return /* @__PURE__ */ b.jsx(
    FR,
    {
      scope: a,
      anchor: r,
      onAnchorChange: s,
      placementState: f,
      setPlacementState: d,
      children: o
    }
  );
}, "Popper"), XR = "PopperAnchor", GS = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ $l(function(a, o) {
    const { __scopePopper: r, virtualRef: s, ...f } = a, d = PS(XR, r), p = x.useRef(null), m = d.onAnchorChange, v = x.useCallback(
      (E) => {
        p.current = E, E && m(E);
      },
      [m]
    ), C = Xe(o, v), h = x.useRef(null);
    x.useEffect(() => {
      if (!s)
        return;
      const E = h.current;
      h.current = s.current, E !== h.current && m(h.current);
    });
    const y = d.placementState && ac(d.placementState), _ = y == null ? void 0 : y[0], w = y == null ? void 0 : y[1];
    return s ? null : /* @__PURE__ */ b.jsx(
      We.div,
      {
        "data-radix-popper-side": _,
        "data-radix-popper-align": w,
        ...f,
        ref: C
      }
    );
  }, "PopperAnchor")
), YS = "PopperContent", [kR, T2] = IS(YS), FS = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ $l(function(a, o) {
    var be, ee, J, re, ye, Ee, Oe;
    const {
      __scopePopper: r,
      side: s = "bottom",
      sideOffset: f = 0,
      align: d = "center",
      alignOffset: p = 0,
      arrowPadding: m = 0,
      avoidCollisions: v = !0,
      collisionBoundary: C = [],
      collisionPadding: h = 0,
      sticky: y = Iy.Partial,
      hideWhenDetached: _ = !1,
      updatePositionStrategy: w = Py.Optimized,
      onPlaced: E,
      ...R
    } = a, O = PS(YS, r), [L, N] = x.useState(null), j = Xe(o, N), [D, V] = x.useState(null), B = Kd(D), X = (B == null ? void 0 : B.width) ?? 0, Z = (B == null ? void 0 : B.height) ?? 0, K = s + (d !== "center" ? "-" + d : ""), ae = typeof h == "number" ? h : { top: 0, right: 0, bottom: 0, left: 0, ...h }, le = Array.isArray(C) ? C : [C], ce = le.length > 0, fe = {
      padding: ae,
      boundary: le.filter(XS),
      // with `strategy: 'fixed'`, this is the only way to get it to respect boundaries
      altBoundary: ce
    }, { refs: de, floatingStyles: G, placement: Y, isPositioned: F, middlewareData: te } = UR({
      // default to `fixed` strategy so users don't have to pick and we also avoid focus scroll issues
      strategy: "fixed",
      placement: K,
      whileElementsMounted: /* @__PURE__ */ $l((...dt) => ER(...dt, {
        animationFrame: w === Py.Always
      }), "whileElementsMounted"),
      elements: {
        reference: O.anchor
      },
      middleware: [
        LR({ mainAxis: f + Z, alignmentAxis: p }),
        v && VR({
          mainAxis: !0,
          crossAxis: !1,
          // Spread rather than passing `limiter: undefined`, which
          // `exactOptionalPropertyTypes` rejects for Floating UI's optional option.
          ...y === Iy.Partial ? { limiter: BR() } : {},
          ...fe
        }),
        v && IR({ ...fe }),
        PR({
          ...fe,
          apply: /* @__PURE__ */ $l(({ elements: dt, rects: $e, availableWidth: Ne, availableHeight: en }) => {
            const { width: ni, height: _n } = $e.reference, Fn = dt.floating.style;
            Fn.setProperty("--radix-popper-available-width", `${Ne}px`), Fn.setProperty("--radix-popper-available-height", `${en}px`), Fn.setProperty("--radix-popper-anchor-width", `${ni}px`), Fn.setProperty("--radix-popper-anchor-height", `${_n}px`);
          }, "apply")
        }),
        D && GR({ element: D, padding: m }),
        $R({ arrowWidth: X, arrowHeight: Z }),
        _ && // `hide` detects whether the anchor (reference) is clipped, so when
        // no explicit `collisionBoundary` is set we omit `boundary` entirely
        // and fall back to Floating UI's default clipping ancestors (e.g. a
        // scrollable menu). This lets an occluded submenu hide once its anchor
        // scrolls out of view (#3237). The collision/size middlewares
        // deliberately keep the viewport-based default to avoid clamping
        // content rendered inside transformed or overflow-clipping portal
        // containers. The key is omitted rather than set to `undefined`
        // because `exactOptionalPropertyTypes` rejects the explicit value.
        qR(
          ce ? { strategy: "referenceHidden", ...fe } : {
            strategy: "referenceHidden",
            padding: fe.padding,
            altBoundary: fe.altBoundary
          }
        )
      ]
    }), ne = O.setPlacementState;
    nt(() => (ne(Y), () => {
      ne(void 0);
    }), [Y, ne]);
    const [Se, Ue] = ac(Y), ke = In(E);
    nt(() => {
      F && (ke == null || ke());
    }, [F, ke]);
    const M = (be = te.arrow) == null ? void 0 : be.x, Q = (ee = te.arrow) == null ? void 0 : ee.y, ie = ((J = te.arrow) == null ? void 0 : J.centerOffset) !== 0, [oe, xe] = x.useState();
    return nt(() => {
      L && xe(window.getComputedStyle(L).zIndex);
    }, [L]), /* @__PURE__ */ b.jsx(
      "div",
      {
        ref: de.setFloating,
        "data-radix-popper-content-wrapper": "",
        style: {
          ...G,
          transform: F ? G.transform : "translate(0, -200%)",
          // keep off the page when measuring
          minWidth: "max-content",
          zIndex: oe,
          "--radix-popper-transform-origin": [
            (re = te.transformOrigin) == null ? void 0 : re.x,
            (ye = te.transformOrigin) == null ? void 0 : ye.y
          ].join(" "),
          // hide the content if using the hide middleware and should be hidden
          // set visibility to hidden and disable pointer events so the UI behaves
          // as if the PopperContent isn't there at all
          ...((Ee = te.hide) == null ? void 0 : Ee.referenceHidden) && {
            visibility: "hidden",
            pointerEvents: "none"
          }
        },
        dir: a.dir,
        children: /* @__PURE__ */ b.jsx(
          kR,
          {
            scope: r,
            placedSide: Se,
            placedAlign: Ue,
            onArrowChange: V,
            arrowX: M,
            arrowY: Q,
            shouldHideArrow: ie,
            children: /* @__PURE__ */ b.jsx(
              We.div,
              {
                "data-side": Se,
                "data-align": Ue,
                ...R,
                ref: j,
                style: {
                  ...R.style,
                  // if the PopperContent hasn't been placed yet (not all
                  // measurements done) we prevent animations so that users'
                  // animations don't kick in too early from the wrong sides.
                  animation: F ? (Oe = R.style) == null ? void 0 : Oe.animation : "none"
                }
              }
            )
          }
        )
      }
    );
  }, "PopperContent")
);
function XS(n) {
  return n !== null;
}
$l(XS, "isNotNull");
var $R = /* @__PURE__ */ $l((n) => ({
  name: "transformOrigin",
  options: n,
  fn(a) {
    var R, O, L;
    const { placement: o, rects: r, middlewareData: s } = a, d = ((R = s.arrow) == null ? void 0 : R.centerOffset) !== 0, p = d ? 0 : n.arrowWidth, m = d ? 0 : n.arrowHeight, [v, C] = ac(o), h = { start: "0%", center: "50%", end: "100%" }[C], y = (((O = s.arrow) == null ? void 0 : O.x) ?? 0) + p / 2, _ = (((L = s.arrow) == null ? void 0 : L.y) ?? 0) + m / 2;
    let w = "", E = "";
    return v === "bottom" ? (w = d ? h : `${y}px`, E = `${-m}px`) : v === "top" ? (w = d ? h : `${y}px`, E = `${r.floating.height + m}px`) : v === "right" ? (w = `${-m}px`, E = d ? h : `${_}px`) : v === "left" && (w = `${r.floating.width + m}px`, E = d ? h : `${_}px`), { data: { x: w, y: E } };
  }
}), "transformOrigin");
function ac(n) {
  const [a, o = "center"] = n.split("-");
  return [a, o];
}
$l(ac, "getSideAndAlignFromPlacement");
var QR = Object.defineProperty, yl = (n, a) => QR(n, "name", { value: a, configurable: !0 }), xg = "Popover", [kS, O2] = /* @__PURE__ */ Wl(xg, [
  ic
]), bg = ic(), [ZR, La] = kS(xg), KR = /* @__PURE__ */ yl((n) => {
  const {
    __scopePopover: a,
    children: o,
    open: r,
    defaultOpen: s,
    onOpenChange: f,
    modal: d = !1
  } = n, p = bg(a), m = x.useRef(null), [v, C] = x.useState(!1), [h, y] = x.useState(0), [_, w] = x.useState(0), [E, R] = Ma({
    prop: r,
    defaultProp: s ?? !1,
    onChange: f,
    caller: xg
  });
  return /* @__PURE__ */ b.jsx(qS, { ...p, children: /* @__PURE__ */ b.jsx(
    ZR,
    {
      scope: a,
      contentId: cl(),
      titleId: cl(),
      descriptionId: cl(),
      titlePresent: h > 0,
      descriptionPresent: _ > 0,
      setTitleCount: y,
      setDescriptionCount: w,
      triggerRef: m,
      open: E,
      onOpenChange: R,
      onOpenToggle: x.useCallback(() => R((O) => !O), [R]),
      hasCustomAnchor: v,
      onCustomAnchorAdd: x.useCallback(() => C(!0), []),
      onCustomAnchorRemove: x.useCallback(() => C(!1), []),
      modal: d,
      children: o
    }
  ) });
}, "Popover"), JR = "PopoverTrigger", WR = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ yl(function(a, o) {
    const { __scopePopover: r, ...s } = a, f = La(JR, r), d = bg(r), p = Xe(o, f.triggerRef), m = /* @__PURE__ */ b.jsx(
      We.button,
      {
        type: "button",
        "aria-haspopup": "dialog",
        "aria-expanded": f.open,
        "aria-controls": f.open ? f.contentId : void 0,
        "data-state": Cg(f.open),
        ...s,
        ref: p,
        onClick: Ie(a.onClick, f.onOpenToggle)
      }
    );
    return f.hasCustomAnchor ? m : /* @__PURE__ */ b.jsx(GS, { asChild: !0, ...d, children: m });
  }, "PopoverTrigger")
), $S = "PopoverPortal", [eT, tT] = kS($S, {
  forceMount: void 0
}), nT = /* @__PURE__ */ yl((n) => {
  const { __scopePopover: a, forceMount: o, children: r, container: s } = n, f = La($S, a);
  return /* @__PURE__ */ b.jsx(eT, { scope: a, forceMount: o, children: /* @__PURE__ */ b.jsx(Mi, { present: o || f.open, children: /* @__PURE__ */ b.jsx(ug, { asChild: !0, container: s, children: r }) }) });
}, "PopoverPortal"), qo = "PopoverContent", lT = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ yl(function(a, o) {
    const r = tT(qo, a.__scopePopover), { forceMount: s = r.forceMount, ...f } = a, d = La(qo, a.__scopePopover);
    return /* @__PURE__ */ b.jsx(Mi, { present: s || d.open, children: d.modal ? /* @__PURE__ */ b.jsx(aT, { ...f, ref: o }) : /* @__PURE__ */ b.jsx(oT, { ...f, ref: o }) });
  }, "PopoverContent")
), iT = /* @__PURE__ */ gl("PopoverContent.RemoveScroll"), aT = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ yl(function(a, o) {
    const r = La(qo, a.__scopePopover), s = x.useRef(null), f = Xe(o, s), d = x.useRef(!1), { nodes: p, registry: m } = og();
    return x.useEffect(() => {
      const v = s.current;
      if (v) {
        const C = v.ownerDocument;
        return Xo(/* @__PURE__ */ new Set([v]), C.body);
      }
    }, []), /* @__PURE__ */ b.jsx(
      Ku,
      {
        as: iT,
        allowPinchZoom: !0,
        shards: x.useMemo(
          () => [s, ...p.map((v) => ({ current: v }))],
          [s, p]
        ),
        children: /* @__PURE__ */ b.jsx(
          QS,
          {
            ...a,
            ref: f,
            branchNodes: p,
            branchRegistry: m,
            trapFocus: r.open,
            disableOutsidePointerEvents: !0,
            onCloseAutoFocus: Ie(a.onCloseAutoFocus, (v) => {
              var C;
              v.preventDefault(), d.current || (C = r.triggerRef.current) == null || C.focus();
            }),
            onPointerDownOutside: Ie(
              a.onPointerDownOutside,
              (v) => {
                const C = v.detail.originalEvent, h = C.button === 0 && C.ctrlKey === !0, y = C.button === 2 || h;
                d.current = y;
              },
              { checkForDefaultPrevented: !1 }
            ),
            onFocusOutside: Ie(
              a.onFocusOutside,
              (v) => v.preventDefault(),
              { checkForDefaultPrevented: !1 }
            )
          }
        )
      }
    );
  }, "PopoverContentModal")
), oT = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ yl(function(a, o) {
    const r = La(qo, a.__scopePopover), s = x.useRef(!1), f = x.useRef(!1);
    return /* @__PURE__ */ b.jsx(
      QS,
      {
        ...a,
        ref: o,
        trapFocus: !1,
        disableOutsidePointerEvents: !1,
        onCloseAutoFocus: (d) => {
          var p, m;
          (p = a.onCloseAutoFocus) == null || p.call(a, d), d.defaultPrevented || (s.current || (m = r.triggerRef.current) == null || m.focus(), d.preventDefault()), s.current = !1, f.current = !1;
        },
        onInteractOutside: (d) => {
          var v, C;
          (v = a.onInteractOutside) == null || v.call(a, d), d.defaultPrevented || (s.current = !0, d.detail.originalEvent.type === "pointerdown" && (f.current = !0));
          const p = d.target;
          ((C = r.triggerRef.current) == null ? void 0 : C.contains(p)) && d.preventDefault(), d.detail.originalEvent.type === "focusin" && f.current && d.preventDefault();
        }
      }
    );
  }, "PopoverContentNonModal")
), QS = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ yl(function(a, o) {
    const {
      __scopePopover: r,
      trapFocus: s,
      onOpenAutoFocus: f,
      onCloseAutoFocus: d,
      disableOutsidePointerEvents: p,
      onEscapeKeyDown: m,
      onPointerDownOutside: v,
      onFocusOutside: C,
      onInteractOutside: h,
      "aria-describedby": y,
      branchNodes: _,
      branchRegistry: w,
      ...E
    } = a, R = La(qo, r), O = bg(r), [L, N] = x.useState(null), j = Xe(o, N);
    return eS(L), Fo(), /* @__PURE__ */ b.jsx(ag, { registry: w, children: /* @__PURE__ */ b.jsx(
      ig,
      {
        asChild: !0,
        loop: !0,
        trapped: s,
        branches: _,
        onMountAutoFocus: f,
        onUnmountAutoFocus: d,
        children: /* @__PURE__ */ b.jsx(
          ng,
          {
            asChild: !0,
            disableOutsidePointerEvents: p,
            onInteractOutside: h,
            onEscapeKeyDown: m,
            onPointerDownOutside: v,
            onFocusOutside: C,
            onDismiss: () => R.onOpenChange(!1),
            deferPointerDownOutside: !0,
            children: /* @__PURE__ */ b.jsx(
              FS,
              {
                "data-state": Cg(R.open),
                role: "dialog",
                id: R.contentId,
                "aria-labelledby": R.titlePresent ? R.titleId : void 0,
                "aria-describedby": R.descriptionPresent ? ZS(y, R.descriptionId) : y,
                ...O,
                ...E,
                ref: j,
                style: {
                  ...E.style,
                  "--radix-popover-content-transform-origin": "var(--radix-popper-transform-origin)",
                  "--radix-popover-content-available-width": "var(--radix-popper-available-width)",
                  "--radix-popover-content-available-height": "var(--radix-popper-available-height)",
                  "--radix-popover-trigger-width": "var(--radix-popper-anchor-width)",
                  "--radix-popover-trigger-height": "var(--radix-popper-anchor-height)"
                }
              }
            )
          }
        )
      }
    ) });
  }, "PopoverContentImpl")
);
function Cg(n) {
  return n ? "open" : "closed";
}
yl(Cg, "getState");
function ZS(...n) {
  const a = /* @__PURE__ */ new Set();
  for (const o of n)
    if (typeof o == "string")
      for (const r of String(o).trim().split(/\s+/))
        r && a.add(r);
  return a.size > 0 ? Array.from(a).join(" ") : void 0;
}
yl(ZS, "concatAriaDescribedby");
var rT = Object.defineProperty, ft = (n, a) => rT(n, "name", { value: a, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function KS(n) {
  const a = n + "CollectionProvider", [o, r] = /* @__PURE__ */ Wl(a), [s, f] = o(
    a,
    { collectionRef: { current: null }, itemMap: /* @__PURE__ */ new Map() }
  ), d = /* @__PURE__ */ ft((E) => {
    const { scope: R, children: O } = E, L = x.useRef(null), N = x.useRef(/* @__PURE__ */ new Map()).current;
    return /* @__PURE__ */ b.jsx(s, { scope: R, itemMap: N, collectionRef: L, children: O });
  }, "CollectionProvider");
  d.displayName = a;
  const p = n + "CollectionSlot", m = /* @__PURE__ */ gl(p), v = x.forwardRef(
    (E, R) => {
      const { scope: O, children: L } = E, N = f(p, O), j = Xe(R, N.collectionRef);
      return /* @__PURE__ */ b.jsx(m, { ref: j, children: L });
    }
  );
  v.displayName = p;
  const C = n + "CollectionItemSlot", h = "data-radix-collection-item", y = /* @__PURE__ */ gl(C), _ = x.forwardRef(
    (E, R) => {
      const { scope: O, children: L, ...N } = E, j = x.useRef(null), D = Xe(R, j), V = f(C, O);
      return x.useEffect(() => (V.itemMap.set(j, { ref: j, ...N }), () => void V.itemMap.delete(j))), /* @__PURE__ */ b.jsx(y, { [h]: "", ref: D, children: L });
    }
  );
  _.displayName = C;
  function w(E) {
    const R = f(n + "CollectionConsumer", E);
    return x.useCallback(() => {
      const L = R.collectionRef.current;
      if (!L) return [];
      const N = Array.from(L.querySelectorAll(`[${h}]`));
      return Array.from(R.itemMap.values()).sort(
        (V, B) => N.indexOf(V.ref.current) - N.indexOf(B.ref.current)
      );
    }, [R.collectionRef, R.itemMap]);
  }
  return ft(w, "useCollection"), [
    { Provider: d, Slot: v, ItemSlot: _ },
    w,
    r
  ];
}
ft(KS, "createCollection");
var qy = /* @__PURE__ */ new WeakMap(), tt, Kt, Mu = (Kt = class extends Map {
  constructor(o) {
    super(o);
    ny(this, tt);
    Yf(this, tt, [...super.keys()]), qy.set(this, !0);
  }
  set(o, r) {
    return qy.get(this) && !this.has(o) && _t(this, tt).push(o), super.set(o, r), this;
  }
  /**
   * Sets a key-value pair so that it ends up at the given index.
   * - Existing keys are moved
   * - Negative indices count from the end of the resulting dictionary, so
   *   inserting at -1 makes the item the last one, -2 the second to last, etc.
   * - Out-of-range indices are clamped
   */
  insert(o, r, s) {
    const f = this.has(r), d = f ? this.size : this.size + 1, p = _g(o), m = p >= 0 ? Math.min(p, d - 1) : Math.max(d + p, 0);
    if (f ? _t(this, tt).indexOf(r) === m : m === this.size)
      return this.set(r, s), this;
    const v = _t(this, tt).filter((h) => h !== r);
    v.splice(m, 0, r);
    const C = v.map((h) => [
      h,
      h === r ? s : this.get(h)
    ]);
    this.clear();
    for (const [h, y] of C)
      this.set(h, y);
    return this;
  }
  with(o, r, s) {
    const f = new Kt(this);
    return f.insert(o, r, s), f;
  }
  before(o) {
    const r = _t(this, tt).indexOf(o) - 1;
    if (!(r < 0))
      return this.entryAt(r);
  }
  /**
   * Sets a new key-value pair at the position before the given key.
   */
  setBefore(o, r, s) {
    const f = _t(this, tt).indexOf(o);
    if (f === -1)
      return this;
    const d = _t(this, tt).indexOf(r), p = d !== -1 && d < f ? f - 1 : f;
    return this.insert(p, r, s);
  }
  after(o) {
    let r = _t(this, tt).indexOf(o);
    if (r = r === -1 || r === this.size - 1 ? -1 : r + 1, r !== -1)
      return this.entryAt(r);
  }
  /**
   * Sets a new key-value pair at the position after the given key.
   */
  setAfter(o, r, s) {
    const f = _t(this, tt).indexOf(o);
    if (f === -1)
      return this;
    const d = _t(this, tt).indexOf(r), p = d !== -1 && d <= f ? f : f + 1;
    return this.insert(p, r, s);
  }
  first() {
    return this.entryAt(0);
  }
  last() {
    return this.entryAt(-1);
  }
  clear() {
    return Yf(this, tt, []), super.clear();
  }
  delete(o) {
    const r = super.delete(o);
    return r && _t(this, tt).splice(_t(this, tt).indexOf(o), 1), r;
  }
  deleteAt(o) {
    const r = this.keyAt(o);
    return r !== void 0 ? this.delete(r) : !1;
  }
  at(o) {
    const r = Lu(_t(this, tt), o);
    if (r !== void 0)
      return this.get(r);
  }
  entryAt(o) {
    const r = Lu(_t(this, tt), o);
    if (r !== void 0)
      return [r, this.get(r)];
  }
  indexOf(o) {
    return _t(this, tt).indexOf(o);
  }
  keyAt(o) {
    return Lu(_t(this, tt), o);
  }
  from(o, r) {
    const s = this.indexOf(o);
    if (s === -1)
      return;
    let f = s + r;
    return f < 0 && (f = 0), f >= this.size && (f = this.size - 1), this.at(f);
  }
  keyFrom(o, r) {
    const s = this.indexOf(o);
    if (s === -1)
      return;
    let f = s + r;
    return f < 0 && (f = 0), f >= this.size && (f = this.size - 1), this.keyAt(f);
  }
  find(o, r) {
    let s = 0;
    for (const f of this) {
      if (Reflect.apply(o, r, [f, s, this]))
        return f;
      s++;
    }
  }
  findIndex(o, r) {
    let s = 0;
    for (const f of this) {
      if (Reflect.apply(o, r, [f, s, this]))
        return s;
      s++;
    }
    return -1;
  }
  filter(o, r) {
    const s = [];
    let f = 0;
    for (const d of this)
      Reflect.apply(o, r, [d, f, this]) && s.push(d), f++;
    return new Kt(s);
  }
  map(o, r) {
    const s = [];
    let f = 0;
    for (const d of this)
      s.push([d[0], Reflect.apply(o, r, [d, f, this])]), f++;
    return new Kt(s);
  }
  reduce(...o) {
    const [r, s] = o, f = o.length > 1;
    if (!f && this.size === 0)
      throw new TypeError("Reduce of empty OrderedDict with no initial value");
    let d = 0, p = s;
    for (const m of this)
      d === 0 && !f ? p = m : p = Reflect.apply(r, this, [p, m, d, this]), d++;
    return p;
  }
  reduceRight(...o) {
    const [r, s] = o, f = o.length > 1;
    if (!f && this.size === 0)
      throw new TypeError("Reduce of empty OrderedDict with no initial value");
    let d = s;
    for (let p = this.size - 1; p >= 0; p--) {
      const m = this.entryAt(p);
      p === this.size - 1 && !f ? d = m : d = Reflect.apply(r, this, [d, m, p, this]);
    }
    return d;
  }
  /**
   * Sorts the dictionary in place. This method mutates the dictionary and
   * returns a reference to the same object
   *
   * @param compareFn Function used to determine the order of the elements. It
   * is expected to return a negative value if the first argument is less than
   * the second argument, zero if they're equal, and a positive value otherwise.
   */
  sort(o) {
    if (typeof o != "function")
      throw new TypeError("OrderedDict.sort requires a compare function");
    const r = [...this.entries()].sort(o);
    this.clear();
    for (const [s, f] of r)
      this.set(s, f);
    return this;
  }
  /**
   * Returns a copy of the dictionary with its elements sorted.
   *
   * @param compareFn Function used to determine the order of the elements. It
   * is expected to return a negative value if the first argument is less than
   * the second argument, zero if they're equal, and a positive value otherwise.
   */
  toSorted(o) {
    if (typeof o != "function")
      throw new TypeError("OrderedDict.toSorted requires a compare function");
    const r = [...this.entries()].sort(o);
    return new Kt(r);
  }
  toReversed() {
    const o = new Kt();
    for (let r = this.size - 1; r >= 0; r--) {
      const s = this.keyAt(r), f = this.get(s);
      o.set(s, f);
    }
    return o;
  }
  toSpliced(...o) {
    const r = [...this.entries()];
    return r.splice(...o), new Kt(r);
  }
  slice(o, r) {
    const s = new Kt();
    for (const f of _t(this, tt).slice(o, r))
      s.set(f, this.get(f));
    return s;
  }
  every(o, r) {
    let s = 0;
    for (const f of this) {
      if (!Reflect.apply(o, r, [f, s, this]))
        return !1;
      s++;
    }
    return !0;
  }
  some(o, r) {
    let s = 0;
    for (const f of this) {
      if (Reflect.apply(o, r, [f, s, this]))
        return !0;
      s++;
    }
    return !1;
  }
}, tt = new WeakMap(), ft(Kt, "OrderedDict"), Kt);
function Lu(n, a) {
  if ("at" in Array.prototype)
    return Array.prototype.at.call(n, a);
  const o = JS(n, a);
  return o === -1 ? void 0 : n[o];
}
ft(Lu, "at");
function JS(n, a) {
  const o = n.length, r = _g(a), s = r >= 0 ? r : o + r;
  return s < 0 || s >= o ? -1 : s;
}
ft(JS, "toSafeIndex");
function _g(n) {
  return n !== n || n === 0 ? 0 : Math.trunc(n);
}
ft(_g, "toSafeInteger");
// @__NO_SIDE_EFFECTS__
function uT(n) {
  const a = n + "CollectionProvider", [o, r] = /* @__PURE__ */ Wl(a), [s, f] = o(a);
  s.displayName = n + "CollectionStableContextProvider";
  const [d, p] = o(a);
  d.displayName = n + "CollectionStatefulContextProvider";
  const m = /* @__PURE__ */ ft(({ state: V, ...B }) => V ? /* @__PURE__ */ b.jsx(C, { ...B, state: V }) : /* @__PURE__ */ b.jsx(v, { ...B }), "CollectionProvider");
  m.displayName = a;
  const v = /* @__PURE__ */ ft((V) => {
    const B = L();
    return /* @__PURE__ */ b.jsx(C, { ...V, state: B });
  }, "CollectionInit");
  v.displayName = n + "CollectionInit";
  const C = /* @__PURE__ */ ft((V) => {
    const { scope: B, children: X, state: Z } = V, K = x.useRef(null), [ae, le] = x.useState(
      null
    ), ce = Xe(K, le), [fe, de] = Z, G = x.useRef(
      new Mu()
    ), Y = x.useCallback(() => {
      const F = G.current;
      return tx(F) || F.sort(Vu), F;
    }, []);
    return x.useEffect(() => {
      if (!ae)
        return;
      const F = nx(() => {
        de((te) => {
          const ne = te.toSorted(Vu);
          return ne.some(([Ue], ke) => te.keyAt(ke) !== Ue) ? ne : te;
        });
      });
      return F.observe(ae, {
        childList: !0,
        subtree: !0
      }), () => {
        F.disconnect();
      };
    }, [ae, de]), /* @__PURE__ */ b.jsx(
      s,
      {
        scope: B,
        collectionElementRef: ce,
        collectionElementRefObject: K,
        getCollection: Y,
        setCollection: de,
        registryRef: G,
        children: /* @__PURE__ */ b.jsx(
          d,
          {
            scope: B,
            collectionElement: ae,
            collection: fe,
            children: X
          }
        )
      }
    );
  }, "CollectionProviderImpl");
  C.displayName = n + "CollectionProviderImpl";
  const h = n + "CollectionSlot", y = /* @__PURE__ */ gl(h), _ = x.forwardRef(
    (V, B) => {
      const { scope: X, children: Z } = V, K = f(h, X), ae = Xe(B, K.collectionElementRef);
      return /* @__PURE__ */ b.jsx(y, { ref: ae, children: Z });
    }
  );
  _.displayName = h;
  const w = n + "CollectionItemSlot", E = "data-radix-collection-item", R = /* @__PURE__ */ gl(w), O = x.forwardRef(
    (V, B) => {
      const { scope: X, children: Z, ...K } = V, ae = x.useRef(null), le = f(w, X), { setCollection: ce, registryRef: fe } = le, de = x.useRef(K);
      WS(de.current, K) || (de.current = K);
      const G = de.current, Y = x.useCallback(
        (ne) => {
          const Se = fe.current;
          ne ? Se.set(ne, {
            ...de.current,
            element: ne
          }) : ae.current && Se.delete(ae.current);
        },
        [fe]
      ), F = Xe(B, Y, ae);
      nt(() => {
        const ne = ae.current, Se = fe.current;
        ne && Se.has(ne) && Se.set(ne, { ...G, element: ne });
      }, [G, fe]);
      const te = x.useRef(null);
      return x.useEffect(() => {
        const ne = ae.current, Se = te.current;
        ((Se == null ? void 0 : Se.element) ?? null) === ne && (!ne || (Se == null ? void 0 : Se.itemData) === G) || (te.current = ne ? { element: ne, itemData: G } : null, ce((Ue) => {
          const ke = new Mu(Ue);
          return Se && Se.element !== ne && ke.delete(Se.element), ne && ke.set(ne, { ...G, element: ne }), ke.sort(Vu);
        }));
      }), x.useEffect(() => () => {
        const ne = te.current;
        te.current = null, ne && ce((Se) => {
          if (!Se.has(ne.element))
            return Se;
          const Ue = new Mu(Se);
          return Ue.delete(ne.element), Ue;
        });
      }, [ce]), /* @__PURE__ */ b.jsx(R, { [E]: "", ref: F, children: Z });
    }
  );
  O.displayName = w;
  function L() {
    return x.useState(new Mu());
  }
  ft(L, "useInitCollection");
  function N(V) {
    const { collection: B } = p(n + "CollectionConsumer", V);
    return B;
  }
  ft(N, "useCollection");
  function j(V) {
    const { getCollection: B } = f(n + "CollectionConsumer", V);
    return B;
  }
  return ft(j, "useGetCollection"), [
    { Provider: m, Slot: _, ItemSlot: O },
    {
      createCollectionScope: r,
      useCollection: N,
      useGetCollection: j,
      useInitCollection: L
    }
  ];
}
ft(uT, "createCollection");
function WS(n, a) {
  if (n === a) return !0;
  if (typeof n != "object" || typeof a != "object" || n == null || a == null) return !1;
  const o = Object.keys(n), r = Object.keys(a);
  if (o.length !== r.length) return !1;
  for (const s of o)
    if (!Object.prototype.hasOwnProperty.call(a, s) || n[s] !== a[s]) return !1;
  return !0;
}
ft(WS, "shallowEqual");
function ex(n, a) {
  return !!(a.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_PRECEDING);
}
ft(ex, "isElementPreceding");
function tx(n) {
  let a;
  for (const o of n.keys()) {
    if (a) {
      const r = a.compareDocumentPosition(o);
      if (!(r & Node.DOCUMENT_POSITION_DISCONNECTED) && r & Node.DOCUMENT_POSITION_PRECEDING)
        return !1;
    }
    a = o;
  }
  return !0;
}
ft(tx, "isInDocumentOrder");
function Vu(n, a) {
  return !n[1].element || !a[1].element ? 0 : ex(n[1].element, a[1].element) ? -1 : 1;
}
ft(Vu, "sortByDocumentPosition");
function nx(n) {
  return new MutationObserver((o) => {
    for (const r of o)
      if (r.type === "childList") {
        n();
        return;
      }
  });
}
ft(nx, "getChildListObserver");
var cT = Object.defineProperty, sT = (n, a) => cT(n, "name", { value: a, configurable: !0 }), fT = {
  LTR: "ltr"
}, dT = x.createContext(void 0);
function lx(n) {
  const a = x.useContext(dT);
  return n || a || fT.LTR;
}
sT(lx, "useDirection");
var gT = Object.freeze({
  // See: https://github.com/twbs/bootstrap/blob/main/scss/mixins/_visually-hidden.scss
  position: "absolute",
  border: 0,
  width: 1,
  height: 1,
  padding: 0,
  margin: -1,
  overflow: "hidden",
  clip: "rect(0, 0, 0, 0)",
  whiteSpace: "nowrap",
  wordWrap: "normal"
}), pT = Object.defineProperty, ix = (n, a) => pT(n, "name", { value: a, configurable: !0 });
function mT(n, a) {
  return n.width === a.width && n.height === a.height && n.top === a.top && n.right === a.right && n.bottom === a.bottom && n.left === a.left;
}
ix(mT, "rectEquals");
function Vd(n, [a, o]) {
  return Math.min(o, Math.max(a, n));
}
ix(Vd, "clamp");
var hT = Object.defineProperty, Pe = (n, a) => hT(n, "name", { value: a, configurable: !0 }), Gy = {
  ItemAligned: "item-aligned",
  Popper: "popper"
}, vT = {
  RTL: "rtl"
}, yT = [" ", "Enter", "ArrowUp", "ArrowDown"], ST = [" ", "Enter"], Na = "Select", [oc, wg, xT] = /* @__PURE__ */ KS(Na), [Ni, A2] = /* @__PURE__ */ Wl(Na, [
  xT,
  ic
]), Eg = ic(), [bT, ti] = Ni(Na), [CT, _T] = Ni(Na);
function ax(n) {
  const {
    __scopeSelect: a,
    children: o,
    open: r,
    defaultOpen: s,
    onOpenChange: f,
    value: d,
    defaultValue: p,
    onValueChange: m,
    dir: v,
    name: C,
    autoComplete: h,
    disabled: y,
    required: _,
    form: w,
    // @ts-expect-error internal render prop used by `Select` to compose its default parts
    internal_do_not_use_render: E
  } = n, R = Eg(a), [O, L] = x.useState(null), [N, j] = x.useState(null), [D, V] = x.useState(!1), B = lx(v), [X, Z] = Ma({
    prop: r,
    defaultProp: s ?? !1,
    onChange: f,
    caller: Na
  }), [K, ae] = Ma({
    prop: d,
    defaultProp: p,
    onChange: m,
    caller: Na
  }), le = x.useRef(null), ce = x.useRef(!1), [fe, de] = x.useState(null), G = /* @__PURE__ */ Pe((ie) => {
    de({
      value: ie,
      hasConsumerStoppedPropagation: ce.current
    }), ae(ie);
  }, "handleUserSelect"), Y = x.useRef(K);
  x.useEffect(() => {
    const ie = w ? O == null ? void 0 : O.ownerDocument.getElementById(w) : O == null ? void 0 : O.form;
    if (ie instanceof HTMLFormElement) {
      const oe = /* @__PURE__ */ Pe(() => ae(Y.current), "reset");
      return ie.addEventListener("reset", oe), () => ie.removeEventListener("reset", oe);
    }
  }, [w, O, ae]);
  const F = O ? !!w || !!O.closest("form") : !0, [te, ne] = x.useState(/* @__PURE__ */ new Set()), Se = cl(), Ue = Array.from(te).map((ie) => ie.props.value).join(";"), ke = x.useCallback((ie) => {
    ne((oe) => new Set(oe).add(ie));
  }, []), M = x.useCallback((ie) => {
    ne((oe) => {
      const xe = new Set(oe);
      return xe.delete(ie), xe;
    });
  }, []), Q = {
    required: _,
    trigger: O,
    onTriggerChange: L,
    valueNode: N,
    onValueNodeChange: j,
    valueNodeHasChildren: D,
    onValueNodeHasChildrenChange: V,
    contentId: Se,
    value: K,
    onValueChange: ae,
    hasConsumerStoppedPropagationRef: ce,
    userSelection: fe,
    onUserSelect: G,
    open: X,
    onOpenChange: Z,
    dir: B,
    triggerPointerDownPosRef: le,
    disabled: y,
    name: C,
    autoComplete: h,
    form: w,
    nativeOptions: te,
    nativeSelectKey: Ue,
    isFormControl: F
  };
  return /* @__PURE__ */ b.jsx(qS, { ...R, children: /* @__PURE__ */ b.jsx(bT, { scope: a, ...Q, children: /* @__PURE__ */ b.jsx(oc.Provider, { scope: a, children: /* @__PURE__ */ b.jsx(
    CT,
    {
      scope: a,
      onNativeOptionAdd: ke,
      onNativeOptionRemove: M,
      children: ux(E) ? E(Q) : o
    }
  ) }) }) });
}
Pe(ax, "SelectProvider");
var wT = /* @__PURE__ */ Pe((n) => {
  const { __scopeSelect: a, children: o, ...r } = n;
  return /* @__PURE__ */ b.jsx(
    ax,
    {
      __scopeSelect: a,
      ...r,
      internal_do_not_use_render: ({ isFormControl: s }) => /* @__PURE__ */ b.jsxs(b.Fragment, { children: [
        o,
        s ? /* @__PURE__ */ b.jsx(
          QT,
          {
            __scopeSelect: a
          }
        ) : null
      ] })
    }
  );
}, "Select"), ET = "SelectTrigger", RT = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ Pe(function(a, o) {
    const { __scopeSelect: r, disabled: s = !1, ...f } = a, d = Eg(r), p = ti(ET, r), m = p.disabled || s, v = Xe(o, p.onTriggerChange), C = wg(r), h = x.useRef("touch"), [y, _, w] = Rg((R) => {
      const O = C().filter((j) => !j.disabled), L = O.find((j) => j.value === p.value), N = Tg(O, R, L);
      N !== void 0 && p.onUserSelect(N.value);
    }), E = /* @__PURE__ */ Pe((R) => {
      m || (p.onOpenChange(!0), w()), R && (p.triggerPointerDownPosRef.current = {
        x: Math.round(R.pageX),
        y: Math.round(R.pageY)
      });
    }, "handleOpen");
    return /* @__PURE__ */ b.jsx(GS, { asChild: !0, ...d, children: /* @__PURE__ */ b.jsx(
      We.button,
      {
        type: "button",
        role: "combobox",
        "aria-controls": p.open ? p.contentId : void 0,
        "aria-expanded": p.open,
        "aria-required": p.required,
        "aria-autocomplete": "none",
        dir: p.dir,
        "data-state": p.open ? "open" : "closed",
        disabled: m,
        "data-disabled": m ? "" : void 0,
        "data-placeholder": ko(p.value) ? "" : void 0,
        ...f,
        ref: v,
        onClick: Ie(f.onClick, (R) => {
          R.currentTarget.focus(), h.current !== "mouse" && E(R);
        }),
        onPointerDown: Ie(f.onPointerDown, (R) => {
          h.current = R.pointerType;
          const O = R.target;
          O.hasPointerCapture(R.pointerId) && O.releasePointerCapture(R.pointerId), R.button === 0 && R.ctrlKey === !1 && R.pointerType === "mouse" && (E(R), R.preventDefault());
        }),
        onKeyDown: Ie(f.onKeyDown, (R) => {
          const O = y.current !== "";
          !(R.ctrlKey || R.altKey || R.metaKey) && R.key.length === 1 && (p.hasConsumerStoppedPropagationRef.current = R.isPropagationStopped(), _(R.key)), !(O && R.key === " ") && yT.includes(R.key) && (E(), R.preventDefault());
        })
      }
    ) });
  }, "SelectTrigger")
), TT = "SelectValue", OT = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ Pe(function(a, o) {
    const { __scopeSelect: r, className: s, style: f, children: d, placeholder: p = "", ...m } = a, v = ti(TT, r), { onValueNodeHasChildrenChange: C } = v, h = d !== void 0, y = Xe(o, v.onValueNodeChange);
    nt(() => {
      C(h);
    }, [C, h]);
    const _ = ko(v.value);
    return /* @__PURE__ */ b.jsx(
      We.span,
      {
        ...m,
        asChild: _ ? !1 : m.asChild,
        ref: y,
        style: { pointerEvents: "none" },
        children: /* @__PURE__ */ b.jsx(x.Fragment, { children: _ ? p : d }, _ ? "placeholder" : "value")
      }
    );
  }, "SelectValue")
), AT = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ Pe(function(a, o) {
    const { __scopeSelect: r, children: s, ...f } = a;
    return /* @__PURE__ */ b.jsx(We.span, { "aria-hidden": !0, ...f, ref: o, children: s || "▼" });
  }, "SelectIcon")
), DT = "SelectPortal", [MT, NT] = Ni(DT, {
  forceMount: void 0
}), zT = /* @__PURE__ */ Pe((n) => {
  const { __scopeSelect: a, forceMount: o, ...r } = n;
  return /* @__PURE__ */ b.jsx(MT, { scope: n.__scopeSelect, forceMount: o, children: /* @__PURE__ */ b.jsx(ug, { asChild: !0, ...r }) });
}, "SelectPortal"), Di = "SelectContent", jT = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ Pe(function(a, o) {
    const r = NT(Di, a.__scopeSelect), { forceMount: s = r.forceMount, ...f } = a, d = ti(Di, a.__scopeSelect), [p, m] = x.useState();
    return nt(() => {
      m(new DocumentFragment());
    }, []), /* @__PURE__ */ b.jsx(Mi, { present: s || d.open, children: ({ present: v }) => v ? /* @__PURE__ */ b.jsx(LT, { ...f, ref: o }) : /* @__PURE__ */ b.jsx(UT, { ...f, fragment: p }) });
  }, "SelectContent")
), UT = /* @__PURE__ */ x.forwardRef(/* @__PURE__ */ Pe(function(a, o) {
  const { __scopeSelect: r, children: s, fragment: f } = a;
  return f ? Yo.createPortal(
    /* @__PURE__ */ b.jsx(ox, { scope: r, children: /* @__PURE__ */ b.jsx(oc.Slot, { scope: r, children: /* @__PURE__ */ b.jsx("div", { ref: o, children: s }) }) }),
    f
  ) : null;
}, "SelectContentFragment")), xn = 10, [ox, rc] = Ni(Di), HT = /* @__PURE__ */ gl("SelectContent.RemoveScroll"), LT = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Pe(function(a, o) {
    const { __scopeSelect: r } = a, {
      position: s = Gy.ItemAligned,
      onCloseAutoFocus: f,
      onEscapeKeyDown: d,
      onPointerDownOutside: p,
      //
      // PopperContent props
      side: m,
      sideOffset: v,
      align: C,
      alignOffset: h,
      arrowPadding: y,
      collisionBoundary: _,
      collisionPadding: w,
      sticky: E,
      hideWhenDetached: R,
      avoidCollisions: O,
      //
      ...L
    } = a, N = ti(Di, r), [j, D] = x.useState(null), [V, B] = x.useState(null), X = Xe(o, D), [Z, K] = x.useState(null), [ae, le] = x.useState(
      null
    ), ce = wg(r), [fe, de] = x.useState(!1), G = x.useRef(!1), Y = x.useRef(!1), F = x.useRef(!1);
    x.useEffect(() => {
      if (j) {
        const ee = j.ownerDocument;
        return Xo(/* @__PURE__ */ new Set([j]), ee.body);
      }
    }, [j]), Fo();
    const te = x.useCallback(
      (ee) => {
        const [J, ...re] = ce().map((Oe) => Oe.ref.current), [ye] = re.slice(-1), Ee = document.activeElement;
        for (const Oe of ee)
          if (Oe === Ee || (Oe == null || Oe.scrollIntoView({ block: "nearest" }), Oe === J && V && (V.scrollTop = 0), Oe === ye && V && (V.scrollTop = V.scrollHeight), Oe == null || Oe.focus(), document.activeElement !== Ee)) return;
      },
      [ce, V]
    ), ne = x.useCallback(
      () => te([Z, j]),
      [te, Z, j]
    );
    x.useEffect(() => {
      fe && ne();
    }, [fe, ne]);
    const { onOpenChange: Se, triggerPointerDownPosRef: Ue } = N;
    x.useEffect(() => {
      if (j) {
        let ee = { x: 0, y: 0 };
        const J = /* @__PURE__ */ Pe((ye) => {
          var Ee, Oe;
          ee = {
            x: Math.abs(Math.round(ye.pageX) - (((Ee = Ue.current) == null ? void 0 : Ee.x) ?? 0)),
            y: Math.abs(Math.round(ye.pageY) - (((Oe = Ue.current) == null ? void 0 : Oe.y) ?? 0))
          };
        }, "handlePointerMove"), re = /* @__PURE__ */ Pe((ye) => {
          ee.x <= 10 && ee.y <= 10 ? ye.preventDefault() : ye.composedPath().includes(j) || Se(!1), document.removeEventListener("pointermove", J), Ue.current = null;
        }, "handlePointerUp");
        return Ue.current !== null && (document.addEventListener("pointermove", J), document.addEventListener("pointerup", re, { capture: !0, once: !0 })), () => {
          document.removeEventListener("pointermove", J), document.removeEventListener("pointerup", re, { capture: !0 });
        };
      }
    }, [j, Se, Ue]), x.useEffect(() => {
      const ee = /* @__PURE__ */ Pe(() => Se(!1), "close");
      return window.addEventListener("blur", ee), window.addEventListener("resize", ee), () => {
        window.removeEventListener("blur", ee), window.removeEventListener("resize", ee);
      };
    }, [Se]);
    const [ke, M] = Rg((ee) => {
      const J = ce().filter((Ee) => !Ee.disabled), re = J.find((Ee) => Ee.ref.current === document.activeElement), ye = Tg(J, ee, re);
      ye && setTimeout(() => {
        var Ee;
        return (Ee = ye.ref.current) == null ? void 0 : Ee.focus();
      });
    }), Q = x.useCallback(
      (ee, J, re) => {
        const ye = !Y.current;
        ye && (Y.current = !0);
        const Ee = !G.current && !re;
        N.value !== void 0 && N.value === J || Ee ? (K(ee), Ee && (G.current = !0)) : ye && K(ee);
      },
      [N.value]
    ), ie = x.useCallback(() => j == null ? void 0 : j.focus(), [j]), oe = x.useCallback(
      (ee, J, re) => {
        if (!ee) return;
        const ye = !F.current;
        ye && (F.current = !0);
        const Ee = !G.current && !re;
        (N.value !== void 0 && N.value === J || Ee || ye) && le(ee);
      },
      [N.value]
    ), xe = s === Gy.Popper ? Yy : VT, be = xe === Yy ? {
      side: m,
      sideOffset: v,
      align: C,
      alignOffset: h,
      arrowPadding: y,
      collisionBoundary: _,
      collisionPadding: w,
      sticky: E,
      hideWhenDetached: R,
      avoidCollisions: O
    } : {};
    return /* @__PURE__ */ b.jsx(
      ox,
      {
        scope: r,
        content: j,
        viewport: V,
        onViewportChange: B,
        itemRefCallback: Q,
        selectedItem: Z,
        onItemLeave: ie,
        itemTextRefCallback: oe,
        focusSelectedItem: ne,
        selectedItemText: ae,
        position: s,
        isPositioned: fe,
        searchRef: ke,
        children: /* @__PURE__ */ b.jsx(Ku, { as: HT, allowPinchZoom: !0, children: /* @__PURE__ */ b.jsx(
          ig,
          {
            asChild: !0,
            trapped: N.open,
            onMountAutoFocus: (ee) => {
              ee.preventDefault();
            },
            onUnmountAutoFocus: Ie(f, (ee) => {
              var J;
              (J = N.trigger) == null || J.focus({ preventScroll: !0 }), ee.preventDefault();
            }),
            children: /* @__PURE__ */ b.jsx(
              ng,
              {
                asChild: !0,
                disableOutsidePointerEvents: !0,
                onEscapeKeyDown: d,
                onPointerDownOutside: p,
                onFocusOutside: (ee) => ee.preventDefault(),
                onDismiss: () => N.onOpenChange(!1),
                children: /* @__PURE__ */ b.jsx(
                  xe,
                  {
                    role: "listbox",
                    id: N.contentId,
                    "data-state": N.open ? "open" : "closed",
                    dir: N.dir,
                    onContextMenu: (ee) => ee.preventDefault(),
                    ...L,
                    ...be,
                    onPlaced: () => de(!0),
                    ref: X,
                    style: {
                      // flex layout so we can place the scroll buttons properly
                      display: "flex",
                      flexDirection: "column",
                      // reset the outline by default as the content MAY get focused
                      outline: "none",
                      ...L.style
                    },
                    onKeyDown: Ie(L.onKeyDown, (ee) => {
                      const J = ee.ctrlKey || ee.altKey || ee.metaKey;
                      if (ee.key === "Tab" && ee.preventDefault(), !J && ee.key.length === 1 && M(ee.key), ["ArrowUp", "ArrowDown", "Home", "End"].includes(ee.key)) {
                        let ye = ce().filter((Ee) => !Ee.disabled).map((Ee) => Ee.ref.current);
                        if (["ArrowUp", "End"].includes(ee.key) && (ye = ye.slice().reverse()), ["ArrowUp", "ArrowDown"].includes(ee.key)) {
                          const Ee = ee.target, Oe = ye.indexOf(Ee);
                          ye = ye.slice(Oe + 1);
                        }
                        setTimeout(() => te(ye)), ee.preventDefault();
                      }
                    })
                  }
                )
              }
            )
          }
        ) })
      }
    );
  }, "SelectContentImpl")
), VT = /* @__PURE__ */ x.forwardRef(/* @__PURE__ */ Pe(function(a, o) {
  const { __scopeSelect: r, onPlaced: s, ...f } = a, d = ti(Di, r), p = rc(Di, r), [m, v] = x.useState(null), [C, h] = x.useState(null), y = Xe(o, h), _ = wg(r), w = x.useRef(!1), E = x.useRef(!0), { viewport: R, selectedItem: O, selectedItemText: L, focusSelectedItem: N } = p, j = x.useCallback(() => {
    if (d.trigger && d.valueNode && m && C && R && O && L) {
      const X = d.trigger.getBoundingClientRect(), Z = C.getBoundingClientRect(), K = d.valueNode.getBoundingClientRect(), ae = L.getBoundingClientRect();
      if (d.dir !== vT.RTL) {
        const re = ae.left - Z.left, ye = K.left - re, Ee = X.left - ye, Oe = X.width + Ee, dt = Math.max(Oe, Z.width), $e = window.innerWidth - xn, Ne = Vd(ye, [
          xn,
          // Prevents the content from going off the starting edge of the
          // viewport. It may still go off the ending edge, but this can be
          // controlled by the user since they may want to manage overflow in a
          // specific way.
          // https://github.com/radix-ui/primitives/issues/2049
          Math.max(xn, $e - dt)
        ]);
        m.style.minWidth = Oe + "px", m.style.left = Ne + "px";
      } else {
        const re = Z.right - ae.right, ye = window.innerWidth - K.right - re, Ee = window.innerWidth - X.right - ye, Oe = X.width + Ee, dt = Math.max(Oe, Z.width), $e = window.innerWidth - xn, Ne = Vd(ye, [
          xn,
          Math.max(xn, $e - dt)
        ]);
        m.style.minWidth = Oe + "px", m.style.right = Ne + "px";
      }
      const le = _(), ce = window.innerHeight - xn * 2, fe = R.scrollHeight, de = window.getComputedStyle(C), G = parseInt(de.borderTopWidth, 10), Y = parseInt(de.paddingTop, 10), F = parseInt(de.borderBottomWidth, 10), te = parseInt(de.paddingBottom, 10), ne = G + Y + fe + te + F, Se = Math.min(O.offsetHeight * 5, ne), Ue = window.getComputedStyle(R), ke = parseInt(Ue.paddingTop, 10), M = parseInt(Ue.paddingBottom, 10), Q = X.top + X.height / 2 - xn, ie = ce - Q, oe = O.offsetHeight / 2, xe = O.offsetTop + oe, be = G + Y + xe, ee = ne - be;
      if (be <= Q) {
        const re = le.length > 0 && O === le[le.length - 1].ref.current;
        m.style.bottom = "0px";
        const ye = C.clientHeight - R.offsetTop - R.offsetHeight, Ee = Math.max(
          ie,
          oe + // viewport might have padding bottom, include it to avoid a scrollable viewport
          (re ? M : 0) + ye + F
        ), Oe = be + Ee;
        m.style.height = Oe + "px";
      } else {
        const re = le.length > 0 && O === le[0].ref.current;
        m.style.top = "0px";
        const Ee = Math.max(
          Q,
          G + R.offsetTop + // viewport might have padding top, include it to avoid a scrollable viewport
          (re ? ke : 0) + oe
        ) + ee;
        m.style.height = Ee + "px", R.scrollTop = be - Q + R.offsetTop;
      }
      m.style.margin = `${xn}px 0`, m.style.minHeight = Se + "px", m.style.maxHeight = ce + "px", s == null || s(), requestAnimationFrame(() => w.current = !0);
    }
  }, [
    _,
    d.trigger,
    d.valueNode,
    m,
    C,
    R,
    O,
    L,
    d.dir,
    s
  ]);
  nt(() => j(), [j]);
  const [D, V] = x.useState();
  nt(() => {
    C && V(window.getComputedStyle(C).zIndex);
  }, [C]);
  const B = x.useCallback(
    (X) => {
      X && E.current === !0 && (j(), N == null || N(), E.current = !1);
    },
    [j, N]
  );
  return /* @__PURE__ */ b.jsx(
    BT,
    {
      scope: r,
      contentWrapper: m,
      shouldExpandOnScrollRef: w,
      onScrollButtonChange: B,
      children: /* @__PURE__ */ b.jsx(
        "div",
        {
          ref: v,
          style: {
            display: "flex",
            flexDirection: "column",
            position: "fixed",
            zIndex: D
          },
          children: /* @__PURE__ */ b.jsx(
            We.div,
            {
              ...f,
              ref: y,
              style: {
                // When we get the height of the content, it includes borders. If we were to set
                // the height without having `boxSizing: 'border-box'` it would be too big.
                boxSizing: "border-box",
                // We need to ensure the content doesn't get taller than the wrapper
                maxHeight: "100%",
                ...f.style
              }
            }
          )
        }
      )
    }
  );
}, "SelectItemAlignedPosition")), Yy = /* @__PURE__ */ x.forwardRef(/* @__PURE__ */ Pe(function(a, o) {
  const {
    __scopeSelect: r,
    align: s = "start",
    collisionPadding: f = xn,
    ...d
  } = a, p = Eg(r);
  return /* @__PURE__ */ b.jsx(
    FS,
    {
      ...p,
      ...d,
      ref: o,
      align: s,
      collisionPadding: f,
      style: {
        // Ensure border-box for floating-ui calculations
        boxSizing: "border-box",
        ...d.style,
        "--radix-select-content-transform-origin": "var(--radix-popper-transform-origin)",
        "--radix-select-content-available-width": "var(--radix-popper-available-width)",
        "--radix-select-content-available-height": "var(--radix-popper-available-height)",
        "--radix-select-trigger-width": "var(--radix-popper-anchor-width)",
        "--radix-select-trigger-height": "var(--radix-popper-anchor-height)"
      }
    }
  );
}, "SelectPopperPosition")), [BT, IT] = Ni(Di, {}), Fy = "SelectViewport", PT = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ Pe(function(a, o) {
    const { __scopeSelect: r, nonce: s, ...f } = a, d = rc(Fy, r), p = IT(Fy, r), m = Xe(o, d.onViewportChange), v = x.useRef(0);
    return /* @__PURE__ */ b.jsxs(b.Fragment, { children: [
      /* @__PURE__ */ b.jsx(
        "style",
        {
          dangerouslySetInnerHTML: {
            __html: "[data-radix-select-viewport]{scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;}[data-radix-select-viewport]::-webkit-scrollbar{display:none}"
          },
          nonce: s
        }
      ),
      /* @__PURE__ */ b.jsx(oc.Slot, { scope: r, children: /* @__PURE__ */ b.jsx(
        We.div,
        {
          "data-radix-select-viewport": "",
          role: "presentation",
          ...f,
          ref: m,
          style: {
            // we use position: 'relative' here on the `viewport` so that when we call
            // `selectedItem.offsetTop` in calculations, the offset is relative to the viewport
            // (independent of the scrollUpButton).
            position: "relative",
            flex: 1,
            // Viewport should only be scrollable in the vertical direction.
            // This won't work in vertical writing modes, so we'll need to
            // revisit this if/when that is supported
            // https://developer.chrome.com/blog/vertical-form-controls
            overflowX: "hidden",
            overflowY: "auto",
            ...f.style
          },
          onScroll: Ie(f.onScroll, (C) => {
            const h = C.currentTarget, { contentWrapper: y, shouldExpandOnScrollRef: _ } = p;
            if (_ != null && _.current && y) {
              const w = Math.abs(v.current - h.scrollTop);
              if (w > 0) {
                const E = window.innerHeight - xn * 2, R = parseFloat(y.style.minHeight), O = parseFloat(y.style.height), L = Math.max(R, O);
                if (L < E) {
                  const N = L + w, j = Math.min(E, N), D = N - j;
                  y.style.height = j + "px", y.style.bottom === "0px" && (h.scrollTop = D > 0 ? D : 0, y.style.justifyContent = "flex-end");
                }
              }
            }
            v.current = h.scrollTop;
          })
        }
      ) })
    ] });
  }, "SelectViewport")
), qT = "SelectGroup", [D2, M2] = Ni(qT), Bd = "SelectItem", [GT, rx] = Ni(Bd), YT = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ Pe(function(a, o) {
    const {
      __scopeSelect: r,
      value: s,
      disabled: f = !1,
      textValue: d,
      ...p
    } = a, m = ti(Bd, r), v = rc(Bd, r), C = m.value === s, [h, y] = x.useState(d ?? ""), [_, w] = x.useState(!1), E = In(
      (j) => {
        var D;
        return (D = v.itemRefCallback) == null ? void 0 : D.call(v, j, s, f);
      }
    ), R = Xe(o, E), O = cl(), L = x.useRef("touch");
    function N(j) {
      m.hasConsumerStoppedPropagationRef.current = j.isPropagationStopped(), m.onUserSelect(s), m.onOpenChange(!1);
    }
    return Pe(N, "handleSelect"), /* @__PURE__ */ b.jsx(
      GT,
      {
        scope: r,
        value: s,
        disabled: f,
        textId: O,
        isSelected: C,
        onItemTextChange: x.useCallback((j) => {
          y((D) => D || ((j == null ? void 0 : j.textContent) ?? "").trim());
        }, []),
        children: /* @__PURE__ */ b.jsx(
          oc.ItemSlot,
          {
            scope: r,
            value: s,
            disabled: f,
            textValue: h,
            children: /* @__PURE__ */ b.jsx(
              We.div,
              {
                role: "option",
                "aria-labelledby": O,
                "data-highlighted": _ ? "" : void 0,
                "aria-selected": C && _,
                "data-state": C ? "checked" : "unchecked",
                "aria-disabled": f || void 0,
                "data-disabled": f ? "" : void 0,
                tabIndex: f ? void 0 : -1,
                ...p,
                ref: R,
                onFocus: Ie(p.onFocus, () => w(!0)),
                onBlur: Ie(p.onBlur, () => w(!1)),
                onClick: Ie(p.onClick, (j) => {
                  f || L.current !== "mouse" && N(j);
                }),
                onPointerUp: Ie(p.onPointerUp, (j) => {
                  f || L.current === "mouse" && N(j);
                }),
                onPointerDown: Ie(p.onPointerDown, (j) => {
                  L.current = j.pointerType;
                }),
                onPointerMove: Ie(p.onPointerMove, (j) => {
                  var D;
                  L.current = j.pointerType, f ? (D = v.onItemLeave) == null || D.call(v) : L.current === "mouse" && j.currentTarget.focus({ preventScroll: !0 });
                }),
                onPointerLeave: Ie(p.onPointerLeave, (j) => {
                  var D;
                  j.currentTarget === document.activeElement && ((D = v.onItemLeave) == null || D.call(v));
                }),
                onKeyDown: Ie(p.onKeyDown, (j) => {
                  var V;
                  f || j.target !== j.currentTarget || ((V = v.searchRef) == null ? void 0 : V.current) !== "" && j.key === " " || (ST.includes(j.key) && N(j), j.key === " " && j.preventDefault());
                })
              }
            )
          }
        )
      }
    );
  }, "SelectItem")
), Nu = "SelectItemText", FT = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ Pe(function(a, o) {
    const { __scopeSelect: r, className: s, style: f, ...d } = a, p = ti(Nu, r), m = rc(Nu, r), v = rx(Nu, r), C = _T(Nu, r), [h, y] = x.useState(null), _ = In(
      (N) => {
        var j;
        return (j = m.itemTextRefCallback) == null ? void 0 : j.call(m, N, v.value, v.disabled);
      }
    ), w = Xe(
      o,
      y,
      v.onItemTextChange,
      _
    ), E = h == null ? void 0 : h.textContent, R = x.useMemo(
      () => /* @__PURE__ */ b.jsx("option", { value: v.value, disabled: v.disabled, children: E }, v.value),
      [v.disabled, v.value, E]
    ), { onNativeOptionAdd: O, onNativeOptionRemove: L } = C;
    return nt(() => (O(R), () => L(R)), [O, L, R]), /* @__PURE__ */ b.jsxs(b.Fragment, { children: [
      /* @__PURE__ */ b.jsx(We.span, { id: v.textId, ...d, ref: w }),
      v.isSelected && p.valueNode && !p.valueNodeHasChildren && !ko(p.value) ? Yo.createPortal(d.children, p.valueNode) : null
    ] });
  }, "SelectItemText")
), XT = "SelectItemIndicator", kT = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Pe(function(a, o) {
    const { __scopeSelect: r, ...s } = a;
    return rx(XT, r).isSelected ? /* @__PURE__ */ b.jsx(We.span, { "aria-hidden": !0, ...s, ref: o }) : null;
  }, "SelectItemIndicator")
), $T = "SelectBubbleInput", QT = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Pe(function({ __scopeSelect: a, ...o }, r) {
    const s = ti($T, a), { value: f, onValueChange: d, required: p, disabled: m, name: v, autoComplete: C, form: h, userSelection: y } = s, { nativeOptions: _, nativeSelectKey: w } = s, E = x.useRef(null), R = Xe(r, E), O = f ?? "", L = x.useRef(O), N = x.useRef(y), j = x.useRef(!1), D = Array.from(_).some(
      (V) => (V.props.value ?? "") === ""
    );
    return x.useEffect(() => {
      const V = E.current;
      if (!V) return;
      const B = window.HTMLSelectElement.prototype, Z = Object.getOwnPropertyDescriptor(
        B,
        "value"
      ).set, K = y !== null && y !== N.current;
      N.current = y;
      const ae = L.current !== O;
      L.current = O;
      const le = K && ae;
      if (K && !ae && y.value !== O && !y.hasConsumerStoppedPropagation && Z) {
        j.current = !0;
        try {
          Z.call(V, y.value), V.dispatchEvent(new Event("change", { bubbles: !0 }));
        } finally {
          j.current = !1, Z.call(V, O);
        }
        return;
      }
      const ce = le && !y.hasConsumerStoppedPropagation;
      if (ae && Z) {
        const fe = new Event("change", { bubbles: ce });
        Z.call(V, O), V.dispatchEvent(fe);
      }
    }, [O, y]), /* @__PURE__ */ b.jsxs(
      We.select,
      {
        "aria-hidden": !0,
        required: p,
        tabIndex: -1,
        name: v,
        autoComplete: C,
        disabled: m,
        form: h,
        onChange: (V) => {
          j.current || d(V.target.value);
        },
        ...o,
        style: { ...gT, ...o.style },
        ref: R,
        defaultValue: O,
        children: [
          ko(f) && !D ? /* @__PURE__ */ b.jsx("option", { value: "" }) : null,
          Array.from(_)
        ]
      },
      w
    );
  }, "SelectBubbleInput")
);
function ux(n) {
  return typeof n == "function";
}
Pe(ux, "isFunction");
function ko(n) {
  return n === "" || n === void 0;
}
Pe(ko, "shouldShowPlaceholder");
function Rg(n) {
  const a = In(n), o = x.useRef(""), r = x.useRef(0), s = x.useCallback(
    (d) => {
      const p = o.current + d;
      a(p);
      function m(v) {
        o.current = v, window.clearTimeout(r.current), v !== "" && (r.current = window.setTimeout(() => m(""), 1e3));
      }
      Pe(m, "updateSearch"), m(p);
    },
    [a]
  ), f = x.useCallback(() => {
    o.current = "", window.clearTimeout(r.current);
  }, []);
  return x.useEffect(() => () => window.clearTimeout(r.current), []), [o, s, f];
}
Pe(Rg, "useTypeaheadSearch");
function Tg(n, a, o) {
  const s = a.length > 1 && Array.from(a).every((v) => v === a[0]) ? a[0] : a, f = o ? n.indexOf(o) : -1;
  let d = cx(n, Math.max(f, 0));
  s.length === 1 && (d = d.filter((v) => v !== o));
  const m = d.find(
    (v) => v.textValue.toLowerCase().startsWith(s.toLowerCase())
  );
  return m !== o ? m : void 0;
}
Pe(Tg, "findNextItem");
function cx(n, a) {
  return n.map((o, r) => n[(a + r) % n.length]);
}
Pe(cx, "wrapArray");
const Og = "__praxis_empty__";
function ZT(n) {
  return null;
}
function md(n) {
  if (n === void 0) return;
  const a = Array.isArray(n) ? String(n[0] ?? "") : String(n);
  return a === "" ? Og : a;
}
function KT(n) {
  return n === Og ? "" : n;
}
function sx(n, a) {
  if (n && n.length > 0)
    return n.map((r) => ({
      value: String(r.value),
      label: r.label,
      disabled: r.disabled
    }));
  const o = [];
  return Ti.Children.forEach(a, (r) => {
    if (Ti.isValidElement(r)) {
      if (r.type === Ti.Fragment) {
        const s = r.props;
        o.push(...sx(void 0, s.children));
        return;
      }
      if (r.type === "option" || r.type === ZT) {
        const s = r.props, f = s.value !== void 0 ? String(s.value) : typeof s.children == "string" || typeof s.children == "number" ? String(s.children) : "";
        o.push({
          value: f,
          label: s.children ?? f,
          disabled: s.disabled
        });
      }
    }
  }), o;
}
const st = Ti.forwardRef(
  function({ className: a = "", variant: o = "secondary", ...r }, s) {
    return /* @__PURE__ */ b.jsx("button", { ref: s, className: `pu-button pu-button--${o} ${a}`.trim(), ...r });
  }
);
function Oa({
  className: n = "",
  value: a,
  defaultValue: o,
  onChange: r,
  onValueChange: s,
  disabled: f,
  required: d,
  name: p,
  id: m,
  placeholder: v,
  options: C,
  children: h,
  "aria-label": y,
  "aria-labelledby": _,
  "aria-describedby": w,
  "aria-invalid": E,
  title: R,
  tabIndex: O,
  autoFocus: L
}) {
  const N = sx(C, h), j = md(a), D = md(o);
  function V(B) {
    const X = KT(B);
    s == null || s(X), r && r({
      target: { value: X, name: p ?? "" },
      currentTarget: { value: X, name: p ?? "" }
    });
  }
  return /* @__PURE__ */ b.jsxs(
    wT,
    {
      value: j,
      defaultValue: D,
      onValueChange: V,
      disabled: f,
      required: d,
      name: p,
      children: [
        /* @__PURE__ */ b.jsxs(
          RT,
          {
            id: m,
            className: `pu-select ${n}`.trim(),
            "aria-label": y,
            "aria-labelledby": _,
            "aria-describedby": w,
            "aria-invalid": E,
            title: R,
            tabIndex: O,
            autoFocus: L,
            children: [
              /* @__PURE__ */ b.jsx(OT, { placeholder: v }),
              /* @__PURE__ */ b.jsx(AT, { className: "pu-select-icon", children: /* @__PURE__ */ b.jsx(y_, { "aria-hidden": "true", size: 15 }) })
            ]
          }
        ),
        /* @__PURE__ */ b.jsx(zT, { children: /* @__PURE__ */ b.jsx(jT, { className: "pu-select-content", position: "popper", sideOffset: 4, children: /* @__PURE__ */ b.jsx(PT, { className: "pu-select-viewport", children: N.map((B, X) => {
          const Z = md(B.value) ?? Og;
          return /* @__PURE__ */ b.jsxs(
            YT,
            {
              value: Z,
              disabled: B.disabled,
              className: "pu-select-item",
              children: [
                /* @__PURE__ */ b.jsx(kT, { className: "pu-select-indicator", children: /* @__PURE__ */ b.jsx(u0, { "aria-hidden": "true", size: 14 }) }),
                /* @__PURE__ */ b.jsx(FT, { children: B.label })
              ]
            },
            `${Z}-${X}`
          );
        }) }) }) })
      ]
    }
  );
}
function Lo({ className: n = "", ...a }) {
  return /* @__PURE__ */ b.jsx("input", { className: `pu-input ${n}`.trim(), ...a });
}
const JT = Ti.forwardRef(
  function({
    className: a = "",
    checked: o,
    defaultChecked: r,
    disabled: s,
    required: f,
    name: d,
    value: p,
    id: m,
    "aria-label": v,
    "aria-labelledby": C,
    "aria-describedby": h,
    onCheckedChange: y,
    onChange: _
  }, w) {
    return /* @__PURE__ */ b.jsx(
      Cw,
      {
        ref: w,
        id: m,
        name: d,
        value: p,
        checked: o,
        defaultChecked: r,
        disabled: s,
        required: f,
        "aria-label": v,
        "aria-labelledby": C,
        "aria-describedby": h,
        className: `pu-checkbox ${a}`.trim(),
        onCheckedChange: (E) => {
          y == null || y(E), _ && _({
            target: { checked: E === !0, value: p ?? "on", name: d ?? "" },
            currentTarget: { checked: E === !0, value: p ?? "on", name: d ?? "" }
          });
        },
        children: /* @__PURE__ */ b.jsx(ww, { className: "pu-checkbox-indicator", children: /* @__PURE__ */ b.jsx(u0, { "aria-hidden": "true", size: 12, strokeWidth: 2.75 }) })
      }
    );
  }
), WT = KR, e2 = WR;
function t2({
  className: n = "",
  align: a = "end",
  sideOffset: o = 6,
  ...r
}) {
  return /* @__PURE__ */ b.jsx(nT, { children: /* @__PURE__ */ b.jsx(
    lT,
    {
      align: a,
      sideOffset: o,
      className: `pu-popover ${n}`.trim(),
      ...r
    }
  ) });
}
function n2({ className: n = "", ...a }) {
  return /* @__PURE__ */ b.jsx("textarea", { className: `pu-textarea ${n}`.trim(), ...a });
}
function Yu({ tone: n, children: a }) {
  return /* @__PURE__ */ b.jsx("span", { className: `pu-badge pu-badge--${n}`, children: a });
}
const uc = NE;
function fx({ title: n, description: a, closeLabel: o, restoreFocusRef: r, children: s }) {
  return /* @__PURE__ */ b.jsxs(xS, { children: [
    /* @__PURE__ */ b.jsx(bS, { className: "pu-overlay" }),
    /* @__PURE__ */ b.jsxs(CS, { className: "pu-modal", onCloseAutoFocus: (f) => {
      const d = r == null ? void 0 : r.current;
      d != null && d.isConnected && (f.preventDefault(), d.focus());
    }, children: [
      /* @__PURE__ */ b.jsxs("div", { className: "pu-modal-heading", children: [
        /* @__PURE__ */ b.jsxs("div", { children: [
          /* @__PURE__ */ b.jsx(wS, { className: "pu-drawer-title", children: n }),
          /* @__PURE__ */ b.jsx(ES, { className: "pu-drawer-description", children: a })
        ] }),
        /* @__PURE__ */ b.jsx(RS, { className: "pu-icon-button", "aria-label": o, children: /* @__PURE__ */ b.jsx(s0, { "aria-hidden": "true", size: 18 }) })
      ] }),
      s
    ] })
  ] });
}
function dx({ title: n, description: a, closeLabel: o, children: r }) {
  return /* @__PURE__ */ b.jsxs(xS, { children: [
    /* @__PURE__ */ b.jsx(bS, { className: "pu-overlay" }),
    /* @__PURE__ */ b.jsxs(CS, { className: "pu-drawer", children: [
      /* @__PURE__ */ b.jsxs("div", { className: "pu-drawer-heading", children: [
        /* @__PURE__ */ b.jsxs("div", { children: [
          /* @__PURE__ */ b.jsx(wS, { className: "pu-drawer-title", children: n }),
          /* @__PURE__ */ b.jsx(ES, { className: "pu-drawer-description", children: a })
        ] }),
        /* @__PURE__ */ b.jsx(RS, { className: "pu-icon-button", "aria-label": o, children: /* @__PURE__ */ b.jsx(s0, { "aria-hidden": "true", size: 18 }) })
      ] }),
      /* @__PURE__ */ b.jsx("div", { className: "pu-drawer-body", children: r })
    ] })
  ] });
}
const l2 = {
  moduleEyebrow: "AI resources",
  ownTitle: "My usage",
  tenantTitle: "Organization usage",
  ownDescription: "Review your model usage, credit balance, and the evidence behind each charge.",
  tenantDescription: "Review organization-wide model usage, provider cost, and credit movements.",
  authorityTitle: "Server-authoritative usage facts",
  ownAuthority: "This view contains only your user-scoped accounts and invocations.",
  tenantAuthority: "This view is derived from your current organization and cannot be switched by the browser.",
  rangeLabel: "Time range",
  range7: "Last 7 days",
  range30: "Last 30 days",
  range90: "Last 90 days",
  remainingCredits: "Remaining credits",
  consumedCredits: "Consumed credits",
  invocationCount: "Invocations",
  totalTokens: "Total tokens",
  providerCostMicros: "Provider cost (micros)",
  accountCount: "{count} accounts",
  invocationsTab: "Invocations",
  ledgerTab: "Ledger",
  columns: "Columns",
  time: "Time",
  outcome: "Outcome",
  model: "Model",
  user: "User",
  route: "Route",
  tokens: "Tokens",
  trust: "Trust",
  charge: "Charge",
  type: "Type",
  delta: "Delta",
  balanceAfter: "Remaining after",
  loading: "Loading usage…",
  emptyInvocations: "No invocations were recorded in this range.",
  emptyLedger: "No ledger movements were recorded in this range.",
  retry: "Retry",
  resetRange: "Reset range",
  previous: "Previous",
  next: "Next",
  pageNumber: "Page {page}",
  close: "Close",
  invocationDetails: "Invocation evidence",
  invocationDetailsDescription: "Authorized facts recorded by the Usage service.",
  ledgerDetails: "Ledger evidence",
  ledgerDetailsDescription: "The immutable credit movement recorded for this entry.",
  invocationId: "Invocation ID",
  requestId: "Request ID",
  userId: "User ID",
  provider: "Provider",
  providerModel: "Provider model",
  protocol: "Protocol",
  reachedProvider: "Reached provider",
  usageSource: "Usage source",
  usageTrusted: "Usage trusted",
  inputTokens: "Input tokens",
  outputTokens: "Output tokens",
  cacheReadTokens: "Cache read tokens",
  cacheWriteTokens: "Cache write tokens",
  chargedCredits: "Charged credits",
  occurredAt: "Occurred at",
  recordedAt: "Recorded at",
  entryId: "Entry ID",
  accountId: "Account ID",
  referenceId: "Reference ID",
  entryType: "Entry type",
  creditDelta: "Credit delta",
  consumedAfter: "Consumed after",
  remainingAfter: "Remaining after",
  createdAt: "Created at",
  trusted: "Trusted",
  untrusted: "Untrusted",
  yes: "Yes",
  no: "No",
  unavailable: "Usage data is temporarily unavailable.",
  permissionDenied: "You do not have permission to view this usage scope.",
  invalidQuery: "The selected usage range is invalid or expired.",
  invalidResponse: "Usage returned an invalid response and nothing was displayed.",
  requestFailed: "Usage data could not be loaded.",
  openDetails: "Open details for {id}",
  toggleColumn: "Show {column}",
  policyTitle: "Usage policies",
  policyDescription: "Set recurring tenant or user credits and make audited current-period adjustments.",
  policyBoundary: "The organization is fixed by your signed-in identity. It cannot be selected in this screen.",
  createPolicy: "Create policy",
  editPolicy: "Edit policy",
  adjustCredits: "Adjust credits",
  policyId: "Policy ID",
  scope: "Scope",
  scopeTenant: "Organization",
  scopeUser: "User",
  subjectId: "User ID",
  period: "Period",
  periodDaily: "Daily",
  periodMonthly: "Monthly",
  baseCredits: "Base credits",
  status: "Status",
  statusActive: "Active",
  statusDisabled: "Disabled",
  revision: "Revision",
  actions: "Actions",
  searchPolicies: "Search policies",
  allStatuses: "All statuses",
  allScopes: "All scopes",
  emptyPolicies: "No policies match this view.",
  policyCreateDescription: "Create a recurring credit policy for this organization or one user.",
  policyEditDescription: "Change future base credits or disable this policy. Scope and period stay fixed.",
  adjustDescription: "Apply an audited credit delta to the current period only.",
  adjustmentReason: "Reason",
  currentPeriodOnly: "This adjustment changes only the current period; it does not rewrite the policy.",
  cancel: "Cancel",
  create: "Create",
  save: "Save",
  applyAdjustment: "Apply adjustment",
  submitting: "Submitting…",
  formProblem: "Check the highlighted fields",
  fieldRequired: "Enter a value.",
  identifierInvalid: "Use letters, numbers, dot, colon, slash, underscore or hyphen.",
  positiveCredits: "Enter a whole number greater than zero.",
  nonZeroDelta: "Enter a non-zero whole number.",
  plainTextReason: "Enter plain text without markup, up to 256 characters.",
  policySaved: "Policy saved.",
  adjustmentSaved: "Credit adjustment recorded.",
  conflictMessage: "This policy changed. Refresh the list and try again.",
  rateLimitMessage: "Too many changes were submitted. Wait briefly and try again.",
  identityUnavailable: "Permission verification is temporarily unavailable.",
  policyLoadFailed: "Policies could not be loaded.",
  refresh: "Refresh"
}, i2 = {
  moduleEyebrow: "AI リソース",
  ownTitle: "自分の使用量",
  tenantTitle: "組織の使用量",
  ownDescription: "モデルの使用量、クレジット残高、各課金の根拠を確認します。",
  tenantDescription: "組織全体のモデル使用量、Provider コスト、クレジット移動を確認します。",
  authorityTitle: "サーバーを正とする使用量データ",
  ownAuthority: "このビューには自分のユーザー単位アカウントと呼び出しだけが含まれます。",
  tenantAuthority: "このビューは現在の組織から導出され、ブラウザーからテナントを変更できません。",
  rangeLabel: "期間",
  range7: "過去 7 日",
  range30: "過去 30 日",
  range90: "過去 90 日",
  remainingCredits: "残りクレジット",
  consumedCredits: "消費クレジット",
  invocationCount: "呼び出し数",
  totalTokens: "合計トークン",
  providerCostMicros: "Provider コスト（マイクロ単位）",
  accountCount: "{count} アカウント",
  invocationsTab: "呼び出し",
  ledgerTab: "台帳",
  columns: "列",
  time: "時刻",
  outcome: "結果",
  model: "モデル",
  user: "ユーザー",
  route: "ルート",
  tokens: "トークン",
  trust: "信頼性",
  charge: "課金",
  type: "種類",
  delta: "増減",
  balanceAfter: "変更後の残高",
  loading: "使用量を読み込んでいます…",
  emptyInvocations: "この期間の呼び出しはありません。",
  emptyLedger: "この期間の台帳移動はありません。",
  retry: "再試行",
  resetRange: "期間をリセット",
  previous: "前へ",
  next: "次へ",
  pageNumber: "{page} ページ",
  close: "閉じる",
  invocationDetails: "呼び出しの根拠",
  invocationDetailsDescription: "Usage サービスが記録した認可済みの事実です。",
  ledgerDetails: "台帳の根拠",
  ledgerDetailsDescription: "このエントリに記録された不変のクレジット移動です。",
  invocationId: "呼び出し ID",
  requestId: "リクエスト ID",
  userId: "ユーザー ID",
  provider: "Provider",
  providerModel: "Provider モデル",
  protocol: "プロトコル",
  reachedProvider: "Provider 到達",
  usageSource: "使用量ソース",
  usageTrusted: "使用量の信頼性",
  inputTokens: "入力トークン",
  outputTokens: "出力トークン",
  cacheReadTokens: "キャッシュ読み取りトークン",
  cacheWriteTokens: "キャッシュ書き込みトークン",
  chargedCredits: "課金クレジット",
  occurredAt: "発生時刻",
  recordedAt: "記録時刻",
  entryId: "エントリ ID",
  accountId: "アカウント ID",
  referenceId: "参照 ID",
  entryType: "エントリ種別",
  creditDelta: "クレジット増減",
  consumedAfter: "変更後の消費",
  remainingAfter: "変更後の残り",
  createdAt: "作成時刻",
  trusted: "信頼済み",
  untrusted: "未信頼",
  yes: "はい",
  no: "いいえ",
  unavailable: "使用量データは一時的に利用できません。",
  permissionDenied: "この使用量スコープを表示する権限がありません。",
  invalidQuery: "選択した使用量期間は無効か期限切れです。",
  invalidResponse: "Usage から無効な応答が返されたため、内容を表示しませんでした。",
  requestFailed: "使用量データを読み込めませんでした。",
  openDetails: "{id} の詳細を開く",
  toggleColumn: "{column}を表示",
  policyTitle: "使用量ポリシー",
  policyDescription: "組織またはユーザーの定期クレジットと、監査可能な当期調整を管理します。",
  policyBoundary: "組織はサインイン中の ID で固定され、この画面から選択または変更できません。",
  createPolicy: "ポリシーを作成",
  editPolicy: "ポリシーを編集",
  adjustCredits: "クレジットを調整",
  policyId: "ポリシー ID",
  scope: "スコープ",
  scopeTenant: "組織",
  scopeUser: "ユーザー",
  subjectId: "ユーザー ID",
  period: "期間",
  periodDaily: "日次",
  periodMonthly: "月次",
  baseCredits: "基本クレジット",
  status: "ステータス",
  statusActive: "有効",
  statusDisabled: "無効",
  revision: "リビジョン",
  actions: "操作",
  searchPolicies: "ポリシーを検索",
  allStatuses: "すべてのステータス",
  allScopes: "すべてのスコープ",
  emptyPolicies: "この条件に一致するポリシーはありません。",
  policyCreateDescription: "この組織または 1 人のユーザーに定期クレジットポリシーを作成します。",
  policyEditDescription: "今後の基本クレジットを変更するか無効化します。スコープと期間は固定です。",
  adjustDescription: "現在の期間だけに監査可能なクレジット差分を適用します。",
  adjustmentReason: "理由",
  currentPeriodOnly: "この調整は現在の期間だけに適用され、ポリシー自体は変更しません。",
  cancel: "キャンセル",
  create: "作成",
  save: "保存",
  applyAdjustment: "調整を適用",
  submitting: "送信中…",
  formProblem: "入力内容を確認してください",
  fieldRequired: "値を入力してください。",
  identifierInvalid: "英数字、ピリオド、コロン、スラッシュ、アンダースコア、ハイフンを使用してください。",
  positiveCredits: "0 より大きい整数を入力してください。",
  nonZeroDelta: "0 以外の整数を入力してください。",
  plainTextReason: "マークアップを含まない 256 文字以内のテキストを入力してください。",
  policySaved: "ポリシーを保存しました。",
  adjustmentSaved: "クレジット調整を記録しました。",
  conflictMessage: "ポリシーが変更されています。一覧を更新して再試行してください。",
  rateLimitMessage: "変更の送信回数が多すぎます。しばらく待って再試行してください。",
  identityUnavailable: "権限の確認を一時的に利用できません。",
  policyLoadFailed: "ポリシーを読み込めませんでした。",
  refresh: "更新"
}, a2 = {
  moduleEyebrow: "AI 资源",
  ownTitle: "我的用量",
  tenantTitle: "组织用量",
  ownDescription: "查看你的模型用量、信用余额以及每笔扣减的依据。",
  tenantDescription: "查看组织范围的模型用量、Provider 成本和信用变动。",
  authorityTitle: "以服务端为准的用量事实",
  ownAuthority: "本视图只包含你的用户级账户和调用。",
  tenantAuthority: "本视图由当前组织身份派生，浏览器不能切换租户。",
  rangeLabel: "时间范围",
  range7: "最近 7 天",
  range30: "最近 30 天",
  range90: "最近 90 天",
  remainingCredits: "剩余信用",
  consumedCredits: "已消耗信用",
  invocationCount: "调用次数",
  totalTokens: "Token 总量",
  providerCostMicros: "Provider 成本（微单位）",
  accountCount: "{count} 个账户",
  invocationsTab: "调用记录",
  ledgerTab: "账本",
  columns: "显示列",
  time: "时间",
  outcome: "结果",
  model: "模型",
  user: "用户",
  route: "路由",
  tokens: "Token",
  trust: "可信度",
  charge: "扣减",
  type: "类型",
  delta: "变动",
  balanceAfter: "变动后剩余",
  loading: "正在加载用量…",
  emptyInvocations: "此时间范围内没有调用记录。",
  emptyLedger: "此时间范围内没有账本变动。",
  retry: "重试",
  resetRange: "重置时间范围",
  previous: "上一页",
  next: "下一页",
  pageNumber: "第 {page} 页",
  close: "关闭",
  invocationDetails: "调用依据",
  invocationDetailsDescription: "Usage 服务记录的已授权事实。",
  ledgerDetails: "账本依据",
  ledgerDetailsDescription: "该条目对应的不可变信用变动。",
  invocationId: "调用 ID",
  requestId: "请求 ID",
  userId: "用户 ID",
  provider: "Provider",
  providerModel: "Provider 模型",
  protocol: "协议",
  reachedProvider: "已到达 Provider",
  usageSource: "用量来源",
  usageTrusted: "用量可信",
  inputTokens: "输入 Token",
  outputTokens: "输出 Token",
  cacheReadTokens: "缓存读取 Token",
  cacheWriteTokens: "缓存写入 Token",
  chargedCredits: "扣减信用",
  occurredAt: "发生时间",
  recordedAt: "记录时间",
  entryId: "条目 ID",
  accountId: "账户 ID",
  referenceId: "关联 ID",
  entryType: "条目类型",
  creditDelta: "信用变动",
  consumedAfter: "变动后消耗",
  remainingAfter: "变动后剩余",
  createdAt: "创建时间",
  trusted: "可信",
  untrusted: "不可信",
  yes: "是",
  no: "否",
  unavailable: "用量数据暂时不可用。",
  permissionDenied: "你没有查看该用量范围的权限。",
  invalidQuery: "所选用量时间范围无效或已经过期。",
  invalidResponse: "Usage 返回了无效响应，页面未展示其中内容。",
  requestFailed: "无法加载用量数据。",
  openDetails: "打开 {id} 的详情",
  toggleColumn: "显示{column}",
  policyTitle: "用量策略",
  policyDescription: "设置租户或用户的周期额度，并进行有审计记录的当期调整。",
  policyBoundary: "组织由当前登录身份确定，不能在此页面选择或切换。",
  createPolicy: "新建策略",
  editPolicy: "编辑策略",
  adjustCredits: "调整额度",
  policyId: "策略 ID",
  scope: "范围",
  scopeTenant: "组织",
  scopeUser: "用户",
  subjectId: "用户 ID",
  period: "周期",
  periodDaily: "每日",
  periodMonthly: "每月",
  baseCredits: "基础额度",
  status: "状态",
  statusActive: "启用",
  statusDisabled: "停用",
  revision: "版本",
  actions: "操作",
  searchPolicies: "搜索策略",
  allStatuses: "全部状态",
  allScopes: "全部范围",
  emptyPolicies: "当前条件下没有策略。",
  policyCreateDescription: "为当前组织或指定用户创建周期额度策略。",
  policyEditDescription: "修改后续基础额度或停用策略；范围和周期保持不变。",
  adjustDescription: "仅对当前周期应用一笔有审计记录的额度增减。",
  adjustmentReason: "调整原因",
  currentPeriodOnly: "本次调整只影响当前周期，不会改写策略。",
  cancel: "取消",
  create: "创建",
  save: "保存",
  applyAdjustment: "确认调整",
  submitting: "正在提交…",
  formProblem: "请检查标出的字段",
  fieldRequired: "请输入内容。",
  identifierInvalid: "仅可使用字母、数字、点、冒号、斜杠、下划线或连字符。",
  positiveCredits: "请输入大于零的整数。",
  nonZeroDelta: "请输入非零整数。",
  plainTextReason: "请输入不含标记、最多 256 个字符的纯文本。",
  policySaved: "策略已保存。",
  adjustmentSaved: "额度调整已记录。",
  conflictMessage: "策略已发生变化，请刷新列表后重试。",
  rateLimitMessage: "提交过于频繁，请稍后重试。",
  identityUnavailable: "权限校验暂时不可用。",
  policyLoadFailed: "无法加载策略。",
  refresh: "刷新"
}, o2 = {
  "en-US": l2,
  "zh-CN": a2,
  "ja-JP": i2
};
function r2(n) {
  const a = n.trim().toLowerCase();
  return a === "zh" || a.startsWith("zh-") ? "zh-CN" : a === "ja" || a.startsWith("ja-") ? "ja-JP" : "en-US";
}
function gx(n) {
  const a = r2(n), o = o2[a], r = new Intl.NumberFormat(a, { maximumFractionDigits: 0 }), s = new Intl.NumberFormat(a, { maximumFractionDigits: 0, signDisplay: "always" }), f = new Intl.DateTimeFormat(a, { dateStyle: "medium", timeStyle: "short" });
  return {
    locale: a,
    text(d, p = {}) {
      return Object.entries(p).reduce(
        (m, [v, C]) => m.replaceAll(`{${v}}`, String(C)),
        o[d]
      );
    },
    number(d) {
      return r.format(d);
    },
    signedNumber(d) {
      return s.format(d);
    },
    dateTime(d) {
      return f.format(new Date(d));
    }
  };
}
const zu = () => ({ pageIndex: 0, cursors: [void 0] });
function u2({ host: n, scope: a }) {
  const o = x.useMemo(() => gx(n.locale), [n.locale]), [r, s] = x.useState(30), [f, d] = x.useState(() => Xy(30)), [p, m] = x.useState("invocations"), [v, C] = x.useState({ loading: !0 }), [h, y] = x.useState({ loading: !0 }), [_, w] = x.useState({ loading: !1 }), [E, R] = x.useState(zu), [O, L] = x.useState(zu), [N, j] = x.useState(0), [D, V] = x.useState(0), [B, X] = x.useState(0), [Z, K] = x.useState(), [ae, le] = x.useState(), ce = n.hasCapability(f0[a]);
  if (x.useEffect(() => {
    if (!ce) return;
    const G = new AbortController();
    return C((Y) => ({ loading: !0, value: Y.value })), T_(n, a, f, G.signal).then(
      (Y) => C({ loading: !1, value: Y }),
      (Y) => {
        G.signal.aborted || C((F) => ({ loading: !1, value: F.value, error: hd(Y) }));
      }
    ), () => G.abort();
  }, [ce, n, a, N, f]), x.useEffect(() => {
    if (!ce || p !== "invocations") return;
    const G = new AbortController();
    y((F) => ({ loading: !0, value: F.value }));
    const Y = E.cursors[E.pageIndex];
    return O_(n, a, f, Y, G.signal).then(
      (F) => y({ loading: !1, value: F }),
      (F) => {
        G.signal.aborted || y((te) => ({ loading: !1, value: te.value, error: hd(F) }));
      }
    ), () => G.abort();
  }, [ce, n, a, D, E, f, p]), x.useEffect(() => {
    if (!ce || p !== "ledger") return;
    const G = new AbortController();
    w((F) => ({ loading: !0, value: F.value }));
    const Y = O.cursors[O.pageIndex];
    return A_(n, a, f, Y, G.signal).then(
      (F) => w({ loading: !1, value: F }),
      (F) => {
        G.signal.aborted || w((te) => ({ loading: !1, value: te.value, error: hd(F) }));
      }
    ), () => G.abort();
  }, [ce, n, a, B, O, f, p]), !ce)
    return /* @__PURE__ */ b.jsx("main", { className: "pu-page", children: /* @__PURE__ */ b.jsx(Fu, { kind: "denied", message: o.text("permissionDenied") }) });
  function fe(G) {
    const Y = Xy(G);
    s(G), d(Y), R(zu()), L(zu()), K(void 0), le(void 0), C({ loading: !0 }), y({ loading: p === "invocations" }), w({ loading: p === "ledger" });
  }
  function de() {
    p === "invocations" ? V((G) => G + 1) : X((G) => G + 1);
  }
  return /* @__PURE__ */ b.jsxs("main", { className: "pu-page", children: [
    /* @__PURE__ */ b.jsxs("header", { className: "pu-page-header", children: [
      /* @__PURE__ */ b.jsxs("div", { children: [
        /* @__PURE__ */ b.jsx("p", { className: "pu-eyebrow", children: o.text("moduleEyebrow") }),
        /* @__PURE__ */ b.jsx("h1", { children: o.text(a === "own" ? "ownTitle" : "tenantTitle") }),
        /* @__PURE__ */ b.jsx("p", { className: "pu-page-description", children: o.text(a === "own" ? "ownDescription" : "tenantDescription") })
      ] }),
      /* @__PURE__ */ b.jsxs("label", { className: "pu-range-control", children: [
        /* @__PURE__ */ b.jsx("span", { children: o.text("rangeLabel") }),
        /* @__PURE__ */ b.jsx(
          Oa,
          {
            value: r,
            onChange: (G) => fe(Number(G.target.value)),
            options: [
              { value: 7, label: o.text("range7") },
              { value: 30, label: o.text("range30") },
              { value: 90, label: o.text("range90") }
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ b.jsxs("section", { className: "pu-authority", "aria-label": o.text("authorityTitle"), children: [
      /* @__PURE__ */ b.jsx(w_, { "aria-hidden": "true", size: 18 }),
      /* @__PURE__ */ b.jsxs("div", { children: [
        /* @__PURE__ */ b.jsx("h2", { children: o.text("authorityTitle") }),
        /* @__PURE__ */ b.jsx("p", { children: o.text(a === "own" ? "ownAuthority" : "tenantAuthority") })
      ] }),
      /* @__PURE__ */ b.jsxs("span", { className: "pu-authority-range", children: [
        o.dateTime(f.fromMs),
        " – ",
        o.dateTime(f.toMs)
      ] })
    ] }),
    /* @__PURE__ */ b.jsx(c2, { state: v, scope: a, t: o, onRetry: () => j((G) => G + 1) }),
    /* @__PURE__ */ b.jsxs("section", { className: "pu-workspace", children: [
      /* @__PURE__ */ b.jsxs("div", { className: "pu-workspace-toolbar", children: [
        /* @__PURE__ */ b.jsxs("div", { className: "pu-segment", role: "tablist", "aria-label": o.text("authorityTitle"), children: [
          /* @__PURE__ */ b.jsx(st, { variant: "ghost", role: "tab", "aria-selected": p === "invocations", onClick: () => m("invocations"), children: o.text("invocationsTab") }),
          /* @__PURE__ */ b.jsx(st, { variant: "ghost", role: "tab", "aria-selected": p === "ledger", onClick: () => m("ledger"), children: o.text("ledgerTab") })
        ] }),
        /* @__PURE__ */ b.jsxs("span", { className: "pu-source-note", children: [
          /* @__PURE__ */ b.jsx(x_, { "aria-hidden": "true", size: 14 }),
          o.text("authorityTitle")
        ] })
      ] }),
      p === "invocations" ? /* @__PURE__ */ b.jsx(
        s2,
        {
          state: h,
          navigation: E,
          setNavigation: R,
          scope: a,
          t: o,
          onSelect: K,
          onRetry: de
        }
      ) : /* @__PURE__ */ b.jsx(
        f2,
        {
          state: _,
          navigation: O,
          setNavigation: L,
          t: o,
          onSelect: le,
          onRetry: de
        }
      )
    ] }),
    /* @__PURE__ */ b.jsx(d2, { value: Z, onOpenChange: (G) => {
      G || K(void 0);
    }, t: o, scope: a }),
    /* @__PURE__ */ b.jsx(g2, { value: ae, onOpenChange: (G) => {
      G || le(void 0);
    }, t: o })
  ] });
}
function c2({ state: n, scope: a, t: o, onRetry: r }) {
  if (!n.value && n.loading)
    return /* @__PURE__ */ b.jsx("section", { className: "pu-summary", "aria-busy": "true", "aria-label": o.text("loading"), children: Array.from({ length: a === "tenant" ? 5 : 4 }, (p, m) => /* @__PURE__ */ b.jsxs("div", { className: "pu-summary-item", children: [
      /* @__PURE__ */ b.jsx("span", { className: "pu-skeleton pu-skeleton-label" }),
      /* @__PURE__ */ b.jsx("span", { className: "pu-skeleton pu-skeleton-value" })
    ] }, m)) });
  if (!n.value && n.error)
    return /* @__PURE__ */ b.jsx(Fu, { kind: "error", message: Xu(o, n.error), action: o.text("retry"), onAction: r });
  if (!n.value) return null;
  const s = n.value, f = s.usage.inputTokens + s.usage.outputTokens + s.usage.cacheReadTokens + s.usage.cacheWriteTokens, d = [
    { label: o.text("remainingCredits"), value: o.number(s.balance.remainingCreditUnits), note: o.text("accountCount", { count: o.number(s.balance.accountCount) }) },
    { label: o.text("consumedCredits"), value: o.number(s.balance.consumedCreditUnits) },
    { label: o.text("invocationCount"), value: o.number(s.usage.invocationCount) },
    { label: o.text("totalTokens"), value: o.number(f) },
    ...a === "tenant" ? [{ label: o.text("providerCostMicros"), value: o.number(s.usage.providerCostMicros ?? 0) }] : []
  ];
  return /* @__PURE__ */ b.jsxs("section", { className: "pu-summary", "aria-busy": n.loading, children: [
    d.map((p) => /* @__PURE__ */ b.jsxs("div", { className: "pu-summary-item", children: [
      /* @__PURE__ */ b.jsx("span", { children: p.label }),
      /* @__PURE__ */ b.jsx("strong", { children: p.value }),
      p.note ? /* @__PURE__ */ b.jsx("small", { children: p.note }) : null
    ] }, p.label)),
    n.error ? /* @__PURE__ */ b.jsxs("div", { className: "pu-summary-warning", role: "status", children: [
      Xu(o, n.error),
      " ",
      /* @__PURE__ */ b.jsx(st, { variant: "ghost", onClick: r, children: o.text("retry") })
    ] }) : null
  ] });
}
function s2({ state: n, navigation: a, setNavigation: o, scope: r, t: s, onSelect: f, onRetry: d }) {
  var h;
  const [p, m] = x.useState({ protocol: !1, route: !1 }), v = x.useMemo(() => [
    { id: "time", header: s.text("time"), cell: ({ row: y }) => /* @__PURE__ */ b.jsx("time", { dateTime: new Date(y.original.occurredAtMs).toISOString(), children: s.dateTime(y.original.occurredAtMs) }) },
    { id: "outcome", header: s.text("outcome"), cell: ({ row: y }) => /* @__PURE__ */ b.jsx(Yu, { tone: m2(y.original.outcome), children: y.original.outcome }) },
    { id: "model", header: s.text("model"), cell: ({ row: y }) => /* @__PURE__ */ b.jsxs("span", { className: "pu-primary-cell", children: [
      /* @__PURE__ */ b.jsx("strong", { children: y.original.providerModel }),
      /* @__PURE__ */ b.jsx("small", { children: y.original.provider })
    ] }) },
    ...r === "tenant" ? [{ id: "user", header: s.text("user"), cell: ({ row: y }) => /* @__PURE__ */ b.jsx("code", { children: y.original.userId }) }] : [],
    { id: "route", header: s.text("route"), cell: ({ row: y }) => /* @__PURE__ */ b.jsx("code", { children: y.original.routeKey }) },
    { id: "protocol", header: s.text("protocol"), cell: ({ row: y }) => y.original.protocol },
    { id: "tokens", header: s.text("tokens"), cell: ({ row: y }) => s.number(p2(y.original)) },
    { id: "trust", header: s.text("trust"), cell: ({ row: y }) => /* @__PURE__ */ b.jsx(Yu, { tone: y.original.usageTrusted ? "success" : "warning", children: s.text(y.original.usageTrusted ? "trusted" : "untrusted") }) },
    { id: "charge", header: s.text("charge"), cell: ({ row: y }) => s.number(y.original.chargedCreditUnits) },
    { id: "details", header: "", enableHiding: !1, cell: ({ row: y }) => /* @__PURE__ */ b.jsx(c0, { "aria-hidden": "true", size: 17 }) }
  ], [r, s]), C = Fd({ data: ((h = n.value) == null ? void 0 : h.items) ?? [], columns: v, getCoreRowModel: Yd(), state: { columnVisibility: p }, onColumnVisibilityChange: m });
  return /* @__PURE__ */ b.jsx(
    px,
    {
      table: C,
      state: n,
      navigation: a,
      setNavigation: o,
      emptyMessage: s.text("emptyInvocations"),
      t: s,
      onRetry: d,
      rowLabel: (y) => s.text("openDetails", { id: y.invocationId }),
      onSelect: f
    }
  );
}
function f2({ state: n, navigation: a, setNavigation: o, t: r, onSelect: s, onRetry: f }) {
  var C;
  const [d, p] = x.useState({ account: !1, reference: !1 }), m = x.useMemo(() => [
    { id: "time", header: r.text("time"), cell: ({ row: h }) => /* @__PURE__ */ b.jsx("time", { dateTime: new Date(h.original.createdAtMs).toISOString(), children: r.dateTime(h.original.createdAtMs) }) },
    { id: "type", header: r.text("type"), cell: ({ row: h }) => /* @__PURE__ */ b.jsx(Yu, { tone: "neutral", children: h.original.entryType }) },
    { id: "reference", header: r.text("referenceId"), cell: ({ row: h }) => /* @__PURE__ */ b.jsx("code", { children: h.original.referenceId }) },
    { id: "account", header: r.text("accountId"), cell: ({ row: h }) => /* @__PURE__ */ b.jsx("code", { children: h.original.accountId }) },
    { id: "delta", header: r.text("delta"), cell: ({ row: h }) => /* @__PURE__ */ b.jsx("span", { className: h.original.creditDeltaUnits < 0 ? "pu-negative" : "pu-positive", children: r.signedNumber(h.original.creditDeltaUnits) }) },
    { id: "balance", header: r.text("balanceAfter"), cell: ({ row: h }) => r.number(h.original.remainingAfterUnits) },
    { id: "details", header: "", enableHiding: !1, cell: () => /* @__PURE__ */ b.jsx(c0, { "aria-hidden": "true", size: 17 }) }
  ], [r]), v = Fd({ data: ((C = n.value) == null ? void 0 : C.items) ?? [], columns: m, getCoreRowModel: Yd(), state: { columnVisibility: d }, onColumnVisibilityChange: p });
  return /* @__PURE__ */ b.jsx(
    px,
    {
      table: v,
      state: n,
      navigation: a,
      setNavigation: o,
      emptyMessage: r.text("emptyLedger"),
      t: r,
      onRetry: f,
      rowLabel: (h) => r.text("openDetails", { id: h.entryId }),
      onSelect: s
    }
  );
}
function px({ table: n, state: a, navigation: o, setNavigation: r, emptyMessage: s, t: f, onRetry: d, rowLabel: p, onSelect: m }) {
  const v = a.value;
  function C() {
    v != null && v.nextCursor && r((y) => {
      const _ = y.pageIndex + 1, w = y.cursors.slice(0, _);
      return w[_] = v.nextCursor, { pageIndex: _, cursors: w };
    });
  }
  function h() {
    r((y) => ({ ...y, pageIndex: Math.max(0, y.pageIndex - 1) }));
  }
  return /* @__PURE__ */ b.jsxs(b.Fragment, { children: [
    /* @__PURE__ */ b.jsxs("div", { className: "pu-table-actions", children: [
      /* @__PURE__ */ b.jsx("span", { children: f.text("pageNumber", { page: o.pageIndex + 1 }) }),
      /* @__PURE__ */ b.jsx("div", { className: "pu-columns", children: /* @__PURE__ */ b.jsxs(WT, { children: [
        /* @__PURE__ */ b.jsx(e2, { asChild: !0, children: /* @__PURE__ */ b.jsxs(st, { type: "button", className: "pu-columns-trigger", children: [
          /* @__PURE__ */ b.jsx(S_, { "aria-hidden": "true", size: 15 }),
          f.text("columns")
        ] }) }),
        /* @__PURE__ */ b.jsx(t2, { className: "pu-columns-menu", align: "end", children: n.getAllLeafColumns().filter((y) => y.getCanHide()).map((y) => /* @__PURE__ */ b.jsxs("label", { children: [
          /* @__PURE__ */ b.jsx(
            JT,
            {
              checked: y.getIsVisible(),
              onCheckedChange: (_) => y.toggleVisibility(!!_)
            }
          ),
          /* @__PURE__ */ b.jsx("span", { children: String(y.columnDef.header) })
        ] }, y.id)) })
      ] }) })
    ] }),
    /* @__PURE__ */ b.jsxs("div", { className: "pu-table-boundary", "aria-busy": a.loading, children: [
      /* @__PURE__ */ b.jsxs("table", { className: "pu-table", children: [
        /* @__PURE__ */ b.jsx("thead", { children: n.getHeaderGroups().map((y) => /* @__PURE__ */ b.jsx("tr", { children: y.headers.map((_) => /* @__PURE__ */ b.jsx("th", { children: _.isPlaceholder ? null : Bu(_.column.columnDef.header, _.getContext()) }, _.id)) }, y.id)) }),
        /* @__PURE__ */ b.jsxs("tbody", { children: [
          a.loading && !v ? Array.from({ length: 6 }, (y, _) => /* @__PURE__ */ b.jsx("tr", { "aria-hidden": "true", children: n.getVisibleLeafColumns().map((w) => /* @__PURE__ */ b.jsx("td", { children: /* @__PURE__ */ b.jsx("span", { className: "pu-skeleton pu-skeleton-row" }) }, w.id)) }, _)) : null,
          !a.loading && a.error && !v ? /* @__PURE__ */ b.jsx("tr", { children: /* @__PURE__ */ b.jsx("td", { colSpan: n.getVisibleLeafColumns().length, children: /* @__PURE__ */ b.jsx(Fu, { kind: "error", message: Xu(f, a.error), action: f.text("retry"), onAction: d }) }) }) : null,
          !a.loading && !a.error && (v == null ? void 0 : v.items.length) === 0 ? /* @__PURE__ */ b.jsx("tr", { children: /* @__PURE__ */ b.jsx("td", { colSpan: n.getVisibleLeafColumns().length, children: /* @__PURE__ */ b.jsx(Fu, { kind: "empty", message: s }) }) }) : null,
          n.getRowModel().rows.map((y) => /* @__PURE__ */ b.jsx(
            "tr",
            {
              tabIndex: 0,
              "aria-label": p(y.original),
              onClick: () => m(y.original),
              onKeyDown: (_) => {
                (_.key === "Enter" || _.key === " ") && (_.preventDefault(), m(y.original));
              },
              children: y.getVisibleCells().map((_) => /* @__PURE__ */ b.jsx("td", { children: Bu(_.column.columnDef.cell, _.getContext()) }, _.id))
            },
            y.id
          ))
        ] })
      ] }),
      a.loading && v ? /* @__PURE__ */ b.jsx("div", { className: "pu-table-loading", role: "status", children: f.text("loading") }) : null
    ] }),
    a.error && v ? /* @__PURE__ */ b.jsxs("div", { className: "pu-inline-error", role: "status", children: [
      Xu(f, a.error),
      " ",
      /* @__PURE__ */ b.jsx(st, { variant: "ghost", onClick: d, children: f.text("retry") })
    ] }) : null,
    /* @__PURE__ */ b.jsxs("div", { className: "pu-pagination", children: [
      /* @__PURE__ */ b.jsx("span", { children: f.text("pageNumber", { page: o.pageIndex + 1 }) }),
      /* @__PURE__ */ b.jsxs("div", { children: [
        /* @__PURE__ */ b.jsx(st, { onClick: h, disabled: o.pageIndex === 0 || a.loading, children: f.text("previous") }),
        /* @__PURE__ */ b.jsx(st, { onClick: C, disabled: !(v != null && v.nextCursor) || a.loading, children: f.text("next") })
      ] })
    ] })
  ] });
}
function d2({ value: n, onOpenChange: a, t: o, scope: r }) {
  return /* @__PURE__ */ b.jsx(uc, { open: !!n, onOpenChange: a, children: n ? /* @__PURE__ */ b.jsx(dx, { title: o.text("invocationDetails"), description: o.text("invocationDetailsDescription"), closeLabel: o.text("close"), children: /* @__PURE__ */ b.jsx(mx, { values: [
    [o.text("invocationId"), n.invocationId],
    [o.text("requestId"), n.requestId],
    ...r === "tenant" ? [[o.text("userId"), n.userId ?? ""]] : [],
    [o.text("route"), n.routeKey],
    [o.text("provider"), n.provider],
    [o.text("providerModel"), n.providerModel],
    [o.text("protocol"), n.protocol],
    [o.text("outcome"), n.outcome],
    [o.text("reachedProvider"), o.text(n.reachedProvider ? "yes" : "no")],
    [o.text("usageSource"), n.usageSource],
    [o.text("usageTrusted"), o.text(n.usageTrusted ? "trusted" : "untrusted")],
    [o.text("inputTokens"), o.number(n.tokens.input)],
    [o.text("outputTokens"), o.number(n.tokens.output)],
    [o.text("cacheReadTokens"), o.number(n.tokens.cacheRead)],
    [o.text("cacheWriteTokens"), o.number(n.tokens.cacheWrite)],
    [o.text("chargedCredits"), o.number(n.chargedCreditUnits)],
    ...r === "tenant" ? [[o.text("providerCostMicros"), o.number(n.providerCostMicros ?? 0)]] : [],
    [o.text("occurredAt"), o.dateTime(n.occurredAtMs)],
    [o.text("recordedAt"), o.dateTime(n.recordedAtMs)]
  ] }) }) : null });
}
function g2({ value: n, onOpenChange: a, t: o }) {
  return /* @__PURE__ */ b.jsx(uc, { open: !!n, onOpenChange: a, children: n ? /* @__PURE__ */ b.jsx(dx, { title: o.text("ledgerDetails"), description: o.text("ledgerDetailsDescription"), closeLabel: o.text("close"), children: /* @__PURE__ */ b.jsx(mx, { values: [
    [o.text("entryId"), n.entryId],
    [o.text("accountId"), n.accountId],
    [o.text("referenceId"), n.referenceId],
    [o.text("entryType"), n.entryType],
    [o.text("creditDelta"), o.signedNumber(n.creditDeltaUnits)],
    [o.text("consumedAfter"), o.number(n.consumedAfterUnits)],
    [o.text("remainingAfter"), o.number(n.remainingAfterUnits)],
    [o.text("createdAt"), o.dateTime(n.createdAtMs)]
  ] }) }) : null });
}
function mx({ values: n }) {
  return /* @__PURE__ */ b.jsx("dl", { className: "pu-detail-list", children: n.map(([a, o]) => /* @__PURE__ */ b.jsxs("div", { children: [
    /* @__PURE__ */ b.jsx("dt", { children: a }),
    /* @__PURE__ */ b.jsx("dd", { children: o })
  ] }, a)) });
}
function Fu({ kind: n, message: a, action: o, onAction: r }) {
  return /* @__PURE__ */ b.jsxs("div", { className: `pu-state pu-state--${n}`, role: n === "error" || n === "denied" ? "alert" : "status", children: [
    /* @__PURE__ */ b.jsx("p", { children: a }),
    o && r ? /* @__PURE__ */ b.jsx(st, { onClick: r, children: o }) : null
  ] });
}
function Xy(n) {
  const a = Date.now();
  return { fromMs: a - n * 24 * 60 * 60 * 1e3, toMs: a };
}
function p2(n) {
  return n.tokens.input + n.tokens.output + n.tokens.cacheRead + n.tokens.cacheWrite;
}
function m2(n) {
  const a = n.toLowerCase();
  return a.includes("success") || a.includes("complete") ? "success" : a.includes("fail") || a.includes("error") || a.includes("reject") ? "danger" : a.includes("cancel") || a.includes("limit") ? "warning" : "neutral";
}
function hd(n) {
  return n instanceof Vt ? n : new Vt(0, "request_failed");
}
function Xu(n, a) {
  return a.status === 401 || a.status === 403 || a.code === "permission_denied" || a.code === "auth.permission_denied" || a.code === "auth.password_change_required" ? n.text("permissionDenied") : a.status === 400 || a.code === "invalid_query" || a.code === "invalid_request" ? n.text("invalidQuery") : a.code === "invalid_response" || a.code === "response_too_large" ? n.text("invalidResponse") : a.status === 0 || a.status >= 500 || a.code === "identity_unavailable" || a.code === "unavailable" ? n.text("unavailable") : n.text("requestFailed");
}
const ky = /^[A-Za-z0-9][A-Za-z0-9_.:/-]{0,255}$/;
function h2({ host: n }) {
  const a = x.useMemo(() => gx(n.locale), [n.locale]), [o, r] = x.useState({ loading: !0, items: [] }), [s, f] = x.useState(0), [d, p] = x.useState(0), [m, v] = x.useState([void 0]), [C, h] = x.useState(""), [y, _] = x.useState("all"), [w, E] = x.useState("all"), [R, O] = x.useState(!1), [L, N] = x.useState(), [j, D] = x.useState(), [V, B] = x.useState(""), X = x.useRef(null), Z = x.useRef(null), K = x.useRef(null), ae = n.hasCapability(Cd.policyManage), le = n.hasCapability(Cd.creditAdjust);
  x.useEffect(() => {
    if (!ae) return;
    const Y = new AbortController();
    return r((F) => ({ ...F, loading: !0, error: void 0 })), D_(n, m[d], Y.signal).then(
      (F) => r({ loading: !1, items: F.items, nextCursor: F.nextCursor }),
      (F) => {
        Y.signal.aborted || r((te) => ({ ...te, loading: !1, error: Ag(F) }));
      }
    ), () => Y.abort();
  }, [s, ae, n, m, d]);
  const ce = x.useMemo(() => {
    const Y = C.trim().toLowerCase();
    return o.items.filter(
      (F) => {
        var te;
        return (y === "all" || F.status === y) && (w === "all" || F.scopeType === w) && (Y === "" || F.policyId.toLowerCase().includes(Y) || ((te = F.subjectId) == null ? void 0 : te.toLowerCase().includes(Y)));
      }
    );
  }, [w, C, o.items, y]), fe = x.useMemo(() => [
    { accessorKey: "policyId", header: a.text("policyId"), cell: ({ row: Y }) => /* @__PURE__ */ b.jsx("code", { children: Y.original.policyId }) },
    { id: "scope", header: a.text("scope"), cell: ({ row: Y }) => /* @__PURE__ */ b.jsxs("span", { className: "pu-primary-cell", children: [
      /* @__PURE__ */ b.jsx("strong", { children: a.text(Y.original.scopeType === "tenant" ? "scopeTenant" : "scopeUser") }),
      Y.original.subjectId ? /* @__PURE__ */ b.jsx("small", { children: Y.original.subjectId }) : null
    ] }) },
    { id: "period", header: a.text("period"), cell: ({ row: Y }) => a.text(Y.original.period === "daily" ? "periodDaily" : "periodMonthly") },
    { accessorKey: "baseCreditUnits", header: a.text("baseCredits"), cell: ({ row: Y }) => a.number(Y.original.baseCreditUnits) },
    { id: "status", header: a.text("status"), cell: ({ row: Y }) => /* @__PURE__ */ b.jsx(Yu, { tone: Y.original.status === "active" ? "success" : "neutral", children: a.text(Y.original.status === "active" ? "statusActive" : "statusDisabled") }) },
    { accessorKey: "revision", header: a.text("revision") },
    { id: "actions", header: a.text("actions"), cell: ({ row: Y }) => /* @__PURE__ */ b.jsxs("div", { className: "pu-row-actions", children: [
      /* @__PURE__ */ b.jsxs(st, { variant: "ghost", onClick: (F) => {
        Z.current = F.currentTarget, N(Y.original);
      }, children: [
        /* @__PURE__ */ b.jsx(b_, { "aria-hidden": "true", size: 14 }),
        a.text("editPolicy")
      ] }),
      le && Y.original.status === "active" ? /* @__PURE__ */ b.jsxs(st, { variant: "ghost", onClick: (F) => {
        K.current = F.currentTarget, D(Y.original);
      }, children: [
        /* @__PURE__ */ b.jsx(E_, { "aria-hidden": "true", size: 14 }),
        a.text("adjustCredits")
      ] }) : null
    ] }) }
  ], [le, a]), de = Fd({ data: ce, columns: fe, getCoreRowModel: Yd() });
  if (!ae) return /* @__PURE__ */ b.jsx("main", { className: "pu-page", children: /* @__PURE__ */ b.jsx("div", { className: "pu-state pu-state--denied", role: "alert", children: /* @__PURE__ */ b.jsx("p", { children: a.text("permissionDenied") }) }) });
  function G(Y) {
    B(Y), p(0), v([void 0]), f((F) => F + 1);
  }
  return /* @__PURE__ */ b.jsxs("main", { className: "pu-page", children: [
    /* @__PURE__ */ b.jsxs("header", { className: "pu-page-header", children: [
      /* @__PURE__ */ b.jsxs("div", { children: [
        /* @__PURE__ */ b.jsx("p", { className: "pu-eyebrow", children: a.text("moduleEyebrow") }),
        /* @__PURE__ */ b.jsx("h1", { children: a.text("policyTitle") }),
        /* @__PURE__ */ b.jsx("p", { className: "pu-page-description", children: a.text("policyDescription") })
      ] }),
      /* @__PURE__ */ b.jsxs(st, { ref: X, variant: "primary", onClick: () => O(!0), children: [
        /* @__PURE__ */ b.jsx(C_, { "aria-hidden": "true", size: 16 }),
        a.text("createPolicy")
      ] })
    ] }),
    /* @__PURE__ */ b.jsx("div", { className: "pu-authority", children: /* @__PURE__ */ b.jsx("span", { children: a.text("policyBoundary") }) }),
    V ? /* @__PURE__ */ b.jsx("div", { className: "pu-notice", role: "status", children: V }) : null,
    /* @__PURE__ */ b.jsxs("section", { className: "pu-workspace", "aria-label": a.text("policyTitle"), children: [
      /* @__PURE__ */ b.jsxs("div", { className: "pu-policy-toolbar", children: [
        /* @__PURE__ */ b.jsxs("label", { children: [
          /* @__PURE__ */ b.jsx("span", { className: "pu-sr-only", children: a.text("searchPolicies") }),
          /* @__PURE__ */ b.jsx(Lo, { value: C, onChange: (Y) => h(Y.target.value), placeholder: a.text("searchPolicies") })
        ] }),
        /* @__PURE__ */ b.jsx(
          Oa,
          {
            "aria-label": a.text("status"),
            value: y,
            onChange: (Y) => _(Y.target.value),
            options: [
              { value: "all", label: a.text("allStatuses") },
              { value: "active", label: a.text("statusActive") },
              { value: "disabled", label: a.text("statusDisabled") }
            ]
          }
        ),
        /* @__PURE__ */ b.jsx(
          Oa,
          {
            "aria-label": a.text("scope"),
            value: w,
            onChange: (Y) => E(Y.target.value),
            options: [
              { value: "all", label: a.text("allScopes") },
              { value: "tenant", label: a.text("scopeTenant") },
              { value: "user", label: a.text("scopeUser") }
            ]
          }
        ),
        /* @__PURE__ */ b.jsxs(st, { onClick: () => f((Y) => Y + 1), disabled: o.loading, children: [
          /* @__PURE__ */ b.jsx(__, { "aria-hidden": "true", size: 15 }),
          a.text("refresh")
        ] })
      ] }),
      /* @__PURE__ */ b.jsxs("div", { className: "pu-table-boundary", "aria-busy": o.loading, children: [
        /* @__PURE__ */ b.jsxs("table", { className: "pu-table", children: [
          /* @__PURE__ */ b.jsx("thead", { children: de.getHeaderGroups().map((Y) => /* @__PURE__ */ b.jsx("tr", { children: Y.headers.map((F) => /* @__PURE__ */ b.jsx("th", { children: Bu(F.column.columnDef.header, F.getContext()) }, F.id)) }, Y.id)) }),
          /* @__PURE__ */ b.jsxs("tbody", { children: [
            o.error && o.items.length === 0 ? /* @__PURE__ */ b.jsx("tr", { children: /* @__PURE__ */ b.jsx("td", { colSpan: fe.length, children: /* @__PURE__ */ b.jsxs("div", { className: "pu-state pu-state--error", role: "alert", children: [
              /* @__PURE__ */ b.jsx("p", { children: a.text("policyLoadFailed") }),
              /* @__PURE__ */ b.jsx(st, { onClick: () => f((Y) => Y + 1), children: a.text("retry") })
            ] }) }) }) : null,
            !o.loading && !o.error && ce.length === 0 ? /* @__PURE__ */ b.jsx("tr", { children: /* @__PURE__ */ b.jsx("td", { colSpan: fe.length, children: /* @__PURE__ */ b.jsx("div", { className: "pu-state pu-state--empty", children: /* @__PURE__ */ b.jsx("p", { children: a.text("emptyPolicies") }) }) }) }) : null,
            de.getRowModel().rows.map((Y) => /* @__PURE__ */ b.jsx("tr", { children: Y.getVisibleCells().map((F) => /* @__PURE__ */ b.jsx("td", { children: Bu(F.column.columnDef.cell, F.getContext()) }, F.id)) }, Y.id))
          ] })
        ] }),
        o.loading ? /* @__PURE__ */ b.jsx("div", { className: "pu-table-loading", role: "status", children: a.text("loading") }) : null
      ] }),
      /* @__PURE__ */ b.jsxs("div", { className: "pu-pagination", children: [
        /* @__PURE__ */ b.jsx("span", { children: a.text("pageNumber", { page: d + 1 }) }),
        /* @__PURE__ */ b.jsxs("div", { children: [
          /* @__PURE__ */ b.jsx(st, { disabled: d === 0 || o.loading, onClick: () => p((Y) => Math.max(0, Y - 1)), children: a.text("previous") }),
          /* @__PURE__ */ b.jsx(st, { disabled: !o.nextCursor || o.loading, onClick: () => {
            if (!o.nextCursor) return;
            const Y = d + 1;
            v((F) => {
              const te = F.slice(0, Y);
              return te[Y] = o.nextCursor, te;
            }), p(Y);
          }, children: a.text("next") })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ b.jsx($y, { open: R, onOpenChange: O, host: n, t: a, restoreFocusRef: X, onComplete: () => G(a.text("policySaved")) }),
    /* @__PURE__ */ b.jsx($y, { open: !!L, onOpenChange: (Y) => {
      Y || N(void 0);
    }, host: n, t: a, policy: L, restoreFocusRef: Z, onComplete: () => G(a.text("policySaved")) }),
    /* @__PURE__ */ b.jsx(v2, { open: !!j, onOpenChange: (Y) => {
      Y || D(void 0);
    }, host: n, t: a, policy: j, restoreFocusRef: K, onComplete: () => G(a.text("adjustmentSaved")) })
  ] });
}
function $y({ open: n, onOpenChange: a, host: o, t: r, policy: s, restoreFocusRef: f, onComplete: d }) {
  const [p, m] = x.useState({ policyId: "", scopeType: "tenant", subjectId: "", period: "monthly", baseCreditUnits: 0 }), [v, C] = x.useState("active"), [h, y] = x.useState({}), [_, w] = x.useState(), [E, R] = x.useState(!1), O = x.useRef(null);
  x.useEffect(() => {
    n && (m(s ? { policyId: s.policyId, scopeType: s.scopeType, subjectId: s.subjectId ?? "", period: s.period, baseCreditUnits: s.baseCreditUnits } : { policyId: "", scopeType: "tenant", subjectId: "", period: "monthly", baseCreditUnits: 0 }), C((s == null ? void 0 : s.status) ?? "active"), y({}), w(void 0), R(!1));
  }, [n, s]);
  async function L(N) {
    N.preventDefault();
    const j = y2(p, r);
    if (y(j), Object.keys(j).length > 0) {
      queueMicrotask(() => {
        var D;
        return (D = O.current) == null ? void 0 : D.focus();
      });
      return;
    }
    R(!0), w(void 0);
    try {
      s ? await N_(o, { policyId: s.policyId, expectedRevision: s.revision, baseCreditUnits: p.baseCreditUnits, status: v }) : await M_(o, p), a(!1), d();
    } catch (D) {
      w(Ag(D));
    } finally {
      R(!1);
    }
  }
  return /* @__PURE__ */ b.jsx(uc, { open: n, onOpenChange: (N) => {
    E || a(N);
  }, children: /* @__PURE__ */ b.jsx(fx, { title: r.text(s ? "editPolicy" : "createPolicy"), description: r.text(s ? "policyEditDescription" : "policyCreateDescription"), closeLabel: r.text("close"), restoreFocusRef: f, children: /* @__PURE__ */ b.jsxs("form", { className: "pu-form", noValidate: !0, onSubmit: L, children: [
    /* @__PURE__ */ b.jsx(hx, { ref: O, errors: h, failure: _, t: r }),
    /* @__PURE__ */ b.jsxs("label", { children: [
      r.text("policyId"),
      /* @__PURE__ */ b.jsx(Lo, { name: "policyId", disabled: !!s, autoFocus: !s, value: p.policyId, onChange: (N) => m({ ...p, policyId: N.target.value }) }),
      h.policyId ? /* @__PURE__ */ b.jsx("small", { className: "pu-field-error", children: h.policyId }) : null
    ] }),
    /* @__PURE__ */ b.jsxs("div", { className: "pu-form-grid", children: [
      /* @__PURE__ */ b.jsxs("label", { children: [
        r.text("scope"),
        /* @__PURE__ */ b.jsx(Oa, { disabled: !!s, value: p.scopeType, onChange: (N) => m({ ...p, scopeType: N.target.value, subjectId: "" }), options: [{ value: "tenant", label: r.text("scopeTenant") }, { value: "user", label: r.text("scopeUser") }] })
      ] }),
      /* @__PURE__ */ b.jsxs("label", { children: [
        r.text("period"),
        /* @__PURE__ */ b.jsx(Oa, { disabled: !!s, value: p.period, onChange: (N) => m({ ...p, period: N.target.value }), options: [{ value: "daily", label: r.text("periodDaily") }, { value: "monthly", label: r.text("periodMonthly") }] })
      ] })
    ] }),
    p.scopeType === "user" ? /* @__PURE__ */ b.jsxs("label", { children: [
      r.text("subjectId"),
      /* @__PURE__ */ b.jsx(Lo, { disabled: !!s, value: p.subjectId, onChange: (N) => m({ ...p, subjectId: N.target.value }) }),
      h.subjectId ? /* @__PURE__ */ b.jsx("small", { className: "pu-field-error", children: h.subjectId }) : null
    ] }) : null,
    /* @__PURE__ */ b.jsxs("label", { children: [
      r.text("baseCredits"),
      /* @__PURE__ */ b.jsx(Lo, { inputMode: "numeric", value: p.baseCreditUnits || "", onChange: (N) => m({ ...p, baseCreditUnits: Number(N.target.value) }) }),
      h.baseCreditUnits ? /* @__PURE__ */ b.jsx("small", { className: "pu-field-error", children: h.baseCreditUnits }) : null
    ] }),
    s ? /* @__PURE__ */ b.jsxs("label", { children: [
      r.text("status"),
      /* @__PURE__ */ b.jsx(Oa, { value: v, onChange: (N) => C(N.target.value), options: [{ value: "active", label: r.text("statusActive") }, { value: "disabled", label: r.text("statusDisabled") }] })
    ] }) : null,
    /* @__PURE__ */ b.jsxs("div", { className: "pu-modal-actions", children: [
      /* @__PURE__ */ b.jsx(st, { type: "button", onClick: () => a(!1), disabled: E, children: r.text("cancel") }),
      /* @__PURE__ */ b.jsx(st, { variant: "primary", type: "submit", disabled: E, children: r.text(E ? "submitting" : s ? "save" : "create") })
    ] })
  ] }) }) });
}
function v2({ open: n, onOpenChange: a, host: o, t: r, policy: s, restoreFocusRef: f, onComplete: d }) {
  const [p, m] = x.useState(0), [v, C] = x.useState(""), [h, y] = x.useState(""), [_, w] = x.useState({}), [E, R] = x.useState(), [O, L] = x.useState(!1), N = x.useRef(null);
  x.useEffect(() => {
    n && (m(0), C(""), y(S2()), w({}), R(void 0), L(!1));
  }, [n]);
  async function j(D) {
    D.preventDefault();
    const V = {};
    if ((!Number.isSafeInteger(p) || p === 0) && (V.delta = r.text("nonZeroDelta")), (v.trim() !== v || v.length === 0 || v.length > 256 || /[<>\u0000-\u001f\u007f]/.test(v)) && (V.reason = r.text("plainTextReason")), w(V), Object.keys(V).length > 0) {
      queueMicrotask(() => {
        var B;
        return (B = N.current) == null ? void 0 : B.focus();
      });
      return;
    }
    if (s) {
      L(!0), R(void 0);
      try {
        await z_(o, { adjustmentId: h, policyId: s.policyId, creditDeltaUnits: p, reason: v }), a(!1), d();
      } catch (B) {
        R(Ag(B));
      } finally {
        L(!1);
      }
    }
  }
  return /* @__PURE__ */ b.jsx(uc, { open: n, onOpenChange: (D) => {
    O || a(D);
  }, children: /* @__PURE__ */ b.jsx(fx, { title: r.text("adjustCredits"), description: r.text("adjustDescription"), closeLabel: r.text("close"), restoreFocusRef: f, children: /* @__PURE__ */ b.jsxs("form", { className: "pu-form", noValidate: !0, onSubmit: j, children: [
    /* @__PURE__ */ b.jsxs("div", { className: "pu-context-row", children: [
      /* @__PURE__ */ b.jsx("code", { children: s == null ? void 0 : s.policyId }),
      /* @__PURE__ */ b.jsx("span", { children: r.text("currentPeriodOnly") })
    ] }),
    /* @__PURE__ */ b.jsx(hx, { ref: N, errors: _, failure: E, t: r }),
    /* @__PURE__ */ b.jsxs("label", { children: [
      r.text("creditDelta"),
      /* @__PURE__ */ b.jsx(Lo, { autoFocus: !0, inputMode: "numeric", value: p || "", onChange: (D) => m(Number(D.target.value)) }),
      _.delta ? /* @__PURE__ */ b.jsx("small", { className: "pu-field-error", children: _.delta }) : null
    ] }),
    /* @__PURE__ */ b.jsxs("label", { children: [
      r.text("adjustmentReason"),
      /* @__PURE__ */ b.jsx(n2, { rows: 4, value: v, onChange: (D) => C(D.target.value) }),
      _.reason ? /* @__PURE__ */ b.jsx("small", { className: "pu-field-error", children: _.reason }) : null
    ] }),
    /* @__PURE__ */ b.jsxs("div", { className: "pu-modal-actions", children: [
      /* @__PURE__ */ b.jsx(st, { type: "button", onClick: () => a(!1), disabled: O, children: r.text("cancel") }),
      /* @__PURE__ */ b.jsx(st, { variant: "primary", type: "submit", disabled: O, children: r.text(O ? "submitting" : "applyAdjustment") })
    ] })
  ] }) }) });
}
const hx = Ti.forwardRef(function({ errors: a, failure: o, t: r }, s) {
  const f = Object.values(a);
  return !o && f.length === 0 ? null : /* @__PURE__ */ b.jsxs("div", { className: "pu-form-errors", role: "alert", tabIndex: -1, ref: s, children: [
    /* @__PURE__ */ b.jsx("strong", { children: r.text("formProblem") }),
    /* @__PURE__ */ b.jsxs("ul", { children: [
      o ? /* @__PURE__ */ b.jsx("li", { children: x2(r, o) }) : null,
      f.map((d) => /* @__PURE__ */ b.jsx("li", { children: d }, d))
    ] })
  ] });
});
function y2(n, a) {
  const o = {};
  return ky.test(n.policyId) || (o.policyId = n.policyId ? a.text("identifierInvalid") : a.text("fieldRequired")), n.scopeType === "user" && !ky.test(n.subjectId) && (o.subjectId = n.subjectId ? a.text("identifierInvalid") : a.text("fieldRequired")), (!Number.isSafeInteger(n.baseCreditUnits) || n.baseCreditUnits < 1) && (o.baseCreditUnits = a.text("positiveCredits")), o;
}
function S2() {
  const n = new Uint8Array(16);
  return crypto.getRandomValues(n), `adjustment-${Array.from(n, (a) => a.toString(16).padStart(2, "0")).join("")}`;
}
function Ag(n) {
  return n instanceof Vt ? n : new Vt(0, "request_failed");
}
function x2(n, a) {
  return a.status === 409 ? n.text("conflictMessage") : a.status === 429 ? n.text("rateLimitMessage") : a.status === 401 || a.status === 403 ? n.text("permissionDenied") : a.code === "identity_unavailable" || a.code === "rate_limit_unavailable" ? n.text("identityUnavailable") : n.text("unavailable");
}
const ku = "praxis-llm-usage-module-v0.2.0";
let Aa = 0;
function vx(n, a, o) {
  if (!(n instanceof HTMLElement)) throw new TypeError("Praxis Usage mount container is invalid");
  if (d0(a), !a.hasCapability(f0[o])) throw new TypeError("Praxis Usage capability is missing");
  yx(), Aa += 1;
  const r = Ky.createRoot(n);
  r.render(/* @__PURE__ */ b.jsx(u2, { host: a, scope: o }));
  let s = !0;
  return {
    unmount() {
      var f;
      s && (s = !1, r.unmount(), Aa -= 1, Aa === 0 && ((f = document.querySelector(`style[data-praxis-module="${ku}"]`)) == null || f.remove()));
    }
  };
}
function b2(n, a) {
  return vx(n, a, "own");
}
function C2(n, a) {
  return vx(n, a, "tenant");
}
function _2(n, a) {
  if (!(n instanceof HTMLElement)) throw new TypeError("Praxis Usage mount container is invalid");
  if (d0(a), !a.hasCapability(Cd.policyManage)) throw new TypeError("Praxis Usage policy capability is missing");
  yx(), Aa += 1;
  const o = Ky.createRoot(n);
  o.render(/* @__PURE__ */ b.jsx(h2, { host: a }));
  let r = !0;
  return {
    unmount() {
      var s;
      r && (r = !1, o.unmount(), Aa -= 1, Aa === 0 && ((s = document.querySelector(`style[data-praxis-module="${ku}"]`)) == null || s.remove()));
    }
  };
}
function yx() {
  if (document.querySelector(`style[data-praxis-module="${ku}"]`)) return;
  const n = document.createElement("style");
  n.dataset.praxisModule = ku, n.textContent = EC, document.head.append(n);
}
var Qy;
(Qy = window.__PRAXIS_CONSOLE_SOURCE_MODULE_REGISTRY_V1__) == null || Qy.register({
  moduleKey: "praxis-llm-usage",
  ownerService: "praxis-llm-usage",
  version: "0.2.0",
  exports: { mountPraxisUsageOwnModule: b2, mountPraxisUsageTenantModule: C2, mountPraxisUsagePolicyModule: _2 }
});
export {
  b2 as mountPraxisUsageOwnModule,
  _2 as mountPraxisUsagePolicyModule,
  C2 as mountPraxisUsageTenantModule
};
