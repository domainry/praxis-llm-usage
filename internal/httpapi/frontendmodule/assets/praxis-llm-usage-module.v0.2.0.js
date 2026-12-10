function x1(l, i) {
  for (var o = 0; o < i.length; o++) {
    const c = i[o];
    if (typeof c != "string" && !Array.isArray(c)) {
      for (const s in c)
        if (s !== "default" && !(s in l)) {
          const d = Object.getOwnPropertyDescriptor(c, s);
          d && Object.defineProperty(l, s, d.get ? d : {
            enumerable: !0,
            get: () => c[s]
          });
        }
    }
  }
  return Object.freeze(Object.defineProperty(l, Symbol.toStringTag, { value: "Module" }));
}
function _1(l) {
  return l && l.__esModule && Object.prototype.hasOwnProperty.call(l, "default") ? l.default : l;
}
var zs = { exports: {} }, Zu = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var dv;
function C1() {
  if (dv) return Zu;
  dv = 1;
  var l = Symbol.for("react.transitional.element"), i = Symbol.for("react.fragment");
  function o(c, s, d) {
    var m = null;
    if (d !== void 0 && (m = "" + d), s.key !== void 0 && (m = "" + s.key), "key" in s) {
      d = {};
      for (var p in s)
        p !== "key" && (d[p] = s[p]);
    } else d = s;
    return s = d.ref, {
      $$typeof: l,
      type: c,
      key: m,
      ref: s !== void 0 ? s : null,
      props: d
    };
  }
  return Zu.Fragment = i, Zu.jsx = o, Zu.jsxs = o, Zu;
}
var gv;
function E1() {
  return gv || (gv = 1, zs.exports = C1()), zs.exports;
}
var h = E1(), Ns = { exports: {} }, Iu = {}, js = { exports: {} }, Us = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var mv;
function T1() {
  return mv || (mv = 1, (function(l) {
    function i(F, I) {
      var B = F.length;
      F.push(I);
      e: for (; 0 < B; ) {
        var J = B - 1 >>> 1, fe = F[J];
        if (0 < s(fe, I))
          F[J] = I, F[B] = fe, B = J;
        else break e;
      }
    }
    function o(F) {
      return F.length === 0 ? null : F[0];
    }
    function c(F) {
      if (F.length === 0) return null;
      var I = F[0], B = F.pop();
      if (B !== I) {
        F[0] = B;
        e: for (var J = 0, fe = F.length, Kt = fe >>> 1; J < Kt; ) {
          var Cn = 2 * (J + 1) - 1, Cl = F[Cn], T = Cn + 1, X = F[T];
          if (0 > s(Cl, B))
            T < fe && 0 > s(X, Cl) ? (F[J] = X, F[T] = B, J = T) : (F[J] = Cl, F[Cn] = B, J = Cn);
          else if (T < fe && 0 > s(X, B))
            F[J] = X, F[T] = B, J = T;
          else break e;
        }
      }
      return I;
    }
    function s(F, I) {
      var B = F.sortIndex - I.sortIndex;
      return B !== 0 ? B : F.id - I.id;
    }
    if (l.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var d = performance;
      l.unstable_now = function() {
        return d.now();
      };
    } else {
      var m = Date, p = m.now();
      l.unstable_now = function() {
        return m.now() - p;
      };
    }
    var y = [], b = [], E = 1, v = null, x = 3, R = !1, j = !1, N = !1, V = !1, q = typeof setTimeout == "function" ? setTimeout : null, K = typeof clearTimeout == "function" ? clearTimeout : null, G = typeof setImmediate < "u" ? setImmediate : null;
    function W(F) {
      for (var I = o(b); I !== null; ) {
        if (I.callback === null) c(b);
        else if (I.startTime <= F)
          c(b), I.sortIndex = I.expirationTime, i(y, I);
        else break;
        I = o(b);
      }
    }
    function U(F) {
      if (N = !1, W(F), !j)
        if (o(y) !== null)
          j = !0, Q || (Q = !0, ce());
        else {
          var I = o(b);
          I !== null && Ne(U, I.startTime - F);
        }
    }
    var Q = !1, Y = -1, $ = 5, se = -1;
    function be() {
      return V ? !0 : !(l.unstable_now() - se < $);
    }
    function Ee() {
      if (V = !1, Q) {
        var F = l.unstable_now();
        se = F;
        var I = !0;
        try {
          e: {
            j = !1, N && (N = !1, K(Y), Y = -1), R = !0;
            var B = x;
            try {
              t: {
                for (W(F), v = o(y); v !== null && !(v.expirationTime > F && be()); ) {
                  var J = v.callback;
                  if (typeof J == "function") {
                    v.callback = null, x = v.priorityLevel;
                    var fe = J(
                      v.expirationTime <= F
                    );
                    if (F = l.unstable_now(), typeof fe == "function") {
                      v.callback = fe, W(F), I = !0;
                      break t;
                    }
                    v === o(y) && c(y), W(F);
                  } else c(y);
                  v = o(y);
                }
                if (v !== null) I = !0;
                else {
                  var Kt = o(b);
                  Kt !== null && Ne(
                    U,
                    Kt.startTime - F
                  ), I = !1;
                }
              }
              break e;
            } finally {
              v = null, x = B, R = !1;
            }
            I = void 0;
          }
        } finally {
          I ? ce() : Q = !1;
        }
      }
    }
    var ce;
    if (typeof G == "function")
      ce = function() {
        G(Ee);
      };
    else if (typeof MessageChannel < "u") {
      var Ke = new MessageChannel(), Ge = Ke.port2;
      Ke.port1.onmessage = Ee, ce = function() {
        Ge.postMessage(null);
      };
    } else
      ce = function() {
        q(Ee, 0);
      };
    function Ne(F, I) {
      Y = q(function() {
        F(l.unstable_now());
      }, I);
    }
    l.unstable_IdlePriority = 5, l.unstable_ImmediatePriority = 1, l.unstable_LowPriority = 4, l.unstable_NormalPriority = 3, l.unstable_Profiling = null, l.unstable_UserBlockingPriority = 2, l.unstable_cancelCallback = function(F) {
      F.callback = null;
    }, l.unstable_forceFrameRate = function(F) {
      0 > F || 125 < F ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : $ = 0 < F ? Math.floor(1e3 / F) : 5;
    }, l.unstable_getCurrentPriorityLevel = function() {
      return x;
    }, l.unstable_next = function(F) {
      switch (x) {
        case 1:
        case 2:
        case 3:
          var I = 3;
          break;
        default:
          I = x;
      }
      var B = x;
      x = I;
      try {
        return F();
      } finally {
        x = B;
      }
    }, l.unstable_requestPaint = function() {
      V = !0;
    }, l.unstable_runWithPriority = function(F, I) {
      switch (F) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          F = 3;
      }
      var B = x;
      x = F;
      try {
        return I();
      } finally {
        x = B;
      }
    }, l.unstable_scheduleCallback = function(F, I, B) {
      var J = l.unstable_now();
      switch (typeof B == "object" && B !== null ? (B = B.delay, B = typeof B == "number" && 0 < B ? J + B : J) : B = J, F) {
        case 1:
          var fe = -1;
          break;
        case 2:
          fe = 250;
          break;
        case 5:
          fe = 1073741823;
          break;
        case 4:
          fe = 1e4;
          break;
        default:
          fe = 5e3;
      }
      return fe = B + fe, F = {
        id: E++,
        callback: I,
        priorityLevel: F,
        startTime: B,
        expirationTime: fe,
        sortIndex: -1
      }, B > J ? (F.sortIndex = B, i(b, F), o(y) === null && F === o(b) && (N ? (K(Y), Y = -1) : N = !0, Ne(U, B - J))) : (F.sortIndex = fe, i(y, F), j || R || (j = !0, Q || (Q = !0, ce()))), F;
    }, l.unstable_shouldYield = be, l.unstable_wrapCallback = function(F) {
      var I = x;
      return function() {
        var B = x;
        x = I;
        try {
          return F.apply(this, arguments);
        } finally {
          x = B;
        }
      };
    };
  })(Us)), Us;
}
var pv;
function R1() {
  return pv || (pv = 1, js.exports = T1()), js.exports;
}
var Hs = { exports: {} }, oe = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var vv;
function D1() {
  if (vv) return oe;
  vv = 1;
  var l = Symbol.for("react.transitional.element"), i = Symbol.for("react.portal"), o = Symbol.for("react.fragment"), c = Symbol.for("react.strict_mode"), s = Symbol.for("react.profiler"), d = Symbol.for("react.consumer"), m = Symbol.for("react.context"), p = Symbol.for("react.forward_ref"), y = Symbol.for("react.suspense"), b = Symbol.for("react.memo"), E = Symbol.for("react.lazy"), v = Symbol.for("react.activity"), x = Symbol.for("react.view_transition"), R = Symbol.iterator;
  function j(T) {
    return T === null || typeof T != "object" ? null : (T = R && T[R] || T["@@iterator"], typeof T == "function" ? T : null);
  }
  var N = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, V = Object.assign, q = {};
  function K(T, X, ne) {
    this.props = T, this.context = X, this.refs = q, this.updater = ne || N;
  }
  K.prototype.isReactComponent = {}, K.prototype.setState = function(T, X) {
    if (typeof T != "object" && typeof T != "function" && T != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, T, X, "setState");
  }, K.prototype.forceUpdate = function(T) {
    this.updater.enqueueForceUpdate(this, T, "forceUpdate");
  };
  function G() {
  }
  G.prototype = K.prototype;
  function W(T, X, ne) {
    this.props = T, this.context = X, this.refs = q, this.updater = ne || N;
  }
  var U = W.prototype = new G();
  U.constructor = W, V(U, K.prototype), U.isPureReactComponent = !0;
  var Q = Array.isArray;
  function Y() {
  }
  var $ = { H: null, A: null, T: null, S: null }, se = Object.prototype.hasOwnProperty;
  function be(T, X, ne) {
    var le = ne.ref;
    return {
      $$typeof: l,
      type: T,
      key: X,
      ref: le !== void 0 ? le : null,
      props: ne
    };
  }
  function Ee(T, X) {
    return be(T.type, X, T.props);
  }
  function ce(T) {
    return typeof T == "object" && T !== null && T.$$typeof === l;
  }
  function Ke(T) {
    var X = { "=": "=0", ":": "=2" };
    return "$" + T.replace(/[=:]/g, function(ne) {
      return X[ne];
    });
  }
  var Ge = /\/+/g;
  function Ne(T, X) {
    return typeof T == "object" && T !== null && T.key != null ? Ke("" + T.key) : X.toString(36);
  }
  function F(T) {
    switch (T.status) {
      case "fulfilled":
        return T.value;
      case "rejected":
        throw T.reason;
      default:
        switch (typeof T.status == "string" ? T.then(Y, Y) : (T.status = "pending", T.then(
          function(X) {
            T.status === "pending" && (T.status = "fulfilled", T.value = X);
          },
          function(X) {
            T.status === "pending" && (T.status = "rejected", T.reason = X);
          }
        )), T.status) {
          case "fulfilled":
            return T.value;
          case "rejected":
            throw T.reason;
        }
    }
    throw T;
  }
  function I(T, X, ne, le, xe) {
    var _e = typeof T;
    (_e === "undefined" || _e === "boolean") && (T = null);
    var Te = !1;
    if (T === null) Te = !0;
    else
      switch (_e) {
        case "bigint":
        case "string":
        case "number":
          Te = !0;
          break;
        case "object":
          switch (T.$$typeof) {
            case l:
            case i:
              Te = !0;
              break;
            case E:
              return Te = T._init, I(
                Te(T._payload),
                X,
                ne,
                le,
                xe
              );
          }
      }
    if (Te)
      return xe = xe(T), Te = le === "" ? "." + Ne(T, 0) : le, Q(xe) ? (ne = "", Te != null && (ne = Te.replace(Ge, "$&/") + "/"), I(xe, X, ne, "", function(En) {
        return En;
      })) : xe != null && (ce(xe) && (xe = Ee(
        xe,
        ne + (xe.key == null || T && T.key === xe.key ? "" : ("" + xe.key).replace(
          Ge,
          "$&/"
        ) + "/") + Te
      )), X.push(xe)), 1;
    Te = 0;
    var ee = le === "" ? "." : le + ":";
    if (Q(T))
      for (var re = 0; re < T.length; re++)
        le = T[re], _e = ee + Ne(le, re), Te += I(
          le,
          X,
          ne,
          _e,
          xe
        );
    else if (re = j(T), typeof re == "function")
      for (T = re.call(T), re = 0; !(le = T.next()).done; )
        le = le.value, _e = ee + Ne(le, re++), Te += I(
          le,
          X,
          ne,
          _e,
          xe
        );
    else if (_e === "object") {
      if (typeof T.then == "function")
        return I(
          F(T),
          X,
          ne,
          le,
          xe
        );
      throw X = String(T), Error(
        "Objects are not valid as a React child (found: " + (X === "[object Object]" ? "object with keys {" + Object.keys(T).join(", ") + "}" : X) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return Te;
  }
  function B(T, X, ne) {
    if (T == null) return T;
    var le = [], xe = 0;
    return I(T, le, "", "", function(_e) {
      return X.call(ne, _e, xe++);
    }), le;
  }
  function J(T) {
    if (T._status === -1) {
      var X = T._result, ne = X();
      ne.then(
        function(le) {
          (T._status === 0 || T._status === -1) && (T._status = 1, T._result = le, ne.status === void 0 && (ne.status = "fulfilled", ne.value = le));
        },
        function(le) {
          (T._status === 0 || T._status === -1) && (T._status = 2, T._result = le, ne.status === void 0 && (ne.status = "rejected", ne.reason = le));
        }
      ), T._status === -1 && (T._status = 0, T._result = ne);
    }
    if (T._status === 1) return T._result.default;
    throw T._result;
  }
  var fe = typeof reportError == "function" ? reportError : function(T) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var X = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof T == "object" && T !== null && typeof T.message == "string" ? String(T.message) : String(T),
        error: T
      });
      if (!window.dispatchEvent(X)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", T);
      return;
    }
    console.error(T);
  };
  function Kt(T) {
    var X = $.T, ne = {};
    ne.types = X !== null ? X.types : null, $.T = ne;
    try {
      var le = T(), xe = $.S;
      xe !== null && xe(ne, le), typeof le == "object" && le !== null && typeof le.then == "function" && le.then(Y, fe);
    } catch (_e) {
      fe(_e);
    } finally {
      X !== null && ne.types !== null && (X.types = ne.types), $.T = X;
    }
  }
  function Cn(T) {
    var X = $.T;
    if (X !== null) {
      var ne = X.types;
      ne === null ? X.types = [T] : ne.indexOf(T) === -1 && ne.push(T);
    } else Kt(Cn.bind(null, T));
  }
  var Cl = {
    map: B,
    forEach: function(T, X, ne) {
      B(
        T,
        function() {
          X.apply(this, arguments);
        },
        ne
      );
    },
    count: function(T) {
      var X = 0;
      return B(T, function() {
        X++;
      }), X;
    },
    toArray: function(T) {
      return B(T, function(X) {
        return X;
      }) || [];
    },
    only: function(T) {
      if (!ce(T))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return T;
    }
  };
  return oe.Activity = v, oe.Children = Cl, oe.Component = K, oe.Fragment = o, oe.Profiler = s, oe.PureComponent = W, oe.StrictMode = c, oe.Suspense = y, oe.ViewTransition = x, oe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = $, oe.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(T) {
      return $.H.useMemoCache(T);
    }
  }, oe.addTransitionType = Cn, oe.cache = function(T) {
    return function() {
      return T.apply(null, arguments);
    };
  }, oe.cacheSignal = function() {
    return null;
  }, oe.cloneElement = function(T, X, ne) {
    if (T == null)
      throw Error(
        "The argument must be a React element, but you passed " + T + "."
      );
    var le = V({}, T.props), xe = T.key;
    if (X != null)
      for (_e in X.key !== void 0 && (xe = "" + X.key), X)
        !se.call(X, _e) || _e === "key" || _e === "__self" || _e === "__source" || _e === "ref" && X.ref === void 0 || (le[_e] = X[_e]);
    var _e = arguments.length - 2;
    if (_e === 1) le.children = ne;
    else if (1 < _e) {
      for (var Te = Array(_e), ee = 0; ee < _e; ee++)
        Te[ee] = arguments[ee + 2];
      le.children = Te;
    }
    return be(T.type, xe, le);
  }, oe.createContext = function(T) {
    return T = {
      $$typeof: m,
      _currentValue: T,
      _currentValue2: T,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, T.Provider = T, T.Consumer = {
      $$typeof: d,
      _context: T
    }, T;
  }, oe.createElement = function(T, X, ne) {
    var le, xe = {}, _e = null;
    if (X != null)
      for (le in X.key !== void 0 && (_e = "" + X.key), X)
        se.call(X, le) && le !== "key" && le !== "__self" && le !== "__source" && (xe[le] = X[le]);
    var Te = arguments.length - 2;
    if (Te === 1) xe.children = ne;
    else if (1 < Te) {
      for (var ee = Array(Te), re = 0; re < Te; re++)
        ee[re] = arguments[re + 2];
      xe.children = ee;
    }
    if (T && T.defaultProps)
      for (le in Te = T.defaultProps, Te)
        xe[le] === void 0 && (xe[le] = Te[le]);
    return be(T, _e, xe);
  }, oe.createRef = function() {
    return { current: null };
  }, oe.forwardRef = function(T) {
    return { $$typeof: p, render: T };
  }, oe.isValidElement = ce, oe.lazy = function(T) {
    return {
      $$typeof: E,
      _payload: { _status: -1, _result: T },
      _init: J
    };
  }, oe.memo = function(T, X) {
    return {
      $$typeof: b,
      type: T,
      compare: X === void 0 ? null : X
    };
  }, oe.startTransition = Kt, oe.unstable_useCacheRefresh = function() {
    return $.H.useCacheRefresh();
  }, oe.use = function(T) {
    return $.H.use(T);
  }, oe.useActionState = function(T, X, ne) {
    return $.H.useActionState(T, X, ne);
  }, oe.useCallback = function(T, X) {
    return $.H.useCallback(T, X);
  }, oe.useContext = function(T) {
    return $.H.useContext(T);
  }, oe.useDebugValue = function() {
  }, oe.useDeferredValue = function(T, X) {
    return $.H.useDeferredValue(T, X);
  }, oe.useEffect = function(T, X) {
    return $.H.useEffect(T, X);
  }, oe.useEffectEvent = function(T) {
    return $.H.useEffectEvent(T);
  }, oe.useId = function() {
    return $.H.useId();
  }, oe.useImperativeHandle = function(T, X, ne) {
    return $.H.useImperativeHandle(T, X, ne);
  }, oe.useInsertionEffect = function(T, X) {
    return $.H.useInsertionEffect(T, X);
  }, oe.useLayoutEffect = function(T, X) {
    return $.H.useLayoutEffect(T, X);
  }, oe.useMemo = function(T, X) {
    return $.H.useMemo(T, X);
  }, oe.useOptimistic = function(T, X) {
    return $.H.useOptimistic(T, X);
  }, oe.useReducer = function(T, X, ne) {
    return $.H.useReducer(T, X, ne);
  }, oe.useRef = function(T) {
    return $.H.useRef(T);
  }, oe.useState = function(T) {
    return $.H.useState(T);
  }, oe.useSyncExternalStore = function(T, X, ne) {
    return $.H.useSyncExternalStore(
      T,
      X,
      ne
    );
  }, oe.useTransition = function() {
    return $.H.useTransition();
  }, oe.version = "19.3.1", oe;
}
var hv;
function xf() {
  return hv || (hv = 1, Hs.exports = D1()), Hs.exports;
}
var Vs = { exports: {} }, ot = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var yv;
function w1() {
  if (yv) return ot;
  yv = 1;
  var l = xf();
  function i(E) {
    var v = "https://react.dev/errors/" + E;
    if (1 < arguments.length) {
      v += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var x = 2; x < arguments.length; x++)
        v += "&args[]=" + encodeURIComponent(arguments[x]);
    }
    return "Minified React error #" + E + "; visit " + v + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function o() {
  }
  var c = {
    d: {
      f: o,
      r: function() {
        throw Error(i(522));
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
  }, s = Symbol.for("react.portal"), d = Symbol.for("react.recoverable"), m = Symbol.for("react.optimistic_key");
  function p(E, v, x) {
    var R = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: s,
      key: R == null ? null : R === m ? m : "" + R,
      children: E,
      containerInfo: v,
      implementation: x
    };
  }
  var y = l.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function b(E, v) {
    if (E === "font") return "";
    if (typeof v == "string")
      return v === "use-credentials" ? v : "";
  }
  return ot.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = c, ot.browser = function(E) {
    return { $$typeof: d, _reason: E };
  }, ot.createPortal = function(E, v) {
    var x = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!v || v.nodeType !== 1 && v.nodeType !== 9 && v.nodeType !== 11)
      throw Error(i(299));
    return p(E, v, null, x);
  }, ot.flushSync = function(E) {
    var v = y.T, x = c.p;
    try {
      if (y.T = null, c.p = 2, E) return E();
    } finally {
      y.T = v, c.p = x, c.d.f();
    }
  }, ot.preconnect = function(E, v) {
    typeof E == "string" && (v ? (v = v.crossOrigin, v = typeof v == "string" ? v === "use-credentials" ? v : "" : void 0) : v = null, c.d.C(E, v));
  }, ot.prefetchDNS = function(E) {
    typeof E == "string" && c.d.D(E);
  }, ot.preinit = function(E, v) {
    if (typeof E == "string" && v && typeof v.as == "string") {
      var x = v.as, R = b(x, v.crossOrigin), j = typeof v.integrity == "string" ? v.integrity : void 0, N = typeof v.fetchPriority == "string" ? v.fetchPriority : void 0;
      x === "style" ? c.d.S(
        E,
        typeof v.precedence == "string" ? v.precedence : void 0,
        {
          crossOrigin: R,
          integrity: j,
          fetchPriority: N
        }
      ) : x === "script" && c.d.X(E, {
        crossOrigin: R,
        integrity: j,
        fetchPriority: N,
        nonce: typeof v.nonce == "string" ? v.nonce : void 0
      });
    }
  }, ot.preinitModule = function(E, v) {
    if (typeof E == "string")
      if (typeof v == "object" && v !== null) {
        if (v.as == null || v.as === "script") {
          var x = b(
            v.as,
            v.crossOrigin
          );
          c.d.M(E, {
            crossOrigin: x,
            integrity: typeof v.integrity == "string" ? v.integrity : void 0,
            nonce: typeof v.nonce == "string" ? v.nonce : void 0,
            fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0
          });
        }
      } else v == null && c.d.M(E);
  }, ot.preload = function(E, v) {
    if (typeof E == "string" && typeof v == "object" && v !== null && typeof v.as == "string") {
      var x = v.as, R = b(x, v.crossOrigin);
      c.d.L(E, x, {
        crossOrigin: R,
        integrity: typeof v.integrity == "string" ? v.integrity : void 0,
        nonce: typeof v.nonce == "string" ? v.nonce : void 0,
        type: typeof v.type == "string" ? v.type : void 0,
        fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0,
        referrerPolicy: typeof v.referrerPolicy == "string" ? v.referrerPolicy : void 0,
        imageSrcSet: typeof v.imageSrcSet == "string" ? v.imageSrcSet : void 0,
        imageSizes: typeof v.imageSizes == "string" ? v.imageSizes : void 0,
        media: typeof v.media == "string" ? v.media : void 0
      });
    }
  }, ot.preloadModule = function(E, v) {
    if (typeof E == "string")
      if (v) {
        var x = b(v.as, v.crossOrigin);
        c.d.m(E, {
          as: typeof v.as == "string" && v.as !== "script" ? v.as : void 0,
          crossOrigin: x,
          integrity: typeof v.integrity == "string" ? v.integrity : void 0,
          nonce: typeof v.nonce == "string" ? v.nonce : void 0,
          fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0
        });
      } else c.d.m(E);
  }, ot.requestFormReset = function(E) {
    c.d.r(E);
  }, ot.unstable_batchedUpdates = function(E, v) {
    return E(v);
  }, ot.useFormState = function(E, v, x) {
    return y.H.useFormState(E, v, x);
  }, ot.useFormStatus = function() {
    return y.H.useHostTransitionStatus();
  }, ot.version = "19.3.1", ot;
}
var Sv;
function Xv() {
  if (Sv) return Vs.exports;
  Sv = 1;
  function l() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l);
      } catch (i) {
        console.error(i);
      }
  }
  return l(), Vs.exports = w1(), Vs.exports;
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
var bv;
function O1() {
  if (bv) return Iu;
  bv = 1;
  var l = R1(), i = xf(), o = Xv();
  function c(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var n = 2; n < arguments.length; n++)
        t += "&args[]=" + encodeURIComponent(arguments[n]);
    }
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function s(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function d(e) {
    for (var t = e, n = t; n && !n.alternate; )
      t = n, (t.flags & 4098) !== 0 && (e = t.return), n = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? e : null;
  }
  function m(e) {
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
  function y(e) {
    if (d(e) !== e)
      throw Error(c(188));
  }
  function b(e) {
    var t = e.alternate;
    if (!t) {
      if (t = d(e), t === null) throw Error(c(188));
      return t !== e ? null : e;
    }
    for (var n = e, a = t; ; ) {
      var u = n.return;
      if (u === null) break;
      var r = u.alternate;
      if (r === null) {
        if (a = u.return, a !== null) {
          n = a;
          continue;
        }
        break;
      }
      if (u.child === r.child) {
        for (r = u.child; r; ) {
          if (r === n) return y(u), e;
          if (r === a) return y(u), t;
          r = r.sibling;
        }
        throw Error(c(188));
      }
      if (n.return !== a.return) n = u, a = r;
      else {
        for (var f = !1, g = u.child; g; ) {
          if (g === n) {
            f = !0, n = u, a = r;
            break;
          }
          if (g === a) {
            f = !0, a = u, n = r;
            break;
          }
          g = g.sibling;
        }
        if (!f) {
          for (g = r.child; g; ) {
            if (g === n) {
              f = !0, n = r, a = u;
              break;
            }
            if (g === a) {
              f = !0, a = r, n = u;
              break;
            }
            g = g.sibling;
          }
          if (!f) throw Error(c(189));
        }
      }
      if (n.alternate !== a) throw Error(c(190));
    }
    if (n.tag !== 3) throw Error(c(188));
    return n.stateNode.current === n ? e : t;
  }
  function E(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = E(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  function v(e, t, n, a, u, r) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, a, u, r) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && v(
        e.child,
        t,
        n,
        a,
        u,
        r
      ))
        return !0;
      e = e.sibling;
    }
    return !1;
  }
  function x(e) {
    for (e = e.return; e !== null; ) {
      if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
      e = e.return;
    }
    return null;
  }
  function R(e) {
    var t = !1;
    for (e = e.return; e !== null && (e.tag === 4 && (t = !0), !(e.tag === 3 || e.tag === 5 || e.tag === 27)); )
      e = e.return;
    return t;
  }
  function j(e) {
    var t = [null, null], n = x(e);
    return n === null || N(
      t,
      e,
      n.child,
      { foundSelf: !1 }
    ), t;
  }
  function N(e, t, n, a) {
    for (; n !== null; ) {
      if (n === t) a.foundSelf = !0;
      else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
        if (a.foundSelf) return e[1] = n, !0;
        e[0] = n;
      } else if ((n.tag !== 22 || n.memoizedState === null) && N(
        e,
        t,
        n.child,
        a
      ))
        return !0;
      n = n.sibling;
    }
    return !1;
  }
  function V(e) {
    switch (e.tag) {
      case 5:
      case 27:
      case 6:
        return e.stateNode;
      case 3:
        return e.stateNode.containerInfo;
      default:
        throw Error(c(559));
    }
  }
  var q = null, K = null;
  function G(e, t, n) {
    return e === n ? !0 : e === t ? (q = e, !0) : !1;
  }
  function W(e, t, n) {
    return e === n ? (K = e, !1) : e === t ? (K !== null && (q = e), !0) : !1;
  }
  function U(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function Q(e, t, n) {
    for (var a = 0, u = e; u; u = n(u)) a++;
    u = 0;
    for (var r = t; r; r = n(r)) u++;
    for (; 0 < a - u; ) e = n(e), a--;
    for (; 0 < u - a; ) t = n(t), u--;
    for (; a--; ) {
      if (e === t || t !== null && e === t.alternate)
        return e;
      e = n(e), t = n(t);
    }
    return null;
  }
  var Y = Object.assign, $ = Symbol.for("react.element"), se = Symbol.for("react.transitional.element"), be = Symbol.for("react.portal"), Ee = Symbol.for("react.fragment"), ce = Symbol.for("react.strict_mode"), Ke = Symbol.for("react.profiler"), Ge = Symbol.for("react.consumer"), Ne = Symbol.for("react.context"), F = Symbol.for("react.forward_ref"), I = Symbol.for("react.suspense"), B = Symbol.for("react.suspense_list"), J = Symbol.for("react.memo"), fe = Symbol.for("react.lazy"), Kt = Symbol.for("react.activity"), Cn = Symbol.for("react.legacy_hidden"), Cl = Symbol.for("react.memo_cache_sentinel"), T = Symbol.for("react.view_transition"), X = Symbol.for("react.recoverable"), ne = Symbol.iterator;
  function le(e) {
    return e === null || typeof e != "object" ? null : (e = ne && e[ne] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var xe = Symbol.for("react.client.reference");
  function _e(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === xe ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case Ee:
        return "Fragment";
      case Ke:
        return "Profiler";
      case ce:
        return "StrictMode";
      case I:
        return "Suspense";
      case B:
        return "SuspenseList";
      case Kt:
        return "Activity";
      case T:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case be:
          return "Portal";
        case Ne:
          return e.displayName || "Context";
        case Ge:
          return (e._context.displayName || "Context") + ".Consumer";
        case F:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case J:
          return t = e.displayName || null, t !== null ? t : _e(e.type) || "Memo";
        case fe:
          t = e._payload, e = e._init;
          try {
            return _e(e(t));
          } catch {
          }
      }
    return null;
  }
  var Te = Array.isArray, ee = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, re = o.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, En = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Jr = [], $l = -1;
  function ln(e) {
    return { current: e };
  }
  function tt(e) {
    0 > $l || (e.current = Jr[$l], Jr[$l] = null, $l--);
  }
  function je(e, t) {
    $l++, Jr[$l] = e.current, e.current = t;
  }
  var an = ln(null), ka = ln(null), Zn = ln(null), Wu = ln(null);
  function ei(e, t) {
    switch (je(Zn, t), je(ka, e), je(an, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? xp(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = xp(t), e = _p(t, e);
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
    tt(an), je(an, e);
  }
  function Jl() {
    tt(an), tt(ka), tt(Zn);
  }
  function kr(e) {
    var t = e.memoizedState;
    t !== null && (Va._currentValue = t.memoizedState, je(Wu, e)), t = an.current;
    var n = _p(t, e.type);
    t !== n && (je(ka, e), je(an, n));
  }
  function ti(e) {
    ka.current === e && (tt(an), tt(ka)), Wu.current === e && (tt(Wu), Va._currentValue = En);
  }
  var Pr, Yf;
  function In(e) {
    if (Pr === void 0)
      try {
        throw Error();
      } catch (n) {
        var t = n.stack.trim().match(/\n( *(at )?)/);
        Pr = t && t[1] || "", Yf = -1 < n.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < n.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Pr + e + Yf;
  }
  var Wr = !1;
  function eo(e, t) {
    if (!e || Wr) return "";
    Wr = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var L = function() {
                throw Error();
              };
              if (Object.defineProperty(L.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(L, []);
                } catch (Z) {
                  var D = Z;
                }
                Reflect.construct(e, [], L);
              } else {
                try {
                  L.call();
                } catch (Z) {
                  D = Z;
                }
                L = !1;
                try {
                  var M = Object.getOwnPropertyDescriptor(
                    e.prototype,
                    "props"
                  );
                  Object.defineProperty(e.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), L = !0, new e();
                } finally {
                  L && (M !== void 0 ? Object.defineProperty(e.prototype, "props", M) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (Z) {
                D = Z;
              }
              (L = e()) && typeof L.catch == "function" && L.catch(function() {
              });
            }
          } catch (Z) {
            if (Z && D && typeof Z.stack == "string")
              return [Z.stack, D.stack];
          }
          return [null, null];
        }
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var u = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name"
      );
      u && u.configurable && Object.defineProperty(
        a.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var r = a.DetermineComponentFrameRoot(), f = r[0], g = r[1];
      if (f && g) {
        var S = f.split(`
`), O = g.split(`
`);
        for (u = a = 0; a < S.length && !S[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; u < O.length && !O[u].includes(
          "DetermineComponentFrameRoot"
        ); )
          u++;
        if (a === S.length || u === O.length)
          for (a = S.length - 1, u = O.length - 1; 1 <= a && 0 <= u && S[a] !== O[u]; )
            u--;
        for (; 1 <= a && 0 <= u; a--, u--)
          if (S[a] !== O[u]) {
            if (a !== 1 || u !== 1)
              do
                if (a--, u--, 0 > u || S[a] !== O[u]) {
                  var z = `
` + S[a].replace(" at new ", " at ");
                  return e.displayName && z.includes("<anonymous>") && (z = z.replace("<anonymous>", e.displayName)), z;
                }
              while (1 <= a && 0 <= u);
            break;
          }
      }
    } finally {
      Wr = !1, Error.prepareStackTrace = n;
    }
    return (n = e ? e.displayName || e.name : "") ? In(n) : "";
  }
  function Ty(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return In(e.type);
      case 16:
        return In("Lazy");
      case 13:
        return e.child !== t && t !== null ? In("Suspense Fallback") : In("Suspense");
      case 19:
        return In("SuspenseList");
      case 0:
      case 15:
        return eo(e.type, !1);
      case 11:
        return eo(e.type.render, !1);
      case 1:
        return eo(e.type, !0);
      case 31:
        return In("Activity");
      case 30:
        return In("ViewTransition");
      default:
        return "";
    }
  }
  function Xf(e) {
    try {
      var t = "", n = null;
      do
        t += Ty(e, n), n = e, e = e.return;
      while (e);
      return t;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var to = Object.prototype.hasOwnProperty, no = l.unstable_scheduleCallback, lo = l.unstable_cancelCallback, Ry = l.unstable_shouldYield, Dy = l.unstable_requestPaint, Et = l.unstable_now, wy = l.unstable_getCurrentPriorityLevel, Qf = l.unstable_ImmediatePriority, Zf = l.unstable_UserBlockingPriority, ni = l.unstable_NormalPriority, Oy = l.unstable_LowPriority, If = l.unstable_IdlePriority, Ay = l.log, My = l.unstable_setDisableYieldValue, Pa = null, Tt = null;
  function Fn(e) {
    if (typeof Ay == "function" && My(e), Tt && typeof Tt.setStrictMode == "function")
      try {
        Tt.setStrictMode(Pa, e);
      } catch {
      }
  }
  var Rt = Math.clz32 ? Math.clz32 : jy, zy = Math.log, Ny = Math.LN2;
  function jy(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (zy(e) / Ny | 0) | 0;
  }
  var li = 256, ai = 262144, ui = 4194304;
  function El(e) {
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
  function ii(e, t, n) {
    var a = e.pendingLanes;
    if (a === 0) return 0;
    var u = 0, r = e.suspendedLanes, f = e.pingedLanes;
    e = e.warmLanes;
    var g = a & 134217727;
    return g !== 0 ? (a = g & ~r, a !== 0 ? u = El(a) : (f &= g, f !== 0 ? u = El(f) : n || (n = g & ~e, n !== 0 && (u = El(n))))) : (g = a & ~r, g !== 0 ? u = El(g) : f !== 0 ? u = El(f) : n || (n = a & ~e, n !== 0 && (u = El(n)))), u === 0 ? 0 : t !== 0 && t !== u && (t & r) === 0 && (r = u & -u, n = t & -t, r >= n || r === 32 && (n & 4194048) !== 0) ? t : u;
  }
  function Wa(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function Ff(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var n = e.entangledLanes;
    if (n !== 0)
      for (e = e.entanglements, n &= t; 0 < n; ) {
        var a = 31 - Rt(n), u = 1 << a;
        t |= e[a], n &= ~u;
      }
    return t;
  }
  function Uy(e, t) {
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
  function Kf() {
    var e = ui;
    return ui <<= 1, (ui & 62914560) === 0 && (ui = 4194304), e;
  }
  function ao(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function eu(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function Hy(e, t, n, a, u, r) {
    var f = e.pendingLanes;
    e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
    var g = e.entanglements, S = e.expirationTimes, O = e.hiddenUpdates;
    for (n = f & ~n; 0 < n; ) {
      var z = 31 - Rt(n), L = 1 << z;
      g[z] = 0, S[z] = -1;
      var D = O[z];
      if (D !== null)
        for (O[z] = null, z = 0; z < D.length; z++) {
          var M = D[z];
          M !== null && (M.lane &= -536870913);
        }
      n &= ~L;
    }
    a !== 0 && $f(e, a, 0), r !== 0 && u === 0 && e.tag !== 0 && (e.suspendedLanes |= r & ~(f & ~t));
  }
  function $f(e, t, n) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var a = 31 - Rt(t);
    e.entangledLanes |= t, e.entanglements[a] = e.entanglements[a] | 1073741824 | n & 261930;
  }
  function Jf(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var a = 31 - Rt(n), u = 1 << a;
      u & t | e[a] & t && (e[a] |= t), n &= ~u;
    }
  }
  function kf(e, t) {
    var n = t & -t;
    return n = (n & 42) !== 0 ? 1 : uo(n), (n & (e.suspendedLanes | t)) !== 0 ? 0 : n;
  }
  function uo(e) {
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
  function io(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Pf() {
    var e = re.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : uv(e.type));
  }
  function Wf(e, t) {
    var n = re.p;
    try {
      return re.p = e, t();
    } finally {
      re.p = n;
    }
  }
  var Tn = Math.random().toString(36).slice(2), nt = "__reactFiber$" + Tn, pt = "__reactProps$" + Tn, kl = "__reactContainer$" + Tn, ed = "__reactEvents$" + Tn, Vy = "__reactListeners$" + Tn, Ly = "__reactHandles$" + Tn, td = "__reactResources$" + Tn, tu = "__reactMarker$" + Tn, ri = "__reactLoad$" + Tn;
  function oi(e) {
    delete e[nt], delete e[pt], delete e[Vy], delete e[Ly];
  }
  function Tl(e) {
    var t;
    if (t = e[nt]) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[kl] || n[nt]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null)
          for (e = Bp(e); e !== null; ) {
            if (n = e[nt]) return n;
            e = Bp(e);
          }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function Pl(e) {
    if (e = e[nt] || e[kl]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function nu(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(c(33));
  }
  function Wl(e) {
    var t = e[td];
    return t || (t = e[td] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function ke(e) {
    e[tu] = !0;
  }
  function nd(e) {
    e[ri] = void 0;
  }
  var ld = /* @__PURE__ */ new Set(), ad = {};
  function Rl(e, t) {
    ea(e, t), ea(e + "Capture", t);
  }
  function ea(e, t) {
    for (ad[e] = t, e = 0; e < t.length; e++)
      ld.add(t[e]);
  }
  var By = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), ud = {}, id = {};
  function qy(e) {
    return to.call(id, e) ? !0 : to.call(ud, e) ? !1 : By.test(e) ? id[e] = !0 : (ud[e] = !0, !1);
  }
  var Ce = !1;
  function rd() {
    var e = Ce;
    return Ce = !1, e;
  }
  function ci(e, t, n) {
    if (qy(t))
      if (n === null) e.removeAttribute(t);
      else {
        switch (typeof n) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(t);
            return;
          case "boolean":
            var a = t.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, n);
      }
  }
  function si(e, t, n) {
    if (n === null) e.removeAttribute(t);
    else {
      switch (typeof n) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(t);
          return;
      }
      e.setAttribute(t, n);
    }
  }
  function Rn(e, t, n, a) {
    if (a === null) e.removeAttribute(n);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(n);
          return;
      }
      e.setAttributeNS(t, n, a);
    }
  }
  function Dt(e) {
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
  function od(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function Gy(e, t, n) {
    var a = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var u = a.get, r = a.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return u.call(this);
        },
        set: function(f) {
          n = "" + f, r.call(this, f);
        }
      }), Object.defineProperty(e, t, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return n;
        },
        setValue: function(f) {
          n = "" + f;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[t];
        }
      };
    }
  }
  function ro(e) {
    if (!e._valueTracker) {
      var t = od(e) ? "checked" : "value";
      e._valueTracker = Gy(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function cd(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), a = "";
    return e && (a = od(e) ? e.checked ? "true" : "false" : e.value), e = a, e !== n ? (t.setValue(e), !0) : !1;
  }
  var Yy = /[\n"\\]/g;
  function Vt(e) {
    return e.replace(
      Yy,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function oo(e, t, n, a, u, r, f, g) {
    e.name = "", f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? e.type = f : e.removeAttribute("type"), t != null ? f === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Dt(t)) : e.value !== "" + Dt(t) && (e.value = "" + Dt(t)) : f !== "submit" && f !== "reset" || e.removeAttribute("value"), t != null ? f === "number" && e.value == t ? co(e, Dt(e.value)) : co(e, Dt(t)) : n != null ? co(e, Dt(n)) : a != null && e.removeAttribute("value"), u == null && r != null && (e.defaultChecked = !!r), u != null && (e.checked = u && typeof u != "function" && typeof u != "symbol"), g != null && typeof g != "function" && typeof g != "symbol" && typeof g != "boolean" ? e.name = "" + Dt(g) : e.removeAttribute("name");
  }
  function sd(e, t, n, a, u, r, f, g) {
    if (r != null && typeof r != "function" && typeof r != "symbol" && typeof r != "boolean" && (e.type = r), t != null || n != null) {
      if (!(r !== "submit" && r !== "reset" || t != null)) {
        ro(e);
        return;
      }
      n = n != null ? "" + Dt(n) : "", t = t != null ? "" + Dt(t) : n, g || t === e.value || (e.value = t), e.defaultValue = t;
    }
    a = a ?? u, a = typeof a != "function" && typeof a != "symbol" && !!a, e.checked = g ? e.checked : !!a, e.defaultChecked = !!a, f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" && (e.name = f), ro(e);
  }
  function co(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function ta(e, t, n, a) {
    if (e = e.options, t) {
      t = {};
      for (var u = 0; u < n.length; u++)
        t["$" + n[u]] = !0;
      for (n = 0; n < e.length; n++)
        u = t.hasOwnProperty("$" + e[n].value), e[n].selected !== u && (e[n].selected = u), u && a && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + Dt(n), t = null, u = 0; u < e.length; u++) {
        if (e[u].value === n) {
          e[u].selected = !0, a && (e[u].defaultSelected = !0);
          return;
        }
        t !== null || e[u].disabled || (t = e[u]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function fd(e, t, n) {
    if (t != null && (t = "" + Dt(t), t !== e.value && (e.value = t), n == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = n != null ? "" + Dt(n) : "";
  }
  function dd(e, t, n, a) {
    if (t == null) {
      if (a != null) {
        if (n != null) throw Error(c(92));
        if (Te(a)) {
          if (1 < a.length) throw Error(c(93));
          a = a[0];
        }
        n = a;
      }
      n == null && (n = ""), t = n;
    }
    n = Dt(t), e.defaultValue = n, a = e.textContent, a === n && a !== "" && a !== null && (e.value = a), ro(e);
  }
  function na(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Xy = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function gd(e, t, n) {
    var a = t.indexOf("--") === 0;
    n == null || typeof n == "boolean" || n === "" ? a ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : a ? e.setProperty(t, n) : typeof n != "number" || n === 0 || Xy.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
  }
  function md(e, t, n) {
    if (t != null && typeof t != "object")
      throw Error(c(62));
    if (e = e.style, n != null) {
      for (var a in n)
        !n.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? e.setProperty(a, "") : a === "float" ? e.cssFloat = "" : e[a] = "", Ce = !0);
      for (var u in t)
        a = t[u], t.hasOwnProperty(u) && n[u] !== a && (gd(e, u, a), Ce = !0);
    } else
      for (var r in t)
        t.hasOwnProperty(r) && gd(e, r, t[r]);
  }
  function so(e) {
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
  var Qy = /* @__PURE__ */ new Map([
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
  ]), Zy = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function fi(e) {
    return Zy.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function un() {
  }
  var fo = null;
  function go(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var la = null, aa = null;
  function pd(e) {
    var t = Pl(e);
    if (t && (e = t.stateNode)) {
      var n = e[pt] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (oo(
            e,
            n.value,
            n.defaultValue,
            n.defaultValue,
            n.checked,
            n.defaultChecked,
            n.type,
            n.name
          ), t = n.name, n.type === "radio" && t != null) {
            for (n = e; n.parentNode; ) n = n.parentNode;
            for (n = n.querySelectorAll(
              'input[name="' + Vt(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < n.length; t++) {
              var a = n[t];
              if (a !== e && a.form === e.form) {
                var u = a[pt] || null;
                if (!u) throw Error(c(90));
                oo(
                  a,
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
            for (t = 0; t < n.length; t++)
              a = n[t], a.form === e.form && cd(a);
          }
          break e;
        case "textarea":
          fd(e, n.value, n.defaultValue);
          break e;
        case "select":
          t = n.value, t != null && ta(e, !!n.multiple, t, !1);
      }
    }
  }
  var mo = !1;
  function vd(e, t, n) {
    if (mo) return e(t, n);
    mo = !0;
    try {
      var a = e(t);
      return a;
    } finally {
      if (mo = !1, (la !== null || aa !== null) && (fr(), la && (t = la, e = aa, aa = la = null, pd(t), e)))
        for (t = 0; t < e.length; t++) pd(e[t]);
    }
  }
  function lu(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var a = n[pt] || null;
    if (a === null) return null;
    n = a[t];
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
        (a = !a.disabled) || (e = e.type, a = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !a;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (n && typeof n != "function")
      throw Error(
        c(231, t, typeof n)
      );
    return n;
  }
  var Dn = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), po = !1;
  if (Dn)
    try {
      var au = {};
      Object.defineProperty(au, "passive", {
        get: function() {
          po = !0;
        }
      }), window.addEventListener("test", au, au), window.removeEventListener("test", au, au);
    } catch {
      po = !1;
    }
  var Kn = null, vo = null, di = null;
  function hd() {
    if (di) return di;
    var e, t = vo, n = t.length, a, u = "value" in Kn ? Kn.value : Kn.textContent, r = u.length;
    for (e = 0; e < n && t[e] === u[e]; e++) ;
    var f = n - e;
    for (a = 1; a <= f && t[n - a] === u[r - a]; a++) ;
    return di = u.slice(e, 1 < a ? 1 - a : void 0);
  }
  function gi(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function mi() {
    return !0;
  }
  function yd() {
    return !1;
  }
  function ft(e) {
    function t(n, a, u, r, f) {
      this._reactName = n, this._targetInst = u, this.type = a, this.nativeEvent = r, this.target = f, this.currentTarget = null;
      for (var g in e)
        e.hasOwnProperty(g) && (n = e[g], this[g] = n ? n(r) : r[g]);
      return this.isDefaultPrevented = (r.defaultPrevented != null ? r.defaultPrevented : r.returnValue === !1) ? mi : yd, this.isPropagationStopped = yd, this;
    }
    return Y(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var n = this.nativeEvent;
        n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = mi);
      },
      stopPropagation: function() {
        var n = this.nativeEvent;
        n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = mi);
      },
      persist: function() {
      },
      isPersistent: mi
    }), t;
  }
  var $n = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, pi = ft($n), uu = Y({}, $n, { view: 0, detail: 0 }), Iy = ft(uu), ho, yo, iu, vi = Y({}, uu, {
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
    getModifierState: bo,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== iu && (iu && e.type === "mousemove" ? (ho = e.screenX - iu.screenX, yo = e.screenY - iu.screenY) : yo = ho = 0, iu = e), ho);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : yo;
    }
  }), Sd = ft(vi), Fy = Y({}, vi, { dataTransfer: 0 }), Ky = ft(Fy), $y = Y({}, uu, { relatedTarget: 0 }), So = ft($y), Jy = Y({}, $n, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), ky = ft(Jy), Py = Y({}, $n, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), Wy = ft(Py), e0 = Y({}, $n, { data: 0 }), bd = ft(e0), t0 = {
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
  }, n0 = {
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
  }, l0 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function a0(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = l0[e]) ? !!t[e] : !1;
  }
  function bo() {
    return a0;
  }
  var u0 = Y({}, uu, {
    key: function(e) {
      if (e.key) {
        var t = t0[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = gi(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? n0[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: bo,
    charCode: function(e) {
      return e.type === "keypress" ? gi(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? gi(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), i0 = ft(u0), r0 = Y({}, vi, {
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
  }), xd = ft(r0), o0 = Y({}, $n, { submitter: 0 }), c0 = ft(o0), s0 = Y({}, uu, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: bo
  }), f0 = ft(s0), d0 = Y({}, $n, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), g0 = ft(d0), m0 = Y({}, vi, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), p0 = ft(m0), v0 = Y({}, $n, {
    newState: 0,
    oldState: 0,
    source: 0
  }), h0 = ft(v0), y0 = [9, 13, 27, 32], xo = Dn && "CompositionEvent" in window, ru = null;
  Dn && "documentMode" in document && (ru = document.documentMode);
  var S0 = Dn && "TextEvent" in window && !ru, _d = Dn && (!xo || ru && 8 < ru && 11 >= ru), Cd = " ", Ed = !1;
  function Td(e, t) {
    switch (e) {
      case "keyup":
        return y0.indexOf(t.keyCode) !== -1;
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
  function Rd(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var ua = !1;
  function b0(e, t) {
    switch (e) {
      case "compositionend":
        return Rd(t);
      case "keypress":
        return t.which !== 32 ? null : (Ed = !0, Cd);
      case "textInput":
        return e = t.data, e === Cd && Ed ? null : e;
      default:
        return null;
    }
  }
  function x0(e, t) {
    if (ua)
      return e === "compositionend" || !xo && Td(e, t) ? (e = hd(), di = vo = Kn = null, ua = !1, e) : null;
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
        return _d && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var _0 = {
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
  function Dd(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!_0[e.type] : t === "textarea";
  }
  function wd(e, t, n, a) {
    la ? aa ? aa.push(a) : aa = [a] : la = a, t = hr(t, "onChange"), 0 < t.length && (n = new pi(
      "onChange",
      "change",
      null,
      n,
      a
    ), e.push({ event: n, listeners: t }));
  }
  var ou = null, cu = null;
  function C0(e) {
    pp(e, 0);
  }
  function hi(e) {
    var t = nu(e);
    if (cd(t)) return e;
  }
  function Od(e, t) {
    if (e === "change") return t;
  }
  var Ad = !1;
  if (Dn) {
    var _o;
    if (Dn) {
      var Co = "oninput" in document;
      if (!Co) {
        var Md = document.createElement("div");
        Md.setAttribute("oninput", "return;"), Co = typeof Md.oninput == "function";
      }
      _o = Co;
    } else _o = !1;
    Ad = _o && (!document.documentMode || 9 < document.documentMode);
  }
  function zd() {
    ou && (ou.detachEvent("onpropertychange", Nd), cu = ou = null);
  }
  function Nd(e) {
    if (e.propertyName === "value" && hi(cu)) {
      var t = [];
      wd(
        t,
        cu,
        e,
        go(e)
      ), vd(C0, t);
    }
  }
  function E0(e, t, n) {
    e === "focusin" ? (zd(), ou = t, cu = n, ou.attachEvent("onpropertychange", Nd)) : e === "focusout" && zd();
  }
  function T0(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return hi(cu);
  }
  function R0(e, t) {
    if (e === "click") return hi(t);
  }
  function D0(e, t) {
    if (e === "input" || e === "change")
      return hi(t);
  }
  function w0(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var wt = typeof Object.is == "function" ? Object.is : w0;
  function su(e, t) {
    if (wt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var n = Object.keys(e), a = Object.keys(t);
    if (n.length !== a.length) return !1;
    for (a = 0; a < n.length; a++) {
      var u = n[a];
      if (!to.call(t, u) || !wt(e[u], t[u]))
        return !1;
    }
    return !0;
  }
  function Eo(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function jd(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Ud(e, t) {
    var n = jd(e);
    e = 0;
    for (var a; n; ) {
      if (n.nodeType === 3) {
        if (a = e + n.textContent.length, e <= t && a >= t)
          return { node: n, offset: t - e };
        e = a;
      }
      e: {
        for (; n; ) {
          if (n.nextSibling) {
            n = n.nextSibling;
            break e;
          }
          n = n.parentNode;
        }
        n = void 0;
      }
      n = jd(n);
    }
  }
  function Hd(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Hd(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Vd(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = Eo(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = Eo(e.document);
    }
    return t;
  }
  function To(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var O0 = Dn && "documentMode" in document && 11 >= document.documentMode, ia = null, Ro = null, fu = null, Do = !1;
  function Ld(e, t, n) {
    var a = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    Do || ia == null || ia !== Eo(a) || (a = ia, "selectionStart" in a && To(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), fu && su(fu, a) || (fu = a, a = hr(Ro, "onSelect"), 0 < a.length && (t = new pi(
      "onSelect",
      "select",
      null,
      t,
      n
    ), e.push({ event: t, listeners: a }), t.target = ia)));
  }
  function Dl(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var ra = {
    animationend: Dl("Animation", "AnimationEnd"),
    animationiteration: Dl("Animation", "AnimationIteration"),
    animationstart: Dl("Animation", "AnimationStart"),
    transitionrun: Dl("Transition", "TransitionRun"),
    transitionstart: Dl("Transition", "TransitionStart"),
    transitioncancel: Dl("Transition", "TransitionCancel"),
    transitionend: Dl("Transition", "TransitionEnd")
  }, wo = {}, Bd = {};
  Dn && (Bd = document.createElement("div").style, "AnimationEvent" in window || (delete ra.animationend.animation, delete ra.animationiteration.animation, delete ra.animationstart.animation), "TransitionEvent" in window || delete ra.transitionend.transition);
  function wl(e) {
    if (wo[e]) return wo[e];
    if (!ra[e]) return e;
    var t = ra[e], n;
    for (n in t)
      if (t.hasOwnProperty(n) && n in Bd)
        return wo[e] = t[n];
    return e;
  }
  var qd = wl("animationend"), Gd = wl("animationiteration"), Yd = wl("animationstart"), A0 = wl("transitionrun"), M0 = wl("transitionstart"), z0 = wl("transitioncancel"), Xd = wl("transitionend"), Qd = /* @__PURE__ */ new Map(), Oo = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Oo.push("scrollEnd");
  function $t(e, t) {
    Qd.set(e, t), Rl(t, [e]);
  }
  var N0 = 0;
  function wn(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = Wt.identifierPrefix;
    var n = N0++;
    return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
  }
  function Zd(e) {
    if (e == null || typeof e == "string")
      return e;
    var t = null, n = Da;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var u = e[n[a]];
        if (u != null) {
          if (u === "none") return "none";
          t = t == null ? u : t + (" " + u);
        }
      }
    return t ?? e.default;
  }
  function On(e, t) {
    return e = Zd(e), t = Zd(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
  }
  var yi = typeof reportError == "function" ? reportError : function(e) {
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
  }, Lt = [], oa = 0, Ao = 0;
  function Si() {
    for (var e = oa, t = Ao = oa = 0; t < e; ) {
      var n = Lt[t];
      Lt[t++] = null;
      var a = Lt[t];
      Lt[t++] = null;
      var u = Lt[t];
      Lt[t++] = null;
      var r = Lt[t];
      if (Lt[t++] = null, a !== null && u !== null) {
        var f = a.pending;
        f === null ? u.next = u : (u.next = f.next, f.next = u), a.pending = u;
      }
      r !== 0 && Id(n, u, r);
    }
  }
  function bi(e, t, n, a) {
    Lt[oa++] = e, Lt[oa++] = t, Lt[oa++] = n, Lt[oa++] = a, Ao |= a, e.lanes |= a, e = e.alternate, e !== null && (e.lanes |= a);
  }
  function Mo(e, t, n, a) {
    return bi(e, t, n, a), xi(e);
  }
  function Ol(e, t) {
    return bi(e, null, null, t), xi(e);
  }
  function Id(e, t, n) {
    e.lanes |= n;
    var a = e.alternate;
    a !== null && (a.lanes |= n);
    for (var u = !1, r = e.return; r !== null; )
      r.childLanes |= n, a = r.alternate, a !== null && (a.childLanes |= n), r.tag === 22 && (e = r.stateNode, e === null || e._visibility & 1 || (u = !0)), e = r, r = r.return;
    return e.tag === 3 ? (r = e.stateNode, u && t !== null && (u = 31 - Rt(n), e = r.hiddenUpdates, a = e[u], a === null ? e[u] = [t] : a.push(t), t.lane = n | 536870912), r) : null;
  }
  function xi(e) {
    if (50 < Nu)
      throw Nu = 0, sr = null, Error(c(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var ca = {};
  function j0(e, t, n, a) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function vt(e, t, n, a) {
    return new j0(e, t, n, a);
  }
  function zo(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function An(e, t) {
    var n = e.alternate;
    return n === null ? (n = vt(
      e.tag,
      t,
      e.key,
      e.mode
    ), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 1206910976, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
  }
  function Fd(e, t) {
    e.flags &= 1206910978;
    var n = e.alternate;
    return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function _i(e, t, n, a, u, r) {
    var f = 0;
    if (a = e, typeof a == "function") zo(a) && (f = 1);
    else if (typeof a == "string")
      f = o1(
        e,
        n,
        an.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (a) {
        case Kt:
          return e = vt(31, n, t, u), e.elementType = Kt, e.lanes = r, e;
        case Ee:
          return Al(n.children, u, r, t);
        case ce:
          f = 8, u |= 24;
          break;
        case Ke:
          return e = vt(12, n, t, u | 2), e.elementType = Ke, e.lanes = r, e;
        case I:
          return e = vt(13, n, t, u), e.elementType = I, e.lanes = r, e;
        case B:
          return e = vt(19, n, t, u), e.elementType = B, e.lanes = r, e;
        case Cn:
        case T:
          return e = u | 32, e = vt(30, n, t, e), e.elementType = T, e.lanes = r, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case Ne:
                f = 10;
                break e;
              case Ge:
                f = 9;
                break e;
              case F:
                f = 11;
                break e;
              case J:
                f = 14;
                break e;
              case fe:
                f = 16, a = null;
                break e;
            }
          f = 29, n = Error(
            c(130, e === null ? "null" : typeof e, "")
          ), a = null;
      }
    return t = vt(f, n, t, u), t.elementType = e, t.type = a, t.lanes = r, t;
  }
  function Al(e, t, n, a) {
    return e = vt(7, e, a, t), e.lanes = n, e;
  }
  function No(e, t, n) {
    return e = vt(6, e, null, t), e.lanes = n, e;
  }
  function Kd(e) {
    var t = vt(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function jo(e, t, n) {
    return t = vt(
      4,
      e.children !== null ? e.children : [],
      e.key,
      t
    ), t.lanes = n, t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation
    }, t;
  }
  var $d = /* @__PURE__ */ new WeakMap();
  function Bt(e, t) {
    if (typeof e == "object" && e !== null) {
      var n = $d.get(e);
      return n !== void 0 ? n : (t = {
        value: e,
        source: t,
        stack: Xf(t)
      }, $d.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: Xf(t)
    };
  }
  var sa = [], fa = 0, Ci = null, du = 0, qt = [], Gt = 0, Jn = null, rn = 1, on = "";
  function Mn(e, t) {
    sa[fa++] = du, sa[fa++] = Ci, Ci = e, du = t;
  }
  function Jd(e, t, n) {
    qt[Gt++] = rn, qt[Gt++] = on, qt[Gt++] = Jn, Jn = e;
    var a = rn;
    e = on;
    var u = 32 - Rt(a) - 1;
    a &= ~(1 << u), n += 1;
    var r = 32 - Rt(t) + u;
    if (30 < r) {
      var f = u - u % 5;
      r = (a & (1 << f) - 1).toString(32), a >>= f, u -= f, rn = 1 << 32 - Rt(t) + u | n << u | a, on = r + e;
    } else
      rn = 1 << r | n << u | a, on = e;
  }
  function Ei(e) {
    e.return !== null && (Mn(e, 1), Jd(e, 1, 0));
  }
  function Uo(e) {
    for (; e === Ci; )
      Ci = sa[--fa], sa[fa] = null, du = sa[--fa], sa[fa] = null;
    for (; e === Jn; )
      Jn = qt[--Gt], qt[Gt] = null, on = qt[--Gt], qt[Gt] = null, rn = qt[--Gt], qt[Gt] = null;
  }
  function kd(e, t) {
    qt[Gt++] = rn, qt[Gt++] = on, qt[Gt++] = Jn, rn = t.id, on = t.overflow, Jn = e;
  }
  var Pe = null, Ue = null, me = !1, kn = null, Yt = !1, Ho = Error(c(519));
  function Pn(e) {
    var t = Error(
      c(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw gu(Bt(t, e)), Ho;
  }
  function Pd(e) {
    var t = e.stateNode, n = e.type, a = e.memoizedProps;
    switch (t[nt] = e, t[pt] = a, n) {
      case "dialog":
        ve("cancel", t), ve("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        ve("load", t);
        break;
      case "video":
      case "audio":
        for (n = 0; n < Uu.length; n++)
          ve(Uu[n], t);
        break;
      case "source":
        ve("error", t);
        break;
      case "img":
      case "image":
      case "link":
        ve("error", t), ve("load", t);
        break;
      case "details":
        ve("toggle", t);
        break;
      case "input":
        ve("invalid", t), sd(
          t,
          a.value,
          a.defaultValue,
          a.checked,
          a.defaultChecked,
          a.type,
          a.name,
          !0
        );
        break;
      case "select":
        ve("invalid", t);
        break;
      case "textarea":
        ve("invalid", t), dd(t, a.value, a.defaultValue, a.children);
    }
    n = a.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || a.suppressHydrationWarning === !0 || Sp(t.textContent, n) ? (a.popover != null && (ve("beforetoggle", t), ve("toggle", t)), a.onScroll != null && ve("scroll", t), a.onScrollEnd != null && ve("scrollend", t), a.onClick != null && (t.onclick = un), t = !0) : t = !1, t || Pn(e, !0);
  }
  function Ti(e) {
    for (Pe = e.return; Pe; )
      switch (Pe.tag) {
        case 5:
        case 31:
        case 13:
          Yt = !1;
          return;
        case 27:
        case 3:
          Yt = !0;
          return;
        default:
          Pe = Pe.return;
      }
  }
  function da(e) {
    if (e !== Pe) return !1;
    if (!me) return Ti(e), me = !0, !1;
    var t = e.tag, n;
    if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = !(n !== "form" && n !== "button") || ds(e.type, e.memoizedProps)), n = !n), n && Ue && Pn(e), Ti(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(c(317));
      Ue = Lp(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(c(317));
      Ue = Lp(e);
    } else
      t === 27 ? (t = Ue, ml(e.type) ? (e = xs, xs = null, Ue = e) : Ue = t) : Ue = Pe ? Qt(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Ml() {
    Ue = Pe = null, me = !1;
  }
  function Vo() {
    var e = kn;
    return e !== null && (St === null ? St = e : St.push.apply(
      St,
      e
    ), kn = null), e;
  }
  function gu(e) {
    kn === null ? kn = [e] : kn.push(e);
  }
  var Lo = ln(null), zl = null, zn = null;
  function Wn(e, t, n) {
    je(Lo, t._currentValue), t._currentValue = n;
  }
  function Nn(e) {
    e._currentValue = Lo.current, tt(Lo);
  }
  function Ri(e, t, n) {
    for (; e !== null; ) {
      var a = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function Bo(e, t, n, a) {
    var u = e.child;
    for (u !== null && (u.return = e); u !== null; ) {
      var r = u.dependencies;
      if (r !== null) {
        var f = u.child;
        r = r.firstContext;
        e: for (; r !== null; ) {
          var g = r;
          r = u;
          for (var S = 0; S < t.length; S++)
            if (g.context === t[S]) {
              r.lanes |= n, g = r.alternate, g !== null && (g.lanes |= n), Ri(
                r.return,
                n,
                e
              ), a || (f = null);
              break e;
            }
          r = g.next;
        }
      } else if (u.tag === 18) {
        if (f = u.return, f === null) throw Error(c(341));
        f.lanes |= n, r = f.alternate, r !== null && (r.lanes |= n), Ri(f, n, e), f = null;
      } else
        u.tag === 13 && u.memoizedState !== null && u.memoizedState.dehydrated === null ? (u.lanes |= n, f = u.alternate, f !== null && (f.lanes |= n), Ri(
          u.return,
          n,
          e
        ), f = u.child, f = f !== null ? f.sibling : null) : f = u.child;
      if (f !== null) f.return = u;
      else
        for (f = u; f !== null; ) {
          if (f === e) {
            f = null;
            break;
          }
          if (u = f.sibling, u !== null) {
            u.return = f.return, f = u;
            break;
          }
          f = f.return;
        }
      u = f;
    }
  }
  function Nl(e, t, n, a) {
    e = null;
    for (var u = t, r = !1; u !== null; ) {
      if (!r) {
        if ((u.flags & 524288) !== 0) r = !0;
        else if ((u.flags & 262144) !== 0) break;
      }
      if (u.tag === 10) {
        var f = u.alternate;
        if (f === null) throw Error(c(387));
        if (f = f.memoizedProps, f !== null) {
          var g = u.type;
          wt(u.pendingProps.value, f.value) || (e !== null ? e.push(g) : e = [g]);
        }
      } else if (u === Wu.current) {
        if (f = u.alternate, f === null) throw Error(c(387));
        f.memoizedState.memoizedState !== u.memoizedState.memoizedState && (e !== null ? e.push(Va) : e = [Va]);
      }
      u = u.return;
    }
    return e !== null && Bo(
      t,
      e,
      n,
      a
    ), t.flags |= 262144, e !== null;
  }
  function Di(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!wt(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function jl(e) {
    zl = e, zn = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function lt(e) {
    return Wd(zl, e);
  }
  function wi(e, t) {
    return zl === null && jl(e), Wd(e, t);
  }
  function Wd(e, t) {
    var n = t._currentValue;
    if (t = { context: t, memoizedValue: n, next: null }, zn === null) {
      if (e === null) throw Error(c(308));
      zn = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else zn = zn.next = t;
    return n;
  }
  var U0 = typeof AbortController < "u" ? AbortController : function() {
    var e = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(n, a) {
        e.push(a);
      }
    };
    this.abort = function() {
      t.aborted = !0, e.forEach(function(n) {
        return n();
      });
    };
  }, H0 = l.unstable_scheduleCallback, V0 = l.unstable_NormalPriority, Xe = {
    $$typeof: Ne,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function qo() {
    return {
      controller: new U0(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function mu(e) {
    e.refCount--, e.refCount === 0 && H0(V0, function() {
      e.controller.abort();
    });
  }
  function eg(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var n = e.transitionTypes;
      for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
        var a = t[e];
        n.indexOf(a) === -1 && n.push(a);
      }
    }
  }
  var pu = null;
  function L0(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var vu = null, Go = 0, Ul = 0, ga = null;
  function B0(e, t) {
    if (vu === null) {
      var n = vu = [];
      Go = 0, Ul = ls(), ga = {
        status: "pending",
        value: void 0,
        then: function(a) {
          n.push(a);
        }
      };
    }
    return Go++, t.then(tg, tg), t;
  }
  function tg() {
    if (--Go === 0 && (pu = null, vu !== null)) {
      ga !== null && (ga.status = "fulfilled");
      var e = vu;
      vu = null, Ul = 0, ga = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function q0(e, t) {
    var n = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(u) {
        n.push(u);
      }
    };
    return e.then(
      function() {
        a.status = "fulfilled", a.value = t;
        for (var u = 0; u < n.length; u++) (0, n[u])(t);
      },
      function(u) {
        for (a.status = "rejected", a.reason = u, u = 0; u < n.length; u++)
          (0, n[u])(void 0);
      }
    ), a;
  }
  var ng = ee.S;
  ee.S = function(e, t) {
    if (Km = Et(), typeof t == "object" && t !== null && typeof t.then == "function" && B0(e, t), pu !== null)
      for (var n = Ma; n !== null; )
        eg(n, pu), n = n.next;
    if (n = e.types, n !== null) {
      for (var a = Ma; a !== null; )
        eg(a, n), a = a.next;
      if (Ul !== 0) {
        a = pu, a === null && (a = pu = []);
        for (var u = 0; u < n.length; u++) {
          var r = n[u];
          a.indexOf(r) === -1 && a.push(r);
        }
      }
    }
    ng !== null && ng(e, t);
  };
  var Hl = ln(null);
  function Yo() {
    var e = Hl.current;
    return e !== null ? e : ze.pooledCache;
  }
  function Oi(e, t) {
    t === null ? je(Hl, Hl.current) : je(Hl, t.pool);
  }
  function lg() {
    var e = Yo();
    return e === null ? null : { parent: Xe._currentValue, pool: e };
  }
  var ma = Error(c(460)), Xo = Error(c(474)), Ai = Error(c(542)), Mi = { then: function() {
  } };
  function ag(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function ug(e, t, n) {
    switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(un, un), t = n), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, rg(e), e === void 0 && !("reason" in t) ? Error(c(600)) : e;
      default:
        if (typeof t.status == "string") t.then(un, un);
        else {
          if (e = ze, e !== null && 100 < e.shellSuspendCounter)
            throw Error(c(482));
          e = t, e.status = "pending", e.then(
            function(a) {
              if (t.status === "pending") {
                var u = t;
                u.status = "fulfilled", u.value = a;
              }
            },
            function(a) {
              if (t.status === "pending") {
                var u = t;
                u.status = "rejected", u.reason = a;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw e = t.reason, rg(e), e;
        }
        throw Ll = t, ma;
    }
  }
  function Vl(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (n) {
      throw n !== null && typeof n == "object" && typeof n.then == "function" ? (Ll = n, ma) : n;
    }
  }
  var Ll = null;
  function ig() {
    if (Ll === null) throw Error(c(459));
    var e = Ll;
    return Ll = null, e;
  }
  function rg(e) {
    if (e === ma || e === Ai)
      throw Error(c(483));
  }
  var pa = null, hu = 0;
  function zi(e) {
    var t = hu;
    return hu += 1, pa === null && (pa = []), ug(pa, e, t);
  }
  function el(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function Ni(e, t) {
    throw t.$$typeof === $ ? Error(c(525)) : (e = Object.prototype.toString.call(t), Error(
      c(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function og(e) {
    function t(w, C) {
      if (e) {
        var A = w.deletions;
        A === null ? (w.deletions = [C], w.flags |= 16) : A.push(C);
      }
    }
    function n(w, C) {
      if (!e) return null;
      for (; C !== null; )
        t(w, C), C = C.sibling;
      return null;
    }
    function a(w) {
      for (var C = /* @__PURE__ */ new Map(); w !== null; )
        w.key === null ? C.set(w.index, w) : C.set(w.key, w), w = w.sibling;
      return C;
    }
    function u(w, C) {
      return w = An(w, C), w.index = 0, w.sibling = null, w;
    }
    function r(w, C, A) {
      return w.index = A, e ? (A = w.alternate, A !== null ? (A = A.index, A < C ? (w.flags |= 2, C) : A) : (w.flags |= 134217730, C)) : (w.flags |= 1048576, C);
    }
    function f(w) {
      return e && w.alternate === null && (w.flags |= 134217730), w;
    }
    function g(w, C, A, H) {
      return C === null || C.tag !== 6 ? (C = No(A, w.mode, H), C.return = w, C) : (C = u(C, A), C.return = w, C);
    }
    function S(w, C, A, H) {
      var k = A.type;
      return k === Ee ? (w = z(
        w,
        C,
        A.props.children,
        H,
        A.key
      ), el(w, A), w) : C !== null && (C.elementType === k || typeof k == "object" && k !== null && k.$$typeof === fe && Vl(k) === C.type) ? (C = u(C, A.props), el(C, A), C.return = w, C) : (C = _i(
        A.type,
        A.key,
        A.props,
        null,
        w.mode,
        H
      ), el(C, A), C.return = w, C);
    }
    function O(w, C, A, H) {
      return C === null || C.tag !== 4 || C.stateNode.containerInfo !== A.containerInfo || C.stateNode.implementation !== A.implementation ? (C = jo(A, w.mode, H), C.return = w, C) : (C = u(C, A.children || []), C.return = w, C);
    }
    function z(w, C, A, H, k) {
      return C === null || C.tag !== 7 ? (C = Al(
        A,
        w.mode,
        H,
        k
      ), C.return = w, C) : (C = u(C, A), C.return = w, C);
    }
    function L(w, C, A) {
      if (typeof C == "string" && C !== "" || typeof C == "number" || typeof C == "bigint")
        return C = No(
          "" + C,
          w.mode,
          A
        ), C.return = w, C;
      if (typeof C == "object" && C !== null) {
        switch (C.$$typeof) {
          case se:
            return A = _i(
              C.type,
              C.key,
              C.props,
              null,
              w.mode,
              A
            ), el(A, C), A.return = w, A;
          case be:
            return C = jo(
              C,
              w.mode,
              A
            ), C.return = w, C;
          case fe:
            return C = Vl(C), L(w, C, A);
        }
        if (Te(C) || le(C))
          return C = Al(
            C,
            w.mode,
            A,
            null
          ), C.return = w, C;
        if (typeof C.then == "function")
          return L(w, zi(C), A);
        if (C.$$typeof === Ne)
          return L(
            w,
            wi(w, C),
            A
          );
        Ni(w, C);
      }
      return null;
    }
    function D(w, C, A, H) {
      var k = C !== null ? C.key : null;
      if (typeof A == "string" && A !== "" || typeof A == "number" || typeof A == "bigint")
        return k !== null ? null : g(w, C, "" + A, H);
      if (typeof A == "object" && A !== null) {
        switch (A.$$typeof) {
          case se:
            return A.key === k ? S(w, C, A, H) : null;
          case be:
            return A.key === k ? O(w, C, A, H) : null;
          case fe:
            return A = Vl(A), D(w, C, A, H);
        }
        if (Te(A) || le(A))
          return k !== null ? null : z(w, C, A, H, null);
        if (typeof A.then == "function")
          return D(
            w,
            C,
            zi(A),
            H
          );
        if (A.$$typeof === Ne)
          return D(
            w,
            C,
            wi(w, A),
            H
          );
        Ni(w, A);
      }
      return null;
    }
    function M(w, C, A, H, k) {
      if (typeof H == "string" && H !== "" || typeof H == "number" || typeof H == "bigint")
        return w = w.get(A) || null, g(C, w, "" + H, k);
      if (typeof H == "object" && H !== null) {
        switch (H.$$typeof) {
          case se:
            return w = w.get(
              H.key === null ? A : H.key
            ) || null, S(C, w, H, k);
          case be:
            return w = w.get(
              H.key === null ? A : H.key
            ) || null, O(C, w, H, k);
          case fe:
            return H = Vl(H), M(
              w,
              C,
              A,
              H,
              k
            );
        }
        if (Te(H) || le(H))
          return w = w.get(A) || null, z(C, w, H, k, null);
        if (typeof H.then == "function")
          return M(
            w,
            C,
            A,
            zi(H),
            k
          );
        if (H.$$typeof === Ne)
          return M(
            w,
            C,
            A,
            wi(C, H),
            k
          );
        Ni(C, H);
      }
      return null;
    }
    function Z(w, C, A, H) {
      for (var k = null, ye = null, te = C, ae = C = 0, Ie = null; te !== null && ae < A.length; ae++) {
        te.index > ae ? (Ie = te, te = null) : Ie = te.sibling;
        var Se = D(
          w,
          te,
          A[ae],
          H
        );
        if (Se === null) {
          te === null && (te = Ie);
          break;
        }
        e && te && Se.alternate === null && t(w, te), C = r(Se, C, ae), ye === null ? k = Se : ye.sibling = Se, ye = Se, te = Ie;
      }
      if (ae === A.length)
        return n(w, te), me && Mn(w, ae), k;
      if (te === null) {
        for (; ae < A.length; ae++)
          te = L(w, A[ae], H), te !== null && (C = r(
            te,
            C,
            ae
          ), ye === null ? k = te : ye.sibling = te, ye = te);
        return me && Mn(w, ae), k;
      }
      for (te = a(te); ae < A.length; ae++)
        Ie = M(
          te,
          w,
          ae,
          A[ae],
          H
        ), Ie !== null && (e && (Se = Ie.alternate, Se !== null && te.delete(Se.key === null ? ae : Se.key)), C = r(
          Ie,
          C,
          ae
        ), ye === null ? k = Ie : ye.sibling = Ie, ye = Ie);
      return e && te.forEach(function(Sl) {
        return t(w, Sl);
      }), me && Mn(w, ae), k;
    }
    function P(w, C, A, H) {
      if (A == null) throw Error(c(151));
      for (var k = null, ye = null, te = C, ae = C = 0, Ie = null, Se = A.next(); te !== null && !Se.done; ae++, Se = A.next()) {
        te.index > ae ? (Ie = te, te = null) : Ie = te.sibling;
        var Sl = D(w, te, Se.value, H);
        if (Sl === null) {
          te === null && (te = Ie);
          break;
        }
        e && te && Sl.alternate === null && t(w, te), C = r(Sl, C, ae), ye === null ? k = Sl : ye.sibling = Sl, ye = Sl, te = Ie;
      }
      if (Se.done)
        return n(w, te), me && Mn(w, ae), k;
      if (te === null) {
        for (; !Se.done; ae++, Se = A.next())
          Se = L(w, Se.value, H), Se !== null && (C = r(Se, C, ae), ye === null ? k = Se : ye.sibling = Se, ye = Se);
        return me && Mn(w, ae), k;
      }
      for (te = a(te); !Se.done; ae++, Se = A.next())
        Se = M(te, w, ae, Se.value, H), Se !== null && (e && (Ie = Se.alternate, Ie !== null && te.delete(
          Ie.key === null ? ae : Ie.key
        )), C = r(Se, C, ae), ye === null ? k = Se : ye.sibling = Se, ye = Se);
      return e && te.forEach(function(b1) {
        return t(w, b1);
      }), me && Mn(w, ae), k;
    }
    function ge(w, C, A, H) {
      if (typeof A == "object" && A !== null && A.type === Ee && A.key === null && A.props.ref === void 0 && (A = A.props.children), typeof A == "object" && A !== null) {
        switch (A.$$typeof) {
          case se:
            e: {
              for (var k = A.key; C !== null; ) {
                if (C.key === k) {
                  if (k = A.type, k === Ee) {
                    if (C.tag === 7) {
                      n(
                        w,
                        C.sibling
                      ), H = u(
                        C,
                        A.props.children
                      ), el(H, A), H.return = w, w = H;
                      break e;
                    }
                  } else if (C.elementType === k || typeof k == "object" && k !== null && k.$$typeof === fe && Vl(k) === C.type) {
                    n(
                      w,
                      C.sibling
                    ), H = u(C, A.props), el(H, A), H.return = w, w = H;
                    break e;
                  }
                  n(w, C);
                  break;
                } else t(w, C);
                C = C.sibling;
              }
              A.type === Ee ? (H = Al(
                A.props.children,
                w.mode,
                H,
                A.key
              ), el(H, A), H.return = w, w = H) : (H = _i(
                A.type,
                A.key,
                A.props,
                null,
                w.mode,
                H
              ), el(H, A), H.return = w, w = H);
            }
            return f(w);
          case be:
            e: {
              for (k = A.key; C !== null; ) {
                if (C.key === k)
                  if (C.tag === 4 && C.stateNode.containerInfo === A.containerInfo && C.stateNode.implementation === A.implementation) {
                    n(
                      w,
                      C.sibling
                    ), H = u(C, A.children || []), H.return = w, w = H;
                    break e;
                  } else {
                    n(w, C);
                    break;
                  }
                else t(w, C);
                C = C.sibling;
              }
              H = jo(A, w.mode, H), H.return = w, w = H;
            }
            return f(w);
          case fe:
            return A = Vl(A), ge(
              w,
              C,
              A,
              H
            );
        }
        if (Te(A))
          return Z(
            w,
            C,
            A,
            H
          );
        if (le(A)) {
          if (k = le(A), typeof k != "function") throw Error(c(150));
          return A = k.call(A), P(
            w,
            C,
            A,
            H
          );
        }
        if (typeof A.then == "function")
          return ge(
            w,
            C,
            zi(A),
            H
          );
        if (A.$$typeof === Ne)
          return ge(
            w,
            C,
            wi(w, A),
            H
          );
        Ni(w, A);
      }
      return typeof A == "string" && A !== "" || typeof A == "number" || typeof A == "bigint" ? (A = "" + A, C !== null && C.tag === 6 ? (n(w, C.sibling), H = u(C, A), H.return = w, w = H) : (n(w, C), H = No(A, w.mode, H), H.return = w, w = H), f(w)) : n(w, C);
    }
    return function(w, C, A, H) {
      try {
        hu = 0;
        var k = ge(
          w,
          C,
          A,
          H
        );
        return pa = null, k;
      } catch (te) {
        if (te === ma || te === Ai) throw te;
        var ye = vt(29, te, null, w.mode);
        return ye.lanes = H, ye.return = w, ye;
      } finally {
      }
    };
  }
  var Bl = og(!0), cg = og(!1), tl = !1;
  function Qo(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Zo(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function nl(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function ll(e, t, n) {
    var a = e.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (Re & 2) !== 0) {
      var u = a.pending;
      return u === null ? t.next = t : (t.next = u.next, u.next = t), a.pending = t, t = xi(e), Id(e, null, n), t;
    }
    return bi(e, a, t, n), xi(e);
  }
  function yu(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194048) !== 0)) {
      var a = t.lanes;
      a &= e.pendingLanes, n |= a, t.lanes = n, Jf(e, n);
    }
  }
  function Io(e, t) {
    var n = e.updateQueue, a = e.alternate;
    if (a !== null && (a = a.updateQueue, n === a)) {
      var u = null, r = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var f = {
            lane: n.lane,
            tag: n.tag,
            payload: n.payload,
            callback: null,
            next: null
          };
          r === null ? u = r = f : r = r.next = f, n = n.next;
        } while (n !== null);
        r === null ? u = r = t : r = r.next = t;
      } else u = r = t;
      n = {
        baseState: a.baseState,
        firstBaseUpdate: u,
        lastBaseUpdate: r,
        shared: a.shared,
        callbacks: a.callbacks
      }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  var Fo = !1;
  function Su() {
    if (Fo) {
      var e = ga;
      if (e !== null) throw e;
    }
  }
  function bu(e, t, n, a) {
    Fo = !1;
    var u = e.updateQueue;
    tl = !1;
    var r = u.firstBaseUpdate, f = u.lastBaseUpdate, g = u.shared.pending;
    if (g !== null) {
      u.shared.pending = null;
      var S = g, O = S.next;
      S.next = null, f === null ? r = O : f.next = O, f = S;
      var z = e.alternate;
      z !== null && (z = z.updateQueue, g = z.lastBaseUpdate, g !== f && (g === null ? z.firstBaseUpdate = O : g.next = O, z.lastBaseUpdate = S));
    }
    if (r !== null) {
      var L = u.baseState;
      f = 0, z = O = S = null, g = r;
      do {
        var D = g.lane & -536870913, M = D !== g.lane;
        if (M ? (he & D) === D : (a & D) === D) {
          D !== 0 && D === Ul && (Fo = !0), z !== null && (z = z.next = {
            lane: 0,
            tag: g.tag,
            payload: g.payload,
            callback: null,
            next: null
          });
          e: {
            var Z = e, P = g;
            D = t;
            var ge = n;
            switch (P.tag) {
              case 1:
                if (Z = P.payload, typeof Z == "function") {
                  L = Z.call(ge, L, D);
                  break e;
                }
                L = Z;
                break e;
              case 3:
                Z.flags = Z.flags & -65537 | 128;
              case 0:
                if (Z = P.payload, D = typeof Z == "function" ? Z.call(ge, L, D) : Z, D == null) break e;
                L = Y({}, L, D);
                break e;
              case 2:
                tl = !0;
            }
          }
          D = g.callback, D !== null && (e.flags |= 64, M && (e.flags |= 8192), M = u.callbacks, M === null ? u.callbacks = [D] : M.push(D));
        } else
          M = {
            lane: D,
            tag: g.tag,
            payload: g.payload,
            callback: g.callback,
            next: null
          }, z === null ? (O = z = M, S = L) : z = z.next = M, f |= D;
        if (g = g.next, g === null) {
          if (g = u.shared.pending, g === null)
            break;
          M = g, g = M.next, M.next = null, u.lastBaseUpdate = M, u.shared.pending = null;
        }
      } while (!0);
      z === null && (S = L), u.baseState = S, u.firstBaseUpdate = O, u.lastBaseUpdate = z, r === null && (u.shared.lanes = 0), sl |= f, e.lanes = f, e.memoizedState = L;
    }
  }
  function sg(e, t) {
    if (typeof e != "function")
      throw Error(c(191, e));
    e.call(t);
  }
  function fg(e, t) {
    var n = e.callbacks;
    if (n !== null)
      for (e.callbacks = null, e = 0; e < n.length; e++)
        sg(n[e], t);
  }
  var al = ln(null), ji = ln(0);
  function dg(e, t) {
    e = Ln, je(ji, e), je(al, t), Ln = e | t.baseLanes;
  }
  function Ko() {
    je(ji, Ln), je(al, al.current);
  }
  function $o() {
    Ln = ji.current, tt(al), tt(ji);
  }
  var at = ln(null), ct = null;
  function ul(e) {
    var t = e.alternate;
    je(ut, ut.current & 1), je(at, e), ct === null && (t === null || al.current !== null || t.memoizedState !== null) && (ct = e);
  }
  function Jo(e) {
    je(ut, ut.current), je(at, e), ct === null && (ct = e);
  }
  function gg(e) {
    e.tag === 22 ? (je(ut, ut.current), je(at, e), ct === null && (ct = e)) : il();
  }
  function il() {
    je(ut, ut.current), je(at, at.current);
  }
  function Ot(e) {
    tt(at), ct === e && (ct = null), tt(ut);
  }
  var ut = ln(0);
  function xu(e, t) {
    je(at, at.current), je(ut, t);
  }
  function ko(e) {
    tt(ut), tt(at), ct === e && (ct = null);
  }
  function Ui(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var n = t.memoizedState;
        if (n !== null && (n = n.dehydrated, n === null || Ss(n) || bs(n)))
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
  var jn = 0, de = null, Me = null, Qe = null, Hi = !1, va = !1, ql = !1, Vi = 0, _u = 0, ha = null, G0 = 0;
  function Be() {
    throw Error(c(321));
  }
  function Po(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
      if (!wt(e[n], t[n])) return !1;
    return !0;
  }
  function Wo(e, t, n, a, u, r) {
    return jn = r, de = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, ee.H = e === null || e.memoizedState === null ? Jg : kg, ql = !1, r = n(a, u), ql = !1, va && (r = pg(
      t,
      n,
      a,
      u
    )), mg(e), r;
  }
  function mg(e) {
    ee.H = Qi;
    var t = Me !== null && Me.next !== null;
    if (jn = 0, Qe = Me = de = null, Hi = !1, _u = 0, ha = null, t) throw Error(c(300));
    e === null || Ze || (e = e.dependencies, e !== null && Di(e) && (Ze = !0));
  }
  function pg(e, t, n, a) {
    de = e;
    var u = 0;
    do {
      if (va && (ha = null), _u = 0, va = !1, 25 <= u) throw Error(c(301));
      if (u += 1, Qe = Me = null, e.updateQueue != null) {
        var r = e.updateQueue;
        r.lastEffect = null, r.events = null, r.stores = null, r.memoCache != null && (r.memoCache.index = 0);
      }
      ee.H = $0, r = t(n, a);
    } while (va);
    return r;
  }
  function Y0() {
    var e = ee.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? Cu(t) : t, e = e.useState()[0], (Me !== null ? Me.memoizedState : null) !== e && (de.flags |= 1024), t;
  }
  function ec() {
    var e = Vi !== 0;
    return Vi = 0, e;
  }
  function tc(e, t, n) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
  }
  function nc(e) {
    if (Hi) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      Hi = !1;
    }
    jn = 0, Qe = Me = de = null, va = !1, _u = Vi = 0, ha = null;
  }
  function dt() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Qe === null ? de.memoizedState = Qe = e : Qe = Qe.next = e, Qe;
  }
  function Ye() {
    if (Me === null) {
      var e = de.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Me.next;
    var t = Qe === null ? de.memoizedState : Qe.next;
    if (t !== null)
      Qe = t, Me = e;
    else {
      if (e === null)
        throw de.alternate === null ? Error(c(467)) : Error(c(310));
      Me = e, e = {
        memoizedState: Me.memoizedState,
        baseState: Me.baseState,
        baseQueue: Me.baseQueue,
        queue: Me.queue,
        next: null
      }, Qe === null ? de.memoizedState = Qe = e : Qe = Qe.next = e;
    }
    return Qe;
  }
  function Li() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Cu(e) {
    var t = _u;
    return _u += 1, ha === null && (ha = []), e = ug(ha, e, t), t = de, (Qe === null ? t.memoizedState : Qe.next) === null && (t = t.alternate, ee.H = t === null || t.memoizedState === null ? Jg : kg), e;
  }
  function Bi(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return Cu(e);
      if (e.$$typeof === X) return;
      if (e.$$typeof === Ne) return lt(e);
    }
    throw Error(c(438, String(e)));
  }
  function lc(e) {
    var t = null, n = de.updateQueue;
    if (n !== null && (t = n.memoCache), t == null) {
      var a = de.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (t = {
        data: a.data.map(function(u) {
          return u.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), n === null && (n = Li(), de.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0)
      for (n = t.data[t.index] = Array(e), a = 0; a < e; a++)
        n[a] = Cl;
    return t.index++, n;
  }
  function Un(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function qi(e) {
    var t = Ye();
    return ac(t, Me, e);
  }
  function ac(e, t, n) {
    var a = e.queue;
    if (a === null) throw Error(c(311));
    a.lastRenderedReducer = n;
    var u = e.baseQueue, r = a.pending;
    if (r !== null) {
      if (u !== null) {
        var f = u.next;
        u.next = r.next, r.next = f;
      }
      t.baseQueue = u = r, a.pending = null;
    }
    if (r = e.baseState, u === null) e.memoizedState = r;
    else {
      t = u.next;
      var g = f = null, S = null, O = t, z = !1;
      do {
        var L = O.lane & -536870913;
        if (L !== O.lane ? (he & L) === L : (jn & L) === L) {
          var D = O.revertLane;
          if (D === 0)
            S !== null && (S = S.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: O.action,
              hasEagerState: O.hasEagerState,
              eagerState: O.eagerState,
              next: null
            }), L === Ul && (z = !0);
          else if ((jn & D) === D) {
            O = O.next, D === Ul && (z = !0);
            continue;
          } else
            L = {
              lane: 0,
              revertLane: O.revertLane,
              gesture: null,
              action: O.action,
              hasEagerState: O.hasEagerState,
              eagerState: O.eagerState,
              next: null
            }, S === null ? (g = S = L, f = r) : S = S.next = L, de.lanes |= D, sl |= D;
          L = O.action, ql && n(r, L), r = O.hasEagerState ? O.eagerState : n(r, L);
        } else
          D = {
            lane: L,
            revertLane: O.revertLane,
            gesture: O.gesture,
            action: O.action,
            hasEagerState: O.hasEagerState,
            eagerState: O.eagerState,
            next: null
          }, S === null ? (g = S = D, f = r) : S = S.next = D, de.lanes |= L, sl |= L;
        O = O.next;
      } while (O !== null && O !== t);
      if (S === null ? f = r : S.next = g, !wt(r, e.memoizedState) && (Ze = !0, z && (n = ga, n !== null)))
        throw n;
      e.memoizedState = r, e.baseState = f, e.baseQueue = S, a.lastRenderedState = r;
    }
    return u === null && (a.lanes = 0), [e.memoizedState, a.dispatch];
  }
  function uc(e) {
    var t = Ye(), n = t.queue;
    if (n === null) throw Error(c(311));
    n.lastRenderedReducer = e;
    var a = n.dispatch, u = n.pending, r = t.memoizedState;
    if (u !== null) {
      n.pending = null;
      var f = u = u.next;
      do
        r = e(r, f.action), f = f.next;
      while (f !== u);
      wt(r, t.memoizedState) || (Ze = !0), t.memoizedState = r, t.baseQueue === null && (t.baseState = r), n.lastRenderedState = r;
    }
    return [r, a];
  }
  function vg(e, t, n) {
    var a = de, u = Ye(), r = me;
    if (r) {
      if (n === void 0) throw Error(c(407));
      n = n();
    } else n = t();
    var f = !wt(
      (Me || u).memoizedState,
      n
    );
    if (f && (u.memoizedState = n, Ze = !0), u = u.queue, oc(Sg.bind(null, a, u, e), [
      e
    ]), e = u.getSnapshot !== t || f || Qe !== null && (Qe.memoizedState.tag & 1) !== 0, ya(
      e ? 9 : 8,
      { destroy: void 0 },
      yg.bind(null, a, u, n, t),
      null
    ), e) {
      if (a.flags |= 2048, ze === null) throw Error(c(349));
      r || (jn & 127) !== 0 || hg(a, t, n);
    }
    return n;
  }
  function hg(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = de.updateQueue, t === null ? (t = Li(), de.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function yg(e, t, n, a) {
    t.value = n, t.getSnapshot = a, bg(t) && xg(e);
  }
  function Sg(e, t, n) {
    return n(function() {
      bg(t) && xg(e);
    });
  }
  function bg(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !wt(e, n);
    } catch {
      return !0;
    }
  }
  function xg(e) {
    var t = Ol(e, 2);
    t !== null && bt(t, e, 2);
  }
  function ic(e) {
    var t = dt();
    if (typeof e == "function") {
      var n = e;
      if (e = n(), ql) {
        Fn(!0);
        try {
          n();
        } finally {
          Fn(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Un,
      lastRenderedState: e
    }, t;
  }
  function _g(e, t, n, a) {
    return e.baseState = n, ac(
      e,
      Me,
      typeof a == "function" ? a : Un
    );
  }
  function X0(e, t, n, a, u) {
    if (Xi(e)) throw Error(c(485));
    if (e = t.action, e !== null) {
      var r = {
        payload: u,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(f) {
          r.listeners.push(f);
        }
      };
      ee.T !== null ? n(!0) : r.isTransition = !1, a(r), n = t.pending, n === null ? (r.next = t.pending = r, Cg(t, r)) : (r.next = n.next, t.pending = n.next = r);
    }
  }
  function Cg(e, t) {
    var n = t.action, a = t.payload, u = e.state;
    if (t.isTransition) {
      var r = ee.T, f = {};
      f.types = r !== null ? r.types : null, ee.T = f;
      try {
        var g = n(u, a), S = ee.S;
        S !== null && S(f, g), Eg(e, t, g);
      } catch (O) {
        rc(e, t, O);
      } finally {
        r !== null && f.types !== null && (r.types = f.types), ee.T = r;
      }
    } else
      try {
        r = n(u, a), Eg(e, t, r);
      } catch (O) {
        rc(e, t, O);
      }
  }
  function Eg(e, t, n) {
    n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(
      function(a) {
        Tg(e, t, a);
      },
      function(a) {
        return rc(e, t, a);
      }
    ) : Tg(e, t, n);
  }
  function Tg(e, t, n) {
    t.status = "fulfilled", t.value = n, Rg(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, Cg(e, n)));
  }
  function rc(e, t, n) {
    var a = e.pending;
    if (e.pending = null, a !== null) {
      a = a.next;
      do
        t.status = "rejected", t.reason = n, Rg(t), t = t.next;
      while (t !== a);
    }
    e.action = null;
  }
  function Rg(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function Dg(e, t) {
    return t;
  }
  function wg(e, t) {
    if (me) {
      var n = ze.formState;
      if (n !== null) {
        e: {
          var a = de;
          if (me) {
            if (Ue) {
              t: {
                for (var u = Ue, r = Yt; u.nodeType !== 8; ) {
                  if (!r) {
                    u = null;
                    break t;
                  }
                  if (u = Qt(
                    u.nextSibling
                  ), u === null) {
                    u = null;
                    break t;
                  }
                }
                r = u.data, u = r === "F!" || r === "F" ? u : null;
              }
              if (u) {
                Ue = Qt(
                  u.nextSibling
                ), a = u.data === "F!";
                break e;
              }
            }
            Pn(a);
          }
          a = !1;
        }
        a && (t = n[0]);
      }
    }
    return n = dt(), n.memoizedState = n.baseState = t, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Dg,
      lastRenderedState: t
    }, n.queue = a, n = Fg.bind(
      null,
      de,
      a
    ), a.dispatch = n, a = ic(!1), r = gc.bind(
      null,
      de,
      !1,
      a.queue
    ), a = dt(), u = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, a.queue = u, n = X0.bind(
      null,
      de,
      u,
      r,
      n
    ), u.dispatch = n, a.memoizedState = e, [t, n, !1];
  }
  function Og(e) {
    var t = Ye();
    return Ag(t, Me, e);
  }
  function Ag(e, t, n) {
    if (t = ac(
      e,
      t,
      Dg
    )[0], e = qi(Un)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = Cu(t);
      } catch (f) {
        throw f === ma ? Ai : f;
      }
    else a = t;
    t = Ye();
    var u = t.queue, r = u.dispatch;
    return n !== t.memoizedState && (de.flags |= 2048, ya(
      9,
      { destroy: void 0 },
      Q0.bind(null, u, n),
      null
    )), [a, r, e];
  }
  function Q0(e, t) {
    e.action = t;
  }
  function Mg(e) {
    var t = Ye(), n = Me;
    if (n !== null)
      return Ag(t, n, e);
    Ye(), t = t.memoizedState, n = Ye();
    var a = n.queue.dispatch;
    return n.memoizedState = e, [t, a, !1];
  }
  function ya(e, t, n, a) {
    return e = { tag: e, create: n, deps: a, inst: t, next: null }, t = de.updateQueue, t === null && (t = Li(), de.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (a = n.next, n.next = e, e.next = a, t.lastEffect = e), e;
  }
  function zg() {
    return Ye().memoizedState;
  }
  function Gi(e, t, n, a) {
    var u = dt();
    de.flags |= e, u.memoizedState = ya(
      1 | t,
      { destroy: void 0 },
      n,
      a === void 0 ? null : a
    );
  }
  function Yi(e, t, n, a) {
    var u = Ye();
    a = a === void 0 ? null : a;
    var r = u.memoizedState.inst;
    Me !== null && a !== null && Po(a, Me.memoizedState.deps) ? u.memoizedState = ya(t, r, n, a) : (de.flags |= e, u.memoizedState = ya(
      1 | t,
      r,
      n,
      a
    ));
  }
  function Ng(e, t) {
    Gi(8390656, 8, e, t);
  }
  function oc(e, t) {
    Yi(2048, 8, e, t);
  }
  function Z0(e) {
    de.flags |= 4;
    var t = de.updateQueue;
    if (t === null)
      t = Li(), de.updateQueue = t, t.events = [e];
    else {
      var n = t.events;
      n === null ? t.events = [e] : n.push(e);
    }
  }
  function jg(e) {
    var t = Ye().memoizedState;
    return Z0({ ref: t, nextImpl: e }), function() {
      if ((Re & 2) !== 0) throw Error(c(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function Ug(e, t) {
    return Yi(4, 2, e, t);
  }
  function Hg(e, t) {
    return Yi(4, 4, e, t);
  }
  function Vg(e, t) {
    if (typeof t == "function") {
      e = e();
      var n = t(e);
      return function() {
        typeof n == "function" ? n() : t(null);
      };
    }
    if (t != null)
      return e = e(), t.current = e, function() {
        t.current = null;
      };
  }
  function Lg(e, t, n) {
    n = n != null ? n.concat([e]) : null, Yi(4, 4, Vg.bind(null, t, e), n);
  }
  function cc() {
  }
  function Bg(e, t) {
    var n = Ye();
    t = t === void 0 ? null : t;
    var a = n.memoizedState;
    return t !== null && Po(t, a[1]) ? a[0] : (n.memoizedState = [e, t], e);
  }
  function qg(e, t) {
    var n = Ye();
    t = t === void 0 ? null : t;
    var a = n.memoizedState;
    if (t !== null && Po(t, a[1]))
      return a[0];
    if (a = e(), ql) {
      Fn(!0);
      try {
        e();
      } finally {
        Fn(!1);
      }
    }
    return n.memoizedState = [a, t], a;
  }
  function sc(e, t, n) {
    return n === void 0 || (jn & 1073741824) !== 0 && (he & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = n, e = Jm(), de.lanes |= e, sl |= e, n);
  }
  function Gg(e, t, n, a) {
    return wt(n, t) ? n : al.current !== null ? (e = sc(e, n, a), wt(e, t) || (Ze = !0), e) : (jn & 106) === 0 || (jn & 1073741824) !== 0 && (he & 261930) === 0 ? (Ze = !0, e.memoizedState = n) : (e = Jm(), de.lanes |= e, sl |= e, t);
  }
  function Yg(e, t, n, a, u) {
    var r = re.p;
    re.p = r !== 0 && 8 > r ? r : 8;
    var f = ee.T, g = {};
    g.types = f !== null ? f.types : null, ee.T = g, gc(e, !1, t, n);
    try {
      var S = u(), O = ee.S;
      if (O !== null && O(g, S), S !== null && typeof S == "object" && typeof S.then == "function") {
        var z = q0(
          S,
          a
        );
        Eu(
          e,
          t,
          z,
          Nt(e)
        );
      } else
        Eu(
          e,
          t,
          a,
          Nt(e)
        );
    } catch (L) {
      Eu(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: L },
        Nt()
      );
    } finally {
      re.p = r, f !== null && g.types !== null && (f.types = g.types), ee.T = f;
    }
  }
  function I0() {
  }
  function fc(e, t, n, a) {
    if (e.tag !== 5) throw Error(c(476));
    var u = Xg(e).queue;
    Yg(
      e,
      u,
      t,
      En,
      n === null ? I0 : function() {
        return Qg(e), n(a);
      }
    );
  }
  function Xg(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: En,
      baseState: En,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Un,
        lastRenderedState: En
      },
      next: null
    };
    var n = {};
    return t.next = {
      memoizedState: n,
      baseState: n,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Un,
        lastRenderedState: n
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function Qg(e) {
    var t = Xg(e);
    t.next === null && (t = e.alternate.memoizedState), Eu(
      e,
      t.next.queue,
      {},
      Nt()
    );
  }
  function dc() {
    return lt(Va);
  }
  function Zg() {
    return Ye().memoizedState;
  }
  function Ig() {
    return Ye().memoizedState;
  }
  function F0(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var n = Nt();
          e = nl(n);
          var a = ll(t, e, n);
          a !== null && (bt(a, t, n), yu(a, t, n)), t = { cache: qo() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function K0(e, t, n) {
    var a = Nt();
    n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Xi(e) ? Kg(t, n) : (n = Mo(e, t, n, a), n !== null && (bt(n, e, a), $g(n, t, a)));
  }
  function Fg(e, t, n) {
    var a = Nt();
    Eu(e, t, n, a);
  }
  function Eu(e, t, n, a) {
    var u = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Xi(e)) Kg(t, u);
    else {
      var r = e.alternate;
      if (e.lanes === 0 && (r === null || r.lanes === 0) && (r = t.lastRenderedReducer, r !== null))
        try {
          var f = t.lastRenderedState, g = r(f, n);
          if (u.hasEagerState = !0, u.eagerState = g, wt(g, f))
            return bi(e, t, u, 0), ze === null && Si(), !1;
        } catch {
        } finally {
        }
      if (n = Mo(e, t, u, a), n !== null)
        return bt(n, e, a), $g(n, t, a), !0;
    }
    return !1;
  }
  function gc(e, t, n, a) {
    if (a = {
      lane: 2,
      revertLane: ls(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Xi(e)) {
      if (t) throw Error(c(479));
    } else
      t = Mo(
        e,
        n,
        a,
        2
      ), t !== null && bt(t, e, 2);
  }
  function Xi(e) {
    var t = e.alternate;
    return e === de || t !== null && t === de;
  }
  function Kg(e, t) {
    va = Hi = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function $g(e, t, n) {
    if ((n & 4194048) !== 0) {
      var a = t.lanes;
      a &= e.pendingLanes, n |= a, t.lanes = n, Jf(e, n);
    }
  }
  var Qi = {
    readContext: lt,
    use: Bi,
    useCallback: Be,
    useContext: Be,
    useEffect: Be,
    useImperativeHandle: Be,
    useLayoutEffect: Be,
    useInsertionEffect: Be,
    useMemo: Be,
    useReducer: Be,
    useRef: Be,
    useState: Be,
    useDebugValue: Be,
    useDeferredValue: Be,
    useTransition: Be,
    useSyncExternalStore: Be,
    useId: Be,
    useHostTransitionStatus: Be,
    useFormState: Be,
    useActionState: Be,
    useOptimistic: Be,
    useMemoCache: Be,
    useCacheRefresh: Be,
    useEffectEvent: Be
  }, Jg = {
    readContext: lt,
    use: Bi,
    useCallback: function(e, t) {
      return dt().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: lt,
    useEffect: Ng,
    useImperativeHandle: function(e, t, n) {
      n = n != null ? n.concat([e]) : null, Gi(
        4194308,
        4,
        Vg.bind(null, t, e),
        n
      );
    },
    useLayoutEffect: function(e, t) {
      return Gi(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      Gi(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var n = dt();
      t = t === void 0 ? null : t;
      var a = e();
      if (ql) {
        Fn(!0);
        try {
          e();
        } finally {
          Fn(!1);
        }
      }
      return n.memoizedState = [a, t], a;
    },
    useReducer: function(e, t, n) {
      var a = dt();
      if (n !== void 0) {
        var u = n(t);
        if (ql) {
          Fn(!0);
          try {
            n(t);
          } finally {
            Fn(!1);
          }
        }
      } else u = t;
      return a.memoizedState = a.baseState = u, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: u
      }, a.queue = e, e = e.dispatch = K0.bind(
        null,
        de,
        e
      ), [a.memoizedState, e];
    },
    useRef: function(e) {
      var t = dt();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = ic(e);
      var t = e.queue, n = Fg.bind(null, de, t);
      return t.dispatch = n, [e.memoizedState, n];
    },
    useDebugValue: cc,
    useDeferredValue: function(e, t) {
      var n = dt();
      return sc(n, e, t);
    },
    useTransition: function() {
      var e = ic(!1);
      return e = Yg.bind(
        null,
        de,
        e.queue,
        !0,
        !1
      ), dt().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, n) {
      var a = de, u = dt();
      if (me) {
        if (n === void 0)
          throw Error(c(407));
        n = n();
      } else {
        if (n = t(), ze === null)
          throw Error(c(349));
        (he & 127) !== 0 || hg(a, t, n);
      }
      u.memoizedState = n;
      var r = { value: n, getSnapshot: t };
      return u.queue = r, Ng(Sg.bind(null, a, r, e), [
        e
      ]), a.flags |= 2048, ya(
        9,
        { destroy: void 0 },
        yg.bind(
          null,
          a,
          r,
          n,
          t
        ),
        null
      ), n;
    },
    useId: function() {
      var e = dt(), t = ze.identifierPrefix;
      if (me) {
        var n = on, a = rn;
        n = (a & ~(1 << 32 - Rt(a) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = Vi++, 0 < n && (t += "H" + n.toString(32)), t += "_";
      } else
        n = G0++, t = "_" + t + "r_" + n.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: dc,
    useFormState: wg,
    useActionState: wg,
    useOptimistic: function(e) {
      var t = dt();
      t.memoizedState = t.baseState = e;
      var n = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = n, t = gc.bind(
        null,
        de,
        !0,
        n
      ), n.dispatch = t, [e, t];
    },
    useMemoCache: lc,
    useCacheRefresh: function() {
      return dt().memoizedState = F0.bind(
        null,
        de
      );
    },
    useEffectEvent: function(e) {
      var t = dt(), n = { impl: e };
      return t.memoizedState = n, function() {
        if ((Re & 2) !== 0)
          throw Error(c(440));
        return n.impl.apply(void 0, arguments);
      };
    }
  }, kg = {
    readContext: lt,
    use: Bi,
    useCallback: Bg,
    useContext: lt,
    useEffect: oc,
    useImperativeHandle: Lg,
    useInsertionEffect: Ug,
    useLayoutEffect: Hg,
    useMemo: qg,
    useReducer: qi,
    useRef: zg,
    useState: function() {
      return qi(Un);
    },
    useDebugValue: cc,
    useDeferredValue: function(e, t) {
      var n = Ye();
      return Gg(
        n,
        Me.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = qi(Un)[0], t = Ye().memoizedState;
      return [
        typeof e == "boolean" ? e : Cu(e),
        t
      ];
    },
    useSyncExternalStore: vg,
    useId: Zg,
    useHostTransitionStatus: dc,
    useFormState: Og,
    useActionState: Og,
    useOptimistic: function(e, t) {
      var n = Ye();
      return _g(n, Me, e, t);
    },
    useMemoCache: lc,
    useCacheRefresh: Ig,
    useEffectEvent: jg
  }, $0 = {
    readContext: lt,
    use: Bi,
    useCallback: Bg,
    useContext: lt,
    useEffect: oc,
    useImperativeHandle: Lg,
    useInsertionEffect: Ug,
    useLayoutEffect: Hg,
    useMemo: qg,
    useReducer: uc,
    useRef: zg,
    useState: function() {
      return uc(Un);
    },
    useDebugValue: cc,
    useDeferredValue: function(e, t) {
      var n = Ye();
      return Me === null ? sc(n, e, t) : Gg(
        n,
        Me.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = uc(Un)[0], t = Ye().memoizedState;
      return [
        typeof e == "boolean" ? e : Cu(e),
        t
      ];
    },
    useSyncExternalStore: vg,
    useId: Zg,
    useHostTransitionStatus: dc,
    useFormState: Mg,
    useActionState: Mg,
    useOptimistic: function(e, t) {
      var n = Ye();
      return Me !== null ? _g(n, Me, e, t) : (n.baseState = e, [e, n.queue.dispatch]);
    },
    useMemoCache: lc,
    useCacheRefresh: Ig,
    useEffectEvent: jg
  };
  function mc(e, t, n, a) {
    t = e.memoizedState, n = n(a, t), n = n == null ? t : Y({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var pc = {
    enqueueSetState: function(e, t, n) {
      e = e._reactInternals;
      var a = Nt(), u = nl(a);
      u.payload = t, n != null && (u.callback = n), t = ll(e, u, a), t !== null && (bt(t, e, a), yu(t, e, a));
    },
    enqueueReplaceState: function(e, t, n) {
      e = e._reactInternals;
      var a = Nt(), u = nl(a);
      u.tag = 1, u.payload = t, n != null && (u.callback = n), t = ll(e, u, a), t !== null && (bt(t, e, a), yu(t, e, a));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var n = Nt(), a = nl(n);
      a.tag = 2, t != null && (a.callback = t), t = ll(e, a, n), t !== null && (bt(t, e, n), yu(t, e, n));
    }
  };
  function Pg(e, t, n, a, u, r, f) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(a, r, f) : t.prototype && t.prototype.isPureReactComponent ? !su(n, a) || !su(u, r) : !0;
  }
  function Wg(e, t, n, a) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, a), t.state !== e && pc.enqueueReplaceState(t, t.state, null);
  }
  function Gl(e, t) {
    var n = t;
    if ("ref" in t) {
      n = {};
      for (var a in t)
        a !== "ref" && (n[a] = t[a]);
    }
    if (e = e.defaultProps) {
      n === t && (n = Y({}, n));
      for (var u in e)
        n[u] === void 0 && (n[u] = e[u]);
    }
    return n;
  }
  function em(e) {
    yi(e);
  }
  function tm(e) {
    console.error(e);
  }
  function nm(e) {
    yi(e);
  }
  function Zi(e, t) {
    try {
      var n = e.onUncaughtError;
      n(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function lm(e, t, n) {
    try {
      var a = e.onCaughtError;
      a(n.value, {
        componentStack: n.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (u) {
      setTimeout(function() {
        throw u;
      });
    }
  }
  function vc(e, t, n) {
    return n = nl(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
      Zi(e, t);
    }, n;
  }
  function am(e) {
    return e = nl(e), e.tag = 3, e;
  }
  function um(e, t, n, a) {
    var u = n.type.getDerivedStateFromError;
    if (typeof u == "function") {
      var r = a.value;
      e.payload = function() {
        return u(r);
      }, e.callback = function() {
        lm(t, n, a);
      };
    }
    var f = n.stateNode;
    f !== null && typeof f.componentDidCatch == "function" && (e.callback = function() {
      lm(t, n, a), typeof u != "function" && (fl === null ? fl = /* @__PURE__ */ new Set([this]) : fl.add(this));
      var g = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: g !== null ? g : ""
      });
    });
  }
  function J0(e, t, n, a, u) {
    if (n.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (t = n.alternate, t !== null && Nl(
        t,
        n,
        u,
        !0
      ), n = at.current, n !== null) {
        switch (n.tag) {
          case 31:
          case 13:
          case 19:
            return ct === null ? dr() : n.alternate === null && qe === 0 && (qe = 3), n.flags &= -257, n.flags |= 65536, n.lanes = u, a === Mi ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), es(e, a, u)), !1;
          case 22:
            return n.flags |= 65536, a === Mi ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : n.add(a)), es(e, a, u)), !1;
        }
        throw Error(c(435, n.tag));
      }
      return es(e, a, u), dr(), !1;
    }
    if (me)
      return t = at.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = u, a !== Ho && (e = Error(c(422), { cause: a }), gu(Bt(e, n)))) : (a !== Ho && (t = Error(c(423), {
        cause: a
      }), gu(
        Bt(t, n)
      )), e = e.current.alternate, e.flags |= 65536, u &= -u, e.lanes |= u, a = Bt(a, n), u = vc(
        e.stateNode,
        a,
        u
      ), Io(e, u), qe !== 4 && (qe = 2)), !1;
    var r = Error(c(520), { cause: a });
    if (r = Bt(r, n), zu === null ? zu = [r] : zu.push(r), qe !== 4 && (qe = 2), t === null) return !0;
    a = Bt(a, n), n = t;
    do {
      switch (n.tag) {
        case 3:
          return n.flags |= 65536, e = u & -u, n.lanes |= e, e = vc(n.stateNode, a, e), Io(n, e), !1;
        case 1:
          if (t = n.type, r = n.stateNode, (n.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || r !== null && typeof r.componentDidCatch == "function" && (fl === null || !fl.has(r))))
            return n.flags |= 65536, u &= -u, n.lanes |= u, u = am(u), um(
              u,
              e,
              n,
              a
            ), Io(n, u), !1;
          break;
        case 22:
          if (n.memoizedState !== null)
            return n.flags |= 65536, !1;
      }
      n = n.return;
    } while (n !== null);
    return !1;
  }
  var hc = Error(c(461)), Ze = !1;
  function $e(e, t, n, a) {
    t.child = e === null ? cg(t, null, n, a) : Bl(
      t,
      e.child,
      n,
      a
    );
  }
  function im(e, t, n, a, u) {
    n = n.render;
    var r = t.ref;
    if ("ref" in a) {
      var f = {};
      for (var g in a)
        g !== "ref" && (f[g] = a[g]);
    } else f = a;
    return jl(t), a = Wo(
      e,
      t,
      n,
      f,
      r,
      u
    ), g = ec(), e !== null && !Ze ? (tc(e, t, u), Hn(e, t, u)) : (me && g && Ei(t), t.flags |= 1, $e(e, t, a, u), t.child);
  }
  function rm(e, t, n, a, u) {
    if (e === null) {
      var r = n.type;
      return typeof r == "function" && !zo(r) && r.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = r, om(
        e,
        t,
        r,
        a,
        u
      )) : (e = _i(
        n.type,
        null,
        a,
        t,
        t.mode,
        u
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (r = e.child, !Tc(e, u)) {
      var f = r.memoizedProps;
      if (n = n.compare, n = n !== null ? n : su, n(f, a) && e.ref === t.ref)
        return Hn(e, t, u);
    }
    return t.flags |= 1, e = An(r, a), e.ref = t.ref, e.return = t, t.child = e;
  }
  function om(e, t, n, a, u) {
    if (e !== null) {
      var r = e.memoizedProps;
      if (su(r, a) && e.ref === t.ref)
        if (Ze = !1, t.pendingProps = a = r, Tc(e, u))
          (e.flags & 131072) !== 0 && (Ze = !0);
        else
          return t.lanes = e.lanes, Hn(e, t, u);
    }
    return yc(
      e,
      t,
      n,
      a,
      u
    );
  }
  function cm(e, t, n, a) {
    var u = a.children, r = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (r = r !== null ? r.baseLanes | n : n, e !== null) {
          for (a = t.child = e.child, u = 0; a !== null; )
            u = u | a.lanes | a.childLanes, a = a.sibling;
          a = u & ~r;
        } else a = 0, t.child = null;
        return sm(
          e,
          t,
          r,
          n,
          a
        );
      }
      if ((n & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && Oi(
          t,
          r !== null ? r.cachePool : null
        ), r !== null ? dg(t, r) : Ko(), gg(t);
      else
        return a = t.lanes = 536870912, sm(
          e,
          t,
          r !== null ? r.baseLanes | n : n,
          n,
          a
        );
    } else
      r !== null ? (Oi(t, r.cachePool), dg(t, r), il(), t.memoizedState = null) : (e !== null && Oi(t, null), Ko(), il());
    return $e(e, t, u, n), t.child;
  }
  function Tu(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function sm(e, t, n, a, u) {
    var r = Yo();
    return r = r === null ? null : { parent: Xe._currentValue, pool: r }, t.memoizedState = {
      baseLanes: n,
      cachePool: r
    }, e !== null && Oi(t, null), Ko(), gg(t), e !== null && Nl(e, t, a, !0), t.childLanes = u, null;
  }
  function Ii(e, t) {
    return t = Fi(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function fm(e, t, n) {
    return Bl(t, e.child, null, n), e = Ii(t, t.pendingProps), e.flags |= 2, Ot(t), t.memoizedState = null, e;
  }
  function k0(e, t, n) {
    var a = t.pendingProps, u = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (me) {
        if (a.mode === "hidden")
          return e = Ii(t, a), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, Tu(null, e);
        if (Jo(t), (e = Ue) ? (e = Vp(
          e,
          Yt
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Jn !== null ? { id: rn, overflow: on } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = Kd(e), n.return = t, t.child = n, Pe = t, Ue = null)) : e = null, e === null) throw Pn(t);
        return t.lanes = 536870912, null;
      }
      return Ii(t, a);
    }
    var r = e.memoizedState;
    if (r !== null) {
      var f = r.dehydrated;
      if (Jo(t), u)
        if (t.flags & 256)
          t.flags &= -257, t = fm(
            e,
            t,
            n
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(c(558));
      else if (Ze || Nl(e, t, n, !1), u = (n & e.childLanes) !== 0, Ze || u) {
        if (al.current === null) {
          if (a = ze, a !== null && (f = kf(a, n), f !== 0 && f !== r.retryLane))
            throw r.retryLane = f, Ol(e, f), bt(a, e, f), hc;
          dr();
        }
        t = fm(
          e,
          t,
          n
        );
      } else
        e = r.treeContext, Ue = Qt(f.nextSibling), Pe = t, me = !0, kn = null, Yt = !1, e !== null && kd(t, e), t = Ii(t, a), t.flags |= 134221824;
      return t;
    }
    return e = An(e.child, {
      mode: a.mode,
      children: a.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Sa(e, t) {
    var n = t.ref;
    if (n === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof n != "function" && typeof n != "object")
        throw Error(c(284));
      (e === null || e.ref !== n) && (t.flags |= 4194816);
    }
  }
  function yc(e, t, n, a, u) {
    return jl(t), n = Wo(
      e,
      t,
      n,
      a,
      void 0,
      u
    ), a = ec(), e !== null && !Ze ? (tc(e, t, u), Hn(e, t, u)) : (me && a && Ei(t), t.flags |= 1, $e(e, t, n, u), t.child);
  }
  function dm(e, t, n, a, u, r) {
    return jl(t), t.updateQueue = null, n = pg(
      t,
      a,
      n,
      u
    ), mg(e), a = ec(), e !== null && !Ze ? (tc(e, t, r), Hn(e, t, r)) : (me && a && Ei(t), t.flags |= 1, $e(e, t, n, r), t.child);
  }
  function gm(e, t, n, a, u) {
    if (jl(t), t.stateNode === null) {
      var r = ca, f = n.contextType;
      typeof f == "object" && f !== null && (r = lt(f)), r = new n(a, r), t.memoizedState = r.state !== null && r.state !== void 0 ? r.state : null, r.updater = pc, t.stateNode = r, r._reactInternals = t, r = t.stateNode, r.props = a, r.state = t.memoizedState, r.refs = {}, Qo(t), f = n.contextType, r.context = typeof f == "object" && f !== null ? lt(f) : ca, r.state = t.memoizedState, f = n.getDerivedStateFromProps, typeof f == "function" && (mc(
        t,
        n,
        f,
        a
      ), r.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof r.getSnapshotBeforeUpdate == "function" || typeof r.UNSAFE_componentWillMount != "function" && typeof r.componentWillMount != "function" || (f = r.state, typeof r.componentWillMount == "function" && r.componentWillMount(), typeof r.UNSAFE_componentWillMount == "function" && r.UNSAFE_componentWillMount(), f !== r.state && pc.enqueueReplaceState(r, r.state, null), bu(t, a, r, u), Su(), r.state = t.memoizedState), typeof r.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (e === null) {
      r = t.stateNode;
      var g = t.memoizedProps, S = Gl(n, g);
      r.props = S;
      var O = r.context, z = n.contextType;
      f = ca, typeof z == "object" && z !== null && (f = lt(z));
      var L = n.getDerivedStateFromProps;
      z = typeof L == "function" || typeof r.getSnapshotBeforeUpdate == "function", g = t.pendingProps !== g, z || typeof r.UNSAFE_componentWillReceiveProps != "function" && typeof r.componentWillReceiveProps != "function" || (g || O !== f) && Wg(
        t,
        r,
        a,
        f
      ), tl = !1;
      var D = t.memoizedState;
      r.state = D, bu(t, a, r, u), Su(), O = t.memoizedState, g || D !== O || tl ? (typeof L == "function" && (mc(
        t,
        n,
        L,
        a
      ), O = t.memoizedState), (S = tl || Pg(
        t,
        n,
        S,
        a,
        D,
        O,
        f
      )) ? (z || typeof r.UNSAFE_componentWillMount != "function" && typeof r.componentWillMount != "function" || (typeof r.componentWillMount == "function" && r.componentWillMount(), typeof r.UNSAFE_componentWillMount == "function" && r.UNSAFE_componentWillMount()), typeof r.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof r.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = O), r.props = a, r.state = O, r.context = f, a = S) : (typeof r.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      r = t.stateNode, Zo(e, t), f = t.memoizedProps, z = Gl(n, f), r.props = z, L = t.pendingProps, D = r.context, O = n.contextType, S = ca, typeof O == "object" && O !== null && (S = lt(O)), g = n.getDerivedStateFromProps, (O = typeof g == "function" || typeof r.getSnapshotBeforeUpdate == "function") || typeof r.UNSAFE_componentWillReceiveProps != "function" && typeof r.componentWillReceiveProps != "function" || (f !== L || D !== S) && Wg(
        t,
        r,
        a,
        S
      ), tl = !1, D = t.memoizedState, r.state = D, bu(t, a, r, u), Su();
      var M = t.memoizedState;
      f !== L || D !== M || tl || e !== null && e.dependencies !== null && Di(e.dependencies) ? (typeof g == "function" && (mc(
        t,
        n,
        g,
        a
      ), M = t.memoizedState), (z = tl || Pg(
        t,
        n,
        z,
        a,
        D,
        M,
        S
      ) || e !== null && e.dependencies !== null && Di(e.dependencies)) ? (O || typeof r.UNSAFE_componentWillUpdate != "function" && typeof r.componentWillUpdate != "function" || (typeof r.componentWillUpdate == "function" && r.componentWillUpdate(a, M, S), typeof r.UNSAFE_componentWillUpdate == "function" && r.UNSAFE_componentWillUpdate(
        a,
        M,
        S
      )), typeof r.componentDidUpdate == "function" && (t.flags |= 4), typeof r.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof r.componentDidUpdate != "function" || f === e.memoizedProps && D === e.memoizedState || (t.flags |= 4), typeof r.getSnapshotBeforeUpdate != "function" || f === e.memoizedProps && D === e.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = M), r.props = a, r.state = M, r.context = S, a = z) : (typeof r.componentDidUpdate != "function" || f === e.memoizedProps && D === e.memoizedState || (t.flags |= 4), typeof r.getSnapshotBeforeUpdate != "function" || f === e.memoizedProps && D === e.memoizedState || (t.flags |= 1024), a = !1);
    }
    return r = a, Sa(e, t), a = (t.flags & 128) !== 0, r || a ? (r = t.stateNode, n = a && typeof n.getDerivedStateFromError != "function" ? null : r.render(), t.flags |= 1, e !== null && a ? (t.child = Bl(
      t,
      e.child,
      null,
      u
    ), t.child = Bl(
      t,
      null,
      n,
      u
    )) : $e(e, t, n, u), t.memoizedState = r.state, e = t.child) : e = Hn(
      e,
      t,
      u
    ), e;
  }
  function mm(e, t, n, a) {
    return Ml(), t.flags |= 256, $e(e, t, n, a), t.child;
  }
  var Sc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function bc(e) {
    return { baseLanes: e, cachePool: lg() };
  }
  function xc(e, t, n) {
    return e = e !== null ? e.childLanes & ~n : 0, t && (e |= zt), e;
  }
  function pm(e, t, n) {
    var a = t.pendingProps, u = !1, r = (t.flags & 128) !== 0, f;
    if ((f = r) || (f = e !== null && e.memoizedState === null ? !1 : (ut.current & 2) !== 0), f && (u = !0, t.flags &= -129), f = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (me) {
        if (u ? ul(t) : il(), (e = Ue) ? (e = Vp(
          e,
          Yt
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Jn !== null ? { id: rn, overflow: on } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = Kd(e), n.return = t, t.child = n, Pe = t, Ue = null)) : e = null, e === null) throw Pn(t);
        return bs(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return r = a.children, a = a.fallback, u ? (il(), u = t.mode, r = Fi(
        { mode: "hidden", children: r },
        u
      ), a = Al(
        a,
        u,
        n,
        null
      ), r.return = t, a.return = t, r.sibling = a, t.child = r, a = t.child, a.memoizedState = bc(n), a.childLanes = xc(
        e,
        f,
        n
      ), t.memoizedState = Sc, Tu(null, a)) : (ul(t), _c(t, r));
    }
    var g = e.memoizedState;
    if (g !== null) {
      var S = g.dehydrated;
      if (S !== null)
        return P0(
          e,
          t,
          r,
          f,
          a,
          S,
          g,
          n
        );
    }
    return u ? (il(), u = a.fallback, r = t.mode, g = e.child, S = g.sibling, a = An(g, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = g.subtreeFlags & 1206910976, S !== null ? u = An(S, u) : (u = Al(
      u,
      r,
      n,
      null
    ), u.flags |= 2), u.return = t, a.return = t, a.sibling = u, t.child = a, Tu(null, a), a = t.child, u = e.child.memoizedState, u === null ? u = bc(n) : (r = u.cachePool, r !== null ? (g = Xe._currentValue, r = r.parent !== g ? { parent: g, pool: g } : r) : r = lg(), u = {
      baseLanes: u.baseLanes | n,
      cachePool: r
    }), a.memoizedState = u, a.childLanes = xc(
      e,
      f,
      n
    ), t.memoizedState = Sc, Tu(e.child, a)) : (ul(t), n = e.child, e = n.sibling, n = An(n, {
      mode: "visible",
      children: a.children
    }), n.return = t, n.sibling = null, e !== null && (f = t.deletions, f === null ? (t.deletions = [e], t.flags |= 16) : f.push(e)), t.child = n, t.memoizedState = null, n);
  }
  function _c(e, t) {
    return t = Fi(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function Fi(e, t) {
    return e = vt(22, e, null, t), e.lanes = 0, e;
  }
  function Ki(e, t, n) {
    return Bl(t, e.child, null, n), e = _c(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function P0(e, t, n, a, u, r, f, g) {
    if (n)
      return t.flags & 256 ? (ul(t), t.flags &= -257, Ki(
        e,
        t,
        g
      )) : t.memoizedState !== null ? (il(), t.child = e.child, t.flags |= 128, null) : (il(), r = u.fallback, f = t.mode, u = Fi(
        { mode: "visible", children: u.children },
        f
      ), r = Al(
        r,
        f,
        g,
        null
      ), r.flags |= 2, u.return = t, r.return = t, u.sibling = r, t.child = u, Bl(t, e.child, null, g), u = t.child, u.memoizedState = bc(g), u.childLanes = xc(
        e,
        a,
        g
      ), t.memoizedState = Sc, Tu(null, u));
    if (ul(t), bs(r)) {
      if (a = r.nextSibling && r.nextSibling.dataset, a) var S = a.dgst;
      return a = S, a !== "" && (u = Error(c(419)), u.stack = "", u.digest = a, gu({ value: u, source: null, stack: null })), Ki(
        e,
        t,
        g
      );
    }
    if (Ze || Nl(e, t, g, !1), a = (g & e.childLanes) !== 0, Ze || a) {
      if (al.current !== null)
        return Ki(
          e,
          t,
          g
        );
      if (a = ze, a !== null && (u = kf(
        a,
        g
      ), u !== 0 && u !== f.retryLane))
        throw f.retryLane = u, Ol(e, u), bt(a, e, u), hc;
      return Ss(r) || dr(), Ki(
        e,
        t,
        g
      );
    }
    return Ss(r) ? (t.flags |= 192, t.child = e.child, null) : (e = f.treeContext, Ue = Qt(r.nextSibling), Pe = t, me = !0, kn = null, Yt = !1, e !== null && kd(t, e), t = _c(
      t,
      u.children
    ), t.flags |= 134221824, t);
  }
  function vm(e, t, n) {
    e.lanes |= t;
    var a = e.alternate;
    a !== null && (a.lanes |= t), Ri(e.return, t, n);
  }
  function hm(e) {
    for (var t = null; e !== null; ) {
      var n = e.alternate;
      n !== null && Ui(n) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function $i(e, t, n, a, u, r) {
    var f = e.memoizedState;
    f === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: n,
      tailMode: u,
      treeForkCount: r
    } : (f.isBackwards = t, f.rendering = null, f.renderingStartTime = 0, f.last = a, f.tail = n, f.tailMode = u, f.treeForkCount = r);
  }
  function Cc(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var n = t.sibling;
      t.sibling = e.child, e.child = t, t = n;
    }
  }
  function Ec(e, t, n) {
    var a = t.pendingProps, u = a.revealOrder, r = a.tail;
    a = a.children;
    var f = ut.current;
    if (t.flags & 128)
      return xu(t, f), null;
    var g = (f & 2) !== 0;
    if (g ? (f = f & 1 | 2, t.flags |= 128) : f &= 1, xu(t, f), u === "backwards" && e !== null ? (Cc(e), $e(e, t, a, n), Cc(e)) : $e(e, t, a, n), a = me ? du : 0, !g && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && vm(e, n, t);
        else if (e.tag === 19)
          vm(e, n, t);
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
        n = hm(t.child), n === null ? (u = t.child, t.child = null) : (u = n.sibling, n.sibling = null, Cc(t)), $i(
          t,
          !0,
          u,
          null,
          r,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (n = null, u = t.child, t.child = null; u !== null; ) {
          if (e = u.alternate, e !== null && Ui(e) === null) {
            t.child = u;
            break;
          }
          e = u.sibling, u.sibling = n, n = u, u = e;
        }
        $i(
          t,
          !0,
          n,
          null,
          r,
          a
        );
        break;
      case "together":
        $i(
          t,
          !1,
          null,
          null,
          void 0,
          a
        );
        break;
      case "independent":
        t.memoizedState = null;
        break;
      default:
        n = hm(t.child), n === null ? (u = t.child, t.child = null) : (u = n.sibling, n.sibling = null), $i(
          t,
          !1,
          u,
          n,
          r,
          a
        );
    }
    return t.child;
  }
  function ym(e, t, n) {
    var a = t.pendingProps;
    return Wn(t, t.type, a.value), $e(e, t, a.children, n), t.child;
  }
  function Hn(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), sl |= t.lanes, (n & t.childLanes) === 0)
      if (e !== null) {
        if (Nl(
          e,
          t,
          n,
          !1
        ), (n & t.childLanes) === 0)
          return null;
      } else return null;
    if (e !== null && t.child !== e.child)
      throw Error(c(153));
    if (t.child !== null) {
      for (e = t.child, n = An(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; )
        e = e.sibling, n = n.sibling = An(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function Tc(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && Di(e)));
  }
  function W0(e, t, n) {
    switch (t.tag) {
      case 3:
        ei(t, t.stateNode.containerInfo), Wn(t, Xe, e.memoizedState.cache), Ml();
        break;
      case 27:
      case 5:
        kr(t);
        break;
      case 4:
        ei(t, t.stateNode.containerInfo);
        break;
      case 10:
        Wn(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, Jo(t), null;
        break;
      case 13:
        var a = t.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return ul(t), t.flags |= 128, null;
          a = Nl(
            e,
            t,
            n,
            !1
          );
          var u = t.child.childLanes;
          return a || (n & u) !== 0 ? pm(e, t, n) : (ul(t), e = Hn(
            e,
            t,
            n
          ), e !== null ? e.sibling : null);
        }
        ul(t);
        break;
      case 19:
        if (t.flags & 128)
          return Ec(
            e,
            t,
            n
          );
        if (u = (e.flags & 128) !== 0, a = (n & t.childLanes) !== 0, a || (Nl(
          e,
          t,
          n,
          !1
        ), a = (n & t.childLanes) !== 0), u) {
          if (a)
            return Ec(
              e,
              t,
              n
            );
          t.flags |= 128;
        }
        if (u = t.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), xu(t, ut.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, cm(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        Wn(t, Xe, e.memoizedState.cache);
    }
    return Hn(e, t, n);
  }
  function Sm(e, t, n) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        Ze = !0;
      else {
        if (!Tc(e, n) && (t.flags & 128) === 0)
          return Ze = !1, W0(
            e,
            t,
            n
          );
        Ze = (e.flags & 131072) !== 0;
      }
    else
      Ze = !1, me && (t.flags & 1048576) !== 0 && Jd(t, du, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var a = t.pendingProps;
          if (e = Vl(t.elementType), t.type = e, typeof e == "function")
            zo(e) ? (a = Gl(e, a), t.tag = 1, t = gm(
              null,
              t,
              e,
              a,
              n
            )) : (t.tag = 0, t = yc(
              null,
              t,
              e,
              a,
              n
            ));
          else {
            if (e != null) {
              var u = e.$$typeof;
              if (u === F) {
                t.tag = 11, t = im(
                  null,
                  t,
                  e,
                  a,
                  n
                );
                break e;
              } else if (u === J) {
                t.tag = 14, t = rm(
                  null,
                  t,
                  e,
                  a,
                  n
                );
                break e;
              } else if (u === Ne) {
                t.tag = 10, t.type = e, t = ym(
                  null,
                  t,
                  n
                );
                break e;
              }
            }
            throw t = _e(e) || e, Error(c(306, t, ""));
          }
        }
        return t;
      case 0:
        return yc(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 1:
        return a = t.type, u = Gl(
          a,
          t.pendingProps
        ), gm(
          e,
          t,
          a,
          u,
          n
        );
      case 3:
        e: {
          if (ei(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(c(387));
          a = t.pendingProps;
          var r = t.memoizedState;
          u = r.element, Zo(e, t), bu(t, a, null, n);
          var f = t.memoizedState;
          if (a = f.cache, Wn(t, Xe, a), a !== r.cache && Bo(
            t,
            [Xe],
            n,
            !0
          ), Su(), a = f.element, r.isDehydrated)
            if (r = {
              element: a,
              isDehydrated: !1,
              cache: f.cache
            }, t.updateQueue.baseState = r, t.memoizedState = r, t.flags & 256) {
              t = mm(
                e,
                t,
                a,
                n
              );
              break e;
            } else if (a !== u) {
              u = Bt(
                Error(c(424)),
                t
              ), gu(u), t = mm(
                e,
                t,
                a,
                n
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
              for (Ue = Qt(e.firstChild), Pe = t, me = !0, kn = null, Yt = !0, n = cg(
                t,
                null,
                a,
                n
              ), t.child = n; n; )
                n.flags = n.flags & -3 | 134221824, n = n.sibling;
            }
          else {
            if (Ml(), a === u) {
              t = Hn(
                e,
                t,
                n
              );
              break e;
            }
            $e(e, t, a, n);
          }
          t = t.child;
        }
        return t;
      case 26:
        return Sa(e, t), e === null ? (n = Qp(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = n : me || (t.stateNode = Cp(
          t.type,
          t.pendingProps,
          Zn.current,
          t
        )) : t.memoizedState = Qp(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return kr(t), e === null && me && (a = t.stateNode = qp(
          t.type,
          t.pendingProps,
          Zn.current
        ), Pe = t, Yt = !0, u = Ue, ml(t.type) ? (xs = u, Ue = Qt(a.firstChild)) : Ue = u), $e(
          e,
          t,
          t.pendingProps.children,
          n
        ), Sa(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && me && ((u = a = Ue) && (a = FS(
          a,
          t.type,
          t.pendingProps,
          Yt
        ), a !== null ? (t.stateNode = a, Pe = t, Ue = Qt(a.firstChild), Yt = !1, u = !0) : u = !1), u || Pn(t)), kr(t), u = t.type, r = t.pendingProps, f = e !== null ? e.memoizedProps : null, a = r.children, ds(u, r) ? a = null : f !== null && ds(u, f) && (t.flags |= 32), t.memoizedState !== null && (u = Wo(
          e,
          t,
          Y0,
          null,
          null,
          n
        ), Va._currentValue = u), Sa(e, t), $e(e, t, a, n), t.child;
      case 6:
        return e === null && me && ((e = n = Ue) && (n = KS(
          n,
          t.pendingProps,
          Yt
        ), n !== null ? (t.stateNode = n, Pe = t, Ue = null, e = !0) : e = !1), e || Pn(t)), null;
      case 13:
        return pm(e, t, n);
      case 4:
        return ei(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, e === null ? t.child = Bl(
          t,
          null,
          a,
          n
        ) : $e(e, t, a, n), t.child;
      case 11:
        return im(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 7:
        return a = t.pendingProps, Sa(e, t), $e(e, t, a, n), t.child;
      case 8:
        return $e(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 12:
        return $e(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 10:
        return ym(e, t, n);
      case 9:
        return u = t.type._context, a = t.pendingProps.children, jl(t), u = lt(u), a = a(u), t.flags |= 1, $e(e, t, a, n), t.child;
      case 14:
        return rm(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 15:
        return om(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 19:
        return Ec(e, t, n);
      case 31:
        return k0(e, t, n);
      case 22:
        return cm(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        return jl(t), a = lt(Xe), e === null ? (u = Yo(), u === null && (u = ze, r = qo(), u.pooledCache = r, r.refCount++, r !== null && (u.pooledCacheLanes |= n), u = r), t.memoizedState = { parent: a, cache: u }, Qo(t), Wn(t, Xe, u)) : ((e.lanes & n) !== 0 && (Zo(e, t), bu(t, null, null, n), Su()), u = e.memoizedState, r = t.memoizedState, u.parent !== a ? (u = { parent: a, cache: a }, t.memoizedState = u, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = u), Wn(t, Xe, a)) : (a = r.cache, Wn(t, Xe, a), a !== u.cache && Bo(
          t,
          [Xe],
          n,
          !0
        ))), $e(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 30:
        return t.stateNode === null && (t.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), a = t.pendingProps, a.name != null && a.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : me && Ei(t), e !== null && e.memoizedProps.name !== a.name ? t.flags |= 4194816 : Sa(e, t), $e(e, t, a.children, n), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(c(156, t.tag));
  }
  function Vn(e) {
    e.flags |= 4;
  }
  function Rc(e, t, n, a, u) {
    var r;
    if ((r = (e.mode & 32) !== 0) && (r = n === null ? Kp(t, a) : Kp(t, a) && (a.src !== n.src || a.srcSet !== n.srcSet)), r) {
      if (e.flags |= 16777216, (u & 335544128) === u)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (ep()) e.flags |= 8192;
        else
          throw Ll = Mi, Xo;
    } else e.flags &= -16777217;
  }
  function bm(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !$p(t))
      if (ep()) e.flags |= 8192;
      else
        throw Ll = Mi, Xo;
  }
  function Ji(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? Kf() : 536870912, e.lanes |= t, Ea |= t);
  }
  function Ru(e, t) {
    if (!me)
      switch (e.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var n = e.tail, a = null; n !== null; )
            n.alternate !== null && (a = n), n = n.sibling;
          a === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : a.sibling = null;
          break;
        default:
          for (t = e.tail, n = null; t !== null; )
            t.alternate !== null && (n = t), t = t.sibling;
          n === null ? e.tail = null : n.sibling = null;
      }
  }
  function He(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, a = 0;
    if (t)
      for (var u = e.child; u !== null; )
        n |= u.lanes | u.childLanes, a |= u.subtreeFlags & 1206910976, a |= u.flags & 1206910976, u.return = e, u = u.sibling;
    else
      for (u = e.child; u !== null; )
        n |= u.lanes | u.childLanes, a |= u.subtreeFlags, a |= u.flags, u.return = e, u = u.sibling;
    return e.subtreeFlags |= a, e.childLanes = n, t;
  }
  function eS(e, t, n) {
    var a = t.pendingProps;
    switch (Uo(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return He(t), null;
      case 1:
        return He(t), null;
      case 3:
        return n = t.stateNode, a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), Nn(Xe), Jl(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (da(t) ? Vn(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Vo())), He(t), null;
      case 26:
        var u = t.type, r = t.memoizedState;
        return e === null ? (Vn(t), r !== null ? (He(t), bm(t, r)) : (He(t), Rc(
          t,
          u,
          null,
          a,
          n
        ))) : r ? r !== e.memoizedState ? (Vn(t), He(t), bm(t, r)) : (He(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== a && Vn(t), He(t), Rc(
          t,
          u,
          e,
          a,
          n
        )), null;
      case 27:
        if (ti(t), n = Zn.current, u = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && Vn(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(c(166));
            return He(t), t.subtreeFlags &= -33554433, null;
          }
          e = an.current, da(t) ? Pd(t) : (e = qp(u, a, n), t.stateNode = e, Vn(t));
        }
        return He(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (ti(t), u = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && Vn(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(c(166));
            return He(t), t.subtreeFlags &= -33554433, null;
          }
          if (r = an.current, da(t))
            Pd(t);
          else {
            var f = Vu(
              Zn.current
            );
            switch (r) {
              case 1:
                r = f.createElementNS(
                  "http://www.w3.org/2000/svg",
                  u
                );
                break;
              case 2:
                r = f.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  u
                );
                break;
              default:
                switch (u) {
                  case "svg":
                    r = f.createElementNS(
                      "http://www.w3.org/2000/svg",
                      u
                    );
                    break;
                  case "math":
                    r = f.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      u
                    );
                    break;
                  case "script":
                    r = f.createElement("div"), r.innerHTML = "<script><\/script>", r = r.removeChild(
                      r.firstChild
                    );
                    break;
                  case "select":
                    r = typeof a.is == "string" ? f.createElement("select", {
                      is: a.is
                    }) : f.createElement("select"), a.multiple ? r.multiple = !0 : a.size && (r.size = a.size);
                    break;
                  default:
                    r = typeof a.is == "string" ? f.createElement(u, { is: a.is }) : f.createElement(u);
                }
            }
            r[nt] = t, r[pt] = a;
            e: for (f = t.child; f !== null; ) {
              if (f.tag === 5 || f.tag === 6)
                r.appendChild(f.stateNode);
              else if (f.tag !== 4 && f.tag !== 27 && f.child !== null) {
                f.child.return = f, f = f.child;
                continue;
              }
              if (f === t) break e;
              for (; f.sibling === null; ) {
                if (f.return === null || f.return === t)
                  break e;
                f = f.return;
              }
              f.sibling.return = f.return, f = f.sibling;
            }
            t.stateNode = r;
            e: switch (rt(r, u, a), u) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                a = !!a.autoFocus;
                break e;
              case "img":
                a = !0;
                break e;
              default:
                a = !1;
            }
            a && Vn(t);
          }
        }
        return He(t), t.subtreeFlags &= -33554433, Rc(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          n
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== a && Vn(t);
        else {
          if (typeof a != "string" && t.stateNode === null)
            throw Error(c(166));
          if (e = Zn.current, da(t)) {
            if (e = t.stateNode, n = t.memoizedProps, a = null, u = Pe, u !== null)
              switch (u.tag) {
                case 27:
                case 5:
                  a = u.memoizedProps;
              }
            e[nt] = t, e = !!(e.nodeValue === n || a !== null && a.suppressHydrationWarning === !0 || Sp(e.nodeValue, n)), e || Pn(t, !0);
          } else
            e = Vu(e).createTextNode(
              a
            ), e[nt] = t, t.stateNode = e;
        }
        return He(t), null;
      case 31:
        if (n = t.memoizedState, e === null || e.memoizedState !== null) {
          if (a = da(t), n !== null) {
            if (e === null) {
              if (!a) throw Error(c(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(c(557));
              e[nt] = t;
            } else
              Ml(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            He(t), e = !1;
          } else
            n = Vo(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
          if (!e)
            return t.flags & 256 ? (Ot(t), t) : (Ot(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(c(558));
        }
        return He(t), null;
      case 13:
        if (a = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (u = da(t), a !== null && a.dehydrated !== null) {
            if (e === null) {
              if (!u) throw Error(c(318));
              if (u = t.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(c(317));
              u[nt] = t;
            } else
              Ml(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            He(t), u = !1;
          } else
            u = Vo(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = u), u = !0;
          if (!u)
            return t.flags & 256 ? (Ot(t), t) : (Ot(t), null);
        }
        return Ot(t), (t.flags & 128) !== 0 ? (t.lanes = n, t) : (n = a !== null, e = e !== null && e.memoizedState !== null, n && (a = t.child, u = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (u = a.alternate.memoizedState.cachePool.pool), r = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (r = a.memoizedState.cachePool.pool), r !== u && (a.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), Ji(t, t.updateQueue), He(t), null);
      case 4:
        return Jl(), e === null && rs(t.stateNode.containerInfo), t.flags |= 67108864, He(t), null;
      case 10:
        return Nn(t.type), He(t), null;
      case 19:
        if (ko(t), a = t.memoizedState, a === null) return He(t), null;
        if (u = (t.flags & 128) !== 0, r = a.rendering, r === null)
          if (u) Ru(a, !1);
          else {
            if (qe !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (r = Ui(e), r !== null) {
                  for (t.flags |= 128, Ru(a, !1), e = r.updateQueue, t.updateQueue = e, Ji(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null; )
                    Fd(n, e), n = n.sibling;
                  return xu(
                    t,
                    ut.current & 1 | 2
                  ), me && Mn(t, a.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            a.tail !== null && Et() > or && (t.flags |= 128, u = !0, Ru(a, !1), t.lanes = 4194304);
          }
        else {
          if (!u)
            if (e = Ui(r), e !== null) {
              if (t.flags |= 128, u = !0, e = e.updateQueue, t.updateQueue = e, Ji(t, e), Ru(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !r.alternate && !me)
                return He(t), null;
            } else
              2 * Et() - a.renderingStartTime > or && n !== 536870912 && (t.flags |= 128, u = !0, Ru(a, !1), t.lanes = 4194304);
          a.isBackwards ? (r.sibling = t.child, t.child = r) : (e = a.last, e !== null ? e.sibling = r : t.child = r, a.last = r);
        }
        if (a.tail !== null) {
          e = a.tail;
          e: {
            for (n = e; n !== null; ) {
              if (n.alternate !== null) {
                n = !1;
                break e;
              }
              n = n.sibling;
            }
            n = !0;
          }
          return a.rendering = e, a.tail = e.sibling, a.renderingStartTime = Et(), e.sibling = null, r = ut.current, r = u ? r & 1 | 2 : r & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !n || me ? xu(t, r) : (n = r, je(at, t), je(ut, n), ct === null && (ct = t)), me && Mn(t, a.treeForkCount), e;
        }
        return He(t), null;
      case 22:
      case 23:
        return Ot(t), $o(), a = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (n & 536870912) !== 0 && (t.flags & 128) === 0 && (He(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : He(t), n = t.updateQueue, n !== null && Ji(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== n && (t.flags |= 2048), e !== null && tt(Hl), null;
      case 24:
        return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), Nn(Xe), He(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, He(t), null;
    }
    throw Error(c(156, t.tag));
  }
  function tS(e, t) {
    switch (Uo(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Nn(Xe), Jl(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return ti(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (Ot(t), t.alternate === null)
            throw Error(c(340));
          Ml();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (Ot(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(c(340));
          Ml();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return ko(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return Jl(), null;
      case 10:
        return Nn(t.type), null;
      case 22:
      case 23:
        return Ot(t), $o(), e !== null && tt(Hl), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return Nn(Xe), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function xm(e, t) {
    switch (Uo(t), t.tag) {
      case 3:
        Nn(Xe), Jl();
        break;
      case 26:
      case 27:
      case 5:
        ti(t);
        break;
      case 4:
        Jl();
        break;
      case 31:
        t.memoizedState !== null && Ot(t);
        break;
      case 13:
        Ot(t);
        break;
      case 19:
        ko(t);
        break;
      case 10:
        Nn(t.type);
        break;
      case 22:
      case 23:
        Ot(t), $o(), e !== null && tt(Hl);
        break;
      case 24:
        Nn(Xe);
    }
  }
  function Du(e, t) {
    try {
      var n = t.updateQueue, a = n !== null ? n.lastEffect : null;
      if (a !== null) {
        var u = a.next;
        n = u;
        do {
          if ((n.tag & e) === e) {
            a = void 0;
            var r = n.create, f = n.inst;
            a = r(), f.destroy = a;
          }
          n = n.next;
        } while (n !== u);
      }
    } catch (g) {
      Oe(t, t.return, g);
    }
  }
  function rl(e, t, n) {
    try {
      var a = t.updateQueue, u = a !== null ? a.lastEffect : null;
      if (u !== null) {
        var r = u.next;
        a = r;
        do {
          if ((a.tag & e) === e) {
            var f = a.inst, g = f.destroy;
            if (g !== void 0) {
              f.destroy = void 0, u = t;
              var S = n, O = g;
              try {
                O();
              } catch (z) {
                Oe(
                  u,
                  S,
                  z
                );
              }
            }
          }
          a = a.next;
        } while (a !== r);
      }
    } catch (z) {
      Oe(t, t.return, z);
    }
  }
  function _m(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var n = e.stateNode;
      try {
        fg(t, n);
      } catch (a) {
        Oe(e, e.return, a);
      }
    }
  }
  function Cm(e, t, n) {
    n.props = Gl(
      e.type,
      e.memoizedProps
    ), n.state = e.memoizedState;
    try {
      n.componentWillUnmount();
    } catch (a) {
      Oe(e, t, a);
    }
  }
  function cn(e, t) {
    try {
      var n = e.ref;
      if (n !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var a = e.stateNode;
            break;
          case 30:
            var u = e.stateNode, r = wn(e.memoizedProps, u);
            (u.ref === null || u.ref.name !== r) && (u.ref = Ap(r)), a = u.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var f = new jt(e);
              v(
                e.child,
                !1,
                ZS,
                f,
                void 0,
                void 0
              ), e.stateNode = f;
            }
            a = e.stateNode;
            break;
          default:
            a = e.stateNode;
        }
        typeof n == "function" ? e.refCleanup = n(a) : n.current = a;
      }
    } catch (g) {
      Oe(e, t, g);
    }
  }
  function it(e, t) {
    var n = e.ref, a = e.refCleanup;
    if (n !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (u) {
          Oe(e, t, u);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof n == "function")
        try {
          n(null);
        } catch (u) {
          Oe(e, t, u);
        }
      else n.current = null;
  }
  function ki(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
      for (var n = 0; n < t.length; n++)
        Hp(
          e.stateNode,
          t[n]
        );
  }
  function Em(e) {
    for (var t = e.return; t !== null && (wc(t) && Hp(e.stateNode, t.stateNode), !Dc(t)); )
      t = t.return;
  }
  function wu(e) {
    for (var t = e.return; t !== null && (wc(t) && IS(e.stateNode, t.stateNode), !Dc(t)); )
      t = t.return;
  }
  function Dc(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function wc(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function Oc(e) {
    var t = e.type, n = e.memoizedProps, a = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          n.autoFocus && a.focus();
          break e;
        case "img":
          n.src ? a.src = n.src : n.srcSet && (a.srcset = n.srcSet);
      }
    } catch (u) {
      Oe(e, e.return, u);
    }
  }
  function Ac(e, t, n) {
    try {
      var a = e.stateNode;
      DS(a, e.type, n, t), a[pt] = t;
    } catch (u) {
      Oe(e, e.return, u);
    }
  }
  function Tm(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && ml(e.type) || e.tag === 4;
  }
  function Mc(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Tm(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && ml(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function zc(e, t, n, a) {
    var u = e.tag;
    if (u === 5 || u === 6)
      u = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(u, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(u), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = un)), ki(e, a), Ce = !0;
    else if (u !== 4 && (u === 27 && (ki(e, a), a = null, ml(e.type) && (n = e.stateNode, t = null)), e = e.child, e !== null))
      for (zc(
        e,
        t,
        n,
        a
      ), e = e.sibling; e !== null; )
        zc(
          e,
          t,
          n,
          a
        ), e = e.sibling;
  }
  function Pi(e, t, n, a) {
    var u = e.tag;
    if (u === 5 || u === 6)
      u = e.stateNode, t ? n.insertBefore(u, t) : n.appendChild(u), ki(e, a), Ce = !0;
    else if (u !== 4 && (u === 27 && (ki(e, a), a = null, ml(e.type) && (n = e.stateNode)), e = e.child, e !== null))
      for (Pi(
        e,
        t,
        n,
        a
      ), e = e.sibling; e !== null; )
        Pi(
          e,
          t,
          n,
          a
        ), e = e.sibling;
  }
  function Rm(e) {
    var t = e.stateNode, n = e.memoizedProps;
    try {
      for (var a = e.type, u = t.attributes; u.length; )
        t.removeAttributeNode(u[0]);
      rt(t, a, n), t[nt] = e, t[pt] = n;
    } catch (r) {
      Oe(e, e.return, r);
    }
  }
  var Wi = !1, At = null;
  function Dm(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (Wi = !0);
  }
  var sn = null;
  function wm() {
    var e = sn;
    return sn = null, e;
  }
  var ht = 0;
  function ba(e, t, n, a, u) {
    return ht = 0, Om(
      e.child,
      t,
      n,
      a,
      u
    );
  }
  function Om(e, t, n, a, u) {
    for (var r = !1; e !== null; ) {
      if (e.tag === 5) {
        var f = e.stateNode;
        if (a !== null) {
          var g = ps(f);
          a.push(g), g.view && (r = !0);
        } else
          r || ps(f).view && (r = !0);
        Wi = !0, wp(
          f,
          ht === 0 ? t : t + "_" + ht,
          n
        ), ht++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && u || Om(
        e.child,
        t,
        n,
        a,
        u
      ) && (r = !0));
      e = e.sibling;
    }
    return r;
  }
  function fn(e, t) {
    for (; e !== null; )
      e.tag === 5 ? Op(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || fn(
        e.child,
        t
      )), e = e.sibling;
  }
  function er(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (er(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(c(544));
          var n = t.name;
          t = On(t.default, t.share), t !== "none" && (ba(
            e,
            n,
            t,
            null,
            !1
          ) || fn(e.child, !1));
        }
        e = e.sibling;
      }
  }
  function Nc(e, t) {
    if (e.tag === 30) {
      var n = e.stateNode, a = e.memoizedProps, u = wn(a, n), r = On(
        a.default,
        n.paired ? a.share : a.enter
      );
      r !== "none" ? ba(e, u, r, null, !1) ? (er(e), n.paired || t || wa(e, a.onEnter)) : fn(e.child, !1) : er(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Nc(e, t), e = e.sibling;
    else er(e);
  }
  function jc(e) {
    if (At !== null && At.size !== 0) {
      var t = At;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var n = e.memoizedProps, a = n.name;
              if (a != null && a !== "auto") {
                var u = t.get(a);
                if (u !== void 0) {
                  var r = On(
                    n.default,
                    n.share
                  );
                  if (r !== "none" && (ba(
                    e,
                    a,
                    r,
                    null,
                    !1
                  ) ? (r = e.stateNode, u.paired = r, r.paired = u, wa(e, n.onShare)) : fn(e.child, !1)), t.delete(a), t.size === 0) break;
                }
              }
            }
            jc(e);
          }
          e = e.sibling;
        }
    }
  }
  function Uc(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps, n = wn(t, e.stateNode), a = At !== null ? At.get(n) : void 0, u = On(
        t.default,
        a !== void 0 ? t.share : t.exit
      );
      u !== "none" && (ba(e, n, u, null, !1) ? a !== void 0 ? (u = e.stateNode, a.paired = u, u.paired = a, At.delete(n), wa(e, t.onShare)) : wa(e, t.onExit) : fn(e.child, !1)), At !== null && jc(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Uc(e), e = e.sibling;
    else
      At !== null && jc(e);
  }
  function Am(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, n = wn(t, e.stateNode);
        t = On(t.default, t.update), e.flags &= -5, t !== "none" && ba(
          e,
          n,
          t,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && Am(e);
      e = e.sibling;
    }
  }
  function Hc(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && (t.paired = null, fn(e.child, !1));
          }
          Hc(e);
        }
        e = e.sibling;
      }
  }
  function tr(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, fn(e.child, !1), Hc(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        tr(e), e = e.sibling;
    else Hc(e);
  }
  function Mm(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? fn(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && Mm(e), e = e.sibling;
  }
  function Vc(e, t, n, a, u, r, f) {
    for (var g = !1; t !== null; ) {
      if (t.tag === 5) {
        var S = t.stateNode;
        if (r !== null && ht < r.length) {
          var O = r[ht], z = ps(S);
          (O.view || z.view) && (g = !0);
          var L;
          if (L = (e.flags & 4) === 0)
            if (z.clip) L = !0;
            else {
              L = O.rect;
              var D = z.rect;
              L = L.y !== D.y || L.x !== D.x || L.height !== D.height || L.width !== D.width;
            }
          L && (e.flags |= 4), z.abs ? z = !O.abs : (O = O.rect, z = z.rect, z = O.height !== z.height || O.width !== z.width), z && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && wp(
          S,
          ht === 0 ? n : n + "_" + ht,
          u
        ), g && (e.flags & 4) !== 0 || (sn === null && (sn = []), sn.push(
          S,
          ht === 0 ? a : a + "_" + ht,
          t.memoizedProps
        )), ht++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && f ? e.flags |= t.flags & 32 : Vc(
        e,
        t.child,
        n,
        a,
        u,
        r,
        f
      ) && (g = !0));
      t = t.sibling;
    }
    return g;
  }
  function zm(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var n = e.memoizedProps, a = e.stateNode, u = wn(n, a), r = On(n.default, n.update), f;
        f = e.memoizedState, e.memoizedState = null, a = e;
        var g = e.child;
        ht = 0, u = Vc(
          a,
          g,
          u,
          u,
          r,
          f,
          !1
        ), (e.flags & 4) !== 0 && u && wa(e, n.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && zm(e);
      e = e.sibling;
    }
  }
  var We = !1, De = !1, dn = !1, Lc = !1, Nm = typeof WeakSet == "function" ? WeakSet : Set, et = null, gn = !1, Ou = !1, nr = !1, Bc = !1;
  function nS(e, t, n) {
    if (e = e.containerInfo, ss = La, e = Vd(e), To(e)) {
      if ("selectionStart" in e)
        var a = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      else
        e: {
          a = (a = e.ownerDocument) && a.defaultView || window;
          var u = a.getSelection && a.getSelection();
          if (u && u.rangeCount !== 0) {
            a = u.anchorNode;
            var r = u.anchorOffset, f = u.focusNode;
            u = u.focusOffset;
            try {
              a.nodeType, f.nodeType;
            } catch {
              a = null;
              break e;
            }
            var g = 0, S = -1, O = -1, z = 0, L = 0, D = e, M = null;
            t: for (; ; ) {
              for (var Z; D !== a || r !== 0 && D.nodeType !== 3 || (S = g + r), D !== f || u !== 0 && D.nodeType !== 3 || (O = g + u), D.nodeType === 3 && (g += D.nodeValue.length), (Z = D.firstChild) !== null; )
                M = D, D = Z;
              for (; ; ) {
                if (D === e) break t;
                if (M === a && ++z === r && (S = g), M === f && ++L === u && (O = g), (Z = D.nextSibling) !== null) break;
                D = M, M = D.parentNode;
              }
              D = Z;
            }
            a = S === -1 || O === -1 ? null : { start: S, end: O };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (fs = { focusedElem: e, selectionRange: a }, La = !1, n = (n & 335544064) === n, et = t, t = n ? 9270 : 1024; et !== null; ) {
      if (e = et, n && (a = e.deletions, a !== null))
        for (r = 0; r < a.length; r++)
          n && Uc(a[r]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        n && Dm(e), lr(n);
      else {
        if (e.tag === 22) {
          if (a = e.alternate, e.memoizedState !== null) {
            a !== null && a.memoizedState === null && n && Uc(a), lr(n);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            n && Dm(e), lr(n);
            continue;
          }
        }
        a = e.child, (e.subtreeFlags & t) !== 0 && a !== null ? (a.return = e, et = a) : (n && Am(e), lr(n));
      }
    }
    At = null;
  }
  function lr(e) {
    for (; et !== null; ) {
      var t = et, n = e, a = t.alternate, u = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((u & 1024) !== 0 && a !== null) {
            n = void 0, u = a.memoizedProps, a = a.memoizedState;
            var r = t.stateNode;
            try {
              var f = Gl(
                t.type,
                u
              );
              n = r.getSnapshotBeforeUpdate(
                f,
                a
              ), r.__reactInternalSnapshotBeforeUpdate = n;
            } catch (g) {
              Oe(t, t.return, g);
            }
          }
          break;
        case 3:
          if ((u & 1024) !== 0) {
            if (a = t.stateNode.containerInfo, n = a.nodeType, n === 9)
              ys(a);
            else if (n === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  ys(a);
                  break;
                default:
                  a.textContent = "";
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
          n && a !== null && (n = wn(
            a.memoizedProps,
            a.stateNode
          ), u = t.memoizedProps, u = On(u.default, u.update), u !== "none" && ba(
            a,
            n,
            u,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((u & 1024) !== 0) throw Error(c(163));
      }
      if (a = t.sibling, a !== null) {
        a.return = t.return, et = a;
        break;
      }
      et = t.return;
    }
  }
  function jm(e, t, n) {
    var a = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        mn(e, n), a & 4 && Du(5, n);
        break;
      case 1:
        if (mn(e, n), a & 4)
          if (e = n.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (f) {
              Oe(n, n.return, f);
            }
          else {
            var u = Gl(
              n.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              e.componentDidUpdate(
                u,
                t,
                e.__reactInternalSnapshotBeforeUpdate
              );
            } catch (f) {
              Oe(
                n,
                n.return,
                f
              );
            }
          }
        a & 64 && _m(n), a & 512 && cn(n, n.return);
        break;
      case 3:
        if (mn(e, n), a & 64 && (e = n.updateQueue, e !== null)) {
          if (t = null, n.child !== null)
            switch (n.child.tag) {
              case 27:
              case 5:
                t = n.child.stateNode;
                break;
              case 1:
                t = n.child.stateNode;
            }
          try {
            fg(e, t);
          } catch (f) {
            Oe(n, n.return, f);
          }
        }
        break;
      case 27:
        t === null && a & 4 && Rm(n);
      case 26:
      case 5:
        mn(e, n), t === null && a & 4 && Oc(n), a & 512 && cn(n, n.return);
        break;
      case 12:
        mn(e, n);
        break;
      case 31:
        mn(e, n), a & 4 && Lm(e, n);
        break;
      case 13:
        mn(e, n), a & 4 && Bm(e, n), a & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = mS.bind(
          null,
          n
        ), $S(e, n))));
        break;
      case 22:
        if (a = n.memoizedState !== null || We, !a) {
          var r = t !== null && t.memoizedState !== null || De;
          t = We, u = De, We = a, (De = r) && !u ? (a = 2, (n.subtreeFlags & 8772) !== 0 && (a |= 1), Pt(
            e,
            n,
            a
          )) : mn(e, n), We = t, De = u;
        }
        break;
      case 30:
        mn(e, n), a & 512 && cn(n, n.return);
        break;
      case 7:
        a & 512 && cn(n, n.return);
      default:
        mn(e, n);
    }
  }
  function qc(e, t) {
    for (e = e.child; e !== null; )
      Um(e, t), e = e.sibling;
  }
  function Um(e, t) {
    switch (e.tag) {
      case 5:
      case 26:
        try {
          var n = e.stateNode;
          if (t) {
            var a = n.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var u = e.stateNode, r = e.memoizedProps.style, f = r != null && r.hasOwnProperty("display") ? r.display : null;
            u.style.display = f == null || typeof f == "boolean" ? "" : ("" + f).trim();
          }
        } catch (S) {
          Oe(e, e.return, S);
        }
        Gc(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, Ce = !0;
        } catch (S) {
          Oe(e, e.return, S);
        }
        break;
      case 18:
        try {
          var g = e.stateNode;
          t ? Dp(g, !0) : Dp(e.stateNode, !1);
        } catch (S) {
          Oe(e, e.return, S);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && qc(e, t);
        break;
      default:
        qc(e, t);
    }
  }
  function Gc(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var n = e, a = t;
          switch (n.tag) {
            case 4:
              Um(n, a);
              break e;
            case 22:
              n.memoizedState === null && Gc(n, a);
              break e;
            default:
              Gc(n, a);
          }
        }
        e = e.sibling;
      }
  }
  function Hm(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Hm(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && oi(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var Ve = null, yt = !1;
  function Jt(e, t, n) {
    for (n = n.child; n !== null; )
      Vm(e, t, n), n = n.sibling;
  }
  function Vm(e, t, n) {
    if (Tt && typeof Tt.onCommitFiberUnmount == "function")
      try {
        Tt.onCommitFiberUnmount(Pa, n);
      } catch {
      }
    switch (n.tag) {
      case 26:
        De || it(n, t), Jt(
          e,
          t,
          n
        ), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !De && (n = n.stateNode, n.parentNode.removeChild(n));
        break;
      case 27:
        De || it(n, t), wu(n);
        var a = Ve, u = yt;
        ml(n.type) && (Ve = n.stateNode, yt = !1), Jt(
          e,
          t,
          n
        ), Gp(
          n.stateNode,
          n.type,
          n.memoizedProps
        ), Ve = a, yt = u;
        break;
      case 5:
        De || it(n, t), wu(n);
      case 6:
        if (n.tag === 6 && wu(n), a = Ve, u = yt, Ve = null, Jt(
          e,
          t,
          n
        ), Ve = a, yt = u, Ve !== null)
          if (yt)
            try {
              (Ve.nodeType === 9 ? Ve.body : Ve.nodeName === "HTML" ? Ve.ownerDocument.body : Ve).removeChild(n.stateNode), Ce = !0;
            } catch (r) {
              Oe(
                n,
                t,
                r
              );
            }
          else
            try {
              Ve.removeChild(n.stateNode), Ce = !0;
            } catch (r) {
              Oe(
                n,
                t,
                r
              );
            }
        break;
      case 18:
        Ve !== null && (yt ? (e = Ve, Rp(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          n.stateNode
        ), Ba(e)) : Rp(Ve, n.stateNode));
        break;
      case 4:
        a = Ve, u = yt, Ve = n.stateNode.containerInfo, yt = !0, Jt(
          e,
          t,
          n
        ), Ve = a, yt = u;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        rl(2, n, t), De || rl(4, n, t), Jt(
          e,
          t,
          n
        );
        break;
      case 1:
        De || (it(n, t), a = n.stateNode, typeof a.componentWillUnmount == "function" && Cm(
          n,
          t,
          a
        )), Jt(
          e,
          t,
          n
        );
        break;
      case 21:
        Jt(
          e,
          t,
          n
        );
        break;
      case 22:
        De = (a = De) || n.memoizedState !== null, Jt(
          e,
          t,
          n
        ), De = a;
        break;
      case 30:
        it(n, t), Jt(
          e,
          t,
          n
        );
        break;
      case 7:
        De || it(n, t), Jt(
          e,
          t,
          n
        );
        break;
      default:
        Jt(
          e,
          t,
          n
        );
    }
  }
  function Lm(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        Ba(e);
      } catch (n) {
        Oe(t, t.return, n);
      }
    }
  }
  function Bm(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        Ba(e);
      } catch (n) {
        Oe(t, t.return, n);
      }
  }
  function lS(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new Nm()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new Nm()), t;
      default:
        throw Error(c(435, e.tag));
    }
  }
  function ar(e, t) {
    var n = lS(e);
    t.forEach(function(a) {
      if (!n.has(a)) {
        n.add(a);
        var u = pS.bind(null, e, a);
        a.then(u, u);
      }
    });
  }
  function gt(e, t, n) {
    var a = t.deletions;
    if (a !== null)
      for (var u = 0; u < a.length; u++) {
        var r = a[u], f = e, g = t, S = g;
        e: for (; S !== null; ) {
          switch (S.tag) {
            case 27:
              if (ml(S.type)) {
                Ve = S.stateNode, yt = !1;
                break e;
              }
              break;
            case 5:
              Ve = S.stateNode, yt = !1;
              break e;
            case 3:
            case 4:
              Ve = S.stateNode.containerInfo, yt = !0;
              break e;
          }
          S = S.return;
        }
        if (Ve === null) throw Error(c(160));
        Vm(f, g, r), Ve = null, yt = !1, f = r.alternate, f !== null && (f.return = null), r.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        qm(t, e, n), t = t.sibling;
  }
  var kt = null;
  function qm(e, t, n) {
    var a = e.alternate, u = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (u & 4 && (a = e.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var r = 0; r < a.length; r++) {
            var f = a[r];
            f.ref.impl = f.nextImpl;
          }
        gt(t, e, n), mt(e), u & 4 && (rl(3, e, e.return), Du(3, e), rl(5, e, e.return));
        break;
      case 1:
        gt(t, e, n), mt(e), u & 512 && (De || a === null || it(a, a.return)), u & 64 && We && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? t : n.concat(t))));
        break;
      case 26:
        if (r = kt, gt(t, e, n), mt(e), u & 512 && (De || a === null || it(a, a.return)), u & 4)
          if (u = a !== null ? a.memoizedState : null, n = e.memoizedState, a === null)
            if (n === null)
              if (e.stateNode === null)
                if (We)
                  e.stateNode = Cp(
                    e.type,
                    e.memoizedProps,
                    t.containerInfo,
                    e
                  );
                else {
                  e: {
                    t = e.type, n = e.memoizedProps, u = r.ownerDocument || r;
                    t: switch (t) {
                      case "title":
                        a = u.getElementsByTagName("title")[0], (!a || a[tu] || a[nt] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = u.createElement(t), u.head.insertBefore(
                          a,
                          u.querySelector("head > title")
                        )), rt(a, t, n), a[nt] = e, ke(a), t = a;
                        break e;
                      case "link":
                        if (r = Fp(
                          "link",
                          "href",
                          u
                        ).get(t + (n.href || ""))) {
                          for (f = 0; f < r.length; f++)
                            if (a = r[f], a.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && a.getAttribute("rel") === (n.rel == null ? null : n.rel) && a.getAttribute("title") === (n.title == null ? null : n.title) && a.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
                              r.splice(f, 1);
                              break t;
                            }
                        }
                        a = u.createElement(t), rt(a, t, n), u.head.appendChild(a);
                        break;
                      case "meta":
                        if (r = Fp(
                          "meta",
                          "content",
                          u
                        ).get(t + (n.content || ""))) {
                          for (f = 0; f < r.length; f++)
                            if (a = r[f], a.getAttribute("content") === (n.content == null ? null : "" + n.content) && a.getAttribute("name") === (n.name == null ? null : n.name) && a.getAttribute("property") === (n.property == null ? null : n.property) && a.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && a.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
                              r.splice(f, 1);
                              break t;
                            }
                        }
                        a = u.createElement(t), rt(a, t, n), u.head.appendChild(a);
                        break;
                      default:
                        throw Error(c(468, t));
                    }
                    a[nt] = e, ke(a), t = a;
                  }
                  e.stateNode = t;
                }
              else
                We || Ts(r, e.type, e.stateNode);
            else
              e.stateNode = Ip(
                r,
                n,
                e.memoizedProps
              );
          else
            u !== n ? (u === null ? (t = a.stateNode, t === null || De || t.parentNode.removeChild(t)) : u.count--, n === null ? We || Ts(r, e.type, e.stateNode) : Ip(r, n, e.memoizedProps)) : n === null && e.stateNode !== null && Ac(
              e,
              e.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        gt(t, e, n), mt(e), u & 512 && (De || a === null || it(a, a.return)), a !== null && u & 4 && Ac(
          e,
          e.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (r = dn, dn = !1, gt(t, e, n), dn = r, mt(e), u & 512 && (De || a === null || it(a, a.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            na(t, ""), Ce = !0;
          } catch (z) {
            Oe(e, e.return, z);
          }
        }
        u & 4 && e.stateNode != null && (t = e.memoizedProps, Ac(
          e,
          t,
          a !== null ? a.memoizedProps : t
        )), u & 1024 && (Lc = !0);
        break;
      case 6:
        if (gt(t, e, n), mt(e), u & 4) {
          if (e.stateNode === null)
            throw Error(c(162));
          t = e.memoizedProps, n = e.stateNode;
          try {
            n.nodeValue = t, Ce = !0;
          } catch (z) {
            Oe(e, e.return, z);
          }
        }
        break;
      case 3:
        if (Ce = !1, Sr = null, r = kt, kt = Lu(t.containerInfo), gt(t, e, n), kt = r, mt(e), u & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            Ba(t.containerInfo);
          } catch (z) {
            Oe(e, e.return, z);
          }
        Lc && (Lc = !1, Gm(e)), Ce = !1;
        break;
      case 4:
        u = dn, dn = We, a = rd(), r = kt, kt = Lu(
          e.stateNode.containerInfo
        ), gt(t, e, n), mt(e), kt = r, Ce && Ou && (nr = !0), Ce = a, dn = u;
        break;
      case 12:
        gt(t, e, n), mt(e);
        break;
      case 31:
        gt(t, e, n), mt(e), u & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, ar(e, t)));
        break;
      case 13:
        gt(t, e, n), mt(e), e.child.flags & 8192 && e.memoizedState !== null != (a !== null && a.memoizedState !== null) && (rr = Et()), u & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, ar(e, t)));
        break;
      case 22:
        r = e.memoizedState !== null, f = a !== null && a.memoizedState !== null;
        var g = We, S = De, O = dn;
        We = g || r, dn = O || r, De = S || f, gt(t, e, n), De = S, dn = O, We = g, mt(e), u & 8192 && (t = e.stateNode, t._visibility = r ? t._visibility & -2 : t._visibility | 1, !r || a === null || f || We || De || (t = f || De, n = We, a = De, We = r || We, De = t, ol(e, 2), We = n, De = a), !r && dn || qc(e, r)), u & 4 && (t = e.updateQueue, t !== null && (n = t.retryQueue, n !== null && (t.retryQueue = null, ar(e, n))));
        break;
      case 19:
        gt(t, e, n), mt(e), u & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, ar(e, t)));
        break;
      case 30:
        u & 512 && (De || a === null || it(a, a.return)), u = rd(), r = Ou, f = (n & 335544064) === n, g = e.memoizedProps, Ou = f && On(
          g.default,
          g.update
        ) !== "none", gt(t, e, n), mt(e), f && a !== null && Ce && (e.flags |= 4), Ou = r, Ce = u;
        break;
      case 21:
        break;
      case 7:
        u & 512 && (De || a === null || it(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = e);
      default:
        gt(t, e, n), mt(e);
    }
  }
  function mt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var n, a = e.return; a !== null; ) {
          if (Tm(a)) {
            n = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var u = e.return; u !== null; ) {
          if (wc(u)) {
            var r = u.stateNode;
            a === null ? a = [r] : a.push(r);
          }
          if (Dc(u)) break;
          u = u.return;
        }
        var f = a;
        if (n == null) throw Error(c(160));
        switch (n.tag) {
          case 27:
            var g = n.stateNode, S = Mc(e);
            Pi(
              e,
              S,
              g,
              f
            );
            break;
          case 5:
            var O = n.stateNode;
            n.flags & 32 && (na(O, ""), n.flags &= -33);
            var z = Mc(e);
            Pi(
              e,
              z,
              O,
              f
            );
            break;
          case 3:
          case 4:
            var L = n.stateNode.containerInfo, D = Mc(e);
            zc(
              e,
              D,
              L,
              f
            );
            break;
          default:
            throw Error(c(161));
        }
      } catch (M) {
        Oe(e, e.return, M);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Gm(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        Gm(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, La = !0, t.reset(), La = !1), e = e.sibling;
      }
  }
  function xa(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        Ym(t, e), t = t.sibling;
    else zm(t);
  }
  function Ym(e, t) {
    var n = e.alternate;
    if (n === null) Nc(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (Bc = gn = !1, wm(), xa(t, e), !gn && !nr) {
            if (e = sn, e !== null)
              for (var a = 0; a < e.length; a += 3) {
                n = e[a];
                var u = e[a + 1];
                Op(n, e[a + 2]), n = n.ownerDocument.documentElement, n !== null && n.animate(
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
            )), Bc = !0;
          }
          sn = null;
          break;
        case 5:
          xa(t, e);
          break;
        case 4:
          a = gn, gn = !1, xa(t, e), gn && (nr = !0), gn = a;
          break;
        case 22:
          e.memoizedState === null && (n.memoizedState !== null ? Nc(e, !1) : xa(t, e));
          break;
        case 30:
          a = gn, u = wm(), gn = !1, xa(t, e), gn && (e.flags |= 4);
          var r = e.memoizedProps, f = e.stateNode;
          t = wn(r, f), f = wn(n.memoizedProps, f);
          var g = On(r.default, r.update);
          g === "none" ? t = !1 : (r = n.memoizedState, n.memoizedState = null, n = e.child, ht = 0, t = Vc(
            e,
            n,
            t,
            f,
            g,
            r,
            !0
          ), ht !== (r === null ? 0 : r.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (wa(
            e,
            e.memoizedProps.onUpdate
          ), sn = u) : u !== null && (u.push.apply(u, sn), sn = u), gn = (e.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          xa(t, e);
      }
  }
  function mn(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        jm(e, t.alternate, t), t = t.sibling;
  }
  function ol(e, t) {
    for (e = e.child; e !== null; ) {
      var n = e, a = t;
      switch (n.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          rl(4, n, n.return), ol(
            n,
            a
          );
          break;
        case 1:
          it(n, n.return);
          var u = n.stateNode;
          typeof u.componentWillUnmount == "function" && Cm(
            n,
            n.return,
            u
          ), ol(
            n,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && Gp(
            n.stateNode,
            n.type,
            n.memoizedProps
          );
        case 5:
          it(n, n.return), n.tag !== 5 && n.tag !== 27 || wu(n), ol(
            n,
            a
          );
          break;
        case 6:
          wu(n);
          break;
        case 26:
          it(n, n.return), u = n.stateNode, n.memoizedState !== null || u === null || De || u.parentNode.removeChild(u), ol(
            n,
            a
          );
          break;
        case 22:
          n.memoizedState === null && ol(
            n,
            a
          );
          break;
        case 30:
          it(n, n.return), ol(
            n,
            a
          );
          break;
        case 7:
          it(n, n.return);
        default:
          ol(
            n,
            a
          );
      }
      e = e.sibling;
    }
  }
  function Pt(e, t, n) {
    for (n = (t.subtreeFlags & 8772) !== 0 ? n : n & -2, t = t.child; t !== null; ) {
      var a = t.alternate, u = e, r = t, f = r.flags, g = (n & 1) !== 0;
      switch (r.tag) {
        case 0:
        case 11:
        case 15:
          Pt(
            u,
            r,
            n
          ), Du(4, r);
          break;
        case 1:
          if (Pt(
            u,
            r,
            n
          ), a = r, u = a.stateNode, typeof u.componentDidMount == "function")
            try {
              u.componentDidMount();
            } catch (z) {
              Oe(a, a.return, z);
            }
          if (a = r, u = a.updateQueue, u !== null) {
            var S = a.stateNode;
            try {
              var O = u.shared.hiddenCallbacks;
              if (O !== null)
                for (u.shared.hiddenCallbacks = null, u = 0; u < O.length; u++)
                  sg(O[u], S);
            } catch (z) {
              Oe(a, a.return, z);
            }
          }
          g && f & 64 && _m(r), cn(r, r.return);
          break;
        case 27:
          (n & 2) !== 0 && Rm(r);
        case 5:
          r.tag !== 5 && r.tag !== 27 || Em(r), Pt(
            u,
            r,
            n
          ), g && a === null && f & 4 && Oc(r), cn(r, r.return);
          break;
        case 6:
          Em(r);
          break;
        case 26:
          S = r.stateNode, r.memoizedState !== null || S === null || We || Ts(
            Lu(S.ownerDocument),
            r.type,
            S
          ), Pt(
            u,
            r,
            n
          ), g && a === null && f & 4 && Oc(r), cn(r, r.return);
          break;
        case 12:
          Pt(
            u,
            r,
            n
          );
          break;
        case 31:
          Pt(
            u,
            r,
            n
          ), g && f & 4 && Lm(u, r);
          break;
        case 13:
          Pt(
            u,
            r,
            n
          ), g && f & 4 && Bm(u, r);
          break;
        case 22:
          r.memoizedState === null && Pt(
            u,
            r,
            n
          ), cn(r, r.return);
          break;
        case 30:
          Pt(
            u,
            r,
            n
          ), cn(r, r.return);
          break;
        case 7:
          cn(r, r.return);
        default:
          Pt(
            u,
            r,
            n
          );
      }
      t = t.sibling;
    }
  }
  function Yc(e, t) {
    var n = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && mu(n));
  }
  function Xc(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && mu(e));
  }
  function Xt(e, t, n, a) {
    var u = (n & 335544064) === n;
    if (t.subtreeFlags & (u ? 10262 : 10256))
      for (t = t.child; t !== null; )
        Xm(
          e,
          t,
          n,
          a
        ), t = t.sibling;
    else u && Mm(t);
  }
  function Xm(e, t, n, a) {
    var u = (n & 335544064) === n;
    u && t.alternate === null && t.return !== null && t.return.alternate !== null && tr(t);
    var r = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Xt(
          e,
          t,
          n,
          a
        ), r & 2048 && Du(9, t);
        break;
      case 1:
        Xt(
          e,
          t,
          n,
          a
        );
        break;
      case 3:
        Xt(
          e,
          t,
          n,
          a
        ), u && Bc && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), r & 2048 && (r = null, t.alternate !== null && (r = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== r && (t.refCount++, r != null && mu(r)));
        break;
      case 12:
        if (r & 2048) {
          Xt(
            e,
            t,
            n,
            a
          ), r = t.stateNode;
          try {
            var f = t.memoizedProps, g = f.id, S = f.onPostCommit;
            typeof S == "function" && S(
              g,
              t.alternate === null ? "mount" : "update",
              r.passiveEffectDuration,
              -0
            );
          } catch (O) {
            Oe(t, t.return, O);
          }
        } else
          Xt(
            e,
            t,
            n,
            a
          );
        break;
      case 31:
        Xt(
          e,
          t,
          n,
          a
        );
        break;
      case 13:
        Xt(
          e,
          t,
          n,
          a
        );
        break;
      case 23:
        break;
      case 22:
        f = t.stateNode, g = t.alternate, t.memoizedState !== null ? (u && g !== null && g.memoizedState === null && tr(g), f._visibility & 2 ? Xt(
          e,
          t,
          n,
          a
        ) : Au(
          e,
          t
        )) : (u && g !== null && g.memoizedState !== null && tr(t), f._visibility & 2 ? Xt(
          e,
          t,
          n,
          a
        ) : (f._visibility |= 2, _a(
          e,
          t,
          n,
          a,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), r & 2048 && Yc(g, t);
        break;
      case 24:
        Xt(
          e,
          t,
          n,
          a
        ), r & 2048 && Xc(t.alternate, t);
        break;
      case 30:
        u && (r = t.alternate, r !== null && (fn(r.child, !0), fn(t.child, !0))), Xt(
          e,
          t,
          n,
          a
        );
        break;
      default:
        Xt(
          e,
          t,
          n,
          a
        );
    }
  }
  function _a(e, t, n, a, u) {
    for (u = u && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var r = e, f = t, g = n, S = a, O = f.flags;
      switch (f.tag) {
        case 0:
        case 11:
        case 15:
          _a(
            r,
            f,
            g,
            S,
            u
          ), Du(8, f);
          break;
        case 23:
          break;
        case 22:
          var z = f.stateNode;
          f.memoizedState !== null ? z._visibility & 2 ? _a(
            r,
            f,
            g,
            S,
            u
          ) : Au(
            r,
            f
          ) : (z._visibility |= 2, _a(
            r,
            f,
            g,
            S,
            u
          )), u && O & 2048 && Yc(
            f.alternate,
            f
          );
          break;
        case 24:
          _a(
            r,
            f,
            g,
            S,
            u
          ), u && O & 2048 && Xc(f.alternate, f);
          break;
        default:
          _a(
            r,
            f,
            g,
            S,
            u
          );
      }
      t = t.sibling;
    }
  }
  function Au(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var n = e, a = t, u = a.flags;
        switch (a.tag) {
          case 22:
            Au(n, a), u & 2048 && Yc(
              a.alternate,
              a
            );
            break;
          case 24:
            Au(n, a), u & 2048 && Xc(a.alternate, a);
            break;
          default:
            Au(n, a);
        }
        t = t.sibling;
      }
  }
  var Yl = 8192;
  function Xl(e, t, n) {
    if (e.subtreeFlags & Yl)
      for (e = e.child; e !== null; )
        Qm(
          e,
          t,
          n
        ), e = e.sibling;
  }
  function Qm(e, t, n) {
    switch (e.tag) {
      case 26:
        Xl(
          e,
          t,
          n
        ), e.flags & Yl && (e.memoizedState !== null ? c1(
          n,
          kt,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (t & 335544128) === t && kp(n, e)));
        break;
      case 5:
        Xl(
          e,
          t,
          n
        ), e.flags & Yl && (e = e.stateNode, (t & 335544128) === t && kp(n, e));
        break;
      case 3:
      case 4:
        var a = kt;
        kt = Lu(e.stateNode.containerInfo), Xl(
          e,
          t,
          n
        ), kt = a;
        break;
      case 22:
        e.memoizedState === null && (a = e.alternate, a !== null && a.memoizedState !== null ? (a = Yl, Yl = 16777216, Xl(
          e,
          t,
          n
        ), Yl = a) : Xl(
          e,
          t,
          n
        ));
        break;
      case 30:
        if ((e.flags & Yl) !== 0 && (a = e.memoizedProps.name, a != null && a !== "auto")) {
          var u = e.stateNode;
          u.paired = null, At === null && (At = /* @__PURE__ */ new Map()), At.set(a, u);
        }
        Xl(
          e,
          t,
          n
        );
        break;
      default:
        Xl(
          e,
          t,
          n
        );
    }
  }
  function Zm(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function Mu(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var a = t[n];
          et = a, Fm(
            a,
            e
          );
        }
      Zm(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        Im(e), e = e.sibling;
  }
  function Im(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Mu(e), e.flags & 2048 && rl(9, e, e.return);
        break;
      case 3:
        Mu(e);
        break;
      case 12:
        Mu(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, ur(e)) : Mu(e);
        break;
      default:
        Mu(e);
    }
  }
  function ur(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var a = t[n];
          et = a, Fm(
            a,
            e
          );
        }
      Zm(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          rl(8, t, t.return), ur(t);
          break;
        case 22:
          n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, ur(t));
          break;
        default:
          ur(t);
      }
      e = e.sibling;
    }
  }
  function Fm(e, t) {
    for (; et !== null; ) {
      var n = et;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          rl(8, n, t);
          break;
        case 23:
        case 22:
          if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
            var a = n.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          mu(n.memoizedState.cache);
      }
      if (a = n.child, a !== null) a.return = n, et = a;
      else
        e: for (n = e; et !== null; ) {
          a = et;
          var u = a.sibling, r = a.return;
          if (Hm(a), a === n) {
            et = null;
            break e;
          }
          if (u !== null) {
            u.return = r, et = u;
            break e;
          }
          et = r;
        }
    }
  }
  var aS = {
    getCacheForType: function(e) {
      var t = lt(Xe), n = t.data.get(e);
      return n === void 0 && (n = e(), t.data.set(e, n)), n;
    },
    cacheSignal: function() {
      return lt(Xe).controller.signal;
    }
  }, uS = typeof WeakMap == "function" ? WeakMap : Map, Re = 0, ze = null, pe = null, he = 0, we = 0, Mt = null, cl = !1, Ca = !1, Qc = !1, Ln = 0, qe = 0, sl = 0, Ql = 0, ir = 0, zt = 0, Ea = 0, zu = null, St = null, Zc = !1, rr = 0, Km = 0, or = 1 / 0, cr = null, fl = null, Le = 0, Wt = null, Zl = null, pn = 0, Ic = 0, Fc = null, $m = null, Ta = null, Ra = null, Da = null, Nu = 0, sr = null;
  function Nt() {
    return (Re & 2) !== 0 && he !== 0 ? he & -he : ee.T !== null ? ls() : Pf();
  }
  function Jm() {
    if (zt === 0)
      if ((he & 536870912) === 0 || me) {
        var e = ai;
        ai <<= 1, (ai & 3932160) === 0 && (ai = 262144), zt = e;
      } else zt = 536870912;
    return e = at.current, e !== null && (e.flags |= 32), zt;
  }
  function wa(e, t) {
    if (t != null) {
      var n = e.stateNode, a = n.ref;
      a === null && (a = n.ref = Ap(
        wn(e.memoizedProps, n)
      )), Ra === null && (Ra = []), Ra.push(t.bind(null, a));
    }
  }
  function bt(e, t, n) {
    (e === ze && (we === 2 || we === 9) || e.cancelPendingCommit !== null) && (Oa(e, 0), dl(
      e,
      he,
      zt,
      !1
    )), eu(e, n), ((Re & 2) === 0 || e !== ze) && (e === ze && ((Re & 2) === 0 && (Ql |= n), qe === 4 && dl(
      e,
      he,
      zt,
      !1
    )), vn(e));
  }
  function km(e, t, n) {
    if ((Re & 6) !== 0) throw Error(c(327));
    var a = !n && (t & 127) === 0 && (t & e.expiredLanes) === 0 || Wa(e, t), u = a ? oS(e, t) : $c(e, t, !0), r = a;
    do {
      if (u === 0) {
        Ca && !a && dl(e, t, 0, !1);
        break;
      } else {
        if (n = e.current.alternate, r && !iS(n)) {
          u = $c(e, t, !1), r = !1;
          continue;
        }
        if (u === 2) {
          if (r = t, e.errorRecoveryDisabledLanes & r)
            var f = 0;
          else
            f = e.pendingLanes & -536870913, f = f !== 0 ? f : f & 536870912 ? 536870912 : 0;
          if (f !== 0) {
            t = f;
            e: {
              var g = e;
              u = zu;
              var S = g.current.memoizedState.isDehydrated;
              if (S && (Oa(g, f).flags |= 256), f = $c(
                g,
                f,
                !1
              ), f !== 2 && f !== 6) {
                if (Qc && !S) {
                  g.errorRecoveryDisabledLanes |= r, Ql |= r, u = 4;
                  break e;
                }
                r = St, St = u, r !== null && (St === null ? St = r : St.push.apply(
                  St,
                  r
                ));
              }
              u = f;
            }
            if (r = !1, u !== 2) continue;
          }
        }
        if (u === 1) {
          Oa(e, 0), dl(e, t, 0, !0);
          break;
        }
        e: {
          switch (a = e, r = u, r) {
            case 0:
            case 1:
              throw Error(c(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              dl(
                a,
                t,
                zt,
                !cl
              );
              break e;
            case 2:
              St = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(c(329));
          }
          if ((t & 62914560) === t && (u = rr + 300 - Et(), 10 < u)) {
            if (dl(
              a,
              t,
              zt,
              !cl
            ), ii(a, 0, !0) !== 0) break e;
            pn = t, a.timeoutHandle = ms(
              Pm.bind(
                null,
                a,
                n,
                St,
                cr,
                Zc,
                t,
                zt,
                Ql,
                Ea,
                cl,
                r,
                "Throttled",
                -0,
                0
              ),
              u
            );
            break e;
          }
          Pm(
            a,
            n,
            St,
            cr,
            Zc,
            t,
            zt,
            Ql,
            Ea,
            cl,
            r,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    vn(e);
  }
  function Pm(e, t, n, a, u, r, f, g, S, O, z, L, D, M) {
    e.timeoutHandle = -1;
    var Z = t.subtreeFlags, P = (r & 335544064) === r;
    if (L = null, (P || Z & 8192 || (Z & 16785408) === 16785408) && (L = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: un
    }, At = null, Qm(
      t,
      r,
      L
    ), P && (Z = L, P = e.containerInfo, P = (P.nodeType === 9 ? P : P.ownerDocument).__reactViewTransition, P != null && (Z.count++, Z.waitingForViewTransition = !0, Z = Gu.bind(Z), P.finished.then(Z, Z))), Z = (r & 62914560) === r ? rr - Et() : (r & 4194048) === r ? Km - Et() : 0, Z = s1(
      L,
      Z
    ), Z !== null)) {
      pn = r, e.cancelPendingCommit = Z(
        ip.bind(
          null,
          e,
          t,
          r,
          n,
          a,
          u,
          f,
          g,
          S,
          O,
          z,
          L,
          null,
          D,
          M
        )
      ), dl(e, r, f, !O);
      return;
    }
    ip(
      e,
      t,
      r,
      n,
      a,
      u,
      f,
      g,
      S,
      O,
      z,
      L
    );
  }
  function iS(e) {
    for (var t = e; ; ) {
      var n = t.tag;
      if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null)))
        for (var a = 0; a < n.length; a++) {
          var u = n[a], r = u.getSnapshot;
          u = u.value;
          try {
            if (!wt(r(), u)) return !1;
          } catch {
            return !1;
          }
        }
      if (n = t.child, t.subtreeFlags & 16384 && n !== null)
        n.return = t, t = n;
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
  function dl(e, t, n, a) {
    t = Ff(e, t), t &= ~ir, t &= ~Ql, e.suspendedLanes |= t, e.pingedLanes &= ~t, a && (e.warmLanes |= t), a = e.expirationTimes;
    for (var u = t; 0 < u; ) {
      var r = 31 - Rt(u), f = 1 << r;
      a[r] = -1, u &= ~f;
    }
    n !== 0 && $f(e, n, t);
  }
  function fr() {
    return (Re & 6) === 0 ? (ju(0), !1) : !0;
  }
  function Kc() {
    if (pe !== null) {
      if (we === 0)
        var e = pe.return;
      else
        e = pe, zn = zl = null, nc(e), pa = null, hu = 0, e = pe;
      for (; e !== null; )
        xm(e.alternate, e), e = e.return;
      pe = null;
    }
  }
  function Oa(e, t) {
    var n = e.timeoutHandle;
    return n !== -1 && (e.timeoutHandle = -1, AS(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), pn = 0, Kc(), ze = e, pe = n = An(e.current, null), he = t, we = 0, Mt = null, cl = !1, Ca = Wa(e, t), Qc = !1, Ea = zt = ir = Ql = sl = qe = 0, St = zu = null, Zc = !1, Ln = Ff(e, t), Si(), n;
  }
  function Wm(e, t) {
    de = null, ee.H = Qi, t === ma || t === Ai ? (t = ig(), we = 3) : t === Xo ? (t = ig(), we = 4) : we = t === hc ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, Mt = t, pe === null && (qe = 1, Zi(
      e,
      Bt(t, e.current)
    ));
  }
  function ep() {
    var e = at.current;
    return e === null ? !0 : (he & 4194048) === he ? ct === null : (he & 62914560) === he || (he & 536870912) !== 0 ? e === ct : !1;
  }
  function tp() {
    var e = ee.H;
    return ee.H = Qi, e === null ? Qi : e;
  }
  function np() {
    var e = ee.A;
    return ee.A = aS, e;
  }
  function dr() {
    qe = 4, cl || (he & 4194048) !== he && at.current !== null || (Ca = !0), (sl & 134217727) === 0 && (Ql & 134217727) === 0 || ze === null || dl(
      ze,
      he,
      zt,
      !1
    );
  }
  function $c(e, t, n) {
    var a = Re;
    Re |= 2;
    var u = tp(), r = np();
    (ze !== e || he !== t) && (cr = null, Oa(e, t)), t = !1;
    var f = qe;
    e: do
      try {
        if (we !== 0 && pe !== null) {
          var g = pe, S = Mt;
          switch (we) {
            case 8:
              Kc(), f = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              at.current === null && (t = !0);
              var O = we;
              if (we = 0, Mt = null, Aa(e, g, S, O), n && Ca) {
                f = 0;
                break e;
              }
              break;
            default:
              O = we, we = 0, Mt = null, Aa(e, g, S, O);
          }
        }
        rS(), f = qe;
        break;
      } catch (z) {
        Wm(e, z);
      }
    while (!0);
    return t && e.shellSuspendCounter++, zn = zl = null, Re = a, ee.H = u, ee.A = r, pe === null && (ze = null, he = 0, Si()), f;
  }
  function rS() {
    for (; pe !== null; ) lp(pe);
  }
  function oS(e, t) {
    var n = Re;
    Re |= 2;
    var a = tp(), u = np();
    ze !== e || he !== t ? (cr = null, or = Et() + 500, Oa(e, t)) : Ca = Wa(
      e,
      t
    );
    e: do
      try {
        if (we !== 0 && pe !== null) {
          t = pe;
          var r = Mt;
          t: switch (we) {
            case 1:
              we = 0, Mt = null, Aa(e, t, r, 1);
              break;
            case 2:
            case 9:
              if (ag(r)) {
                we = 0, Mt = null, ap(t);
                break;
              }
              t = function() {
                we !== 2 && we !== 9 || ze !== e || (we = 7), vn(e);
              }, r.then(t, t);
              break e;
            case 3:
              we = 7;
              break e;
            case 4:
              we = 5;
              break e;
            case 7:
              ag(r) ? (we = 0, Mt = null, ap(t)) : (we = 0, Mt = null, Aa(e, t, r, 7));
              break;
            case 5:
              var f = null;
              switch (pe.tag) {
                case 26:
                  f = pe.memoizedState;
                case 5:
                case 27:
                  var g = pe;
                  if (f ? $p(f) : g.stateNode.complete) {
                    we = 0, Mt = null;
                    var S = g.sibling;
                    if (S !== null) pe = S;
                    else {
                      var O = g.return;
                      O !== null ? (pe = O, gr(O)) : pe = null;
                    }
                    break t;
                  }
              }
              we = 0, Mt = null, Aa(e, t, r, 5);
              break;
            case 6:
              we = 0, Mt = null, Aa(e, t, r, 6);
              break;
            case 8:
              Kc(), qe = 6;
              break e;
            default:
              throw Error(c(462));
          }
        }
        cS();
        break;
      } catch (z) {
        Wm(e, z);
      }
    while (!0);
    return zn = zl = null, ee.H = a, ee.A = u, Re = n, pe !== null ? 0 : (ze = null, he = 0, Si(), qe);
  }
  function cS() {
    for (; pe !== null && !Ry(); )
      lp(pe);
  }
  function lp(e) {
    var t = Sm(e.alternate, e, Ln);
    e.memoizedProps = e.pendingProps, t === null ? gr(e) : pe = t;
  }
  function ap(e) {
    var t = e, n = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = dm(
          n,
          t,
          t.pendingProps,
          t.type,
          void 0,
          he
        );
        break;
      case 11:
        t = dm(
          n,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          he
        );
        break;
      case 5:
        nc(t);
        var a = t;
        a === Pe && (me ? (Ti(a), a.tag === 5 && a.stateNode != null && (Ue = a.stateNode)) : (Ti(a), me = !0));
      default:
        xm(n, t), t = pe = Fd(t, Ln), t = Sm(n, t, Ln);
    }
    e.memoizedProps = e.pendingProps, t === null ? gr(e) : pe = t;
  }
  function Aa(e, t, n, a) {
    zn = zl = null, nc(t), pa = null, hu = 0;
    var u = t.return;
    try {
      if (J0(
        e,
        u,
        t,
        n,
        he
      )) {
        qe = 1, Zi(
          e,
          Bt(n, e.current)
        ), pe = null;
        return;
      }
    } catch (r) {
      if (u !== null) throw pe = u, r;
      qe = 1, Zi(
        e,
        Bt(n, e.current)
      ), pe = null;
      return;
    }
    t.flags & 32768 ? (me || a === 1 ? e = !0 : Ca || (he & 536870912) !== 0 ? e = !1 : (cl = e = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = at.current, a !== null && a.tag === 13 && (a.flags |= 16384))), up(t, e)) : gr(t);
  }
  function gr(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        up(
          t,
          cl
        );
        return;
      }
      e = t.return;
      var n = eS(
        t.alternate,
        t,
        Ln
      );
      if (n !== null) {
        pe = n;
        return;
      }
      if (t = t.sibling, t !== null) {
        pe = t;
        return;
      }
      pe = t = e;
    } while (t !== null);
    qe === 0 && (qe = 5);
  }
  function up(e, t) {
    do {
      var n = tS(e.alternate, e);
      if (n !== null) {
        n.flags &= 32767, pe = n;
        return;
      }
      if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
        pe = e;
        return;
      }
      pe = e = n;
    } while (e !== null);
    qe = 6, pe = null;
  }
  function ip(e, t, n, a, u, r, f, g, S, O, z, L) {
    e.cancelPendingCommit = null;
    do
      mr();
    while (Le !== 0);
    if ((Re & 6) !== 0) throw Error(c(327));
    if (t !== null) {
      if (t === e.current) throw Error(c(177));
      e === ze && (pe = ze = null, he = 0), Zl = t, Wt = e, pn = n, Fc = u, $m = a, sS(
        e,
        t,
        n,
        f,
        g,
        S,
        L
      );
    }
  }
  function sS(e, t, n, a, u, r, f) {
    var g = t.lanes | t.childLanes;
    if (Ic = g, g |= Ao, Hy(
      e,
      n,
      g,
      a,
      u,
      r
    ), Ra = null, (n & 335544064) === n ? (Da = L0(e), a = 10262) : (Da = null, a = 10256), (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, vS(ni, function() {
      return Wc(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), Wi = !1, a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
      a = ee.T, ee.T = null, u = re.p, re.p = 2, r = Re, Re |= 4;
      try {
        nS(e, t, n);
      } finally {
        Re = r, re.p = u, ee.T = a;
      }
    }
    Le = 1, Wi ? Ta = HS(
      f,
      e.containerInfo,
      Da,
      Jc,
      kc,
      dS,
      Pc,
      Wc,
      fS
    ) : (Jc(), kc(), Pc());
  }
  function fS(e) {
    if (Le !== 0) {
      var t = Wt.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function dS() {
    Le === 3 && (Le = 0, Ym(Zl, Wt), Le = 4);
  }
  function Jc() {
    if (Le === 1) {
      Le = 0;
      var e = Wt, t = Zl, n = pn, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = ee.T, ee.T = null;
        var u = re.p;
        re.p = 2;
        var r = Re;
        Re |= 4;
        try {
          Ou = nr = !1, qm(t, e, n), n = fs;
          var f = Vd(e.containerInfo), g = n.focusedElem, S = n.selectionRange;
          if (f !== g && g && g.ownerDocument && Hd(
            g.ownerDocument.documentElement,
            g
          )) {
            if (S !== null && To(g)) {
              var O = S.start, z = S.end;
              if (z === void 0 && (z = O), "selectionStart" in g)
                g.selectionStart = O, g.selectionEnd = Math.min(
                  z,
                  g.value.length
                );
              else {
                var L = g.ownerDocument || document, D = L && L.defaultView || window;
                if (D.getSelection) {
                  var M = D.getSelection(), Z = g.textContent.length, P = Math.min(S.start, Z), ge = S.end === void 0 ? P : Math.min(S.end, Z);
                  !M.extend && P > ge && (f = ge, ge = P, P = f);
                  var w = Ud(
                    g,
                    P
                  ), C = Ud(
                    g,
                    ge
                  );
                  if (w && C && (M.rangeCount !== 1 || M.anchorNode !== w.node || M.anchorOffset !== w.offset || M.focusNode !== C.node || M.focusOffset !== C.offset)) {
                    var A = L.createRange();
                    A.setStart(w.node, w.offset), M.removeAllRanges(), P > ge ? (M.addRange(A), M.extend(C.node, C.offset)) : (A.setEnd(C.node, C.offset), M.addRange(A));
                  }
                }
              }
            }
            for (L = [], M = g; M = M.parentNode; )
              M.nodeType === 1 && L.push({
                element: M,
                left: M.scrollLeft,
                top: M.scrollTop
              });
            for (typeof g.focus == "function" && g.focus(), g = 0; g < L.length; g++) {
              var H = L[g];
              H.element.scrollLeft = H.left, H.element.scrollTop = H.top;
            }
          }
          La = !!ss, fs = ss = null;
        } finally {
          Re = r, re.p = u, ee.T = a;
        }
      }
      e.current = t, Le = 2;
    }
  }
  function kc() {
    if (Le === 2) {
      Le = 0;
      var e = Wt, t = Zl, n = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || n) {
        n = ee.T, ee.T = null;
        var a = re.p;
        re.p = 2;
        var u = Re;
        Re |= 4;
        try {
          jm(e, t.alternate, t);
        } finally {
          Re = u, re.p = a, ee.T = n;
        }
      }
      Le = 3;
    }
  }
  function Pc() {
    if (Le === 4 || Le === 3) {
      Le = 0;
      var e = Ta;
      Ta = null, Dy();
      var t = Wt, n = Zl, a = pn, u = $m, r = (a & 335544064) === a ? 10262 : 10256;
      if ((n.subtreeFlags & r) !== 0 || (n.flags & r) !== 0 ? Le = 5 : (Le = 0, Zl = Wt = null, rp(t, t.pendingLanes)), r = t.pendingLanes, r === 0 && (fl = null), io(a), n = n.stateNode, Tt && typeof Tt.onCommitFiberRoot == "function")
        try {
          Tt.onCommitFiberRoot(
            Pa,
            n,
            void 0,
            (n.current.flags & 128) === 128
          );
        } catch {
        }
      if (u !== null) {
        n = ee.T, r = re.p, re.p = 2, ee.T = null;
        try {
          for (var f = t.onRecoverableError, g = 0; g < u.length; g++) {
            var S = u[g];
            f(S.value, {
              componentStack: S.stack
            });
          }
        } finally {
          ee.T = n, re.p = r;
        }
      }
      if (u = Ra, f = Da, Da = null, u !== null && (Ra = null, f === null && (f = []), e !== null))
        for (S = 0; S < u.length; S++)
          n = (0, u[S])(
            f
          ), n !== void 0 && e.finished.finally(n);
      (pn & 3) !== 0 && mr(), vn(t), r = t.pendingLanes, (a & 261930) !== 0 && (r & 42) !== 0 ? t === sr ? Nu++ : (Nu = 0, sr = t) : (Nu = 0, sr = null), ju(0);
    }
  }
  function rp(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, mu(t)));
  }
  function mr() {
    return Ta !== null && (Ta.skipTransition(), Ta = null), Jc(), kc(), Pc(), Wc();
  }
  function Wc() {
    if (Le !== 5) return !1;
    var e = Wt, t = Ic;
    Ic = 0;
    var n = io(pn), a = ee.T, u = re.p;
    try {
      re.p = 32 > n ? 32 : n, ee.T = null, n = Fc, Fc = null;
      var r = Wt, f = pn;
      if (Le = 0, Zl = Wt = null, pn = 0, (Re & 6) !== 0) throw Error(c(331));
      var g = Re;
      if (Re |= 4, Im(r.current), Xm(
        r,
        r.current,
        f,
        n
      ), Re = g, ju(0, !1), Tt && typeof Tt.onPostCommitFiberRoot == "function")
        try {
          Tt.onPostCommitFiberRoot(Pa, r);
        } catch {
        }
      return !0;
    } finally {
      re.p = u, ee.T = a, rp(e, t);
    }
  }
  function op(e, t, n) {
    t = Bt(n, t), t = vc(e.stateNode, t, 2), e = ll(e, t, 2), e !== null && (eu(e, 2), vn(e));
  }
  function Oe(e, t, n) {
    if (e.tag === 3)
      op(e, e, n);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          op(
            t,
            e,
            n
          );
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (fl === null || !fl.has(a))) {
            e = Bt(n, e), n = am(2), a = ll(t, n, 2), a !== null && (um(
              n,
              a,
              t,
              e
            ), eu(a, 2), vn(a));
            break;
          }
        }
        t = t.return;
      }
  }
  function es(e, t, n) {
    var a = e.pingCache;
    if (a === null) {
      a = e.pingCache = new uS();
      var u = /* @__PURE__ */ new Set();
      a.set(t, u);
    } else
      u = a.get(t), u === void 0 && (u = /* @__PURE__ */ new Set(), a.set(t, u));
    u.has(n) || (Qc = !0, u.add(n), e = gS.bind(null, e, t, n), t.then(e, e));
  }
  function gS(e, t, n) {
    var a = e.pingCache;
    a !== null && a.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, ze === e && (he & n) === n && ((qe === 4 || qe === 3 && (he & 62914560) === he && 300 > Et() - rr) && (Re & 2) === 0 ? Oa(e, 0) : ir |= n, Ea === he && (Ea = 0)), vn(e);
  }
  function cp(e, t) {
    t === 0 && (t = Kf()), e = Ol(e, t), e !== null && (eu(e, t), vn(e));
  }
  function mS(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), cp(e, n);
  }
  function pS(e, t) {
    var n = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var a = e.stateNode, u = e.memoizedState;
        u !== null && (n = u.retryLane);
        break;
      case 19:
        a = e.stateNode;
        break;
      case 22:
        a = e.stateNode._retryCache;
        break;
      default:
        throw Error(c(314));
    }
    a !== null && a.delete(t), cp(e, n);
  }
  function vS(e, t) {
    return no(e, t);
  }
  var Ma = null, za = null, ts = !1, pr = !1, ns = !1, gl = 0;
  function vn(e) {
    e !== za && e.next === null && (za === null ? Ma = za = e : za = za.next = e), pr = !0, ts || (ts = !0, yS());
  }
  function ju(e, t) {
    if (!ns && pr) {
      ns = !0;
      do
        for (var n = !1, a = Ma; a !== null; ) {
          if (e !== 0) {
            var u = a.pendingLanes;
            if (u === 0) var r = 0;
            else {
              var f = a.suspendedLanes, g = a.pingedLanes;
              r = (1 << 31 - Rt(42 | e) + 1) - 1, r &= u & ~(f & ~g), r = r & 201326741 ? r & 201326741 | 1 : r ? r | 2 : 0;
            }
            r !== 0 && (n = !0, gp(a, r));
          } else
            r = he, r = ii(
              a,
              a === ze ? r : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (r & 3) === 0 || Wa(a, r) || (n = !0, gp(a, r));
          a = a.next;
        }
      while (n);
      ns = !1;
    }
  }
  function hS() {
    sp();
  }
  function sp() {
    pr = ts = !1;
    var e = 0;
    gl !== 0 && OS() && (e = gl);
    for (var t = Et(), n = null, a = Ma; a !== null; ) {
      var u = a.next, r = fp(a, t);
      r === 0 ? (a.next = null, n === null ? Ma = u : n.next = u, u === null && (za = n)) : (n = a, (e !== 0 || (r & 3) !== 0) && (pr = !0)), a = u;
    }
    Le !== 0 && Le !== 5 || ju(e), gl !== 0 && (gl = 0);
  }
  function fp(e, t) {
    for (var n = e.suspendedLanes, a = e.pingedLanes, u = e.expirationTimes, r = e.pendingLanes & -62914561; 0 < r; ) {
      var f = 31 - Rt(r), g = 1 << f, S = u[f];
      S === -1 ? ((g & n) === 0 || (g & a) !== 0) && (u[f] = Uy(g, t)) : S <= t && (e.expiredLanes |= g), r &= ~g;
    }
    if (t = ze, n = he, n = ii(
      e,
      e === t ? n : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a = e.callbackNode, n === 0 || e === t && (we === 2 || we === 9) || e.cancelPendingCommit !== null)
      return a !== null && a !== null && lo(a), e.callbackNode = null, e.callbackPriority = 0;
    if ((n & 3) === 0 || Wa(e, n)) {
      if (t = n & -n, t === e.callbackPriority) return t;
      switch (a !== null && lo(a), io(n)) {
        case 2:
        case 8:
          n = Zf;
          break;
        case 32:
          n = ni;
          break;
        case 268435456:
          n = If;
          break;
        default:
          n = ni;
      }
      return a = dp.bind(null, e), n = no(n, a), e.callbackPriority = t, e.callbackNode = n, t;
    }
    return a !== null && a !== null && lo(a), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function dp(e, t) {
    if (Le !== 0 && Le !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var n = e.callbackNode;
    if (mr() && e.callbackNode !== n)
      return null;
    var a = he;
    return a = ii(
      e,
      e === ze ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a === 0 ? null : (km(e, a, t), fp(e, Et()), e.callbackNode != null && e.callbackNode === n ? dp.bind(null, e) : null);
  }
  function gp(e, t) {
    if (mr()) return null;
    km(e, t, !0);
  }
  function yS() {
    MS(function() {
      (Re & 6) !== 0 ? no(
        Qf,
        hS
      ) : sp();
    });
  }
  function ls() {
    if (gl === 0) {
      var e = Ul;
      e === 0 && (e = li, li <<= 1, (li & 261888) === 0 && (li = 256)), gl = e;
    }
    return gl;
  }
  function mp(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : fi(e);
  }
  function SS(e, t, n, a, u) {
    if (t === "submit" && n && n.stateNode === u) {
      var r = mp(
        (u[pt] || null).action
      ), f = a.submitter;
      f && (t = (t = f[pt] || null) ? mp(t.formAction) : f.getAttribute("formAction"), t !== null && (r = t, f = null));
      var g = new pi(
        "action",
        "action",
        null,
        a,
        u
      );
      e.push({
        event: g,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (gl !== 0) {
                  var S = new FormData(u, f);
                  fc(
                    n,
                    {
                      pending: !0,
                      data: S,
                      method: u.method,
                      action: r
                    },
                    null,
                    S
                  );
                }
              } else
                typeof r == "function" && (g.preventDefault(), S = new FormData(u, f), fc(
                  n,
                  {
                    pending: !0,
                    data: S,
                    method: u.method,
                    action: r
                  },
                  r,
                  S
                ));
            },
            currentTarget: u
          }
        ]
      });
    }
  }
  for (var as = 0; as < Oo.length; as++) {
    var us = Oo[as], bS = us.toLowerCase(), xS = us[0].toUpperCase() + us.slice(1);
    $t(
      bS,
      "on" + xS
    );
  }
  $t(qd, "onAnimationEnd"), $t(Gd, "onAnimationIteration"), $t(Yd, "onAnimationStart"), $t("dblclick", "onDoubleClick"), $t("focusin", "onFocus"), $t("focusout", "onBlur"), $t(A0, "onTransitionRun"), $t(M0, "onTransitionStart"), $t(z0, "onTransitionCancel"), $t(Xd, "onTransitionEnd"), ea("onMouseEnter", ["mouseout", "mouseover"]), ea("onMouseLeave", ["mouseout", "mouseover"]), ea("onPointerEnter", ["pointerout", "pointerover"]), ea("onPointerLeave", ["pointerout", "pointerover"]), Rl(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Rl(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Rl("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Rl(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Rl(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Rl(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var Uu = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), _S = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Uu)
  );
  function pp(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var a = e[n], u = a.event;
      a = a.listeners;
      e: {
        var r = void 0;
        if (t)
          for (var f = a.length - 1; 0 <= f; f--) {
            var g = a[f], S = g.instance, O = g.currentTarget;
            if (g = g.listener, S !== r && u.isPropagationStopped())
              break e;
            r = g, u.currentTarget = O;
            try {
              r(u);
            } catch (z) {
              yi(z);
            }
            u.currentTarget = null, r = S;
          }
        else
          for (f = 0; f < a.length; f++) {
            if (g = a[f], S = g.instance, O = g.currentTarget, g = g.listener, S !== r && u.isPropagationStopped())
              break e;
            r = g, u.currentTarget = O;
            try {
              r(u);
            } catch (z) {
              yi(z);
            }
            u.currentTarget = null, r = S;
          }
      }
    }
  }
  function ve(e, t) {
    var n = t[ed];
    n === void 0 && (n = t[ed] = /* @__PURE__ */ new Set());
    var a = e + "__bubble";
    n.has(a) || (vp(t, e, 2, !1), n.add(a));
  }
  function is(e, t, n) {
    var a = 0;
    t && (a |= 4), vp(
      n,
      e,
      a,
      t
    );
  }
  var vr = "_reactListening" + Math.random().toString(36).slice(2);
  function rs(e) {
    if (!e[vr]) {
      e[vr] = !0, ld.forEach(function(n) {
        n !== "selectionchange" && (_S.has(n) || is(n, !1, e), is(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[vr] || (t[vr] = !0, is("selectionchange", !1, t));
    }
  }
  function vp(e, t, n, a) {
    switch (uv(t)) {
      case 2:
        var u = m1;
        break;
      case 8:
        u = p1;
        break;
      default:
        u = Ds;
    }
    n = u.bind(
      null,
      t,
      n,
      e
    ), u = void 0, !po || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (u = !0), a ? u !== void 0 ? e.addEventListener(t, n, {
      capture: !0,
      passive: u
    }) : e.addEventListener(t, n, !0) : u !== void 0 ? e.addEventListener(t, n, {
      passive: u
    }) : e.addEventListener(t, n, !1);
  }
  function os(e, t, n, a, u) {
    var r = a;
    if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
      e: for (; ; ) {
        if (a === null) return;
        var f = a.tag;
        if (f === 3 || f === 4) {
          var g = a.stateNode.containerInfo;
          if (g === u) break;
          if (f === 4)
            for (f = a.return; f !== null; ) {
              var S = f.tag;
              if ((S === 3 || S === 4) && f.stateNode.containerInfo === u)
                return;
              f = f.return;
            }
          for (; g !== null; ) {
            if (f = Tl(g), f === null) return;
            if (S = f.tag, S === 5 || S === 6 || S === 26 || S === 27) {
              a = r = f;
              continue e;
            }
            g = g.parentNode;
          }
        }
        a = a.return;
      }
    vd(function() {
      var O = r, z = go(n), L = [];
      e: {
        var D = Qd.get(e);
        if (D !== void 0) {
          var M = pi, Z = e;
          switch (e) {
            case "keypress":
              if (gi(n) === 0) break e;
            case "keydown":
            case "keyup":
              M = i0;
              break;
            case "focusin":
              Z = "focus", M = So;
              break;
            case "focusout":
              Z = "blur", M = So;
              break;
            case "beforeblur":
            case "afterblur":
              M = So;
              break;
            case "click":
              if (n.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              M = Sd;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              M = Ky;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              M = f0;
              break;
            case qd:
            case Gd:
            case Yd:
              M = ky;
              break;
            case Xd:
              M = g0;
              break;
            case "scroll":
            case "scrollend":
              M = Iy;
              break;
            case "wheel":
              M = p0;
              break;
            case "copy":
            case "cut":
            case "paste":
              M = Wy;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              M = xd;
              break;
            case "submit":
              M = c0;
              break;
            case "toggle":
            case "beforetoggle":
              M = h0;
          }
          var P = (t & 4) !== 0, ge = !P && (e === "scroll" || e === "scrollend"), w = P ? D !== null ? D + "Capture" : null : D;
          P = [];
          for (var C = O, A; C !== null; ) {
            var H = C;
            if (A = H.stateNode, H = H.tag, H !== 5 && H !== 26 && H !== 27 || A === null || w === null || (H = lu(C, w), H != null && P.push(
              Hu(C, H, A)
            )), ge) break;
            C = C.return;
          }
          0 < P.length && (D = new M(
            D,
            Z,
            null,
            n,
            z
          ), L.push({ event: D, listeners: P }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (M = e === "mouseover" || e === "pointerover", D = e === "mouseout" || e === "pointerout", M && n !== fo && (Z = n.relatedTarget || n.fromElement) && (Tl(Z) || Z[kl]))
            break e;
          (D || M) && (Z = z.window === z ? z : (M = z.ownerDocument) ? M.defaultView || M.parentWindow : window, D ? (M = n.relatedTarget || n.toElement, D = O, M = M ? Tl(M) : null, M !== null && (ge = d(M), P = M.tag, M !== ge || P !== 5 && P !== 27 && P !== 6) && (M = null)) : (D = null, M = O), D !== M && (P = Sd, H = "onMouseLeave", w = "onMouseEnter", C = "mouse", (e === "pointerout" || e === "pointerover") && (P = xd, H = "onPointerLeave", w = "onPointerEnter", C = "pointer"), ge = D == null ? Z : nu(D), A = M == null ? Z : nu(M), Z = new P(
            H,
            C + "leave",
            D,
            n,
            z
          ), Z.target = ge, Z.relatedTarget = A, H = null, Tl(z) === O && (P = new P(
            w,
            C + "enter",
            M,
            n,
            z
          ), P.target = A, P.relatedTarget = ge, H = P), ge = H, P = D && M ? Q(
            D,
            M,
            CS
          ) : null, D !== null && hp(
            L,
            Z,
            D,
            P,
            !1
          ), M !== null && ge !== null && hp(
            L,
            ge,
            M,
            P,
            !0
          )));
        }
        e: {
          if (D = O ? nu(O) : window, M = D.nodeName && D.nodeName.toLowerCase(), M === "select" || M === "input" && D.type === "file")
            var k = Od;
          else if (Dd(D))
            if (Ad)
              k = D0;
            else {
              k = T0;
              var ye = E0;
            }
          else
            M = D.nodeName, !M || M.toLowerCase() !== "input" || D.type !== "checkbox" && D.type !== "radio" ? O && so(O.elementType) && (k = Od) : k = R0;
          if (k && (k = k(e, O))) {
            wd(
              L,
              k,
              n,
              z
            );
            break e;
          }
          ye && ye(e, D, O);
        }
        switch (ye = O ? nu(O) : window, e) {
          case "focusin":
            (Dd(ye) || ye.contentEditable === "true") && (ia = ye, Ro = O, fu = null);
            break;
          case "focusout":
            fu = Ro = ia = null;
            break;
          case "mousedown":
            Do = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Do = !1, Ld(L, n, z);
            break;
          case "selectionchange":
            if (O0) break;
          case "keydown":
          case "keyup":
            Ld(L, n, z);
        }
        var te;
        if (xo)
          e: {
            switch (e) {
              case "compositionstart":
                var ae = "onCompositionStart";
                break e;
              case "compositionend":
                ae = "onCompositionEnd";
                break e;
              case "compositionupdate":
                ae = "onCompositionUpdate";
                break e;
            }
            ae = void 0;
          }
        else
          ua ? Td(e, n) && (ae = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (ae = "onCompositionStart");
        ae && (_d && n.locale !== "ko" && (ua || ae !== "onCompositionStart" ? ae === "onCompositionEnd" && ua && (te = hd()) : (Kn = z, vo = "value" in Kn ? Kn.value : Kn.textContent, ua = !0)), ye = hr(O, ae), 0 < ye.length && (ae = new bd(
          ae,
          e,
          null,
          n,
          z
        ), L.push({ event: ae, listeners: ye }), te ? ae.data = te : (te = Rd(n), te !== null && (ae.data = te)))), (te = S0 ? b0(e, n) : x0(e, n)) && (ae = hr(O, "onBeforeInput"), 0 < ae.length && (ye = new bd(
          "onBeforeInput",
          "beforeinput",
          null,
          n,
          z
        ), L.push({
          event: ye,
          listeners: ae
        }), ye.data = te)), SS(
          L,
          e,
          O,
          n,
          z
        );
      }
      pp(L, t);
    });
  }
  function Hu(e, t, n) {
    return {
      instance: e,
      listener: t,
      currentTarget: n
    };
  }
  function hr(e, t) {
    for (var n = t + "Capture", a = []; e !== null; ) {
      var u = e, r = u.stateNode;
      if (u = u.tag, u !== 5 && u !== 26 && u !== 27 || r === null || (u = lu(e, n), u != null && a.unshift(
        Hu(e, u, r)
      ), u = lu(e, t), u != null && a.push(
        Hu(e, u, r)
      )), e.tag === 3) return a;
      e = e.return;
    }
    return [];
  }
  function CS(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function hp(e, t, n, a, u) {
    for (var r = t._reactName, f = []; n !== null && n !== a; ) {
      var g = n, S = g.alternate, O = g.stateNode;
      if (g = g.tag, S !== null && S === a) break;
      g !== 5 && g !== 26 && g !== 27 || O === null || (S = O, u ? (O = lu(n, r), O != null && f.unshift(
        Hu(n, O, S)
      )) : u || (O = lu(n, r), O != null && f.push(
        Hu(n, O, S)
      ))), n = n.return;
    }
    f.length !== 0 && e.push({ event: t, listeners: f });
  }
  var ES = /\r\n?/g, TS = /\u0000|\uFFFD/g;
  function yp(e) {
    return (typeof e == "string" ? e : "" + e).replace(ES, `
`).replace(TS, "");
  }
  function Sp(e, t) {
    return t = yp(t), yp(e) === t;
  }
  function Ae(e, t, n, a, u, r) {
    switch (n) {
      case "children":
        if (typeof a == "string")
          t === "body" || t === "textarea" && a === "" || na(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          t !== "body" && na(e, "" + a);
        else return;
        break;
      case "className":
        si(e, "class", a);
        break;
      case "tabIndex":
        si(e, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        si(e, n, a);
        break;
      case "style":
        md(e, a, r);
        return;
      case "data":
        if (t !== "object") {
          si(e, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (t !== "a" || n !== "href")) {
          e.removeAttribute(n);
          break;
        }
        if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(n);
          break;
        }
        a = fi(a), e.setAttribute(n, a);
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          e.setAttribute(
            n,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof r == "function" && (n === "formAction" ? (t !== "input" && Ae(e, t, "name", u.name, u, null), Ae(
            e,
            t,
            "formEncType",
            u.formEncType,
            u,
            null
          ), Ae(
            e,
            t,
            "formMethod",
            u.formMethod,
            u,
            null
          ), Ae(
            e,
            t,
            "formTarget",
            u.formTarget,
            u,
            null
          )) : (Ae(e, t, "encType", u.encType, u, null), Ae(e, t, "method", u.method, u, null), Ae(e, t, "target", u.target, u, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(n);
          break;
        }
        a = fi(a), e.setAttribute(n, a);
        break;
      case "onClick":
        a != null && (e.onclick = un);
        return;
      case "onScroll":
        a != null && ve("scroll", e);
        return;
      case "onScrollEnd":
        a != null && ve("scrollend", e);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(c(61));
          if (n = a.__html, n != null) {
            if (u.children != null) throw Error(c(60));
            (r != null ? r.__html : void 0) !== n && (e.innerHTML = n);
          }
        }
        break;
      case "multiple":
        e.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        e.muted = a && typeof a != "function" && typeof a != "symbol";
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
        if (a == null || typeof a == "function" || typeof a == "boolean" || typeof a == "symbol") {
          e.removeAttribute("xlink:href");
          break;
        }
        n = fi(a), e.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          n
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
        a != null && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(n, a) : e.removeAttribute(n);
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
        a && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
        break;
      case "capture":
      case "download":
        a === !0 ? e.setAttribute(n, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(n, a) : e.removeAttribute(n);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? e.setAttribute(n, a) : e.removeAttribute(n);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? e.removeAttribute(n) : e.setAttribute(n, a);
        break;
      case "popover":
        ve("beforetoggle", e), ve("toggle", e), ci(e, "popover", a);
        break;
      case "xlinkActuate":
        Rn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        Rn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        Rn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        Rn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        Rn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        Rn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        Rn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        Rn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        Rn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        ci(e, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N")
          n = Qy.get(n) || n, ci(e, n, a);
        else return;
    }
    Ce = !0;
  }
  function cs(e, t, n, a, u, r) {
    switch (n) {
      case "style":
        md(e, a, r);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(c(61));
          if (n = a.__html, n != null) {
            if (u.children != null) throw Error(c(60));
            (r != null ? r.__html : void 0) !== n && (e.innerHTML = n);
          }
        }
        break;
      case "children":
        if (typeof a == "string") na(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          na(e, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && ve("scroll", e);
        return;
      case "onScrollEnd":
        a != null && ve("scrollend", e);
        return;
      case "onClick":
        a != null && (e.onclick = un);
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
        if (!ad.hasOwnProperty(n))
          e: {
            if (n[0] === "o" && n[1] === "n" && (u = n.endsWith("Capture"), r = n.slice(2, u ? n.length - 7 : void 0), t = e[pt] || null, t = t != null ? t[n] : null, typeof t == "function" && e.removeEventListener(r, t, u), typeof a == "function")) {
              typeof t != "function" && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(r, a, u);
              break e;
            }
            Ce = !0, n in e ? e[n] = a : a === !0 ? e.setAttribute(n, "") : ci(e, n, a);
          }
        return;
    }
    Ce = !0;
  }
  function rt(e, t, n) {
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
        ve("error", e), ve("load", e);
        var a = !1, u = !1, r;
        for (r in n)
          if (n.hasOwnProperty(r)) {
            var f = n[r];
            if (f != null)
              switch (r) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  u = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(c(137, t));
                default:
                  Ae(e, t, r, f, n, null);
              }
          }
        u && Ae(e, t, "srcSet", n.srcSet, n, null), a && Ae(e, t, "src", n.src, n, null);
        return;
      case "input":
        ve("invalid", e);
        var g = r = f = u = null, S = null, O = null;
        for (a in n)
          if (n.hasOwnProperty(a)) {
            var z = n[a];
            if (z != null)
              switch (a) {
                case "name":
                  u = z;
                  break;
                case "type":
                  f = z;
                  break;
                case "checked":
                  S = z;
                  break;
                case "defaultChecked":
                  O = z;
                  break;
                case "value":
                  r = z;
                  break;
                case "defaultValue":
                  g = z;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (z != null)
                    throw Error(c(137, t));
                  break;
                default:
                  Ae(e, t, a, z, n, null);
              }
          }
        sd(
          e,
          r,
          g,
          S,
          O,
          f,
          u,
          !1
        );
        return;
      case "select":
        ve("invalid", e), a = f = r = null;
        for (u in n)
          if (n.hasOwnProperty(u) && (g = n[u], g != null))
            switch (u) {
              case "value":
                r = g;
                break;
              case "defaultValue":
                f = g;
                break;
              case "multiple":
                a = g;
              default:
                Ae(e, t, u, g, n, null);
            }
        t = r, n = f, e.multiple = !!a, t != null ? ta(e, !!a, t, !1) : n != null && ta(e, !!a, n, !0);
        return;
      case "textarea":
        ve("invalid", e), r = u = a = null;
        for (f in n)
          if (n.hasOwnProperty(f) && (g = n[f], g != null))
            switch (f) {
              case "value":
                a = g;
                break;
              case "defaultValue":
                u = g;
                break;
              case "children":
                r = g;
                break;
              case "dangerouslySetInnerHTML":
                if (g != null) throw Error(c(91));
                break;
              default:
                Ae(e, t, f, g, n, null);
            }
        dd(e, a, u, r);
        return;
      case "option":
        for (S in n)
          if (n.hasOwnProperty(S) && (a = n[S], a != null))
            switch (S) {
              case "selected":
                e.selected = a && typeof a != "function" && typeof a != "symbol";
                break;
              default:
                Ae(e, t, S, a, n, null);
            }
        return;
      case "dialog":
        ve("beforetoggle", e), ve("toggle", e), ve("cancel", e), ve("close", e);
        break;
      case "iframe":
      case "object":
        ve("load", e);
        break;
      case "video":
      case "audio":
        for (a = 0; a < Uu.length; a++)
          ve(Uu[a], e);
        break;
      case "image":
        ve("error", e), ve("load", e);
        break;
      case "details":
        ve("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        ve("error", e), ve("load", e);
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
        for (O in n)
          if (n.hasOwnProperty(O) && (a = n[O], a != null))
            switch (O) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(c(137, t));
              default:
                Ae(e, t, O, a, n, null);
            }
        return;
      default:
        if (so(t)) {
          for (z in n)
            n.hasOwnProperty(z) && (a = n[z], a !== void 0 && cs(
              e,
              t,
              z,
              a,
              n,
              void 0
            ));
          return;
        }
    }
    for (g in n)
      n.hasOwnProperty(g) && (a = n[g], a != null && Ae(e, t, g, a, n, null));
  }
  var RS = {};
  function DS(e, t, n, a) {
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
        var u = null, r = null, f = null, g = null, S = null, O = null, z = null;
        for (M in n) {
          var L = n[M];
          if (n.hasOwnProperty(M) && L != null)
            switch (M) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                S = L;
              default:
                a.hasOwnProperty(M) || Ae(e, t, M, null, a, L);
            }
        }
        for (var D in a) {
          var M = a[D];
          if (L = n[D], a.hasOwnProperty(D) && (M != null || L != null))
            switch (D) {
              case "type":
                M !== L && (Ce = !0), r = M;
                break;
              case "name":
                M !== L && (Ce = !0), u = M;
                break;
              case "checked":
                M !== L && (Ce = !0), O = M;
                break;
              case "defaultChecked":
                M !== L && (Ce = !0), z = M;
                break;
              case "value":
                M !== L && (Ce = !0), f = M;
                break;
              case "defaultValue":
                M !== L && (Ce = !0), g = M;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (M != null)
                  throw Error(c(137, t));
                break;
              default:
                M !== L && Ae(
                  e,
                  t,
                  D,
                  M,
                  a,
                  L
                );
            }
        }
        oo(
          e,
          f,
          g,
          S,
          O,
          z,
          r,
          u
        );
        return;
      case "select":
        M = f = g = D = null;
        for (r in n)
          if (S = n[r], n.hasOwnProperty(r) && S != null)
            switch (r) {
              case "value":
                break;
              case "multiple":
                M = S;
              default:
                a.hasOwnProperty(r) || Ae(
                  e,
                  t,
                  r,
                  null,
                  a,
                  S
                );
            }
        for (u in a)
          if (r = a[u], S = n[u], a.hasOwnProperty(u) && (r != null || S != null))
            switch (u) {
              case "value":
                r !== S && (Ce = !0), D = r;
                break;
              case "defaultValue":
                r !== S && (Ce = !0), g = r;
                break;
              case "multiple":
                r !== S && (Ce = !0), f = r;
              default:
                r !== S && Ae(
                  e,
                  t,
                  u,
                  r,
                  a,
                  S
                );
            }
        t = g, n = f, a = M, D != null ? ta(e, !!n, D, !1) : !!a != !!n && (t != null ? ta(e, !!n, t, !0) : ta(e, !!n, n ? [] : "", !1));
        return;
      case "textarea":
        M = D = null;
        for (g in n)
          if (u = n[g], n.hasOwnProperty(g) && u != null && !a.hasOwnProperty(g))
            switch (g) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ae(e, t, g, null, a, u);
            }
        for (f in a)
          if (u = a[f], r = n[f], a.hasOwnProperty(f) && (u != null || r != null))
            switch (f) {
              case "value":
                u !== r && (Ce = !0), D = u;
                break;
              case "defaultValue":
                u !== r && (Ce = !0), M = u;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (u != null) throw Error(c(91));
                break;
              default:
                u !== r && Ae(e, t, f, u, a, r);
            }
        fd(e, D, M);
        return;
      case "option":
        for (var Z in n)
          if (D = n[Z], n.hasOwnProperty(Z) && D != null && !a.hasOwnProperty(Z))
            switch (Z) {
              case "selected":
                e.selected = !1;
                break;
              default:
                Ae(
                  e,
                  t,
                  Z,
                  null,
                  a,
                  D
                );
            }
        for (S in a)
          if (D = a[S], M = n[S], a.hasOwnProperty(S) && D !== M && (D != null || M != null))
            switch (S) {
              case "selected":
                D !== M && (Ce = !0), e.selected = D && typeof D != "function" && typeof D != "symbol";
                break;
              default:
                Ae(
                  e,
                  t,
                  S,
                  D,
                  a,
                  M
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
        for (var P in n)
          D = n[P], n.hasOwnProperty(P) && D != null && !a.hasOwnProperty(P) && Ae(e, t, P, null, a, D);
        for (O in a)
          if (D = a[O], M = n[O], a.hasOwnProperty(O) && D !== M && (D != null || M != null))
            switch (O) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (D != null)
                  throw Error(c(137, t));
                break;
              default:
                Ae(
                  e,
                  t,
                  O,
                  D,
                  a,
                  M
                );
            }
        return;
      default:
        if (so(t)) {
          for (var ge in n)
            D = n[ge], n.hasOwnProperty(ge) && D !== void 0 && !a.hasOwnProperty(ge) && cs(
              e,
              t,
              ge,
              void 0,
              a,
              D
            );
          for (z in a)
            D = a[z], M = n[z], !a.hasOwnProperty(z) || D === M || D === void 0 && M === void 0 || cs(
              e,
              t,
              z,
              D,
              a,
              M
            );
          return;
        }
    }
    for (var w in n)
      D = n[w], n.hasOwnProperty(w) && D != null && !a.hasOwnProperty(w) && Ae(e, t, w, null, a, D);
    for (L in a)
      D = a[L], M = n[L], !a.hasOwnProperty(L) || D === M || D == null && M == null || Ae(e, t, L, D, a, M);
  }
  function bp(e) {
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
  function wS() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), a = 0; a < n.length; a++) {
        var u = n[a], r = u.transferSize, f = u.initiatorType, g = u.duration;
        if (r && g && bp(f)) {
          for (f = 0, g = u.responseEnd, a += 1; a < n.length; a++) {
            var S = n[a], O = S.startTime;
            if (O > g) break;
            var z = S.transferSize, L = S.initiatorType;
            z && bp(L) && (S = S.responseEnd, f += z * (S < g ? 1 : (g - O) / (S - O)));
          }
          if (--a, t += 8 * (r + f) / (u.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var ss = null, fs = null;
  function Vu(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function xp(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function _p(e, t) {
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
  function Cp(e, t, n, a) {
    return n = Vu(
      n
    ).createElement(e), n[nt] = a, n[pt] = t, rt(n, e, t), ke(n), n;
  }
  function ds(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var gs = null;
  function OS() {
    var e = window.event;
    return e && e.type === "popstate" ? e === gs ? !1 : (gs = e, !0) : (gs = null, !1);
  }
  var ms = typeof setTimeout == "function" ? setTimeout : void 0, AS = typeof clearTimeout == "function" ? clearTimeout : void 0, Ep = typeof Promise == "function" ? Promise : void 0, Tp = typeof requestAnimationFrame == "function" ? requestAnimationFrame : ms, MS = typeof queueMicrotask == "function" ? queueMicrotask : typeof Ep < "u" ? function(e) {
    return Ep.resolve(null).then(e).catch(zS);
  } : ms;
  function zS(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function ml(e) {
    return e === "head";
  }
  function Rp(e, t) {
    var n = t, a = 0;
    do {
      var u = n.nextSibling;
      if (e.removeChild(n), u && u.nodeType === 8)
        if (n = u.data, n === "/$" || n === "/&") {
          if (a === 0) {
            e.removeChild(u), Ba(t);
            return;
          }
          a--;
        } else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&")
          a++;
        else if (n === "html")
          _s(
            e.ownerDocument.documentElement
          );
        else if (n === "head") {
          n = e.ownerDocument.head, _s(n);
          for (var r = n.firstChild; r; ) {
            var f = r.nextSibling, g = r.nodeName;
            r[tu] || g === "SCRIPT" || g === "STYLE" || g === "LINK" && r.rel.toLowerCase() === "stylesheet" || n.removeChild(r), r = f;
          }
        } else
          n === "body" && _s(e.ownerDocument.body);
      n = u;
    } while (n);
    Ba(t);
  }
  function Dp(e, t) {
    var n = e;
    e = 0;
    do {
      var a = n.nextSibling;
      if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), a && a.nodeType === 8)
        if (n = a.data, n === "/$") {
          if (e === 0) break;
          e--;
        } else
          n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || e++;
      n = a;
    } while (n);
  }
  function wp(e, t, n) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, e.style.viewTransitionName = t, n != null && (e.style.viewTransitionClass = n), n = getComputedStyle(e), n.display === "inline") {
      if (t = e.getClientRects(), t.length === 1) var a = 1;
      else
        for (var u = a = 0; u < t.length; u++) {
          var r = t[u];
          0 < r.width && 0 < r.height && a++;
        }
      a === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + n.paddingTop, e.marginBottom = "-" + n.paddingBottom);
    }
  }
  function Op(e, t) {
    e = e.style, t = t.style;
    var n = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    e.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, e.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (n = t.display, e.display = n == null || typeof n == "boolean" ? "" : n, n = t.margin, n != null ? e.margin = n : (n = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = n == null || typeof n == "boolean" ? "" : n, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function NS(e, t, n) {
    return n = n.ownerDocument.defaultView, {
      rect: e,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= n.innerHeight && e.left <= n.innerWidth
    };
  }
  function ps(e) {
    var t = e.getBoundingClientRect(), n = getComputedStyle(e);
    return NS(t, n, e);
  }
  function jS(e) {
    return e.documentElement.clientHeight;
  }
  function US(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function HS(e, t, n, a, u, r, f, g, S) {
    var O = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var z = O.startViewTransition({
        update: function() {
          var D = O.defaultView, M = D.navigation && D.navigation.transition, Z = O.fonts.status;
          a();
          var P = [];
          if (Z === "loaded" && (jS(O), O.fonts.status === "loading" && P.push(O.fonts.ready)), Z = P.length, e !== null)
            for (var ge = e.suspenseyImages, w = 0, C = 0; C < ge.length; C++) {
              var A = ge[C];
              if (!A.complete) {
                var H = A.getBoundingClientRect();
                if (0 < H.bottom && 0 < H.right && H.top < D.innerHeight && H.left < D.innerWidth) {
                  if (w += Jp(A), w > br) {
                    P.length = Z;
                    break;
                  }
                  A = new Promise(
                    US.bind(A)
                  ), P.push(A);
                }
              }
            }
          if (0 < P.length)
            return D = Promise.race([
              Promise.all(P),
              new Promise(function(k) {
                return setTimeout(k, 500);
              })
            ]).then(u, u), (M ? Promise.allSettled([M.finished, D]) : D).then(r, r);
          if (u(), M)
            return M.finished.then(
              r,
              r
            );
          r();
        },
        types: n
      });
      O.__reactViewTransition = z;
      var L = [];
      return z.ready.then(
        function() {
          for (var D = O.documentElement.getAnimations({
            subtree: !0
          }), M = 0; M < D.length; M++) {
            var Z = D[M], P = Z.effect, ge = P.pseudoElement;
            if (ge != null && ge.startsWith("::view-transition")) {
              L.push(Z), Z = P.getKeyframes();
              for (var w = ge = void 0, C = !0, A = 0; A < Z.length; A++) {
                var H = Z[A], k = H.width;
                if (ge === void 0) ge = k;
                else if (ge !== k) {
                  C = !1;
                  break;
                }
                if (k = H.height, w === void 0) w = k;
                else if (w !== k) {
                  C = !1;
                  break;
                }
                delete H.width, delete H.height, H.transform === "none" && delete H.transform;
              }
              C && ge !== void 0 && w !== void 0 && (P.setKeyframes(Z), C = getComputedStyle(
                P.target,
                P.pseudoElement
              ), C.width !== ge || C.height !== w) && (C = Z[0], C.width = ge, C.height = w, C = Z[Z.length - 1], C.width = ge, C.height = w, P.setKeyframes(Z));
            }
          }
          f();
        },
        function(D) {
          O.__reactViewTransition === z && (O.__reactViewTransition = null);
          try {
            if (typeof D == "object" && D !== null)
              switch (D.name) {
                case "InvalidStateError":
                  (D.message === "View transition was skipped because document visibility state is hidden." || D.message === "Skipping view transition because document visibility state has become hidden." || D.message === "Skipping view transition because viewport size changed." || D.message === "Transition was aborted because of invalid state") && (D = null);
              }
            D !== null && S(D);
          } finally {
            a(), u(), f();
          }
        }
      ), z.finished.finally(function() {
        for (var D = 0; D < L.length; D++)
          L[D].cancel();
        O.__reactViewTransition === z && (O.__reactViewTransition = null), g();
      }), z;
    } catch {
      return a(), u(), f(), null;
    }
  }
  function Il(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  Il.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : Y({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
  }, Il.prototype.getAnimations = function() {
    for (var e = this._scope, t = this._selector, n = e.getAnimations({ subtree: !0 }), a = [], u = 0; u < n.length; u++) {
      var r = n[u].effect;
      r !== null && r.target === e && r.pseudoElement === t && a.push(n[u]);
    }
    return a;
  }, Il.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function Ap(e) {
    return {
      name: e,
      group: new Il("group", e),
      imagePair: new Il("image-pair", e),
      old: new Il("old", e),
      new: new Il("new", e)
    };
  }
  function jt(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  jt.prototype.addEventListener = function(e, t, n) {
    var a = null, u = null;
    if (!(n != null && typeof n != "boolean" && (a = n.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var r = this._eventListeners;
      if (zp(r, e, t, n) === -1) {
        var f = this, g = t;
        n != null && typeof n != "boolean" && n.once === !0 && (g = function(S) {
          f.removeEventListener(
            e,
            t,
            n
          ), typeof t == "function" ? t.call(this, S) : t.handleEvent(S);
        }), a !== null && (u = f.removeEventListener.bind(
          f,
          e,
          t,
          n
        ), a.addEventListener("abort", u, { once: !0 }), u = a.removeEventListener.bind(a, "abort", u)), a = Na(n), r.push({
          type: e,
          listener: t,
          optionsOrUseCapture: n,
          attachedListener: g,
          cleanup: u
        }), v(
          this._fragmentFiber.child,
          !1,
          VS,
          e,
          g,
          a
        );
      }
      this._eventListeners = r;
    }
  };
  function VS(e, t, n, a) {
    return V(e).addEventListener(
      t,
      n,
      a
    ), !1;
  }
  jt.prototype.removeEventListener = function(e, t, n) {
    var a = this._eventListeners;
    if (a !== null && (t = zp(
      a,
      e,
      t,
      n
    ), t !== -1)) {
      var u = a[t];
      n = u.attachedListener;
      var r = u.cleanup;
      u = Na(u.optionsOrUseCapture), v(
        this._fragmentFiber.child,
        !1,
        LS,
        e,
        n,
        u
      ), a.splice(t, 1), r !== null && r();
    }
  };
  function LS(e, t, n, a) {
    return V(e).removeEventListener(
      t,
      n,
      a
    ), !1;
  }
  function Na(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function Mp(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function zp(e, t, n, a) {
    if (e.length === 0) return -1;
    a = Mp(a);
    for (var u = 0; u < e.length; u++) {
      var r = e[u];
      if (r.type === t && r.listener === n && Mp(r.optionsOrUseCapture) === a)
        return u;
    }
    return -1;
  }
  jt.prototype.dispatchEvent = function(e) {
    var t = x(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = V(t);
    var n = this._eventListeners;
    if (n !== null && 0 < n.length || !e.bubbles) {
      var a = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (n)
        for (var u = 0; u < n.length; u++) {
          var r = n[u];
          a.addEventListener(
            r.type,
            r.attachedListener,
            Na(r.optionsOrUseCapture)
          );
        }
      if (t.appendChild(a), e = a.dispatchEvent(e), n)
        for (u = 0; u < n.length; u++)
          r = n[u], a.removeEventListener(
            r.type,
            r.attachedListener,
            Na(r.optionsOrUseCapture)
          );
      return t.removeChild(a), e;
    }
    return t.dispatchEvent(e);
  }, jt.prototype.focus = function(e) {
    v(
      this._fragmentFiber.child,
      !0,
      Np,
      e,
      void 0,
      void 0
    );
  };
  function Np(e, t) {
    return e.tag === 6 ? !1 : (e = V(e), JS(e, t));
  }
  jt.prototype.focusLast = function(e) {
    var t = [];
    v(
      this._fragmentFiber.child,
      !0,
      vs,
      t,
      void 0,
      void 0
    );
    for (var n = t.length - 1; 0 <= n && !Np(t[n], e); n--) ;
  };
  function vs(e, t) {
    return t.push(e), !1;
  }
  jt.prototype.blur = function() {
    var e = x(
      this._fragmentFiber
    );
    e !== null && (e = V(e), e = Vu(e).activeElement, e !== null && v(
      this._fragmentFiber.child,
      !1,
      BS,
      e,
      void 0,
      void 0
    ));
  };
  function BS(e, t) {
    return e.tag === 6 ? !1 : (e = V(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  jt.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), v(
      this._fragmentFiber.child,
      !1,
      qS,
      e,
      void 0,
      void 0
    );
  };
  function qS(e, t) {
    return e.tag === 6 || (e = V(e), t.observe(e)), !1;
  }
  jt.prototype.unobserveUsing = function(e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      t.delete(e), v(
        this._fragmentFiber.child,
        !1,
        GS,
        e,
        void 0,
        void 0
      );
      for (var n = t = 0; n < en.length; n++) {
        var a = en[n];
        a.fragmentInstance === this && a.observer === e ? e.unobserve(a.instance) : en[t++] = a;
      }
      en.length = t;
    }
  };
  function GS(e, t) {
    return e.tag === 6 || (e = V(e), t.unobserve(e)), !1;
  }
  var en = [], hs = !1;
  function YS(e, t, n) {
    en.push({
      fragmentInstance: e,
      observer: t,
      instance: n
    }), hs || (hs = !0, kS(function() {
      hs = !1;
      var a = en;
      en = [];
      for (var u = 0; u < a.length; u++) {
        var r = a[u];
        r.observer.unobserve(r.instance);
      }
    }));
  }
  jt.prototype.getClientRects = function() {
    var e = [];
    return v(
      this._fragmentFiber.child,
      !1,
      XS,
      e,
      void 0,
      void 0
    ), e;
  };
  function XS(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var n = e.ownerDocument.createRange();
      n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
    } else
      e = V(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  jt.prototype.getRootNode = function(e) {
    var t = x(
      this._fragmentFiber
    );
    return t === null ? this : V(t).getRootNode(e);
  }, jt.prototype.compareDocumentPosition = function(e) {
    var t = x(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var n = [];
    v(
      this._fragmentFiber.child,
      !1,
      vs,
      n,
      void 0,
      void 0
    );
    var a = V(t);
    if (n.length === 0) {
      if (n = a, R(this._fragmentFiber)) {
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
        t != null && (n = t);
      }
      t = this._fragmentFiber;
      var u = a = n.compareDocumentPosition(e);
      return n === e ? u = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (n = j(t)[1], n === null ? u = Node.DOCUMENT_POSITION_PRECEDING : (e = V(n).compareDocumentPosition(
        e
      ), u = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), u |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = V(n[0]), u = V(n[n.length - 1]);
    var r = R(this._fragmentFiber) ? t.parentElement : a;
    if (r == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = r.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, r = r.compareDocumentPosition(u) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var f = t.compareDocumentPosition(e), g = u.compareDocumentPosition(e), S = f & Node.DOCUMENT_POSITION_CONTAINED_BY || g & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return g = a && r && f & Node.DOCUMENT_POSITION_FOLLOWING && g & Node.DOCUMENT_POSITION_PRECEDING, t = a && t === e || r && u === e || S || g ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && t === e || !r && u === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : f, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || QS(
      t,
      this._fragmentFiber,
      n[0],
      n[n.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function QS(e, t, n, a, u) {
    var r = Tl(u);
    if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (n = !!r)
        e: {
          for (; r !== null; ) {
            if (r.tag === 7 && (r === t || r.alternate === t)) {
              n = !0;
              break e;
            }
            r = r.return;
          }
          n = !1;
        }
      return n;
    }
    if (e & Node.DOCUMENT_POSITION_CONTAINS) {
      if (r === null)
        return r = u.ownerDocument, u === r || u === r.documentElement || u === r.body;
      e: {
        for (r = t, t = x(t); r !== null; ) {
          if (!(r.tag !== 5 && r.tag !== 3 && r.tag !== 27 || r !== t && r.alternate !== t)) {
            r = !0;
            break e;
          }
          r = r.return;
        }
        r = !1;
      }
      return r;
    }
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!r) && !(t = r === n) && (t = Q(
      n,
      r,
      U
    ), t === null ? t = !1 : (v(
      t,
      !0,
      G,
      r,
      n
    ), r = q, q = null, t = r !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!r) && !(t = r === a) && (t = Q(
      a,
      r,
      U
    ), t === null ? t = !1 : (v(
      t,
      !0,
      W,
      r,
      a
    ), r = q, K = q = null, t = r !== null)), t) : !1;
  }
  function jp(e, t) {
    var n = e.ownerDocument.createRange();
    n.selectNodeContents(e), e = n.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  jt.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(c(566));
    var t = [];
    v(
      this._fragmentFiber.child,
      !1,
      vs,
      t,
      void 0,
      void 0
    );
    var n = e !== !1;
    if (t.length === 0) {
      var a = j(
        this._fragmentFiber
      );
      if (a = n ? a[1] || a[0] || x(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        e = V(a), jp(e, n);
        return;
      }
      if (a = V(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          n = "host" in a ? a.host : null, n !== null && n.scrollIntoView(e);
          return;
        }
        a.scrollIntoView(e);
      }
    }
    for (a = n ? t.length - 1 : 0; a !== (n ? -1 : t.length); ) {
      var u = t[a];
      u.tag === 6 ? (u = V(u), jp(u, n)) : V(u).scrollIntoView(e), a += n ? -1 : 1;
    }
  };
  function ZS(e, t) {
    return e = V(e), Up(e, t), !1;
  }
  function Up(e, t) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(t);
  }
  function Hp(e, t) {
    var n = t._eventListeners;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var u = n[a];
        e.addEventListener(
          u.type,
          u.attachedListener,
          Na(u.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(r) {
      for (var f = 0, g = 0; g < en.length; g++) {
        var S = en[g];
        (S.fragmentInstance !== t || S.observer !== r || S.instance !== e) && (en[f++] = S);
      }
      en.length = f, r.observe(e);
    }), Up(e, t));
  }
  function IS(e, t) {
    var n = t._eventListeners;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var u = n[a];
        e.removeEventListener(
          u.type,
          u.attachedListener,
          Na(u.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(r) {
      typeof r.rootMargin == "string" ? YS(
        t,
        r,
        e
      ) : r.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(t));
  }
  function ys(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var n = t;
      switch (t = t.nextSibling, n.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          ys(n), oi(n);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (n.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(n);
    }
  }
  function FS(e, t, n, a) {
    for (; e.nodeType === 1; ) {
      var u = n;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!a && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (a) {
        if (!e[tu])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (r = e.getAttribute("rel"), r === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (r !== u.rel || e.getAttribute("href") !== (u.href == null || u.href === "" ? null : u.href) || e.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin) || e.getAttribute("title") !== (u.title == null ? null : u.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (r = e.getAttribute("src"), (r !== (u.src == null ? null : u.src) || e.getAttribute("type") !== (u.type == null ? null : u.type) || e.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin)) && r && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var r = u.name == null ? null : "" + u.name;
        if (u.type === "hidden" && e.getAttribute("name") === r)
          return e;
      } else return e;
      if (e = Qt(e.nextSibling), e === null) break;
    }
    return null;
  }
  function KS(e, t, n) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = Qt(e.nextSibling), e === null)) return null;
    return e;
  }
  function Vp(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = Qt(e.nextSibling), e === null)) return null;
    return e;
  }
  function Ss(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function bs(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function $S(e, t) {
    var n = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || n.readyState !== "loading")
      t();
    else {
      var a = function() {
        t(), n.removeEventListener("DOMContentLoaded", a);
      };
      n.addEventListener("DOMContentLoaded", a), e._reactRetry = a;
    }
  }
  function Qt(e) {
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
  var xs = null;
  function Lp(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "/$" || n === "/&") {
          if (t === 0)
            return Qt(e.nextSibling);
          t--;
        } else
          n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function Bp(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
          if (t === 0) return e;
          t--;
        } else n !== "/$" && n !== "/&" || t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function JS(e, t) {
    function n() {
      a = !0;
    }
    if (e.ownerDocument.activeElement === e) return !0;
    var a = !1;
    try {
      e.ownerDocument.addEventListener("focus", n, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
    } finally {
      e.ownerDocument.removeEventListener("focus", n, !0);
    }
    return a;
  }
  function kS(e) {
    Tp(function() {
      Tp(function(t) {
        return e(t);
      });
    });
  }
  function qp(e, t, n) {
    switch (t = Vu(n), e) {
      case "html":
        if (e = t.documentElement, !e) throw Error(c(452));
        return e;
      case "head":
        if (e = t.head, !e) throw Error(c(453));
        return e;
      case "body":
        if (e = t.body, !e) throw Error(c(454));
        return e;
      default:
        throw Error(c(451));
    }
  }
  function Gp(e, t, n) {
    for (var a in n) {
      var u = n[a];
      n.hasOwnProperty(a) && u != null && Ae(e, t, a, null, RS, u);
    }
    n.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === un && (e.onclick = null), oi(e);
  }
  function _s(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    oi(e);
  }
  var Zt = /* @__PURE__ */ new Map(), Yp = /* @__PURE__ */ new Set();
  function Lu(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var Bn = re.d;
  re.d = {
    f: PS,
    r: WS,
    D: e1,
    C: t1,
    L: n1,
    m: l1,
    X: u1,
    S: a1,
    M: i1
  };
  function PS() {
    var e = Bn.f(), t = fr();
    return e || t;
  }
  function WS(e) {
    var t = Pl(e);
    t !== null && t.tag === 5 && t.type === "form" ? Qg(t) : Bn.r(e);
  }
  var ja = typeof document > "u" ? null : document;
  function Xp(e, t, n) {
    var a = ja;
    if (a && typeof t == "string" && t) {
      var u = Vt(t);
      u = 'link[rel="' + e + '"][href="' + u + '"]', typeof n == "string" && (u += '[crossorigin="' + n + '"]'), Yp.has(u) || (Yp.add(u), e = { rel: e, crossOrigin: n, href: t }, a.querySelector(u) === null && (t = a.createElement("link"), rt(t, "link", e), ke(t), a.head.appendChild(t)));
    }
  }
  function e1(e) {
    Bn.D(e), Xp("dns-prefetch", e, null);
  }
  function t1(e, t) {
    Bn.C(e, t), Xp("preconnect", e, t);
  }
  function n1(e, t, n) {
    Bn.L(e, t, n);
    var a = ja;
    if (a && e && t) {
      var u = 'link[rel="preload"][as="' + Vt(t) + '"]';
      t === "image" && n && n.imageSrcSet ? (u += '[imagesrcset="' + Vt(
        n.imageSrcSet
      ) + '"]', typeof n.imageSizes == "string" && (u += '[imagesizes="' + Vt(
        n.imageSizes
      ) + '"]')) : u += '[href="' + Vt(e) + '"]';
      var r = u;
      switch (t) {
        case "style":
          r = Ua(e);
          break;
        case "script":
          r = Ha(e);
      }
      if (!(Zt.has(r) || (e = Y(
        {
          rel: "preload",
          href: t === "image" && n && n.imageSrcSet ? void 0 : e,
          as: t
        },
        n
      ), Zt.set(r, e), a.querySelector(u) !== null || t === "style" && a.querySelector(Bu(r)) || t === "script" && a.querySelector(qu(r))))) {
        var f = a.createElement("link");
        rt(f, "link", e), t === "style" && (f[ri] = !0, f.onload = f.onerror = function() {
          nd(f);
        }), ke(f), a.head.appendChild(f);
      }
    }
  }
  function l1(e, t) {
    Bn.m(e, t);
    var n = ja;
    if (n && e) {
      var a = t && typeof t.as == "string" ? t.as : "script", u = 'link[rel="modulepreload"][as="' + Vt(a) + '"][href="' + Vt(e) + '"]', r = u;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          r = Ha(e);
      }
      if (!Zt.has(r) && (e = Y({ rel: "modulepreload", href: e }, t), Zt.set(r, e), n.querySelector(u) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (n.querySelector(qu(r)))
              return;
        }
        a = n.createElement("link"), rt(a, "link", e), ke(a), n.head.appendChild(a);
      }
    }
  }
  function a1(e, t, n) {
    Bn.S(e, t, n);
    var a = ja;
    if (a && e) {
      var u = Wl(a).hoistableStyles, r = Ua(e);
      t = t || "default";
      var f = u.get(r);
      if (!f) {
        var g = { loading: 0, preload: null };
        if (f = a.querySelector(
          Bu(r)
        ))
          g.loading = 5;
        else {
          e = Y(
            { rel: "stylesheet", href: e, "data-precedence": t },
            n
          ), (n = Zt.get(r)) && Cs(e, n);
          var S = f = a.createElement("link");
          ke(S), rt(S, "link", e), S._p = new Promise(function(O, z) {
            S.onload = O, S.onerror = z;
          }), S.addEventListener("load", function() {
            g.loading |= 1;
          }), S.addEventListener("error", function() {
            g.loading |= 2;
          }), g.loading |= 4, yr(f, t, a);
        }
        f = {
          type: "stylesheet",
          instance: f,
          count: 1,
          state: g
        }, u.set(r, f);
      }
    }
  }
  function u1(e, t) {
    Bn.X(e, t);
    var n = ja;
    if (n && e) {
      var a = Wl(n).hoistableScripts, u = Ha(e), r = a.get(u);
      r || (r = n.querySelector(qu(u)), r || (e = Y({ src: e, async: !0 }, t), (t = Zt.get(u)) && Es(e, t), r = n.createElement("script"), ke(r), rt(r, "link", e), n.head.appendChild(r)), r = {
        type: "script",
        instance: r,
        count: 1,
        state: null
      }, a.set(u, r));
    }
  }
  function i1(e, t) {
    Bn.M(e, t);
    var n = ja;
    if (n && e) {
      var a = Wl(n).hoistableScripts, u = Ha(e), r = a.get(u);
      r || (r = n.querySelector(qu(u)), r || (e = Y({ src: e, async: !0, type: "module" }, t), (t = Zt.get(u)) && Es(e, t), r = n.createElement("script"), ke(r), rt(r, "link", e), n.head.appendChild(r)), r = {
        type: "script",
        instance: r,
        count: 1,
        state: null
      }, a.set(u, r));
    }
  }
  function Qp(e, t, n, a) {
    var u = (u = Zn.current) ? Lu(u) : null;
    if (!u) throw Error(c(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof n.precedence == "string" && typeof n.href == "string" ? (n = Ua(n.href), t = Wl(
          u
        ).hoistableStyles, a = t.get(n), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(n, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
          e = Ua(n.href);
          var r = Wl(
            u
          ).hoistableStyles, f = r.get(e);
          if (f || (u = u.ownerDocument || u, f = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, r.set(e, f), (r = u.querySelector(
            Bu(e)
          )) ? r._p || (f.instance = r, f.state.loading = 5) : (r = Zt.get(e), r || (r = {
            rel: "preload",
            as: "style",
            href: n.href,
            crossOrigin: n.crossOrigin,
            integrity: n.integrity,
            media: n.media,
            hrefLang: n.hrefLang,
            referrerPolicy: n.referrerPolicy
          }, Zt.set(e, r)), r1(
            u,
            e,
            r,
            f.state
          ))), t && a === null)
            throw Error(c(528, ""));
          return f;
        }
        if (t && a !== null)
          throw Error(c(529, ""));
        return null;
      case "script":
        return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = Ha(n), t = Wl(
          u
        ).hoistableScripts, a = t.get(n), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(n, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(c(444, e));
    }
  }
  function Ua(e) {
    return 'href="' + Vt(e) + '"';
  }
  function Bu(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function Zp(e) {
    return Y({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function r1(e, t, n, a) {
    if (t = e.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[ri] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[ri] = !0, t.onload = t.onerror = nd.bind(null, t), rt(t, "link", n), ke(t), e.head.appendChild(t);
    a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function Ha(e) {
    return '[src="' + Vt(e) + '"]';
  }
  function qu(e) {
    return "script[async]" + e;
  }
  function Ip(e, t, n) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var a = e.querySelector(
            'style[data-href~="' + Vt(n.href) + '"]'
          );
          if (a)
            return t.instance = a, ke(a), a;
          var u = Y({}, n, {
            "data-href": n.href,
            "data-precedence": n.precedence,
            href: null,
            precedence: null
          });
          return a = (e.ownerDocument || e).createElement(
            "style"
          ), ke(a), rt(a, "style", u), yr(a, n.precedence, e), t.instance = a;
        case "stylesheet":
          u = Ua(n.href);
          var r = e.querySelector(
            Bu(u)
          );
          if (r)
            return t.state.loading |= 4, t.instance = r, ke(r), r;
          a = Zp(n), (u = Zt.get(u)) && Cs(a, u), r = (e.ownerDocument || e).createElement("link"), ke(r);
          var f = r;
          return f._p = new Promise(function(g, S) {
            f.onload = g, f.onerror = S;
          }), rt(r, "link", a), t.state.loading |= 4, yr(r, n.precedence, e), t.instance = r;
        case "script":
          return r = Ha(n.src), (u = e.querySelector(
            qu(r)
          )) ? (t.instance = u, ke(u), u) : (a = n, (u = Zt.get(r)) && (a = Y({}, n), Es(a, u)), e = e.ownerDocument || e, u = e.createElement("script"), ke(u), rt(u, "link", a), e.head.appendChild(u), t.instance = u);
        case "void":
          return null;
        default:
          throw Error(c(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (a = t.instance, t.state.loading |= 4, yr(a, n.precedence, e));
    return t.instance;
  }
  function yr(e, t, n) {
    for (var a = n.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), u = a.length ? a[a.length - 1] : null, r = u, f = 0; f < a.length; f++) {
      var g = a[f];
      if (g.dataset.precedence === t) r = g;
      else if (r !== u) break;
    }
    r ? r.parentNode.insertBefore(e, r.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
  }
  function Cs(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function Es(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var Sr = null;
  function Fp(e, t, n) {
    if (Sr === null) {
      var a = /* @__PURE__ */ new Map(), u = Sr = /* @__PURE__ */ new Map();
      u.set(n, a);
    } else
      u = Sr, a = u.get(n), a || (a = /* @__PURE__ */ new Map(), u.set(n, a));
    if (a.has(e)) return a;
    for (a.set(e, null), n = n.getElementsByTagName(e), u = 0; u < n.length; u++) {
      var r = n[u];
      if (!(r[tu] || r[nt] || e === "link" && r.getAttribute("rel") === "stylesheet") && r.namespaceURI !== "http://www.w3.org/2000/svg") {
        var f = r.getAttribute(t) || "";
        f = e + f;
        var g = a.get(f);
        g ? g.push(r) : a.set(f, [r]);
      }
    }
    return a;
  }
  function Ts(e, t, n) {
    e = e.ownerDocument || e, e.head.insertBefore(
      n,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function o1(e, t, n) {
    if (n === 1 || t.itemProp != null) return !1;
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
  function Kp(e, t) {
    return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function $p(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function Jp(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function kp(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += Jp(t), e.suspenseyImages.push(t)), e = f1.bind(e), t.decode().then(e, e));
  }
  function c1(e, t, n, a) {
    if (n.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (n.state.loading & 4) === 0) {
      if (n.instance === null) {
        var u = Ua(a.href), r = t.querySelector(
          Bu(u)
        );
        if (r) {
          t = r._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = Gu.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = r, ke(r);
          return;
        }
        r = t.ownerDocument || t, a = Zp(a), (u = Zt.get(u)) && Cs(a, u), r = r.createElement("link"), ke(r);
        var f = r;
        f._p = new Promise(function(g, S) {
          f.onload = g, f.onerror = S;
        }), rt(r, "link", a), n.instance = r;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && (n.state.loading & 3) === 0 && (e.count++, n = Gu.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
    }
  }
  var br = 0;
  function s1(e, t) {
    return e.stylesheets && e.count === 0 && _r(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
      var a = setTimeout(function() {
        if (e.stylesheets && _r(e, e.stylesheets), e.unsuspend) {
          var r = e.unsuspend;
          e.unsuspend = null, r();
        }
      }, 6e4 + t);
      0 < e.imgBytes && br === 0 && (br = 62500 * wS());
      var u = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && _r(e, e.stylesheets), e.unsuspend)) {
            var r = e.unsuspend;
            e.unsuspend = null, r();
          }
        },
        (e.imgBytes > br ? 50 : 800) + t
      );
      return e.unsuspend = n, function() {
        e.unsuspend = null, clearTimeout(a), clearTimeout(u);
      };
    } : null;
  }
  function Pp(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) _r(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function Gu() {
    this.count--, Pp(this);
  }
  function f1() {
    this.imgCount--, Pp(this);
  }
  var xr = null;
  function _r(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, xr = /* @__PURE__ */ new Map(), t.forEach(d1, e), xr = null, Gu.call(e));
  }
  function d1(e, t) {
    if (!(t.state.loading & 4)) {
      var n = xr.get(e);
      if (n) var a = n.get(null);
      else {
        n = /* @__PURE__ */ new Map(), xr.set(e, n);
        for (var u = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), r = 0; r < u.length; r++) {
          var f = u[r];
          (f.nodeName === "LINK" || f.getAttribute("media") !== "not all") && (n.set(f.dataset.precedence, f), a = f);
        }
        a && n.set(null, a);
      }
      u = t.instance, f = u.getAttribute("data-precedence"), r = n.get(f) || a, r === a && n.set(null, u), n.set(f, u), this.count++, a = Gu.bind(this), u.addEventListener("load", a), u.addEventListener("error", a), r ? r.parentNode.insertBefore(u, r.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(u, e.firstChild)), t.state.loading |= 4;
    }
  }
  var Va = {
    $$typeof: Ne,
    Provider: null,
    Consumer: null,
    _currentValue: En,
    _currentValue2: En,
    _threadCount: 0
  };
  function g1(e, t, n, a, u, r, f, g, S) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = ao(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = ao(0), this.hiddenUpdates = ao(null), this.identifierPrefix = a, this.onUncaughtError = u, this.onCaughtError = r, this.onRecoverableError = f, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = S, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Wp(e, t, n, a, u, r, f, g, S, O, z, L) {
    return e = new g1(
      e,
      t,
      n,
      f,
      S,
      O,
      z,
      L,
      g
    ), t = 1, r === !0 && (t |= 24), r = vt(3, null, null, t), e.current = r, r.stateNode = e, t = qo(), t.refCount++, e.pooledCache = t, t.refCount++, r.memoizedState = {
      element: a,
      isDehydrated: n,
      cache: t
    }, Qo(r), e;
  }
  function ev(e) {
    return e ? (e = ca, e) : ca;
  }
  function tv(e, t, n, a, u, r) {
    u = ev(u), a.context === null ? a.context = u : a.pendingContext = u, a = nl(t), a.payload = { element: n }, r = r === void 0 ? null : r, r !== null && (a.callback = r), n = ll(e, a, t), n !== null && (bt(n, e, t), yu(n, e, t));
  }
  function nv(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function Rs(e, t) {
    nv(e, t), (e = e.alternate) && nv(e, t);
  }
  function lv(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Ol(e, 67108864);
      t !== null && bt(t, e, 67108864), Rs(e, 67108864);
    }
  }
  function av(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Nt();
      t = uo(t);
      var n = Ol(e, t);
      n !== null && bt(n, e, t), Rs(e, t);
    }
  }
  var La = !0;
  function m1(e, t, n, a) {
    var u = ee.T;
    ee.T = null;
    var r = re.p;
    try {
      re.p = 2, Ds(e, t, n, a);
    } finally {
      re.p = r, ee.T = u;
    }
  }
  function p1(e, t, n, a) {
    var u = ee.T;
    ee.T = null;
    var r = re.p;
    try {
      re.p = 8, Ds(e, t, n, a);
    } finally {
      re.p = r, ee.T = u;
    }
  }
  function Ds(e, t, n, a) {
    if (La) {
      var u = ws(a);
      if (u === null)
        os(
          e,
          t,
          a,
          Cr,
          n
        ), iv(e, a);
      else if (h1(
        u,
        e,
        t,
        n,
        a
      ))
        a.stopPropagation();
      else if (iv(e, a), t & 4 && -1 < v1.indexOf(e)) {
        for (; u !== null; ) {
          var r = Pl(u);
          if (r !== null)
            switch (r.tag) {
              case 3:
                if (r = r.stateNode, r.current.memoizedState.isDehydrated) {
                  var f = El(r.pendingLanes);
                  if (f !== 0) {
                    var g = r;
                    for (g.pendingLanes |= 2, g.entangledLanes |= 2; f; ) {
                      var S = 1 << 31 - Rt(f);
                      g.entanglements[1] |= S, f &= ~S;
                    }
                    vn(r), (Re & 6) === 0 && (or = Et() + 500, ju(0));
                  }
                }
                break;
              case 31:
              case 13:
                g = Ol(r, 2), g !== null && bt(g, r, 2), fr(), Rs(r, 2);
            }
          if (r = ws(a), r === null && os(
            e,
            t,
            a,
            Cr,
            n
          ), r === u) break;
          u = r;
        }
        u !== null && a.stopPropagation();
      } else
        os(
          e,
          t,
          a,
          null,
          n
        );
    }
  }
  function ws(e) {
    return e = go(e), Os(e);
  }
  var Cr = null;
  function Os(e) {
    if (Cr = null, e = Tl(e), e !== null) {
      var t = d(e);
      if (t === null) e = null;
      else {
        var n = t.tag;
        if (n === 13) {
          if (e = m(t), e !== null) return e;
          e = null;
        } else if (n === 31) {
          if (e = p(t), e !== null) return e;
          e = null;
        } else if (n === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return Cr = e, null;
  }
  function uv(e) {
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
        switch (wy()) {
          case Qf:
            return 2;
          case Zf:
            return 8;
          case ni:
          case Oy:
            return 32;
          case If:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var As = !1, pl = null, vl = null, hl = null, Yu = /* @__PURE__ */ new Map(), Xu = /* @__PURE__ */ new Map(), yl = [], v1 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function iv(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        pl = null;
        break;
      case "dragenter":
      case "dragleave":
        vl = null;
        break;
      case "mouseover":
      case "mouseout":
        hl = null;
        break;
      case "pointerover":
      case "pointerout":
        Yu.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Xu.delete(t.pointerId);
    }
  }
  function Qu(e, t, n, a, u, r) {
    return e === null || e.nativeEvent !== r ? (e = {
      blockedOn: t,
      domEventName: n,
      eventSystemFlags: a,
      nativeEvent: r,
      targetContainers: [u]
    }, t !== null && (t = Pl(t), t !== null && lv(t)), e) : (e.eventSystemFlags |= a, t = e.targetContainers, u !== null && t.indexOf(u) === -1 && t.push(u), e);
  }
  function h1(e, t, n, a, u) {
    switch (t) {
      case "focusin":
        return pl = Qu(
          pl,
          e,
          t,
          n,
          a,
          u
        ), !0;
      case "dragenter":
        return vl = Qu(
          vl,
          e,
          t,
          n,
          a,
          u
        ), !0;
      case "mouseover":
        return hl = Qu(
          hl,
          e,
          t,
          n,
          a,
          u
        ), !0;
      case "pointerover":
        var r = u.pointerId;
        return Yu.set(
          r,
          Qu(
            Yu.get(r) || null,
            e,
            t,
            n,
            a,
            u
          )
        ), !0;
      case "gotpointercapture":
        return r = u.pointerId, Xu.set(
          r,
          Qu(
            Xu.get(r) || null,
            e,
            t,
            n,
            a,
            u
          )
        ), !0;
    }
    return !1;
  }
  function rv(e) {
    var t = Tl(e.target);
    if (t !== null) {
      var n = d(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = m(n), t !== null) {
            e.blockedOn = t, Wf(e.priority, function() {
              av(n);
            });
            return;
          }
        } else if (t === 31) {
          if (t = p(n), t !== null) {
            e.blockedOn = t, Wf(e.priority, function() {
              av(n);
            });
            return;
          }
        } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function Er(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = ws(e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var a = new n.constructor(
          n.type,
          n
        );
        fo = a, n.target.dispatchEvent(a), fo = null;
      } else
        return t = Pl(n), t !== null && lv(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function ov(e, t, n) {
    Er(e) && n.delete(t);
  }
  function y1() {
    As = !1, pl !== null && Er(pl) && (pl = null), vl !== null && Er(vl) && (vl = null), hl !== null && Er(hl) && (hl = null), Yu.forEach(ov), Xu.forEach(ov);
  }
  function Tr(e, t) {
    e.blockedOn === t && (e.blockedOn = null, As || (As = !0, l.unstable_scheduleCallback(
      l.unstable_NormalPriority,
      y1
    )));
  }
  var Rr = null;
  function cv(e) {
    Rr !== e && (Rr = e, l.unstable_scheduleCallback(
      l.unstable_NormalPriority,
      function() {
        Rr === e && (Rr = null);
        for (var t = 0; t < e.length; t += 3) {
          var n = e[t], a = e[t + 1], u = e[t + 2];
          if (typeof a != "function") {
            if (Os(a || n) === null)
              continue;
            break;
          }
          var r = Pl(n);
          r !== null && (e.splice(t, 3), t -= 3, fc(
            r,
            {
              pending: !0,
              data: u,
              method: n.method,
              action: a
            },
            a,
            u
          ));
        }
      }
    ));
  }
  function Ba(e) {
    function t(S) {
      return Tr(S, e);
    }
    pl !== null && Tr(pl, e), vl !== null && Tr(vl, e), hl !== null && Tr(hl, e), Yu.forEach(t), Xu.forEach(t);
    for (var n = 0; n < yl.length; n++) {
      var a = yl[n];
      a.blockedOn === e && (a.blockedOn = null);
    }
    for (; 0 < yl.length && (n = yl[0], n.blockedOn === null); )
      rv(n), n.blockedOn === null && yl.shift();
    if (n = (e.ownerDocument || e).$$reactFormReplay, n != null)
      for (a = 0; a < n.length; a += 3) {
        var u = n[a], r = n[a + 1], f = u[pt] || null;
        if (typeof r == "function")
          f || cv(n);
        else if (f) {
          var g = null;
          if (r && r.hasAttribute("formAction")) {
            if (u = r, f = r[pt] || null)
              g = f.formAction;
            else if (Os(u) !== null) continue;
          } else g = f.action;
          typeof g == "function" ? n[a + 1] = g : (n.splice(a, 3), a -= 3), cv(n);
        }
      }
  }
  function sv() {
    function e(r) {
      r.canIntercept && r.info === "react-transition" && r.intercept({
        handler: function() {
          return new Promise(function(f) {
            return u = f;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      u !== null && (u(), u = null), a || setTimeout(n, 20);
    }
    function n() {
      if (!a && !navigation.transition) {
        var r = navigation.currentEntry;
        r && r.url != null && navigation.navigate(r.url, {
          state: r.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var a = !1, u = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
        a = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), u !== null && (u(), u = null);
      };
    }
  }
  function Ms(e) {
    this._internalRoot = e;
  }
  Dr.prototype.render = Ms.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(c(409));
    var n = t.current, a = Nt();
    tv(n, a, e, t, null, null);
  }, Dr.prototype.unmount = Ms.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      tv(e.current, 2, null, e, null, null), fr(), t[kl] = null;
    }
  };
  function Dr(e) {
    this._internalRoot = e;
  }
  Dr.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Pf();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < yl.length && t !== 0 && t < yl[n].priority; n++) ;
      yl.splice(n, 0, e), n === 0 && rv(e);
    }
  };
  var fv = i.version;
  if (fv !== "19.3.1")
    throw Error(
      c(
        527,
        fv,
        "19.3.1"
      )
    );
  re.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(c(188)) : (e = Object.keys(e).join(","), Error(c(268, e)));
    return e = b(t), e = e !== null ? E(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var S1 = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: ee,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var wr = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!wr.isDisabled && wr.supportsFiber)
      try {
        Pa = wr.inject(
          S1
        ), Tt = wr;
      } catch {
      }
  }
  return Iu.createRoot = function(e, t) {
    if (!s(e)) throw Error(c(299));
    var n = !1, a = "", u = em, r = tm, f = nm;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (u = t.onUncaughtError), t.onCaughtError !== void 0 && (r = t.onCaughtError), t.onRecoverableError !== void 0 && (f = t.onRecoverableError)), t = Wp(
      e,
      1,
      !1,
      null,
      null,
      n,
      a,
      null,
      u,
      r,
      f,
      sv
    ), e[kl] = t.current, rs(e), new Ms(t);
  }, Iu.hydrateRoot = function(e, t, n) {
    if (!s(e)) throw Error(c(299));
    var a = !1, u = "", r = em, f = tm, g = nm, S = null;
    return n != null && (n.unstable_strictMode === !0 && (a = !0), n.identifierPrefix !== void 0 && (u = n.identifierPrefix), n.onUncaughtError !== void 0 && (r = n.onUncaughtError), n.onCaughtError !== void 0 && (f = n.onCaughtError), n.onRecoverableError !== void 0 && (g = n.onRecoverableError), n.formState !== void 0 && (S = n.formState)), t = Wp(
      e,
      1,
      !0,
      t,
      n ?? null,
      a,
      u,
      S,
      r,
      f,
      g,
      sv
    ), t.context = ev(null), n = t.current, a = Nt(), a = uo(a), u = nl(a), u.callback = null, ll(n, u, a), n = a, t.current.lanes = n, eu(t, n), vn(t), e[kl] = t.current, rs(e), new Dr(t);
  }, Iu.version = "19.3.1", Iu;
}
var xv;
function A1() {
  if (xv) return Ns.exports;
  xv = 1;
  function l() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l);
      } catch (i) {
        console.error(i);
      }
  }
  return l(), Ns.exports = O1(), Ns.exports;
}
var Qv = A1();
const M1 = "/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */@layer utilities;:where(.pu-page,.pu-drawer),:where(.pu-page,.pu-drawer) *{box-sizing:border-box}:where(.pu-page,.pu-drawer){--pu-canvas:#f6f7f8;--pu-surface:#fff;--pu-subtle:#fafafa;--pu-muted:#f1f3f5;--pu-text:#18191b;--pu-secondary:#656970;--pu-tertiary:#8c9198;--pu-border:#e1e3e6;--pu-border-strong:#cbd0d6;--pu-action:#315fb5;--pu-action-soft:#edf3ff;--pu-focus:#78a0ea;--pu-success:#17734a;--pu-success-bg:#eaf7f0;--pu-warning:#985b0c;--pu-warning-bg:#fff4e2;--pu-danger:#ad342d;--pu-danger-bg:#fff0ef;color:var(--pu-text);font-family:Inter,-apple-system,BlinkMacSystemFont,SF Pro Text,PingFang SC,Hiragino Sans,Yu Gothic UI,Microsoft YaHei,sans-serif;font-size:14px;line-height:1.5}.pu-page{background:var(--pu-canvas);width:min(100%,1520px);min-height:100%;margin:0 auto;padding:28px}.pu-page-header{justify-content:space-between;align-items:flex-start;gap:28px;margin-bottom:18px;display:flex}.pu-eyebrow{color:var(--pu-action);letter-spacing:.1em;text-transform:uppercase;margin:0 0 2px;font-size:11px;font-weight:700}.pu-page-header h1{letter-spacing:-.025em;margin:0;font-size:28px;font-weight:680;line-height:1.25}.pu-page-description{max-width:720px;color:var(--pu-secondary);margin:5px 0 0}.pu-range-control{color:var(--pu-secondary);flex:0 0 184px;gap:5px;font-size:12px;display:grid}.pu-select{border:1px solid var(--pu-border-strong);width:100%;height:38px;color:var(--pu-text);background:var(--pu-surface);font:inherit;border-radius:7px;outline:none;padding:0 30px 0 10px}.pu-select:focus-visible,.pu-button:focus-visible,.pu-segment button:focus-visible,.pu-table tbody tr:focus-visible,.pu-columns summary:focus-visible,.pu-icon-button:focus-visible{outline:3px solid var(--pu-focus)}@supports (color:color-mix(in lab,red,red)){.pu-select:focus-visible,.pu-button:focus-visible,.pu-segment button:focus-visible,.pu-table tbody tr:focus-visible,.pu-columns summary:focus-visible,.pu-icon-button:focus-visible{outline:3px solid color-mix(in srgb,var(--pu-focus) 45%,transparent)}}.pu-select:focus-visible,.pu-button:focus-visible,.pu-segment button:focus-visible,.pu-table tbody tr:focus-visible,.pu-columns summary:focus-visible,.pu-icon-button:focus-visible{outline-offset:1px}.pu-authority{color:#2e5188;background:#f5f8fe;border:1px solid #dbe4f4;border-radius:8px;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:11px;min-height:60px;margin-bottom:14px;padding:10px 13px;display:grid}.pu-authority h2,.pu-authority p{margin:0}.pu-authority h2{font-size:13px;font-weight:680}.pu-authority p,.pu-authority-range{color:#597097;font-size:12px}.pu-authority-range{white-space:nowrap;font-variant-numeric:tabular-nums}.pu-summary{border:1px solid var(--pu-border);background:var(--pu-surface);border-radius:9px;grid-template-columns:repeat(5,minmax(0,1fr));margin-bottom:14px;display:grid;position:relative;overflow:hidden}.pu-summary-item{border-right:1px solid var(--pu-border);align-content:center;min-height:108px;padding:16px 18px;display:grid}.pu-summary-item:last-of-type{border-right:0}.pu-summary-item>span{color:var(--pu-secondary);font-size:12px}.pu-summary-item strong{letter-spacing:-.025em;text-overflow:ellipsis;font-variant-numeric:tabular-nums;margin-top:4px;font-size:clamp(22px,2vw,29px);font-weight:670;line-height:1.15;overflow:hidden}.pu-summary-item small{color:var(--pu-tertiary);margin-top:4px;font-size:11px}.pu-summary-warning{color:var(--pu-warning);background:var(--pu-warning-bg);border-radius:5px;padding:4px 7px;font-size:11px;position:absolute;bottom:7px;right:10px}.pu-summary-warning button,.pu-inline-error button{color:inherit;font:inherit;cursor:pointer;background:0 0;border:0;padding:0;font-weight:700;text-decoration:underline}.pu-workspace{border:1px solid var(--pu-border);background:var(--pu-surface);border-radius:10px;overflow:visible}.pu-workspace-toolbar{border-bottom:1px solid var(--pu-border);justify-content:space-between;align-items:center;gap:16px;min-height:58px;padding-block:10px;padding-inline:14px;display:flex}.pu-segment{border:1px solid var(--pu-border);background:var(--pu-muted);border-radius:8px;gap:2px;padding:3px;display:inline-flex}.pu-segment button{min-height:31px;color:var(--pu-secondary);font:inherit;cursor:pointer;background:0 0;border:0;border-radius:5px;padding:0 13px;font-size:12px;font-weight:620}.pu-segment button[aria-selected=true]{color:var(--pu-text);background:var(--pu-surface);box-shadow:0 1px 2px #12182014}.pu-source-note{color:var(--pu-tertiary);align-items:center;gap:6px;font-size:11px;display:inline-flex}.pu-table-actions{border-bottom:1px solid var(--pu-border);min-height:46px;color:var(--pu-tertiary);justify-content:space-between;align-items:center;padding:6px 14px;font-size:11px;display:flex}.pu-columns{color:var(--pu-secondary);position:relative}.pu-columns summary{border:1px solid var(--pu-border-strong);min-height:32px;color:var(--pu-text);background:var(--pu-surface);cursor:pointer;border-radius:6px;align-items:center;gap:6px;padding:0 10px;font-size:12px;list-style:none;display:inline-flex}.pu-columns summary::-webkit-details-marker{display:none}.pu-columns-menu{z-index:20;border:1px solid var(--pu-border);background:var(--pu-surface);border-radius:7px;gap:7px;min-width:180px;padding:10px;display:grid;position:absolute;top:calc(100% + 6px);right:0;box-shadow:0 8px 24px #151d281f}.pu-columns-menu label{color:var(--pu-text);cursor:pointer;align-items:center;gap:8px;font-size:12px;display:flex}.pu-table-boundary{min-height:310px;position:relative;overflow-x:auto}.pu-table{border-collapse:collapse;table-layout:auto;width:100%;min-width:840px}.pu-table th{border-bottom:1px solid var(--pu-border);height:38px;color:var(--pu-secondary);background:var(--pu-subtle);letter-spacing:.015em;text-align:left;white-space:nowrap;padding:0 12px;font-size:11px;font-weight:650}.pu-table td{border-bottom:1px solid var(--pu-border);color:#383b40;vertical-align:middle;white-space:nowrap;font-variant-numeric:tabular-nums;height:51px;padding:7px 12px;font-size:12px}.pu-table tbody tr[tabindex]{cursor:pointer;outline:none}.pu-table tbody tr[tabindex]:hover,.pu-table tbody tr[tabindex]:focus-visible{background:#f7f9fc}.pu-table tbody tr:last-child td{border-bottom:0}.pu-table code{color:#51555b;text-overflow:ellipsis;vertical-align:middle;max-width:210px;font-family:SFMono-Regular,Cascadia Code,ui-monospace,monospace;font-size:11px;display:inline-block;overflow:hidden}.pu-primary-cell{max-width:260px;display:grid}.pu-primary-cell strong,.pu-primary-cell small{text-overflow:ellipsis;overflow:hidden}.pu-primary-cell strong{color:var(--pu-text);font-weight:630}.pu-primary-cell small{color:var(--pu-tertiary);font-size:10px}.pu-badge{border:1px solid #0000;border-radius:999px;align-items:center;min-height:22px;padding:1px 7px;font-size:10px;font-weight:650;line-height:1.2;display:inline-flex}.pu-badge--success{color:var(--pu-success);background:var(--pu-success-bg);border-color:#c9ead8}.pu-badge--warning{color:var(--pu-warning);background:var(--pu-warning-bg);border-color:#f0d9b4}.pu-badge--danger{color:var(--pu-danger);background:var(--pu-danger-bg);border-color:#f1d0cd}.pu-badge--neutral{border-color:var(--pu-border);color:#555a61;background:var(--pu-muted)}.pu-positive{color:var(--pu-success)}.pu-negative{color:var(--pu-danger)}.pu-table-loading{color:var(--pu-secondary);-webkit-backdrop-filter:blur(1px);backdrop-filter:blur(1px);background:#ffffffb8;place-items:center;display:grid;position:absolute;top:0;right:0;bottom:0;left:0}.pu-pagination{border-top:1px solid var(--pu-border);min-height:54px;color:var(--pu-secondary);justify-content:space-between;align-items:center;gap:12px;padding:8px 14px;font-size:11px;display:flex}.pu-pagination>div{gap:7px;display:flex}.pu-button{border:1px solid var(--pu-border-strong);min-height:34px;color:var(--pu-text);background:var(--pu-surface);font:inherit;cursor:pointer;border-radius:6px;padding:0 11px;font-size:12px;font-weight:620}.pu-button--primary{border-color:var(--pu-action);color:#fff;background:var(--pu-action)}.pu-button--ghost{background:0 0;border-color:#0000}.pu-button:hover:not(:disabled){background:var(--pu-muted)}.pu-button--primary:hover:not(:disabled){border-color:var(--pu-action)}@supports (color:color-mix(in lab,red,red)){.pu-button--primary:hover:not(:disabled){border-color:color-mix(in srgb,var(--pu-action) 82%,#000)}}.pu-button--primary:hover:not(:disabled){background:var(--pu-action)}@supports (color:color-mix(in lab,red,red)){.pu-button--primary:hover:not(:disabled){background:color-mix(in srgb,var(--pu-action) 82%,#000)}}.pu-button:disabled{opacity:.45;cursor:not-allowed}.pu-state{min-height:180px;color:var(--pu-secondary);text-align:center;align-content:center;place-items:center;gap:10px;padding:24px;display:grid}.pu-state p{margin:0}.pu-state--error,.pu-state--denied{color:var(--pu-danger)}.pu-inline-error{color:var(--pu-danger);background:var(--pu-danger-bg);border-top:1px solid #f1d6d2;padding:7px 14px;font-size:11px}.pu-skeleton{background:linear-gradient(90deg,#eceef0 25%,#f6f7f8,#eceef0 75%) 0 0/200% 100%;border-radius:4px;animation:1.3s linear infinite pu-shimmer;display:block}.pu-skeleton-label{width:68%;height:11px}.pu-skeleton-value{width:52%;height:27px;margin-top:9px}.pu-skeleton-row{width:min(100%,140px);height:13px}@keyframes pu-shimmer{to{background-position:-200% 0}}.pu-overlay{z-index:900;-webkit-backdrop-filter:blur(1px);backdrop-filter:blur(1px);background:#12141847;position:fixed;top:0;right:0;bottom:0;left:0}.pu-drawer{z-index:901;border-left:1px solid var(--pu-border);background:var(--pu-surface);outline:none;grid-template-rows:auto minmax(0,1fr);width:min(520px,100vw - 24px);height:100vh;display:grid;position:fixed;top:0;right:0;box-shadow:-12px 0 36px #14192029}.pu-drawer-heading{border-bottom:1px solid var(--pu-border);justify-content:space-between;align-items:flex-start;gap:20px;min-height:78px;padding:18px 20px 15px;display:flex}.pu-drawer-title{margin:0;font-size:17px;font-weight:680}.pu-drawer-description{color:var(--pu-secondary);margin:3px 0 0;font-size:12px}.pu-icon-button{border:1px solid var(--pu-border);width:34px;height:34px;color:var(--pu-secondary);background:var(--pu-surface);cursor:pointer;border-radius:6px;flex:0 0 34px;place-items:center;display:grid}.pu-drawer-body{padding:16px 20px 28px;overflow-y:auto}.pu-modal{z-index:901;border:1px solid var(--pu-border);background:var(--pu-surface);border-radius:10px;outline:none;width:min(560px,100vw - 28px);max-height:min(760px,100vh - 28px);position:fixed;top:50%;left:50%;overflow-y:auto;transform:translate(-50%,-50%);box-shadow:0 20px 60px #14192033}.pu-modal-heading{border-bottom:1px solid var(--pu-border);justify-content:space-between;align-items:flex-start;gap:20px;padding:20px 22px 16px;display:flex}.pu-form{gap:16px;padding:20px 22px 22px;display:grid}.pu-form label{color:var(--pu-text);gap:6px;font-size:12px;font-weight:620;display:grid}.pu-form input,.pu-form textarea,.pu-policy-toolbar input{box-sizing:border-box;border:1px solid var(--pu-border-strong);min-height:38px;color:var(--pu-text);background:var(--pu-surface);font:inherit;border-radius:6px;padding:8px 10px;font-weight:450}.pu-form textarea{resize:vertical}.pu-form input:focus,.pu-form textarea:focus,.pu-policy-toolbar input:focus{border-color:var(--pu-action);outline:2px solid var(--pu-focus)}@supports (color:color-mix(in lab,red,red)){.pu-form input:focus,.pu-form textarea:focus,.pu-policy-toolbar input:focus{outline:2px solid color-mix(in srgb,var(--pu-focus) 35%,transparent)}}.pu-form input:focus,.pu-form textarea:focus,.pu-policy-toolbar input:focus{outline-offset:1px}.pu-form input:disabled,.pu-form select:disabled{color:var(--pu-secondary);background:var(--pu-subtle)}.pu-form-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;display:grid}.pu-form-errors{border-left:3px solid var(--pu-danger);color:var(--pu-danger);background:var(--pu-danger);padding:9px 12px}@supports (color:color-mix(in lab,red,red)){.pu-form-errors{background:color-mix(in srgb,var(--pu-danger) 7%,var(--pu-surface))}}.pu-form-errors{font-size:12px}.pu-form-errors:focus{outline:2px solid var(--pu-danger);outline-offset:2px}.pu-form-errors ul{margin:5px 0 0;padding-left:18px}.pu-field-error{color:var(--pu-danger);font-weight:520}.pu-modal-actions{justify-content:flex-end;gap:8px;padding-top:4px;display:flex}.pu-policy-toolbar{border-bottom:1px solid var(--pu-border);align-items:center;gap:8px;padding:12px;display:flex}.pu-policy-toolbar label{flex:280px}.pu-policy-toolbar input{width:100%}.pu-row-actions{white-space:nowrap;align-items:center;gap:4px;display:flex}.pu-row-actions .pu-button{gap:5px}.pu-notice{border:1px solid var(--pu-success);margin-bottom:14px}@supports (color:color-mix(in lab,red,red)){.pu-notice{border:1px solid color-mix(in srgb,var(--pu-success) 35%,var(--pu-border))}}.pu-notice{color:var(--pu-success);background:var(--pu-success);border-radius:7px;padding:10px 12px}@supports (color:color-mix(in lab,red,red)){.pu-notice{background:color-mix(in srgb,var(--pu-success) 6%,var(--pu-surface))}}.pu-notice{font-size:12px}.pu-context-row{border:1px solid var(--pu-border);color:var(--pu-secondary);background:var(--pu-subtle);border-radius:7px;gap:5px;padding:10px 12px;font-size:11px;display:grid}.pu-context-row code{color:var(--pu-text)}.pu-sr-only{clip:rect(0,0,0,0);white-space:nowrap;clip-path:inset(50%);width:1px;height:1px;position:absolute;overflow:hidden}.pu-detail-list{border:1px solid var(--pu-border);border-radius:8px;margin:0;display:grid;overflow:hidden}.pu-detail-list>div{border-bottom:1px solid var(--pu-border);grid-template-columns:minmax(128px,.42fr) minmax(0,1fr);gap:14px;padding:10px 12px;display:grid}.pu-detail-list>div:last-child{border-bottom:0}.pu-detail-list dt{color:var(--pu-secondary);font-size:11px}.pu-detail-list dd{overflow-wrap:anywhere;min-width:0;color:var(--pu-text);font-variant-numeric:tabular-nums;margin:0;font-family:SFMono-Regular,Cascadia Code,ui-monospace,monospace;font-size:11px}@media(max-width:1120px){.pu-summary{grid-template-columns:repeat(3,minmax(0,1fr))}.pu-summary-item:nth-child(3){border-right:0}.pu-summary-item:nth-child(n+4){border-top:1px solid var(--pu-border)}}@media(max-width:760px){.pu-page{padding:16px}.pu-page-header{gap:14px;display:grid}.pu-range-control{width:100%}.pu-authority{grid-template-columns:auto minmax(0,1fr)}.pu-authority-range{white-space:normal;grid-column:2}.pu-summary{grid-template-columns:repeat(2,minmax(0,1fr))}.pu-summary-item,.pu-summary-item:nth-child(3){border-right:1px solid var(--pu-border);min-height:94px}.pu-summary-item:nth-child(2n){border-right:0}.pu-summary-item:nth-child(n+3){border-top:1px solid var(--pu-border)}.pu-workspace-toolbar{flex-direction:column;align-items:flex-start}.pu-source-note{padding-left:3px}.pu-drawer{width:calc(100vw - 12px)}.pu-policy-toolbar{flex-direction:column;align-items:stretch}.pu-policy-toolbar label{flex-basis:auto}.pu-form-grid{grid-template-columns:1fr}}@media(prefers-reduced-motion:reduce){.pu-skeleton{animation:none}}";
var _ = xf();
const _f = /* @__PURE__ */ _1(_), Fl = /* @__PURE__ */ x1({
  __proto__: null,
  default: _f
}, [_]);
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
function bl(l, i) {
  return typeof l == "function" ? l(i) : l;
}
function Ht(l, i) {
  return (o) => {
    i.setState((c) => ({
      ...c,
      [l]: bl(o, c[l])
    }));
  };
}
function Zr(l) {
  return l instanceof Function;
}
function z1(l) {
  return Array.isArray(l) && l.every((i) => typeof i == "number");
}
function N1(l, i) {
  const o = [], c = (s) => {
    s.forEach((d) => {
      o.push(d);
      const m = i(d);
      m != null && m.length && c(m);
    });
  };
  return c(l), o;
}
function ue(l, i, o) {
  let c = [], s;
  return (d) => {
    let m;
    o.key && o.debug && (m = Date.now());
    const p = l(d);
    if (!(p.length !== c.length || p.some((E, v) => c[v] !== E)))
      return s;
    c = p;
    let b;
    if (o.key && o.debug && (b = Date.now()), s = i(...p), o == null || o.onChange == null || o.onChange(s), o.key && o.debug && o != null && o.debug()) {
      const E = Math.round((Date.now() - m) * 100) / 100, v = Math.round((Date.now() - b) * 100) / 100, x = v / 16, R = (j, N) => {
        for (j = String(j); j.length < N; )
          j = " " + j;
        return j;
      };
      console.info(`%c⏱ ${R(v, 5)} /${R(E, 5)} ms`, `
            font-size: .6rem;
            font-weight: bold;
            color: hsl(${Math.max(0, Math.min(120 - 120 * x, 120))}deg 100% 31%);`, o == null ? void 0 : o.key);
    }
    return s;
  };
}
function ie(l, i, o, c) {
  return {
    debug: () => {
      var s;
      return (s = l == null ? void 0 : l.debugAll) != null ? s : l[i];
    },
    key: !1,
    onChange: c
  };
}
function j1(l, i, o, c) {
  const s = () => {
    var m;
    return (m = d.getValue()) != null ? m : l.options.renderFallbackValue;
  }, d = {
    id: `${i.id}_${o.id}`,
    row: i,
    column: o,
    getValue: () => i.getValue(c),
    renderValue: s,
    getContext: ue(() => [l, o, i, d], (m, p, y, b) => ({
      table: m,
      column: p,
      row: y,
      cell: b,
      getValue: b.getValue,
      renderValue: b.renderValue
    }), ie(l.options, "debugCells"))
  };
  return l._features.forEach((m) => {
    m.createCell == null || m.createCell(d, o, i, l);
  }, {}), d;
}
function U1(l, i, o, c) {
  var s, d;
  const p = {
    ...l._getDefaultColumnDef(),
    ...i
  }, y = p.accessorKey;
  let b = (s = (d = p.id) != null ? d : y ? typeof String.prototype.replaceAll == "function" ? y.replaceAll(".", "_") : y.replace(/\./g, "_") : void 0) != null ? s : typeof p.header == "string" ? p.header : void 0, E;
  if (p.accessorFn ? E = p.accessorFn : y && (y.includes(".") ? E = (x) => {
    let R = x;
    for (const N of y.split(".")) {
      var j;
      R = (j = R) == null ? void 0 : j[N];
    }
    return R;
  } : E = (x) => x[p.accessorKey]), !b)
    throw new Error();
  let v = {
    id: `${String(b)}`,
    accessorFn: E,
    parent: c,
    depth: o,
    columnDef: p,
    columns: [],
    getFlatColumns: ue(() => [!0], () => {
      var x;
      return [v, ...(x = v.columns) == null ? void 0 : x.flatMap((R) => R.getFlatColumns())];
    }, ie(l.options, "debugColumns")),
    getLeafColumns: ue(() => [l._getOrderColumnsFn()], (x) => {
      var R;
      if ((R = v.columns) != null && R.length) {
        let j = v.columns.flatMap((N) => N.getLeafColumns());
        return x(j);
      }
      return [v];
    }, ie(l.options, "debugColumns"))
  };
  for (const x of l._features)
    x.createColumn == null || x.createColumn(v, l);
  return v;
}
const st = "debugHeaders";
function _v(l, i, o) {
  var c;
  let d = {
    id: (c = o.id) != null ? c : i.id,
    column: i,
    index: o.index,
    isPlaceholder: !!o.isPlaceholder,
    placeholderId: o.placeholderId,
    depth: o.depth,
    subHeaders: [],
    colSpan: 0,
    rowSpan: 0,
    headerGroup: null,
    getLeafHeaders: () => {
      const m = [], p = (y) => {
        y.subHeaders && y.subHeaders.length && y.subHeaders.map(p), m.push(y);
      };
      return p(d), m;
    },
    getContext: () => ({
      table: l,
      header: d,
      column: i
    })
  };
  return l._features.forEach((m) => {
    m.createHeader == null || m.createHeader(d, l);
  }), d;
}
const H1 = {
  createTable: (l) => {
    l.getHeaderGroups = ue(() => [l.getAllColumns(), l.getVisibleLeafColumns(), l.getState().columnPinning.left, l.getState().columnPinning.right], (i, o, c, s) => {
      var d, m;
      const p = (d = c == null ? void 0 : c.map((v) => o.find((x) => x.id === v)).filter(Boolean)) != null ? d : [], y = (m = s == null ? void 0 : s.map((v) => o.find((x) => x.id === v)).filter(Boolean)) != null ? m : [], b = o.filter((v) => !(c != null && c.includes(v.id)) && !(s != null && s.includes(v.id)));
      return Or(i, [...p, ...b, ...y], l);
    }, ie(l.options, st)), l.getCenterHeaderGroups = ue(() => [l.getAllColumns(), l.getVisibleLeafColumns(), l.getState().columnPinning.left, l.getState().columnPinning.right], (i, o, c, s) => (o = o.filter((d) => !(c != null && c.includes(d.id)) && !(s != null && s.includes(d.id))), Or(i, o, l, "center")), ie(l.options, st)), l.getLeftHeaderGroups = ue(() => [l.getAllColumns(), l.getVisibleLeafColumns(), l.getState().columnPinning.left], (i, o, c) => {
      var s;
      const d = (s = c == null ? void 0 : c.map((m) => o.find((p) => p.id === m)).filter(Boolean)) != null ? s : [];
      return Or(i, d, l, "left");
    }, ie(l.options, st)), l.getRightHeaderGroups = ue(() => [l.getAllColumns(), l.getVisibleLeafColumns(), l.getState().columnPinning.right], (i, o, c) => {
      var s;
      const d = (s = c == null ? void 0 : c.map((m) => o.find((p) => p.id === m)).filter(Boolean)) != null ? s : [];
      return Or(i, d, l, "right");
    }, ie(l.options, st)), l.getFooterGroups = ue(() => [l.getHeaderGroups()], (i) => [...i].reverse(), ie(l.options, st)), l.getLeftFooterGroups = ue(() => [l.getLeftHeaderGroups()], (i) => [...i].reverse(), ie(l.options, st)), l.getCenterFooterGroups = ue(() => [l.getCenterHeaderGroups()], (i) => [...i].reverse(), ie(l.options, st)), l.getRightFooterGroups = ue(() => [l.getRightHeaderGroups()], (i) => [...i].reverse(), ie(l.options, st)), l.getFlatHeaders = ue(() => [l.getHeaderGroups()], (i) => i.map((o) => o.headers).flat(), ie(l.options, st)), l.getLeftFlatHeaders = ue(() => [l.getLeftHeaderGroups()], (i) => i.map((o) => o.headers).flat(), ie(l.options, st)), l.getCenterFlatHeaders = ue(() => [l.getCenterHeaderGroups()], (i) => i.map((o) => o.headers).flat(), ie(l.options, st)), l.getRightFlatHeaders = ue(() => [l.getRightHeaderGroups()], (i) => i.map((o) => o.headers).flat(), ie(l.options, st)), l.getCenterLeafHeaders = ue(() => [l.getCenterFlatHeaders()], (i) => i.filter((o) => {
      var c;
      return !((c = o.subHeaders) != null && c.length);
    }), ie(l.options, st)), l.getLeftLeafHeaders = ue(() => [l.getLeftFlatHeaders()], (i) => i.filter((o) => {
      var c;
      return !((c = o.subHeaders) != null && c.length);
    }), ie(l.options, st)), l.getRightLeafHeaders = ue(() => [l.getRightFlatHeaders()], (i) => i.filter((o) => {
      var c;
      return !((c = o.subHeaders) != null && c.length);
    }), ie(l.options, st)), l.getLeafHeaders = ue(() => [l.getLeftHeaderGroups(), l.getCenterHeaderGroups(), l.getRightHeaderGroups()], (i, o, c) => {
      var s, d, m, p, y, b;
      return [...(s = (d = i[0]) == null ? void 0 : d.headers) != null ? s : [], ...(m = (p = o[0]) == null ? void 0 : p.headers) != null ? m : [], ...(y = (b = c[0]) == null ? void 0 : b.headers) != null ? y : []].map((E) => E.getLeafHeaders()).flat();
    }, ie(l.options, st));
  }
};
function Or(l, i, o, c) {
  var s, d;
  let m = 0;
  const p = function(x, R) {
    R === void 0 && (R = 1), m = Math.max(m, R), x.filter((j) => j.getIsVisible()).forEach((j) => {
      var N;
      (N = j.columns) != null && N.length && p(j.columns, R + 1);
    }, 0);
  };
  p(l);
  let y = [];
  const b = (x, R) => {
    const j = {
      depth: R,
      id: [c, `${R}`].filter(Boolean).join("_"),
      headers: []
    }, N = [];
    x.forEach((V) => {
      const q = [...N].reverse()[0], K = V.column.depth === j.depth;
      let G, W = !1;
      if (K && V.column.parent ? G = V.column.parent : (G = V.column, W = !0), q && (q == null ? void 0 : q.column) === G)
        q.subHeaders.push(V);
      else {
        const U = _v(o, G, {
          id: [c, R, G.id, V == null ? void 0 : V.id].filter(Boolean).join("_"),
          isPlaceholder: W,
          placeholderId: W ? `${N.filter((Q) => Q.column === G).length}` : void 0,
          depth: R,
          index: N.length
        });
        U.subHeaders.push(V), N.push(U);
      }
      j.headers.push(V), V.headerGroup = j;
    }), y.push(j), R > 0 && b(N, R - 1);
  }, E = i.map((x, R) => _v(o, x, {
    depth: m,
    index: R
  }));
  b(E, m - 1), y.reverse();
  const v = (x) => x.filter((j) => j.column.getIsVisible()).map((j) => {
    let N = 0, V = 0, q = [0];
    j.subHeaders && j.subHeaders.length ? (q = [], v(j.subHeaders).forEach((G) => {
      let {
        colSpan: W,
        rowSpan: U
      } = G;
      N += W, q.push(U);
    })) : N = 1;
    const K = Math.min(...q);
    return V = V + K, j.colSpan = N, j.rowSpan = V, {
      colSpan: N,
      rowSpan: V
    };
  });
  return v((s = (d = y[0]) == null ? void 0 : d.headers) != null ? s : []), y;
}
const V1 = (l, i, o, c, s, d, m) => {
  let p = {
    id: i,
    index: c,
    original: o,
    depth: s,
    parentId: m,
    _valuesCache: {},
    _uniqueValuesCache: {},
    getValue: (y) => {
      if (p._valuesCache.hasOwnProperty(y))
        return p._valuesCache[y];
      const b = l.getColumn(y);
      if (b != null && b.accessorFn)
        return p._valuesCache[y] = b.accessorFn(p.original, c), p._valuesCache[y];
    },
    getUniqueValues: (y) => {
      if (p._uniqueValuesCache.hasOwnProperty(y))
        return p._uniqueValuesCache[y];
      const b = l.getColumn(y);
      if (b != null && b.accessorFn)
        return b.columnDef.getUniqueValues ? (p._uniqueValuesCache[y] = b.columnDef.getUniqueValues(p.original, c), p._uniqueValuesCache[y]) : (p._uniqueValuesCache[y] = [p.getValue(y)], p._uniqueValuesCache[y]);
    },
    renderValue: (y) => {
      var b;
      return (b = p.getValue(y)) != null ? b : l.options.renderFallbackValue;
    },
    subRows: [],
    getLeafRows: () => N1(p.subRows, (y) => y.subRows),
    getParentRow: () => p.parentId ? l.getRow(p.parentId, !0) : void 0,
    getParentRows: () => {
      let y = [], b = p;
      for (; ; ) {
        const E = b.getParentRow();
        if (!E) break;
        y.push(E), b = E;
      }
      return y.reverse();
    },
    getAllCells: ue(() => [l.getAllLeafColumns()], (y) => y.map((b) => j1(l, p, b, b.id)), ie(l.options, "debugRows")),
    _getAllCellsByColumnId: ue(() => [p.getAllCells()], (y) => y.reduce((b, E) => (b[E.column.id] = E, b), {}), ie(l.options, "debugRows"))
  };
  for (let y = 0; y < l._features.length; y++) {
    const b = l._features[y];
    b == null || b.createRow == null || b.createRow(p, l);
  }
  return p;
}, L1 = {
  createColumn: (l, i) => {
    l._getFacetedRowModel = i.options.getFacetedRowModel && i.options.getFacetedRowModel(i, l.id), l.getFacetedRowModel = () => l._getFacetedRowModel ? l._getFacetedRowModel() : i.getPreFilteredRowModel(), l._getFacetedUniqueValues = i.options.getFacetedUniqueValues && i.options.getFacetedUniqueValues(i, l.id), l.getFacetedUniqueValues = () => l._getFacetedUniqueValues ? l._getFacetedUniqueValues() : /* @__PURE__ */ new Map(), l._getFacetedMinMaxValues = i.options.getFacetedMinMaxValues && i.options.getFacetedMinMaxValues(i, l.id), l.getFacetedMinMaxValues = () => {
      if (l._getFacetedMinMaxValues)
        return l._getFacetedMinMaxValues();
    };
  }
}, Zv = (l, i, o) => {
  var c, s;
  const d = o == null || (c = o.toString()) == null ? void 0 : c.toLowerCase();
  return !!(!((s = l.getValue(i)) == null || (s = s.toString()) == null || (s = s.toLowerCase()) == null) && s.includes(d));
};
Zv.autoRemove = (l) => tn(l);
const Iv = (l, i, o) => {
  var c;
  return !!(!((c = l.getValue(i)) == null || (c = c.toString()) == null) && c.includes(o));
};
Iv.autoRemove = (l) => tn(l);
const Fv = (l, i, o) => {
  var c;
  return ((c = l.getValue(i)) == null || (c = c.toString()) == null ? void 0 : c.toLowerCase()) === (o == null ? void 0 : o.toLowerCase());
};
Fv.autoRemove = (l) => tn(l);
const Kv = (l, i, o) => {
  var c;
  return (c = l.getValue(i)) == null ? void 0 : c.includes(o);
};
Kv.autoRemove = (l) => tn(l);
const $v = (l, i, o) => !o.some((c) => {
  var s;
  return !((s = l.getValue(i)) != null && s.includes(c));
});
$v.autoRemove = (l) => tn(l) || !(l != null && l.length);
const Jv = (l, i, o) => o.some((c) => {
  var s;
  return (s = l.getValue(i)) == null ? void 0 : s.includes(c);
});
Jv.autoRemove = (l) => tn(l) || !(l != null && l.length);
const kv = (l, i, o) => l.getValue(i) === o;
kv.autoRemove = (l) => tn(l);
const Pv = (l, i, o) => l.getValue(i) == o;
Pv.autoRemove = (l) => tn(l);
const Cf = (l, i, o) => {
  let [c, s] = o;
  const d = l.getValue(i);
  return d >= c && d <= s;
};
Cf.resolveFilterValue = (l) => {
  let [i, o] = l, c = typeof i != "number" ? parseFloat(i) : i, s = typeof o != "number" ? parseFloat(o) : o, d = i === null || Number.isNaN(c) ? -1 / 0 : c, m = o === null || Number.isNaN(s) ? 1 / 0 : s;
  if (d > m) {
    const p = d;
    d = m, m = p;
  }
  return [d, m];
};
Cf.autoRemove = (l) => tn(l) || tn(l[0]) && tn(l[1]);
const qn = {
  includesString: Zv,
  includesStringSensitive: Iv,
  equalsString: Fv,
  arrIncludes: Kv,
  arrIncludesAll: $v,
  arrIncludesSome: Jv,
  equals: kv,
  weakEquals: Pv,
  inNumberRange: Cf
};
function tn(l) {
  return l == null || l === "";
}
const B1 = {
  getDefaultColumnDef: () => ({
    filterFn: "auto"
  }),
  getInitialState: (l) => ({
    columnFilters: [],
    ...l
  }),
  getDefaultOptions: (l) => ({
    onColumnFiltersChange: Ht("columnFilters", l),
    filterFromLeafRows: !1,
    maxLeafRowFilterDepth: 100
  }),
  createColumn: (l, i) => {
    l.getAutoFilterFn = () => {
      const o = i.getCoreRowModel().flatRows[0], c = o == null ? void 0 : o.getValue(l.id);
      return typeof c == "string" ? qn.includesString : typeof c == "number" ? qn.inNumberRange : typeof c == "boolean" || c !== null && typeof c == "object" ? qn.equals : Array.isArray(c) ? qn.arrIncludes : qn.weakEquals;
    }, l.getFilterFn = () => {
      var o, c;
      return Zr(l.columnDef.filterFn) ? l.columnDef.filterFn : l.columnDef.filterFn === "auto" ? l.getAutoFilterFn() : (
        // @ts-ignore
        (o = (c = i.options.filterFns) == null ? void 0 : c[l.columnDef.filterFn]) != null ? o : qn[l.columnDef.filterFn]
      );
    }, l.getCanFilter = () => {
      var o, c, s;
      return ((o = l.columnDef.enableColumnFilter) != null ? o : !0) && ((c = i.options.enableColumnFilters) != null ? c : !0) && ((s = i.options.enableFilters) != null ? s : !0) && !!l.accessorFn;
    }, l.getIsFiltered = () => l.getFilterIndex() > -1, l.getFilterValue = () => {
      var o;
      return (o = i.getState().columnFilters) == null || (o = o.find((c) => c.id === l.id)) == null ? void 0 : o.value;
    }, l.getFilterIndex = () => {
      var o, c;
      return (o = (c = i.getState().columnFilters) == null ? void 0 : c.findIndex((s) => s.id === l.id)) != null ? o : -1;
    }, l.setFilterValue = (o) => {
      i.setColumnFilters((c) => {
        const s = l.getFilterFn(), d = c == null ? void 0 : c.find((E) => E.id === l.id), m = bl(o, d ? d.value : void 0);
        if (Cv(s, m, l)) {
          var p;
          return (p = c == null ? void 0 : c.filter((E) => E.id !== l.id)) != null ? p : [];
        }
        const y = {
          id: l.id,
          value: m
        };
        if (d) {
          var b;
          return (b = c == null ? void 0 : c.map((E) => E.id === l.id ? y : E)) != null ? b : [];
        }
        return c != null && c.length ? [...c, y] : [y];
      });
    };
  },
  createRow: (l, i) => {
    l.columnFilters = {}, l.columnFiltersMeta = {};
  },
  createTable: (l) => {
    l.setColumnFilters = (i) => {
      const o = l.getAllLeafColumns(), c = (s) => {
        var d;
        return (d = bl(i, s)) == null ? void 0 : d.filter((m) => {
          const p = o.find((y) => y.id === m.id);
          if (p) {
            const y = p.getFilterFn();
            if (Cv(y, m.value, p))
              return !1;
          }
          return !0;
        });
      };
      l.options.onColumnFiltersChange == null || l.options.onColumnFiltersChange(c);
    }, l.resetColumnFilters = (i) => {
      var o, c;
      l.setColumnFilters(i ? [] : (o = (c = l.initialState) == null ? void 0 : c.columnFilters) != null ? o : []);
    }, l.getPreFilteredRowModel = () => l.getCoreRowModel(), l.getFilteredRowModel = () => (!l._getFilteredRowModel && l.options.getFilteredRowModel && (l._getFilteredRowModel = l.options.getFilteredRowModel(l)), l.options.manualFiltering || !l._getFilteredRowModel ? l.getPreFilteredRowModel() : l._getFilteredRowModel());
  }
};
function Cv(l, i, o) {
  return (l && l.autoRemove ? l.autoRemove(i, o) : !1) || typeof i > "u" || typeof i == "string" && !i;
}
const q1 = (l, i, o) => o.reduce((c, s) => {
  const d = s.getValue(l);
  return c + (typeof d == "number" ? d : 0);
}, 0), G1 = (l, i, o) => {
  let c;
  return o.forEach((s) => {
    const d = s.getValue(l);
    d != null && (c > d || c === void 0 && d >= d) && (c = d);
  }), c;
}, Y1 = (l, i, o) => {
  let c;
  return o.forEach((s) => {
    const d = s.getValue(l);
    d != null && (c < d || c === void 0 && d >= d) && (c = d);
  }), c;
}, X1 = (l, i, o) => {
  let c, s;
  return o.forEach((d) => {
    const m = d.getValue(l);
    m != null && (c === void 0 ? m >= m && (c = s = m) : (c > m && (c = m), s < m && (s = m)));
  }), [c, s];
}, Q1 = (l, i) => {
  let o = 0, c = 0;
  if (i.forEach((s) => {
    let d = s.getValue(l);
    d != null && (d = +d) >= d && (++o, c += d);
  }), o) return c / o;
}, Z1 = (l, i) => {
  if (!i.length)
    return;
  const o = i.map((d) => d.getValue(l));
  if (!z1(o))
    return;
  if (o.length === 1)
    return o[0];
  const c = Math.floor(o.length / 2), s = o.sort((d, m) => d - m);
  return o.length % 2 !== 0 ? s[c] : (s[c - 1] + s[c]) / 2;
}, I1 = (l, i) => Array.from(new Set(i.map((o) => o.getValue(l))).values()), F1 = (l, i) => new Set(i.map((o) => o.getValue(l))).size, K1 = (l, i) => i.length, Ls = {
  sum: q1,
  min: G1,
  max: Y1,
  extent: X1,
  mean: Q1,
  median: Z1,
  unique: I1,
  uniqueCount: F1,
  count: K1
}, $1 = {
  getDefaultColumnDef: () => ({
    aggregatedCell: (l) => {
      var i, o;
      return (i = (o = l.getValue()) == null || o.toString == null ? void 0 : o.toString()) != null ? i : null;
    },
    aggregationFn: "auto"
  }),
  getInitialState: (l) => ({
    grouping: [],
    ...l
  }),
  getDefaultOptions: (l) => ({
    onGroupingChange: Ht("grouping", l),
    groupedColumnMode: "reorder"
  }),
  createColumn: (l, i) => {
    l.toggleGrouping = () => {
      i.setGrouping((o) => o != null && o.includes(l.id) ? o.filter((c) => c !== l.id) : [...o ?? [], l.id]);
    }, l.getCanGroup = () => {
      var o, c;
      return ((o = l.columnDef.enableGrouping) != null ? o : !0) && ((c = i.options.enableGrouping) != null ? c : !0) && (!!l.accessorFn || !!l.columnDef.getGroupingValue);
    }, l.getIsGrouped = () => {
      var o;
      return (o = i.getState().grouping) == null ? void 0 : o.includes(l.id);
    }, l.getGroupedIndex = () => {
      var o;
      return (o = i.getState().grouping) == null ? void 0 : o.indexOf(l.id);
    }, l.getToggleGroupingHandler = () => {
      const o = l.getCanGroup();
      return () => {
        o && l.toggleGrouping();
      };
    }, l.getAutoAggregationFn = () => {
      const o = i.getCoreRowModel().flatRows[0], c = o == null ? void 0 : o.getValue(l.id);
      if (typeof c == "number")
        return Ls.sum;
      if (Object.prototype.toString.call(c) === "[object Date]")
        return Ls.extent;
    }, l.getAggregationFn = () => {
      var o, c;
      if (!l)
        throw new Error();
      return Zr(l.columnDef.aggregationFn) ? l.columnDef.aggregationFn : l.columnDef.aggregationFn === "auto" ? l.getAutoAggregationFn() : (o = (c = i.options.aggregationFns) == null ? void 0 : c[l.columnDef.aggregationFn]) != null ? o : Ls[l.columnDef.aggregationFn];
    };
  },
  createTable: (l) => {
    l.setGrouping = (i) => l.options.onGroupingChange == null ? void 0 : l.options.onGroupingChange(i), l.resetGrouping = (i) => {
      var o, c;
      l.setGrouping(i ? [] : (o = (c = l.initialState) == null ? void 0 : c.grouping) != null ? o : []);
    }, l.getPreGroupedRowModel = () => l.getFilteredRowModel(), l.getGroupedRowModel = () => (!l._getGroupedRowModel && l.options.getGroupedRowModel && (l._getGroupedRowModel = l.options.getGroupedRowModel(l)), l.options.manualGrouping || !l._getGroupedRowModel ? l.getPreGroupedRowModel() : l._getGroupedRowModel());
  },
  createRow: (l, i) => {
    l.getIsGrouped = () => !!l.groupingColumnId, l.getGroupingValue = (o) => {
      if (l._groupingValuesCache.hasOwnProperty(o))
        return l._groupingValuesCache[o];
      const c = i.getColumn(o);
      return c != null && c.columnDef.getGroupingValue ? (l._groupingValuesCache[o] = c.columnDef.getGroupingValue(l.original), l._groupingValuesCache[o]) : l.getValue(o);
    }, l._groupingValuesCache = {};
  },
  createCell: (l, i, o, c) => {
    l.getIsGrouped = () => i.getIsGrouped() && i.id === o.groupingColumnId, l.getIsPlaceholder = () => !l.getIsGrouped() && i.getIsGrouped(), l.getIsAggregated = () => {
      var s;
      return !l.getIsGrouped() && !l.getIsPlaceholder() && !!((s = o.subRows) != null && s.length);
    };
  }
};
function J1(l, i, o) {
  if (!(i != null && i.length) || !o)
    return l;
  const c = l.filter((d) => !i.includes(d.id));
  return o === "remove" ? c : [...i.map((d) => l.find((m) => m.id === d)).filter(Boolean), ...c];
}
const k1 = {
  getInitialState: (l) => ({
    columnOrder: [],
    ...l
  }),
  getDefaultOptions: (l) => ({
    onColumnOrderChange: Ht("columnOrder", l)
  }),
  createColumn: (l, i) => {
    l.getIndex = ue((o) => [$u(i, o)], (o) => o.findIndex((c) => c.id === l.id), ie(i.options, "debugColumns")), l.getIsFirstColumn = (o) => {
      var c;
      return ((c = $u(i, o)[0]) == null ? void 0 : c.id) === l.id;
    }, l.getIsLastColumn = (o) => {
      var c;
      const s = $u(i, o);
      return ((c = s[s.length - 1]) == null ? void 0 : c.id) === l.id;
    };
  },
  createTable: (l) => {
    l.setColumnOrder = (i) => l.options.onColumnOrderChange == null ? void 0 : l.options.onColumnOrderChange(i), l.resetColumnOrder = (i) => {
      var o;
      l.setColumnOrder(i ? [] : (o = l.initialState.columnOrder) != null ? o : []);
    }, l._getOrderColumnsFn = ue(() => [l.getState().columnOrder, l.getState().grouping, l.options.groupedColumnMode], (i, o, c) => (s) => {
      let d = [];
      if (!(i != null && i.length))
        d = s;
      else {
        const m = [...i], p = [...s];
        for (; p.length && m.length; ) {
          const y = m.shift(), b = p.findIndex((E) => E.id === y);
          b > -1 && d.push(p.splice(b, 1)[0]);
        }
        d = [...d, ...p];
      }
      return J1(d, o, c);
    }, ie(l.options, "debugTable"));
  }
}, Bs = () => ({
  left: [],
  right: []
}), P1 = {
  getInitialState: (l) => ({
    columnPinning: Bs(),
    ...l
  }),
  getDefaultOptions: (l) => ({
    onColumnPinningChange: Ht("columnPinning", l)
  }),
  createColumn: (l, i) => {
    l.pin = (o) => {
      const c = l.getLeafColumns().map((s) => s.id).filter(Boolean);
      i.setColumnPinning((s) => {
        var d, m;
        if (o === "right") {
          var p, y;
          return {
            left: ((p = s == null ? void 0 : s.left) != null ? p : []).filter((v) => !(c != null && c.includes(v))),
            right: [...((y = s == null ? void 0 : s.right) != null ? y : []).filter((v) => !(c != null && c.includes(v))), ...c]
          };
        }
        if (o === "left") {
          var b, E;
          return {
            left: [...((b = s == null ? void 0 : s.left) != null ? b : []).filter((v) => !(c != null && c.includes(v))), ...c],
            right: ((E = s == null ? void 0 : s.right) != null ? E : []).filter((v) => !(c != null && c.includes(v)))
          };
        }
        return {
          left: ((d = s == null ? void 0 : s.left) != null ? d : []).filter((v) => !(c != null && c.includes(v))),
          right: ((m = s == null ? void 0 : s.right) != null ? m : []).filter((v) => !(c != null && c.includes(v)))
        };
      });
    }, l.getCanPin = () => l.getLeafColumns().some((c) => {
      var s, d, m;
      return ((s = c.columnDef.enablePinning) != null ? s : !0) && ((d = (m = i.options.enableColumnPinning) != null ? m : i.options.enablePinning) != null ? d : !0);
    }), l.getIsPinned = () => {
      const o = l.getLeafColumns().map((p) => p.id), {
        left: c,
        right: s
      } = i.getState().columnPinning, d = o.some((p) => c == null ? void 0 : c.includes(p)), m = o.some((p) => s == null ? void 0 : s.includes(p));
      return d ? "left" : m ? "right" : !1;
    }, l.getPinnedIndex = () => {
      var o, c;
      const s = l.getIsPinned();
      return s ? (o = (c = i.getState().columnPinning) == null || (c = c[s]) == null ? void 0 : c.indexOf(l.id)) != null ? o : -1 : 0;
    };
  },
  createRow: (l, i) => {
    l.getCenterVisibleCells = ue(() => [l._getAllVisibleCells(), i.getState().columnPinning.left, i.getState().columnPinning.right], (o, c, s) => {
      const d = [...c ?? [], ...s ?? []];
      return o.filter((m) => !d.includes(m.column.id));
    }, ie(i.options, "debugRows")), l.getLeftVisibleCells = ue(() => [l._getAllVisibleCells(), i.getState().columnPinning.left], (o, c) => (c ?? []).map((d) => o.find((m) => m.column.id === d)).filter(Boolean).map((d) => ({
      ...d,
      position: "left"
    })), ie(i.options, "debugRows")), l.getRightVisibleCells = ue(() => [l._getAllVisibleCells(), i.getState().columnPinning.right], (o, c) => (c ?? []).map((d) => o.find((m) => m.column.id === d)).filter(Boolean).map((d) => ({
      ...d,
      position: "right"
    })), ie(i.options, "debugRows"));
  },
  createTable: (l) => {
    l.setColumnPinning = (i) => l.options.onColumnPinningChange == null ? void 0 : l.options.onColumnPinningChange(i), l.resetColumnPinning = (i) => {
      var o, c;
      return l.setColumnPinning(i ? Bs() : (o = (c = l.initialState) == null ? void 0 : c.columnPinning) != null ? o : Bs());
    }, l.getIsSomeColumnsPinned = (i) => {
      var o;
      const c = l.getState().columnPinning;
      if (!i) {
        var s, d;
        return !!((s = c.left) != null && s.length || (d = c.right) != null && d.length);
      }
      return !!((o = c[i]) != null && o.length);
    }, l.getLeftLeafColumns = ue(() => [l.getAllLeafColumns(), l.getState().columnPinning.left], (i, o) => (o ?? []).map((c) => i.find((s) => s.id === c)).filter(Boolean), ie(l.options, "debugColumns")), l.getRightLeafColumns = ue(() => [l.getAllLeafColumns(), l.getState().columnPinning.right], (i, o) => (o ?? []).map((c) => i.find((s) => s.id === c)).filter(Boolean), ie(l.options, "debugColumns")), l.getCenterLeafColumns = ue(() => [l.getAllLeafColumns(), l.getState().columnPinning.left, l.getState().columnPinning.right], (i, o, c) => {
      const s = [...o ?? [], ...c ?? []];
      return i.filter((d) => !s.includes(d.id));
    }, ie(l.options, "debugColumns"));
  }
};
function W1(l) {
  return l || (typeof document < "u" ? document : null);
}
const Ar = {
  size: 150,
  minSize: 20,
  maxSize: Number.MAX_SAFE_INTEGER
}, qs = () => ({
  startOffset: null,
  startSize: null,
  deltaOffset: null,
  deltaPercentage: null,
  isResizingColumn: !1,
  columnSizingStart: []
}), eb = {
  getDefaultColumnDef: () => Ar,
  getInitialState: (l) => ({
    columnSizing: {},
    columnSizingInfo: qs(),
    ...l
  }),
  getDefaultOptions: (l) => ({
    columnResizeMode: "onEnd",
    columnResizeDirection: "ltr",
    onColumnSizingChange: Ht("columnSizing", l),
    onColumnSizingInfoChange: Ht("columnSizingInfo", l)
  }),
  createColumn: (l, i) => {
    l.getSize = () => {
      var o, c, s;
      const d = i.getState().columnSizing[l.id];
      return Math.min(Math.max((o = l.columnDef.minSize) != null ? o : Ar.minSize, (c = d ?? l.columnDef.size) != null ? c : Ar.size), (s = l.columnDef.maxSize) != null ? s : Ar.maxSize);
    }, l.getStart = ue((o) => [o, $u(i, o), i.getState().columnSizing], (o, c) => c.slice(0, l.getIndex(o)).reduce((s, d) => s + d.getSize(), 0), ie(i.options, "debugColumns")), l.getAfter = ue((o) => [o, $u(i, o), i.getState().columnSizing], (o, c) => c.slice(l.getIndex(o) + 1).reduce((s, d) => s + d.getSize(), 0), ie(i.options, "debugColumns")), l.resetSize = () => {
      i.setColumnSizing((o) => {
        let {
          [l.id]: c,
          ...s
        } = o;
        return s;
      });
    }, l.getCanResize = () => {
      var o, c;
      return ((o = l.columnDef.enableResizing) != null ? o : !0) && ((c = i.options.enableColumnResizing) != null ? c : !0);
    }, l.getIsResizing = () => i.getState().columnSizingInfo.isResizingColumn === l.id;
  },
  createHeader: (l, i) => {
    l.getSize = () => {
      let o = 0;
      const c = (s) => {
        if (s.subHeaders.length)
          s.subHeaders.forEach(c);
        else {
          var d;
          o += (d = s.column.getSize()) != null ? d : 0;
        }
      };
      return c(l), o;
    }, l.getStart = () => {
      if (l.index > 0) {
        const o = l.headerGroup.headers[l.index - 1];
        return o.getStart() + o.getSize();
      }
      return 0;
    }, l.getResizeHandler = (o) => {
      const c = i.getColumn(l.column.id), s = c == null ? void 0 : c.getCanResize();
      return (d) => {
        if (!c || !s || (d.persist == null || d.persist(), Gs(d) && d.touches && d.touches.length > 1))
          return;
        const m = l.getSize(), p = l ? l.getLeafHeaders().map((q) => [q.column.id, q.column.getSize()]) : [[c.id, c.getSize()]], y = Gs(d) ? Math.round(d.touches[0].clientX) : d.clientX, b = {}, E = (q, K) => {
          typeof K == "number" && (i.setColumnSizingInfo((G) => {
            var W, U;
            const Q = i.options.columnResizeDirection === "rtl" ? -1 : 1, Y = (K - ((W = G == null ? void 0 : G.startOffset) != null ? W : 0)) * Q, $ = Math.max(Y / ((U = G == null ? void 0 : G.startSize) != null ? U : 0), -0.999999);
            return G.columnSizingStart.forEach((se) => {
              let [be, Ee] = se;
              b[be] = Math.round(Math.max(Ee + Ee * $, 0) * 100) / 100;
            }), {
              ...G,
              deltaOffset: Y,
              deltaPercentage: $
            };
          }), (i.options.columnResizeMode === "onChange" || q === "end") && i.setColumnSizing((G) => ({
            ...G,
            ...b
          })));
        }, v = (q) => E("move", q), x = (q) => {
          E("end", q), i.setColumnSizingInfo((K) => ({
            ...K,
            isResizingColumn: !1,
            startOffset: null,
            startSize: null,
            deltaOffset: null,
            deltaPercentage: null,
            columnSizingStart: []
          }));
        }, R = W1(o), j = {
          moveHandler: (q) => v(q.clientX),
          upHandler: (q) => {
            R == null || R.removeEventListener("mousemove", j.moveHandler), R == null || R.removeEventListener("mouseup", j.upHandler), x(q.clientX);
          }
        }, N = {
          moveHandler: (q) => (q.cancelable && (q.preventDefault(), q.stopPropagation()), v(q.touches[0].clientX), !1),
          upHandler: (q) => {
            var K;
            R == null || R.removeEventListener("touchmove", N.moveHandler), R == null || R.removeEventListener("touchend", N.upHandler), q.cancelable && (q.preventDefault(), q.stopPropagation()), x((K = q.touches[0]) == null ? void 0 : K.clientX);
          }
        }, V = tb() ? {
          passive: !1
        } : !1;
        Gs(d) ? (R == null || R.addEventListener("touchmove", N.moveHandler, V), R == null || R.addEventListener("touchend", N.upHandler, V)) : (R == null || R.addEventListener("mousemove", j.moveHandler, V), R == null || R.addEventListener("mouseup", j.upHandler, V)), i.setColumnSizingInfo((q) => ({
          ...q,
          startOffset: y,
          startSize: m,
          deltaOffset: 0,
          deltaPercentage: 0,
          columnSizingStart: p,
          isResizingColumn: c.id
        }));
      };
    };
  },
  createTable: (l) => {
    l.setColumnSizing = (i) => l.options.onColumnSizingChange == null ? void 0 : l.options.onColumnSizingChange(i), l.setColumnSizingInfo = (i) => l.options.onColumnSizingInfoChange == null ? void 0 : l.options.onColumnSizingInfoChange(i), l.resetColumnSizing = (i) => {
      var o;
      l.setColumnSizing(i ? {} : (o = l.initialState.columnSizing) != null ? o : {});
    }, l.resetHeaderSizeInfo = (i) => {
      var o;
      l.setColumnSizingInfo(i ? qs() : (o = l.initialState.columnSizingInfo) != null ? o : qs());
    }, l.getTotalSize = () => {
      var i, o;
      return (i = (o = l.getHeaderGroups()[0]) == null ? void 0 : o.headers.reduce((c, s) => c + s.getSize(), 0)) != null ? i : 0;
    }, l.getLeftTotalSize = () => {
      var i, o;
      return (i = (o = l.getLeftHeaderGroups()[0]) == null ? void 0 : o.headers.reduce((c, s) => c + s.getSize(), 0)) != null ? i : 0;
    }, l.getCenterTotalSize = () => {
      var i, o;
      return (i = (o = l.getCenterHeaderGroups()[0]) == null ? void 0 : o.headers.reduce((c, s) => c + s.getSize(), 0)) != null ? i : 0;
    }, l.getRightTotalSize = () => {
      var i, o;
      return (i = (o = l.getRightHeaderGroups()[0]) == null ? void 0 : o.headers.reduce((c, s) => c + s.getSize(), 0)) != null ? i : 0;
    };
  }
};
let Mr = null;
function tb() {
  if (typeof Mr == "boolean") return Mr;
  let l = !1;
  try {
    const i = {
      get passive() {
        return l = !0, !1;
      }
    }, o = () => {
    };
    window.addEventListener("test", o, i), window.removeEventListener("test", o);
  } catch {
    l = !1;
  }
  return Mr = l, Mr;
}
function Gs(l) {
  return l.type === "touchstart";
}
const nb = {
  getInitialState: (l) => ({
    columnVisibility: {},
    ...l
  }),
  getDefaultOptions: (l) => ({
    onColumnVisibilityChange: Ht("columnVisibility", l)
  }),
  createColumn: (l, i) => {
    l.toggleVisibility = (o) => {
      l.getCanHide() && i.setColumnVisibility((c) => ({
        ...c,
        [l.id]: o ?? !l.getIsVisible()
      }));
    }, l.getIsVisible = () => {
      var o, c;
      const s = l.columns;
      return (o = s.length ? s.some((d) => d.getIsVisible()) : (c = i.getState().columnVisibility) == null ? void 0 : c[l.id]) != null ? o : !0;
    }, l.getCanHide = () => {
      var o, c;
      return ((o = l.columnDef.enableHiding) != null ? o : !0) && ((c = i.options.enableHiding) != null ? c : !0);
    }, l.getToggleVisibilityHandler = () => (o) => {
      l.toggleVisibility == null || l.toggleVisibility(o.target.checked);
    };
  },
  createRow: (l, i) => {
    l._getAllVisibleCells = ue(() => [l.getAllCells(), i.getState().columnVisibility], (o) => o.filter((c) => c.column.getIsVisible()), ie(i.options, "debugRows")), l.getVisibleCells = ue(() => [l.getLeftVisibleCells(), l.getCenterVisibleCells(), l.getRightVisibleCells()], (o, c, s) => [...o, ...c, ...s], ie(i.options, "debugRows"));
  },
  createTable: (l) => {
    const i = (o, c) => ue(() => [c(), c().filter((s) => s.getIsVisible()).map((s) => s.id).join("_")], (s) => s.filter((d) => d.getIsVisible == null ? void 0 : d.getIsVisible()), ie(l.options, "debugColumns"));
    l.getVisibleFlatColumns = i("getVisibleFlatColumns", () => l.getAllFlatColumns()), l.getVisibleLeafColumns = i("getVisibleLeafColumns", () => l.getAllLeafColumns()), l.getLeftVisibleLeafColumns = i("getLeftVisibleLeafColumns", () => l.getLeftLeafColumns()), l.getRightVisibleLeafColumns = i("getRightVisibleLeafColumns", () => l.getRightLeafColumns()), l.getCenterVisibleLeafColumns = i("getCenterVisibleLeafColumns", () => l.getCenterLeafColumns()), l.setColumnVisibility = (o) => l.options.onColumnVisibilityChange == null ? void 0 : l.options.onColumnVisibilityChange(o), l.resetColumnVisibility = (o) => {
      var c;
      l.setColumnVisibility(o ? {} : (c = l.initialState.columnVisibility) != null ? c : {});
    }, l.toggleAllColumnsVisible = (o) => {
      var c;
      o = (c = o) != null ? c : !l.getIsAllColumnsVisible(), l.setColumnVisibility(l.getAllLeafColumns().reduce((s, d) => ({
        ...s,
        [d.id]: o || !(d.getCanHide != null && d.getCanHide())
      }), {}));
    }, l.getIsAllColumnsVisible = () => !l.getAllLeafColumns().some((o) => !(o.getIsVisible != null && o.getIsVisible())), l.getIsSomeColumnsVisible = () => l.getAllLeafColumns().some((o) => o.getIsVisible == null ? void 0 : o.getIsVisible()), l.getToggleAllColumnsVisibilityHandler = () => (o) => {
      var c;
      l.toggleAllColumnsVisible((c = o.target) == null ? void 0 : c.checked);
    };
  }
};
function $u(l, i) {
  return i ? i === "center" ? l.getCenterVisibleLeafColumns() : i === "left" ? l.getLeftVisibleLeafColumns() : l.getRightVisibleLeafColumns() : l.getVisibleLeafColumns();
}
const lb = {
  createTable: (l) => {
    l._getGlobalFacetedRowModel = l.options.getFacetedRowModel && l.options.getFacetedRowModel(l, "__global__"), l.getGlobalFacetedRowModel = () => l.options.manualFiltering || !l._getGlobalFacetedRowModel ? l.getPreFilteredRowModel() : l._getGlobalFacetedRowModel(), l._getGlobalFacetedUniqueValues = l.options.getFacetedUniqueValues && l.options.getFacetedUniqueValues(l, "__global__"), l.getGlobalFacetedUniqueValues = () => l._getGlobalFacetedUniqueValues ? l._getGlobalFacetedUniqueValues() : /* @__PURE__ */ new Map(), l._getGlobalFacetedMinMaxValues = l.options.getFacetedMinMaxValues && l.options.getFacetedMinMaxValues(l, "__global__"), l.getGlobalFacetedMinMaxValues = () => {
      if (l._getGlobalFacetedMinMaxValues)
        return l._getGlobalFacetedMinMaxValues();
    };
  }
}, ab = {
  getInitialState: (l) => ({
    globalFilter: void 0,
    ...l
  }),
  getDefaultOptions: (l) => ({
    onGlobalFilterChange: Ht("globalFilter", l),
    globalFilterFn: "auto",
    getColumnCanGlobalFilter: (i) => {
      var o;
      const c = (o = l.getCoreRowModel().flatRows[0]) == null || (o = o._getAllCellsByColumnId()[i.id]) == null ? void 0 : o.getValue();
      return typeof c == "string" || typeof c == "number";
    }
  }),
  createColumn: (l, i) => {
    l.getCanGlobalFilter = () => {
      var o, c, s, d;
      return ((o = l.columnDef.enableGlobalFilter) != null ? o : !0) && ((c = i.options.enableGlobalFilter) != null ? c : !0) && ((s = i.options.enableFilters) != null ? s : !0) && ((d = i.options.getColumnCanGlobalFilter == null ? void 0 : i.options.getColumnCanGlobalFilter(l)) != null ? d : !0) && !!l.accessorFn;
    };
  },
  createTable: (l) => {
    l.getGlobalAutoFilterFn = () => qn.includesString, l.getGlobalFilterFn = () => {
      var i, o;
      const {
        globalFilterFn: c
      } = l.options;
      return Zr(c) ? c : c === "auto" ? l.getGlobalAutoFilterFn() : (i = (o = l.options.filterFns) == null ? void 0 : o[c]) != null ? i : qn[c];
    }, l.setGlobalFilter = (i) => {
      l.options.onGlobalFilterChange == null || l.options.onGlobalFilterChange(i);
    }, l.resetGlobalFilter = (i) => {
      l.setGlobalFilter(i ? void 0 : l.initialState.globalFilter);
    };
  }
}, ub = {
  getInitialState: (l) => ({
    expanded: {},
    ...l
  }),
  getDefaultOptions: (l) => ({
    onExpandedChange: Ht("expanded", l),
    paginateExpandedRows: !0
  }),
  createTable: (l) => {
    let i = !1, o = !1;
    l._autoResetExpanded = () => {
      var c, s;
      if (!i) {
        l._queue(() => {
          i = !0;
        });
        return;
      }
      if ((c = (s = l.options.autoResetAll) != null ? s : l.options.autoResetExpanded) != null ? c : !l.options.manualExpanding) {
        if (o) return;
        o = !0, l._queue(() => {
          l.resetExpanded(), o = !1;
        });
      }
    }, l.setExpanded = (c) => l.options.onExpandedChange == null ? void 0 : l.options.onExpandedChange(c), l.toggleAllRowsExpanded = (c) => {
      c ?? !l.getIsAllRowsExpanded() ? l.setExpanded(!0) : l.setExpanded({});
    }, l.resetExpanded = (c) => {
      var s, d;
      l.setExpanded(c ? {} : (s = (d = l.initialState) == null ? void 0 : d.expanded) != null ? s : {});
    }, l.getCanSomeRowsExpand = () => l.getPrePaginationRowModel().flatRows.some((c) => c.getCanExpand()), l.getToggleAllRowsExpandedHandler = () => (c) => {
      c.persist == null || c.persist(), l.toggleAllRowsExpanded();
    }, l.getIsSomeRowsExpanded = () => {
      const c = l.getState().expanded;
      return c === !0 || Object.values(c).some(Boolean);
    }, l.getIsAllRowsExpanded = () => {
      const c = l.getState().expanded;
      return typeof c == "boolean" ? c === !0 : !(!Object.keys(c).length || l.getRowModel().flatRows.some((s) => !s.getIsExpanded()));
    }, l.getExpandedDepth = () => {
      let c = 0;
      return (l.getState().expanded === !0 ? Object.keys(l.getRowModel().rowsById) : Object.keys(l.getState().expanded)).forEach((d) => {
        const m = d.split(".");
        c = Math.max(c, m.length);
      }), c;
    }, l.getPreExpandedRowModel = () => l.getSortedRowModel(), l.getExpandedRowModel = () => (!l._getExpandedRowModel && l.options.getExpandedRowModel && (l._getExpandedRowModel = l.options.getExpandedRowModel(l)), l.options.manualExpanding || !l._getExpandedRowModel ? l.getPreExpandedRowModel() : l._getExpandedRowModel());
  },
  createRow: (l, i) => {
    l.toggleExpanded = (o) => {
      i.setExpanded((c) => {
        var s;
        const d = c === !0 ? !0 : !!(c != null && c[l.id]);
        let m = {};
        if (c === !0 ? Object.keys(i.getRowModel().rowsById).forEach((p) => {
          m[p] = !0;
        }) : m = c, o = (s = o) != null ? s : !d, !d && o)
          return {
            ...m,
            [l.id]: !0
          };
        if (d && !o) {
          const {
            [l.id]: p,
            ...y
          } = m;
          return y;
        }
        return c;
      });
    }, l.getIsExpanded = () => {
      var o;
      const c = i.getState().expanded;
      return !!((o = i.options.getIsRowExpanded == null ? void 0 : i.options.getIsRowExpanded(l)) != null ? o : c === !0 || c != null && c[l.id]);
    }, l.getCanExpand = () => {
      var o, c, s;
      return (o = i.options.getRowCanExpand == null ? void 0 : i.options.getRowCanExpand(l)) != null ? o : ((c = i.options.enableExpanding) != null ? c : !0) && !!((s = l.subRows) != null && s.length);
    }, l.getIsAllParentsExpanded = () => {
      let o = !0, c = l;
      for (; o && c.parentId; )
        c = i.getRow(c.parentId, !0), o = c.getIsExpanded();
      return o;
    }, l.getToggleExpandedHandler = () => {
      const o = l.getCanExpand();
      return () => {
        o && l.toggleExpanded();
      };
    };
  }
}, Ws = 0, ef = 10, Ys = () => ({
  pageIndex: Ws,
  pageSize: ef
}), ib = {
  getInitialState: (l) => ({
    ...l,
    pagination: {
      ...Ys(),
      ...l == null ? void 0 : l.pagination
    }
  }),
  getDefaultOptions: (l) => ({
    onPaginationChange: Ht("pagination", l)
  }),
  createTable: (l) => {
    let i = !1, o = !1;
    l._autoResetPageIndex = () => {
      var c, s;
      if (!i) {
        l._queue(() => {
          i = !0;
        });
        return;
      }
      if ((c = (s = l.options.autoResetAll) != null ? s : l.options.autoResetPageIndex) != null ? c : !l.options.manualPagination) {
        if (o) return;
        o = !0, l._queue(() => {
          l.resetPageIndex(), o = !1;
        });
      }
    }, l.setPagination = (c) => {
      const s = (d) => bl(c, d);
      return l.options.onPaginationChange == null ? void 0 : l.options.onPaginationChange(s);
    }, l.resetPagination = (c) => {
      var s;
      l.setPagination(c ? Ys() : (s = l.initialState.pagination) != null ? s : Ys());
    }, l.setPageIndex = (c) => {
      l.setPagination((s) => {
        let d = bl(c, s.pageIndex);
        const m = typeof l.options.pageCount > "u" || l.options.pageCount === -1 ? Number.MAX_SAFE_INTEGER : l.options.pageCount - 1;
        return d = Math.max(0, Math.min(d, m)), {
          ...s,
          pageIndex: d
        };
      });
    }, l.resetPageIndex = (c) => {
      var s, d;
      l.setPageIndex(c ? Ws : (s = (d = l.initialState) == null || (d = d.pagination) == null ? void 0 : d.pageIndex) != null ? s : Ws);
    }, l.resetPageSize = (c) => {
      var s, d;
      l.setPageSize(c ? ef : (s = (d = l.initialState) == null || (d = d.pagination) == null ? void 0 : d.pageSize) != null ? s : ef);
    }, l.setPageSize = (c) => {
      l.setPagination((s) => {
        const d = Math.max(1, bl(c, s.pageSize)), m = s.pageSize * s.pageIndex, p = Math.floor(m / d);
        return {
          ...s,
          pageIndex: p,
          pageSize: d
        };
      });
    }, l.setPageCount = (c) => l.setPagination((s) => {
      var d;
      let m = bl(c, (d = l.options.pageCount) != null ? d : -1);
      return typeof m == "number" && (m = Math.max(-1, m)), {
        ...s,
        pageCount: m
      };
    }), l.getPageOptions = ue(() => [l.getPageCount()], (c) => {
      let s = [];
      return c && c > 0 && (s = [...new Array(c)].fill(null).map((d, m) => m)), s;
    }, ie(l.options, "debugTable")), l.getCanPreviousPage = () => l.getState().pagination.pageIndex > 0, l.getCanNextPage = () => {
      const {
        pageIndex: c
      } = l.getState().pagination, s = l.getPageCount();
      return s === -1 ? !0 : s === 0 ? !1 : c < s - 1;
    }, l.previousPage = () => l.setPageIndex((c) => c - 1), l.nextPage = () => l.setPageIndex((c) => c + 1), l.firstPage = () => l.setPageIndex(0), l.lastPage = () => l.setPageIndex(l.getPageCount() - 1), l.getPrePaginationRowModel = () => l.getExpandedRowModel(), l.getPaginationRowModel = () => (!l._getPaginationRowModel && l.options.getPaginationRowModel && (l._getPaginationRowModel = l.options.getPaginationRowModel(l)), l.options.manualPagination || !l._getPaginationRowModel ? l.getPrePaginationRowModel() : l._getPaginationRowModel()), l.getPageCount = () => {
      var c;
      return (c = l.options.pageCount) != null ? c : Math.ceil(l.getRowCount() / l.getState().pagination.pageSize);
    }, l.getRowCount = () => {
      var c;
      return (c = l.options.rowCount) != null ? c : l.getPrePaginationRowModel().rows.length;
    };
  }
}, Xs = () => ({
  top: [],
  bottom: []
}), rb = {
  getInitialState: (l) => ({
    rowPinning: Xs(),
    ...l
  }),
  getDefaultOptions: (l) => ({
    onRowPinningChange: Ht("rowPinning", l)
  }),
  createRow: (l, i) => {
    l.pin = (o, c, s) => {
      const d = c ? l.getLeafRows().map((y) => {
        let {
          id: b
        } = y;
        return b;
      }) : [], m = s ? l.getParentRows().map((y) => {
        let {
          id: b
        } = y;
        return b;
      }) : [], p = /* @__PURE__ */ new Set([...m, l.id, ...d]);
      i.setRowPinning((y) => {
        var b, E;
        if (o === "bottom") {
          var v, x;
          return {
            top: ((v = y == null ? void 0 : y.top) != null ? v : []).filter((N) => !(p != null && p.has(N))),
            bottom: [...((x = y == null ? void 0 : y.bottom) != null ? x : []).filter((N) => !(p != null && p.has(N))), ...Array.from(p)]
          };
        }
        if (o === "top") {
          var R, j;
          return {
            top: [...((R = y == null ? void 0 : y.top) != null ? R : []).filter((N) => !(p != null && p.has(N))), ...Array.from(p)],
            bottom: ((j = y == null ? void 0 : y.bottom) != null ? j : []).filter((N) => !(p != null && p.has(N)))
          };
        }
        return {
          top: ((b = y == null ? void 0 : y.top) != null ? b : []).filter((N) => !(p != null && p.has(N))),
          bottom: ((E = y == null ? void 0 : y.bottom) != null ? E : []).filter((N) => !(p != null && p.has(N)))
        };
      });
    }, l.getCanPin = () => {
      var o;
      const {
        enableRowPinning: c,
        enablePinning: s
      } = i.options;
      return typeof c == "function" ? c(l) : (o = c ?? s) != null ? o : !0;
    }, l.getIsPinned = () => {
      const o = [l.id], {
        top: c,
        bottom: s
      } = i.getState().rowPinning, d = o.some((p) => c == null ? void 0 : c.includes(p)), m = o.some((p) => s == null ? void 0 : s.includes(p));
      return d ? "top" : m ? "bottom" : !1;
    }, l.getPinnedIndex = () => {
      var o, c;
      const s = l.getIsPinned();
      if (!s) return -1;
      const d = (o = s === "top" ? i.getTopRows() : i.getBottomRows()) == null ? void 0 : o.map((m) => {
        let {
          id: p
        } = m;
        return p;
      });
      return (c = d == null ? void 0 : d.indexOf(l.id)) != null ? c : -1;
    };
  },
  createTable: (l) => {
    l.setRowPinning = (i) => l.options.onRowPinningChange == null ? void 0 : l.options.onRowPinningChange(i), l.resetRowPinning = (i) => {
      var o, c;
      return l.setRowPinning(i ? Xs() : (o = (c = l.initialState) == null ? void 0 : c.rowPinning) != null ? o : Xs());
    }, l.getIsSomeRowsPinned = (i) => {
      var o;
      const c = l.getState().rowPinning;
      if (!i) {
        var s, d;
        return !!((s = c.top) != null && s.length || (d = c.bottom) != null && d.length);
      }
      return !!((o = c[i]) != null && o.length);
    }, l._getPinnedRows = (i, o, c) => {
      var s;
      return ((s = l.options.keepPinnedRows) == null || s ? (
        //get all rows that are pinned even if they would not be otherwise visible
        //account for expanded parent rows, but not pagination or filtering
        (o ?? []).map((m) => {
          const p = l.getRow(m, !0);
          return p.getIsAllParentsExpanded() ? p : null;
        })
      ) : (
        //else get only visible rows that are pinned
        (o ?? []).map((m) => i.find((p) => p.id === m))
      )).filter(Boolean).map((m) => ({
        ...m,
        position: c
      }));
    }, l.getTopRows = ue(() => [l.getRowModel().rows, l.getState().rowPinning.top], (i, o) => l._getPinnedRows(i, o, "top"), ie(l.options, "debugRows")), l.getBottomRows = ue(() => [l.getRowModel().rows, l.getState().rowPinning.bottom], (i, o) => l._getPinnedRows(i, o, "bottom"), ie(l.options, "debugRows")), l.getCenterRows = ue(() => [l.getRowModel().rows, l.getState().rowPinning.top, l.getState().rowPinning.bottom], (i, o, c) => {
      const s = /* @__PURE__ */ new Set([...o ?? [], ...c ?? []]);
      return i.filter((d) => !s.has(d.id));
    }, ie(l.options, "debugRows"));
  }
}, ob = {
  getInitialState: (l) => ({
    rowSelection: {},
    ...l
  }),
  getDefaultOptions: (l) => ({
    onRowSelectionChange: Ht("rowSelection", l),
    enableRowSelection: !0,
    enableMultiRowSelection: !0,
    enableSubRowSelection: !0
    // enableGroupingRowSelection: false,
    // isAdditiveSelectEvent: (e: unknown) => !!e.metaKey,
    // isInclusiveSelectEvent: (e: unknown) => !!e.shiftKey,
  }),
  createTable: (l) => {
    l.setRowSelection = (i) => l.options.onRowSelectionChange == null ? void 0 : l.options.onRowSelectionChange(i), l.resetRowSelection = (i) => {
      var o;
      return l.setRowSelection(i ? {} : (o = l.initialState.rowSelection) != null ? o : {});
    }, l.toggleAllRowsSelected = (i) => {
      l.setRowSelection((o) => {
        i = typeof i < "u" ? i : !l.getIsAllRowsSelected();
        const c = {
          ...o
        }, s = l.getPreGroupedRowModel().flatRows;
        return i ? s.forEach((d) => {
          d.getCanSelect() && (c[d.id] = !0);
        }) : s.forEach((d) => {
          delete c[d.id];
        }), c;
      });
    }, l.toggleAllPageRowsSelected = (i) => l.setRowSelection((o) => {
      const c = typeof i < "u" ? i : !l.getIsAllPageRowsSelected(), s = {
        ...o
      };
      return l.getRowModel().rows.forEach((d) => {
        tf(s, d.id, c, !0, l);
      }), s;
    }), l.getPreSelectedRowModel = () => l.getCoreRowModel(), l.getSelectedRowModel = ue(() => [l.getState().rowSelection, l.getCoreRowModel()], (i, o) => Object.keys(i).length ? Qs(l, o) : {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, ie(l.options, "debugTable")), l.getFilteredSelectedRowModel = ue(() => [l.getState().rowSelection, l.getFilteredRowModel()], (i, o) => Object.keys(i).length ? Qs(l, o) : {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, ie(l.options, "debugTable")), l.getGroupedSelectedRowModel = ue(() => [l.getState().rowSelection, l.getSortedRowModel()], (i, o) => Object.keys(i).length ? Qs(l, o) : {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, ie(l.options, "debugTable")), l.getIsAllRowsSelected = () => {
      const i = l.getFilteredRowModel().flatRows, {
        rowSelection: o
      } = l.getState();
      let c = !!(i.length && Object.keys(o).length);
      return c && i.some((s) => s.getCanSelect() && !o[s.id]) && (c = !1), c;
    }, l.getIsAllPageRowsSelected = () => {
      const i = l.getPaginationRowModel().flatRows.filter((s) => s.getCanSelect()), {
        rowSelection: o
      } = l.getState();
      let c = !!i.length;
      return c && i.some((s) => !o[s.id]) && (c = !1), c;
    }, l.getIsSomeRowsSelected = () => {
      var i;
      const o = Object.keys((i = l.getState().rowSelection) != null ? i : {}).length;
      return o > 0 && o < l.getFilteredRowModel().flatRows.length;
    }, l.getIsSomePageRowsSelected = () => {
      const i = l.getPaginationRowModel().flatRows;
      return l.getIsAllPageRowsSelected() ? !1 : i.filter((o) => o.getCanSelect()).some((o) => o.getIsSelected() || o.getIsSomeSelected());
    }, l.getToggleAllRowsSelectedHandler = () => (i) => {
      l.toggleAllRowsSelected(i.target.checked);
    }, l.getToggleAllPageRowsSelectedHandler = () => (i) => {
      l.toggleAllPageRowsSelected(i.target.checked);
    };
  },
  createRow: (l, i) => {
    l.toggleSelected = (o, c) => {
      const s = l.getIsSelected();
      i.setRowSelection((d) => {
        var m;
        if (o = typeof o < "u" ? o : !s, l.getCanSelect() && s === o)
          return d;
        const p = {
          ...d
        };
        return tf(p, l.id, o, (m = c == null ? void 0 : c.selectChildren) != null ? m : !0, i), p;
      });
    }, l.getIsSelected = () => {
      const {
        rowSelection: o
      } = i.getState();
      return Ef(l, o);
    }, l.getIsSomeSelected = () => {
      const {
        rowSelection: o
      } = i.getState();
      return nf(l, o) === "some";
    }, l.getIsAllSubRowsSelected = () => {
      const {
        rowSelection: o
      } = i.getState();
      return nf(l, o) === "all";
    }, l.getCanSelect = () => {
      var o;
      return typeof i.options.enableRowSelection == "function" ? i.options.enableRowSelection(l) : (o = i.options.enableRowSelection) != null ? o : !0;
    }, l.getCanSelectSubRows = () => {
      var o;
      return typeof i.options.enableSubRowSelection == "function" ? i.options.enableSubRowSelection(l) : (o = i.options.enableSubRowSelection) != null ? o : !0;
    }, l.getCanMultiSelect = () => {
      var o;
      return typeof i.options.enableMultiRowSelection == "function" ? i.options.enableMultiRowSelection(l) : (o = i.options.enableMultiRowSelection) != null ? o : !0;
    }, l.getToggleSelectedHandler = () => {
      const o = l.getCanSelect();
      return (c) => {
        var s;
        o && l.toggleSelected((s = c.target) == null ? void 0 : s.checked);
      };
    };
  }
}, tf = (l, i, o, c, s) => {
  var d;
  const m = s.getRow(i, !0);
  o ? (m.getCanMultiSelect() || Object.keys(l).forEach((p) => delete l[p]), m.getCanSelect() && (l[i] = !0)) : delete l[i], c && (d = m.subRows) != null && d.length && m.getCanSelectSubRows() && m.subRows.forEach((p) => tf(l, p.id, o, c, s));
};
function Qs(l, i) {
  const o = l.getState().rowSelection, c = [], s = {}, d = function(m, p) {
    return m.map((y) => {
      var b;
      const E = Ef(y, o);
      if (E && (c.push(y), s[y.id] = y), (b = y.subRows) != null && b.length && (y = {
        ...y,
        subRows: d(y.subRows)
      }), E)
        return y;
    }).filter(Boolean);
  };
  return {
    rows: d(i.rows),
    flatRows: c,
    rowsById: s
  };
}
function Ef(l, i) {
  var o;
  return (o = i[l.id]) != null ? o : !1;
}
function nf(l, i, o) {
  var c;
  if (!((c = l.subRows) != null && c.length)) return !1;
  let s = !0, d = !1;
  return l.subRows.forEach((m) => {
    if (!(d && !s) && (m.getCanSelect() && (Ef(m, i) ? d = !0 : s = !1), m.subRows && m.subRows.length)) {
      const p = nf(m, i);
      p === "all" ? d = !0 : (p === "some" && (d = !0), s = !1);
    }
  }), s ? "all" : d ? "some" : !1;
}
const lf = /([0-9]+)/gm, cb = (l, i, o) => Wv(_l(l.getValue(o)).toLowerCase(), _l(i.getValue(o)).toLowerCase()), sb = (l, i, o) => Wv(_l(l.getValue(o)), _l(i.getValue(o))), fb = (l, i, o) => Tf(_l(l.getValue(o)).toLowerCase(), _l(i.getValue(o)).toLowerCase()), db = (l, i, o) => Tf(_l(l.getValue(o)), _l(i.getValue(o))), gb = (l, i, o) => {
  const c = l.getValue(o), s = i.getValue(o);
  return c > s ? 1 : c < s ? -1 : 0;
}, mb = (l, i, o) => Tf(l.getValue(o), i.getValue(o));
function Tf(l, i) {
  return l === i ? 0 : l > i ? 1 : -1;
}
function _l(l) {
  return typeof l == "number" ? isNaN(l) || l === 1 / 0 || l === -1 / 0 ? "" : String(l) : typeof l == "string" ? l : "";
}
function Wv(l, i) {
  const o = l.split(lf).filter(Boolean), c = i.split(lf).filter(Boolean);
  for (; o.length && c.length; ) {
    const s = o.shift(), d = c.shift(), m = parseInt(s, 10), p = parseInt(d, 10), y = [m, p].sort();
    if (isNaN(y[0])) {
      if (s > d)
        return 1;
      if (d > s)
        return -1;
      continue;
    }
    if (isNaN(y[1]))
      return isNaN(m) ? -1 : 1;
    if (m > p)
      return 1;
    if (p > m)
      return -1;
  }
  return o.length - c.length;
}
const Fu = {
  alphanumeric: cb,
  alphanumericCaseSensitive: sb,
  text: fb,
  textCaseSensitive: db,
  datetime: gb,
  basic: mb
}, pb = {
  getInitialState: (l) => ({
    sorting: [],
    ...l
  }),
  getDefaultColumnDef: () => ({
    sortingFn: "auto",
    sortUndefined: 1
  }),
  getDefaultOptions: (l) => ({
    onSortingChange: Ht("sorting", l),
    isMultiSortEvent: (i) => i.shiftKey
  }),
  createColumn: (l, i) => {
    l.getAutoSortingFn = () => {
      const o = i.getFilteredRowModel().flatRows.slice(10);
      let c = !1;
      for (const s of o) {
        const d = s == null ? void 0 : s.getValue(l.id);
        if (Object.prototype.toString.call(d) === "[object Date]")
          return Fu.datetime;
        if (typeof d == "string" && (c = !0, d.split(lf).length > 1))
          return Fu.alphanumeric;
      }
      return c ? Fu.text : Fu.basic;
    }, l.getAutoSortDir = () => {
      const o = i.getFilteredRowModel().flatRows[0];
      return typeof (o == null ? void 0 : o.getValue(l.id)) == "string" ? "asc" : "desc";
    }, l.getSortingFn = () => {
      var o, c;
      if (!l)
        throw new Error();
      return Zr(l.columnDef.sortingFn) ? l.columnDef.sortingFn : l.columnDef.sortingFn === "auto" ? l.getAutoSortingFn() : (o = (c = i.options.sortingFns) == null ? void 0 : c[l.columnDef.sortingFn]) != null ? o : Fu[l.columnDef.sortingFn];
    }, l.toggleSorting = (o, c) => {
      const s = l.getNextSortingOrder(), d = typeof o < "u" && o !== null;
      i.setSorting((m) => {
        const p = m == null ? void 0 : m.find((R) => R.id === l.id), y = m == null ? void 0 : m.findIndex((R) => R.id === l.id);
        let b = [], E, v = d ? o : s === "desc";
        if (m != null && m.length && l.getCanMultiSort() && c ? p ? E = "toggle" : E = "add" : m != null && m.length && y !== m.length - 1 ? E = "replace" : p ? E = "toggle" : E = "replace", E === "toggle" && (d || s || (E = "remove")), E === "add") {
          var x;
          b = [...m, {
            id: l.id,
            desc: v
          }], b.splice(0, b.length - ((x = i.options.maxMultiSortColCount) != null ? x : Number.MAX_SAFE_INTEGER));
        } else E === "toggle" ? b = m.map((R) => R.id === l.id ? {
          ...R,
          desc: v
        } : R) : E === "remove" ? b = m.filter((R) => R.id !== l.id) : b = [{
          id: l.id,
          desc: v
        }];
        return b;
      });
    }, l.getFirstSortDir = () => {
      var o, c;
      return ((o = (c = l.columnDef.sortDescFirst) != null ? c : i.options.sortDescFirst) != null ? o : l.getAutoSortDir() === "desc") ? "desc" : "asc";
    }, l.getNextSortingOrder = (o) => {
      var c, s;
      const d = l.getFirstSortDir(), m = l.getIsSorted();
      return m ? m !== d && ((c = i.options.enableSortingRemoval) == null || c) && // If enableSortRemove, enable in general
      (!(o && (s = i.options.enableMultiRemove) != null) || s) ? !1 : m === "desc" ? "asc" : "desc" : d;
    }, l.getCanSort = () => {
      var o, c;
      return ((o = l.columnDef.enableSorting) != null ? o : !0) && ((c = i.options.enableSorting) != null ? c : !0) && !!l.accessorFn;
    }, l.getCanMultiSort = () => {
      var o, c;
      return (o = (c = l.columnDef.enableMultiSort) != null ? c : i.options.enableMultiSort) != null ? o : !!l.accessorFn;
    }, l.getIsSorted = () => {
      var o;
      const c = (o = i.getState().sorting) == null ? void 0 : o.find((s) => s.id === l.id);
      return c ? c.desc ? "desc" : "asc" : !1;
    }, l.getSortIndex = () => {
      var o, c;
      return (o = (c = i.getState().sorting) == null ? void 0 : c.findIndex((s) => s.id === l.id)) != null ? o : -1;
    }, l.clearSorting = () => {
      i.setSorting((o) => o != null && o.length ? o.filter((c) => c.id !== l.id) : []);
    }, l.getToggleSortingHandler = () => {
      const o = l.getCanSort();
      return (c) => {
        o && (c.persist == null || c.persist(), l.toggleSorting == null || l.toggleSorting(void 0, l.getCanMultiSort() ? i.options.isMultiSortEvent == null ? void 0 : i.options.isMultiSortEvent(c) : !1));
      };
    };
  },
  createTable: (l) => {
    l.setSorting = (i) => l.options.onSortingChange == null ? void 0 : l.options.onSortingChange(i), l.resetSorting = (i) => {
      var o, c;
      l.setSorting(i ? [] : (o = (c = l.initialState) == null ? void 0 : c.sorting) != null ? o : []);
    }, l.getPreSortedRowModel = () => l.getGroupedRowModel(), l.getSortedRowModel = () => (!l._getSortedRowModel && l.options.getSortedRowModel && (l._getSortedRowModel = l.options.getSortedRowModel(l)), l.options.manualSorting || !l._getSortedRowModel ? l.getPreSortedRowModel() : l._getSortedRowModel());
  }
}, vb = [
  H1,
  nb,
  k1,
  P1,
  L1,
  B1,
  lb,
  //depends on ColumnFaceting
  ab,
  //depends on ColumnFiltering
  pb,
  $1,
  //depends on RowSorting
  ub,
  ib,
  rb,
  ob,
  eb
];
function hb(l) {
  var i, o;
  const c = [...vb, ...(i = l._features) != null ? i : []];
  let s = {
    _features: c
  };
  const d = s._features.reduce((x, R) => Object.assign(x, R.getDefaultOptions == null ? void 0 : R.getDefaultOptions(s)), {}), m = (x) => s.options.mergeOptions ? s.options.mergeOptions(d, x) : {
    ...d,
    ...x
  };
  let y = {
    ...{},
    ...(o = l.initialState) != null ? o : {}
  };
  s._features.forEach((x) => {
    var R;
    y = (R = x.getInitialState == null ? void 0 : x.getInitialState(y)) != null ? R : y;
  });
  const b = [];
  let E = !1;
  const v = {
    _features: c,
    options: {
      ...d,
      ...l
    },
    initialState: y,
    _queue: (x) => {
      b.push(x), E || (E = !0, Promise.resolve().then(() => {
        for (; b.length; )
          b.shift()();
        E = !1;
      }).catch((R) => setTimeout(() => {
        throw R;
      })));
    },
    reset: () => {
      s.setState(s.initialState);
    },
    setOptions: (x) => {
      const R = bl(x, s.options);
      s.options = m(R);
    },
    getState: () => s.options.state,
    setState: (x) => {
      s.options.onStateChange == null || s.options.onStateChange(x);
    },
    _getRowId: (x, R, j) => {
      var N;
      return (N = s.options.getRowId == null ? void 0 : s.options.getRowId(x, R, j)) != null ? N : `${j ? [j.id, R].join(".") : R}`;
    },
    getCoreRowModel: () => (s._getCoreRowModel || (s._getCoreRowModel = s.options.getCoreRowModel(s)), s._getCoreRowModel()),
    // The final calls start at the bottom of the model,
    // expanded rows, which then work their way up
    getRowModel: () => s.getPaginationRowModel(),
    //in next version, we should just pass in the row model as the optional 2nd arg
    getRow: (x, R) => {
      let j = (R ? s.getPrePaginationRowModel() : s.getRowModel()).rowsById[x];
      if (!j && (j = s.getCoreRowModel().rowsById[x], !j))
        throw new Error();
      return j;
    },
    _getDefaultColumnDef: ue(() => [s.options.defaultColumn], (x) => {
      var R;
      return x = (R = x) != null ? R : {}, {
        header: (j) => {
          const N = j.header.column.columnDef;
          return N.accessorKey ? N.accessorKey : N.accessorFn ? N.id : null;
        },
        // footer: props => props.header.column.id,
        cell: (j) => {
          var N, V;
          return (N = (V = j.renderValue()) == null || V.toString == null ? void 0 : V.toString()) != null ? N : null;
        },
        ...s._features.reduce((j, N) => Object.assign(j, N.getDefaultColumnDef == null ? void 0 : N.getDefaultColumnDef()), {}),
        ...x
      };
    }, ie(l, "debugColumns")),
    _getColumnDefs: () => s.options.columns,
    getAllColumns: ue(() => [s._getColumnDefs()], (x) => {
      const R = function(j, N, V) {
        return V === void 0 && (V = 0), j.map((q) => {
          const K = U1(s, q, V, N), G = q;
          return K.columns = G.columns ? R(G.columns, K, V + 1) : [], K;
        });
      };
      return R(x);
    }, ie(l, "debugColumns")),
    getAllFlatColumns: ue(() => [s.getAllColumns()], (x) => x.flatMap((R) => R.getFlatColumns()), ie(l, "debugColumns")),
    _getAllFlatColumnsById: ue(() => [s.getAllFlatColumns()], (x) => x.reduce((R, j) => (R[j.id] = j, R), {}), ie(l, "debugColumns")),
    getAllLeafColumns: ue(() => [s.getAllColumns(), s._getOrderColumnsFn()], (x, R) => {
      let j = x.flatMap((N) => N.getLeafColumns());
      return R(j);
    }, ie(l, "debugColumns")),
    getColumn: (x) => s._getAllFlatColumnsById()[x]
  };
  Object.assign(s, v);
  for (let x = 0; x < s._features.length; x++) {
    const R = s._features[x];
    R == null || R.createTable == null || R.createTable(s);
  }
  return s;
}
function Rf() {
  return (l) => ue(() => [l.options.data], (i) => {
    const o = {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, c = function(s, d, m) {
      d === void 0 && (d = 0);
      const p = [];
      for (let b = 0; b < s.length; b++) {
        const E = V1(l, l._getRowId(s[b], b, m), s[b], b, d, void 0, m == null ? void 0 : m.id);
        if (o.flatRows.push(E), o.rowsById[E.id] = E, p.push(E), l.options.getSubRows) {
          var y;
          E.originalSubRows = l.options.getSubRows(s[b], b), (y = E.originalSubRows) != null && y.length && (E.subRows = c(E.originalSubRows, d + 1, E));
        }
      }
      return p;
    };
    return o.rows = c(i), o;
  }, ie(l.options, "debugTable", "getRowModel", () => l._autoResetPageIndex()));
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
function Br(l, i) {
  return l ? yb(l) ? /* @__PURE__ */ _.createElement(l, i) : l : null;
}
function yb(l) {
  return Sb(l) || typeof l == "function" || bb(l);
}
function Sb(l) {
  return typeof l == "function" && (() => {
    const i = Object.getPrototypeOf(l);
    return i.prototype && i.prototype.isReactComponent;
  })();
}
function bb(l) {
  return typeof l == "object" && typeof l.$$typeof == "symbol" && ["react.memo", "react.forward_ref"].includes(l.$$typeof.description);
}
function Df(l) {
  const i = {
    state: {},
    // Dummy state
    onStateChange: () => {
    },
    // noop
    renderFallbackValue: null,
    ...l
  }, [o] = _.useState(() => ({
    current: hb(i)
  })), [c, s] = _.useState(() => o.current.initialState);
  return o.current.setOptions((d) => ({
    ...d,
    ...l,
    state: {
      ...c,
      ...l.state
    },
    // Similarly, we'll maintain both our internal state and any user-provided
    // state.
    onStateChange: (m) => {
      s(m), l.onStateChange == null || l.onStateChange(m);
    }
  })), o.current;
}
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const xb = (l) => l.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), eh = (...l) => l.filter((i, o, c) => !!i && i.trim() !== "" && c.indexOf(i) === o).join(" ").trim();
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var _b = {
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
const Cb = _.forwardRef(
  ({
    color: l = "currentColor",
    size: i = 24,
    strokeWidth: o = 2,
    absoluteStrokeWidth: c,
    className: s = "",
    children: d,
    iconNode: m,
    ...p
  }, y) => _.createElement(
    "svg",
    {
      ref: y,
      ..._b,
      width: i,
      height: i,
      stroke: l,
      strokeWidth: c ? Number(o) * 24 / Number(i) : o,
      className: eh("lucide", s),
      ...p
    },
    [
      ...m.map(([b, E]) => _.createElement(b, E)),
      ...Array.isArray(d) ? d : [d]
    ]
  )
);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Xn = (l, i) => {
  const o = _.forwardRef(
    ({ className: c, ...s }, d) => _.createElement(Cb, {
      ref: d,
      iconNode: i,
      className: eh(`lucide-${xb(l)}`, c),
      ...s
    })
  );
  return o.displayName = `${l}`, o;
};
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const th = Xn("ChevronRight", [
  ["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Eb = Xn("Columns3", [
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
const Tb = Xn("Database", [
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
const Rb = Xn("Pencil", [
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
const Db = Xn("Plus", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const wb = Xn("RefreshCw", [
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
const Ob = Xn("ShieldCheck", [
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
const Ab = Xn("SlidersHorizontal", [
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
const nh = Xn("X", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]), af = "praxis-llm-usage", lh = {
  own: "usage.own.read",
  tenant: "usage.tenant.read"
}, uf = {
  policyManage: "usage.policy.manage",
  creditAdjust: "usage.credit.adjust"
};
function ah(l) {
  if (!l || typeof l.locale != "string" || typeof l.hasCapability != "function" || typeof l.request != "function")
    throw new TypeError("Praxis Usage host contract is invalid");
}
class _t extends Error {
  constructor(i, o) {
    super(o), this.status = i, this.code = o, this.name = "ApiFailure";
  }
}
const rf = "/api/usage-management/v1", Mb = /^[A-Za-z0-9][A-Za-z0-9_.:/-]{0,255}$/, Ir = /^[A-Za-z0-9_-]{1,2048}$/, uh = 200;
class zb {
  constructor(i, o) {
    this.host = i, this.scope = o;
  }
  async overview(i, o) {
    const c = await this.request("overview", i, void 0, o);
    return Hb(await Xa(c), this.scope, i);
  }
  async invocations(i, o, c) {
    const s = await this.request("invocations", i, o, c);
    return Vb(await Xa(s), this.scope);
  }
  async ledger(i, o, c) {
    const s = await this.request("ledger", i, o, c);
    return Lb(await Xa(s), this.scope);
  }
  request(i, o, c, s) {
    if (Yb(o), c !== void 0 && !Ir.test(c)) throw new _t(400, "invalid_query");
    const d = new URLSearchParams({ from_ms: String(o.fromMs), to_ms: String(o.toMs) });
    i !== "overview" && (d.set("limit", "50"), c && d.set("cursor", c));
    const m = this.scope === "own" ? "me" : "tenant";
    return this.host.request({
      audience: af,
      path: `${rf}/${m}/${i}?${d.toString()}`,
      init: { method: "GET", headers: { Accept: "application/json" }, signal: s }
    });
  }
}
class Nb {
  constructor(i) {
    this.host = i;
  }
  async policies(i, o) {
    if (i !== void 0 && !Ir.test(i)) throw new _t(400, "invalid_query");
    const c = new URLSearchParams({ limit: "100" });
    i && c.set("cursor", i);
    const s = await this.host.request({
      audience: af,
      path: `${rf}/tenant/policies?${c.toString()}`,
      init: { method: "GET", headers: { Accept: "application/json" }, signal: o }
    });
    return Ub(await Xa(s));
  }
  async create(i, o) {
    return this.write("/tenant/policies/create", i.policyId, {
      policy_id: i.policyId,
      scope_type: i.scopeType,
      subject_id: i.scopeType === "user" ? i.subjectId : "",
      period: i.period,
      base_credit_units: i.baseCreditUnits
    }, o);
  }
  async update(i, o) {
    return this.write("/tenant/policies/update", `${i.policyId}:revision:${i.expectedRevision}`, {
      policy_id: i.policyId,
      base_credit_units: i.baseCreditUnits,
      status: i.status
    }, o, i.expectedRevision);
  }
  async adjust(i, o) {
    const c = await this.rawWrite("/tenant/credit-adjustments", i.adjustmentId, {
      adjustment_id: i.adjustmentId,
      policy_id: i.policyId,
      credit_delta_units: i.creditDeltaUnits,
      reason: i.reason
    }, o);
    await Xa(c);
  }
  async write(i, o, c, s, d) {
    const m = await this.rawWrite(i, o, c, s, d), p = await Xa(m), y = jb(m), b = ih(p, !0);
    return b.revision !== y && Ut(), b;
  }
  rawWrite(i, o, c, s, d) {
    if (!Fa(o) || d !== void 0 && !sh(d)) throw new _t(400, "invalid_request");
    return this.host.request({
      audience: af,
      path: `${rf}${i}`,
      init: {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          "Idempotency-Key": o,
          ...d === void 0 ? {} : { "If-Match": `"${d}"` }
        },
        body: JSON.stringify(c),
        signal: s
      }
    });
  }
}
function jb(l) {
  const i = l.headers.get("ETag");
  (i === null || !/^"[1-9][0-9]*"$/.test(i)) && Ut();
  const o = i.slice(1, -1), c = Number(o);
  return (!sh(c) || String(c) !== o) && Ut(), c;
}
function Ub(l) {
  return (!bn(l) || !(Ft(l, ["items"]) || Ft(l, ["items", "next_cursor"])) || !Array.isArray(l.items) || l.items.length > uh || "next_cursor" in l && (typeof l.next_cursor != "string" || !Ir.test(l.next_cursor))) && Ut(), {
    items: l.items.map((i) => ih(i, !1)),
    ...typeof l.next_cursor == "string" ? { nextCursor: l.next_cursor } : {}
  };
}
function ih(l, i) {
  bn(l) || Ut();
  const o = ["policy_id", "scope_type", ...l.scope_type === "user" ? ["subject_id"] : [], "period", "base_credit_units", "status", "revision", ...i ? ["replayed"] : []];
  return (!Ft(l, o) || !Fa(l.policy_id) || l.scope_type !== "tenant" && l.scope_type !== "user" || l.scope_type === "user" && !Fa(l.subject_id) || l.period !== "daily" && l.period !== "monthly" || !Sn(l.base_credit_units) || l.base_credit_units < 1 || l.status !== "active" && l.status !== "disabled" || !Sn(l.revision) || l.revision < 1 || i && typeof l.replayed != "boolean") && Ut(), {
    policyId: l.policy_id,
    scopeType: l.scope_type,
    ...l.scope_type === "user" ? { subjectId: l.subject_id } : {},
    period: l.period,
    baseCreditUnits: l.base_credit_units,
    status: l.status,
    revision: l.revision
  };
}
function Hb(l, i, o) {
  (!bn(l) || !Ft(l, ["scope", "from_ms", "to_ms", "balance", "usage"]) || l.scope !== i || l.from_ms !== o.fromMs || l.to_ms !== o.toMs || !bn(l.balance) || !bn(l.usage) || !Ft(l.balance, ["account_count", "base_credit_units", "adjusted_credit_units", "available_credit_units", "consumed_credit_units", "remaining_credit_units"])) && Ut();
  const c = i === "tenant" ? ["invocation_count", "input_tokens", "output_tokens", "cache_read_tokens", "cache_write_tokens", "charged_credit_units", "provider_cost_micros"] : ["invocation_count", "input_tokens", "output_tokens", "cache_read_tokens", "cache_write_tokens", "charged_credit_units"];
  Ft(l.usage, c) || Ut();
  const s = [
    l.balance.account_count,
    l.balance.base_credit_units,
    l.balance.adjusted_credit_units,
    l.balance.available_credit_units,
    l.balance.consumed_credit_units,
    l.balance.remaining_credit_units
  ], d = [
    l.usage.invocation_count,
    l.usage.input_tokens,
    l.usage.output_tokens,
    l.usage.cache_read_tokens,
    l.usage.cache_write_tokens,
    l.usage.charged_credit_units
  ];
  return (!s.every(Sn) || !d.every(Sn) || !Number.isSafeInteger(d.map(Number).reduce((m, p) => m + p, 0)) || i === "tenant" && !Sn(l.usage.provider_cost_micros)) && Ut(), {
    scope: i,
    range: o,
    balance: {
      accountCount: l.balance.account_count,
      baseCreditUnits: l.balance.base_credit_units,
      adjustedCreditUnits: l.balance.adjusted_credit_units,
      availableCreditUnits: l.balance.available_credit_units,
      consumedCreditUnits: l.balance.consumed_credit_units,
      remainingCreditUnits: l.balance.remaining_credit_units
    },
    usage: {
      invocationCount: l.usage.invocation_count,
      inputTokens: l.usage.input_tokens,
      outputTokens: l.usage.output_tokens,
      cacheReadTokens: l.usage.cache_read_tokens,
      cacheWriteTokens: l.usage.cache_write_tokens,
      chargedCreditUnits: l.usage.charged_credit_units,
      ...i === "tenant" ? { providerCostMicros: l.usage.provider_cost_micros } : {}
    }
  };
}
function Vb(l, i) {
  const o = rh(l, i);
  return { items: o.items.map((c) => Bb(c, i)), ...o.nextCursor ? { nextCursor: o.nextCursor } : {} };
}
function Lb(l, i) {
  const o = rh(l, i);
  return { items: o.items.map(qb), ...o.nextCursor ? { nextCursor: o.nextCursor } : {} };
}
function Bb(l, i) {
  bn(l) || Ut();
  const o = [
    "invocation_id",
    "request_id",
    ...i === "tenant" ? ["user_id"] : [],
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
    ...i === "tenant" ? ["provider_cost_micros"] : [],
    "occurred_at_ms",
    "recorded_at_ms"
  ];
  return (!Ft(l, o) || !bn(l.tokens) || !Ft(l.tokens, ["input", "output", "cache_read", "cache_write"]) || ![l.invocation_id, l.request_id, l.route_key, l.protocol, l.provider, l.provider_model, l.outcome, l.usage_source].every(Fa) || i === "tenant" && !Fa(l.user_id) || typeof l.reached_provider != "boolean" || typeof l.usage_trusted != "boolean" || ![l.tokens.input, l.tokens.output, l.tokens.cache_read, l.tokens.cache_write, l.charged_credit_units].every(Sn) || !Number.isSafeInteger([l.tokens.input, l.tokens.output, l.tokens.cache_read, l.tokens.cache_write].map(Number).reduce((c, s) => c + s, 0)) || i === "tenant" && !Sn(l.provider_cost_micros) || !Ju(l.occurred_at_ms) || !Ju(l.recorded_at_ms)) && Ut(), {
    invocationId: l.invocation_id,
    requestId: l.request_id,
    ...i === "tenant" ? { userId: l.user_id } : {},
    routeKey: l.route_key,
    protocol: l.protocol,
    provider: l.provider,
    providerModel: l.provider_model,
    outcome: l.outcome,
    reachedProvider: l.reached_provider,
    usageSource: l.usage_source,
    usageTrusted: l.usage_trusted,
    tokens: {
      input: l.tokens.input,
      output: l.tokens.output,
      cacheRead: l.tokens.cache_read,
      cacheWrite: l.tokens.cache_write
    },
    chargedCreditUnits: l.charged_credit_units,
    ...i === "tenant" ? { providerCostMicros: l.provider_cost_micros } : {},
    occurredAtMs: l.occurred_at_ms,
    recordedAtMs: l.recorded_at_ms
  };
}
function qb(l) {
  return (!bn(l) || !Ft(l, [
    "entry_id",
    "account_id",
    "reference_id",
    "entry_type",
    "credit_delta_units",
    "consumed_after_units",
    "remaining_after_units",
    "created_at_ms"
  ]) || ![l.entry_id, l.account_id, l.reference_id, l.entry_type].every(Fa) || !of(l.credit_delta_units) || !Sn(l.consumed_after_units) || !of(l.remaining_after_units) || !Ju(l.created_at_ms)) && Ut(), {
    entryId: l.entry_id,
    accountId: l.account_id,
    referenceId: l.reference_id,
    entryType: l.entry_type,
    creditDeltaUnits: l.credit_delta_units,
    consumedAfterUnits: l.consumed_after_units,
    remainingAfterUnits: l.remaining_after_units,
    createdAtMs: l.created_at_ms
  };
}
function rh(l, i) {
  return (!bn(l) || !(Ft(l, ["scope", "items"]) || Ft(l, ["scope", "items", "next_cursor"])) || l.scope !== i || !Array.isArray(l.items) || l.items.length > uh || "next_cursor" in l && (typeof l.next_cursor != "string" || !Ir.test(l.next_cursor))) && Ut(), { items: l.items, ...typeof l.next_cursor == "string" ? { nextCursor: l.next_cursor } : {} };
}
async function Xa(l) {
  if (!l.ok) throw await Gb(l);
  if (ch(l) !== "application/json") throw new _t(502, "invalid_response");
  const i = await oh(l, 256 * 1024);
  try {
    return JSON.parse(i);
  } catch {
    throw new _t(502, "invalid_response");
  }
}
async function Gb(l) {
  let i = "request_failed";
  try {
    if (ch(l) === "application/json") {
      const o = JSON.parse(await oh(l, 8192));
      bn(o) && Ft(o, ["code"]) && Xb(o.code) && (i = o.code);
    }
  } catch {
  }
  return new _t(l.status, i);
}
async function oh(l, i) {
  const o = Number(l.headers.get("Content-Length"));
  if (Number.isFinite(o) && o > i) throw new _t(502, "response_too_large");
  if (!l.body) return "";
  const c = l.body.getReader(), s = new TextDecoder();
  let d = 0, m = "";
  for (; ; ) {
    const { done: p, value: y } = await c.read();
    if (p) break;
    if (d += y.byteLength, d > i)
      throw await c.cancel(), new _t(502, "response_too_large");
    m += s.decode(y, { stream: !0 });
  }
  return m + s.decode();
}
function ch(l) {
  var i, o;
  return ((o = (i = l.headers.get("Content-Type")) == null ? void 0 : i.split(";", 1)[0]) == null ? void 0 : o.trim().toLowerCase()) ?? "";
}
function Yb(l) {
  if (!Ju(l.fromMs) || !Ju(l.toMs) || l.toMs <= l.fromMs || l.toMs - l.fromMs > 316224e5)
    throw new _t(400, "invalid_query");
}
function Ft(l, i) {
  return Object.keys(l).length === i.length && i.every((c) => Object.prototype.hasOwnProperty.call(l, c));
}
function Fa(l) {
  return typeof l == "string" && Mb.test(l);
}
function Xb(l) {
  return typeof l == "string" && /^[a-z][a-z0-9_.:-]{0,127}$/.test(l);
}
function of(l) {
  return typeof l == "number" && Number.isSafeInteger(l);
}
function Sn(l) {
  return of(l) && l >= 0;
}
function sh(l) {
  return Sn(l) && l > 0;
}
function Ju(l) {
  return Sn(l) && l > 0;
}
function bn(l) {
  return typeof l == "object" && l !== null && !Array.isArray(l);
}
function Ut() {
  throw new _t(502, "invalid_response");
}
var fh = !!(typeof window < "u" && window.document && window.document.createElement), Qb = Object.defineProperty, $a = (l, i) => Qb(l, "name", { value: i, configurable: !0 });
function xl(l, i, { checkForDefaultPrevented: o = !0 } = {}) {
  return /* @__PURE__ */ $a(function(s) {
    if (l == null || l(s), o === !1 || !s || !s.defaultPrevented)
      return i == null ? void 0 : i(s);
  }, "handleEvent");
}
$a(xl, "composeEventHandlers");
function Zb(l) {
  var i;
  if (!fh)
    throw new Error("Cannot access window outside of the DOM");
  return ((i = l == null ? void 0 : l.ownerDocument) == null ? void 0 : i.defaultView) ?? window;
}
$a(Zb, "getOwnerWindow");
function cf(l) {
  if (!fh)
    throw new Error("Cannot access document outside of the DOM");
  return (l == null ? void 0 : l.ownerDocument) ?? document;
}
$a(cf, "getOwnerDocument");
function dh(l, i = !1) {
  const { activeElement: o } = cf(l);
  if (!(o != null && o.nodeName))
    return null;
  if (gh(o) && o.contentDocument)
    return dh(o.contentDocument.body, i);
  if (i) {
    const c = o.getAttribute("aria-activedescendant");
    if (c) {
      const s = cf(o).getElementById(c);
      if (s)
        return s;
    }
  }
  return o;
}
$a(dh, "getActiveElement");
function gh(l) {
  return l.tagName === "IFRAME";
}
$a(gh, "isFrame");
var Ib = Object.defineProperty, wf = (l, i) => Ib(l, "name", { value: i, configurable: !0 });
function sf(l, i) {
  if (typeof l == "function")
    return l(i);
  l != null && (l.current = i);
}
wf(sf, "setRef");
function mh(...l) {
  return (i) => {
    let o = !1;
    const c = l.map((s) => {
      const d = sf(s, i);
      return !o && typeof d == "function" && (o = !0), d;
    });
    if (o)
      return () => {
        for (let s = 0; s < c.length; s++) {
          const d = c[s];
          typeof d == "function" ? d() : sf(l[s], null);
        }
      };
  };
}
wf(mh, "composeRefs");
function Ja(...l) {
  return _.useCallback(mh(...l), l);
}
wf(Ja, "useComposedRefs");
var Fb = Object.defineProperty, It = (l, i) => Fb(l, "name", { value: i, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function Kb(l, i) {
  const o = _.createContext(i);
  o.displayName = l + "Context";
  const c = /* @__PURE__ */ It((d) => {
    const { children: m, ...p } = d, y = _.useMemo(() => p, Object.values(p));
    return /* @__PURE__ */ h.jsx(o.Provider, { value: y, children: m });
  }, "Provider");
  c.displayName = l + "Provider";
  function s(d, m = {}) {
    const { optional: p = !1 } = m, y = _.useContext(o);
    if (y) return y;
    if (i !== void 0) return i;
    if (!p)
      throw new Error(`\`${d}\` must be used within \`${l}\``);
  }
  return It(s, "useContext"), [c, s];
}
It(Kb, "createContext");
// @__NO_SIDE_EFFECTS__
function ph(l, i = []) {
  let o = [];
  function c(d, m) {
    const p = _.createContext(m);
    p.displayName = d + "Context";
    const y = o.length;
    o = [...o, m];
    const b = /* @__PURE__ */ It((v) => {
      var q;
      const { scope: x, children: R, ...j } = v, N = ((q = x == null ? void 0 : x[l]) == null ? void 0 : q[y]) || p, V = _.useMemo(() => j, Object.values(j));
      return /* @__PURE__ */ h.jsx(N.Provider, { value: V, children: R });
    }, "Provider");
    b.displayName = d + "Provider";
    function E(v, x, R = {}) {
      var q;
      const { optional: j = !1 } = R, N = ((q = x == null ? void 0 : x[l]) == null ? void 0 : q[y]) || p, V = _.useContext(N);
      if (V) return V;
      if (m !== void 0) return m;
      if (!j)
        throw new Error(`\`${v}\` must be used within \`${d}\``);
    }
    return It(E, "useContext"), [b, E];
  }
  It(c, "createContext");
  const s = /* @__PURE__ */ It(() => {
    const d = o.map((m) => _.createContext(m));
    return /* @__PURE__ */ It(function(p) {
      const y = (p == null ? void 0 : p[l]) || d;
      return _.useMemo(
        () => ({ [`__scope${l}`]: { ...p, [l]: y } }),
        [p, y]
      );
    }, "useScope");
  }, "createScope");
  return s.scopeName = l, [c, vh(s, ...i)];
}
It(ph, "createContextScope");
function vh(...l) {
  const i = l[0];
  if (l.length === 1) return i;
  const o = /* @__PURE__ */ It(() => {
    const c = l.map((s) => ({
      useScope: s(),
      scopeName: s.scopeName
    }));
    return /* @__PURE__ */ It(function(d) {
      const m = c.reduce((p, { useScope: y, scopeName: b }) => {
        const v = y(d)[`__scope${b}`];
        return { ...p, ...v };
      }, {});
      return _.useMemo(() => ({ [`__scope${i.scopeName}`]: m }), [m]);
    }, "useComposedScopes");
  }, "createScope");
  return o.scopeName = i.scopeName, o;
}
It(vh, "composeContextScopes");
var nn = globalThis != null && globalThis.document ? _.useLayoutEffect : () => {
}, $b = Object.defineProperty, Jb = (l, i) => $b(l, "name", { value: i, configurable: !0 }), kb = Fl[" useId ".trim().toString()] || (() => {
}), Pb = 0;
function qr(l) {
  const [i, o] = _.useState(kb());
  return nn(() => {
    l || o((c) => c ?? String(Pb++));
  }, [l]), l || (i ? `radix-${i}` : "");
}
Jb(qr, "useId");
var Wb = Object.defineProperty, ex = (l, i) => Wb(l, "name", { value: i, configurable: !0 }), Ev = Fl[" useEffectEvent ".trim().toString()], Tv = Fl[" useInsertionEffect ".trim().toString()];
function hh(l) {
  if (typeof Ev == "function")
    return Ev(l);
  const i = _.useRef(() => {
    throw new Error("Cannot call an event handler while rendering.");
  });
  return typeof Tv == "function" ? Tv(() => {
    i.current = l;
  }) : nn(() => {
    i.current = l;
  }), _.useMemo(() => ((...o) => {
    var c;
    return (c = i.current) == null ? void 0 : c.call(i, ...o);
  }), []);
}
ex(hh, "useEffectEvent");
var tx = Object.defineProperty, Pu = (l, i) => tx(l, "name", { value: i, configurable: !0 }), nx = Fl[" useInsertionEffect ".trim().toString()] || nn;
function yh({
  prop: l,
  defaultProp: i,
  onChange: o = /* @__PURE__ */ Pu(() => {
  }, "onChange"),
  caller: c
}) {
  const [s, d, m] = Sh({
    defaultProp: i,
    onChange: o
  }), p = l !== void 0, y = p ? l : s, b = _.useCallback(
    (E) => {
      var v;
      if (p) {
        const x = bh(E) ? E(l) : E;
        x !== l && ((v = m.current) == null || v.call(m, x));
      } else
        d(E);
    },
    [p, l, d, m]
  );
  return [y, b];
}
Pu(yh, "useControllableState");
function Sh({
  defaultProp: l,
  onChange: i
}) {
  const [o, c] = _.useState(l), s = _.useRef(o), d = _.useRef(i);
  return nx(() => {
    d.current = i;
  }, [i]), _.useEffect(() => {
    var m;
    s.current !== o && ((m = d.current) == null || m.call(d, o), s.current = o);
  }, [o, s]), [o, c, d];
}
Pu(Sh, "useUncontrolledState");
function bh(l) {
  return typeof l == "function";
}
Pu(bh, "isFunction");
var Rv = Symbol("RADIX:SYNC_STATE");
function lx(l, i, o, c) {
  const { prop: s, defaultProp: d, onChange: m, caller: p } = i, y = s !== void 0, b = hh(m), E = [{ ...o, state: d }];
  c && E.push(c);
  const [v, x] = _.useReducer(
    (V, q) => {
      if (q.type === Rv)
        return { ...V, state: q.state };
      const K = l(V, q);
      return y && !Object.is(K.state, V.state) && b(K.state), K;
    },
    ...E
  ), R = v.state, j = _.useRef(R);
  _.useEffect(() => {
    j.current !== R && (j.current = R, y || b(R));
  }, [R, j, y]);
  const N = _.useMemo(() => s !== void 0 ? { ...v, state: s } : v, [v, s]);
  return _.useEffect(() => {
    y && !Object.is(s, v.state) && x({ type: Rv, state: s });
  }, [s, v.state, y]), [N, x];
}
Pu(lx, "useControllableStateReducer");
var xh = Xv(), ax = Object.defineProperty, _h = (l, i) => ax(l, "name", { value: i, configurable: !0 });
function ux(l) {
  return !(!l || {}.toString.call(l) !== "[object Function]");
}
_h(ux, "isFunction");
function Ch(l) {
  return typeof l == "object" && l !== null && "then" in l;
}
_h(Ch, "isPromiseLike");
var ix = Object.defineProperty, Eh = (l, i) => ix(l, "name", { value: i, configurable: !0 }), Dv = Fl[" use ".trim().toString()], rx = Symbol.for("react.lazy");
function Of(l) {
  return l != null && typeof l == "object" && "$$typeof" in l && l.$$typeof === rx && "_payload" in l && Ch(l._payload);
}
Eh(Of, "isLazyComponent");
function Th(l) {
  let i = l;
  for (; Of(i) && typeof Dv == "function"; )
    i = Dv(i._payload);
  return i;
}
Eh(Th, "useUnwrappedLazy");
var ox = Object.defineProperty, xn = (l, i) => ox(l, "name", { value: i, configurable: !0 }), wv = Fl[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function Af(l) {
  const i = _.forwardRef((o, c) => {
    let { children: s, ...d } = o, m = null, p = !1;
    const y = [];
    s = Th(s), _.Children.forEach(s, (x) => {
      var R;
      if (Oh(x)) {
        p = !0;
        const j = x;
        let N = "child" in j.props ? j.props.child : j.props.children;
        for (; Of(N) && typeof wv == "function"; )
          N = wv(N._payload);
        m = sx(j, N), y.push((R = m == null ? void 0 : m.props) == null ? void 0 : R.children);
      } else
        y.push(x);
    }), m ? m = _.cloneElement(m, void 0, y) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && _.Children.count(s) === 1 && _.isValidElement(s) && (m = s)
    );
    const b = m ? wh(m) : void 0, E = Ja(c, b);
    if (!m) {
      if (s || s === 0)
        throw new Error(
          p ? dx(l) : fx(l)
        );
      return s;
    }
    const v = Dh(d, m.props ?? {});
    return m.type !== _.Fragment && (v.ref = c ? E : b), _.cloneElement(m, v);
  });
  return i.displayName = `${l}.Slot`, i;
}
xn(Af, "createSlot");
var Rh = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function cx(l) {
  const i = /* @__PURE__ */ xn((o) => "child" in o ? o.children(o.child) : o.children, "Slottable");
  return i.displayName = `${l}.Slottable`, i.__radixId = Rh, i;
}
xn(cx, "createSlottable");
var sx = /* @__PURE__ */ xn((l, i) => "child" in l.props ? _.isValidElement(i) ? _.cloneElement(i, void 0, l.props.children(i.props.children)) : null : _.isValidElement(i) ? i : null, "getSlottableElementFromSlottable");
function Dh(l, i) {
  const o = { ...i };
  for (const c in i) {
    const s = l[c], d = i[c];
    /^on[A-Z]/.test(c) ? s && d ? o[c] = (...p) => {
      const y = d(...p);
      return s(...p), y;
    } : s && (o[c] = s) : c === "style" ? o[c] = { ...s, ...d } : c === "className" ? o[c] = [s, d].filter(Boolean).join(" ") : c === "aria-describedby" && (o[c] = Ah(d, s));
  }
  return { ...l, ...o };
}
xn(Dh, "mergeProps");
function wh(l) {
  var c, s;
  let i = (c = Object.getOwnPropertyDescriptor(l.props, "ref")) == null ? void 0 : c.get, o = i && "isReactWarning" in i && i.isReactWarning;
  return o ? l.ref : (i = (s = Object.getOwnPropertyDescriptor(l, "ref")) == null ? void 0 : s.get, o = i && "isReactWarning" in i && i.isReactWarning, o ? l.props.ref : l.props.ref || l.ref);
}
xn(wh, "getElementRef");
function Oh(l) {
  return _.isValidElement(l) && typeof l.type == "function" && "__radixId" in l.type && l.type.__radixId === Rh;
}
xn(Oh, "isSlottable");
function Ah(...l) {
  const i = /* @__PURE__ */ new Set();
  for (const o of l)
    if (typeof o == "string")
      for (const c of String(o).trim().split(/\s+/))
        c && i.add(c);
  return i.size > 0 ? Array.from(i).join(" ") : void 0;
}
xn(Ah, "concatAriaDescribedby");
var fx = /* @__PURE__ */ xn((l) => `${l} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), dx = /* @__PURE__ */ xn((l) => `${l} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), gx = Object.defineProperty, mx = (l, i) => gx(l, "name", { value: i, configurable: !0 }), px = [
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
], Kl = px.reduce((l, i) => {
  const o = /* @__PURE__ */ Af(`Primitive.${i}`), c = _.forwardRef((s, d) => {
    const { asChild: m, ...p } = s, y = m ? o : i;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ h.jsx(y, { ...p, ref: d });
  });
  return c.displayName = `Primitive.${i}`, { ...l, [i]: c };
}, {});
function Mh(l, i) {
  l && xh.flushSync(() => l.dispatchEvent(i));
}
mx(Mh, "dispatchDiscreteCustomEvent");
var vx = Object.defineProperty, hx = (l, i) => vx(l, "name", { value: i, configurable: !0 }), Ov = Fl[" useInsertionEffect ".trim().toString()];
function Ka(l) {
  const i = _.useRef(l);
  return typeof Ov == "function" ? Ov(() => {
    i.current = l;
  }) : nn(() => {
    i.current = l;
  }), _.useMemo(() => ((...o) => {
    var c;
    return (c = i.current) == null ? void 0 : c.call(i, ...o);
  }), []);
}
hx(Ka, "useCallbackRef");
var yx = Object.defineProperty, Je = (l, i) => yx(l, "name", { value: i, configurable: !0 }), ff = "dismissableLayer.update", Sx = "dismissableLayer.pointerDownOutside", bx = "dismissableLayer.focusOutside", Av, zh = _.createContext({
  layers: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set(),
  // Outside elements that belong to a layer's own dismiss affordance (eg, a
  // dialog overlay). Pressing them should dismiss the layer regardless of
  // whether or not they stop propagation.
  //
  // See https://github.com/radix-ui/primitives/issues/3346
  dismissableSurfaces: /* @__PURE__ */ new Set()
}), xx = /* @__PURE__ */ _.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Je(function(i, o) {
    const {
      disableOutsidePointerEvents: c = !1,
      deferPointerDownOutside: s = !1,
      onEscapeKeyDown: d,
      onPointerDownOutside: m,
      onFocusOutside: p,
      onInteractOutside: y,
      onDismiss: b,
      ...E
    } = i, v = _.useContext(zh), [x, R] = _.useState(null), j = (x == null ? void 0 : x.ownerDocument) ?? (globalThis == null ? void 0 : globalThis.document), [, N] = _.useState({}), V = Ja(o, R), q = Array.from(v.layers), [K] = [
      ...v.layersWithOutsidePointerEventsDisabled
    ].slice(-1), G = K ? q.indexOf(K) : -1, W = x ? q.indexOf(x) : -1, U = v.layersWithOutsidePointerEventsDisabled.size > 0 || c, Q = W >= G, Y = _.useRef(!1), $ = jh(
      (ce) => {
        m == null || m(ce), y == null || y(ce), ce.defaultPrevented || b == null || b();
      },
      {
        ownerDocument: j,
        deferPointerDownOutside: s,
        isDeferredPointerDownOutsideRef: Y,
        dismissableSurfaces: v.dismissableSurfaces,
        shouldHandlePointerDownOutside: _.useCallback(
          (ce) => {
            if (!(ce instanceof Node))
              return !1;
            const Ke = [...v.branches].some(
              (Ge) => Ge.contains(ce)
            );
            return Q && !Ke;
          },
          [v.branches, Q]
        )
      }
    ), se = Uh((ce) => {
      if (s && Y.current)
        return;
      const Ke = ce.target;
      [...v.branches].some((Ne) => Ne.contains(Ke)) || (p == null || p(ce), y == null || y(ce), ce.defaultPrevented || b == null || b());
    }, j), be = x ? W === q.length - 1 : !1, Ee = Ka((ce) => {
      ce.key === "Escape" && (ce.isComposing || ce.keyCode === 229 || (d == null || d(ce), !ce.defaultPrevented && b && (ce.preventDefault(), b())));
    });
    return _.useEffect(() => {
      if (be)
        return j.addEventListener("keydown", Ee, { capture: !0 }), () => j.removeEventListener("keydown", Ee, { capture: !0 });
    }, [j, be, Ee]), _.useEffect(() => {
      if (x)
        return c && (v.layersWithOutsidePointerEventsDisabled.size === 0 && (Av = j.body.style.pointerEvents, j.body.style.pointerEvents = "none"), v.layersWithOutsidePointerEventsDisabled.add(x)), v.layers.add(x), df(), () => {
          c && (v.layersWithOutsidePointerEventsDisabled.delete(x), v.layersWithOutsidePointerEventsDisabled.size === 0 && (j.body.style.pointerEvents = Av));
        };
    }, [x, j, c, v]), _.useEffect(() => () => {
      x && (v.layers.delete(x), v.layersWithOutsidePointerEventsDisabled.delete(x), df());
    }, [x, v]), _.useEffect(() => {
      const ce = /* @__PURE__ */ Je(() => N({}), "handleUpdate");
      return document.addEventListener(ff, ce), () => document.removeEventListener(ff, ce);
    }, []), /* @__PURE__ */ h.jsx(
      Kl.div,
      {
        ...E,
        ref: V,
        style: {
          pointerEvents: U ? Q ? "auto" : "none" : void 0,
          ...i.style
        },
        onFocusCapture: xl(i.onFocusCapture, se.onFocusCapture),
        onBlurCapture: xl(i.onBlurCapture, se.onBlurCapture),
        onPointerDownCapture: xl(
          i.onPointerDownCapture,
          $.onPointerDownCapture
        )
      }
    );
  }, "DismissableLayer")
), Mv = /* @__PURE__ */ Je(() => {
}, "NOOP_CLICK_LISTENER_FOR_IOS_SAFARI_TAPS");
function Nh() {
  const l = _.useContext(zh), [i, o] = _.useState(null);
  return _.useEffect(() => {
    if (i)
      return l.dismissableSurfaces.add(i), i.addEventListener("click", Mv), () => {
        l.dismissableSurfaces.delete(i), i.removeEventListener("click", Mv);
      };
  }, [i, l.dismissableSurfaces]), o;
}
Je(Nh, "useDismissableLayerSurface");
var _x = /* @__PURE__ */ Je(() => !0, "IS_TRUE");
function jh(l, i) {
  const {
    ownerDocument: o = globalThis == null ? void 0 : globalThis.document,
    deferPointerDownOutside: c = !1,
    isDeferredPointerDownOutsideRef: s,
    dismissableSurfaces: d,
    shouldHandlePointerDownOutside: m = _x
  } = i, p = Ka(l), y = _.useRef(!1), b = _.useRef(!1), E = _.useRef(/* @__PURE__ */ new Map()), v = _.useRef((x) => {
  });
  return _.useEffect(() => {
    let x = !0;
    const R = /* @__PURE__ */ new Set();
    function j() {
      b.current = !1, s.current = !1, E.current.clear();
    }
    Je(j, "resetOutsideInteraction");
    function N() {
      return Array.from(E.current.values()).some(Boolean);
    }
    Je(N, "isOutsideInteractionIntercepted");
    function V(U) {
      if (!b.current)
        return;
      const Q = U.target;
      if (Q instanceof Node && [...d].some(($) => $.contains(Q)) || E.current.set(U.type, !0), U.type === "click") {
        const $ = window.setTimeout(() => {
          R.delete($), b.current && v.current(U);
        }, 0);
        R.add($);
      }
    }
    Je(V, "handleInteractionCapture");
    function q(U) {
      b.current && E.current.set(U.type, !1);
    }
    Je(q, "handleInteractionBubble");
    const K = /* @__PURE__ */ Je((U) => {
      if (U.target && !y.current) {
        let Q = function() {
          o.removeEventListener("click", v.current);
          const $ = N();
          j(), $ || Mf(
            Sx,
            p,
            Y,
            { discrete: !0 }
          );
        };
        if (Je(Q, "handleAndDispatchPointerDownOutsideEvent"), !m(U.target)) {
          o.removeEventListener("click", v.current), j(), y.current = !1;
          return;
        }
        const Y = { originalEvent: U };
        b.current = !0, s.current = c && U.button === 0, E.current.clear(), !c || U.button !== 0 ? Q() : (o.removeEventListener("click", v.current), v.current = ($) => {
          if ($.isTrusted) {
            Q();
            return;
          }
          queueMicrotask(() => {
            x && b.current && Q();
          });
        }, o.addEventListener("click", v.current, { once: !0 }));
      } else
        o.removeEventListener("click", v.current), j();
      y.current = !1;
    }, "handlePointerDown"), G = [
      "pointerup",
      "mousedown",
      "mouseup",
      "touchstart",
      "touchend",
      "click"
    ];
    for (const U of G)
      o.addEventListener(U, V, !0), o.addEventListener(U, q);
    const W = window.setTimeout(() => {
      R.delete(W), o.addEventListener("pointerdown", K);
    }, 0);
    return R.add(W), () => {
      x = !1, j();
      for (const U of R)
        window.clearTimeout(U);
      o.removeEventListener("pointerdown", K), o.removeEventListener("click", v.current);
      for (const U of G)
        o.removeEventListener(U, V, !0), o.removeEventListener(U, q);
    };
  }, [
    o,
    p,
    c,
    s,
    d,
    m
  ]), {
    // ensures we check React component tree (not just DOM tree)
    onPointerDownCapture: /* @__PURE__ */ Je(() => y.current = !0, "onPointerDownCapture")
  };
}
Je(jh, "usePointerDownOutside");
function Uh(l, i = globalThis == null ? void 0 : globalThis.document) {
  const o = Ka(l), c = _.useRef(!1);
  return _.useEffect(() => {
    const s = /* @__PURE__ */ Je((d) => {
      d.target && !c.current && Mf(bx, o, { originalEvent: d }, {
        discrete: !1
      });
    }, "handleFocus");
    return i.addEventListener("focusin", s), () => i.removeEventListener("focusin", s);
  }, [i, o]), {
    onFocusCapture: /* @__PURE__ */ Je(() => c.current = !0, "onFocusCapture"),
    onBlurCapture: /* @__PURE__ */ Je(() => c.current = !1, "onBlurCapture")
  };
}
Je(Uh, "useFocusOutside");
function df() {
  const l = new CustomEvent(ff);
  document.dispatchEvent(l);
}
Je(df, "dispatchUpdate");
function Mf(l, i, o, { discrete: c }) {
  const s = o.originalEvent.target, d = new CustomEvent(l, { bubbles: !1, cancelable: !0, detail: o });
  i && s.addEventListener(l, i, { once: !0 }), c ? Mh(s, d) : s.dispatchEvent(d);
}
Je(Mf, "handleAndDispatchCustomEvent");
var Cx = Object.defineProperty, Fe = (l, i) => Cx(l, "name", { value: i, configurable: !0 }), Zs = "focusScope.autoFocusOnMount", Is = "focusScope.autoFocusOnUnmount", zv = { bubbles: !1, cancelable: !0 }, Ex = /* @__PURE__ */ _.forwardRef(
  /* @__PURE__ */ Fe(function(i, o) {
    const {
      loop: c = !1,
      trapped: s = !1,
      branches: d,
      onMountAutoFocus: m,
      onUnmountAutoFocus: p,
      ...y
    } = i, [b, E] = _.useState(null), v = Ka(m), x = Ka(p), R = _.useRef(null), j = Ja(o, E), N = _.useRef(d);
    _.useEffect(() => {
      N.current = d;
    });
    const V = _.useCallback(
      (G) => {
        if (!G)
          return !1;
        if (b != null && b.contains(G))
          return !0;
        const W = N.current;
        return W ? W.some((U) => U.contains(G)) : !1;
      },
      [b]
    ), q = _.useRef({
      paused: !1,
      pause() {
        this.paused = !0;
      },
      resume() {
        this.paused = !1;
      }
    }).current;
    _.useEffect(() => {
      if (!s)
        return;
      function G(Y) {
        if (q.paused || !b)
          return;
        const $ = Y.target;
        V($) ? R.current = $ : Gn(R.current, { select: !0 });
      }
      Fe(G, "handleFocusIn");
      function W(Y) {
        if (q.paused || !b)
          return;
        const $ = Y.relatedTarget;
        $ !== null && (V($) || Gn(R.current, { select: !0 }));
      }
      Fe(W, "handleFocusOut");
      function U(Y) {
        if (document.activeElement === document.body && !V(R.current)) {
          for (const se of Y)
            if (se.removedNodes.length > 0) {
              Gn(b);
              return;
            }
        }
      }
      Fe(U, "handleMutations"), document.addEventListener("focusin", G), document.addEventListener("focusout", W);
      const Q = new MutationObserver(U);
      return b && Q.observe(b, { childList: !0, subtree: !0 }), () => {
        document.removeEventListener("focusin", G), document.removeEventListener("focusout", W), Q.disconnect();
      };
    }, [s, b, q.paused, V]), _.useEffect(() => {
      if (b) {
        Nv.add(q);
        const G = document.activeElement;
        if (!b.contains(G)) {
          const U = new CustomEvent(Zs, zv);
          b.addEventListener(Zs, v), b.dispatchEvent(U), U.defaultPrevented || (Bh(Qh(zf(b)), { select: !0 }), document.activeElement === G && Gn(b));
        }
        return () => {
          b.removeEventListener(Zs, v);
          const U = b.ownerDocument, Q = CustomEvent;
          setTimeout(() => {
            const Y = new Q(Is, zv);
            b.addEventListener(Is, x), b.dispatchEvent(Y), Y.defaultPrevented || Gn(G ?? U.body, { select: !0 }), b.removeEventListener(Is, x), Nv.remove(q);
          }, 0);
        };
      }
    }, [b, v, x, q]);
    const K = _.useCallback(
      (G) => {
        if (!c && !s || q.paused || G.nativeEvent.isComposing || G.keyCode === 229)
          return;
        const W = G.key === "Tab" && !G.altKey && !G.ctrlKey && !G.metaKey, U = document.activeElement;
        if (W && U) {
          const Q = G.currentTarget, [Y, $] = qh(Q);
          Y && $ ? !G.shiftKey && U === $ ? (G.preventDefault(), c && Gn(Y, { select: !0 })) : G.shiftKey && U === Y && (G.preventDefault(), c && Gn($, { select: !0 })) : U === Q && G.preventDefault();
        }
      },
      [c, s, q.paused]
    );
    return /* @__PURE__ */ h.jsx(Kl.div, { tabIndex: -1, ...y, ref: j, onKeyDown: K });
  }, "FocusScope")
), Hh = _.createContext(null);
function Vh({ registry: l, children: i }) {
  return l ? /* @__PURE__ */ h.jsx(Hh.Provider, { value: l, children: i }) : i;
}
Fe(Vh, "FocusScopeBranchProvider");
function Lh() {
  const [l, i] = _.useState([]), o = _.useMemo(
    () => ({
      add: /* @__PURE__ */ Fe((c) => i((s) => s.includes(c) ? s : [...s, c]), "add"),
      remove: /* @__PURE__ */ Fe((c) => i((s) => s.filter((d) => d !== c)), "remove")
    }),
    []
  );
  return { nodes: l, registry: o };
}
Fe(Lh, "useFocusScopeBranchRegistry");
function Tx(l) {
  const i = _.useContext(Hh);
  _.useEffect(() => {
    if (!(!l || !i))
      return i.add(l), () => i.remove(l);
  }, [l, i]);
}
Fe(Tx, "useFocusScopeBranch");
function Bh(l, { select: i = !1 } = {}) {
  const o = document.activeElement;
  for (const c of l)
    if (Gn(c, { select: i }), document.activeElement !== o) return;
}
Fe(Bh, "focusFirst");
function qh(l) {
  const i = zf(l), o = gf(i, l), c = gf(i.reverse(), l);
  return [o, c];
}
Fe(qh, "getTabbableEdges");
function zf(l) {
  const i = [], c = l.ownerDocument.createTreeWalker(l, NodeFilter.SHOW_ELEMENT, {
    acceptNode: /* @__PURE__ */ Fe((s) => {
      const d = s.tagName === "INPUT" && s.type === "hidden";
      return s.disabled || s.hidden || d ? NodeFilter.FILTER_SKIP : s.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
    }, "acceptNode")
  });
  for (; c.nextNode(); )
    i.push(c.currentNode);
  return i;
}
Fe(zf, "getTabbableCandidates");
function gf(l, i) {
  const o = typeof i.checkVisibility == "function" && i.checkVisibility({ checkVisibilityCSS: !0 });
  for (const c of l)
    if (!(o ? !c.checkVisibility({ checkVisibilityCSS: !0 }) : Gh(c, { upTo: i })))
      return c;
}
Fe(gf, "findVisible");
function Gh(l, { upTo: i }) {
  if (getComputedStyle(l).visibility === "hidden") return !0;
  for (; l; ) {
    if (i !== void 0 && l === i) return !1;
    if (getComputedStyle(l).display === "none") return !0;
    l = l.parentElement;
  }
  return !1;
}
Fe(Gh, "isHidden");
function Yh(l) {
  return l.tagName === "INPUT" && typeof l.select == "function";
}
Fe(Yh, "isSelectableInput");
function Gn(l, { select: i = !1 } = {}) {
  if (l && l.focus) {
    const c = (l.ownerDocument ?? document).activeElement;
    l.focus({ preventScroll: !0 }), l !== c && Yh(l) && i && l.select();
  }
}
Fe(Gn, "focus");
var Nv = Xh();
function Xh() {
  let l = [];
  return {
    add(i) {
      const o = l[0];
      i !== o && (o == null || o.pause()), l = mf(l, i), l.unshift(i);
    },
    remove(i) {
      var o;
      l = mf(l, i), (o = l[0]) == null || o.resume();
    }
  };
}
Fe(Xh, "createFocusScopesStack");
function mf(l, i) {
  const o = [...l], c = o.indexOf(i);
  return c !== -1 && o.splice(c, 1), o;
}
Fe(mf, "arrayRemove");
function Qh(l) {
  return l.filter((i) => i.tagName !== "A");
}
Fe(Qh, "removeLinks");
var Rx = Object.defineProperty, Dx = (l, i) => Rx(l, "name", { value: i, configurable: !0 }), wx = /* @__PURE__ */ _.forwardRef(
  /* @__PURE__ */ Dx(function(i, o) {
    var y;
    const { container: c, ...s } = i, [d, m] = _.useState(!1);
    nn(() => m(!0), []);
    const p = c || d && ((y = globalThis == null ? void 0 : globalThis.document) == null ? void 0 : y.body);
    return p ? xh.createPortal(/* @__PURE__ */ h.jsx(Kl.div, { ...s, ref: o }), p) : null;
  }, "Portal")
), Ox = Object.defineProperty, Yn = (l, i) => Ox(l, "name", { value: i, configurable: !0 });
function Zh(l, i) {
  return _.useReducer((o, c) => i[o][c] ?? o, l);
}
Yn(Zh, "useStateMachine");
var Nf = /* @__PURE__ */ Yn((l) => {
  const { present: i, children: o } = l, c = Ih(i), s = typeof o == "function" ? o({ present: c.isPresent }) : _.Children.only(o), d = Fh(c.ref, Kh(s));
  return typeof o == "function" || c.isPresent ? _.cloneElement(s, { ref: d }) : null;
}, "Presence");
function Ih(l) {
  const [i, o] = _.useState(), c = _.useRef(null), s = _.useRef(l), d = _.useRef("none"), m = _.useRef(void 0), p = l ? "mounted" : "unmounted", [y, b] = Zh(p, {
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
  return _.useEffect(() => {
    y === "mounted" ? (d.current = m.current ?? Ya(c.current), m.current = void 0) : d.current = "none";
  }, [y]), nn(() => {
    const E = c.current, v = s.current;
    if (v !== l) {
      const R = d.current, j = Ya(E);
      l ? (m.current = j, b("MOUNT")) : j === "none" || (E == null ? void 0 : E.display) === "none" ? b("UNMOUNT") : b(v && R !== j ? "ANIMATION_OUT" : "UNMOUNT"), s.current = l;
    }
  }, [l, b]), nn(() => {
    if (i) {
      let E;
      const v = i.ownerDocument.defaultView ?? window, x = /* @__PURE__ */ Yn((j) => {
        const V = Ya(c.current).includes(CSS.escape(j.animationName));
        if (j.target === i && V && (b("ANIMATION_END"), !s.current)) {
          const q = i.style.animationFillMode;
          i.style.animationFillMode = "forwards", E = v.setTimeout(() => {
            i.style.animationFillMode === "forwards" && (i.style.animationFillMode = q);
          });
        }
      }, "handleAnimationEnd"), R = /* @__PURE__ */ Yn((j) => {
        j.target === i && (d.current = Ya(c.current));
      }, "handleAnimationStart");
      return i.addEventListener("animationstart", R), i.addEventListener("animationcancel", x), i.addEventListener("animationend", x), () => {
        v.clearTimeout(E), i.removeEventListener("animationstart", R), i.removeEventListener("animationcancel", x), i.removeEventListener("animationend", x);
      };
    } else
      b("ANIMATION_END");
  }, [i, b]), {
    isPresent: ["mounted", "unmountSuspended"].includes(y),
    ref: _.useCallback((E) => {
      if (E) {
        const v = getComputedStyle(E);
        c.current = v, m.current = Ya(v);
      } else
        c.current = null;
      o(E);
    }, [])
  };
}
Yn(Ih, "usePresence");
function pf(l, i) {
  if (typeof l == "function")
    return l(i);
  l != null && (l.current = i);
}
Yn(pf, "setRef");
function Fh(...l) {
  const i = _.useRef(l);
  return i.current = l, _.useCallback((o) => {
    const c = i.current;
    let s = !1;
    const d = c.map((m) => {
      const p = pf(m, o);
      return !s && typeof p == "function" && (s = !0), p;
    });
    if (s)
      return () => {
        for (let m = 0; m < d.length; m++) {
          const p = d[m];
          typeof p == "function" ? p() : pf(c[m], null);
        }
      };
  }, []);
}
Yn(Fh, "useStableComposedRefs");
function Ya(l) {
  return (l == null ? void 0 : l.animationName) || "none";
}
Yn(Ya, "getAnimationName");
function Kh(l) {
  var c, s;
  let i = (c = Object.getOwnPropertyDescriptor(l.props, "ref")) == null ? void 0 : c.get, o = i && "isReactWarning" in i && i.isReactWarning;
  return o ? l.ref : (i = (s = Object.getOwnPropertyDescriptor(l, "ref")) == null ? void 0 : s.get, o = i && "isReactWarning" in i && i.isReactWarning, o ? l.props.ref : l.props.ref || l.ref);
}
Yn(Kh, "getElementRef");
var Ax = Object.defineProperty, jf = (l, i) => Ax(l, "name", { value: i, configurable: !0 }), zr = 0, hn = null;
function Mx(l) {
  return Uf(), l.children;
}
jf(Mx, "FocusGuards");
function Uf() {
  _.useEffect(() => {
    hn || (hn = { start: vf(), end: vf() });
    const { start: l, end: i } = hn;
    return document.body.firstElementChild !== l && document.body.insertAdjacentElement("afterbegin", l), document.body.lastElementChild !== i && document.body.insertAdjacentElement("beforeend", i), zr++, () => {
      zr === 1 && (hn == null || hn.start.remove(), hn == null || hn.end.remove(), hn = null), zr = Math.max(0, zr - 1);
    };
  }, []);
}
jf(Uf, "useFocusGuards");
function vf() {
  const l = document.createElement("span");
  return l.setAttribute("data-radix-focus-guard", ""), l.tabIndex = 0, l.style.outline = "none", l.style.opacity = "0", l.style.position = "fixed", l.style.pointerEvents = "none", l;
}
jf(vf, "createFocusGuard");
var yn = function() {
  return yn = Object.assign || function(i) {
    for (var o, c = 1, s = arguments.length; c < s; c++) {
      o = arguments[c];
      for (var d in o) Object.prototype.hasOwnProperty.call(o, d) && (i[d] = o[d]);
    }
    return i;
  }, yn.apply(this, arguments);
};
function $h(l, i) {
  var o = {};
  for (var c in l) Object.prototype.hasOwnProperty.call(l, c) && i.indexOf(c) < 0 && (o[c] = l[c]);
  if (l != null && typeof Object.getOwnPropertySymbols == "function")
    for (var s = 0, c = Object.getOwnPropertySymbols(l); s < c.length; s++)
      i.indexOf(c[s]) < 0 && Object.prototype.propertyIsEnumerable.call(l, c[s]) && (o[c[s]] = l[c[s]]);
  return o;
}
function zx(l, i, o) {
  if (o || arguments.length === 2) for (var c = 0, s = i.length, d; c < s; c++)
    (d || !(c in i)) && (d || (d = Array.prototype.slice.call(i, 0, c)), d[c] = i[c]);
  return l.concat(d || Array.prototype.slice.call(i));
}
var Vr = "right-scroll-bar-position", Lr = "width-before-scroll-bar", Nx = "with-scroll-bars-hidden", jx = "--removed-body-scroll-bar-size";
function Fs(l, i) {
  return typeof l == "function" ? l(i) : l && (l.current = i), l;
}
function Ux(l, i) {
  var o = _.useState(function() {
    return {
      // value
      value: l,
      // last callback
      callback: i,
      // "memoized" public interface
      facade: {
        get current() {
          return o.value;
        },
        set current(c) {
          var s = o.value;
          s !== c && (o.value = c, o.callback(c, s));
        }
      }
    };
  })[0];
  return o.callback = i, o.facade;
}
var Hx = typeof window < "u" ? _.useLayoutEffect : _.useEffect, jv = /* @__PURE__ */ new WeakMap();
function Vx(l, i) {
  var o = Ux(null, function(c) {
    return l.forEach(function(s) {
      return Fs(s, c);
    });
  });
  return Hx(function() {
    var c = jv.get(o);
    if (c) {
      var s = new Set(c), d = new Set(l), m = o.current;
      s.forEach(function(p) {
        d.has(p) || Fs(p, null);
      }), d.forEach(function(p) {
        s.has(p) || Fs(p, m);
      });
    }
    jv.set(o, l);
  }, [l]), o;
}
function Lx(l) {
  return l;
}
function Bx(l, i) {
  i === void 0 && (i = Lx);
  var o = [], c = !1, s = {
    read: function() {
      if (c)
        throw new Error("Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`.");
      return o.length ? o[o.length - 1] : l;
    },
    useMedium: function(d) {
      var m = i(d, c);
      return o.push(m), function() {
        o = o.filter(function(p) {
          return p !== m;
        });
      };
    },
    assignSyncMedium: function(d) {
      for (c = !0; o.length; ) {
        var m = o;
        o = [], m.forEach(d);
      }
      o = {
        push: function(p) {
          return d(p);
        },
        filter: function() {
          return o;
        }
      };
    },
    assignMedium: function(d) {
      c = !0;
      var m = [];
      if (o.length) {
        var p = o;
        o = [], p.forEach(d), m = o;
      }
      var y = function() {
        var E = m;
        m = [], E.forEach(d);
      }, b = function() {
        return Promise.resolve().then(y);
      };
      b(), o = {
        push: function(E) {
          m.push(E), b();
        },
        filter: function(E) {
          return m = m.filter(E), o;
        }
      };
    }
  };
  return s;
}
function qx(l) {
  l === void 0 && (l = {});
  var i = Bx(null);
  return i.options = yn({ async: !0, ssr: !1 }, l), i;
}
var Jh = function(l) {
  var i = l.sideCar, o = $h(l, ["sideCar"]);
  if (!i)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var c = i.read();
  if (!c)
    throw new Error("Sidecar medium not found");
  return _.createElement(c, yn({}, o));
};
Jh.isSideCarExport = !0;
function Gx(l, i) {
  return l.useMedium(i), Jh;
}
var kh = qx(), Ks = function() {
}, Fr = _.forwardRef(function(l, i) {
  var o = _.useRef(null), c = _.useState({
    onScrollCapture: Ks,
    onWheelCapture: Ks,
    onTouchMoveCapture: Ks
  }), s = c[0], d = c[1], m = l.forwardProps, p = l.children, y = l.className, b = l.removeScrollBar, E = l.enabled, v = l.shards, x = l.sideCar, R = l.noRelative, j = l.noIsolation, N = l.inert, V = l.allowPinchZoom, q = l.as, K = q === void 0 ? "div" : q, G = l.gapMode, W = $h(l, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), U = x, Q = Vx([o, i]), Y = yn(yn({}, W), s);
  return _.createElement(
    _.Fragment,
    null,
    E && _.createElement(U, { sideCar: kh, removeScrollBar: b, shards: v, noRelative: R, noIsolation: j, inert: N, setCallbacks: d, allowPinchZoom: !!V, lockRef: o, gapMode: G }),
    m ? _.cloneElement(_.Children.only(p), yn(yn({}, Y), { ref: Q })) : _.createElement(K, yn({}, Y, { className: y, ref: Q }), p)
  );
});
Fr.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
Fr.classNames = {
  fullWidth: Lr,
  zeroRight: Vr
};
var Yx = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function Xx() {
  if (!document)
    return null;
  var l = document.createElement("style");
  l.type = "text/css";
  var i = Yx();
  return i && l.setAttribute("nonce", i), l;
}
function Qx(l, i) {
  l.styleSheet ? l.styleSheet.cssText = i : l.appendChild(document.createTextNode(i));
}
function Zx(l) {
  var i = document.head || document.getElementsByTagName("head")[0];
  i.appendChild(l);
}
var Ix = function() {
  var l = 0, i = null;
  return {
    add: function(o) {
      l == 0 && (i = Xx()) && (Qx(i, o), Zx(i)), l++;
    },
    remove: function() {
      l--, !l && i && (i.parentNode && i.parentNode.removeChild(i), i = null);
    }
  };
}, Fx = function() {
  var l = Ix();
  return function(i, o) {
    _.useEffect(function() {
      return l.add(i), function() {
        l.remove();
      };
    }, [i && o]);
  };
}, Ph = function() {
  var l = Fx(), i = function(o) {
    var c = o.styles, s = o.dynamic;
    return l(c, s), null;
  };
  return i;
}, Kx = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, $s = function(l) {
  return parseInt(l || "", 10) || 0;
}, $x = function(l) {
  var i = window.getComputedStyle(document.body), o = i[l === "padding" ? "paddingLeft" : "marginLeft"], c = i[l === "padding" ? "paddingTop" : "marginTop"], s = i[l === "padding" ? "paddingRight" : "marginRight"];
  return [$s(o), $s(c), $s(s)];
}, Jx = function(l) {
  if (l === void 0 && (l = "margin"), typeof window > "u")
    return Kx;
  var i = $x(l), o = document.documentElement.clientWidth, c = window.innerWidth;
  return {
    left: i[0],
    top: i[1],
    right: i[2],
    gap: Math.max(0, c - o + i[2] - i[0])
  };
}, kx = Ph(), Qa = "data-scroll-locked", Px = function(l, i, o, c) {
  var s = l.left, d = l.top, m = l.right, p = l.gap;
  return o === void 0 && (o = "margin"), `
  .`.concat(Nx, ` {
   overflow: hidden `).concat(c, `;
   padding-right: `).concat(p, "px ").concat(c, `;
  }
  body[`).concat(Qa, `] {
    overflow: hidden `).concat(c, `;
    overscroll-behavior: contain;
    `).concat([
    i && "position: relative ".concat(c, ";"),
    o === "margin" && `
    padding-left: `.concat(s, `px;
    padding-top: `).concat(d, `px;
    padding-right: `).concat(m, `px;
    margin-left:0;
    margin-top:0;
    margin-right: `).concat(p, "px ").concat(c, `;
    `),
    o === "padding" && "padding-right: ".concat(p, "px ").concat(c, ";")
  ].filter(Boolean).join(""), `
  }
  
  .`).concat(Vr, ` {
    right: `).concat(p, "px ").concat(c, `;
  }
  
  .`).concat(Lr, ` {
    margin-right: `).concat(p, "px ").concat(c, `;
  }
  
  .`).concat(Vr, " .").concat(Vr, ` {
    right: 0 `).concat(c, `;
  }
  
  .`).concat(Lr, " .").concat(Lr, ` {
    margin-right: 0 `).concat(c, `;
  }
  
  body[`).concat(Qa, `] {
    `).concat(jx, ": ").concat(p, `px;
  }
`);
}, Uv = function() {
  var l = parseInt(document.body.getAttribute(Qa) || "0", 10);
  return isFinite(l) ? l : 0;
}, Wx = function() {
  _.useEffect(function() {
    return document.body.setAttribute(Qa, (Uv() + 1).toString()), function() {
      var l = Uv() - 1;
      l <= 0 ? document.body.removeAttribute(Qa) : document.body.setAttribute(Qa, l.toString());
    };
  }, []);
}, e_ = function(l) {
  var i = l.noRelative, o = l.noImportant, c = l.gapMode, s = c === void 0 ? "margin" : c;
  Wx();
  var d = _.useMemo(function() {
    return Jx(s);
  }, [s]);
  return _.createElement(kx, { styles: Px(d, !i, s, o ? "" : "!important") });
}, hf = !1;
if (typeof window < "u")
  try {
    var Nr = Object.defineProperty({}, "passive", {
      get: function() {
        return hf = !0, !0;
      }
    });
    window.addEventListener("test", Nr, Nr), window.removeEventListener("test", Nr, Nr);
  } catch {
    hf = !1;
  }
var qa = hf ? { passive: !1 } : !1, t_ = function(l) {
  return l.tagName === "TEXTAREA";
}, Wh = function(l, i) {
  if (!(l instanceof Element))
    return !1;
  var o = window.getComputedStyle(l);
  return (
    // not-not-scrollable
    o[i] !== "hidden" && // contains scroll inside self
    !(o.overflowY === o.overflowX && !t_(l) && o[i] === "visible")
  );
}, n_ = function(l) {
  return Wh(l, "overflowY");
}, l_ = function(l) {
  return Wh(l, "overflowX");
}, Hv = function(l, i) {
  var o = i.ownerDocument, c = i;
  do {
    typeof ShadowRoot < "u" && c instanceof ShadowRoot && (c = c.host);
    var s = ey(l, c);
    if (s) {
      var d = ty(l, c), m = d[1], p = d[2];
      if (m > p)
        return !0;
    }
    c = c.parentNode;
  } while (c && c !== o.body);
  return !1;
}, a_ = function(l) {
  var i = l.scrollTop, o = l.scrollHeight, c = l.clientHeight;
  return [
    i,
    o,
    c
  ];
}, u_ = function(l) {
  var i = l.scrollLeft, o = l.scrollWidth, c = l.clientWidth;
  return [
    i,
    o,
    c
  ];
}, ey = function(l, i) {
  return l === "v" ? n_(i) : l_(i);
}, ty = function(l, i) {
  return l === "v" ? a_(i) : u_(i);
}, i_ = function(l, i) {
  return l === "h" && i === "rtl" ? -1 : 1;
}, r_ = function(l, i, o, c, s) {
  var d = i_(l, window.getComputedStyle(i).direction), m = d * c, p = o.target, y = i.contains(p), b = !1, E = m > 0, v = 0, x = 0;
  do {
    if (!p)
      break;
    var R = ty(l, p), j = R[0], N = R[1], V = R[2], q = N - V - d * j;
    (j || q) && ey(l, p) && (v += q, x += j);
    var K = p.parentNode;
    p = K && K.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? K.host : K;
  } while (
    // portaled content
    !y && p !== document.body || // self content
    y && (i.contains(p) || i === p)
  );
  return (E && Math.abs(v) < 1 || !E && Math.abs(x) < 1) && (b = !0), b;
}, jr = function(l) {
  return "changedTouches" in l ? [l.changedTouches[0].clientX, l.changedTouches[0].clientY] : [0, 0];
}, Vv = function(l) {
  return [l.deltaX, l.deltaY];
}, Lv = function(l) {
  return l && "current" in l ? l.current : l;
}, o_ = function(l, i) {
  return l[0] === i[0] && l[1] === i[1];
}, c_ = function(l) {
  return `
  .block-interactivity-`.concat(l, ` {pointer-events: none;}
  .allow-interactivity-`).concat(l, ` {pointer-events: all;}
`);
}, s_ = 0, Ga = [];
function f_(l) {
  var i = _.useRef([]), o = _.useRef([0, 0]), c = _.useRef(), s = _.useState(s_++)[0], d = _.useState(Ph)[0], m = _.useRef(l);
  _.useEffect(function() {
    m.current = l;
  }, [l]), _.useEffect(function() {
    if (l.inert) {
      document.body.classList.add("block-interactivity-".concat(s));
      var N = zx([l.lockRef.current], (l.shards || []).map(Lv), !0).filter(Boolean);
      return N.forEach(function(V) {
        return V.classList.add("allow-interactivity-".concat(s));
      }), function() {
        document.body.classList.remove("block-interactivity-".concat(s)), N.forEach(function(V) {
          return V.classList.remove("allow-interactivity-".concat(s));
        });
      };
    }
  }, [l.inert, l.lockRef.current, l.shards]);
  var p = _.useCallback(function(N, V) {
    if ("touches" in N && N.touches.length === 2 || N.type === "wheel" && N.ctrlKey)
      return !m.current.allowPinchZoom;
    var q = jr(N), K = o.current, G = "deltaX" in N ? N.deltaX : K[0] - q[0], W = "deltaY" in N ? N.deltaY : K[1] - q[1], U, Q = N.target, Y = Math.abs(G) > Math.abs(W) ? "h" : "v";
    if ("touches" in N && Y === "h" && Q.type === "range")
      return !1;
    var $ = window.getSelection(), se = $ && $.anchorNode, be = se ? se === Q || se.contains(Q) : !1;
    if (be)
      return !1;
    var Ee = Hv(Y, Q);
    if (!Ee)
      return !0;
    if (Ee ? U = Y : (U = Y === "v" ? "h" : "v", Ee = Hv(Y, Q)), !Ee)
      return !1;
    if (!c.current && "changedTouches" in N && (G || W) && (c.current = U), !U)
      return !0;
    var ce = c.current || U;
    return r_(ce, V, N, ce === "h" ? G : W);
  }, []), y = _.useCallback(function(N) {
    var V = N;
    if (!(!Ga.length || Ga[Ga.length - 1] !== d)) {
      var q = "deltaY" in V ? Vv(V) : jr(V), K = i.current.filter(function(U) {
        return U.name === V.type && (U.target === V.target || V.target === U.shadowParent) && o_(U.delta, q);
      })[0];
      if (K && K.should) {
        V.cancelable && V.preventDefault();
        return;
      }
      if (!K) {
        var G = (m.current.shards || []).map(Lv).filter(Boolean).filter(function(U) {
          return U.contains(V.target);
        }), W = G.length > 0 ? p(V, G[0]) : !m.current.noIsolation;
        W && V.cancelable && V.preventDefault();
      }
    }
  }, []), b = _.useCallback(function(N, V, q, K) {
    var G = { name: N, delta: V, target: q, should: K, shadowParent: d_(q) };
    i.current.push(G), setTimeout(function() {
      i.current = i.current.filter(function(W) {
        return W !== G;
      });
    }, 1);
  }, []), E = _.useCallback(function(N) {
    o.current = jr(N), c.current = void 0;
  }, []), v = _.useCallback(function(N) {
    b(N.type, Vv(N), N.target, p(N, l.lockRef.current));
  }, []), x = _.useCallback(function(N) {
    b(N.type, jr(N), N.target, p(N, l.lockRef.current));
  }, []);
  _.useEffect(function() {
    return Ga.push(d), l.setCallbacks({
      onScrollCapture: v,
      onWheelCapture: v,
      onTouchMoveCapture: x
    }), document.addEventListener("wheel", y, qa), document.addEventListener("touchmove", y, qa), document.addEventListener("touchstart", E, qa), function() {
      Ga = Ga.filter(function(N) {
        return N !== d;
      }), document.removeEventListener("wheel", y, qa), document.removeEventListener("touchmove", y, qa), document.removeEventListener("touchstart", E, qa);
    };
  }, []);
  var R = l.removeScrollBar, j = l.inert;
  return _.createElement(
    _.Fragment,
    null,
    j ? _.createElement(d, { styles: c_(s) }) : null,
    R ? _.createElement(e_, { noRelative: l.noRelative, gapMode: l.gapMode }) : null
  );
}
function d_(l) {
  for (var i = null; l !== null; )
    l instanceof ShadowRoot && (i = l.host, l = l.host), l = l.parentNode;
  return i;
}
const g_ = Gx(kh, f_);
var ny = _.forwardRef(function(l, i) {
  return _.createElement(Fr, yn({}, l, { ref: i, sideCar: g_ }));
});
ny.classNames = Fr.classNames;
var m_ = Object.defineProperty, Qn = (l, i) => m_(l, "name", { value: i, configurable: !0 }), Ku = /* @__PURE__ */ new WeakMap(), Ur = /* @__PURE__ */ new WeakMap(), Js = 0, ks = /* @__PURE__ */ new Map(), p_ = /* @__PURE__ */ new Set([
  //
  "link",
  "meta",
  "noscript",
  "script",
  "style",
  "template"
]), v_ = "[aria-live], [data-radix-aria-hidden-exclude]", yf = "radix-aria-hidden-exclude-mount", Sf = "radix-aria-hidden-exclude-unmount";
function h_(l) {
  l.dispatchEvent(new Event(yf, { bubbles: !0, composed: !0 }));
}
Qn(h_, "notifyExcludedElementMounted");
function y_(l) {
  l.dispatchEvent(
    new Event(Sf, { bubbles: !0, composed: !0 })
  );
}
Qn(y_, "notifyExcludedElementUnmounting");
function Hf(l) {
  return l && (l.host || Hf(l.parentNode));
}
Qn(Hf, "unwrapHost");
function ly(l, i) {
  const o = /* @__PURE__ */ new Set();
  for (const c of i)
    if (l.contains(c))
      o.add(c);
    else {
      const s = Hf(c);
      s && l.contains(s) && o.add(s);
    }
  return o;
}
Qn(ly, "correctTargets");
function Vf(l, i, o, c) {
  const s = ly(i, l), d = ks.get(o) ?? /* @__PURE__ */ new WeakMap();
  ks.set(o, d);
  const m = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new WeakSet(), y = new Set(s);
  for (const U of i.querySelectorAll(v_))
    y.add(U);
  let b = /* @__PURE__ */ new Set(), E = /* @__PURE__ */ new Set(), v = !1;
  return x(i, y), Js++, i.addEventListener(yf, q), i.addEventListener(Sf, K), () => {
    v = !0, i.removeEventListener(yf, q), i.removeEventListener(Sf, K);
    for (const U of m)
      j(U);
    Js--, Js || (Ku = /* @__PURE__ */ new WeakMap(), Ur = /* @__PURE__ */ new WeakMap(), ks.clear());
  };
  function x(U, Q) {
    b = /* @__PURE__ */ new Set(), E = new Set(y);
    for (const Y of Q)
      G(Y);
    W(U), b.clear(), E.clear();
  }
  function R(U) {
    const Q = U.getAttribute(c), Y = c === "inert" ? Q !== null : Q !== null && Q !== "false", $ = (Ku.get(U) || 0) + 1, se = (d.get(U) || 0) + 1;
    Ku.set(U, $), d.set(U, se), m.add(U), $ === 1 && Y && Ur.set(U, !0), se === 1 && U.setAttribute(o, "true"), Y || U.setAttribute(c, "true");
  }
  function j(U) {
    const Q = Ku.get(U) - 1, Y = d.get(U) - 1;
    Ku.set(U, Q), d.set(U, Y), m.delete(U), Q || (Ur.has(U) || U.removeAttribute(c), Ur.delete(U)), Y || U.removeAttribute(o);
  }
  function N(U) {
    for (const Q of y)
      if (U.contains(Q))
        return !0;
    return !1;
  }
  function V(U) {
    for (const Q of y)
      if (Q.contains(U))
        return !0;
    return !1;
  }
  function q(U) {
    const Q = U.target;
    let Y = null, $ = !1, se = Q;
    for (; se && se !== i; ) {
      if (m.has(se)) {
        Y = se;
        break;
      }
      p.has(se) && ($ = !0), se = se.parentElement;
    }
    Y ? (y.add(Q), j(Y), x(Y, [Q])) : $ && y.add(Q);
  }
  function K(U) {
    const Q = U.target;
    if (!y.has(Q))
      return;
    const Y = [];
    let $ = Q.parentElement;
    for (; $ && $ !== i; )
      Y.push($), $ = $.parentElement;
    queueMicrotask(() => {
      if (v || Q.isConnected)
        return;
      y.delete(Q);
      let se = null;
      for (const be of Y)
        if (be.isConnected) {
          if (N(be) || V(be))
            break;
          p.has(be) && (se = be);
        }
      if (se) {
        for (const be of m)
          se.contains(be) && j(be);
        R(se);
      }
    });
  }
  function G(U) {
    !U || b.has(U) || (b.add(U), G(U.parentNode));
  }
  function W(U) {
    if (!(!U || E.has(U))) {
      p.add(U);
      for (const Q of U.children)
        if (!p_.has(Q.localName))
          if (b.has(Q))
            W(Q);
          else
            try {
              R(Q);
            } catch {
            }
    }
  }
}
Qn(Vf, "applyAttributeToOthers");
function Lf(l, i, o = "data-aria-hidden") {
  return Vf(l, i, o, "aria-hidden");
}
Qn(Lf, "hideOthers");
function ay(l, i, o = "data-inert-ed") {
  return Vf(l, i, o, "inert");
}
Qn(ay, "inertOthers");
function uy() {
  return typeof HTMLElement < "u" && HTMLElement.prototype.hasOwnProperty("inert");
}
Qn(uy, "supportsInert");
function S_(l, i, o = "data-suppressed") {
  return (uy() ? ay : Lf)(l, i, o);
}
Qn(S_, "suppressOthers");
var b_ = Object.defineProperty, Ct = (l, i) => b_(l, "name", { value: i, configurable: !0 }), Bf = "Dialog", [iy, J_] = /* @__PURE__ */ ph(Bf), [x_, _n] = iy(Bf), __ = /* @__PURE__ */ Ct((l) => {
  const {
    __scopeDialog: i,
    children: o,
    open: c,
    defaultOpen: s,
    onOpenChange: d,
    modal: m = !0
  } = l, p = _.useRef(null), y = _.useRef(null), { nodes: b, registry: E } = Lh(), [v, x] = yh({
    prop: c,
    defaultProp: s ?? !1,
    onChange: d,
    caller: Bf
  }), R = qr(), j = qr(), [N, V] = _.useState(R), [q, K] = _.useState(j), [G, W] = _.useState(() => /* @__PURE__ */ new Set()), [U, Q] = _.useState(0);
  return /* @__PURE__ */ h.jsx(
    x_,
    {
      scope: i,
      triggerRef: p,
      contentRef: y,
      contentId: q || j,
      setContentId: K,
      titleId: N || R,
      setTitleId: V,
      descriptionIds: G,
      setDescriptionIds: W,
      titlePresent: U > 0,
      descriptionPresent: G.size > 0,
      setTitleCount: Q,
      open: v,
      onOpenChange: x,
      onOpenToggle: _.useCallback(() => x((Y) => !Y), [x]),
      modal: m,
      branchNodes: b,
      branchRegistry: E,
      children: o
    }
  );
}, "Dialog"), ry = "DialogPortal", [C_, oy] = iy(ry, {
  forceMount: void 0
}), cy = /* @__PURE__ */ Ct((l) => {
  const { __scopeDialog: i, forceMount: o, children: c, container: s } = l, d = _n(ry, i);
  return /* @__PURE__ */ h.jsx(C_, { scope: i, forceMount: o, children: _.Children.map(c, (m) => /* @__PURE__ */ h.jsx(Nf, { present: o || d.open, children: /* @__PURE__ */ h.jsx(wx, { asChild: !0, container: s, children: m }) })) });
}, "DialogPortal"), bf = "DialogOverlay", sy = /* @__PURE__ */ _.forwardRef(
  /* @__PURE__ */ Ct(function(i, o) {
    const c = oy(bf, i.__scopeDialog), { forceMount: s = c.forceMount, ...d } = i, m = _n(bf, i.__scopeDialog);
    return m.modal ? /* @__PURE__ */ h.jsx(Nf, { present: s || m.open, children: /* @__PURE__ */ h.jsx(T_, { ...d, ref: o }) }) : null;
  }, "DialogOverlay")
), E_ = /* @__PURE__ */ Af("DialogOverlay.RemoveScroll"), T_ = /* @__PURE__ */ _.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Ct(function(i, o) {
    const { __scopeDialog: c, ...s } = i, d = _n(bf, c), m = Nh(), p = Ja(o, m);
    return (
      // Make sure `Content` is scrollable even when it doesn't live inside
      // `RemoveScroll` (eg. when `Overlay` and `Content` are siblings). Nested
      // layers are registered as branches and added as shards so they remain
      // scrollable too. See https://github.com/radix-ui/primitives/issues/3423
      /* @__PURE__ */ h.jsx(
        ny,
        {
          as: E_,
          allowPinchZoom: !0,
          shards: _.useMemo(
            () => [d.contentRef, ...d.branchNodes.map((y) => ({ current: y }))],
            [d.contentRef, d.branchNodes]
          ),
          children: /* @__PURE__ */ h.jsx(
            Kl.div,
            {
              "data-state": qf(d.open),
              ...s,
              ref: p,
              style: { pointerEvents: "auto", ...s.style }
            }
          )
        }
      )
    );
  }, "DialogOverlayImpl")
), ku = "DialogContent", fy = /* @__PURE__ */ _.forwardRef(
  /* @__PURE__ */ Ct(function(i, o) {
    const c = oy(ku, i.__scopeDialog), { forceMount: s = c.forceMount, ...d } = i, m = _n(ku, i.__scopeDialog);
    return /* @__PURE__ */ h.jsx(Nf, { present: s || m.open, children: m.modal ? /* @__PURE__ */ h.jsx(R_, { ...d, ref: o }) : /* @__PURE__ */ h.jsx(D_, { ...d, ref: o }) });
  }, "DialogContent")
), R_ = /* @__PURE__ */ _.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Ct(function(i, o) {
    const c = _n(ku, i.__scopeDialog), s = _.useRef(null), d = Ja(o, c.contentRef, s);
    return _.useEffect(() => {
      const m = s.current;
      if (m) {
        const p = m.ownerDocument;
        return Lf(/* @__PURE__ */ new Set([m]), p.body);
      }
    }, []), /* @__PURE__ */ h.jsx(
      dy,
      {
        ...i,
        ref: d,
        trapFocus: c.open,
        disableOutsidePointerEvents: c.open,
        onCloseAutoFocus: xl(i.onCloseAutoFocus, (m) => {
          var p;
          m.preventDefault(), (p = c.triggerRef.current) == null || p.focus();
        }),
        onPointerDownOutside: xl(i.onPointerDownOutside, (m) => {
          const p = m.detail.originalEvent, y = p.button === 0 && p.ctrlKey === !0;
          (p.button === 2 || y) && m.preventDefault();
        }),
        onFocusOutside: xl(
          i.onFocusOutside,
          (m) => m.preventDefault()
        )
      }
    );
  }, "DialogContentModal")
), D_ = /* @__PURE__ */ _.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Ct(function(i, o) {
    const c = _n(ku, i.__scopeDialog), s = _.useRef(!1), d = _.useRef(!1);
    return /* @__PURE__ */ h.jsx(
      dy,
      {
        ...i,
        ref: o,
        trapFocus: !1,
        disableOutsidePointerEvents: !1,
        onCloseAutoFocus: (m) => {
          var p, y;
          (p = i.onCloseAutoFocus) == null || p.call(i, m), m.defaultPrevented || (s.current || (y = c.triggerRef.current) == null || y.focus(), m.preventDefault()), s.current = !1, d.current = !1;
        },
        onInteractOutside: (m) => {
          var b, E;
          (b = i.onInteractOutside) == null || b.call(i, m), m.defaultPrevented || (s.current = !0, m.detail.originalEvent.type === "pointerdown" && (d.current = !0));
          const p = m.target;
          ((E = c.triggerRef.current) == null ? void 0 : E.contains(p)) && m.preventDefault(), m.detail.originalEvent.type === "focusin" && d.current && m.preventDefault();
        }
      }
    );
  }, "DialogContentNonModal")
), dy = /* @__PURE__ */ _.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Ct(function(i, o) {
    const {
      __scopeDialog: c,
      trapFocus: s,
      onOpenAutoFocus: d,
      onCloseAutoFocus: m,
      "aria-describedby": p,
      children: y,
      id: b,
      ...E
    } = i, v = _n(ku, c);
    Uf();
    const { setContentId: x } = v;
    return nn(() => (x(Kr(b) || void 0), () => x(void 0)), [b, x]), /* @__PURE__ */ h.jsx(Vh, { registry: v.branchRegistry, children: /* @__PURE__ */ h.jsx(
      Ex,
      {
        asChild: !0,
        loop: !0,
        trapped: s,
        branches: v.branchNodes,
        onMountAutoFocus: d,
        onUnmountAutoFocus: m,
        children: /* @__PURE__ */ h.jsx(
          xx,
          {
            role: "dialog",
            id: v.contentId,
            "aria-labelledby": v.titlePresent ? v.titleId : void 0,
            "aria-describedby": v.descriptionPresent ? vy(p, ...v.descriptionIds) : p,
            "data-state": qf(v.open),
            ...E,
            ref: o,
            deferPointerDownOutside: !0,
            onDismiss: () => v.onOpenChange(!1),
            children: y
          }
        )
      }
    ) });
  }, "DialogContentImpl")
), gy = /* @__PURE__ */ _.forwardRef(
  /* @__PURE__ */ Ct(function(i, o) {
    const { __scopeDialog: c, id: s, ...d } = i, m = _n("DialogTitle", c), { setTitleCount: p, setTitleId: y } = m;
    return nn(() => (p((b) => b + 1), () => p((b) => b - 1)), [p]), nn(() => (y(Kr(s) || void 0), () => y(void 0)), [s, y]), /* @__PURE__ */ h.jsx(Kl.h2, { id: m.titleId, ...d, ref: o });
  }, "DialogTitle")
), my = /* @__PURE__ */ _.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Ct(function(i, o) {
    const { __scopeDialog: c, id: s, ...d } = i, m = _n("DialogDescription", c), { setDescriptionIds: p } = m, y = qr(), b = Kr(s) || y;
    return nn(() => (p((E) => {
      if (E.has(b))
        return E;
      const v = new Set(E);
      return v.add(b), v;
    }), () => {
      p((E) => {
        const v = new Set(E);
        return v.delete(b), v.size === E.size ? E : v;
      });
    }), [p, b]), /* @__PURE__ */ h.jsx(Kl.p, { id: b, ...d, ref: o });
  }, "DialogDescription")
), w_ = "DialogClose", py = /* @__PURE__ */ _.forwardRef(
  /* @__PURE__ */ Ct(function(i, o) {
    const { __scopeDialog: c, ...s } = i, d = _n(w_, c);
    return /* @__PURE__ */ h.jsx(
      Kl.button,
      {
        type: "button",
        ...s,
        ref: o,
        onClick: xl(i.onClick, () => d.onOpenChange(!1))
      }
    );
  }, "DialogClose")
);
function vy(...l) {
  const i = /* @__PURE__ */ new Set();
  for (const o of l)
    if (typeof o == "string")
      for (const c of o.trim().split(/\s+/))
        c && i.add(c);
  return i.size > 0 ? Array.from(i).join(" ") : void 0;
}
Ct(vy, "concatAriaDescribedby");
function qf(l) {
  return l ? "open" : "closed";
}
Ct(qf, "getState");
function Kr(l) {
  return typeof l == "number" ? String(l) : l;
}
Ct(Kr, "toValidId");
const xt = _f.forwardRef(
  function({ className: i = "", variant: o = "secondary", ...c }, s) {
    return /* @__PURE__ */ h.jsx("button", { ref: s, className: `pu-button pu-button--${o} ${i}`, ...c });
  }
);
function Za({ className: l = "", ...i }) {
  return /* @__PURE__ */ h.jsx("select", { className: `pu-select ${l}`, ...i });
}
function Gr({ tone: l, children: i }) {
  return /* @__PURE__ */ h.jsx("span", { className: `pu-badge pu-badge--${l}`, children: i });
}
const $r = __;
function hy({ title: l, description: i, closeLabel: o, restoreFocusRef: c, children: s }) {
  return /* @__PURE__ */ h.jsxs(cy, { children: [
    /* @__PURE__ */ h.jsx(sy, { className: "pu-overlay" }),
    /* @__PURE__ */ h.jsxs(fy, { className: "pu-modal", onCloseAutoFocus: (d) => {
      const m = c == null ? void 0 : c.current;
      m != null && m.isConnected && (d.preventDefault(), m.focus());
    }, children: [
      /* @__PURE__ */ h.jsxs("div", { className: "pu-modal-heading", children: [
        /* @__PURE__ */ h.jsxs("div", { children: [
          /* @__PURE__ */ h.jsx(gy, { className: "pu-drawer-title", children: l }),
          /* @__PURE__ */ h.jsx(my, { className: "pu-drawer-description", children: i })
        ] }),
        /* @__PURE__ */ h.jsx(py, { className: "pu-icon-button", "aria-label": o, children: /* @__PURE__ */ h.jsx(nh, { "aria-hidden": "true", size: 18 }) })
      ] }),
      s
    ] })
  ] });
}
function yy({ title: l, description: i, closeLabel: o, children: c }) {
  return /* @__PURE__ */ h.jsxs(cy, { children: [
    /* @__PURE__ */ h.jsx(sy, { className: "pu-overlay" }),
    /* @__PURE__ */ h.jsxs(fy, { className: "pu-drawer", children: [
      /* @__PURE__ */ h.jsxs("div", { className: "pu-drawer-heading", children: [
        /* @__PURE__ */ h.jsxs("div", { children: [
          /* @__PURE__ */ h.jsx(gy, { className: "pu-drawer-title", children: l }),
          /* @__PURE__ */ h.jsx(my, { className: "pu-drawer-description", children: i })
        ] }),
        /* @__PURE__ */ h.jsx(py, { className: "pu-icon-button", "aria-label": o, children: /* @__PURE__ */ h.jsx(nh, { "aria-hidden": "true", size: 18 }) })
      ] }),
      /* @__PURE__ */ h.jsx("div", { className: "pu-drawer-body", children: c })
    ] })
  ] });
}
const O_ = {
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
}, A_ = {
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
}, M_ = {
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
}, z_ = {
  "en-US": O_,
  "zh-CN": M_,
  "ja-JP": A_
};
function N_(l) {
  const i = l.trim().toLowerCase();
  return i === "zh" || i.startsWith("zh-") ? "zh-CN" : i === "ja" || i.startsWith("ja-") ? "ja-JP" : "en-US";
}
function Sy(l) {
  const i = N_(l), o = z_[i], c = new Intl.NumberFormat(i, { maximumFractionDigits: 0 }), s = new Intl.NumberFormat(i, { maximumFractionDigits: 0, signDisplay: "always" }), d = new Intl.DateTimeFormat(i, { dateStyle: "medium", timeStyle: "short" });
  return {
    locale: i,
    text(m, p = {}) {
      return Object.entries(p).reduce(
        (y, [b, E]) => y.replaceAll(`{${b}}`, String(E)),
        o[m]
      );
    },
    number(m) {
      return c.format(m);
    },
    signedNumber(m) {
      return s.format(m);
    },
    dateTime(m) {
      return d.format(new Date(m));
    }
  };
}
const Hr = () => ({ pageIndex: 0, cursors: [void 0] });
function j_({ host: l, scope: i }) {
  const o = _.useMemo(() => Sy(l.locale), [l.locale]), c = _.useMemo(() => new zb(l, i), [l, i]), [s, d] = _.useState(30), [m, p] = _.useState(() => Bv(30)), [y, b] = _.useState("invocations"), [E, v] = _.useState({ loading: !0 }), [x, R] = _.useState({ loading: !0 }), [j, N] = _.useState({ loading: !1 }), [V, q] = _.useState(Hr), [K, G] = _.useState(Hr), [W, U] = _.useState(0), [Q, Y] = _.useState(0), [$, se] = _.useState(0), [be, Ee] = _.useState(), [ce, Ke] = _.useState(), Ge = l.hasCapability(lh[i]);
  if (_.useEffect(() => {
    if (!Ge) return;
    const I = new AbortController();
    return v((B) => ({ loading: !0, value: B.value })), c.overview(m, I.signal).then(
      (B) => v({ loading: !1, value: B }),
      (B) => {
        I.signal.aborted || v((J) => ({ loading: !1, value: J.value, error: Ps(B) }));
      }
    ), () => I.abort();
  }, [Ge, c, W, m]), _.useEffect(() => {
    if (!Ge || y !== "invocations") return;
    const I = new AbortController();
    R((J) => ({ loading: !0, value: J.value }));
    const B = V.cursors[V.pageIndex];
    return c.invocations(m, B, I.signal).then(
      (J) => R({ loading: !1, value: J }),
      (J) => {
        I.signal.aborted || R((fe) => ({ loading: !1, value: fe.value, error: Ps(J) }));
      }
    ), () => I.abort();
  }, [Ge, c, Q, V, m, y]), _.useEffect(() => {
    if (!Ge || y !== "ledger") return;
    const I = new AbortController();
    N((J) => ({ loading: !0, value: J.value }));
    const B = K.cursors[K.pageIndex];
    return c.ledger(m, B, I.signal).then(
      (J) => N({ loading: !1, value: J }),
      (J) => {
        I.signal.aborted || N((fe) => ({ loading: !1, value: fe.value, error: Ps(J) }));
      }
    ), () => I.abort();
  }, [Ge, c, $, K, m, y]), !Ge)
    return /* @__PURE__ */ h.jsx("main", { className: "pu-page", children: /* @__PURE__ */ h.jsx(Yr, { kind: "denied", message: o.text("permissionDenied") }) });
  function Ne(I) {
    const B = Bv(I);
    d(I), p(B), q(Hr()), G(Hr()), Ee(void 0), Ke(void 0), v({ loading: !0 }), R({ loading: y === "invocations" }), N({ loading: y === "ledger" });
  }
  function F() {
    y === "invocations" ? Y((I) => I + 1) : se((I) => I + 1);
  }
  return /* @__PURE__ */ h.jsxs("main", { className: "pu-page", children: [
    /* @__PURE__ */ h.jsxs("header", { className: "pu-page-header", children: [
      /* @__PURE__ */ h.jsxs("div", { children: [
        /* @__PURE__ */ h.jsx("p", { className: "pu-eyebrow", children: o.text("moduleEyebrow") }),
        /* @__PURE__ */ h.jsx("h1", { children: o.text(i === "own" ? "ownTitle" : "tenantTitle") }),
        /* @__PURE__ */ h.jsx("p", { className: "pu-page-description", children: o.text(i === "own" ? "ownDescription" : "tenantDescription") })
      ] }),
      /* @__PURE__ */ h.jsxs("label", { className: "pu-range-control", children: [
        /* @__PURE__ */ h.jsx("span", { children: o.text("rangeLabel") }),
        /* @__PURE__ */ h.jsxs(Za, { value: s, onChange: (I) => Ne(Number(I.target.value)), children: [
          /* @__PURE__ */ h.jsx("option", { value: 7, children: o.text("range7") }),
          /* @__PURE__ */ h.jsx("option", { value: 30, children: o.text("range30") }),
          /* @__PURE__ */ h.jsx("option", { value: 90, children: o.text("range90") })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ h.jsxs("section", { className: "pu-authority", "aria-label": o.text("authorityTitle"), children: [
      /* @__PURE__ */ h.jsx(Ob, { "aria-hidden": "true", size: 18 }),
      /* @__PURE__ */ h.jsxs("div", { children: [
        /* @__PURE__ */ h.jsx("h2", { children: o.text("authorityTitle") }),
        /* @__PURE__ */ h.jsx("p", { children: o.text(i === "own" ? "ownAuthority" : "tenantAuthority") })
      ] }),
      /* @__PURE__ */ h.jsxs("span", { className: "pu-authority-range", children: [
        o.dateTime(m.fromMs),
        " – ",
        o.dateTime(m.toMs)
      ] })
    ] }),
    /* @__PURE__ */ h.jsx(U_, { state: E, scope: i, t: o, onRetry: () => U((I) => I + 1) }),
    /* @__PURE__ */ h.jsxs("section", { className: "pu-workspace", children: [
      /* @__PURE__ */ h.jsxs("div", { className: "pu-workspace-toolbar", children: [
        /* @__PURE__ */ h.jsxs("div", { className: "pu-segment", role: "tablist", "aria-label": o.text("authorityTitle"), children: [
          /* @__PURE__ */ h.jsx("button", { role: "tab", "aria-selected": y === "invocations", onClick: () => b("invocations"), children: o.text("invocationsTab") }),
          /* @__PURE__ */ h.jsx("button", { role: "tab", "aria-selected": y === "ledger", onClick: () => b("ledger"), children: o.text("ledgerTab") })
        ] }),
        /* @__PURE__ */ h.jsxs("span", { className: "pu-source-note", children: [
          /* @__PURE__ */ h.jsx(Tb, { "aria-hidden": "true", size: 14 }),
          o.text("authorityTitle")
        ] })
      ] }),
      y === "invocations" ? /* @__PURE__ */ h.jsx(
        H_,
        {
          state: x,
          navigation: V,
          setNavigation: q,
          scope: i,
          t: o,
          onSelect: Ee,
          onRetry: F
        }
      ) : /* @__PURE__ */ h.jsx(
        V_,
        {
          state: j,
          navigation: K,
          setNavigation: G,
          t: o,
          onSelect: Ke,
          onRetry: F
        }
      )
    ] }),
    /* @__PURE__ */ h.jsx(L_, { value: be, onOpenChange: (I) => {
      I || Ee(void 0);
    }, t: o, scope: i }),
    /* @__PURE__ */ h.jsx(B_, { value: ce, onOpenChange: (I) => {
      I || Ke(void 0);
    }, t: o })
  ] });
}
function U_({ state: l, scope: i, t: o, onRetry: c }) {
  if (!l.value && l.loading)
    return /* @__PURE__ */ h.jsx("section", { className: "pu-summary", "aria-busy": "true", "aria-label": o.text("loading"), children: Array.from({ length: i === "tenant" ? 5 : 4 }, (p, y) => /* @__PURE__ */ h.jsxs("div", { className: "pu-summary-item", children: [
      /* @__PURE__ */ h.jsx("span", { className: "pu-skeleton pu-skeleton-label" }),
      /* @__PURE__ */ h.jsx("span", { className: "pu-skeleton pu-skeleton-value" })
    ] }, y)) });
  if (!l.value && l.error)
    return /* @__PURE__ */ h.jsx(Yr, { kind: "error", message: Xr(o, l.error), action: o.text("retry"), onAction: c });
  if (!l.value) return null;
  const s = l.value, d = s.usage.inputTokens + s.usage.outputTokens + s.usage.cacheReadTokens + s.usage.cacheWriteTokens, m = [
    { label: o.text("remainingCredits"), value: o.number(s.balance.remainingCreditUnits), note: o.text("accountCount", { count: o.number(s.balance.accountCount) }) },
    { label: o.text("consumedCredits"), value: o.number(s.balance.consumedCreditUnits) },
    { label: o.text("invocationCount"), value: o.number(s.usage.invocationCount) },
    { label: o.text("totalTokens"), value: o.number(d) },
    ...i === "tenant" ? [{ label: o.text("providerCostMicros"), value: o.number(s.usage.providerCostMicros ?? 0) }] : []
  ];
  return /* @__PURE__ */ h.jsxs("section", { className: "pu-summary", "aria-busy": l.loading, children: [
    m.map((p) => /* @__PURE__ */ h.jsxs("div", { className: "pu-summary-item", children: [
      /* @__PURE__ */ h.jsx("span", { children: p.label }),
      /* @__PURE__ */ h.jsx("strong", { children: p.value }),
      p.note ? /* @__PURE__ */ h.jsx("small", { children: p.note }) : null
    ] }, p.label)),
    l.error ? /* @__PURE__ */ h.jsxs("div", { className: "pu-summary-warning", role: "status", children: [
      Xr(o, l.error),
      " ",
      /* @__PURE__ */ h.jsx("button", { onClick: c, children: o.text("retry") })
    ] }) : null
  ] });
}
function H_({ state: l, navigation: i, setNavigation: o, scope: c, t: s, onSelect: d, onRetry: m }) {
  var v;
  const [p, y] = _.useState({ protocol: !1, route: !1 }), b = _.useMemo(() => [
    { id: "time", header: s.text("time"), cell: ({ row: x }) => /* @__PURE__ */ h.jsx("time", { dateTime: new Date(x.original.occurredAtMs).toISOString(), children: s.dateTime(x.original.occurredAtMs) }) },
    { id: "outcome", header: s.text("outcome"), cell: ({ row: x }) => /* @__PURE__ */ h.jsx(Gr, { tone: G_(x.original.outcome), children: x.original.outcome }) },
    { id: "model", header: s.text("model"), cell: ({ row: x }) => /* @__PURE__ */ h.jsxs("span", { className: "pu-primary-cell", children: [
      /* @__PURE__ */ h.jsx("strong", { children: x.original.providerModel }),
      /* @__PURE__ */ h.jsx("small", { children: x.original.provider })
    ] }) },
    ...c === "tenant" ? [{ id: "user", header: s.text("user"), cell: ({ row: x }) => /* @__PURE__ */ h.jsx("code", { children: x.original.userId }) }] : [],
    { id: "route", header: s.text("route"), cell: ({ row: x }) => /* @__PURE__ */ h.jsx("code", { children: x.original.routeKey }) },
    { id: "protocol", header: s.text("protocol"), cell: ({ row: x }) => x.original.protocol },
    { id: "tokens", header: s.text("tokens"), cell: ({ row: x }) => s.number(q_(x.original)) },
    { id: "trust", header: s.text("trust"), cell: ({ row: x }) => /* @__PURE__ */ h.jsx(Gr, { tone: x.original.usageTrusted ? "success" : "warning", children: s.text(x.original.usageTrusted ? "trusted" : "untrusted") }) },
    { id: "charge", header: s.text("charge"), cell: ({ row: x }) => s.number(x.original.chargedCreditUnits) },
    { id: "details", header: "", enableHiding: !1, cell: ({ row: x }) => /* @__PURE__ */ h.jsx(th, { "aria-hidden": "true", size: 17 }) }
  ], [c, s]), E = Df({ data: ((v = l.value) == null ? void 0 : v.items) ?? [], columns: b, getCoreRowModel: Rf(), state: { columnVisibility: p }, onColumnVisibilityChange: y });
  return /* @__PURE__ */ h.jsx(
    by,
    {
      table: E,
      state: l,
      navigation: i,
      setNavigation: o,
      emptyMessage: s.text("emptyInvocations"),
      t: s,
      onRetry: m,
      rowLabel: (x) => s.text("openDetails", { id: x.invocationId }),
      onSelect: d
    }
  );
}
function V_({ state: l, navigation: i, setNavigation: o, t: c, onSelect: s, onRetry: d }) {
  var E;
  const [m, p] = _.useState({ account: !1, reference: !1 }), y = _.useMemo(() => [
    { id: "time", header: c.text("time"), cell: ({ row: v }) => /* @__PURE__ */ h.jsx("time", { dateTime: new Date(v.original.createdAtMs).toISOString(), children: c.dateTime(v.original.createdAtMs) }) },
    { id: "type", header: c.text("type"), cell: ({ row: v }) => /* @__PURE__ */ h.jsx(Gr, { tone: "neutral", children: v.original.entryType }) },
    { id: "reference", header: c.text("referenceId"), cell: ({ row: v }) => /* @__PURE__ */ h.jsx("code", { children: v.original.referenceId }) },
    { id: "account", header: c.text("accountId"), cell: ({ row: v }) => /* @__PURE__ */ h.jsx("code", { children: v.original.accountId }) },
    { id: "delta", header: c.text("delta"), cell: ({ row: v }) => /* @__PURE__ */ h.jsx("span", { className: v.original.creditDeltaUnits < 0 ? "pu-negative" : "pu-positive", children: c.signedNumber(v.original.creditDeltaUnits) }) },
    { id: "balance", header: c.text("balanceAfter"), cell: ({ row: v }) => c.number(v.original.remainingAfterUnits) },
    { id: "details", header: "", enableHiding: !1, cell: () => /* @__PURE__ */ h.jsx(th, { "aria-hidden": "true", size: 17 }) }
  ], [c]), b = Df({ data: ((E = l.value) == null ? void 0 : E.items) ?? [], columns: y, getCoreRowModel: Rf(), state: { columnVisibility: m }, onColumnVisibilityChange: p });
  return /* @__PURE__ */ h.jsx(
    by,
    {
      table: b,
      state: l,
      navigation: i,
      setNavigation: o,
      emptyMessage: c.text("emptyLedger"),
      t: c,
      onRetry: d,
      rowLabel: (v) => c.text("openDetails", { id: v.entryId }),
      onSelect: s
    }
  );
}
function by({ table: l, state: i, navigation: o, setNavigation: c, emptyMessage: s, t: d, onRetry: m, rowLabel: p, onSelect: y }) {
  const b = i.value;
  function E() {
    b != null && b.nextCursor && c((x) => {
      const R = x.pageIndex + 1, j = x.cursors.slice(0, R);
      return j[R] = b.nextCursor, { pageIndex: R, cursors: j };
    });
  }
  function v() {
    c((x) => ({ ...x, pageIndex: Math.max(0, x.pageIndex - 1) }));
  }
  return /* @__PURE__ */ h.jsxs(h.Fragment, { children: [
    /* @__PURE__ */ h.jsxs("div", { className: "pu-table-actions", children: [
      /* @__PURE__ */ h.jsx("span", { children: d.text("pageNumber", { page: o.pageIndex + 1 }) }),
      /* @__PURE__ */ h.jsxs("details", { className: "pu-columns", children: [
        /* @__PURE__ */ h.jsxs("summary", { children: [
          /* @__PURE__ */ h.jsx(Eb, { "aria-hidden": "true", size: 15 }),
          d.text("columns")
        ] }),
        /* @__PURE__ */ h.jsx("div", { className: "pu-columns-menu", children: l.getAllLeafColumns().filter((x) => x.getCanHide()).map((x) => /* @__PURE__ */ h.jsxs("label", { children: [
          /* @__PURE__ */ h.jsx("input", { type: "checkbox", checked: x.getIsVisible(), onChange: x.getToggleVisibilityHandler() }),
          String(x.columnDef.header)
        ] }, x.id)) })
      ] })
    ] }),
    /* @__PURE__ */ h.jsxs("div", { className: "pu-table-boundary", "aria-busy": i.loading, children: [
      /* @__PURE__ */ h.jsxs("table", { className: "pu-table", children: [
        /* @__PURE__ */ h.jsx("thead", { children: l.getHeaderGroups().map((x) => /* @__PURE__ */ h.jsx("tr", { children: x.headers.map((R) => /* @__PURE__ */ h.jsx("th", { children: R.isPlaceholder ? null : Br(R.column.columnDef.header, R.getContext()) }, R.id)) }, x.id)) }),
        /* @__PURE__ */ h.jsxs("tbody", { children: [
          i.loading && !b ? Array.from({ length: 6 }, (x, R) => /* @__PURE__ */ h.jsx("tr", { "aria-hidden": "true", children: l.getVisibleLeafColumns().map((j) => /* @__PURE__ */ h.jsx("td", { children: /* @__PURE__ */ h.jsx("span", { className: "pu-skeleton pu-skeleton-row" }) }, j.id)) }, R)) : null,
          !i.loading && i.error && !b ? /* @__PURE__ */ h.jsx("tr", { children: /* @__PURE__ */ h.jsx("td", { colSpan: l.getVisibleLeafColumns().length, children: /* @__PURE__ */ h.jsx(Yr, { kind: "error", message: Xr(d, i.error), action: d.text("retry"), onAction: m }) }) }) : null,
          !i.loading && !i.error && (b == null ? void 0 : b.items.length) === 0 ? /* @__PURE__ */ h.jsx("tr", { children: /* @__PURE__ */ h.jsx("td", { colSpan: l.getVisibleLeafColumns().length, children: /* @__PURE__ */ h.jsx(Yr, { kind: "empty", message: s }) }) }) : null,
          l.getRowModel().rows.map((x) => /* @__PURE__ */ h.jsx(
            "tr",
            {
              tabIndex: 0,
              "aria-label": p(x.original),
              onClick: () => y(x.original),
              onKeyDown: (R) => {
                (R.key === "Enter" || R.key === " ") && (R.preventDefault(), y(x.original));
              },
              children: x.getVisibleCells().map((R) => /* @__PURE__ */ h.jsx("td", { children: Br(R.column.columnDef.cell, R.getContext()) }, R.id))
            },
            x.id
          ))
        ] })
      ] }),
      i.loading && b ? /* @__PURE__ */ h.jsx("div", { className: "pu-table-loading", role: "status", children: d.text("loading") }) : null
    ] }),
    i.error && b ? /* @__PURE__ */ h.jsxs("div", { className: "pu-inline-error", role: "status", children: [
      Xr(d, i.error),
      " ",
      /* @__PURE__ */ h.jsx("button", { onClick: m, children: d.text("retry") })
    ] }) : null,
    /* @__PURE__ */ h.jsxs("div", { className: "pu-pagination", children: [
      /* @__PURE__ */ h.jsx("span", { children: d.text("pageNumber", { page: o.pageIndex + 1 }) }),
      /* @__PURE__ */ h.jsxs("div", { children: [
        /* @__PURE__ */ h.jsx(xt, { onClick: v, disabled: o.pageIndex === 0 || i.loading, children: d.text("previous") }),
        /* @__PURE__ */ h.jsx(xt, { onClick: E, disabled: !(b != null && b.nextCursor) || i.loading, children: d.text("next") })
      ] })
    ] })
  ] });
}
function L_({ value: l, onOpenChange: i, t: o, scope: c }) {
  return /* @__PURE__ */ h.jsx($r, { open: !!l, onOpenChange: i, children: l ? /* @__PURE__ */ h.jsx(yy, { title: o.text("invocationDetails"), description: o.text("invocationDetailsDescription"), closeLabel: o.text("close"), children: /* @__PURE__ */ h.jsx(xy, { values: [
    [o.text("invocationId"), l.invocationId],
    [o.text("requestId"), l.requestId],
    ...c === "tenant" ? [[o.text("userId"), l.userId ?? ""]] : [],
    [o.text("route"), l.routeKey],
    [o.text("provider"), l.provider],
    [o.text("providerModel"), l.providerModel],
    [o.text("protocol"), l.protocol],
    [o.text("outcome"), l.outcome],
    [o.text("reachedProvider"), o.text(l.reachedProvider ? "yes" : "no")],
    [o.text("usageSource"), l.usageSource],
    [o.text("usageTrusted"), o.text(l.usageTrusted ? "trusted" : "untrusted")],
    [o.text("inputTokens"), o.number(l.tokens.input)],
    [o.text("outputTokens"), o.number(l.tokens.output)],
    [o.text("cacheReadTokens"), o.number(l.tokens.cacheRead)],
    [o.text("cacheWriteTokens"), o.number(l.tokens.cacheWrite)],
    [o.text("chargedCredits"), o.number(l.chargedCreditUnits)],
    ...c === "tenant" ? [[o.text("providerCostMicros"), o.number(l.providerCostMicros ?? 0)]] : [],
    [o.text("occurredAt"), o.dateTime(l.occurredAtMs)],
    [o.text("recordedAt"), o.dateTime(l.recordedAtMs)]
  ] }) }) : null });
}
function B_({ value: l, onOpenChange: i, t: o }) {
  return /* @__PURE__ */ h.jsx($r, { open: !!l, onOpenChange: i, children: l ? /* @__PURE__ */ h.jsx(yy, { title: o.text("ledgerDetails"), description: o.text("ledgerDetailsDescription"), closeLabel: o.text("close"), children: /* @__PURE__ */ h.jsx(xy, { values: [
    [o.text("entryId"), l.entryId],
    [o.text("accountId"), l.accountId],
    [o.text("referenceId"), l.referenceId],
    [o.text("entryType"), l.entryType],
    [o.text("creditDelta"), o.signedNumber(l.creditDeltaUnits)],
    [o.text("consumedAfter"), o.number(l.consumedAfterUnits)],
    [o.text("remainingAfter"), o.number(l.remainingAfterUnits)],
    [o.text("createdAt"), o.dateTime(l.createdAtMs)]
  ] }) }) : null });
}
function xy({ values: l }) {
  return /* @__PURE__ */ h.jsx("dl", { className: "pu-detail-list", children: l.map(([i, o]) => /* @__PURE__ */ h.jsxs("div", { children: [
    /* @__PURE__ */ h.jsx("dt", { children: i }),
    /* @__PURE__ */ h.jsx("dd", { children: o })
  ] }, i)) });
}
function Yr({ kind: l, message: i, action: o, onAction: c }) {
  return /* @__PURE__ */ h.jsxs("div", { className: `pu-state pu-state--${l}`, role: l === "error" || l === "denied" ? "alert" : "status", children: [
    /* @__PURE__ */ h.jsx("p", { children: i }),
    o && c ? /* @__PURE__ */ h.jsx(xt, { onClick: c, children: o }) : null
  ] });
}
function Bv(l) {
  const i = Date.now();
  return { fromMs: i - l * 24 * 60 * 60 * 1e3, toMs: i };
}
function q_(l) {
  return l.tokens.input + l.tokens.output + l.tokens.cacheRead + l.tokens.cacheWrite;
}
function G_(l) {
  const i = l.toLowerCase();
  return i.includes("success") || i.includes("complete") ? "success" : i.includes("fail") || i.includes("error") || i.includes("reject") ? "danger" : i.includes("cancel") || i.includes("limit") ? "warning" : "neutral";
}
function Ps(l) {
  return l instanceof _t ? l : new _t(0, "request_failed");
}
function Xr(l, i) {
  return i.status === 401 || i.status === 403 || i.code === "permission_denied" || i.code === "auth.permission_denied" || i.code === "auth.password_change_required" ? l.text("permissionDenied") : i.status === 400 || i.code === "invalid_query" || i.code === "invalid_request" ? l.text("invalidQuery") : i.code === "invalid_response" || i.code === "response_too_large" ? l.text("invalidResponse") : i.status === 0 || i.status >= 500 || i.code === "identity_unavailable" || i.code === "unavailable" ? l.text("unavailable") : l.text("requestFailed");
}
const qv = /^[A-Za-z0-9][A-Za-z0-9_.:/-]{0,255}$/;
function Y_({ host: l }) {
  const i = _.useMemo(() => Sy(l.locale), [l.locale]), o = _.useMemo(() => new Nb(l), [l]), [c, s] = _.useState({ loading: !0, items: [] }), [d, m] = _.useState(0), [p, y] = _.useState(0), [b, E] = _.useState([void 0]), [v, x] = _.useState(""), [R, j] = _.useState("all"), [N, V] = _.useState("all"), [q, K] = _.useState(!1), [G, W] = _.useState(), [U, Q] = _.useState(), [Y, $] = _.useState(""), se = _.useRef(null), be = _.useRef(null), Ee = _.useRef(null), ce = l.hasCapability(uf.policyManage), Ke = l.hasCapability(uf.creditAdjust);
  _.useEffect(() => {
    if (!ce) return;
    const B = new AbortController();
    return s((J) => ({ ...J, loading: !0, error: void 0 })), o.policies(b[p], B.signal).then(
      (J) => s({ loading: !1, items: J.items, nextCursor: J.nextCursor }),
      (J) => {
        B.signal.aborted || s((fe) => ({ ...fe, loading: !1, error: Gf(J) }));
      }
    ), () => B.abort();
  }, [d, ce, o, b, p]);
  const Ge = _.useMemo(() => {
    const B = v.trim().toLowerCase();
    return c.items.filter(
      (J) => {
        var fe;
        return (R === "all" || J.status === R) && (N === "all" || J.scopeType === N) && (B === "" || J.policyId.toLowerCase().includes(B) || ((fe = J.subjectId) == null ? void 0 : fe.toLowerCase().includes(B)));
      }
    );
  }, [N, v, c.items, R]), Ne = _.useMemo(() => [
    { accessorKey: "policyId", header: i.text("policyId"), cell: ({ row: B }) => /* @__PURE__ */ h.jsx("code", { children: B.original.policyId }) },
    { id: "scope", header: i.text("scope"), cell: ({ row: B }) => /* @__PURE__ */ h.jsxs("span", { className: "pu-primary-cell", children: [
      /* @__PURE__ */ h.jsx("strong", { children: i.text(B.original.scopeType === "tenant" ? "scopeTenant" : "scopeUser") }),
      B.original.subjectId ? /* @__PURE__ */ h.jsx("small", { children: B.original.subjectId }) : null
    ] }) },
    { id: "period", header: i.text("period"), cell: ({ row: B }) => i.text(B.original.period === "daily" ? "periodDaily" : "periodMonthly") },
    { accessorKey: "baseCreditUnits", header: i.text("baseCredits"), cell: ({ row: B }) => i.number(B.original.baseCreditUnits) },
    { id: "status", header: i.text("status"), cell: ({ row: B }) => /* @__PURE__ */ h.jsx(Gr, { tone: B.original.status === "active" ? "success" : "neutral", children: i.text(B.original.status === "active" ? "statusActive" : "statusDisabled") }) },
    { accessorKey: "revision", header: i.text("revision") },
    { id: "actions", header: i.text("actions"), cell: ({ row: B }) => /* @__PURE__ */ h.jsxs("div", { className: "pu-row-actions", children: [
      /* @__PURE__ */ h.jsxs(xt, { variant: "ghost", onClick: (J) => {
        be.current = J.currentTarget, W(B.original);
      }, children: [
        /* @__PURE__ */ h.jsx(Rb, { "aria-hidden": "true", size: 14 }),
        i.text("editPolicy")
      ] }),
      Ke && B.original.status === "active" ? /* @__PURE__ */ h.jsxs(xt, { variant: "ghost", onClick: (J) => {
        Ee.current = J.currentTarget, Q(B.original);
      }, children: [
        /* @__PURE__ */ h.jsx(Ab, { "aria-hidden": "true", size: 14 }),
        i.text("adjustCredits")
      ] }) : null
    ] }) }
  ], [Ke, i]), F = Df({ data: Ge, columns: Ne, getCoreRowModel: Rf() });
  if (!ce) return /* @__PURE__ */ h.jsx("main", { className: "pu-page", children: /* @__PURE__ */ h.jsx("div", { className: "pu-state pu-state--denied", role: "alert", children: /* @__PURE__ */ h.jsx("p", { children: i.text("permissionDenied") }) }) });
  function I(B) {
    $(B), y(0), E([void 0]), m((J) => J + 1);
  }
  return /* @__PURE__ */ h.jsxs("main", { className: "pu-page", children: [
    /* @__PURE__ */ h.jsxs("header", { className: "pu-page-header", children: [
      /* @__PURE__ */ h.jsxs("div", { children: [
        /* @__PURE__ */ h.jsx("p", { className: "pu-eyebrow", children: i.text("moduleEyebrow") }),
        /* @__PURE__ */ h.jsx("h1", { children: i.text("policyTitle") }),
        /* @__PURE__ */ h.jsx("p", { className: "pu-page-description", children: i.text("policyDescription") })
      ] }),
      /* @__PURE__ */ h.jsxs(xt, { ref: se, variant: "primary", onClick: () => K(!0), children: [
        /* @__PURE__ */ h.jsx(Db, { "aria-hidden": "true", size: 16 }),
        i.text("createPolicy")
      ] })
    ] }),
    /* @__PURE__ */ h.jsx("div", { className: "pu-authority", children: /* @__PURE__ */ h.jsx("span", { children: i.text("policyBoundary") }) }),
    Y ? /* @__PURE__ */ h.jsx("div", { className: "pu-notice", role: "status", children: Y }) : null,
    /* @__PURE__ */ h.jsxs("section", { className: "pu-workspace", "aria-label": i.text("policyTitle"), children: [
      /* @__PURE__ */ h.jsxs("div", { className: "pu-policy-toolbar", children: [
        /* @__PURE__ */ h.jsxs("label", { children: [
          /* @__PURE__ */ h.jsx("span", { className: "pu-sr-only", children: i.text("searchPolicies") }),
          /* @__PURE__ */ h.jsx("input", { value: v, onChange: (B) => x(B.target.value), placeholder: i.text("searchPolicies") })
        ] }),
        /* @__PURE__ */ h.jsxs(Za, { "aria-label": i.text("status"), value: R, onChange: (B) => j(B.target.value), children: [
          /* @__PURE__ */ h.jsx("option", { value: "all", children: i.text("allStatuses") }),
          /* @__PURE__ */ h.jsx("option", { value: "active", children: i.text("statusActive") }),
          /* @__PURE__ */ h.jsx("option", { value: "disabled", children: i.text("statusDisabled") })
        ] }),
        /* @__PURE__ */ h.jsxs(Za, { "aria-label": i.text("scope"), value: N, onChange: (B) => V(B.target.value), children: [
          /* @__PURE__ */ h.jsx("option", { value: "all", children: i.text("allScopes") }),
          /* @__PURE__ */ h.jsx("option", { value: "tenant", children: i.text("scopeTenant") }),
          /* @__PURE__ */ h.jsx("option", { value: "user", children: i.text("scopeUser") })
        ] }),
        /* @__PURE__ */ h.jsxs(xt, { onClick: () => m((B) => B + 1), disabled: c.loading, children: [
          /* @__PURE__ */ h.jsx(wb, { "aria-hidden": "true", size: 15 }),
          i.text("refresh")
        ] })
      ] }),
      /* @__PURE__ */ h.jsxs("div", { className: "pu-table-boundary", "aria-busy": c.loading, children: [
        /* @__PURE__ */ h.jsxs("table", { className: "pu-table", children: [
          /* @__PURE__ */ h.jsx("thead", { children: F.getHeaderGroups().map((B) => /* @__PURE__ */ h.jsx("tr", { children: B.headers.map((J) => /* @__PURE__ */ h.jsx("th", { children: Br(J.column.columnDef.header, J.getContext()) }, J.id)) }, B.id)) }),
          /* @__PURE__ */ h.jsxs("tbody", { children: [
            c.error && c.items.length === 0 ? /* @__PURE__ */ h.jsx("tr", { children: /* @__PURE__ */ h.jsx("td", { colSpan: Ne.length, children: /* @__PURE__ */ h.jsxs("div", { className: "pu-state pu-state--error", role: "alert", children: [
              /* @__PURE__ */ h.jsx("p", { children: i.text("policyLoadFailed") }),
              /* @__PURE__ */ h.jsx(xt, { onClick: () => m((B) => B + 1), children: i.text("retry") })
            ] }) }) }) : null,
            !c.loading && !c.error && Ge.length === 0 ? /* @__PURE__ */ h.jsx("tr", { children: /* @__PURE__ */ h.jsx("td", { colSpan: Ne.length, children: /* @__PURE__ */ h.jsx("div", { className: "pu-state pu-state--empty", children: /* @__PURE__ */ h.jsx("p", { children: i.text("emptyPolicies") }) }) }) }) : null,
            F.getRowModel().rows.map((B) => /* @__PURE__ */ h.jsx("tr", { children: B.getVisibleCells().map((J) => /* @__PURE__ */ h.jsx("td", { children: Br(J.column.columnDef.cell, J.getContext()) }, J.id)) }, B.id))
          ] })
        ] }),
        c.loading ? /* @__PURE__ */ h.jsx("div", { className: "pu-table-loading", role: "status", children: i.text("loading") }) : null
      ] }),
      /* @__PURE__ */ h.jsxs("div", { className: "pu-pagination", children: [
        /* @__PURE__ */ h.jsx("span", { children: i.text("pageNumber", { page: p + 1 }) }),
        /* @__PURE__ */ h.jsxs("div", { children: [
          /* @__PURE__ */ h.jsx(xt, { disabled: p === 0 || c.loading, onClick: () => y((B) => Math.max(0, B - 1)), children: i.text("previous") }),
          /* @__PURE__ */ h.jsx(xt, { disabled: !c.nextCursor || c.loading, onClick: () => {
            if (!c.nextCursor) return;
            const B = p + 1;
            E((J) => {
              const fe = J.slice(0, B);
              return fe[B] = c.nextCursor, fe;
            }), y(B);
          }, children: i.text("next") })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ h.jsx(Gv, { open: q, onOpenChange: K, client: o, t: i, restoreFocusRef: se, onComplete: () => I(i.text("policySaved")) }),
    /* @__PURE__ */ h.jsx(Gv, { open: !!G, onOpenChange: (B) => {
      B || W(void 0);
    }, client: o, t: i, policy: G, restoreFocusRef: be, onComplete: () => I(i.text("policySaved")) }),
    /* @__PURE__ */ h.jsx(X_, { open: !!U, onOpenChange: (B) => {
      B || Q(void 0);
    }, client: o, t: i, policy: U, restoreFocusRef: Ee, onComplete: () => I(i.text("adjustmentSaved")) })
  ] });
}
function Gv({ open: l, onOpenChange: i, client: o, t: c, policy: s, restoreFocusRef: d, onComplete: m }) {
  const [p, y] = _.useState({ policyId: "", scopeType: "tenant", subjectId: "", period: "monthly", baseCreditUnits: 0 }), [b, E] = _.useState("active"), [v, x] = _.useState({}), [R, j] = _.useState(), [N, V] = _.useState(!1), q = _.useRef(null);
  _.useEffect(() => {
    l && (y(s ? { policyId: s.policyId, scopeType: s.scopeType, subjectId: s.subjectId ?? "", period: s.period, baseCreditUnits: s.baseCreditUnits } : { policyId: "", scopeType: "tenant", subjectId: "", period: "monthly", baseCreditUnits: 0 }), E((s == null ? void 0 : s.status) ?? "active"), x({}), j(void 0), V(!1));
  }, [l, s]);
  async function K(G) {
    G.preventDefault();
    const W = Q_(p, c);
    if (x(W), Object.keys(W).length > 0) {
      queueMicrotask(() => {
        var U;
        return (U = q.current) == null ? void 0 : U.focus();
      });
      return;
    }
    V(!0), j(void 0);
    try {
      s ? await o.update({ policyId: s.policyId, expectedRevision: s.revision, baseCreditUnits: p.baseCreditUnits, status: b }) : await o.create(p), i(!1), m();
    } catch (U) {
      j(Gf(U));
    } finally {
      V(!1);
    }
  }
  return /* @__PURE__ */ h.jsx($r, { open: l, onOpenChange: (G) => {
    N || i(G);
  }, children: /* @__PURE__ */ h.jsx(hy, { title: c.text(s ? "editPolicy" : "createPolicy"), description: c.text(s ? "policyEditDescription" : "policyCreateDescription"), closeLabel: c.text("close"), restoreFocusRef: d, children: /* @__PURE__ */ h.jsxs("form", { className: "pu-form", noValidate: !0, onSubmit: K, children: [
    /* @__PURE__ */ h.jsx(_y, { ref: q, errors: v, failure: R, t: c }),
    /* @__PURE__ */ h.jsxs("label", { children: [
      c.text("policyId"),
      /* @__PURE__ */ h.jsx("input", { name: "policyId", disabled: !!s, autoFocus: !s, value: p.policyId, onChange: (G) => y({ ...p, policyId: G.target.value }) }),
      v.policyId ? /* @__PURE__ */ h.jsx("small", { className: "pu-field-error", children: v.policyId }) : null
    ] }),
    /* @__PURE__ */ h.jsxs("div", { className: "pu-form-grid", children: [
      /* @__PURE__ */ h.jsxs("label", { children: [
        c.text("scope"),
        /* @__PURE__ */ h.jsxs(Za, { disabled: !!s, value: p.scopeType, onChange: (G) => y({ ...p, scopeType: G.target.value, subjectId: "" }), children: [
          /* @__PURE__ */ h.jsx("option", { value: "tenant", children: c.text("scopeTenant") }),
          /* @__PURE__ */ h.jsx("option", { value: "user", children: c.text("scopeUser") })
        ] })
      ] }),
      /* @__PURE__ */ h.jsxs("label", { children: [
        c.text("period"),
        /* @__PURE__ */ h.jsxs(Za, { disabled: !!s, value: p.period, onChange: (G) => y({ ...p, period: G.target.value }), children: [
          /* @__PURE__ */ h.jsx("option", { value: "daily", children: c.text("periodDaily") }),
          /* @__PURE__ */ h.jsx("option", { value: "monthly", children: c.text("periodMonthly") })
        ] })
      ] })
    ] }),
    p.scopeType === "user" ? /* @__PURE__ */ h.jsxs("label", { children: [
      c.text("subjectId"),
      /* @__PURE__ */ h.jsx("input", { disabled: !!s, value: p.subjectId, onChange: (G) => y({ ...p, subjectId: G.target.value }) }),
      v.subjectId ? /* @__PURE__ */ h.jsx("small", { className: "pu-field-error", children: v.subjectId }) : null
    ] }) : null,
    /* @__PURE__ */ h.jsxs("label", { children: [
      c.text("baseCredits"),
      /* @__PURE__ */ h.jsx("input", { inputMode: "numeric", value: p.baseCreditUnits || "", onChange: (G) => y({ ...p, baseCreditUnits: Number(G.target.value) }) }),
      v.baseCreditUnits ? /* @__PURE__ */ h.jsx("small", { className: "pu-field-error", children: v.baseCreditUnits }) : null
    ] }),
    s ? /* @__PURE__ */ h.jsxs("label", { children: [
      c.text("status"),
      /* @__PURE__ */ h.jsxs(Za, { value: b, onChange: (G) => E(G.target.value), children: [
        /* @__PURE__ */ h.jsx("option", { value: "active", children: c.text("statusActive") }),
        /* @__PURE__ */ h.jsx("option", { value: "disabled", children: c.text("statusDisabled") })
      ] })
    ] }) : null,
    /* @__PURE__ */ h.jsxs("div", { className: "pu-modal-actions", children: [
      /* @__PURE__ */ h.jsx(xt, { type: "button", onClick: () => i(!1), disabled: N, children: c.text("cancel") }),
      /* @__PURE__ */ h.jsx(xt, { variant: "primary", type: "submit", disabled: N, children: c.text(N ? "submitting" : s ? "save" : "create") })
    ] })
  ] }) }) });
}
function X_({ open: l, onOpenChange: i, client: o, t: c, policy: s, restoreFocusRef: d, onComplete: m }) {
  const [p, y] = _.useState(0), [b, E] = _.useState(""), [v, x] = _.useState(""), [R, j] = _.useState({}), [N, V] = _.useState(), [q, K] = _.useState(!1), G = _.useRef(null);
  _.useEffect(() => {
    l && (y(0), E(""), x(Z_()), j({}), V(void 0), K(!1));
  }, [l]);
  async function W(U) {
    U.preventDefault();
    const Q = {};
    if ((!Number.isSafeInteger(p) || p === 0) && (Q.delta = c.text("nonZeroDelta")), (b.trim() !== b || b.length === 0 || b.length > 256 || /[<>\u0000-\u001f\u007f]/.test(b)) && (Q.reason = c.text("plainTextReason")), j(Q), Object.keys(Q).length > 0) {
      queueMicrotask(() => {
        var Y;
        return (Y = G.current) == null ? void 0 : Y.focus();
      });
      return;
    }
    if (s) {
      K(!0), V(void 0);
      try {
        await o.adjust({ adjustmentId: v, policyId: s.policyId, creditDeltaUnits: p, reason: b }), i(!1), m();
      } catch (Y) {
        V(Gf(Y));
      } finally {
        K(!1);
      }
    }
  }
  return /* @__PURE__ */ h.jsx($r, { open: l, onOpenChange: (U) => {
    q || i(U);
  }, children: /* @__PURE__ */ h.jsx(hy, { title: c.text("adjustCredits"), description: c.text("adjustDescription"), closeLabel: c.text("close"), restoreFocusRef: d, children: /* @__PURE__ */ h.jsxs("form", { className: "pu-form", noValidate: !0, onSubmit: W, children: [
    /* @__PURE__ */ h.jsxs("div", { className: "pu-context-row", children: [
      /* @__PURE__ */ h.jsx("code", { children: s == null ? void 0 : s.policyId }),
      /* @__PURE__ */ h.jsx("span", { children: c.text("currentPeriodOnly") })
    ] }),
    /* @__PURE__ */ h.jsx(_y, { ref: G, errors: R, failure: N, t: c }),
    /* @__PURE__ */ h.jsxs("label", { children: [
      c.text("creditDelta"),
      /* @__PURE__ */ h.jsx("input", { autoFocus: !0, inputMode: "numeric", value: p || "", onChange: (U) => y(Number(U.target.value)) }),
      R.delta ? /* @__PURE__ */ h.jsx("small", { className: "pu-field-error", children: R.delta }) : null
    ] }),
    /* @__PURE__ */ h.jsxs("label", { children: [
      c.text("adjustmentReason"),
      /* @__PURE__ */ h.jsx("textarea", { rows: 4, value: b, onChange: (U) => E(U.target.value) }),
      R.reason ? /* @__PURE__ */ h.jsx("small", { className: "pu-field-error", children: R.reason }) : null
    ] }),
    /* @__PURE__ */ h.jsxs("div", { className: "pu-modal-actions", children: [
      /* @__PURE__ */ h.jsx(xt, { type: "button", onClick: () => i(!1), disabled: q, children: c.text("cancel") }),
      /* @__PURE__ */ h.jsx(xt, { variant: "primary", type: "submit", disabled: q, children: c.text(q ? "submitting" : "applyAdjustment") })
    ] })
  ] }) }) });
}
const _y = _f.forwardRef(function({ errors: i, failure: o, t: c }, s) {
  const d = Object.values(i);
  return !o && d.length === 0 ? null : /* @__PURE__ */ h.jsxs("div", { className: "pu-form-errors", role: "alert", tabIndex: -1, ref: s, children: [
    /* @__PURE__ */ h.jsx("strong", { children: c.text("formProblem") }),
    /* @__PURE__ */ h.jsxs("ul", { children: [
      o ? /* @__PURE__ */ h.jsx("li", { children: I_(c, o) }) : null,
      d.map((m) => /* @__PURE__ */ h.jsx("li", { children: m }, m))
    ] })
  ] });
});
function Q_(l, i) {
  const o = {};
  return qv.test(l.policyId) || (o.policyId = l.policyId ? i.text("identifierInvalid") : i.text("fieldRequired")), l.scopeType === "user" && !qv.test(l.subjectId) && (o.subjectId = l.subjectId ? i.text("identifierInvalid") : i.text("fieldRequired")), (!Number.isSafeInteger(l.baseCreditUnits) || l.baseCreditUnits < 1) && (o.baseCreditUnits = i.text("positiveCredits")), o;
}
function Z_() {
  const l = new Uint8Array(16);
  return crypto.getRandomValues(l), `adjustment-${Array.from(l, (i) => i.toString(16).padStart(2, "0")).join("")}`;
}
function Gf(l) {
  return l instanceof _t ? l : new _t(0, "request_failed");
}
function I_(l, i) {
  return i.status === 409 ? l.text("conflictMessage") : i.status === 429 ? l.text("rateLimitMessage") : i.status === 401 || i.status === 403 ? l.text("permissionDenied") : i.code === "identity_unavailable" || i.code === "rate_limit_unavailable" ? l.text("identityUnavailable") : l.text("unavailable");
}
const Qr = "praxis-llm-usage-module-v0.2.0";
let Ia = 0;
function Cy(l, i, o) {
  if (!(l instanceof HTMLElement)) throw new TypeError("Praxis Usage mount container is invalid");
  if (ah(i), !i.hasCapability(lh[o])) throw new TypeError("Praxis Usage capability is missing");
  Ey(), Ia += 1;
  const c = Qv.createRoot(l);
  c.render(/* @__PURE__ */ h.jsx(j_, { host: i, scope: o }));
  let s = !0;
  return {
    unmount() {
      var d;
      s && (s = !1, c.unmount(), Ia -= 1, Ia === 0 && ((d = document.querySelector(`style[data-praxis-module="${Qr}"]`)) == null || d.remove()));
    }
  };
}
function F_(l, i) {
  return Cy(l, i, "own");
}
function K_(l, i) {
  return Cy(l, i, "tenant");
}
function $_(l, i) {
  if (!(l instanceof HTMLElement)) throw new TypeError("Praxis Usage mount container is invalid");
  if (ah(i), !i.hasCapability(uf.policyManage)) throw new TypeError("Praxis Usage policy capability is missing");
  Ey(), Ia += 1;
  const o = Qv.createRoot(l);
  o.render(/* @__PURE__ */ h.jsx(Y_, { host: i }));
  let c = !0;
  return {
    unmount() {
      var s;
      c && (c = !1, o.unmount(), Ia -= 1, Ia === 0 && ((s = document.querySelector(`style[data-praxis-module="${Qr}"]`)) == null || s.remove()));
    }
  };
}
function Ey() {
  if (document.querySelector(`style[data-praxis-module="${Qr}"]`)) return;
  const l = document.createElement("style");
  l.dataset.praxisModule = Qr, l.textContent = M1, document.head.append(l);
}
var Yv;
(Yv = window.__PRAXIS_CONSOLE_SOURCE_MODULE_REGISTRY_V1__) == null || Yv.register({
  moduleKey: "praxis-llm-usage",
  ownerService: "praxis-llm-usage",
  version: "0.2.0",
  exports: { mountPraxisUsageOwnModule: F_, mountPraxisUsageTenantModule: K_, mountPraxisUsagePolicyModule: $_ }
});
export {
  F_ as mountPraxisUsageOwnModule,
  $_ as mountPraxisUsagePolicyModule,
  K_ as mountPraxisUsageTenantModule
};
