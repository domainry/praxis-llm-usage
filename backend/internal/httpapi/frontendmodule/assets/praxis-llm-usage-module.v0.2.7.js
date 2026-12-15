var ny = (n) => {
  throw TypeError(n);
};
var ly = (n, a, o) => a.has(n) || ny("Cannot " + o);
var wt = (n, a, o) => (ly(n, a, "read from private field"), o ? o.call(n) : a.get(n)), iy = (n, a, o) => a.has(n) ? ny("Cannot add the same private member more than once") : a instanceof WeakSet ? a.add(n) : a.set(n, o), Xf = (n, a, o, r) => (ly(n, a, "write to private field"), r ? r.call(n, o) : a.set(n, o), o);
function h1(n, a) {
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
function v1(n) {
  return n && n.__esModule && Object.prototype.hasOwnProperty.call(n, "default") ? n.default : n;
}
var $f = { exports: {} }, jo = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ay;
function y1() {
  if (ay) return jo;
  ay = 1;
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
  return jo.Fragment = a, jo.jsx = o, jo.jsxs = o, jo;
}
var oy;
function x1() {
  return oy || (oy = 1, $f.exports = y1()), $f.exports;
}
var S = x1(), Qf = { exports: {} }, Uo = {}, Zf = { exports: {} }, Kf = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ry;
function b1() {
  return ry || (ry = 1, (function(n) {
    function a(X, J) {
      var Z = X.length;
      X.push(J);
      e: for (; 0 < Z; ) {
        var oe = Z - 1 >>> 1, $ = X[oe];
        if (0 < s($, J))
          X[oe] = J, X[Z] = $, Z = oe;
        else break e;
      }
    }
    function o(X) {
      return X.length === 0 ? null : X[0];
    }
    function r(X) {
      if (X.length === 0) return null;
      var J = X[0], Z = X.pop();
      if (Z !== J) {
        X[0] = Z;
        e: for (var oe = 0, $ = X.length, ue = $ >>> 1; oe < ue; ) {
          var he = 2 * (oe + 1) - 1, Ue = X[he], D = he + 1, B = X[D];
          if (0 > s(Ue, Z))
            D < $ && 0 > s(B, Ue) ? (X[oe] = B, X[D] = Z, oe = D) : (X[oe] = Ue, X[he] = Z, oe = he);
          else if (D < $ && 0 > s(B, Z))
            X[oe] = B, X[D] = Z, oe = D;
          else break e;
        }
      }
      return J;
    }
    function s(X, J) {
      var Z = X.sortIndex - J.sortIndex;
      return Z !== 0 ? Z : X.id - J.id;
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
    var m = [], v = [], C = 1, h = null, x = 3, w = !1, _ = !1, E = !1, R = !1, O = typeof setTimeout == "function" ? setTimeout : null, V = typeof clearTimeout == "function" ? clearTimeout : null, z = typeof setImmediate < "u" ? setImmediate : null;
    function M(X) {
      for (var J = o(v); J !== null; ) {
        if (J.callback === null) r(v);
        else if (J.startTime <= X)
          r(v), J.sortIndex = J.expirationTime, a(m, J);
        else break;
        J = o(v);
      }
    }
    function N(X) {
      if (E = !1, M(X), !_)
        if (o(m) !== null)
          _ = !0, H || (H = !0, ie());
        else {
          var J = o(v);
          J !== null && pe(N, J.startTime - X);
        }
    }
    var H = !1, I = -1, Y = 5, K = -1;
    function W() {
      return R ? !0 : !(n.unstable_now() - K < Y);
    }
    function ae() {
      if (R = !1, H) {
        var X = n.unstable_now();
        K = X;
        var J = !0;
        try {
          e: {
            _ = !1, E && (E = !1, V(I), I = -1), w = !0;
            var Z = x;
            try {
              t: {
                for (M(X), h = o(m); h !== null && !(h.expirationTime > X && W()); ) {
                  var oe = h.callback;
                  if (typeof oe == "function") {
                    h.callback = null, x = h.priorityLevel;
                    var $ = oe(
                      h.expirationTime <= X
                    );
                    if (X = n.unstable_now(), typeof $ == "function") {
                      h.callback = $, M(X), J = !0;
                      break t;
                    }
                    h === o(m) && r(m), M(X);
                  } else r(m);
                  h = o(m);
                }
                if (h !== null) J = !0;
                else {
                  var ue = o(v);
                  ue !== null && pe(
                    N,
                    ue.startTime - X
                  ), J = !1;
                }
              }
              break e;
            } finally {
              h = null, x = Z, w = !1;
            }
            J = void 0;
          }
        } finally {
          J ? ie() : H = !1;
        }
      }
    }
    var ie;
    if (typeof z == "function")
      ie = function() {
        z(ae);
      };
    else if (typeof MessageChannel < "u") {
      var fe = new MessageChannel(), de = fe.port2;
      fe.port1.onmessage = ae, ie = function() {
        de.postMessage(null);
      };
    } else
      ie = function() {
        O(ae, 0);
      };
    function pe(X, J) {
      I = O(function() {
        X(n.unstable_now());
      }, J);
    }
    n.unstable_IdlePriority = 5, n.unstable_ImmediatePriority = 1, n.unstable_LowPriority = 4, n.unstable_NormalPriority = 3, n.unstable_Profiling = null, n.unstable_UserBlockingPriority = 2, n.unstable_cancelCallback = function(X) {
      X.callback = null;
    }, n.unstable_forceFrameRate = function(X) {
      0 > X || 125 < X ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : Y = 0 < X ? Math.floor(1e3 / X) : 5;
    }, n.unstable_getCurrentPriorityLevel = function() {
      return x;
    }, n.unstable_next = function(X) {
      switch (x) {
        case 1:
        case 2:
        case 3:
          var J = 3;
          break;
        default:
          J = x;
      }
      var Z = x;
      x = J;
      try {
        return X();
      } finally {
        x = Z;
      }
    }, n.unstable_requestPaint = function() {
      R = !0;
    }, n.unstable_runWithPriority = function(X, J) {
      switch (X) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          X = 3;
      }
      var Z = x;
      x = X;
      try {
        return J();
      } finally {
        x = Z;
      }
    }, n.unstable_scheduleCallback = function(X, J, Z) {
      var oe = n.unstable_now();
      switch (typeof Z == "object" && Z !== null ? (Z = Z.delay, Z = typeof Z == "number" && 0 < Z ? oe + Z : oe) : Z = oe, X) {
        case 1:
          var $ = -1;
          break;
        case 2:
          $ = 250;
          break;
        case 5:
          $ = 1073741823;
          break;
        case 4:
          $ = 1e4;
          break;
        default:
          $ = 5e3;
      }
      return $ = Z + $, X = {
        id: C++,
        callback: J,
        priorityLevel: X,
        startTime: Z,
        expirationTime: $,
        sortIndex: -1
      }, Z > oe ? (X.sortIndex = Z, a(v, X), o(m) === null && X === o(v) && (E ? (V(I), I = -1) : E = !0, pe(N, Z - oe))) : (X.sortIndex = $, a(m, X), _ || w || (_ = !0, H || (H = !0, ie()))), X;
    }, n.unstable_shouldYield = W, n.unstable_wrapCallback = function(X) {
      var J = x;
      return function() {
        var Z = x;
        x = J;
        try {
          return X.apply(this, arguments);
        } finally {
          x = Z;
        }
      };
    };
  })(Kf)), Kf;
}
var uy;
function S1() {
  return uy || (uy = 1, Zf.exports = b1()), Zf.exports;
}
var Jf = { exports: {} }, be = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var cy;
function C1() {
  if (cy) return be;
  cy = 1;
  var n = Symbol.for("react.transitional.element"), a = Symbol.for("react.portal"), o = Symbol.for("react.fragment"), r = Symbol.for("react.strict_mode"), s = Symbol.for("react.profiler"), f = Symbol.for("react.consumer"), d = Symbol.for("react.context"), p = Symbol.for("react.forward_ref"), m = Symbol.for("react.suspense"), v = Symbol.for("react.memo"), C = Symbol.for("react.lazy"), h = Symbol.for("react.activity"), x = Symbol.for("react.view_transition"), w = Symbol.iterator;
  function _(D) {
    return D === null || typeof D != "object" ? null : (D = w && D[w] || D["@@iterator"], typeof D == "function" ? D : null);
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
  function V(D, B, Q) {
    this.props = D, this.context = B, this.refs = O, this.updater = Q || E;
  }
  V.prototype.isReactComponent = {}, V.prototype.setState = function(D, B) {
    if (typeof D != "object" && typeof D != "function" && D != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, D, B, "setState");
  }, V.prototype.forceUpdate = function(D) {
    this.updater.enqueueForceUpdate(this, D, "forceUpdate");
  };
  function z() {
  }
  z.prototype = V.prototype;
  function M(D, B, Q) {
    this.props = D, this.context = B, this.refs = O, this.updater = Q || E;
  }
  var N = M.prototype = new z();
  N.constructor = M, R(N, V.prototype), N.isPureReactComponent = !0;
  var H = Array.isArray;
  function I() {
  }
  var Y = { H: null, A: null, T: null, S: null }, K = Object.prototype.hasOwnProperty;
  function W(D, B, Q) {
    var ee = Q.ref;
    return {
      $$typeof: n,
      type: D,
      key: B,
      ref: ee !== void 0 ? ee : null,
      props: Q
    };
  }
  function ae(D, B) {
    return W(D.type, B, D.props);
  }
  function ie(D) {
    return typeof D == "object" && D !== null && D.$$typeof === n;
  }
  function fe(D) {
    var B = { "=": "=0", ":": "=2" };
    return "$" + D.replace(/[=:]/g, function(Q) {
      return B[Q];
    });
  }
  var de = /\/+/g;
  function pe(D, B) {
    return typeof D == "object" && D !== null && D.key != null ? fe("" + D.key) : B.toString(36);
  }
  function X(D) {
    switch (D.status) {
      case "fulfilled":
        return D.value;
      case "rejected":
        throw D.reason;
      default:
        switch (typeof D.status == "string" ? D.then(I, I) : (D.status = "pending", D.then(
          function(B) {
            D.status === "pending" && (D.status = "fulfilled", D.value = B);
          },
          function(B) {
            D.status === "pending" && (D.status = "rejected", D.reason = B);
          }
        )), D.status) {
          case "fulfilled":
            return D.value;
          case "rejected":
            throw D.reason;
        }
    }
    throw D;
  }
  function J(D, B, Q, ee, Se) {
    var xe = typeof D;
    (xe === "undefined" || xe === "boolean") && (D = null);
    var le = !1;
    if (D === null) le = !0;
    else
      switch (xe) {
        case "bigint":
        case "string":
        case "number":
          le = !0;
          break;
        case "object":
          switch (D.$$typeof) {
            case n:
            case a:
              le = !0;
              break;
            case C:
              return le = D._init, J(
                le(D._payload),
                B,
                Q,
                ee,
                Se
              );
          }
      }
    if (le)
      return Se = Se(D), le = ee === "" ? "." + pe(D, 0) : ee, H(Se) ? (Q = "", le != null && (Q = le.replace(de, "$&/") + "/"), J(Se, B, Q, "", function(Ce) {
        return Ce;
      })) : Se != null && (ie(Se) && (Se = ae(
        Se,
        Q + (Se.key == null || D && D.key === Se.key ? "" : ("" + Se.key).replace(
          de,
          "$&/"
        ) + "/") + le
      )), B.push(Se)), 1;
    le = 0;
    var te = ee === "" ? "." : ee + ":";
    if (H(D))
      for (var re = 0; re < D.length; re++)
        ee = D[re], xe = te + pe(ee, re), le += J(
          ee,
          B,
          Q,
          xe,
          Se
        );
    else if (re = _(D), typeof re == "function")
      for (D = re.call(D), re = 0; !(ee = D.next()).done; )
        ee = ee.value, xe = te + pe(ee, re++), le += J(
          ee,
          B,
          Q,
          xe,
          Se
        );
    else if (xe === "object") {
      if (typeof D.then == "function")
        return J(
          X(D),
          B,
          Q,
          ee,
          Se
        );
      throw B = String(D), Error(
        "Objects are not valid as a React child (found: " + (B === "[object Object]" ? "object with keys {" + Object.keys(D).join(", ") + "}" : B) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return le;
  }
  function Z(D, B, Q) {
    if (D == null) return D;
    var ee = [], Se = 0;
    return J(D, ee, "", "", function(xe) {
      return B.call(Q, xe, Se++);
    }), ee;
  }
  function oe(D) {
    if (D._status === -1) {
      var B = D._result, Q = B();
      Q.then(
        function(ee) {
          (D._status === 0 || D._status === -1) && (D._status = 1, D._result = ee, Q.status === void 0 && (Q.status = "fulfilled", Q.value = ee));
        },
        function(ee) {
          (D._status === 0 || D._status === -1) && (D._status = 2, D._result = ee, Q.status === void 0 && (Q.status = "rejected", Q.reason = ee));
        }
      ), D._status === -1 && (D._status = 0, D._result = Q);
    }
    if (D._status === 1) return D._result.default;
    throw D._result;
  }
  var $ = typeof reportError == "function" ? reportError : function(D) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var B = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof D == "object" && D !== null && typeof D.message == "string" ? String(D.message) : String(D),
        error: D
      });
      if (!window.dispatchEvent(B)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", D);
      return;
    }
    console.error(D);
  };
  function ue(D) {
    var B = Y.T, Q = {};
    Q.types = B !== null ? B.types : null, Y.T = Q;
    try {
      var ee = D(), Se = Y.S;
      Se !== null && Se(Q, ee), typeof ee == "object" && ee !== null && typeof ee.then == "function" && ee.then(I, $);
    } catch (xe) {
      $(xe);
    } finally {
      B !== null && Q.types !== null && (B.types = Q.types), Y.T = B;
    }
  }
  function he(D) {
    var B = Y.T;
    if (B !== null) {
      var Q = B.types;
      Q === null ? B.types = [D] : Q.indexOf(D) === -1 && Q.push(D);
    } else ue(he.bind(null, D));
  }
  var Ue = {
    map: Z,
    forEach: function(D, B, Q) {
      Z(
        D,
        function() {
          B.apply(this, arguments);
        },
        Q
      );
    },
    count: function(D) {
      var B = 0;
      return Z(D, function() {
        B++;
      }), B;
    },
    toArray: function(D) {
      return Z(D, function(B) {
        return B;
      }) || [];
    },
    only: function(D) {
      if (!ie(D))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return D;
    }
  };
  return be.Activity = h, be.Children = Ue, be.Component = V, be.Fragment = o, be.Profiler = s, be.PureComponent = M, be.StrictMode = r, be.Suspense = m, be.ViewTransition = x, be.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = Y, be.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(D) {
      return Y.H.useMemoCache(D);
    }
  }, be.addTransitionType = he, be.cache = function(D) {
    return function() {
      return D.apply(null, arguments);
    };
  }, be.cacheSignal = function() {
    return null;
  }, be.cloneElement = function(D, B, Q) {
    if (D == null)
      throw Error(
        "The argument must be a React element, but you passed " + D + "."
      );
    var ee = R({}, D.props), Se = D.key;
    if (B != null)
      for (xe in B.key !== void 0 && (Se = "" + B.key), B)
        !K.call(B, xe) || xe === "key" || xe === "__self" || xe === "__source" || xe === "ref" && B.ref === void 0 || (ee[xe] = B[xe]);
    var xe = arguments.length - 2;
    if (xe === 1) ee.children = Q;
    else if (1 < xe) {
      for (var le = Array(xe), te = 0; te < xe; te++)
        le[te] = arguments[te + 2];
      ee.children = le;
    }
    return W(D.type, Se, ee);
  }, be.createContext = function(D) {
    return D = {
      $$typeof: d,
      _currentValue: D,
      _currentValue2: D,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, D.Provider = D, D.Consumer = {
      $$typeof: f,
      _context: D
    }, D;
  }, be.createElement = function(D, B, Q) {
    var ee, Se = {}, xe = null;
    if (B != null)
      for (ee in B.key !== void 0 && (xe = "" + B.key), B)
        K.call(B, ee) && ee !== "key" && ee !== "__self" && ee !== "__source" && (Se[ee] = B[ee]);
    var le = arguments.length - 2;
    if (le === 1) Se.children = Q;
    else if (1 < le) {
      for (var te = Array(le), re = 0; re < le; re++)
        te[re] = arguments[re + 2];
      Se.children = te;
    }
    if (D && D.defaultProps)
      for (ee in le = D.defaultProps, le)
        Se[ee] === void 0 && (Se[ee] = le[ee]);
    return W(D, xe, Se);
  }, be.createRef = function() {
    return { current: null };
  }, be.forwardRef = function(D) {
    return { $$typeof: p, render: D };
  }, be.isValidElement = ie, be.lazy = function(D) {
    return {
      $$typeof: C,
      _payload: { _status: -1, _result: D },
      _init: oe
    };
  }, be.memo = function(D, B) {
    return {
      $$typeof: v,
      type: D,
      compare: B === void 0 ? null : B
    };
  }, be.startTransition = ue, be.unstable_useCacheRefresh = function() {
    return Y.H.useCacheRefresh();
  }, be.use = function(D) {
    return Y.H.use(D);
  }, be.useActionState = function(D, B, Q) {
    return Y.H.useActionState(D, B, Q);
  }, be.useCallback = function(D, B) {
    return Y.H.useCallback(D, B);
  }, be.useContext = function(D) {
    return Y.H.useContext(D);
  }, be.useDebugValue = function() {
  }, be.useDeferredValue = function(D, B) {
    return Y.H.useDeferredValue(D, B);
  }, be.useEffect = function(D, B) {
    return Y.H.useEffect(D, B);
  }, be.useEffectEvent = function(D) {
    return Y.H.useEffectEvent(D);
  }, be.useId = function() {
    return Y.H.useId();
  }, be.useImperativeHandle = function(D, B, Q) {
    return Y.H.useImperativeHandle(D, B, Q);
  }, be.useInsertionEffect = function(D, B) {
    return Y.H.useInsertionEffect(D, B);
  }, be.useLayoutEffect = function(D, B) {
    return Y.H.useLayoutEffect(D, B);
  }, be.useMemo = function(D, B) {
    return Y.H.useMemo(D, B);
  }, be.useOptimistic = function(D, B) {
    return Y.H.useOptimistic(D, B);
  }, be.useReducer = function(D, B, Q) {
    return Y.H.useReducer(D, B, Q);
  }, be.useRef = function(D) {
    return Y.H.useRef(D);
  }, be.useState = function(D) {
    return Y.H.useState(D);
  }, be.useSyncExternalStore = function(D, B, Q) {
    return Y.H.useSyncExternalStore(
      D,
      B,
      Q
    );
  }, be.useTransition = function() {
    return Y.H.useTransition();
  }, be.version = "19.3.1", be;
}
var sy;
function Gd() {
  return sy || (sy = 1, Jf.exports = C1()), Jf.exports;
}
var Wf = { exports: {} }, _t = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var fy;
function w1() {
  if (fy) return _t;
  fy = 1;
  var n = Gd();
  function a(C) {
    var h = "https://react.dev/errors/" + C;
    if (1 < arguments.length) {
      h += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var x = 2; x < arguments.length; x++)
        h += "&args[]=" + encodeURIComponent(arguments[x]);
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
  function p(C, h, x) {
    var w = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: s,
      key: w == null ? null : w === d ? d : "" + w,
      children: C,
      containerInfo: h,
      implementation: x
    };
  }
  var m = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function v(C, h) {
    if (C === "font") return "";
    if (typeof h == "string")
      return h === "use-credentials" ? h : "";
  }
  return _t.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = r, _t.browser = function(C) {
    return { $$typeof: f, _reason: C };
  }, _t.createPortal = function(C, h) {
    var x = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!h || h.nodeType !== 1 && h.nodeType !== 9 && h.nodeType !== 11)
      throw Error(a(299));
    return p(C, h, null, x);
  }, _t.flushSync = function(C) {
    var h = m.T, x = r.p;
    try {
      if (m.T = null, r.p = 2, C) return C();
    } finally {
      m.T = h, r.p = x, r.d.f();
    }
  }, _t.preconnect = function(C, h) {
    typeof C == "string" && (h ? (h = h.crossOrigin, h = typeof h == "string" ? h === "use-credentials" ? h : "" : void 0) : h = null, r.d.C(C, h));
  }, _t.prefetchDNS = function(C) {
    typeof C == "string" && r.d.D(C);
  }, _t.preinit = function(C, h) {
    if (typeof C == "string" && h && typeof h.as == "string") {
      var x = h.as, w = v(x, h.crossOrigin), _ = typeof h.integrity == "string" ? h.integrity : void 0, E = typeof h.fetchPriority == "string" ? h.fetchPriority : void 0;
      x === "style" ? r.d.S(
        C,
        typeof h.precedence == "string" ? h.precedence : void 0,
        {
          crossOrigin: w,
          integrity: _,
          fetchPriority: E
        }
      ) : x === "script" && r.d.X(C, {
        crossOrigin: w,
        integrity: _,
        fetchPriority: E,
        nonce: typeof h.nonce == "string" ? h.nonce : void 0
      });
    }
  }, _t.preinitModule = function(C, h) {
    if (typeof C == "string")
      if (typeof h == "object" && h !== null) {
        if (h.as == null || h.as === "script") {
          var x = v(
            h.as,
            h.crossOrigin
          );
          r.d.M(C, {
            crossOrigin: x,
            integrity: typeof h.integrity == "string" ? h.integrity : void 0,
            nonce: typeof h.nonce == "string" ? h.nonce : void 0,
            fetchPriority: typeof h.fetchPriority == "string" ? h.fetchPriority : void 0
          });
        }
      } else h == null && r.d.M(C);
  }, _t.preload = function(C, h) {
    if (typeof C == "string" && typeof h == "object" && h !== null && typeof h.as == "string") {
      var x = h.as, w = v(x, h.crossOrigin);
      r.d.L(C, x, {
        crossOrigin: w,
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
  }, _t.preloadModule = function(C, h) {
    if (typeof C == "string")
      if (h) {
        var x = v(h.as, h.crossOrigin);
        r.d.m(C, {
          as: typeof h.as == "string" && h.as !== "script" ? h.as : void 0,
          crossOrigin: x,
          integrity: typeof h.integrity == "string" ? h.integrity : void 0,
          nonce: typeof h.nonce == "string" ? h.nonce : void 0,
          fetchPriority: typeof h.fetchPriority == "string" ? h.fetchPriority : void 0
        });
      } else r.d.m(C);
  }, _t.requestFormReset = function(C) {
    r.d.r(C);
  }, _t.unstable_batchedUpdates = function(C, h) {
    return C(h);
  }, _t.useFormState = function(C, h, x) {
    return m.H.useFormState(C, h, x);
  }, _t.useFormStatus = function() {
    return m.H.useHostTransitionStatus();
  }, _t.version = "19.3.1", _t;
}
var dy;
function e0() {
  if (dy) return Wf.exports;
  dy = 1;
  function n() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
      } catch (a) {
        console.error(a);
      }
  }
  return n(), Wf.exports = w1(), Wf.exports;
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
var gy;
function _1() {
  if (gy) return Uo;
  gy = 1;
  var n = S1(), a = Gd(), o = e0();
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
        for (var g = !1, b = u.child; b; ) {
          if (b === l) {
            g = !0, l = u, i = c;
            break;
          }
          if (b === i) {
            g = !0, i = u, l = c;
            break;
          }
          b = b.sibling;
        }
        if (!g) {
          for (b = c.child; b; ) {
            if (b === l) {
              g = !0, l = c, i = u;
              break;
            }
            if (b === i) {
              g = !0, i = c, l = u;
              break;
            }
            b = b.sibling;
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
  function x(e) {
    for (e = e.return; e !== null; ) {
      if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
      e = e.return;
    }
    return null;
  }
  function w(e) {
    var t = !1;
    for (e = e.return; e !== null && (e.tag === 4 && (t = !0), !(e.tag === 3 || e.tag === 5 || e.tag === 27)); )
      e = e.return;
    return t;
  }
  function _(e) {
    var t = [null, null], l = x(e);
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
  var O = null, V = null;
  function z(e, t, l) {
    return e === l ? !0 : e === t ? (O = e, !0) : !1;
  }
  function M(e, t, l) {
    return e === l ? (V = e, !1) : e === t ? (V !== null && (O = e), !0) : !1;
  }
  function N(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function H(e, t, l) {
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
  var I = Object.assign, Y = Symbol.for("react.element"), K = Symbol.for("react.transitional.element"), W = Symbol.for("react.portal"), ae = Symbol.for("react.fragment"), ie = Symbol.for("react.strict_mode"), fe = Symbol.for("react.profiler"), de = Symbol.for("react.consumer"), pe = Symbol.for("react.context"), X = Symbol.for("react.forward_ref"), J = Symbol.for("react.suspense"), Z = Symbol.for("react.suspense_list"), oe = Symbol.for("react.memo"), $ = Symbol.for("react.lazy"), ue = Symbol.for("react.activity"), he = Symbol.for("react.legacy_hidden"), Ue = Symbol.for("react.memo_cache_sentinel"), D = Symbol.for("react.view_transition"), B = Symbol.for("react.recoverable"), Q = Symbol.iterator;
  function ee(e) {
    return e === null || typeof e != "object" ? null : (e = Q && e[Q] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var Se = Symbol.for("react.client.reference");
  function xe(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === Se ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case ae:
        return "Fragment";
      case fe:
        return "Profiler";
      case ie:
        return "StrictMode";
      case J:
        return "Suspense";
      case Z:
        return "SuspenseList";
      case ue:
        return "Activity";
      case D:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case W:
          return "Portal";
        case pe:
          return e.displayName || "Context";
        case de:
          return (e._context.displayName || "Context") + ".Consumer";
        case X:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case oe:
          return t = e.displayName || null, t !== null ? t : xe(e.type) || "Memo";
        case $:
          t = e._payload, e = e._init;
          try {
            return xe(e(t));
          } catch {
          }
      }
    return null;
  }
  var le = Array.isArray, te = a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, re = o.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Ce = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Re = [], Ae = -1;
  function dt(e) {
    return { current: e };
  }
  function $e(e) {
    0 > Ae || (e.current = Re[Ae], Re[Ae] = null, Ae--);
  }
  function ze(e, t) {
    Ae++, Re[Ae] = e.current, e.current = t;
  }
  var en = dt(null), li = dt(null), Cn = dt(null), Yn = dt(null);
  function Qo(e, t) {
    switch (ze(Cn, t), ze(li, e), ze(en, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? fv(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = fv(t), e = dv(t, e);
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
    $e(en), ze(en, e);
  }
  function ji() {
    $e(en), $e(li), $e(Cn);
  }
  function dc(e) {
    var t = e.memoizedState;
    t !== null && (Sa._currentValue = t.memoizedState, ze(Yn, e)), t = en.current;
    var l = dv(t, e.type);
    t !== l && (ze(li, e), ze(en, l));
  }
  function Zo(e) {
    li.current === e && ($e(en), $e(li)), Yn.current === e && ($e(Yn), Sa._currentValue = Ce);
  }
  var gc, Ng;
  function yl(e) {
    if (gc === void 0)
      try {
        throw Error();
      } catch (l) {
        var t = l.stack.trim().match(/\n( *(at )?)/);
        gc = t && t[1] || "", Ng = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + gc + e + Ng;
  }
  var pc = !1;
  function mc(e, t) {
    if (!e || pc) return "";
    pc = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var i = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var F = function() {
                throw Error();
              };
              if (Object.defineProperty(F.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(F, []);
                } catch (ne) {
                  var j = ne;
                }
                Reflect.construct(e, [], F);
              } else {
                try {
                  F.call();
                } catch (ne) {
                  j = ne;
                }
                F = !1;
                try {
                  var q = Object.getOwnPropertyDescriptor(
                    e.prototype,
                    "props"
                  );
                  Object.defineProperty(e.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), F = !0, new e();
                } finally {
                  F && (q !== void 0 ? Object.defineProperty(e.prototype, "props", q) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (ne) {
                j = ne;
              }
              (F = e()) && typeof F.catch == "function" && F.catch(function() {
              });
            }
          } catch (ne) {
            if (ne && j && typeof ne.stack == "string")
              return [ne.stack, j.stack];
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
      var c = i.DetermineComponentFrameRoot(), g = c[0], b = c[1];
      if (g && b) {
        var T = g.split(`
`), L = b.split(`
`);
        for (u = i = 0; i < T.length && !T[i].includes("DetermineComponentFrameRoot"); )
          i++;
        for (; u < L.length && !L[u].includes(
          "DetermineComponentFrameRoot"
        ); )
          u++;
        if (i === T.length || u === L.length)
          for (i = T.length - 1, u = L.length - 1; 1 <= i && 0 <= u && T[i] !== L[u]; )
            u--;
        for (; 1 <= i && 0 <= u; i--, u--)
          if (T[i] !== L[u]) {
            if (i !== 1 || u !== 1)
              do
                if (i--, u--, 0 > u || T[i] !== L[u]) {
                  var G = `
` + T[i].replace(" at new ", " at ");
                  return e.displayName && G.includes("<anonymous>") && (G = G.replace("<anonymous>", e.displayName)), G;
                }
              while (1 <= i && 0 <= u);
            break;
          }
      }
    } finally {
      pc = !1, Error.prepareStackTrace = l;
    }
    return (l = e ? e.displayName || e.name : "") ? yl(l) : "";
  }
  function bb(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return yl(e.type);
      case 16:
        return yl("Lazy");
      case 13:
        return e.child !== t && t !== null ? yl("Suspense Fallback") : yl("Suspense");
      case 19:
        return yl("SuspenseList");
      case 0:
      case 15:
        return mc(e.type, !1);
      case 11:
        return mc(e.type.render, !1);
      case 1:
        return mc(e.type, !0);
      case 31:
        return yl("Activity");
      case 30:
        return yl("ViewTransition");
      default:
        return "";
    }
  }
  function zg(e) {
    try {
      var t = "", l = null;
      do
        t += bb(e, l), l = e, e = e.return;
      while (e);
      return t;
    } catch (i) {
      return `
Error generating stack: ` + i.message + `
` + i.stack;
    }
  }
  var hc = Object.prototype.hasOwnProperty, vc = n.unstable_scheduleCallback, yc = n.unstable_cancelCallback, Sb = n.unstable_shouldYield, Cb = n.unstable_requestPaint, Bt = n.unstable_now, wb = n.unstable_getCurrentPriorityLevel, jg = n.unstable_ImmediatePriority, Ug = n.unstable_UserBlockingPriority, Ko = n.unstable_NormalPriority, _b = n.unstable_LowPriority, Lg = n.unstable_IdlePriority, Eb = n.log, Rb = n.unstable_setDisableYieldValue, Ba = null, Pt = null;
  function xl(e) {
    if (typeof Eb == "function" && Rb(e), Pt && typeof Pt.setStrictMode == "function")
      try {
        Pt.setStrictMode(Ba, e);
      } catch {
      }
  }
  var qt = Math.clz32 ? Math.clz32 : Ab, Tb = Math.log, Ob = Math.LN2;
  function Ab(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Tb(e) / Ob | 0) | 0;
  }
  var Jo = 256, Wo = 262144, er = 4194304;
  function ii(e) {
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
  function tr(e, t, l) {
    var i = e.pendingLanes;
    if (i === 0) return 0;
    var u = 0, c = e.suspendedLanes, g = e.pingedLanes;
    e = e.warmLanes;
    var b = i & 134217727;
    return b !== 0 ? (i = b & ~c, i !== 0 ? u = ii(i) : (g &= b, g !== 0 ? u = ii(g) : l || (l = b & ~e, l !== 0 && (u = ii(l))))) : (b = i & ~c, b !== 0 ? u = ii(b) : g !== 0 ? u = ii(g) : l || (l = i & ~e, l !== 0 && (u = ii(l)))), u === 0 ? 0 : t !== 0 && t !== u && (t & c) === 0 && (c = u & -u, l = t & -t, c >= l || c === 32 && (l & 4194048) !== 0) ? t : u;
  }
  function Pa(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function Hg(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var l = e.entangledLanes;
    if (l !== 0)
      for (e = e.entanglements, l &= t; 0 < l; ) {
        var i = 31 - qt(l), u = 1 << i;
        t |= e[i], l &= ~u;
      }
    return t;
  }
  function Db(e, t) {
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
  function Vg() {
    var e = er;
    return er <<= 1, (er & 62914560) === 0 && (er = 4194304), e;
  }
  function xc(e) {
    for (var t = [], l = 0; 31 > l; l++) t.push(e);
    return t;
  }
  function qa(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function Mb(e, t, l, i, u, c) {
    var g = e.pendingLanes;
    e.pendingLanes = l, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= l, e.entangledLanes &= l, e.errorRecoveryDisabledLanes &= l, e.shellSuspendCounter = 0;
    var b = e.entanglements, T = e.expirationTimes, L = e.hiddenUpdates;
    for (l = g & ~l; 0 < l; ) {
      var G = 31 - qt(l), F = 1 << G;
      b[G] = 0, T[G] = -1;
      var j = L[G];
      if (j !== null)
        for (L[G] = null, G = 0; G < j.length; G++) {
          var q = j[G];
          q !== null && (q.lane &= -536870913);
        }
      l &= ~F;
    }
    i !== 0 && Ig(e, i, 0), c !== 0 && u === 0 && e.tag !== 0 && (e.suspendedLanes |= c & ~(g & ~t));
  }
  function Ig(e, t, l) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var i = 31 - qt(t);
    e.entangledLanes |= t, e.entanglements[i] = e.entanglements[i] | 1073741824 | l & 261930;
  }
  function Bg(e, t) {
    var l = e.entangledLanes |= t;
    for (e = e.entanglements; l; ) {
      var i = 31 - qt(l), u = 1 << i;
      u & t | e[i] & t && (e[i] |= t), l &= ~u;
    }
  }
  function Pg(e, t) {
    var l = t & -t;
    return l = (l & 42) !== 0 ? 1 : bc(l), (l & (e.suspendedLanes | t)) !== 0 ? 0 : l;
  }
  function bc(e) {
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
  function Sc(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function qg() {
    var e = re.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : Qv(e.type));
  }
  function Gg(e, t) {
    var l = re.p;
    try {
      return re.p = e, t();
    } finally {
      re.p = l;
    }
  }
  var kn = Math.random().toString(36).slice(2), vt = "__reactFiber$" + kn, Nt = "__reactProps$" + kn, Ui = "__reactContainer$" + kn, Yg = "__reactEvents$" + kn, Nb = "__reactListeners$" + kn, zb = "__reactHandles$" + kn, kg = "__reactResources$" + kn, Ga = "__reactMarker$" + kn, nr = "__reactLoad$" + kn;
  function lr(e) {
    delete e[vt], delete e[Nt], delete e[Nb], delete e[zb];
  }
  function ai(e) {
    var t;
    if (t = e[vt]) return t;
    for (var l = e.parentNode; l; ) {
      if (t = l[Ui] || l[vt]) {
        if (l = t.alternate, t.child !== null || l !== null && l.child !== null)
          for (e = Av(e); e !== null; ) {
            if (l = e[vt]) return l;
            e = Av(e);
          }
        return t;
      }
      e = l, l = e.parentNode;
    }
    return null;
  }
  function Li(e) {
    if (e = e[vt] || e[Ui]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function Ya(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(r(33));
  }
  function Hi(e) {
    var t = e[kg];
    return t || (t = e[kg] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function gt(e) {
    e[Ga] = !0;
  }
  function Fg(e) {
    e[nr] = void 0;
  }
  var Xg = /* @__PURE__ */ new Set(), $g = {};
  function oi(e, t) {
    Vi(e, t), Vi(e + "Capture", t);
  }
  function Vi(e, t) {
    for ($g[e] = t, e = 0; e < t.length; e++)
      Xg.add(t[e]);
  }
  var jb = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Qg = {}, Zg = {};
  function Ub(e) {
    return hc.call(Zg, e) ? !0 : hc.call(Qg, e) ? !1 : jb.test(e) ? Zg[e] = !0 : (Qg[e] = !0, !1);
  }
  var je = !1;
  function Kg() {
    var e = je;
    return je = !1, e;
  }
  function ir(e, t, l) {
    if (Ub(t))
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
  function ar(e, t, l) {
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
  function Fn(e, t, l, i) {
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
  function Jg(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function Lb(e, t, l) {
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
  function Cc(e) {
    if (!e._valueTracker) {
      var t = Jg(e) ? "checked" : "value";
      e._valueTracker = Lb(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function Wg(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var l = t.getValue(), i = "";
    return e && (i = Jg(e) ? e.checked ? "true" : "false" : e.value), e = i, e !== l ? (t.setValue(e), !0) : !1;
  }
  var Hb = /[\n"\\]/g;
  function tn(e) {
    return e.replace(
      Hb,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function wc(e, t, l, i, u, c, g, b) {
    e.name = "", g != null && typeof g != "function" && typeof g != "symbol" && typeof g != "boolean" ? e.type = g : e.removeAttribute("type"), t != null ? g === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Gt(t)) : e.value !== "" + Gt(t) && (e.value = "" + Gt(t)) : g !== "submit" && g !== "reset" || e.removeAttribute("value"), t != null ? g === "number" && e.value == t ? _c(e, Gt(e.value)) : _c(e, Gt(t)) : l != null ? _c(e, Gt(l)) : i != null && e.removeAttribute("value"), u == null && c != null && (e.defaultChecked = !!c), u != null && (e.checked = u && typeof u != "function" && typeof u != "symbol"), b != null && typeof b != "function" && typeof b != "symbol" && typeof b != "boolean" ? e.name = "" + Gt(b) : e.removeAttribute("name");
  }
  function ep(e, t, l, i, u, c, g, b) {
    if (c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" && (e.type = c), t != null || l != null) {
      if (!(c !== "submit" && c !== "reset" || t != null)) {
        Cc(e);
        return;
      }
      l = l != null ? "" + Gt(l) : "", t = t != null ? "" + Gt(t) : l, b || t === e.value || (e.value = t), e.defaultValue = t;
    }
    i = i ?? u, i = typeof i != "function" && typeof i != "symbol" && !!i, e.checked = b ? e.checked : !!i, e.defaultChecked = !!i, g != null && typeof g != "function" && typeof g != "symbol" && typeof g != "boolean" && (e.name = g), Cc(e);
  }
  function _c(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function Ii(e, t, l, i) {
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
  function tp(e, t, l) {
    if (t != null && (t = "" + Gt(t), t !== e.value && (e.value = t), l == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = l != null ? "" + Gt(l) : "";
  }
  function np(e, t, l, i) {
    if (t == null) {
      if (i != null) {
        if (l != null) throw Error(r(92));
        if (le(i)) {
          if (1 < i.length) throw Error(r(93));
          i = i[0];
        }
        l = i;
      }
      l == null && (l = ""), t = l;
    }
    l = Gt(t), e.defaultValue = l, i = e.textContent, i === l && i !== "" && i !== null && (e.value = i), Cc(e);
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
  var Vb = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function lp(e, t, l) {
    var i = t.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? i ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : i ? e.setProperty(t, l) : typeof l != "number" || l === 0 || Vb.has(t) ? t === "float" ? e.cssFloat = l : e[t] = ("" + l).trim() : e[t] = l + "px";
  }
  function ip(e, t, l) {
    if (t != null && typeof t != "object")
      throw Error(r(62));
    if (e = e.style, l != null) {
      for (var i in l)
        !l.hasOwnProperty(i) || t != null && t.hasOwnProperty(i) || (i.indexOf("--") === 0 ? e.setProperty(i, "") : i === "float" ? e.cssFloat = "" : e[i] = "", je = !0);
      for (var u in t)
        i = t[u], t.hasOwnProperty(u) && l[u] !== i && (lp(e, u, i), je = !0);
    } else
      for (var c in t)
        t.hasOwnProperty(c) && lp(e, c, t[c]);
  }
  function Ec(e) {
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
  var Ib = /* @__PURE__ */ new Map([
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
  ]), Bb = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function or(e) {
    return Bb.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function wn() {
  }
  var Rc = null;
  function Tc(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Pi = null, qi = null;
  function ap(e) {
    var t = Li(e);
    if (t && (e = t.stateNode)) {
      var l = e[Nt] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (wc(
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
                var u = i[Nt] || null;
                if (!u) throw Error(r(90));
                wc(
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
              i = l[t], i.form === e.form && Wg(i);
          }
          break e;
        case "textarea":
          tp(e, l.value, l.defaultValue);
          break e;
        case "select":
          t = l.value, t != null && Ii(e, !!l.multiple, t, !1);
      }
    }
  }
  var Oc = !1;
  function op(e, t, l) {
    if (Oc) return e(t, l);
    Oc = !0;
    try {
      var i = e(t);
      return i;
    } finally {
      if (Oc = !1, (Pi !== null || qi !== null) && (ou(), Pi && (t = Pi, e = qi, qi = Pi = null, ap(t), e)))
        for (t = 0; t < e.length; t++) ap(e[t]);
    }
  }
  function ka(e, t) {
    var l = e.stateNode;
    if (l === null) return null;
    var i = l[Nt] || null;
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
  var Xn = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Ac = !1;
  if (Xn)
    try {
      var Fa = {};
      Object.defineProperty(Fa, "passive", {
        get: function() {
          Ac = !0;
        }
      }), window.addEventListener("test", Fa, Fa), window.removeEventListener("test", Fa, Fa);
    } catch {
      Ac = !1;
    }
  var bl = null, Dc = null, rr = null;
  function rp() {
    if (rr) return rr;
    var e, t = Dc, l = t.length, i, u = "value" in bl ? bl.value : bl.textContent, c = u.length;
    for (e = 0; e < l && t[e] === u[e]; e++) ;
    var g = l - e;
    for (i = 1; i <= g && t[l - i] === u[c - i]; i++) ;
    return rr = u.slice(e, 1 < i ? 1 - i : void 0);
  }
  function ur(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function cr() {
    return !0;
  }
  function up() {
    return !1;
  }
  function Ot(e) {
    function t(l, i, u, c, g) {
      this._reactName = l, this._targetInst = u, this.type = i, this.nativeEvent = c, this.target = g, this.currentTarget = null;
      for (var b in e)
        e.hasOwnProperty(b) && (l = e[b], this[b] = l ? l(c) : c[b]);
      return this.isDefaultPrevented = (c.defaultPrevented != null ? c.defaultPrevented : c.returnValue === !1) ? cr : up, this.isPropagationStopped = up, this;
    }
    return I(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var l = this.nativeEvent;
        l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = cr);
      },
      stopPropagation: function() {
        var l = this.nativeEvent;
        l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = cr);
      },
      persist: function() {
      },
      isPersistent: cr
    }), t;
  }
  var Sl = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, sr = Ot(Sl), Xa = I({}, Sl, { view: 0, detail: 0 }), Pb = Ot(Xa), Mc, Nc, $a, fr = I({}, Xa, {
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
    getModifierState: jc,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== $a && ($a && e.type === "mousemove" ? (Mc = e.screenX - $a.screenX, Nc = e.screenY - $a.screenY) : Nc = Mc = 0, $a = e), Mc);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : Nc;
    }
  }), cp = Ot(fr), qb = I({}, fr, { dataTransfer: 0 }), Gb = Ot(qb), Yb = I({}, Xa, { relatedTarget: 0 }), zc = Ot(Yb), kb = I({}, Sl, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Fb = Ot(kb), Xb = I({}, Sl, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), $b = Ot(Xb), Qb = I({}, Sl, { data: 0 }), sp = Ot(Qb), Zb = {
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
  }, Kb = {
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
  }, Jb = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function Wb(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Jb[e]) ? !!t[e] : !1;
  }
  function jc() {
    return Wb;
  }
  var eS = I({}, Xa, {
    key: function(e) {
      if (e.key) {
        var t = Zb[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = ur(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Kb[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: jc,
    charCode: function(e) {
      return e.type === "keypress" ? ur(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? ur(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), tS = Ot(eS), nS = I({}, fr, {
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
  }), fp = Ot(nS), lS = I({}, Sl, { submitter: 0 }), iS = Ot(lS), aS = I({}, Xa, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: jc
  }), oS = Ot(aS), rS = I({}, Sl, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), uS = Ot(rS), cS = I({}, fr, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), sS = Ot(cS), fS = I({}, Sl, {
    newState: 0,
    oldState: 0,
    source: 0
  }), dS = Ot(fS), gS = [9, 13, 27, 32], Uc = Xn && "CompositionEvent" in window, Qa = null;
  Xn && "documentMode" in document && (Qa = document.documentMode);
  var pS = Xn && "TextEvent" in window && !Qa, dp = Xn && (!Uc || Qa && 8 < Qa && 11 >= Qa), gp = " ", pp = !1;
  function mp(e, t) {
    switch (e) {
      case "keyup":
        return gS.indexOf(t.keyCode) !== -1;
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
  function hp(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Gi = !1;
  function mS(e, t) {
    switch (e) {
      case "compositionend":
        return hp(t);
      case "keypress":
        return t.which !== 32 ? null : (pp = !0, gp);
      case "textInput":
        return e = t.data, e === gp && pp ? null : e;
      default:
        return null;
    }
  }
  function hS(e, t) {
    if (Gi)
      return e === "compositionend" || !Uc && mp(e, t) ? (e = rp(), rr = Dc = bl = null, Gi = !1, e) : null;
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
        return dp && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var vS = {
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
  function vp(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!vS[e.type] : t === "textarea";
  }
  function yp(e, t, l, i) {
    Pi ? qi ? qi.push(i) : qi = [i] : Pi = i, t = du(t, "onChange"), 0 < t.length && (l = new sr(
      "onChange",
      "change",
      null,
      l,
      i
    ), e.push({ event: l, listeners: t }));
  }
  var Za = null, Ka = null;
  function yS(e) {
    av(e, 0);
  }
  function dr(e) {
    var t = Ya(e);
    if (Wg(t)) return e;
  }
  function xp(e, t) {
    if (e === "change") return t;
  }
  var bp = !1;
  if (Xn) {
    var Lc;
    if (Xn) {
      var Hc = "oninput" in document;
      if (!Hc) {
        var Sp = document.createElement("div");
        Sp.setAttribute("oninput", "return;"), Hc = typeof Sp.oninput == "function";
      }
      Lc = Hc;
    } else Lc = !1;
    bp = Lc && (!document.documentMode || 9 < document.documentMode);
  }
  function Cp() {
    Za && (Za.detachEvent("onpropertychange", wp), Ka = Za = null);
  }
  function wp(e) {
    if (e.propertyName === "value" && dr(Ka)) {
      var t = [];
      yp(
        t,
        Ka,
        e,
        Tc(e)
      ), op(yS, t);
    }
  }
  function xS(e, t, l) {
    e === "focusin" ? (Cp(), Za = t, Ka = l, Za.attachEvent("onpropertychange", wp)) : e === "focusout" && Cp();
  }
  function bS(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return dr(Ka);
  }
  function SS(e, t) {
    if (e === "click") return dr(t);
  }
  function CS(e, t) {
    if (e === "input" || e === "change")
      return dr(t);
  }
  function wS(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Yt = typeof Object.is == "function" ? Object.is : wS;
  function Ja(e, t) {
    if (Yt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var l = Object.keys(e), i = Object.keys(t);
    if (l.length !== i.length) return !1;
    for (i = 0; i < l.length; i++) {
      var u = l[i];
      if (!hc.call(t, u) || !Yt(e[u], t[u]))
        return !1;
    }
    return !0;
  }
  function Vc(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function _p(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Ep(e, t) {
    var l = _p(e);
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
      l = _p(l);
    }
  }
  function Rp(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Rp(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Tp(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = Vc(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var l = typeof t.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) e = t.contentWindow;
      else break;
      t = Vc(e.document);
    }
    return t;
  }
  function Ic(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var _S = Xn && "documentMode" in document && 11 >= document.documentMode, Yi = null, Bc = null, Wa = null, Pc = !1;
  function Op(e, t, l) {
    var i = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    Pc || Yi == null || Yi !== Vc(i) || (i = Yi, "selectionStart" in i && Ic(i) ? i = { start: i.selectionStart, end: i.selectionEnd } : (i = (i.ownerDocument && i.ownerDocument.defaultView || window).getSelection(), i = {
      anchorNode: i.anchorNode,
      anchorOffset: i.anchorOffset,
      focusNode: i.focusNode,
      focusOffset: i.focusOffset
    }), Wa && Ja(Wa, i) || (Wa = i, i = du(Bc, "onSelect"), 0 < i.length && (t = new sr(
      "onSelect",
      "select",
      null,
      t,
      l
    ), e.push({ event: t, listeners: i }), t.target = Yi)));
  }
  function ri(e, t) {
    var l = {};
    return l[e.toLowerCase()] = t.toLowerCase(), l["Webkit" + e] = "webkit" + t, l["Moz" + e] = "moz" + t, l;
  }
  var ki = {
    animationend: ri("Animation", "AnimationEnd"),
    animationiteration: ri("Animation", "AnimationIteration"),
    animationstart: ri("Animation", "AnimationStart"),
    transitionrun: ri("Transition", "TransitionRun"),
    transitionstart: ri("Transition", "TransitionStart"),
    transitioncancel: ri("Transition", "TransitionCancel"),
    transitionend: ri("Transition", "TransitionEnd")
  }, qc = {}, Ap = {};
  Xn && (Ap = document.createElement("div").style, "AnimationEvent" in window || (delete ki.animationend.animation, delete ki.animationiteration.animation, delete ki.animationstart.animation), "TransitionEvent" in window || delete ki.transitionend.transition);
  function ui(e) {
    if (qc[e]) return qc[e];
    if (!ki[e]) return e;
    var t = ki[e], l;
    for (l in t)
      if (t.hasOwnProperty(l) && l in Ap)
        return qc[e] = t[l];
    return e;
  }
  var Dp = ui("animationend"), Mp = ui("animationiteration"), Np = ui("animationstart"), ES = ui("transitionrun"), RS = ui("transitionstart"), TS = ui("transitioncancel"), zp = ui("transitionend"), jp = /* @__PURE__ */ new Map(), Gc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Gc.push("scrollEnd");
  function pn(e, t) {
    jp.set(e, t), oi(t, [e]);
  }
  var OS = 0;
  function $n(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = yn.identifierPrefix;
    var l = OS++;
    return e = "_" + e + "t_" + l.toString(32) + "_", t.autoName = e;
  }
  function Up(e) {
    if (e == null || typeof e == "string")
      return e;
    var t = null, l = fa;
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
  function Qn(e, t) {
    return e = Up(e), t = Up(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
  }
  var gr = typeof reportError == "function" ? reportError : function(e) {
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
  }, nn = [], Fi = 0, Yc = 0;
  function pr() {
    for (var e = Fi, t = Yc = Fi = 0; t < e; ) {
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
      c !== 0 && Lp(l, u, c);
    }
  }
  function mr(e, t, l, i) {
    nn[Fi++] = e, nn[Fi++] = t, nn[Fi++] = l, nn[Fi++] = i, Yc |= i, e.lanes |= i, e = e.alternate, e !== null && (e.lanes |= i);
  }
  function kc(e, t, l, i) {
    return mr(e, t, l, i), hr(e);
  }
  function ci(e, t) {
    return mr(e, null, null, t), hr(e);
  }
  function Lp(e, t, l) {
    e.lanes |= l;
    var i = e.alternate;
    i !== null && (i.lanes |= l);
    for (var u = !1, c = e.return; c !== null; )
      c.childLanes |= l, i = c.alternate, i !== null && (i.childLanes |= l), c.tag === 22 && (e = c.stateNode, e === null || e._visibility & 1 || (u = !0)), e = c, c = c.return;
    return e.tag === 3 ? (c = e.stateNode, u && t !== null && (u = 31 - qt(l), e = c.hiddenUpdates, i = e[u], i === null ? e[u] = [t] : i.push(t), t.lane = l | 536870912), c) : null;
  }
  function hr(e) {
    if (50 < Co)
      throw Co = 0, au = null, Error(r(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var Xi = {};
  function AS(e, t, l, i) {
    this.tag = e, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = i, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function zt(e, t, l, i) {
    return new AS(e, t, l, i);
  }
  function Fc(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Zn(e, t) {
    var l = e.alternate;
    return l === null ? (l = zt(
      e.tag,
      t,
      e.key,
      e.mode
    ), l.elementType = e.elementType, l.type = e.type, l.stateNode = e.stateNode, l.alternate = e, e.alternate = l) : (l.pendingProps = t, l.type = e.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = e.flags & 1206910976, l.childLanes = e.childLanes, l.lanes = e.lanes, l.child = e.child, l.memoizedProps = e.memoizedProps, l.memoizedState = e.memoizedState, l.updateQueue = e.updateQueue, t = e.dependencies, l.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, l.sibling = e.sibling, l.index = e.index, l.ref = e.ref, l.refCleanup = e.refCleanup, l;
  }
  function Hp(e, t) {
    e.flags &= 1206910978;
    var l = e.alternate;
    return l === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = l.childLanes, e.lanes = l.lanes, e.child = l.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = l.memoizedProps, e.memoizedState = l.memoizedState, e.updateQueue = l.updateQueue, e.type = l.type, t = l.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function vr(e, t, l, i, u, c) {
    var g = 0;
    if (i = e, typeof i == "function") Fc(i) && (g = 1);
    else if (typeof i == "string")
      g = l1(
        e,
        l,
        en.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (i) {
        case ue:
          return e = zt(31, l, t, u), e.elementType = ue, e.lanes = c, e;
        case ae:
          return si(l.children, u, c, t);
        case ie:
          g = 8, u |= 24;
          break;
        case fe:
          return e = zt(12, l, t, u | 2), e.elementType = fe, e.lanes = c, e;
        case J:
          return e = zt(13, l, t, u), e.elementType = J, e.lanes = c, e;
        case Z:
          return e = zt(19, l, t, u), e.elementType = Z, e.lanes = c, e;
        case he:
        case D:
          return e = u | 32, e = zt(30, l, t, e), e.elementType = D, e.lanes = c, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof i == "object" && i !== null)
            switch (i.$$typeof) {
              case pe:
                g = 10;
                break e;
              case de:
                g = 9;
                break e;
              case X:
                g = 11;
                break e;
              case oe:
                g = 14;
                break e;
              case $:
                g = 16, i = null;
                break e;
            }
          g = 29, l = Error(
            r(130, e === null ? "null" : typeof e, "")
          ), i = null;
      }
    return t = zt(g, l, t, u), t.elementType = e, t.type = i, t.lanes = c, t;
  }
  function si(e, t, l, i) {
    return e = zt(7, e, i, t), e.lanes = l, e;
  }
  function Xc(e, t, l) {
    return e = zt(6, e, null, t), e.lanes = l, e;
  }
  function Vp(e) {
    var t = zt(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function $c(e, t, l) {
    return t = zt(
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
  var Ip = /* @__PURE__ */ new WeakMap();
  function ln(e, t) {
    if (typeof e == "object" && e !== null) {
      var l = Ip.get(e);
      return l !== void 0 ? l : (t = {
        value: e,
        source: t,
        stack: zg(t)
      }, Ip.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: zg(t)
    };
  }
  var $i = [], Qi = 0, yr = null, eo = 0, an = [], on = 0, Cl = null, _n = 1, En = "";
  function Kn(e, t) {
    $i[Qi++] = eo, $i[Qi++] = yr, yr = e, eo = t;
  }
  function Bp(e, t, l) {
    an[on++] = _n, an[on++] = En, an[on++] = Cl, Cl = e;
    var i = _n;
    e = En;
    var u = 32 - qt(i) - 1;
    i &= ~(1 << u), l += 1;
    var c = 32 - qt(t) + u;
    if (30 < c) {
      var g = u - u % 5;
      c = (i & (1 << g) - 1).toString(32), i >>= g, u -= g, _n = 1 << 32 - qt(t) + u | l << u | i, En = c + e;
    } else
      _n = 1 << c | l << u | i, En = e;
  }
  function xr(e) {
    e.return !== null && (Kn(e, 1), Bp(e, 1, 0));
  }
  function Qc(e) {
    for (; e === yr; )
      yr = $i[--Qi], $i[Qi] = null, eo = $i[--Qi], $i[Qi] = null;
    for (; e === Cl; )
      Cl = an[--on], an[on] = null, En = an[--on], an[on] = null, _n = an[--on], an[on] = null;
  }
  function Pp(e, t) {
    an[on++] = _n, an[on++] = En, an[on++] = Cl, _n = t.id, En = t.overflow, Cl = e;
  }
  var pt = null, ke = null, Ee = !1, wl = null, rn = !1, Zc = Error(r(519));
  function _l(e) {
    var t = Error(
      r(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw to(ln(t, e)), Zc;
  }
  function qp(e) {
    var t = e.stateNode, l = e.type, i = e.memoizedProps;
    switch (t[vt] = e, t[Nt] = i, l) {
      case "dialog":
        Oe("cancel", t), Oe("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        Oe("load", t);
        break;
      case "video":
      case "audio":
        for (l = 0; l < _o.length; l++)
          Oe(_o[l], t);
        break;
      case "source":
        Oe("error", t);
        break;
      case "img":
      case "image":
      case "link":
        Oe("error", t), Oe("load", t);
        break;
      case "details":
        Oe("toggle", t);
        break;
      case "input":
        Oe("invalid", t), ep(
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
        Oe("invalid", t);
        break;
      case "textarea":
        Oe("invalid", t), np(t, i.value, i.defaultValue, i.children);
    }
    l = i.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || t.textContent === "" + l || i.suppressHydrationWarning === !0 || cv(t.textContent, l) ? (i.popover != null && (Oe("beforetoggle", t), Oe("toggle", t)), i.onScroll != null && Oe("scroll", t), i.onScrollEnd != null && Oe("scrollend", t), i.onClick != null && (t.onclick = wn), t = !0) : t = !1, t || _l(e, !0);
  }
  function br(e) {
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
  function Zi(e) {
    if (e !== pt) return !1;
    if (!Ee) return br(e), Ee = !0, !1;
    var t = e.tag, l;
    if ((l = t !== 3 && t !== 27) && ((l = t === 5) && (l = e.type, l = !(l !== "form" && l !== "button") || Tf(e.type, e.memoizedProps)), l = !l), l && ke && _l(e), br(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(317));
      ke = Ov(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(317));
      ke = Ov(e);
    } else
      t === 27 ? (t = ke, Bl(e.type) ? (e = Lf, Lf = null, ke = e) : ke = t) : ke = pt ? cn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function fi() {
    ke = pt = null, Ee = !1;
  }
  function Kc() {
    var e = wl;
    return e !== null && (Lt === null ? Lt = e : Lt.push.apply(
      Lt,
      e
    ), wl = null), e;
  }
  function to(e) {
    wl === null ? wl = [e] : wl.push(e);
  }
  var Jc = dt(null), di = null, Jn = null;
  function El(e, t, l) {
    ze(Jc, t._currentValue), t._currentValue = l;
  }
  function Wn(e) {
    e._currentValue = Jc.current, $e(Jc);
  }
  function Sr(e, t, l) {
    for (; e !== null; ) {
      var i = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, i !== null && (i.childLanes |= t)) : i !== null && (i.childLanes & t) !== t && (i.childLanes |= t), e === l) break;
      e = e.return;
    }
  }
  function Wc(e, t, l, i) {
    var u = e.child;
    for (u !== null && (u.return = e); u !== null; ) {
      var c = u.dependencies;
      if (c !== null) {
        var g = u.child;
        c = c.firstContext;
        e: for (; c !== null; ) {
          var b = c;
          c = u;
          for (var T = 0; T < t.length; T++)
            if (b.context === t[T]) {
              c.lanes |= l, b = c.alternate, b !== null && (b.lanes |= l), Sr(
                c.return,
                l,
                e
              ), i || (g = null);
              break e;
            }
          c = b.next;
        }
      } else if (u.tag === 18) {
        if (g = u.return, g === null) throw Error(r(341));
        g.lanes |= l, c = g.alternate, c !== null && (c.lanes |= l), Sr(g, l, e), g = null;
      } else
        u.tag === 13 && u.memoizedState !== null && u.memoizedState.dehydrated === null ? (u.lanes |= l, g = u.alternate, g !== null && (g.lanes |= l), Sr(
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
  function gi(e, t, l, i) {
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
          var b = u.type;
          Yt(u.pendingProps.value, g.value) || (e !== null ? e.push(b) : e = [b]);
        }
      } else if (u === Yn.current) {
        if (g = u.alternate, g === null) throw Error(r(387));
        g.memoizedState.memoizedState !== u.memoizedState.memoizedState && (e !== null ? e.push(Sa) : e = [Sa]);
      }
      u = u.return;
    }
    return e !== null && Wc(
      t,
      e,
      l,
      i
    ), t.flags |= 262144, e !== null;
  }
  function Cr(e) {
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
  function pi(e) {
    di = e, Jn = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function yt(e) {
    return Gp(di, e);
  }
  function wr(e, t) {
    return di === null && pi(e), Gp(e, t);
  }
  function Gp(e, t) {
    var l = t._currentValue;
    if (t = { context: t, memoizedValue: l, next: null }, Jn === null) {
      if (e === null) throw Error(r(308));
      Jn = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else Jn = Jn.next = t;
    return l;
  }
  var DS = typeof AbortController < "u" ? AbortController : function() {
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
  }, MS = n.unstable_scheduleCallback, NS = n.unstable_NormalPriority, lt = {
    $$typeof: pe,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function es() {
    return {
      controller: new DS(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function no(e) {
    e.refCount--, e.refCount === 0 && MS(NS, function() {
      e.controller.abort();
    });
  }
  function Yp(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var l = e.transitionTypes;
      for (l === null && (l = e.transitionTypes = []), e = 0; e < t.length; e++) {
        var i = t[e];
        l.indexOf(i) === -1 && l.push(i);
      }
    }
  }
  var lo = null;
  function zS(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var io = null, ts = 0, mi = 0, Ki = null;
  function jS(e, t) {
    if (io === null) {
      var l = io = [];
      ts = 0, mi = yf(), Ki = {
        status: "pending",
        value: void 0,
        then: function(i) {
          l.push(i);
        }
      };
    }
    return ts++, t.then(kp, kp), t;
  }
  function kp() {
    if (--ts === 0 && (lo = null, io !== null)) {
      Ki !== null && (Ki.status = "fulfilled");
      var e = io;
      io = null, mi = 0, Ki = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function US(e, t) {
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
  var Fp = te.S;
  te.S = function(e, t) {
    if (Vh = Bt(), typeof t == "object" && t !== null && typeof t.then == "function" && jS(e, t), lo !== null)
      for (var l = ma; l !== null; )
        Yp(l, lo), l = l.next;
    if (l = e.types, l !== null) {
      for (var i = ma; i !== null; )
        Yp(i, l), i = i.next;
      if (mi !== 0) {
        i = lo, i === null && (i = lo = []);
        for (var u = 0; u < l.length; u++) {
          var c = l[u];
          i.indexOf(c) === -1 && i.push(c);
        }
      }
    }
    Fp !== null && Fp(e, t);
  };
  var hi = dt(null);
  function ns() {
    var e = hi.current;
    return e !== null ? e : Ye.pooledCache;
  }
  function _r(e, t) {
    t === null ? ze(hi, hi.current) : ze(hi, t.pool);
  }
  function Xp() {
    var e = ns();
    return e === null ? null : { parent: lt._currentValue, pool: e };
  }
  var Ji = Error(r(460)), ls = Error(r(474)), Er = Error(r(542)), Rr = { then: function() {
  } };
  function $p(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function Qp(e, t, l) {
    switch (l = e[l], l === void 0 ? e.push(t) : l !== t && (t.then(wn, wn), t = l), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, Kp(e), e === void 0 && !("reason" in t) ? Error(r(600)) : e;
      default:
        if (typeof t.status == "string") t.then(wn, wn);
        else {
          if (e = Ye, e !== null && 100 < e.shellSuspendCounter)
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
            throw e = t.reason, Kp(e), e;
        }
        throw yi = t, Ji;
    }
  }
  function vi(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (yi = l, Ji) : l;
    }
  }
  var yi = null;
  function Zp() {
    if (yi === null) throw Error(r(459));
    var e = yi;
    return yi = null, e;
  }
  function Kp(e) {
    if (e === Ji || e === Er)
      throw Error(r(483));
  }
  var Wi = null, ao = 0;
  function Tr(e) {
    var t = ao;
    return ao += 1, Wi === null && (Wi = []), Qp(Wi, e, t);
  }
  function Rl(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function Or(e, t) {
    throw t.$$typeof === Y ? Error(r(525)) : (e = Object.prototype.toString.call(t), Error(
      r(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function Jp(e) {
    function t(U, A) {
      if (e) {
        var P = U.deletions;
        P === null ? (U.deletions = [A], U.flags |= 16) : P.push(A);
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
      return U = Zn(U, A), U.index = 0, U.sibling = null, U;
    }
    function c(U, A, P) {
      return U.index = P, e ? (P = U.alternate, P !== null ? (P = P.index, P < A ? (U.flags |= 2, A) : P) : (U.flags |= 134217730, A)) : (U.flags |= 1048576, A);
    }
    function g(U) {
      return e && U.alternate === null && (U.flags |= 134217730), U;
    }
    function b(U, A, P, k) {
      return A === null || A.tag !== 6 ? (A = Xc(P, U.mode, k), A.return = U, A) : (A = u(A, P), A.return = U, A);
    }
    function T(U, A, P, k) {
      var ce = P.type;
      return ce === ae ? (U = G(
        U,
        A,
        P.props.children,
        k,
        P.key
      ), Rl(U, P), U) : A !== null && (A.elementType === ce || typeof ce == "object" && ce !== null && ce.$$typeof === $ && vi(ce) === A.type) ? (A = u(A, P.props), Rl(A, P), A.return = U, A) : (A = vr(
        P.type,
        P.key,
        P.props,
        null,
        U.mode,
        k
      ), Rl(A, P), A.return = U, A);
    }
    function L(U, A, P, k) {
      return A === null || A.tag !== 4 || A.stateNode.containerInfo !== P.containerInfo || A.stateNode.implementation !== P.implementation ? (A = $c(P, U.mode, k), A.return = U, A) : (A = u(A, P.children || []), A.return = U, A);
    }
    function G(U, A, P, k, ce) {
      return A === null || A.tag !== 7 ? (A = si(
        P,
        U.mode,
        k,
        ce
      ), A.return = U, A) : (A = u(A, P), A.return = U, A);
    }
    function F(U, A, P) {
      if (typeof A == "string" && A !== "" || typeof A == "number" || typeof A == "bigint")
        return A = Xc(
          "" + A,
          U.mode,
          P
        ), A.return = U, A;
      if (typeof A == "object" && A !== null) {
        switch (A.$$typeof) {
          case K:
            return P = vr(
              A.type,
              A.key,
              A.props,
              null,
              U.mode,
              P
            ), Rl(P, A), P.return = U, P;
          case W:
            return A = $c(
              A,
              U.mode,
              P
            ), A.return = U, A;
          case $:
            return A = vi(A), F(U, A, P);
        }
        if (le(A) || ee(A))
          return A = si(
            A,
            U.mode,
            P,
            null
          ), A.return = U, A;
        if (typeof A.then == "function")
          return F(U, Tr(A), P);
        if (A.$$typeof === pe)
          return F(
            U,
            wr(U, A),
            P
          );
        Or(U, A);
      }
      return null;
    }
    function j(U, A, P, k) {
      var ce = A !== null ? A.key : null;
      if (typeof P == "string" && P !== "" || typeof P == "number" || typeof P == "bigint")
        return ce !== null ? null : b(U, A, "" + P, k);
      if (typeof P == "object" && P !== null) {
        switch (P.$$typeof) {
          case K:
            return P.key === ce ? T(U, A, P, k) : null;
          case W:
            return P.key === ce ? L(U, A, P, k) : null;
          case $:
            return P = vi(P), j(U, A, P, k);
        }
        if (le(P) || ee(P))
          return ce !== null ? null : G(U, A, P, k, null);
        if (typeof P.then == "function")
          return j(
            U,
            A,
            Tr(P),
            k
          );
        if (P.$$typeof === pe)
          return j(
            U,
            A,
            wr(U, P),
            k
          );
        Or(U, P);
      }
      return null;
    }
    function q(U, A, P, k, ce) {
      if (typeof k == "string" && k !== "" || typeof k == "number" || typeof k == "bigint")
        return U = U.get(P) || null, b(A, U, "" + k, ce);
      if (typeof k == "object" && k !== null) {
        switch (k.$$typeof) {
          case K:
            return U = U.get(
              k.key === null ? P : k.key
            ) || null, T(A, U, k, ce);
          case W:
            return U = U.get(
              k.key === null ? P : k.key
            ) || null, L(A, U, k, ce);
          case $:
            return k = vi(k), q(
              U,
              A,
              P,
              k,
              ce
            );
        }
        if (le(k) || ee(k))
          return U = U.get(P) || null, G(A, U, k, ce, null);
        if (typeof k.then == "function")
          return q(
            U,
            A,
            P,
            Tr(k),
            ce
          );
        if (k.$$typeof === pe)
          return q(
            U,
            A,
            P,
            wr(A, k),
            ce
          );
        Or(A, k);
      }
      return null;
    }
    function ne(U, A, P, k) {
      for (var ce = null, Me = null, ge = A, me = A = 0, ot = null; ge !== null && me < P.length; me++) {
        ge.index > me ? (ot = ge, ge = null) : ot = ge.sibling;
        var Ne = j(
          U,
          ge,
          P[me],
          k
        );
        if (Ne === null) {
          ge === null && (ge = ot);
          break;
        }
        e && ge && Ne.alternate === null && t(U, ge), A = c(Ne, A, me), Me === null ? ce = Ne : Me.sibling = Ne, Me = Ne, ge = ot;
      }
      if (me === P.length)
        return l(U, ge), Ee && Kn(U, me), ce;
      if (ge === null) {
        for (; me < P.length; me++)
          ge = F(U, P[me], k), ge !== null && (A = c(
            ge,
            A,
            me
          ), Me === null ? ce = ge : Me.sibling = ge, Me = ge);
        return Ee && Kn(U, me), ce;
      }
      for (ge = i(ge); me < P.length; me++)
        ot = q(
          ge,
          U,
          me,
          P[me],
          k
        ), ot !== null && (e && (Ne = ot.alternate, Ne !== null && ge.delete(Ne.key === null ? me : Ne.key)), A = c(
          ot,
          A,
          me
        ), Me === null ? ce = ot : Me.sibling = ot, Me = ot);
      return e && ge.forEach(function(kl) {
        return t(U, kl);
      }), Ee && Kn(U, me), ce;
    }
    function se(U, A, P, k) {
      if (P == null) throw Error(r(151));
      for (var ce = null, Me = null, ge = A, me = A = 0, ot = null, Ne = P.next(); ge !== null && !Ne.done; me++, Ne = P.next()) {
        ge.index > me ? (ot = ge, ge = null) : ot = ge.sibling;
        var kl = j(U, ge, Ne.value, k);
        if (kl === null) {
          ge === null && (ge = ot);
          break;
        }
        e && ge && kl.alternate === null && t(U, ge), A = c(kl, A, me), Me === null ? ce = kl : Me.sibling = kl, Me = kl, ge = ot;
      }
      if (Ne.done)
        return l(U, ge), Ee && Kn(U, me), ce;
      if (ge === null) {
        for (; !Ne.done; me++, Ne = P.next())
          Ne = F(U, Ne.value, k), Ne !== null && (A = c(Ne, A, me), Me === null ? ce = Ne : Me.sibling = Ne, Me = Ne);
        return Ee && Kn(U, me), ce;
      }
      for (ge = i(ge); !Ne.done; me++, Ne = P.next())
        Ne = q(ge, U, me, Ne.value, k), Ne !== null && (e && (ot = Ne.alternate, ot !== null && ge.delete(
          ot.key === null ? me : ot.key
        )), A = c(Ne, A, me), Me === null ? ce = Ne : Me.sibling = Ne, Me = Ne);
      return e && ge.forEach(function(m1) {
        return t(U, m1);
      }), Ee && Kn(U, me), ce;
    }
    function _e(U, A, P, k) {
      if (typeof P == "object" && P !== null && P.type === ae && P.key === null && P.props.ref === void 0 && (P = P.props.children), typeof P == "object" && P !== null) {
        switch (P.$$typeof) {
          case K:
            e: {
              for (var ce = P.key; A !== null; ) {
                if (A.key === ce) {
                  if (ce = P.type, ce === ae) {
                    if (A.tag === 7) {
                      l(
                        U,
                        A.sibling
                      ), k = u(
                        A,
                        P.props.children
                      ), Rl(k, P), k.return = U, U = k;
                      break e;
                    }
                  } else if (A.elementType === ce || typeof ce == "object" && ce !== null && ce.$$typeof === $ && vi(ce) === A.type) {
                    l(
                      U,
                      A.sibling
                    ), k = u(A, P.props), Rl(k, P), k.return = U, U = k;
                    break e;
                  }
                  l(U, A);
                  break;
                } else t(U, A);
                A = A.sibling;
              }
              P.type === ae ? (k = si(
                P.props.children,
                U.mode,
                k,
                P.key
              ), Rl(k, P), k.return = U, U = k) : (k = vr(
                P.type,
                P.key,
                P.props,
                null,
                U.mode,
                k
              ), Rl(k, P), k.return = U, U = k);
            }
            return g(U);
          case W:
            e: {
              for (ce = P.key; A !== null; ) {
                if (A.key === ce)
                  if (A.tag === 4 && A.stateNode.containerInfo === P.containerInfo && A.stateNode.implementation === P.implementation) {
                    l(
                      U,
                      A.sibling
                    ), k = u(A, P.children || []), k.return = U, U = k;
                    break e;
                  } else {
                    l(U, A);
                    break;
                  }
                else t(U, A);
                A = A.sibling;
              }
              k = $c(P, U.mode, k), k.return = U, U = k;
            }
            return g(U);
          case $:
            return P = vi(P), _e(
              U,
              A,
              P,
              k
            );
        }
        if (le(P))
          return ne(
            U,
            A,
            P,
            k
          );
        if (ee(P)) {
          if (ce = ee(P), typeof ce != "function") throw Error(r(150));
          return P = ce.call(P), se(
            U,
            A,
            P,
            k
          );
        }
        if (typeof P.then == "function")
          return _e(
            U,
            A,
            Tr(P),
            k
          );
        if (P.$$typeof === pe)
          return _e(
            U,
            A,
            wr(U, P),
            k
          );
        Or(U, P);
      }
      return typeof P == "string" && P !== "" || typeof P == "number" || typeof P == "bigint" ? (P = "" + P, A !== null && A.tag === 6 ? (l(U, A.sibling), k = u(A, P), k.return = U, U = k) : (l(U, A), k = Xc(P, U.mode, k), k.return = U, U = k), g(U)) : l(U, A);
    }
    return function(U, A, P, k) {
      try {
        ao = 0;
        var ce = _e(
          U,
          A,
          P,
          k
        );
        return Wi = null, ce;
      } catch (ge) {
        if (ge === Ji || ge === Er) throw ge;
        var Me = zt(29, ge, null, U.mode);
        return Me.lanes = k, Me.return = U, Me;
      } finally {
      }
    };
  }
  var xi = Jp(!0), Wp = Jp(!1), Tl = !1;
  function is(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function as(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function Ol(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function Al(e, t, l) {
    var i = e.updateQueue;
    if (i === null) return null;
    if (i = i.shared, (Le & 2) !== 0) {
      var u = i.pending;
      return u === null ? t.next = t : (t.next = u.next, u.next = t), i.pending = t, t = hr(e), Lp(e, null, l), t;
    }
    return mr(e, i, t, l), hr(e);
  }
  function oo(e, t, l) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (l & 4194048) !== 0)) {
      var i = t.lanes;
      i &= e.pendingLanes, l |= i, t.lanes = l, Bg(e, l);
    }
  }
  function os(e, t) {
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
  var rs = !1;
  function ro() {
    if (rs) {
      var e = Ki;
      if (e !== null) throw e;
    }
  }
  function uo(e, t, l, i) {
    rs = !1;
    var u = e.updateQueue;
    Tl = !1;
    var c = u.firstBaseUpdate, g = u.lastBaseUpdate, b = u.shared.pending;
    if (b !== null) {
      u.shared.pending = null;
      var T = b, L = T.next;
      T.next = null, g === null ? c = L : g.next = L, g = T;
      var G = e.alternate;
      G !== null && (G = G.updateQueue, b = G.lastBaseUpdate, b !== g && (b === null ? G.firstBaseUpdate = L : b.next = L, G.lastBaseUpdate = T));
    }
    if (c !== null) {
      var F = u.baseState;
      g = 0, G = L = T = null, b = c;
      do {
        var j = b.lane & -536870913, q = j !== b.lane;
        if (q ? (De & j) === j : (i & j) === j) {
          j !== 0 && j === mi && (rs = !0), G !== null && (G = G.next = {
            lane: 0,
            tag: b.tag,
            payload: b.payload,
            callback: null,
            next: null
          });
          e: {
            var ne = e, se = b;
            j = t;
            var _e = l;
            switch (se.tag) {
              case 1:
                if (ne = se.payload, typeof ne == "function") {
                  F = ne.call(_e, F, j);
                  break e;
                }
                F = ne;
                break e;
              case 3:
                ne.flags = ne.flags & -65537 | 128;
              case 0:
                if (ne = se.payload, j = typeof ne == "function" ? ne.call(_e, F, j) : ne, j == null) break e;
                F = I({}, F, j);
                break e;
              case 2:
                Tl = !0;
            }
          }
          j = b.callback, j !== null && (e.flags |= 64, q && (e.flags |= 8192), q = u.callbacks, q === null ? u.callbacks = [j] : q.push(j));
        } else
          q = {
            lane: j,
            tag: b.tag,
            payload: b.payload,
            callback: b.callback,
            next: null
          }, G === null ? (L = G = q, T = F) : G = G.next = q, g |= j;
        if (b = b.next, b === null) {
          if (b = u.shared.pending, b === null)
            break;
          q = b, b = q.next, q.next = null, u.lastBaseUpdate = q, u.shared.pending = null;
        }
      } while (!0);
      G === null && (T = F), u.baseState = T, u.firstBaseUpdate = L, u.lastBaseUpdate = G, c === null && (u.shared.lanes = 0), Ll |= g, e.lanes = g, e.memoizedState = F;
    }
  }
  function em(e, t) {
    if (typeof e != "function")
      throw Error(r(191, e));
    e.call(t);
  }
  function tm(e, t) {
    var l = e.callbacks;
    if (l !== null)
      for (e.callbacks = null, e = 0; e < l.length; e++)
        em(l[e], t);
  }
  var Dl = dt(null), Ar = dt(0);
  function nm(e, t) {
    e = il, ze(Ar, e), ze(Dl, t), il = e | t.baseLanes;
  }
  function us() {
    ze(Ar, il), ze(Dl, Dl.current);
  }
  function cs() {
    il = Ar.current, $e(Dl), $e(Ar);
  }
  var xt = dt(null), Et = null;
  function Ml(e) {
    var t = e.alternate;
    ze(bt, bt.current & 1), ze(xt, e), Et === null && (t === null || Dl.current !== null || t.memoizedState !== null) && (Et = e);
  }
  function ss(e) {
    ze(bt, bt.current), ze(xt, e), Et === null && (Et = e);
  }
  function lm(e) {
    e.tag === 22 ? (ze(bt, bt.current), ze(xt, e), Et === null && (Et = e)) : Nl();
  }
  function Nl() {
    ze(bt, bt.current), ze(xt, xt.current);
  }
  function kt(e) {
    $e(xt), Et === e && (Et = null), $e(bt);
  }
  var bt = dt(0);
  function co(e, t) {
    ze(xt, xt.current), ze(bt, t);
  }
  function fs(e) {
    $e(bt), $e(xt), Et === e && (Et = null);
  }
  function Dr(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var l = t.memoizedState;
        if (l !== null && (l = l.dehydrated, l === null || jf(l) || Uf(l)))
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
  var el = 0, we = null, Ge = null, it = null, Mr = !1, ea = !1, bi = !1, Nr = 0, so = 0, ta = null, LS = 0;
  function Ke() {
    throw Error(r(321));
  }
  function ds(e, t) {
    if (t === null) return !1;
    for (var l = 0; l < t.length && l < e.length; l++)
      if (!Yt(e[l], t[l])) return !1;
    return !0;
  }
  function gs(e, t, l, i, u, c) {
    return el = c, we = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, te.H = e === null || e.memoizedState === null ? Bm : Pm, bi = !1, c = l(i, u), bi = !1, ea && (c = am(
      t,
      l,
      i,
      u
    )), im(e), c;
  }
  function im(e) {
    te.H = Ir;
    var t = Ge !== null && Ge.next !== null;
    if (el = 0, it = Ge = we = null, Mr = !1, so = 0, ta = null, t) throw Error(r(300));
    e === null || at || (e = e.dependencies, e !== null && Cr(e) && (at = !0));
  }
  function am(e, t, l, i) {
    we = e;
    var u = 0;
    do {
      if (ea && (ta = null), so = 0, ea = !1, 25 <= u) throw Error(r(301));
      if (u += 1, it = Ge = null, e.updateQueue != null) {
        var c = e.updateQueue;
        c.lastEffect = null, c.events = null, c.stores = null, c.memoCache != null && (c.memoCache.index = 0);
      }
      te.H = YS, c = t(l, i);
    } while (ea);
    return c;
  }
  function HS() {
    var e = te.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? fo(t) : t, e = e.useState()[0], (Ge !== null ? Ge.memoizedState : null) !== e && (we.flags |= 1024), t;
  }
  function ps() {
    var e = Nr !== 0;
    return Nr = 0, e;
  }
  function ms(e, t, l) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l;
  }
  function hs(e) {
    if (Mr) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      Mr = !1;
    }
    el = 0, it = Ge = we = null, ea = !1, so = Nr = 0, ta = null;
  }
  function At() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return it === null ? we.memoizedState = it = e : it = it.next = e, it;
  }
  function et() {
    if (Ge === null) {
      var e = we.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Ge.next;
    var t = it === null ? we.memoizedState : it.next;
    if (t !== null)
      it = t, Ge = e;
    else {
      if (e === null)
        throw we.alternate === null ? Error(r(467)) : Error(r(310));
      Ge = e, e = {
        memoizedState: Ge.memoizedState,
        baseState: Ge.baseState,
        baseQueue: Ge.baseQueue,
        queue: Ge.queue,
        next: null
      }, it === null ? we.memoizedState = it = e : it = it.next = e;
    }
    return it;
  }
  function zr() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function fo(e) {
    var t = so;
    return so += 1, ta === null && (ta = []), e = Qp(ta, e, t), t = we, (it === null ? t.memoizedState : it.next) === null && (t = t.alternate, te.H = t === null || t.memoizedState === null ? Bm : Pm), e;
  }
  function jr(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return fo(e);
      if (e.$$typeof === B) return;
      if (e.$$typeof === pe) return yt(e);
    }
    throw Error(r(438, String(e)));
  }
  function vs(e) {
    var t = null, l = we.updateQueue;
    if (l !== null && (t = l.memoCache), t == null) {
      var i = we.alternate;
      i !== null && (i = i.updateQueue, i !== null && (i = i.memoCache, i != null && (t = {
        data: i.data.map(function(u) {
          return u.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), l === null && (l = zr(), we.updateQueue = l), l.memoCache = t, l = t.data[t.index], l === void 0)
      for (l = t.data[t.index] = Array(e), i = 0; i < e; i++)
        l[i] = Ue;
    return t.index++, l;
  }
  function tl(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Ur(e) {
    var t = et();
    return ys(t, Ge, e);
  }
  function ys(e, t, l) {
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
      var b = g = null, T = null, L = t, G = !1;
      do {
        var F = L.lane & -536870913;
        if (F !== L.lane ? (De & F) === F : (el & F) === F) {
          var j = L.revertLane;
          if (j === 0)
            T !== null && (T = T.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: L.action,
              hasEagerState: L.hasEagerState,
              eagerState: L.eagerState,
              next: null
            }), F === mi && (G = !0);
          else if ((el & j) === j) {
            L = L.next, j === mi && (G = !0);
            continue;
          } else
            F = {
              lane: 0,
              revertLane: L.revertLane,
              gesture: null,
              action: L.action,
              hasEagerState: L.hasEagerState,
              eagerState: L.eagerState,
              next: null
            }, T === null ? (b = T = F, g = c) : T = T.next = F, we.lanes |= j, Ll |= j;
          F = L.action, bi && l(c, F), c = L.hasEagerState ? L.eagerState : l(c, F);
        } else
          j = {
            lane: F,
            revertLane: L.revertLane,
            gesture: L.gesture,
            action: L.action,
            hasEagerState: L.hasEagerState,
            eagerState: L.eagerState,
            next: null
          }, T === null ? (b = T = j, g = c) : T = T.next = j, we.lanes |= F, Ll |= F;
        L = L.next;
      } while (L !== null && L !== t);
      if (T === null ? g = c : T.next = b, !Yt(c, e.memoizedState) && (at = !0, G && (l = Ki, l !== null)))
        throw l;
      e.memoizedState = c, e.baseState = g, e.baseQueue = T, i.lastRenderedState = c;
    }
    return u === null && (i.lanes = 0), [e.memoizedState, i.dispatch];
  }
  function xs(e) {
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
  function om(e, t, l) {
    var i = we, u = et(), c = Ee;
    if (c) {
      if (l === void 0) throw Error(r(407));
      l = l();
    } else l = t();
    var g = !Yt(
      (Ge || u).memoizedState,
      l
    );
    if (g && (u.memoizedState = l, at = !0), u = u.queue, Cs(cm.bind(null, i, u, e), [
      e
    ]), e = u.getSnapshot !== t || g || it !== null && (it.memoizedState.tag & 1) !== 0, na(
      e ? 9 : 8,
      { destroy: void 0 },
      um.bind(null, i, u, l, t),
      null
    ), e) {
      if (i.flags |= 2048, Ye === null) throw Error(r(349));
      c || (el & 127) !== 0 || rm(i, t, l);
    }
    return l;
  }
  function rm(e, t, l) {
    e.flags |= 16384, e = { getSnapshot: t, value: l }, t = we.updateQueue, t === null ? (t = zr(), we.updateQueue = t, t.stores = [e]) : (l = t.stores, l === null ? t.stores = [e] : l.push(e));
  }
  function um(e, t, l, i) {
    t.value = l, t.getSnapshot = i, sm(t) && fm(e);
  }
  function cm(e, t, l) {
    return l(function() {
      sm(t) && fm(e);
    });
  }
  function sm(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var l = t();
      return !Yt(e, l);
    } catch {
      return !0;
    }
  }
  function fm(e) {
    var t = ci(e, 2);
    t !== null && Ht(t, e, 2);
  }
  function bs(e) {
    var t = At();
    if (typeof e == "function") {
      var l = e;
      if (e = l(), bi) {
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
      lastRenderedReducer: tl,
      lastRenderedState: e
    }, t;
  }
  function dm(e, t, l, i) {
    return e.baseState = l, ys(
      e,
      Ge,
      typeof i == "function" ? i : tl
    );
  }
  function VS(e, t, l, i, u) {
    if (Vr(e)) throw Error(r(485));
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
      te.T !== null ? l(!0) : c.isTransition = !1, i(c), l = t.pending, l === null ? (c.next = t.pending = c, gm(t, c)) : (c.next = l.next, t.pending = l.next = c);
    }
  }
  function gm(e, t) {
    var l = t.action, i = t.payload, u = e.state;
    if (t.isTransition) {
      var c = te.T, g = {};
      g.types = c !== null ? c.types : null, te.T = g;
      try {
        var b = l(u, i), T = te.S;
        T !== null && T(g, b), pm(e, t, b);
      } catch (L) {
        Ss(e, t, L);
      } finally {
        c !== null && g.types !== null && (c.types = g.types), te.T = c;
      }
    } else
      try {
        c = l(u, i), pm(e, t, c);
      } catch (L) {
        Ss(e, t, L);
      }
  }
  function pm(e, t, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(i) {
        mm(e, t, i);
      },
      function(i) {
        return Ss(e, t, i);
      }
    ) : mm(e, t, l);
  }
  function mm(e, t, l) {
    t.status = "fulfilled", t.value = l, hm(t), e.state = l, t = e.pending, t !== null && (l = t.next, l === t ? e.pending = null : (l = l.next, t.next = l, gm(e, l)));
  }
  function Ss(e, t, l) {
    var i = e.pending;
    if (e.pending = null, i !== null) {
      i = i.next;
      do
        t.status = "rejected", t.reason = l, hm(t), t = t.next;
      while (t !== i);
    }
    e.action = null;
  }
  function hm(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function vm(e, t) {
    return t;
  }
  function ym(e, t) {
    if (Ee) {
      var l = Ye.formState;
      if (l !== null) {
        e: {
          var i = we;
          if (Ee) {
            if (ke) {
              t: {
                for (var u = ke, c = rn; u.nodeType !== 8; ) {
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
                ke = cn(
                  u.nextSibling
                ), i = u.data === "F!";
                break e;
              }
            }
            _l(i);
          }
          i = !1;
        }
        i && (t = l[0]);
      }
    }
    return l = At(), l.memoizedState = l.baseState = t, i = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: vm,
      lastRenderedState: t
    }, l.queue = i, l = Hm.bind(
      null,
      we,
      i
    ), i.dispatch = l, i = bs(!1), c = Ts.bind(
      null,
      we,
      !1,
      i.queue
    ), i = At(), u = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, i.queue = u, l = VS.bind(
      null,
      we,
      u,
      c,
      l
    ), u.dispatch = l, i.memoizedState = e, [t, l, !1];
  }
  function xm(e) {
    var t = et();
    return bm(t, Ge, e);
  }
  function bm(e, t, l) {
    if (t = ys(
      e,
      t,
      vm
    )[0], e = Ur(tl)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var i = fo(t);
      } catch (g) {
        throw g === Ji ? Er : g;
      }
    else i = t;
    t = et();
    var u = t.queue, c = u.dispatch;
    return l !== t.memoizedState && (we.flags |= 2048, na(
      9,
      { destroy: void 0 },
      IS.bind(null, u, l),
      null
    )), [i, c, e];
  }
  function IS(e, t) {
    e.action = t;
  }
  function Sm(e) {
    var t = et(), l = Ge;
    if (l !== null)
      return bm(t, l, e);
    et(), t = t.memoizedState, l = et();
    var i = l.queue.dispatch;
    return l.memoizedState = e, [t, i, !1];
  }
  function na(e, t, l, i) {
    return e = { tag: e, create: l, deps: i, inst: t, next: null }, t = we.updateQueue, t === null && (t = zr(), we.updateQueue = t), l = t.lastEffect, l === null ? t.lastEffect = e.next = e : (i = l.next, l.next = e, e.next = i, t.lastEffect = e), e;
  }
  function Cm() {
    return et().memoizedState;
  }
  function Lr(e, t, l, i) {
    var u = At();
    we.flags |= e, u.memoizedState = na(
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
    Ge !== null && i !== null && ds(i, Ge.memoizedState.deps) ? u.memoizedState = na(t, c, l, i) : (we.flags |= e, u.memoizedState = na(
      1 | t,
      c,
      l,
      i
    ));
  }
  function wm(e, t) {
    Lr(8390656, 8, e, t);
  }
  function Cs(e, t) {
    Hr(2048, 8, e, t);
  }
  function BS(e) {
    we.flags |= 4;
    var t = we.updateQueue;
    if (t === null)
      t = zr(), we.updateQueue = t, t.events = [e];
    else {
      var l = t.events;
      l === null ? t.events = [e] : l.push(e);
    }
  }
  function _m(e) {
    var t = et().memoizedState;
    return BS({ ref: t, nextImpl: e }), function() {
      if ((Le & 2) !== 0) throw Error(r(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function Em(e, t) {
    return Hr(4, 2, e, t);
  }
  function Rm(e, t) {
    return Hr(4, 4, e, t);
  }
  function Tm(e, t) {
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
  function Om(e, t, l) {
    l = l != null ? l.concat([e]) : null, Hr(4, 4, Tm.bind(null, t, e), l);
  }
  function ws() {
  }
  function Am(e, t) {
    var l = et();
    t = t === void 0 ? null : t;
    var i = l.memoizedState;
    return t !== null && ds(t, i[1]) ? i[0] : (l.memoizedState = [e, t], e);
  }
  function Dm(e, t) {
    var l = et();
    t = t === void 0 ? null : t;
    var i = l.memoizedState;
    if (t !== null && ds(t, i[1]))
      return i[0];
    if (i = e(), bi) {
      xl(!0);
      try {
        e();
      } finally {
        xl(!1);
      }
    }
    return l.memoizedState = [i, t], i;
  }
  function _s(e, t, l) {
    return l === void 0 || (el & 1073741824) !== 0 && (De & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = l, e = Bh(), we.lanes |= e, Ll |= e, l);
  }
  function Mm(e, t, l, i) {
    return Yt(l, t) ? l : Dl.current !== null ? (e = _s(e, l, i), Yt(e, t) || (at = !0), e) : (el & 106) === 0 || (el & 1073741824) !== 0 && (De & 261930) === 0 ? (at = !0, e.memoizedState = l) : (e = Bh(), we.lanes |= e, Ll |= e, t);
  }
  function Nm(e, t, l, i, u) {
    var c = re.p;
    re.p = c !== 0 && 8 > c ? c : 8;
    var g = te.T, b = {};
    b.types = g !== null ? g.types : null, te.T = b, Ts(e, !1, t, l);
    try {
      var T = u(), L = te.S;
      if (L !== null && L(b, T), T !== null && typeof T == "object" && typeof T.then == "function") {
        var G = US(
          T,
          i
        );
        go(
          e,
          t,
          G,
          Qt(e)
        );
      } else
        go(
          e,
          t,
          i,
          Qt(e)
        );
    } catch (F) {
      go(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: F },
        Qt()
      );
    } finally {
      re.p = c, g !== null && b.types !== null && (g.types = b.types), te.T = g;
    }
  }
  function PS() {
  }
  function Es(e, t, l, i) {
    if (e.tag !== 5) throw Error(r(476));
    var u = zm(e).queue;
    Nm(
      e,
      u,
      t,
      Ce,
      l === null ? PS : function() {
        return jm(e), l(i);
      }
    );
  }
  function zm(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: Ce,
      baseState: Ce,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: tl,
        lastRenderedState: Ce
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
        lastRenderedReducer: tl,
        lastRenderedState: l
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function jm(e) {
    var t = zm(e);
    t.next === null && (t = e.alternate.memoizedState), go(
      e,
      t.next.queue,
      {},
      Qt()
    );
  }
  function Rs() {
    return yt(Sa);
  }
  function Um() {
    return et().memoizedState;
  }
  function Lm() {
    return et().memoizedState;
  }
  function qS(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var l = Qt();
          e = Ol(l);
          var i = Al(t, e, l);
          i !== null && (Ht(i, t, l), oo(i, t, l)), t = { cache: es() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function GS(e, t, l) {
    var i = Qt();
    l = {
      lane: i,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Vr(e) ? Vm(t, l) : (l = kc(e, t, l, i), l !== null && (Ht(l, e, i), Im(l, t, i)));
  }
  function Hm(e, t, l) {
    var i = Qt();
    go(e, t, l, i);
  }
  function go(e, t, l, i) {
    var u = {
      lane: i,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Vr(e)) Vm(t, u);
    else {
      var c = e.alternate;
      if (e.lanes === 0 && (c === null || c.lanes === 0) && (c = t.lastRenderedReducer, c !== null))
        try {
          var g = t.lastRenderedState, b = c(g, l);
          if (u.hasEagerState = !0, u.eagerState = b, Yt(b, g))
            return mr(e, t, u, 0), Ye === null && pr(), !1;
        } catch {
        } finally {
        }
      if (l = kc(e, t, u, i), l !== null)
        return Ht(l, e, i), Im(l, t, i), !0;
    }
    return !1;
  }
  function Ts(e, t, l, i) {
    if (i = {
      lane: 2,
      revertLane: yf(),
      gesture: null,
      action: i,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Vr(e)) {
      if (t) throw Error(r(479));
    } else
      t = kc(
        e,
        l,
        i,
        2
      ), t !== null && Ht(t, e, 2);
  }
  function Vr(e) {
    var t = e.alternate;
    return e === we || t !== null && t === we;
  }
  function Vm(e, t) {
    ea = Mr = !0;
    var l = e.pending;
    l === null ? t.next = t : (t.next = l.next, l.next = t), e.pending = t;
  }
  function Im(e, t, l) {
    if ((l & 4194048) !== 0) {
      var i = t.lanes;
      i &= e.pendingLanes, l |= i, t.lanes = l, Bg(e, l);
    }
  }
  var Ir = {
    readContext: yt,
    use: jr,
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
  }, Bm = {
    readContext: yt,
    use: jr,
    useCallback: function(e, t) {
      return At().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: yt,
    useEffect: wm,
    useImperativeHandle: function(e, t, l) {
      l = l != null ? l.concat([e]) : null, Lr(
        4194308,
        4,
        Tm.bind(null, t, e),
        l
      );
    },
    useLayoutEffect: function(e, t) {
      return Lr(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      Lr(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var l = At();
      t = t === void 0 ? null : t;
      var i = e();
      if (bi) {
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
      var i = At();
      if (l !== void 0) {
        var u = l(t);
        if (bi) {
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
      }, i.queue = e, e = e.dispatch = GS.bind(
        null,
        we,
        e
      ), [i.memoizedState, e];
    },
    useRef: function(e) {
      var t = At();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = bs(e);
      var t = e.queue, l = Hm.bind(null, we, t);
      return t.dispatch = l, [e.memoizedState, l];
    },
    useDebugValue: ws,
    useDeferredValue: function(e, t) {
      var l = At();
      return _s(l, e, t);
    },
    useTransition: function() {
      var e = bs(!1);
      return e = Nm.bind(
        null,
        we,
        e.queue,
        !0,
        !1
      ), At().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, l) {
      var i = we, u = At();
      if (Ee) {
        if (l === void 0)
          throw Error(r(407));
        l = l();
      } else {
        if (l = t(), Ye === null)
          throw Error(r(349));
        (De & 127) !== 0 || rm(i, t, l);
      }
      u.memoizedState = l;
      var c = { value: l, getSnapshot: t };
      return u.queue = c, wm(cm.bind(null, i, c, e), [
        e
      ]), i.flags |= 2048, na(
        9,
        { destroy: void 0 },
        um.bind(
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
      var e = At(), t = Ye.identifierPrefix;
      if (Ee) {
        var l = En, i = _n;
        l = (i & ~(1 << 32 - qt(i) - 1)).toString(32) + l, t = "_" + t + "R_" + l, l = Nr++, 0 < l && (t += "H" + l.toString(32)), t += "_";
      } else
        l = LS++, t = "_" + t + "r_" + l.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: Rs,
    useFormState: ym,
    useActionState: ym,
    useOptimistic: function(e) {
      var t = At();
      t.memoizedState = t.baseState = e;
      var l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = l, t = Ts.bind(
        null,
        we,
        !0,
        l
      ), l.dispatch = t, [e, t];
    },
    useMemoCache: vs,
    useCacheRefresh: function() {
      return At().memoizedState = qS.bind(
        null,
        we
      );
    },
    useEffectEvent: function(e) {
      var t = At(), l = { impl: e };
      return t.memoizedState = l, function() {
        if ((Le & 2) !== 0)
          throw Error(r(440));
        return l.impl.apply(void 0, arguments);
      };
    }
  }, Pm = {
    readContext: yt,
    use: jr,
    useCallback: Am,
    useContext: yt,
    useEffect: Cs,
    useImperativeHandle: Om,
    useInsertionEffect: Em,
    useLayoutEffect: Rm,
    useMemo: Dm,
    useReducer: Ur,
    useRef: Cm,
    useState: function() {
      return Ur(tl);
    },
    useDebugValue: ws,
    useDeferredValue: function(e, t) {
      var l = et();
      return Mm(
        l,
        Ge.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Ur(tl)[0], t = et().memoizedState;
      return [
        typeof e == "boolean" ? e : fo(e),
        t
      ];
    },
    useSyncExternalStore: om,
    useId: Um,
    useHostTransitionStatus: Rs,
    useFormState: xm,
    useActionState: xm,
    useOptimistic: function(e, t) {
      var l = et();
      return dm(l, Ge, e, t);
    },
    useMemoCache: vs,
    useCacheRefresh: Lm,
    useEffectEvent: _m
  }, YS = {
    readContext: yt,
    use: jr,
    useCallback: Am,
    useContext: yt,
    useEffect: Cs,
    useImperativeHandle: Om,
    useInsertionEffect: Em,
    useLayoutEffect: Rm,
    useMemo: Dm,
    useReducer: xs,
    useRef: Cm,
    useState: function() {
      return xs(tl);
    },
    useDebugValue: ws,
    useDeferredValue: function(e, t) {
      var l = et();
      return Ge === null ? _s(l, e, t) : Mm(
        l,
        Ge.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = xs(tl)[0], t = et().memoizedState;
      return [
        typeof e == "boolean" ? e : fo(e),
        t
      ];
    },
    useSyncExternalStore: om,
    useId: Um,
    useHostTransitionStatus: Rs,
    useFormState: Sm,
    useActionState: Sm,
    useOptimistic: function(e, t) {
      var l = et();
      return Ge !== null ? dm(l, Ge, e, t) : (l.baseState = e, [e, l.queue.dispatch]);
    },
    useMemoCache: vs,
    useCacheRefresh: Lm,
    useEffectEvent: _m
  };
  function Os(e, t, l, i) {
    t = e.memoizedState, l = l(i, t), l = l == null ? t : I({}, t, l), e.memoizedState = l, e.lanes === 0 && (e.updateQueue.baseState = l);
  }
  var As = {
    enqueueSetState: function(e, t, l) {
      e = e._reactInternals;
      var i = Qt(), u = Ol(i);
      u.payload = t, l != null && (u.callback = l), t = Al(e, u, i), t !== null && (Ht(t, e, i), oo(t, e, i));
    },
    enqueueReplaceState: function(e, t, l) {
      e = e._reactInternals;
      var i = Qt(), u = Ol(i);
      u.tag = 1, u.payload = t, l != null && (u.callback = l), t = Al(e, u, i), t !== null && (Ht(t, e, i), oo(t, e, i));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var l = Qt(), i = Ol(l);
      i.tag = 2, t != null && (i.callback = t), t = Al(e, i, l), t !== null && (Ht(t, e, l), oo(t, e, l));
    }
  };
  function qm(e, t, l, i, u, c, g) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(i, c, g) : t.prototype && t.prototype.isPureReactComponent ? !Ja(l, i) || !Ja(u, c) : !0;
  }
  function Gm(e, t, l, i) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(l, i), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(l, i), t.state !== e && As.enqueueReplaceState(t, t.state, null);
  }
  function Si(e, t) {
    var l = t;
    if ("ref" in t) {
      l = {};
      for (var i in t)
        i !== "ref" && (l[i] = t[i]);
    }
    if (e = e.defaultProps) {
      l === t && (l = I({}, l));
      for (var u in e)
        l[u] === void 0 && (l[u] = e[u]);
    }
    return l;
  }
  function Ym(e) {
    gr(e);
  }
  function km(e) {
    console.error(e);
  }
  function Fm(e) {
    gr(e);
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
  function Xm(e, t, l) {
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
  function Ds(e, t, l) {
    return l = Ol(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      Br(e, t);
    }, l;
  }
  function $m(e) {
    return e = Ol(e), e.tag = 3, e;
  }
  function Qm(e, t, l, i) {
    var u = l.type.getDerivedStateFromError;
    if (typeof u == "function") {
      var c = i.value;
      e.payload = function() {
        return u(c);
      }, e.callback = function() {
        Xm(t, l, i);
      };
    }
    var g = l.stateNode;
    g !== null && typeof g.componentDidCatch == "function" && (e.callback = function() {
      Xm(t, l, i), typeof u != "function" && (Hl === null ? Hl = /* @__PURE__ */ new Set([this]) : Hl.add(this));
      var b = i.stack;
      this.componentDidCatch(i.value, {
        componentStack: b !== null ? b : ""
      });
    });
  }
  function kS(e, t, l, i, u) {
    if (l.flags |= 32768, i !== null && typeof i == "object" && typeof i.then == "function") {
      if (t = l.alternate, t !== null && gi(
        t,
        l,
        u,
        !0
      ), l = xt.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
          case 19:
            return Et === null ? ru() : l.alternate === null && Je === 0 && (Je = 3), l.flags &= -257, l.flags |= 65536, l.lanes = u, i === Rr ? l.flags |= 16384 : (t = l.updateQueue, t === null ? l.updateQueue = /* @__PURE__ */ new Set([i]) : t.add(i), mf(e, i, u)), !1;
          case 22:
            return l.flags |= 65536, i === Rr ? l.flags |= 16384 : (t = l.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([i])
            }, l.updateQueue = t) : (l = t.retryQueue, l === null ? t.retryQueue = /* @__PURE__ */ new Set([i]) : l.add(i)), mf(e, i, u)), !1;
        }
        throw Error(r(435, l.tag));
      }
      return mf(e, i, u), ru(), !1;
    }
    if (Ee)
      return t = xt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = u, i !== Zc && (e = Error(r(422), { cause: i }), to(ln(e, l)))) : (i !== Zc && (t = Error(r(423), {
        cause: i
      }), to(
        ln(t, l)
      )), e = e.current.alternate, e.flags |= 65536, u &= -u, e.lanes |= u, i = ln(i, l), u = Ds(
        e.stateNode,
        i,
        u
      ), os(e, u), Je !== 4 && (Je = 2)), !1;
    var c = Error(r(520), { cause: i });
    if (c = ln(c, l), So === null ? So = [c] : So.push(c), Je !== 4 && (Je = 2), t === null) return !0;
    i = ln(i, l), l = t;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, e = u & -u, l.lanes |= e, e = Ds(l.stateNode, i, e), os(l, e), !1;
        case 1:
          if (t = l.type, c = l.stateNode, (l.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || c !== null && typeof c.componentDidCatch == "function" && (Hl === null || !Hl.has(c))))
            return l.flags |= 65536, u &= -u, l.lanes |= u, u = $m(u), Qm(
              u,
              e,
              l,
              i
            ), os(l, u), !1;
          break;
        case 22:
          if (l.memoizedState !== null)
            return l.flags |= 65536, !1;
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var Ms = Error(r(461)), at = !1;
  function ut(e, t, l, i) {
    t.child = e === null ? Wp(t, null, l, i) : xi(
      t,
      e.child,
      l,
      i
    );
  }
  function Zm(e, t, l, i, u) {
    l = l.render;
    var c = t.ref;
    if ("ref" in i) {
      var g = {};
      for (var b in i)
        b !== "ref" && (g[b] = i[b]);
    } else g = i;
    return pi(t), i = gs(
      e,
      t,
      l,
      g,
      c,
      u
    ), b = ps(), e !== null && !at ? (ms(e, t, u), nl(e, t, u)) : (Ee && b && xr(t), t.flags |= 1, ut(e, t, i, u), t.child);
  }
  function Km(e, t, l, i, u) {
    if (e === null) {
      var c = l.type;
      return typeof c == "function" && !Fc(c) && c.defaultProps === void 0 && l.compare === null ? (t.tag = 15, t.type = c, Jm(
        e,
        t,
        c,
        i,
        u
      )) : (e = vr(
        l.type,
        null,
        i,
        t,
        t.mode,
        u
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (c = e.child, !Is(e, u)) {
      var g = c.memoizedProps;
      if (l = l.compare, l = l !== null ? l : Ja, l(g, i) && e.ref === t.ref)
        return nl(e, t, u);
    }
    return t.flags |= 1, e = Zn(c, i), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Jm(e, t, l, i, u) {
    if (e !== null) {
      var c = e.memoizedProps;
      if (Ja(c, i) && e.ref === t.ref)
        if (at = !1, t.pendingProps = i = c, Is(e, u))
          (e.flags & 131072) !== 0 && (at = !0);
        else
          return t.lanes = e.lanes, nl(e, t, u);
    }
    return Ns(
      e,
      t,
      l,
      i,
      u
    );
  }
  function Wm(e, t, l, i) {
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
        return eh(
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
        ), c !== null ? nm(t, c) : us(), lm(t);
      else
        return i = t.lanes = 536870912, eh(
          e,
          t,
          c !== null ? c.baseLanes | l : l,
          l,
          i
        );
    } else
      c !== null ? (_r(t, c.cachePool), nm(t, c), Nl(), t.memoizedState = null) : (e !== null && _r(t, null), us(), Nl());
    return ut(e, t, u, l), t.child;
  }
  function po(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function eh(e, t, l, i, u) {
    var c = ns();
    return c = c === null ? null : { parent: lt._currentValue, pool: c }, t.memoizedState = {
      baseLanes: l,
      cachePool: c
    }, e !== null && _r(t, null), us(), lm(t), e !== null && gi(e, t, i, !0), t.childLanes = u, null;
  }
  function Pr(e, t) {
    return t = qr(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function th(e, t, l) {
    return xi(t, e.child, null, l), e = Pr(t, t.pendingProps), e.flags |= 2, kt(t), t.memoizedState = null, e;
  }
  function FS(e, t, l) {
    var i = t.pendingProps, u = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (Ee) {
        if (i.mode === "hidden")
          return e = Pr(t, i), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, po(null, e);
        if (ss(t), (e = ke) ? (e = Tv(
          e,
          rn
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Cl !== null ? { id: _n, overflow: En } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = Vp(e), l.return = t, t.child = l, pt = t, ke = null)) : e = null, e === null) throw _l(t);
        return t.lanes = 536870912, null;
      }
      return Pr(t, i);
    }
    var c = e.memoizedState;
    if (c !== null) {
      var g = c.dehydrated;
      if (ss(t), u)
        if (t.flags & 256)
          t.flags &= -257, t = th(
            e,
            t,
            l
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(r(558));
      else if (at || gi(e, t, l, !1), u = (l & e.childLanes) !== 0, at || u) {
        if (Dl.current === null) {
          if (i = Ye, i !== null && (g = Pg(i, l), g !== 0 && g !== c.retryLane))
            throw c.retryLane = g, ci(e, g), Ht(i, e, g), Ms;
          ru();
        }
        t = th(
          e,
          t,
          l
        );
      } else
        e = c.treeContext, ke = cn(g.nextSibling), pt = t, Ee = !0, wl = null, rn = !1, e !== null && Pp(t, e), t = Pr(t, i), t.flags |= 134221824;
      return t;
    }
    return e = Zn(e.child, {
      mode: i.mode,
      children: i.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function la(e, t) {
    var l = t.ref;
    if (l === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object")
        throw Error(r(284));
      (e === null || e.ref !== l) && (t.flags |= 4194816);
    }
  }
  function Ns(e, t, l, i, u) {
    return pi(t), l = gs(
      e,
      t,
      l,
      i,
      void 0,
      u
    ), i = ps(), e !== null && !at ? (ms(e, t, u), nl(e, t, u)) : (Ee && i && xr(t), t.flags |= 1, ut(e, t, l, u), t.child);
  }
  function nh(e, t, l, i, u, c) {
    return pi(t), t.updateQueue = null, l = am(
      t,
      i,
      l,
      u
    ), im(e), i = ps(), e !== null && !at ? (ms(e, t, c), nl(e, t, c)) : (Ee && i && xr(t), t.flags |= 1, ut(e, t, l, c), t.child);
  }
  function lh(e, t, l, i, u) {
    if (pi(t), t.stateNode === null) {
      var c = Xi, g = l.contextType;
      typeof g == "object" && g !== null && (c = yt(g)), c = new l(i, c), t.memoizedState = c.state !== null && c.state !== void 0 ? c.state : null, c.updater = As, t.stateNode = c, c._reactInternals = t, c = t.stateNode, c.props = i, c.state = t.memoizedState, c.refs = {}, is(t), g = l.contextType, c.context = typeof g == "object" && g !== null ? yt(g) : Xi, c.state = t.memoizedState, g = l.getDerivedStateFromProps, typeof g == "function" && (Os(
        t,
        l,
        g,
        i
      ), c.state = t.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof c.getSnapshotBeforeUpdate == "function" || typeof c.UNSAFE_componentWillMount != "function" && typeof c.componentWillMount != "function" || (g = c.state, typeof c.componentWillMount == "function" && c.componentWillMount(), typeof c.UNSAFE_componentWillMount == "function" && c.UNSAFE_componentWillMount(), g !== c.state && As.enqueueReplaceState(c, c.state, null), uo(t, i, c, u), ro(), c.state = t.memoizedState), typeof c.componentDidMount == "function" && (t.flags |= 4194308), i = !0;
    } else if (e === null) {
      c = t.stateNode;
      var b = t.memoizedProps, T = Si(l, b);
      c.props = T;
      var L = c.context, G = l.contextType;
      g = Xi, typeof G == "object" && G !== null && (g = yt(G));
      var F = l.getDerivedStateFromProps;
      G = typeof F == "function" || typeof c.getSnapshotBeforeUpdate == "function", b = t.pendingProps !== b, G || typeof c.UNSAFE_componentWillReceiveProps != "function" && typeof c.componentWillReceiveProps != "function" || (b || L !== g) && Gm(
        t,
        c,
        i,
        g
      ), Tl = !1;
      var j = t.memoizedState;
      c.state = j, uo(t, i, c, u), ro(), L = t.memoizedState, b || j !== L || Tl ? (typeof F == "function" && (Os(
        t,
        l,
        F,
        i
      ), L = t.memoizedState), (T = Tl || qm(
        t,
        l,
        T,
        i,
        j,
        L,
        g
      )) ? (G || typeof c.UNSAFE_componentWillMount != "function" && typeof c.componentWillMount != "function" || (typeof c.componentWillMount == "function" && c.componentWillMount(), typeof c.UNSAFE_componentWillMount == "function" && c.UNSAFE_componentWillMount()), typeof c.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof c.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = i, t.memoizedState = L), c.props = i, c.state = L, c.context = g, i = T) : (typeof c.componentDidMount == "function" && (t.flags |= 4194308), i = !1);
    } else {
      c = t.stateNode, as(e, t), g = t.memoizedProps, G = Si(l, g), c.props = G, F = t.pendingProps, j = c.context, L = l.contextType, T = Xi, typeof L == "object" && L !== null && (T = yt(L)), b = l.getDerivedStateFromProps, (L = typeof b == "function" || typeof c.getSnapshotBeforeUpdate == "function") || typeof c.UNSAFE_componentWillReceiveProps != "function" && typeof c.componentWillReceiveProps != "function" || (g !== F || j !== T) && Gm(
        t,
        c,
        i,
        T
      ), Tl = !1, j = t.memoizedState, c.state = j, uo(t, i, c, u), ro();
      var q = t.memoizedState;
      g !== F || j !== q || Tl || e !== null && e.dependencies !== null && Cr(e.dependencies) ? (typeof b == "function" && (Os(
        t,
        l,
        b,
        i
      ), q = t.memoizedState), (G = Tl || qm(
        t,
        l,
        G,
        i,
        j,
        q,
        T
      ) || e !== null && e.dependencies !== null && Cr(e.dependencies)) ? (L || typeof c.UNSAFE_componentWillUpdate != "function" && typeof c.componentWillUpdate != "function" || (typeof c.componentWillUpdate == "function" && c.componentWillUpdate(i, q, T), typeof c.UNSAFE_componentWillUpdate == "function" && c.UNSAFE_componentWillUpdate(
        i,
        q,
        T
      )), typeof c.componentDidUpdate == "function" && (t.flags |= 4), typeof c.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof c.componentDidUpdate != "function" || g === e.memoizedProps && j === e.memoizedState || (t.flags |= 4), typeof c.getSnapshotBeforeUpdate != "function" || g === e.memoizedProps && j === e.memoizedState || (t.flags |= 1024), t.memoizedProps = i, t.memoizedState = q), c.props = i, c.state = q, c.context = T, i = G) : (typeof c.componentDidUpdate != "function" || g === e.memoizedProps && j === e.memoizedState || (t.flags |= 4), typeof c.getSnapshotBeforeUpdate != "function" || g === e.memoizedProps && j === e.memoizedState || (t.flags |= 1024), i = !1);
    }
    return c = i, la(e, t), i = (t.flags & 128) !== 0, c || i ? (c = t.stateNode, l = i && typeof l.getDerivedStateFromError != "function" ? null : c.render(), t.flags |= 1, e !== null && i ? (t.child = xi(
      t,
      e.child,
      null,
      u
    ), t.child = xi(
      t,
      null,
      l,
      u
    )) : ut(e, t, l, u), t.memoizedState = c.state, e = t.child) : e = nl(
      e,
      t,
      u
    ), e;
  }
  function ih(e, t, l, i) {
    return fi(), t.flags |= 256, ut(e, t, l, i), t.child;
  }
  var zs = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function js(e) {
    return { baseLanes: e, cachePool: Xp() };
  }
  function Us(e, t, l) {
    return e = e !== null ? e.childLanes & ~l : 0, t && (e |= $t), e;
  }
  function ah(e, t, l) {
    var i = t.pendingProps, u = !1, c = (t.flags & 128) !== 0, g;
    if ((g = c) || (g = e !== null && e.memoizedState === null ? !1 : (bt.current & 2) !== 0), g && (u = !0, t.flags &= -129), g = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (Ee) {
        if (u ? Ml(t) : Nl(), (e = ke) ? (e = Tv(
          e,
          rn
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Cl !== null ? { id: _n, overflow: En } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = Vp(e), l.return = t, t.child = l, pt = t, ke = null)) : e = null, e === null) throw _l(t);
        return Uf(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return c = i.children, i = i.fallback, u ? (Nl(), u = t.mode, c = qr(
        { mode: "hidden", children: c },
        u
      ), i = si(
        i,
        u,
        l,
        null
      ), c.return = t, i.return = t, c.sibling = i, t.child = c, i = t.child, i.memoizedState = js(l), i.childLanes = Us(
        e,
        g,
        l
      ), t.memoizedState = zs, po(null, i)) : (Ml(t), Ls(t, c));
    }
    var b = e.memoizedState;
    if (b !== null) {
      var T = b.dehydrated;
      if (T !== null)
        return XS(
          e,
          t,
          c,
          g,
          i,
          T,
          b,
          l
        );
    }
    return u ? (Nl(), u = i.fallback, c = t.mode, b = e.child, T = b.sibling, i = Zn(b, {
      mode: "hidden",
      children: i.children
    }), i.subtreeFlags = b.subtreeFlags & 1206910976, T !== null ? u = Zn(T, u) : (u = si(
      u,
      c,
      l,
      null
    ), u.flags |= 2), u.return = t, i.return = t, i.sibling = u, t.child = i, po(null, i), i = t.child, u = e.child.memoizedState, u === null ? u = js(l) : (c = u.cachePool, c !== null ? (b = lt._currentValue, c = c.parent !== b ? { parent: b, pool: b } : c) : c = Xp(), u = {
      baseLanes: u.baseLanes | l,
      cachePool: c
    }), i.memoizedState = u, i.childLanes = Us(
      e,
      g,
      l
    ), t.memoizedState = zs, po(e.child, i)) : (Ml(t), l = e.child, e = l.sibling, l = Zn(l, {
      mode: "visible",
      children: i.children
    }), l.return = t, l.sibling = null, e !== null && (g = t.deletions, g === null ? (t.deletions = [e], t.flags |= 16) : g.push(e)), t.child = l, t.memoizedState = null, l);
  }
  function Ls(e, t) {
    return t = qr(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function qr(e, t) {
    return e = zt(22, e, null, t), e.lanes = 0, e;
  }
  function Gr(e, t, l) {
    return xi(t, e.child, null, l), e = Ls(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function XS(e, t, l, i, u, c, g, b) {
    if (l)
      return t.flags & 256 ? (Ml(t), t.flags &= -257, Gr(
        e,
        t,
        b
      )) : t.memoizedState !== null ? (Nl(), t.child = e.child, t.flags |= 128, null) : (Nl(), c = u.fallback, g = t.mode, u = qr(
        { mode: "visible", children: u.children },
        g
      ), c = si(
        c,
        g,
        b,
        null
      ), c.flags |= 2, u.return = t, c.return = t, u.sibling = c, t.child = u, xi(t, e.child, null, b), u = t.child, u.memoizedState = js(b), u.childLanes = Us(
        e,
        i,
        b
      ), t.memoizedState = zs, po(null, u));
    if (Ml(t), Uf(c)) {
      if (i = c.nextSibling && c.nextSibling.dataset, i) var T = i.dgst;
      return i = T, i !== "" && (u = Error(r(419)), u.stack = "", u.digest = i, to({ value: u, source: null, stack: null })), Gr(
        e,
        t,
        b
      );
    }
    if (at || gi(e, t, b, !1), i = (b & e.childLanes) !== 0, at || i) {
      if (Dl.current !== null)
        return Gr(
          e,
          t,
          b
        );
      if (i = Ye, i !== null && (u = Pg(
        i,
        b
      ), u !== 0 && u !== g.retryLane))
        throw g.retryLane = u, ci(e, u), Ht(i, e, u), Ms;
      return jf(c) || ru(), Gr(
        e,
        t,
        b
      );
    }
    return jf(c) ? (t.flags |= 192, t.child = e.child, null) : (e = g.treeContext, ke = cn(c.nextSibling), pt = t, Ee = !0, wl = null, rn = !1, e !== null && Pp(t, e), t = Ls(
      t,
      u.children
    ), t.flags |= 134221824, t);
  }
  function oh(e, t, l) {
    e.lanes |= t;
    var i = e.alternate;
    i !== null && (i.lanes |= t), Sr(e.return, t, l);
  }
  function rh(e) {
    for (var t = null; e !== null; ) {
      var l = e.alternate;
      l !== null && Dr(l) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function Yr(e, t, l, i, u, c) {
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
  function Hs(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var l = t.sibling;
      t.sibling = e.child, e.child = t, t = l;
    }
  }
  function Vs(e, t, l) {
    var i = t.pendingProps, u = i.revealOrder, c = i.tail;
    i = i.children;
    var g = bt.current;
    if (t.flags & 128)
      return co(t, g), null;
    var b = (g & 2) !== 0;
    if (b ? (g = g & 1 | 2, t.flags |= 128) : g &= 1, co(t, g), u === "backwards" && e !== null ? (Hs(e), ut(e, t, i, l), Hs(e)) : ut(e, t, i, l), i = Ee ? eo : 0, !b && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && oh(e, l, t);
        else if (e.tag === 19)
          oh(e, l, t);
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
        l = rh(t.child), l === null ? (u = t.child, t.child = null) : (u = l.sibling, l.sibling = null, Hs(t)), Yr(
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
          if (e = u.alternate, e !== null && Dr(e) === null) {
            t.child = u;
            break;
          }
          e = u.sibling, u.sibling = l, l = u, u = e;
        }
        Yr(
          t,
          !0,
          l,
          null,
          c,
          i
        );
        break;
      case "together":
        Yr(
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
        l = rh(t.child), l === null ? (u = t.child, t.child = null) : (u = l.sibling, l.sibling = null), Yr(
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
  function uh(e, t, l) {
    var i = t.pendingProps;
    return El(t, t.type, i.value), ut(e, t, i.children, l), t.child;
  }
  function nl(e, t, l) {
    if (e !== null && (t.dependencies = e.dependencies), Ll |= t.lanes, (l & t.childLanes) === 0)
      if (e !== null) {
        if (gi(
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
      for (e = t.child, l = Zn(e, e.pendingProps), t.child = l, l.return = t; e.sibling !== null; )
        e = e.sibling, l = l.sibling = Zn(e, e.pendingProps), l.return = t;
      l.sibling = null;
    }
    return t.child;
  }
  function Is(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && Cr(e)));
  }
  function $S(e, t, l) {
    switch (t.tag) {
      case 3:
        Qo(t, t.stateNode.containerInfo), El(t, lt, e.memoizedState.cache), fi();
        break;
      case 27:
      case 5:
        dc(t);
        break;
      case 4:
        Qo(t, t.stateNode.containerInfo);
        break;
      case 10:
        El(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, ss(t), null;
        break;
      case 13:
        var i = t.memoizedState;
        if (i !== null) {
          if (i.dehydrated !== null)
            return Ml(t), t.flags |= 128, null;
          i = gi(
            e,
            t,
            l,
            !1
          );
          var u = t.child.childLanes;
          return i || (l & u) !== 0 ? ah(e, t, l) : (Ml(t), e = nl(
            e,
            t,
            l
          ), e !== null ? e.sibling : null);
        }
        Ml(t);
        break;
      case 19:
        if (t.flags & 128)
          return Vs(
            e,
            t,
            l
          );
        if (u = (e.flags & 128) !== 0, i = (l & t.childLanes) !== 0, i || (gi(
          e,
          t,
          l,
          !1
        ), i = (l & t.childLanes) !== 0), u) {
          if (i)
            return Vs(
              e,
              t,
              l
            );
          t.flags |= 128;
        }
        if (u = t.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), co(t, bt.current), i) break;
        return null;
      case 22:
        return t.lanes = 0, Wm(
          e,
          t,
          l,
          t.pendingProps
        );
      case 24:
        El(t, lt, e.memoizedState.cache);
    }
    return nl(e, t, l);
  }
  function ch(e, t, l) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        at = !0;
      else {
        if (!Is(e, l) && (t.flags & 128) === 0)
          return at = !1, $S(
            e,
            t,
            l
          );
        at = (e.flags & 131072) !== 0;
      }
    else
      at = !1, Ee && (t.flags & 1048576) !== 0 && Bp(t, eo, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var i = t.pendingProps;
          if (e = vi(t.elementType), t.type = e, typeof e == "function")
            Fc(e) ? (i = Si(e, i), t.tag = 1, t = lh(
              null,
              t,
              e,
              i,
              l
            )) : (t.tag = 0, t = Ns(
              null,
              t,
              e,
              i,
              l
            ));
          else {
            if (e != null) {
              var u = e.$$typeof;
              if (u === X) {
                t.tag = 11, t = Zm(
                  null,
                  t,
                  e,
                  i,
                  l
                );
                break e;
              } else if (u === oe) {
                t.tag = 14, t = Km(
                  null,
                  t,
                  e,
                  i,
                  l
                );
                break e;
              } else if (u === pe) {
                t.tag = 10, t.type = e, t = uh(
                  null,
                  t,
                  l
                );
                break e;
              }
            }
            throw t = xe(e) || e, Error(r(306, t, ""));
          }
        }
        return t;
      case 0:
        return Ns(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 1:
        return i = t.type, u = Si(
          i,
          t.pendingProps
        ), lh(
          e,
          t,
          i,
          u,
          l
        );
      case 3:
        e: {
          if (Qo(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(r(387));
          i = t.pendingProps;
          var c = t.memoizedState;
          u = c.element, as(e, t), uo(t, i, null, l);
          var g = t.memoizedState;
          if (i = g.cache, El(t, lt, i), i !== c.cache && Wc(
            t,
            [lt],
            l,
            !0
          ), ro(), i = g.element, c.isDehydrated)
            if (c = {
              element: i,
              isDehydrated: !1,
              cache: g.cache
            }, t.updateQueue.baseState = c, t.memoizedState = c, t.flags & 256) {
              t = ih(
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
              ), to(u), t = ih(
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
              for (ke = cn(e.firstChild), pt = t, Ee = !0, wl = null, rn = !0, l = Wp(
                t,
                null,
                i,
                l
              ), t.child = l; l; )
                l.flags = l.flags & -3 | 134221824, l = l.sibling;
            }
          else {
            if (fi(), i === u) {
              t = nl(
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
        return la(e, t), e === null ? (l = jv(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = l : Ee || (t.stateNode = gv(
          t.type,
          t.pendingProps,
          Cn.current,
          t
        )) : t.memoizedState = jv(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return dc(t), e === null && Ee && (i = t.stateNode = Dv(
          t.type,
          t.pendingProps,
          Cn.current
        ), pt = t, rn = !0, u = ke, Bl(t.type) ? (Lf = u, ke = cn(i.firstChild)) : ke = u), ut(
          e,
          t,
          t.pendingProps.children,
          l
        ), la(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && Ee && ((u = i = ke) && (i = qC(
          i,
          t.type,
          t.pendingProps,
          rn
        ), i !== null ? (t.stateNode = i, pt = t, ke = cn(i.firstChild), rn = !1, u = !0) : u = !1), u || _l(t)), dc(t), u = t.type, c = t.pendingProps, g = e !== null ? e.memoizedProps : null, i = c.children, Tf(u, c) ? i = null : g !== null && Tf(u, g) && (t.flags |= 32), t.memoizedState !== null && (u = gs(
          e,
          t,
          HS,
          null,
          null,
          l
        ), Sa._currentValue = u), la(e, t), ut(e, t, i, l), t.child;
      case 6:
        return e === null && Ee && ((e = l = ke) && (l = GC(
          l,
          t.pendingProps,
          rn
        ), l !== null ? (t.stateNode = l, pt = t, ke = null, e = !0) : e = !1), e || _l(t)), null;
      case 13:
        return ah(e, t, l);
      case 4:
        return Qo(
          t,
          t.stateNode.containerInfo
        ), i = t.pendingProps, e === null ? t.child = xi(
          t,
          null,
          i,
          l
        ) : ut(e, t, i, l), t.child;
      case 11:
        return Zm(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 7:
        return i = t.pendingProps, la(e, t), ut(e, t, i, l), t.child;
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
        return uh(e, t, l);
      case 9:
        return u = t.type._context, i = t.pendingProps.children, pi(t), u = yt(u), i = i(u), t.flags |= 1, ut(e, t, i, l), t.child;
      case 14:
        return Km(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 15:
        return Jm(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 19:
        return Vs(e, t, l);
      case 31:
        return FS(e, t, l);
      case 22:
        return Wm(
          e,
          t,
          l,
          t.pendingProps
        );
      case 24:
        return pi(t), i = yt(lt), e === null ? (u = ns(), u === null && (u = Ye, c = es(), u.pooledCache = c, c.refCount++, c !== null && (u.pooledCacheLanes |= l), u = c), t.memoizedState = { parent: i, cache: u }, is(t), El(t, lt, u)) : ((e.lanes & l) !== 0 && (as(e, t), uo(t, null, null, l), ro()), u = e.memoizedState, c = t.memoizedState, u.parent !== i ? (u = { parent: i, cache: i }, t.memoizedState = u, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = u), El(t, lt, i)) : (i = c.cache, El(t, lt, i), i !== u.cache && Wc(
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
        }), i = t.pendingProps, i.name != null && i.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : Ee && xr(t), e !== null && e.memoizedProps.name !== i.name ? t.flags |= 4194816 : la(e, t), ut(e, t, i.children, l), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(r(156, t.tag));
  }
  function ll(e) {
    e.flags |= 4;
  }
  function Bs(e, t, l, i, u) {
    var c;
    if ((c = (e.mode & 32) !== 0) && (c = l === null ? Vv(t, i) : Vv(t, i) && (i.src !== l.src || i.srcSet !== l.srcSet)), c) {
      if (e.flags |= 16777216, (u & 335544128) === u)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (Yh()) e.flags |= 8192;
        else
          throw yi = Rr, ls;
    } else e.flags &= -16777217;
  }
  function sh(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !Iv(t))
      if (Yh()) e.flags |= 8192;
      else
        throw yi = Rr, ls;
  }
  function kr(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? Vg() : 536870912, e.lanes |= t, ua |= t);
  }
  function mo(e, t) {
    if (!Ee)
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
  function QS(e, t, l) {
    var i = t.pendingProps;
    switch (Qc(t), t.tag) {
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
        return l = t.stateNode, i = null, e !== null && (i = e.memoizedState.cache), t.memoizedState.cache !== i && (t.flags |= 2048), Wn(lt), ji(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (e === null || e.child === null) && (Zi(t) ? ll(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Kc())), Fe(t), null;
      case 26:
        var u = t.type, c = t.memoizedState;
        return e === null ? (ll(t), c !== null ? (Fe(t), sh(t, c)) : (Fe(t), Bs(
          t,
          u,
          null,
          i,
          l
        ))) : c ? c !== e.memoizedState ? (ll(t), Fe(t), sh(t, c)) : (Fe(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== i && ll(t), Fe(t), Bs(
          t,
          u,
          e,
          i,
          l
        )), null;
      case 27:
        if (Zo(t), l = Cn.current, u = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== i && ll(t);
        else {
          if (!i) {
            if (t.stateNode === null)
              throw Error(r(166));
            return Fe(t), t.subtreeFlags &= -33554433, null;
          }
          e = en.current, Zi(t) ? qp(t) : (e = Dv(u, i, l), t.stateNode = e, ll(t));
        }
        return Fe(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (Zo(t), u = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== i && ll(t);
        else {
          if (!i) {
            if (t.stateNode === null)
              throw Error(r(166));
            return Fe(t), t.subtreeFlags &= -33554433, null;
          }
          if (c = en.current, Zi(t))
            qp(t);
          else {
            var g = Ro(
              Cn.current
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
            c[vt] = t, c[Nt] = i;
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
            i && ll(t);
          }
        }
        return Fe(t), t.subtreeFlags &= -33554433, Bs(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          l
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== i && ll(t);
        else {
          if (typeof i != "string" && t.stateNode === null)
            throw Error(r(166));
          if (e = Cn.current, Zi(t)) {
            if (e = t.stateNode, l = t.memoizedProps, i = null, u = pt, u !== null)
              switch (u.tag) {
                case 27:
                case 5:
                  i = u.memoizedProps;
              }
            e[vt] = t, e = !!(e.nodeValue === l || i !== null && i.suppressHydrationWarning === !0 || cv(e.nodeValue, l)), e || _l(t, !0);
          } else
            e = Ro(e).createTextNode(
              i
            ), e[vt] = t, t.stateNode = e;
        }
        return Fe(t), null;
      case 31:
        if (l = t.memoizedState, e === null || e.memoizedState !== null) {
          if (i = Zi(t), l !== null) {
            if (e === null) {
              if (!i) throw Error(r(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(557));
              e[vt] = t;
            } else
              fi(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Fe(t), e = !1;
          } else
            l = Kc(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = l), e = !0;
          if (!e)
            return t.flags & 256 ? (kt(t), t) : (kt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(r(558));
        }
        return Fe(t), null;
      case 13:
        if (i = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (u = Zi(t), i !== null && i.dehydrated !== null) {
            if (e === null) {
              if (!u) throw Error(r(318));
              if (u = t.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(r(317));
              u[vt] = t;
            } else
              fi(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Fe(t), u = !1;
          } else
            u = Kc(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = u), u = !0;
          if (!u)
            return t.flags & 256 ? (kt(t), t) : (kt(t), null);
        }
        return kt(t), (t.flags & 128) !== 0 ? (t.lanes = l, t) : (l = i !== null, e = e !== null && e.memoizedState !== null, l && (i = t.child, u = null, i.alternate !== null && i.alternate.memoizedState !== null && i.alternate.memoizedState.cachePool !== null && (u = i.alternate.memoizedState.cachePool.pool), c = null, i.memoizedState !== null && i.memoizedState.cachePool !== null && (c = i.memoizedState.cachePool.pool), c !== u && (i.flags |= 2048)), l !== e && l && (t.child.flags |= 8192), kr(t, t.updateQueue), Fe(t), null);
      case 4:
        return ji(), e === null && Cf(t.stateNode.containerInfo), t.flags |= 67108864, Fe(t), null;
      case 10:
        return Wn(t.type), Fe(t), null;
      case 19:
        if (fs(t), i = t.memoizedState, i === null) return Fe(t), null;
        if (u = (t.flags & 128) !== 0, c = i.rendering, c === null)
          if (u) mo(i, !1);
          else {
            if (Je !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (c = Dr(e), c !== null) {
                  for (t.flags |= 128, mo(i, !1), e = c.updateQueue, t.updateQueue = e, kr(t, e), t.subtreeFlags = 0, e = l, l = t.child; l !== null; )
                    Hp(l, e), l = l.sibling;
                  return co(
                    t,
                    bt.current & 1 | 2
                  ), Ee && Kn(t, i.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            i.tail !== null && Bt() > lu && (t.flags |= 128, u = !0, mo(i, !1), t.lanes = 4194304);
          }
        else {
          if (!u)
            if (e = Dr(c), e !== null) {
              if (t.flags |= 128, u = !0, e = e.updateQueue, t.updateQueue = e, kr(t, e), mo(i, !0), i.tail === null && i.tailMode !== "collapsed" && i.tailMode !== "visible" && !c.alternate && !Ee)
                return Fe(t), null;
            } else
              2 * Bt() - i.renderingStartTime > lu && l !== 536870912 && (t.flags |= 128, u = !0, mo(i, !1), t.lanes = 4194304);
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
          return i.rendering = e, i.tail = e.sibling, i.renderingStartTime = Bt(), e.sibling = null, c = bt.current, c = u ? c & 1 | 2 : c & 1, i.tailMode === "visible" || i.tailMode === "collapsed" || !l || Ee ? co(t, c) : (l = c, ze(xt, t), ze(bt, l), Et === null && (Et = t)), Ee && Kn(t, i.treeForkCount), e;
        }
        return Fe(t), null;
      case 22:
      case 23:
        return kt(t), cs(), i = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== i && (t.flags |= 8192) : i && (t.flags |= 8192), i ? (l & 536870912) !== 0 && (t.flags & 128) === 0 && (Fe(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Fe(t), l = t.updateQueue, l !== null && kr(t, l.retryQueue), l = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), i = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (i = t.memoizedState.cachePool.pool), i !== l && (t.flags |= 2048), e !== null && $e(hi), null;
      case 24:
        return l = null, e !== null && (l = e.memoizedState.cache), t.memoizedState.cache !== l && (t.flags |= 2048), Wn(lt), Fe(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, Fe(t), null;
    }
    throw Error(r(156, t.tag));
  }
  function ZS(e, t) {
    switch (Qc(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Wn(lt), ji(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return Zo(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (kt(t), t.alternate === null)
            throw Error(r(340));
          fi();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (kt(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(r(340));
          fi();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return fs(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return ji(), null;
      case 10:
        return Wn(t.type), null;
      case 22:
      case 23:
        return kt(t), cs(), e !== null && $e(hi), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return Wn(lt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function fh(e, t) {
    switch (Qc(t), t.tag) {
      case 3:
        Wn(lt), ji();
        break;
      case 26:
      case 27:
      case 5:
        Zo(t);
        break;
      case 4:
        ji();
        break;
      case 31:
        t.memoizedState !== null && kt(t);
        break;
      case 13:
        kt(t);
        break;
      case 19:
        fs(t);
        break;
      case 10:
        Wn(t.type);
        break;
      case 22:
      case 23:
        kt(t), cs(), e !== null && $e(hi);
        break;
      case 24:
        Wn(lt);
    }
  }
  function ho(e, t) {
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
    } catch (b) {
      Ie(t, t.return, b);
    }
  }
  function zl(e, t, l) {
    try {
      var i = t.updateQueue, u = i !== null ? i.lastEffect : null;
      if (u !== null) {
        var c = u.next;
        i = c;
        do {
          if ((i.tag & e) === e) {
            var g = i.inst, b = g.destroy;
            if (b !== void 0) {
              g.destroy = void 0, u = t;
              var T = l, L = b;
              try {
                L();
              } catch (G) {
                Ie(
                  u,
                  T,
                  G
                );
              }
            }
          }
          i = i.next;
        } while (i !== c);
      }
    } catch (G) {
      Ie(t, t.return, G);
    }
  }
  function dh(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var l = e.stateNode;
      try {
        tm(t, l);
      } catch (i) {
        Ie(e, e.return, i);
      }
    }
  }
  function gh(e, t, l) {
    l.props = Si(
      e.type,
      e.memoizedProps
    ), l.state = e.memoizedState;
    try {
      l.componentWillUnmount();
    } catch (i) {
      Ie(e, t, i);
    }
  }
  function Rn(e, t) {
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
            var u = e.stateNode, c = $n(e.memoizedProps, u);
            (u.ref === null || u.ref.name !== c) && (u.ref = bv(c)), i = u.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var g = new Zt(e);
              h(
                e.child,
                !1,
                BC,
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
    } catch (b) {
      Ie(e, t, b);
    }
  }
  function St(e, t) {
    var l = e.ref, i = e.refCleanup;
    if (l !== null)
      if (typeof i == "function")
        try {
          i();
        } catch (u) {
          Ie(e, t, u);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (u) {
          Ie(e, t, u);
        }
      else l.current = null;
  }
  function Fr(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
      for (var l = 0; l < t.length; l++)
        Rv(
          e.stateNode,
          t[l]
        );
  }
  function ph(e) {
    for (var t = e.return; t !== null && (qs(t) && Rv(e.stateNode, t.stateNode), !Ps(t)); )
      t = t.return;
  }
  function vo(e) {
    for (var t = e.return; t !== null && (qs(t) && PC(e.stateNode, t.stateNode), !Ps(t)); )
      t = t.return;
  }
  function Ps(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function qs(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function Gs(e) {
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
      Ie(e, e.return, u);
    }
  }
  function Ys(e, t, l) {
    try {
      var i = e.stateNode;
      CC(i, e.type, l, t), i[Nt] = t;
    } catch (u) {
      Ie(e, e.return, u);
    }
  }
  function mh(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Bl(e.type) || e.tag === 4;
  }
  function ks(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || mh(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && Bl(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Fs(e, t, l, i) {
    var u = e.tag;
    if (u === 5 || u === 6)
      u = e.stateNode, t ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(u, t) : (t = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, t.appendChild(u), l = l._reactRootContainer, l != null || t.onclick !== null || (t.onclick = wn)), Fr(e, i), je = !0;
    else if (u !== 4 && (u === 27 && (Fr(e, i), i = null, Bl(e.type) && (l = e.stateNode, t = null)), e = e.child, e !== null))
      for (Fs(
        e,
        t,
        l,
        i
      ), e = e.sibling; e !== null; )
        Fs(
          e,
          t,
          l,
          i
        ), e = e.sibling;
  }
  function Xr(e, t, l, i) {
    var u = e.tag;
    if (u === 5 || u === 6)
      u = e.stateNode, t ? l.insertBefore(u, t) : l.appendChild(u), Fr(e, i), je = !0;
    else if (u !== 4 && (u === 27 && (Fr(e, i), i = null, Bl(e.type) && (l = e.stateNode)), e = e.child, e !== null))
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
  function hh(e) {
    var t = e.stateNode, l = e.memoizedProps;
    try {
      for (var i = e.type, u = t.attributes; u.length; )
        t.removeAttributeNode(u[0]);
      Ct(t, i, l), t[vt] = e, t[Nt] = l;
    } catch (c) {
      Ie(e, e.return, c);
    }
  }
  var $r = !1, Ft = null;
  function vh(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && ($r = !0);
  }
  var Tn = null;
  function yh() {
    var e = Tn;
    return Tn = null, e;
  }
  var jt = 0;
  function ia(e, t, l, i, u) {
    return jt = 0, xh(
      e.child,
      t,
      l,
      i,
      u
    );
  }
  function xh(e, t, l, i, u) {
    for (var c = !1; e !== null; ) {
      if (e.tag === 5) {
        var g = e.stateNode;
        if (i !== null) {
          var b = Df(g);
          i.push(b), b.view && (c = !0);
        } else
          c || Df(g).view && (c = !0);
        $r = !0, yv(
          g,
          jt === 0 ? t : t + "_" + jt,
          l
        ), jt++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && u || xh(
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
  function On(e, t) {
    for (; e !== null; )
      e.tag === 5 ? xv(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || On(
        e.child,
        t
      )), e = e.sibling;
  }
  function Qr(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (Qr(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(r(544));
          var l = t.name;
          t = Qn(t.default, t.share), t !== "none" && (ia(
            e,
            l,
            t,
            null,
            !1
          ) || On(e.child, !1));
        }
        e = e.sibling;
      }
  }
  function Xs(e, t) {
    if (e.tag === 30) {
      var l = e.stateNode, i = e.memoizedProps, u = $n(i, l), c = Qn(
        i.default,
        l.paired ? i.share : i.enter
      );
      c !== "none" ? ia(e, u, c, null, !1) ? (Qr(e), l.paired || t || da(e, i.onEnter)) : On(e.child, !1) : Qr(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Xs(e, t), e = e.sibling;
    else Qr(e);
  }
  function $s(e) {
    if (Ft !== null && Ft.size !== 0) {
      var t = Ft;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var l = e.memoizedProps, i = l.name;
              if (i != null && i !== "auto") {
                var u = t.get(i);
                if (u !== void 0) {
                  var c = Qn(
                    l.default,
                    l.share
                  );
                  if (c !== "none" && (ia(
                    e,
                    i,
                    c,
                    null,
                    !1
                  ) ? (c = e.stateNode, u.paired = c, c.paired = u, da(e, l.onShare)) : On(e.child, !1)), t.delete(i), t.size === 0) break;
                }
              }
            }
            $s(e);
          }
          e = e.sibling;
        }
    }
  }
  function Qs(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps, l = $n(t, e.stateNode), i = Ft !== null ? Ft.get(l) : void 0, u = Qn(
        t.default,
        i !== void 0 ? t.share : t.exit
      );
      u !== "none" && (ia(e, l, u, null, !1) ? i !== void 0 ? (u = e.stateNode, i.paired = u, u.paired = i, Ft.delete(l), da(e, t.onShare)) : da(e, t.onExit) : On(e.child, !1)), Ft !== null && $s(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Qs(e), e = e.sibling;
    else
      Ft !== null && $s(e);
  }
  function bh(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, l = $n(t, e.stateNode);
        t = Qn(t.default, t.update), e.flags &= -5, t !== "none" && ia(
          e,
          l,
          t,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && bh(e);
      e = e.sibling;
    }
  }
  function Zs(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && (t.paired = null, On(e.child, !1));
          }
          Zs(e);
        }
        e = e.sibling;
      }
  }
  function Zr(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, On(e.child, !1), Zs(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Zr(e), e = e.sibling;
    else Zs(e);
  }
  function Sh(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? On(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && Sh(e), e = e.sibling;
  }
  function Ks(e, t, l, i, u, c, g) {
    for (var b = !1; t !== null; ) {
      if (t.tag === 5) {
        var T = t.stateNode;
        if (c !== null && jt < c.length) {
          var L = c[jt], G = Df(T);
          (L.view || G.view) && (b = !0);
          var F;
          if (F = (e.flags & 4) === 0)
            if (G.clip) F = !0;
            else {
              F = L.rect;
              var j = G.rect;
              F = F.y !== j.y || F.x !== j.x || F.height !== j.height || F.width !== j.width;
            }
          F && (e.flags |= 4), G.abs ? G = !L.abs : (L = L.rect, G = G.rect, G = L.height !== G.height || L.width !== G.width), G && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && yv(
          T,
          jt === 0 ? l : l + "_" + jt,
          u
        ), b && (e.flags & 4) !== 0 || (Tn === null && (Tn = []), Tn.push(
          T,
          jt === 0 ? i : i + "_" + jt,
          t.memoizedProps
        )), jt++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && g ? e.flags |= t.flags & 32 : Ks(
        e,
        t.child,
        l,
        i,
        u,
        c,
        g
      ) && (b = !0));
      t = t.sibling;
    }
    return b;
  }
  function Ch(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var l = e.memoizedProps, i = e.stateNode, u = $n(l, i), c = Qn(l.default, l.update), g;
        g = e.memoizedState, e.memoizedState = null, i = e;
        var b = e.child;
        jt = 0, u = Ks(
          i,
          b,
          u,
          u,
          c,
          g,
          !1
        ), (e.flags & 4) !== 0 && u && da(e, l.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && Ch(e);
      e = e.sibling;
    }
  }
  var mt = !1, He = !1, An = !1, Js = !1, wh = typeof WeakSet == "function" ? WeakSet : Set, ht = null, Dn = !1, yo = !1, Kr = !1, Ws = !1;
  function KS(e, t, l) {
    if (e = e.containerInfo, Ef = Ca, e = Tp(e), Ic(e)) {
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
            var b = 0, T = -1, L = -1, G = 0, F = 0, j = e, q = null;
            t: for (; ; ) {
              for (var ne; j !== i || c !== 0 && j.nodeType !== 3 || (T = b + c), j !== g || u !== 0 && j.nodeType !== 3 || (L = b + u), j.nodeType === 3 && (b += j.nodeValue.length), (ne = j.firstChild) !== null; )
                q = j, j = ne;
              for (; ; ) {
                if (j === e) break t;
                if (q === i && ++G === c && (T = b), q === g && ++F === u && (L = b), (ne = j.nextSibling) !== null) break;
                j = q, q = j.parentNode;
              }
              j = ne;
            }
            i = T === -1 || L === -1 ? null : { start: T, end: L };
          } else i = null;
        }
      i = i || { start: 0, end: 0 };
    } else i = null;
    for (Rf = { focusedElem: e, selectionRange: i }, Ca = !1, l = (l & 335544064) === l, ht = t, t = l ? 9270 : 1024; ht !== null; ) {
      if (e = ht, l && (i = e.deletions, i !== null))
        for (c = 0; c < i.length; c++)
          l && Qs(i[c]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        l && vh(e), Jr(l);
      else {
        if (e.tag === 22) {
          if (i = e.alternate, e.memoizedState !== null) {
            i !== null && i.memoizedState === null && l && Qs(i), Jr(l);
            continue;
          } else if (i !== null && i.memoizedState !== null) {
            l && vh(e), Jr(l);
            continue;
          }
        }
        i = e.child, (e.subtreeFlags & t) !== 0 && i !== null ? (i.return = e, ht = i) : (l && bh(e), Jr(l));
      }
    }
    Ft = null;
  }
  function Jr(e) {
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
              var g = Si(
                t.type,
                u
              );
              l = c.getSnapshotBeforeUpdate(
                g,
                i
              ), c.__reactInternalSnapshotBeforeUpdate = l;
            } catch (b) {
              Ie(t, t.return, b);
            }
          }
          break;
        case 3:
          if ((u & 1024) !== 0) {
            if (i = t.stateNode.containerInfo, l = i.nodeType, l === 9)
              zf(i);
            else if (l === 1)
              switch (i.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  zf(i);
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
          l && i !== null && (l = $n(
            i.memoizedProps,
            i.stateNode
          ), u = t.memoizedProps, u = Qn(u.default, u.update), u !== "none" && ia(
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
  function _h(e, t, l) {
    var i = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        Mn(e, l), i & 4 && ho(5, l);
        break;
      case 1:
        if (Mn(e, l), i & 4)
          if (e = l.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (g) {
              Ie(l, l.return, g);
            }
          else {
            var u = Si(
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
              Ie(
                l,
                l.return,
                g
              );
            }
          }
        i & 64 && dh(l), i & 512 && Rn(l, l.return);
        break;
      case 3:
        if (Mn(e, l), i & 64 && (e = l.updateQueue, e !== null)) {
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
            tm(e, t);
          } catch (g) {
            Ie(l, l.return, g);
          }
        }
        break;
      case 27:
        t === null && i & 4 && hh(l);
      case 26:
      case 5:
        Mn(e, l), t === null && i & 4 && Gs(l), i & 512 && Rn(l, l.return);
        break;
      case 12:
        Mn(e, l);
        break;
      case 31:
        Mn(e, l), i & 4 && Oh(e, l);
        break;
      case 13:
        Mn(e, l), i & 4 && Ah(e, l), i & 64 && (e = l.memoizedState, e !== null && (e = e.dehydrated, e !== null && (l = cC.bind(
          null,
          l
        ), YC(e, l))));
        break;
      case 22:
        if (i = l.memoizedState !== null || mt, !i) {
          var c = t !== null && t.memoizedState !== null || He;
          t = mt, u = He, mt = i, (He = c) && !u ? (i = 2, (l.subtreeFlags & 8772) !== 0 && (i |= 1), vn(
            e,
            l,
            i
          )) : Mn(e, l), mt = t, He = u;
        }
        break;
      case 30:
        Mn(e, l), i & 512 && Rn(l, l.return);
        break;
      case 7:
        i & 512 && Rn(l, l.return);
      default:
        Mn(e, l);
    }
  }
  function ef(e, t) {
    for (e = e.child; e !== null; )
      Eh(e, t), e = e.sibling;
  }
  function Eh(e, t) {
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
          Ie(e, e.return, T);
        }
        tf(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, je = !0;
        } catch (T) {
          Ie(e, e.return, T);
        }
        break;
      case 18:
        try {
          var b = e.stateNode;
          t ? vv(b, !0) : vv(e.stateNode, !1);
        } catch (T) {
          Ie(e, e.return, T);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && ef(e, t);
        break;
      default:
        ef(e, t);
    }
  }
  function tf(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var l = e, i = t;
          switch (l.tag) {
            case 4:
              Eh(l, i);
              break e;
            case 22:
              l.memoizedState === null && tf(l, i);
              break e;
            default:
              tf(l, i);
          }
        }
        e = e.sibling;
      }
  }
  function Rh(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Rh(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && lr(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var Qe = null, Ut = !1;
  function mn(e, t, l) {
    for (l = l.child; l !== null; )
      Th(e, t, l), l = l.sibling;
  }
  function Th(e, t, l) {
    if (Pt && typeof Pt.onCommitFiberUnmount == "function")
      try {
        Pt.onCommitFiberUnmount(Ba, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        He || St(l, t), mn(
          e,
          t,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && !He && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        He || St(l, t), vo(l);
        var i = Qe, u = Ut;
        Bl(l.type) && (Qe = l.stateNode, Ut = !1), mn(
          e,
          t,
          l
        ), Mv(
          l.stateNode,
          l.type,
          l.memoizedProps
        ), Qe = i, Ut = u;
        break;
      case 5:
        He || St(l, t), vo(l);
      case 6:
        if (l.tag === 6 && vo(l), i = Qe, u = Ut, Qe = null, mn(
          e,
          t,
          l
        ), Qe = i, Ut = u, Qe !== null)
          if (Ut)
            try {
              (Qe.nodeType === 9 ? Qe.body : Qe.nodeName === "HTML" ? Qe.ownerDocument.body : Qe).removeChild(l.stateNode), je = !0;
            } catch (c) {
              Ie(
                l,
                t,
                c
              );
            }
          else
            try {
              Qe.removeChild(l.stateNode), je = !0;
            } catch (c) {
              Ie(
                l,
                t,
                c
              );
            }
        break;
      case 18:
        Qe !== null && (Ut ? (e = Qe, hv(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          l.stateNode
        ), wa(e)) : hv(Qe, l.stateNode));
        break;
      case 4:
        i = Qe, u = Ut, Qe = l.stateNode.containerInfo, Ut = !0, mn(
          e,
          t,
          l
        ), Qe = i, Ut = u;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        zl(2, l, t), He || zl(4, l, t), mn(
          e,
          t,
          l
        );
        break;
      case 1:
        He || (St(l, t), i = l.stateNode, typeof i.componentWillUnmount == "function" && gh(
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
        St(l, t), mn(
          e,
          t,
          l
        );
        break;
      case 7:
        He || St(l, t), mn(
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
  function Oh(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        wa(e);
      } catch (l) {
        Ie(t, t.return, l);
      }
    }
  }
  function Ah(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        wa(e);
      } catch (l) {
        Ie(t, t.return, l);
      }
  }
  function JS(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new wh()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new wh()), t;
      default:
        throw Error(r(435, e.tag));
    }
  }
  function Wr(e, t) {
    var l = JS(e);
    t.forEach(function(i) {
      if (!l.has(i)) {
        l.add(i);
        var u = sC.bind(null, e, i);
        i.then(u, u);
      }
    });
  }
  function Dt(e, t, l) {
    var i = t.deletions;
    if (i !== null)
      for (var u = 0; u < i.length; u++) {
        var c = i[u], g = e, b = t, T = b;
        e: for (; T !== null; ) {
          switch (T.tag) {
            case 27:
              if (Bl(T.type)) {
                Qe = T.stateNode, Ut = !1;
                break e;
              }
              break;
            case 5:
              Qe = T.stateNode, Ut = !1;
              break e;
            case 3:
            case 4:
              Qe = T.stateNode.containerInfo, Ut = !0;
              break e;
          }
          T = T.return;
        }
        if (Qe === null) throw Error(r(160));
        Th(g, b, c), Qe = null, Ut = !1, g = c.alternate, g !== null && (g.return = null), c.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        Dh(t, e, l), t = t.sibling;
  }
  var hn = null;
  function Dh(e, t, l) {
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
        Dt(t, e, l), Mt(e), u & 4 && (zl(3, e, e.return), ho(3, e), zl(5, e, e.return));
        break;
      case 1:
        Dt(t, e, l), Mt(e), u & 512 && (He || i === null || St(i, i.return)), u & 64 && mt && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (l = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = l === null ? t : l.concat(t))));
        break;
      case 26:
        if (c = hn, Dt(t, e, l), Mt(e), u & 512 && (He || i === null || St(i, i.return)), u & 4)
          if (u = i !== null ? i.memoizedState : null, l = e.memoizedState, i === null)
            if (l === null)
              if (e.stateNode === null)
                if (mt)
                  e.stateNode = gv(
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
                        i = u.getElementsByTagName("title")[0], (!i || i[Ga] || i[vt] || i.namespaceURI === "http://www.w3.org/2000/svg" || i.hasAttribute("itemprop")) && (i = u.createElement(t), u.head.insertBefore(
                          i,
                          u.querySelector("head > title")
                        )), Ct(i, t, l), i[vt] = e, gt(i), t = i;
                        break e;
                      case "link":
                        if (c = Hv(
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
                        if (c = Hv(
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
                mt || Bf(c, e.type, e.stateNode);
            else
              e.stateNode = Lv(
                c,
                l,
                e.memoizedProps
              );
          else
            u !== l ? (u === null ? (t = i.stateNode, t === null || He || t.parentNode.removeChild(t)) : u.count--, l === null ? mt || Bf(c, e.type, e.stateNode) : Lv(c, l, e.memoizedProps)) : l === null && e.stateNode !== null && Ys(
              e,
              e.memoizedProps,
              i.memoizedProps
            );
        break;
      case 27:
        Dt(t, e, l), Mt(e), u & 512 && (He || i === null || St(i, i.return)), i !== null && u & 4 && Ys(
          e,
          e.memoizedProps,
          i.memoizedProps
        );
        break;
      case 5:
        if (c = An, An = !1, Dt(t, e, l), An = c, Mt(e), u & 512 && (He || i === null || St(i, i.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            Bi(t, ""), je = !0;
          } catch (G) {
            Ie(e, e.return, G);
          }
        }
        u & 4 && e.stateNode != null && (t = e.memoizedProps, Ys(
          e,
          t,
          i !== null ? i.memoizedProps : t
        )), u & 1024 && (Js = !0);
        break;
      case 6:
        if (Dt(t, e, l), Mt(e), u & 4) {
          if (e.stateNode === null)
            throw Error(r(162));
          t = e.memoizedProps, l = e.stateNode;
          try {
            l.nodeValue = t, je = !0;
          } catch (G) {
            Ie(e, e.return, G);
          }
        }
        break;
      case 3:
        if (je = !1, pu = null, c = hn, hn = To(t.containerInfo), Dt(t, e, l), hn = c, Mt(e), u & 4 && i !== null && i.memoizedState.isDehydrated)
          try {
            wa(t.containerInfo);
          } catch (G) {
            Ie(e, e.return, G);
          }
        Js && (Js = !1, Mh(e)), je = !1;
        break;
      case 4:
        u = An, An = mt, i = Kg(), c = hn, hn = To(
          e.stateNode.containerInfo
        ), Dt(t, e, l), Mt(e), hn = c, je && yo && (Kr = !0), je = i, An = u;
        break;
      case 12:
        Dt(t, e, l), Mt(e);
        break;
      case 31:
        Dt(t, e, l), Mt(e), u & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Wr(e, t)));
        break;
      case 13:
        Dt(t, e, l), Mt(e), e.child.flags & 8192 && e.memoizedState !== null != (i !== null && i.memoizedState !== null) && (nu = Bt()), u & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Wr(e, t)));
        break;
      case 22:
        c = e.memoizedState !== null, g = i !== null && i.memoizedState !== null;
        var b = mt, T = He, L = An;
        mt = b || c, An = L || c, He = T || g, Dt(t, e, l), He = T, An = L, mt = b, Mt(e), u & 8192 && (t = e.stateNode, t._visibility = c ? t._visibility & -2 : t._visibility | 1, !c || i === null || g || mt || He || (t = g || He, l = mt, i = He, mt = c || mt, He = t, jl(e, 2), mt = l, He = i), !c && An || ef(e, c)), u & 4 && (t = e.updateQueue, t !== null && (l = t.retryQueue, l !== null && (t.retryQueue = null, Wr(e, l))));
        break;
      case 19:
        Dt(t, e, l), Mt(e), u & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Wr(e, t)));
        break;
      case 30:
        u & 512 && (He || i === null || St(i, i.return)), u = Kg(), c = yo, g = (l & 335544064) === l, b = e.memoizedProps, yo = g && Qn(
          b.default,
          b.update
        ) !== "none", Dt(t, e, l), Mt(e), g && i !== null && je && (e.flags |= 4), yo = c, je = u;
        break;
      case 21:
        break;
      case 7:
        u & 512 && (He || i === null || St(i, i.return)), i && i.stateNode !== null && (i.stateNode._fragmentFiber = e);
      default:
        Dt(t, e, l), Mt(e);
    }
  }
  function Mt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var l, i = e.return; i !== null; ) {
          if (mh(i)) {
            l = i;
            break;
          }
          i = i.return;
        }
        i = null;
        for (var u = e.return; u !== null; ) {
          if (qs(u)) {
            var c = u.stateNode;
            i === null ? i = [c] : i.push(c);
          }
          if (Ps(u)) break;
          u = u.return;
        }
        var g = i;
        if (l == null) throw Error(r(160));
        switch (l.tag) {
          case 27:
            var b = l.stateNode, T = ks(e);
            Xr(
              e,
              T,
              b,
              g
            );
            break;
          case 5:
            var L = l.stateNode;
            l.flags & 32 && (Bi(L, ""), l.flags &= -33);
            var G = ks(e);
            Xr(
              e,
              G,
              L,
              g
            );
            break;
          case 3:
          case 4:
            var F = l.stateNode.containerInfo, j = ks(e);
            Fs(
              e,
              j,
              F,
              g
            );
            break;
          default:
            throw Error(r(161));
        }
      } catch (q) {
        Ie(e, e.return, q);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Mh(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        Mh(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, Ca = !0, t.reset(), Ca = !1), e = e.sibling;
      }
  }
  function aa(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        Nh(t, e), t = t.sibling;
    else Ch(t);
  }
  function Nh(e, t) {
    var l = e.alternate;
    if (l === null) Xs(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (Ws = Dn = !1, yh(), aa(t, e), !Dn && !Kr) {
            if (e = Tn, e !== null)
              for (var i = 0; i < e.length; i += 3) {
                l = e[i];
                var u = e[i + 1];
                xv(l, e[i + 2]), l = l.ownerDocument.documentElement, l !== null && l.animate(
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
            )), Ws = !0;
          }
          Tn = null;
          break;
        case 5:
          aa(t, e);
          break;
        case 4:
          i = Dn, Dn = !1, aa(t, e), Dn && (Kr = !0), Dn = i;
          break;
        case 22:
          e.memoizedState === null && (l.memoizedState !== null ? Xs(e, !1) : aa(t, e));
          break;
        case 30:
          i = Dn, u = yh(), Dn = !1, aa(t, e), Dn && (e.flags |= 4);
          var c = e.memoizedProps, g = e.stateNode;
          t = $n(c, g), g = $n(l.memoizedProps, g);
          var b = Qn(c.default, c.update);
          b === "none" ? t = !1 : (c = l.memoizedState, l.memoizedState = null, l = e.child, jt = 0, t = Ks(
            e,
            l,
            t,
            g,
            b,
            c,
            !0
          ), jt !== (c === null ? 0 : c.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (da(
            e,
            e.memoizedProps.onUpdate
          ), Tn = u) : u !== null && (u.push.apply(u, Tn), Tn = u), Dn = (e.flags & 32) !== 0 ? !0 : i;
          break;
        default:
          aa(t, e);
      }
  }
  function Mn(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        _h(e, t.alternate, t), t = t.sibling;
  }
  function jl(e, t) {
    for (e = e.child; e !== null; ) {
      var l = e, i = t;
      switch (l.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          zl(4, l, l.return), jl(
            l,
            i
          );
          break;
        case 1:
          St(l, l.return);
          var u = l.stateNode;
          typeof u.componentWillUnmount == "function" && gh(
            l,
            l.return,
            u
          ), jl(
            l,
            i
          );
          break;
        case 27:
          (i & 2) !== 0 && Mv(
            l.stateNode,
            l.type,
            l.memoizedProps
          );
        case 5:
          St(l, l.return), l.tag !== 5 && l.tag !== 27 || vo(l), jl(
            l,
            i
          );
          break;
        case 6:
          vo(l);
          break;
        case 26:
          St(l, l.return), u = l.stateNode, l.memoizedState !== null || u === null || He || u.parentNode.removeChild(u), jl(
            l,
            i
          );
          break;
        case 22:
          l.memoizedState === null && jl(
            l,
            i
          );
          break;
        case 30:
          St(l, l.return), jl(
            l,
            i
          );
          break;
        case 7:
          St(l, l.return);
        default:
          jl(
            l,
            i
          );
      }
      e = e.sibling;
    }
  }
  function vn(e, t, l) {
    for (l = (t.subtreeFlags & 8772) !== 0 ? l : l & -2, t = t.child; t !== null; ) {
      var i = t.alternate, u = e, c = t, g = c.flags, b = (l & 1) !== 0;
      switch (c.tag) {
        case 0:
        case 11:
        case 15:
          vn(
            u,
            c,
            l
          ), ho(4, c);
          break;
        case 1:
          if (vn(
            u,
            c,
            l
          ), i = c, u = i.stateNode, typeof u.componentDidMount == "function")
            try {
              u.componentDidMount();
            } catch (G) {
              Ie(i, i.return, G);
            }
          if (i = c, u = i.updateQueue, u !== null) {
            var T = i.stateNode;
            try {
              var L = u.shared.hiddenCallbacks;
              if (L !== null)
                for (u.shared.hiddenCallbacks = null, u = 0; u < L.length; u++)
                  em(L[u], T);
            } catch (G) {
              Ie(i, i.return, G);
            }
          }
          b && g & 64 && dh(c), Rn(c, c.return);
          break;
        case 27:
          (l & 2) !== 0 && hh(c);
        case 5:
          c.tag !== 5 && c.tag !== 27 || ph(c), vn(
            u,
            c,
            l
          ), b && i === null && g & 4 && Gs(c), Rn(c, c.return);
          break;
        case 6:
          ph(c);
          break;
        case 26:
          T = c.stateNode, c.memoizedState !== null || T === null || mt || Bf(
            To(T.ownerDocument),
            c.type,
            T
          ), vn(
            u,
            c,
            l
          ), b && i === null && g & 4 && Gs(c), Rn(c, c.return);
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
          ), b && g & 4 && Oh(u, c);
          break;
        case 13:
          vn(
            u,
            c,
            l
          ), b && g & 4 && Ah(u, c);
          break;
        case 22:
          c.memoizedState === null && vn(
            u,
            c,
            l
          ), Rn(c, c.return);
          break;
        case 30:
          vn(
            u,
            c,
            l
          ), Rn(c, c.return);
          break;
        case 7:
          Rn(c, c.return);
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
  function nf(e, t) {
    var l = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== l && (e != null && e.refCount++, l != null && no(l));
  }
  function lf(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && no(e));
  }
  function un(e, t, l, i) {
    var u = (l & 335544064) === l;
    if (t.subtreeFlags & (u ? 10262 : 10256))
      for (t = t.child; t !== null; )
        zh(
          e,
          t,
          l,
          i
        ), t = t.sibling;
    else u && Sh(t);
  }
  function zh(e, t, l, i) {
    var u = (l & 335544064) === l;
    u && t.alternate === null && t.return !== null && t.return.alternate !== null && Zr(t);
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
        ), c & 2048 && ho(9, t);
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
        ), u && Ws && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), c & 2048 && (c = null, t.alternate !== null && (c = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== c && (t.refCount++, c != null && no(c)));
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
            var g = t.memoizedProps, b = g.id, T = g.onPostCommit;
            typeof T == "function" && T(
              b,
              t.alternate === null ? "mount" : "update",
              c.passiveEffectDuration,
              -0
            );
          } catch (L) {
            Ie(t, t.return, L);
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
        g = t.stateNode, b = t.alternate, t.memoizedState !== null ? (u && b !== null && b.memoizedState === null && Zr(b), g._visibility & 2 ? un(
          e,
          t,
          l,
          i
        ) : xo(
          e,
          t
        )) : (u && b !== null && b.memoizedState !== null && Zr(t), g._visibility & 2 ? un(
          e,
          t,
          l,
          i
        ) : (g._visibility |= 2, oa(
          e,
          t,
          l,
          i,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), c & 2048 && nf(b, t);
        break;
      case 24:
        un(
          e,
          t,
          l,
          i
        ), c & 2048 && lf(t.alternate, t);
        break;
      case 30:
        u && (c = t.alternate, c !== null && (On(c.child, !0), On(t.child, !0))), un(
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
  function oa(e, t, l, i, u) {
    for (u = u && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var c = e, g = t, b = l, T = i, L = g.flags;
      switch (g.tag) {
        case 0:
        case 11:
        case 15:
          oa(
            c,
            g,
            b,
            T,
            u
          ), ho(8, g);
          break;
        case 23:
          break;
        case 22:
          var G = g.stateNode;
          g.memoizedState !== null ? G._visibility & 2 ? oa(
            c,
            g,
            b,
            T,
            u
          ) : xo(
            c,
            g
          ) : (G._visibility |= 2, oa(
            c,
            g,
            b,
            T,
            u
          )), u && L & 2048 && nf(
            g.alternate,
            g
          );
          break;
        case 24:
          oa(
            c,
            g,
            b,
            T,
            u
          ), u && L & 2048 && lf(g.alternate, g);
          break;
        default:
          oa(
            c,
            g,
            b,
            T,
            u
          );
      }
      t = t.sibling;
    }
  }
  function xo(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var l = e, i = t, u = i.flags;
        switch (i.tag) {
          case 22:
            xo(l, i), u & 2048 && nf(
              i.alternate,
              i
            );
            break;
          case 24:
            xo(l, i), u & 2048 && lf(i.alternate, i);
            break;
          default:
            xo(l, i);
        }
        t = t.sibling;
      }
  }
  var Ci = 8192;
  function wi(e, t, l) {
    if (e.subtreeFlags & Ci)
      for (e = e.child; e !== null; )
        jh(
          e,
          t,
          l
        ), e = e.sibling;
  }
  function jh(e, t, l) {
    switch (e.tag) {
      case 26:
        wi(
          e,
          t,
          l
        ), e.flags & Ci && (e.memoizedState !== null ? i1(
          l,
          hn,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (t & 335544128) === t && Pv(l, e)));
        break;
      case 5:
        wi(
          e,
          t,
          l
        ), e.flags & Ci && (e = e.stateNode, (t & 335544128) === t && Pv(l, e));
        break;
      case 3:
      case 4:
        var i = hn;
        hn = To(e.stateNode.containerInfo), wi(
          e,
          t,
          l
        ), hn = i;
        break;
      case 22:
        e.memoizedState === null && (i = e.alternate, i !== null && i.memoizedState !== null ? (i = Ci, Ci = 16777216, wi(
          e,
          t,
          l
        ), Ci = i) : wi(
          e,
          t,
          l
        ));
        break;
      case 30:
        if ((e.flags & Ci) !== 0 && (i = e.memoizedProps.name, i != null && i !== "auto")) {
          var u = e.stateNode;
          u.paired = null, Ft === null && (Ft = /* @__PURE__ */ new Map()), Ft.set(i, u);
        }
        wi(
          e,
          t,
          l
        );
        break;
      default:
        wi(
          e,
          t,
          l
        );
    }
  }
  function Uh(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function bo(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var i = t[l];
          ht = i, Hh(
            i,
            e
          );
        }
      Uh(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        Lh(e), e = e.sibling;
  }
  function Lh(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        bo(e), e.flags & 2048 && zl(9, e, e.return);
        break;
      case 3:
        bo(e);
        break;
      case 12:
        bo(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, eu(e)) : bo(e);
        break;
      default:
        bo(e);
    }
  }
  function eu(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var i = t[l];
          ht = i, Hh(
            i,
            e
          );
        }
      Uh(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          zl(8, t, t.return), eu(t);
          break;
        case 22:
          l = t.stateNode, l._visibility & 2 && (l._visibility &= -3, eu(t));
          break;
        default:
          eu(t);
      }
      e = e.sibling;
    }
  }
  function Hh(e, t) {
    for (; ht !== null; ) {
      var l = ht;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          zl(8, l, t);
          break;
        case 23:
        case 22:
          if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
            var i = l.memoizedState.cachePool.pool;
            i != null && i.refCount++;
          }
          break;
        case 24:
          no(l.memoizedState.cache);
      }
      if (i = l.child, i !== null) i.return = l, ht = i;
      else
        e: for (l = e; ht !== null; ) {
          i = ht;
          var u = i.sibling, c = i.return;
          if (Rh(i), i === l) {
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
  var WS = {
    getCacheForType: function(e) {
      var t = yt(lt), l = t.data.get(e);
      return l === void 0 && (l = e(), t.data.set(e, l)), l;
    },
    cacheSignal: function() {
      return yt(lt).controller.signal;
    }
  }, eC = typeof WeakMap == "function" ? WeakMap : Map, Le = 0, Ye = null, Te = null, De = 0, Ve = 0, Xt = null, Ul = !1, ra = !1, af = !1, il = 0, Je = 0, Ll = 0, _i = 0, tu = 0, $t = 0, ua = 0, So = null, Lt = null, of = !1, nu = 0, Vh = 0, lu = 1 / 0, iu = null, Hl = null, Ze = 0, yn = null, Ei = null, Nn = 0, rf = 0, uf = null, Ih = null, ca = null, sa = null, fa = null, Co = 0, au = null;
  function Qt() {
    return (Le & 2) !== 0 && De !== 0 ? De & -De : te.T !== null ? yf() : qg();
  }
  function Bh() {
    if ($t === 0)
      if ((De & 536870912) === 0 || Ee) {
        var e = Wo;
        Wo <<= 1, (Wo & 3932160) === 0 && (Wo = 262144), $t = e;
      } else $t = 536870912;
    return e = xt.current, e !== null && (e.flags |= 32), $t;
  }
  function da(e, t) {
    if (t != null) {
      var l = e.stateNode, i = l.ref;
      i === null && (i = l.ref = bv(
        $n(e.memoizedProps, l)
      )), sa === null && (sa = []), sa.push(t.bind(null, i));
    }
  }
  function Ht(e, t, l) {
    (e === Ye && (Ve === 2 || Ve === 9) || e.cancelPendingCommit !== null) && (ga(e, 0), Vl(
      e,
      De,
      $t,
      !1
    )), qa(e, l), ((Le & 2) === 0 || e !== Ye) && (e === Ye && ((Le & 2) === 0 && (_i |= l), Je === 4 && Vl(
      e,
      De,
      $t,
      !1
    )), zn(e));
  }
  function Ph(e, t, l) {
    if ((Le & 6) !== 0) throw Error(r(327));
    var i = !l && (t & 127) === 0 && (t & e.expiredLanes) === 0 || Pa(e, t), u = i ? lC(e, t) : sf(e, t, !0), c = i;
    do {
      if (u === 0) {
        ra && !i && Vl(e, t, 0, !1);
        break;
      } else {
        if (l = e.current.alternate, c && !tC(l)) {
          u = sf(e, t, !1), c = !1;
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
              var b = e;
              u = So;
              var T = b.current.memoizedState.isDehydrated;
              if (T && (ga(b, g).flags |= 256), g = sf(
                b,
                g,
                !1
              ), g !== 2 && g !== 6) {
                if (af && !T) {
                  b.errorRecoveryDisabledLanes |= c, _i |= c, u = 4;
                  break e;
                }
                c = Lt, Lt = u, c !== null && (Lt === null ? Lt = c : Lt.push.apply(
                  Lt,
                  c
                ));
              }
              u = g;
            }
            if (c = !1, u !== 2) continue;
          }
        }
        if (u === 1) {
          ga(e, 0), Vl(e, t, 0, !0);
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
              Vl(
                i,
                t,
                $t,
                !Ul
              );
              break e;
            case 2:
              Lt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(r(329));
          }
          if ((t & 62914560) === t && (u = nu + 300 - Bt(), 10 < u)) {
            if (Vl(
              i,
              t,
              $t,
              !Ul
            ), tr(i, 0, !0) !== 0) break e;
            Nn = t, i.timeoutHandle = Af(
              qh.bind(
                null,
                i,
                l,
                Lt,
                iu,
                of,
                t,
                $t,
                _i,
                ua,
                Ul,
                c,
                "Throttled",
                -0,
                0
              ),
              u
            );
            break e;
          }
          qh(
            i,
            l,
            Lt,
            iu,
            of,
            t,
            $t,
            _i,
            ua,
            Ul,
            c,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    zn(e);
  }
  function qh(e, t, l, i, u, c, g, b, T, L, G, F, j, q) {
    e.timeoutHandle = -1;
    var ne = t.subtreeFlags, se = (c & 335544064) === c;
    if (F = null, (se || ne & 8192 || (ne & 16785408) === 16785408) && (F = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: wn
    }, Ft = null, jh(
      t,
      c,
      F
    ), se && (ne = F, se = e.containerInfo, se = (se.nodeType === 9 ? se : se.ownerDocument).__reactViewTransition, se != null && (ne.count++, ne.waitingForViewTransition = !0, ne = Do.bind(ne), se.finished.then(ne, ne))), ne = (c & 62914560) === c ? nu - Bt() : (c & 4194048) === c ? Vh - Bt() : 0, ne = a1(
      F,
      ne
    ), ne !== null)) {
      Nn = c, e.cancelPendingCommit = ne(
        Zh.bind(
          null,
          e,
          t,
          c,
          l,
          i,
          u,
          g,
          b,
          T,
          L,
          G,
          F,
          null,
          j,
          q
        )
      ), Vl(e, c, g, !L);
      return;
    }
    Zh(
      e,
      t,
      c,
      l,
      i,
      u,
      g,
      b,
      T,
      L,
      G,
      F
    );
  }
  function tC(e) {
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
  function Vl(e, t, l, i) {
    t = Hg(e, t), t &= ~tu, t &= ~_i, e.suspendedLanes |= t, e.pingedLanes &= ~t, i && (e.warmLanes |= t), i = e.expirationTimes;
    for (var u = t; 0 < u; ) {
      var c = 31 - qt(u), g = 1 << c;
      i[c] = -1, u &= ~g;
    }
    l !== 0 && Ig(e, l, t);
  }
  function ou() {
    return (Le & 6) === 0 ? (wo(0), !1) : !0;
  }
  function cf() {
    if (Te !== null) {
      if (Ve === 0)
        var e = Te.return;
      else
        e = Te, Jn = di = null, hs(e), Wi = null, ao = 0, e = Te;
      for (; e !== null; )
        fh(e.alternate, e), e = e.return;
      Te = null;
    }
  }
  function ga(e, t) {
    var l = e.timeoutHandle;
    return l !== -1 && (e.timeoutHandle = -1, EC(l)), l = e.cancelPendingCommit, l !== null && (e.cancelPendingCommit = null, l()), Nn = 0, cf(), Ye = e, Te = l = Zn(e.current, null), De = t, Ve = 0, Xt = null, Ul = !1, ra = Pa(e, t), af = !1, ua = $t = tu = _i = Ll = Je = 0, Lt = So = null, of = !1, il = Hg(e, t), pr(), l;
  }
  function Gh(e, t) {
    we = null, te.H = Ir, t === Ji || t === Er ? (t = Zp(), Ve = 3) : t === ls ? (t = Zp(), Ve = 4) : Ve = t === Ms ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, Xt = t, Te === null && (Je = 1, Br(
      e,
      ln(t, e.current)
    ));
  }
  function Yh() {
    var e = xt.current;
    return e === null ? !0 : (De & 4194048) === De ? Et === null : (De & 62914560) === De || (De & 536870912) !== 0 ? e === Et : !1;
  }
  function kh() {
    var e = te.H;
    return te.H = Ir, e === null ? Ir : e;
  }
  function Fh() {
    var e = te.A;
    return te.A = WS, e;
  }
  function ru() {
    Je = 4, Ul || (De & 4194048) !== De && xt.current !== null || (ra = !0), (Ll & 134217727) === 0 && (_i & 134217727) === 0 || Ye === null || Vl(
      Ye,
      De,
      $t,
      !1
    );
  }
  function sf(e, t, l) {
    var i = Le;
    Le |= 2;
    var u = kh(), c = Fh();
    (Ye !== e || De !== t) && (iu = null, ga(e, t)), t = !1;
    var g = Je;
    e: do
      try {
        if (Ve !== 0 && Te !== null) {
          var b = Te, T = Xt;
          switch (Ve) {
            case 8:
              cf(), g = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              xt.current === null && (t = !0);
              var L = Ve;
              if (Ve = 0, Xt = null, pa(e, b, T, L), l && ra) {
                g = 0;
                break e;
              }
              break;
            default:
              L = Ve, Ve = 0, Xt = null, pa(e, b, T, L);
          }
        }
        nC(), g = Je;
        break;
      } catch (G) {
        Gh(e, G);
      }
    while (!0);
    return t && e.shellSuspendCounter++, Jn = di = null, Le = i, te.H = u, te.A = c, Te === null && (Ye = null, De = 0, pr()), g;
  }
  function nC() {
    for (; Te !== null; ) Xh(Te);
  }
  function lC(e, t) {
    var l = Le;
    Le |= 2;
    var i = kh(), u = Fh();
    Ye !== e || De !== t ? (iu = null, lu = Bt() + 500, ga(e, t)) : ra = Pa(
      e,
      t
    );
    e: do
      try {
        if (Ve !== 0 && Te !== null) {
          t = Te;
          var c = Xt;
          t: switch (Ve) {
            case 1:
              Ve = 0, Xt = null, pa(e, t, c, 1);
              break;
            case 2:
            case 9:
              if ($p(c)) {
                Ve = 0, Xt = null, $h(t);
                break;
              }
              t = function() {
                Ve !== 2 && Ve !== 9 || Ye !== e || (Ve = 7), zn(e);
              }, c.then(t, t);
              break e;
            case 3:
              Ve = 7;
              break e;
            case 4:
              Ve = 5;
              break e;
            case 7:
              $p(c) ? (Ve = 0, Xt = null, $h(t)) : (Ve = 0, Xt = null, pa(e, t, c, 7));
              break;
            case 5:
              var g = null;
              switch (Te.tag) {
                case 26:
                  g = Te.memoizedState;
                case 5:
                case 27:
                  var b = Te;
                  if (g ? Iv(g) : b.stateNode.complete) {
                    Ve = 0, Xt = null;
                    var T = b.sibling;
                    if (T !== null) Te = T;
                    else {
                      var L = b.return;
                      L !== null ? (Te = L, uu(L)) : Te = null;
                    }
                    break t;
                  }
              }
              Ve = 0, Xt = null, pa(e, t, c, 5);
              break;
            case 6:
              Ve = 0, Xt = null, pa(e, t, c, 6);
              break;
            case 8:
              cf(), Je = 6;
              break e;
            default:
              throw Error(r(462));
          }
        }
        iC();
        break;
      } catch (G) {
        Gh(e, G);
      }
    while (!0);
    return Jn = di = null, te.H = i, te.A = u, Le = l, Te !== null ? 0 : (Ye = null, De = 0, pr(), Je);
  }
  function iC() {
    for (; Te !== null && !Sb(); )
      Xh(Te);
  }
  function Xh(e) {
    var t = ch(e.alternate, e, il);
    e.memoizedProps = e.pendingProps, t === null ? uu(e) : Te = t;
  }
  function $h(e) {
    var t = e, l = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = nh(
          l,
          t,
          t.pendingProps,
          t.type,
          void 0,
          De
        );
        break;
      case 11:
        t = nh(
          l,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          De
        );
        break;
      case 5:
        hs(t);
        var i = t;
        i === pt && (Ee ? (br(i), i.tag === 5 && i.stateNode != null && (ke = i.stateNode)) : (br(i), Ee = !0));
      default:
        fh(l, t), t = Te = Hp(t, il), t = ch(l, t, il);
    }
    e.memoizedProps = e.pendingProps, t === null ? uu(e) : Te = t;
  }
  function pa(e, t, l, i) {
    Jn = di = null, hs(t), Wi = null, ao = 0;
    var u = t.return;
    try {
      if (kS(
        e,
        u,
        t,
        l,
        De
      )) {
        Je = 1, Br(
          e,
          ln(l, e.current)
        ), Te = null;
        return;
      }
    } catch (c) {
      if (u !== null) throw Te = u, c;
      Je = 1, Br(
        e,
        ln(l, e.current)
      ), Te = null;
      return;
    }
    t.flags & 32768 ? (Ee || i === 1 ? e = !0 : ra || (De & 536870912) !== 0 ? e = !1 : (Ul = e = !0, (i === 2 || i === 9 || i === 3 || i === 6) && (i = xt.current, i !== null && i.tag === 13 && (i.flags |= 16384))), Qh(t, e)) : uu(t);
  }
  function uu(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        Qh(
          t,
          Ul
        );
        return;
      }
      e = t.return;
      var l = QS(
        t.alternate,
        t,
        il
      );
      if (l !== null) {
        Te = l;
        return;
      }
      if (t = t.sibling, t !== null) {
        Te = t;
        return;
      }
      Te = t = e;
    } while (t !== null);
    Je === 0 && (Je = 5);
  }
  function Qh(e, t) {
    do {
      var l = ZS(e.alternate, e);
      if (l !== null) {
        l.flags &= 32767, Te = l;
        return;
      }
      if (l = e.return, l !== null && (l.flags |= 32768, l.subtreeFlags = 0, l.deletions = null), !t && (e = e.sibling, e !== null)) {
        Te = e;
        return;
      }
      Te = e = l;
    } while (e !== null);
    Je = 6, Te = null;
  }
  function Zh(e, t, l, i, u, c, g, b, T, L, G, F) {
    e.cancelPendingCommit = null;
    do
      cu();
    while (Ze !== 0);
    if ((Le & 6) !== 0) throw Error(r(327));
    if (t !== null) {
      if (t === e.current) throw Error(r(177));
      e === Ye && (Te = Ye = null, De = 0), Ei = t, yn = e, Nn = l, uf = u, Ih = i, aC(
        e,
        t,
        l,
        g,
        b,
        T,
        F
      );
    }
  }
  function aC(e, t, l, i, u, c, g) {
    var b = t.lanes | t.childLanes;
    if (rf = b, b |= Yc, Mb(
      e,
      l,
      b,
      i,
      u,
      c
    ), sa = null, (l & 335544064) === l ? (fa = zS(e), i = 10262) : (fa = null, i = 10256), (t.subtreeFlags & i) !== 0 || (t.flags & i) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, fC(Ko, function() {
      return pf(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), $r = !1, i = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || i) {
      i = te.T, te.T = null, u = re.p, re.p = 2, c = Le, Le |= 4;
      try {
        KS(e, t, l);
      } finally {
        Le = c, re.p = u, te.T = i;
      }
    }
    Ze = 1, $r ? ca = MC(
      g,
      e.containerInfo,
      fa,
      ff,
      df,
      rC,
      gf,
      pf,
      oC
    ) : (ff(), df(), gf());
  }
  function oC(e) {
    if (Ze !== 0) {
      var t = yn.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function rC() {
    Ze === 3 && (Ze = 0, Nh(Ei, yn), Ze = 4);
  }
  function ff() {
    if (Ze === 1) {
      Ze = 0;
      var e = yn, t = Ei, l = Nn, i = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || i) {
        i = te.T, te.T = null;
        var u = re.p;
        re.p = 2;
        var c = Le;
        Le |= 4;
        try {
          yo = Kr = !1, Dh(t, e, l), l = Rf;
          var g = Tp(e.containerInfo), b = l.focusedElem, T = l.selectionRange;
          if (g !== b && b && b.ownerDocument && Rp(
            b.ownerDocument.documentElement,
            b
          )) {
            if (T !== null && Ic(b)) {
              var L = T.start, G = T.end;
              if (G === void 0 && (G = L), "selectionStart" in b)
                b.selectionStart = L, b.selectionEnd = Math.min(
                  G,
                  b.value.length
                );
              else {
                var F = b.ownerDocument || document, j = F && F.defaultView || window;
                if (j.getSelection) {
                  var q = j.getSelection(), ne = b.textContent.length, se = Math.min(T.start, ne), _e = T.end === void 0 ? se : Math.min(T.end, ne);
                  !q.extend && se > _e && (g = _e, _e = se, se = g);
                  var U = Ep(
                    b,
                    se
                  ), A = Ep(
                    b,
                    _e
                  );
                  if (U && A && (q.rangeCount !== 1 || q.anchorNode !== U.node || q.anchorOffset !== U.offset || q.focusNode !== A.node || q.focusOffset !== A.offset)) {
                    var P = F.createRange();
                    P.setStart(U.node, U.offset), q.removeAllRanges(), se > _e ? (q.addRange(P), q.extend(A.node, A.offset)) : (P.setEnd(A.node, A.offset), q.addRange(P));
                  }
                }
              }
            }
            for (F = [], q = b; q = q.parentNode; )
              q.nodeType === 1 && F.push({
                element: q,
                left: q.scrollLeft,
                top: q.scrollTop
              });
            for (typeof b.focus == "function" && b.focus(), b = 0; b < F.length; b++) {
              var k = F[b];
              k.element.scrollLeft = k.left, k.element.scrollTop = k.top;
            }
          }
          Ca = !!Ef, Rf = Ef = null;
        } finally {
          Le = c, re.p = u, te.T = i;
        }
      }
      e.current = t, Ze = 2;
    }
  }
  function df() {
    if (Ze === 2) {
      Ze = 0;
      var e = yn, t = Ei, l = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || l) {
        l = te.T, te.T = null;
        var i = re.p;
        re.p = 2;
        var u = Le;
        Le |= 4;
        try {
          _h(e, t.alternate, t);
        } finally {
          Le = u, re.p = i, te.T = l;
        }
      }
      Ze = 3;
    }
  }
  function gf() {
    if (Ze === 4 || Ze === 3) {
      Ze = 0;
      var e = ca;
      ca = null, Cb();
      var t = yn, l = Ei, i = Nn, u = Ih, c = (i & 335544064) === i ? 10262 : 10256;
      if ((l.subtreeFlags & c) !== 0 || (l.flags & c) !== 0 ? Ze = 5 : (Ze = 0, Ei = yn = null, Kh(t, t.pendingLanes)), c = t.pendingLanes, c === 0 && (Hl = null), Sc(i), l = l.stateNode, Pt && typeof Pt.onCommitFiberRoot == "function")
        try {
          Pt.onCommitFiberRoot(
            Ba,
            l,
            void 0,
            (l.current.flags & 128) === 128
          );
        } catch {
        }
      if (u !== null) {
        l = te.T, c = re.p, re.p = 2, te.T = null;
        try {
          for (var g = t.onRecoverableError, b = 0; b < u.length; b++) {
            var T = u[b];
            g(T.value, {
              componentStack: T.stack
            });
          }
        } finally {
          te.T = l, re.p = c;
        }
      }
      if (u = sa, g = fa, fa = null, u !== null && (sa = null, g === null && (g = []), e !== null))
        for (T = 0; T < u.length; T++)
          l = (0, u[T])(
            g
          ), l !== void 0 && e.finished.finally(l);
      (Nn & 3) !== 0 && cu(), zn(t), c = t.pendingLanes, (i & 261930) !== 0 && (c & 42) !== 0 ? t === au ? Co++ : (Co = 0, au = t) : (Co = 0, au = null), wo(0);
    }
  }
  function Kh(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, no(t)));
  }
  function cu() {
    return ca !== null && (ca.skipTransition(), ca = null), ff(), df(), gf(), pf();
  }
  function pf() {
    if (Ze !== 5) return !1;
    var e = yn, t = rf;
    rf = 0;
    var l = Sc(Nn), i = te.T, u = re.p;
    try {
      re.p = 32 > l ? 32 : l, te.T = null, l = uf, uf = null;
      var c = yn, g = Nn;
      if (Ze = 0, Ei = yn = null, Nn = 0, (Le & 6) !== 0) throw Error(r(331));
      var b = Le;
      if (Le |= 4, Lh(c.current), zh(
        c,
        c.current,
        g,
        l
      ), Le = b, wo(0, !1), Pt && typeof Pt.onPostCommitFiberRoot == "function")
        try {
          Pt.onPostCommitFiberRoot(Ba, c);
        } catch {
        }
      return !0;
    } finally {
      re.p = u, te.T = i, Kh(e, t);
    }
  }
  function Jh(e, t, l) {
    t = ln(l, t), t = Ds(e.stateNode, t, 2), e = Al(e, t, 2), e !== null && (qa(e, 2), zn(e));
  }
  function Ie(e, t, l) {
    if (e.tag === 3)
      Jh(e, e, l);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Jh(
            t,
            e,
            l
          );
          break;
        } else if (t.tag === 1) {
          var i = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof i.componentDidCatch == "function" && (Hl === null || !Hl.has(i))) {
            e = ln(l, e), l = $m(2), i = Al(t, l, 2), i !== null && (Qm(
              l,
              i,
              t,
              e
            ), qa(i, 2), zn(i));
            break;
          }
        }
        t = t.return;
      }
  }
  function mf(e, t, l) {
    var i = e.pingCache;
    if (i === null) {
      i = e.pingCache = new eC();
      var u = /* @__PURE__ */ new Set();
      i.set(t, u);
    } else
      u = i.get(t), u === void 0 && (u = /* @__PURE__ */ new Set(), i.set(t, u));
    u.has(l) || (af = !0, u.add(l), e = uC.bind(null, e, t, l), t.then(e, e));
  }
  function uC(e, t, l) {
    var i = e.pingCache;
    i !== null && i.delete(t), e.pingedLanes |= e.suspendedLanes & l, e.warmLanes &= ~l, Ye === e && (De & l) === l && ((Je === 4 || Je === 3 && (De & 62914560) === De && 300 > Bt() - nu) && (Le & 2) === 0 ? ga(e, 0) : tu |= l, ua === De && (ua = 0)), zn(e);
  }
  function Wh(e, t) {
    t === 0 && (t = Vg()), e = ci(e, t), e !== null && (qa(e, t), zn(e));
  }
  function cC(e) {
    var t = e.memoizedState, l = 0;
    t !== null && (l = t.retryLane), Wh(e, l);
  }
  function sC(e, t) {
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
    i !== null && i.delete(t), Wh(e, l);
  }
  function fC(e, t) {
    return vc(e, t);
  }
  var ma = null, ha = null, hf = !1, su = !1, vf = !1, Il = 0;
  function zn(e) {
    e !== ha && e.next === null && (ha === null ? ma = ha = e : ha = ha.next = e), su = !0, hf || (hf = !0, gC());
  }
  function wo(e, t) {
    if (!vf && su) {
      vf = !0;
      do
        for (var l = !1, i = ma; i !== null; ) {
          if (e !== 0) {
            var u = i.pendingLanes;
            if (u === 0) var c = 0;
            else {
              var g = i.suspendedLanes, b = i.pingedLanes;
              c = (1 << 31 - qt(42 | e) + 1) - 1, c &= u & ~(g & ~b), c = c & 201326741 ? c & 201326741 | 1 : c ? c | 2 : 0;
            }
            c !== 0 && (l = !0, lv(i, c));
          } else
            c = De, c = tr(
              i,
              i === Ye ? c : 0,
              i.cancelPendingCommit !== null || i.timeoutHandle !== -1
            ), (c & 3) === 0 || Pa(i, c) || (l = !0, lv(i, c));
          i = i.next;
        }
      while (l);
      vf = !1;
    }
  }
  function dC() {
    ev();
  }
  function ev() {
    su = hf = !1;
    var e = 0;
    Il !== 0 && _C() && (e = Il);
    for (var t = Bt(), l = null, i = ma; i !== null; ) {
      var u = i.next, c = tv(i, t);
      c === 0 ? (i.next = null, l === null ? ma = u : l.next = u, u === null && (ha = l)) : (l = i, (e !== 0 || (c & 3) !== 0) && (su = !0)), i = u;
    }
    Ze !== 0 && Ze !== 5 || wo(e), Il !== 0 && (Il = 0);
  }
  function tv(e, t) {
    for (var l = e.suspendedLanes, i = e.pingedLanes, u = e.expirationTimes, c = e.pendingLanes & -62914561; 0 < c; ) {
      var g = 31 - qt(c), b = 1 << g, T = u[g];
      T === -1 ? ((b & l) === 0 || (b & i) !== 0) && (u[g] = Db(b, t)) : T <= t && (e.expiredLanes |= b), c &= ~b;
    }
    if (t = Ye, l = De, l = tr(
      e,
      e === t ? l : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), i = e.callbackNode, l === 0 || e === t && (Ve === 2 || Ve === 9) || e.cancelPendingCommit !== null)
      return i !== null && i !== null && yc(i), e.callbackNode = null, e.callbackPriority = 0;
    if ((l & 3) === 0 || Pa(e, l)) {
      if (t = l & -l, t === e.callbackPriority) return t;
      switch (i !== null && yc(i), Sc(l)) {
        case 2:
        case 8:
          l = Ug;
          break;
        case 32:
          l = Ko;
          break;
        case 268435456:
          l = Lg;
          break;
        default:
          l = Ko;
      }
      return i = nv.bind(null, e), l = vc(l, i), e.callbackPriority = t, e.callbackNode = l, t;
    }
    return i !== null && i !== null && yc(i), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function nv(e, t) {
    if (Ze !== 0 && Ze !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var l = e.callbackNode;
    if (cu() && e.callbackNode !== l)
      return null;
    var i = De;
    return i = tr(
      e,
      e === Ye ? i : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), i === 0 ? null : (Ph(e, i, t), tv(e, Bt()), e.callbackNode != null && e.callbackNode === l ? nv.bind(null, e) : null);
  }
  function lv(e, t) {
    if (cu()) return null;
    Ph(e, t, !0);
  }
  function gC() {
    RC(function() {
      (Le & 6) !== 0 ? vc(
        jg,
        dC
      ) : ev();
    });
  }
  function yf() {
    if (Il === 0) {
      var e = mi;
      e === 0 && (e = Jo, Jo <<= 1, (Jo & 261888) === 0 && (Jo = 256)), Il = e;
    }
    return Il;
  }
  function iv(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : or(e);
  }
  function pC(e, t, l, i, u) {
    if (t === "submit" && l && l.stateNode === u) {
      var c = iv(
        (u[Nt] || null).action
      ), g = i.submitter;
      g && (t = (t = g[Nt] || null) ? iv(t.formAction) : g.getAttribute("formAction"), t !== null && (c = t, g = null));
      var b = new sr(
        "action",
        "action",
        null,
        i,
        u
      );
      e.push({
        event: b,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (i.defaultPrevented) {
                if (Il !== 0) {
                  var T = new FormData(u, g);
                  Es(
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
                typeof c == "function" && (b.preventDefault(), T = new FormData(u, g), Es(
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
  for (var xf = 0; xf < Gc.length; xf++) {
    var bf = Gc[xf], mC = bf.toLowerCase(), hC = bf[0].toUpperCase() + bf.slice(1);
    pn(
      mC,
      "on" + hC
    );
  }
  pn(Dp, "onAnimationEnd"), pn(Mp, "onAnimationIteration"), pn(Np, "onAnimationStart"), pn("dblclick", "onDoubleClick"), pn("focusin", "onFocus"), pn("focusout", "onBlur"), pn(ES, "onTransitionRun"), pn(RS, "onTransitionStart"), pn(TS, "onTransitionCancel"), pn(zp, "onTransitionEnd"), Vi("onMouseEnter", ["mouseout", "mouseover"]), Vi("onMouseLeave", ["mouseout", "mouseover"]), Vi("onPointerEnter", ["pointerout", "pointerover"]), Vi("onPointerLeave", ["pointerout", "pointerover"]), oi(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), oi(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), oi("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), oi(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), oi(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), oi(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var _o = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), vC = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(_o)
  );
  function av(e, t) {
    t = (t & 4) !== 0;
    for (var l = 0; l < e.length; l++) {
      var i = e[l], u = i.event;
      i = i.listeners;
      e: {
        var c = void 0;
        if (t)
          for (var g = i.length - 1; 0 <= g; g--) {
            var b = i[g], T = b.instance, L = b.currentTarget;
            if (b = b.listener, T !== c && u.isPropagationStopped())
              break e;
            c = b, u.currentTarget = L;
            try {
              c(u);
            } catch (G) {
              gr(G);
            }
            u.currentTarget = null, c = T;
          }
        else
          for (g = 0; g < i.length; g++) {
            if (b = i[g], T = b.instance, L = b.currentTarget, b = b.listener, T !== c && u.isPropagationStopped())
              break e;
            c = b, u.currentTarget = L;
            try {
              c(u);
            } catch (G) {
              gr(G);
            }
            u.currentTarget = null, c = T;
          }
      }
    }
  }
  function Oe(e, t) {
    var l = t[Yg];
    l === void 0 && (l = t[Yg] = /* @__PURE__ */ new Set());
    var i = e + "__bubble";
    l.has(i) || (ov(t, e, 2, !1), l.add(i));
  }
  function Sf(e, t, l) {
    var i = 0;
    t && (i |= 4), ov(
      l,
      e,
      i,
      t
    );
  }
  var fu = "_reactListening" + Math.random().toString(36).slice(2);
  function Cf(e) {
    if (!e[fu]) {
      e[fu] = !0, Xg.forEach(function(l) {
        l !== "selectionchange" && (vC.has(l) || Sf(l, !1, e), Sf(l, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[fu] || (t[fu] = !0, Sf("selectionchange", !1, t));
    }
  }
  function ov(e, t, l, i) {
    switch (Qv(t)) {
      case 2:
        var u = c1;
        break;
      case 8:
        u = s1;
        break;
      default:
        u = qf;
    }
    l = u.bind(
      null,
      t,
      l,
      e
    ), u = void 0, !Ac || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (u = !0), i ? u !== void 0 ? e.addEventListener(t, l, {
      capture: !0,
      passive: u
    }) : e.addEventListener(t, l, !0) : u !== void 0 ? e.addEventListener(t, l, {
      passive: u
    }) : e.addEventListener(t, l, !1);
  }
  function wf(e, t, l, i, u) {
    var c = i;
    if ((t & 1) === 0 && (t & 2) === 0 && i !== null)
      e: for (; ; ) {
        if (i === null) return;
        var g = i.tag;
        if (g === 3 || g === 4) {
          var b = i.stateNode.containerInfo;
          if (b === u) break;
          if (g === 4)
            for (g = i.return; g !== null; ) {
              var T = g.tag;
              if ((T === 3 || T === 4) && g.stateNode.containerInfo === u)
                return;
              g = g.return;
            }
          for (; b !== null; ) {
            if (g = ai(b), g === null) return;
            if (T = g.tag, T === 5 || T === 6 || T === 26 || T === 27) {
              i = c = g;
              continue e;
            }
            b = b.parentNode;
          }
        }
        i = i.return;
      }
    op(function() {
      var L = c, G = Tc(l), F = [];
      e: {
        var j = jp.get(e);
        if (j !== void 0) {
          var q = sr, ne = e;
          switch (e) {
            case "keypress":
              if (ur(l) === 0) break e;
            case "keydown":
            case "keyup":
              q = tS;
              break;
            case "focusin":
              ne = "focus", q = zc;
              break;
            case "focusout":
              ne = "blur", q = zc;
              break;
            case "beforeblur":
            case "afterblur":
              q = zc;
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
              q = cp;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              q = Gb;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              q = oS;
              break;
            case Dp:
            case Mp:
            case Np:
              q = Fb;
              break;
            case zp:
              q = uS;
              break;
            case "scroll":
            case "scrollend":
              q = Pb;
              break;
            case "wheel":
              q = sS;
              break;
            case "copy":
            case "cut":
            case "paste":
              q = $b;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              q = fp;
              break;
            case "submit":
              q = iS;
              break;
            case "toggle":
            case "beforetoggle":
              q = dS;
          }
          var se = (t & 4) !== 0, _e = !se && (e === "scroll" || e === "scrollend"), U = se ? j !== null ? j + "Capture" : null : j;
          se = [];
          for (var A = L, P; A !== null; ) {
            var k = A;
            if (P = k.stateNode, k = k.tag, k !== 5 && k !== 26 && k !== 27 || P === null || U === null || (k = ka(A, U), k != null && se.push(
              Eo(A, k, P)
            )), _e) break;
            A = A.return;
          }
          0 < se.length && (j = new q(
            j,
            ne,
            null,
            l,
            G
          ), F.push({ event: j, listeners: se }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (q = e === "mouseover" || e === "pointerover", j = e === "mouseout" || e === "pointerout", q && l !== Rc && (ne = l.relatedTarget || l.fromElement) && (ai(ne) || ne[Ui]))
            break e;
          (j || q) && (ne = G.window === G ? G : (q = G.ownerDocument) ? q.defaultView || q.parentWindow : window, j ? (q = l.relatedTarget || l.toElement, j = L, q = q ? ai(q) : null, q !== null && (_e = f(q), se = q.tag, q !== _e || se !== 5 && se !== 27 && se !== 6) && (q = null)) : (j = null, q = L), j !== q && (se = cp, k = "onMouseLeave", U = "onMouseEnter", A = "mouse", (e === "pointerout" || e === "pointerover") && (se = fp, k = "onPointerLeave", U = "onPointerEnter", A = "pointer"), _e = j == null ? ne : Ya(j), P = q == null ? ne : Ya(q), ne = new se(
            k,
            A + "leave",
            j,
            l,
            G
          ), ne.target = _e, ne.relatedTarget = P, k = null, ai(G) === L && (se = new se(
            U,
            A + "enter",
            q,
            l,
            G
          ), se.target = P, se.relatedTarget = _e, k = se), _e = k, se = j && q ? H(
            j,
            q,
            yC
          ) : null, j !== null && rv(
            F,
            ne,
            j,
            se,
            !1
          ), q !== null && _e !== null && rv(
            F,
            _e,
            q,
            se,
            !0
          )));
        }
        e: {
          if (j = L ? Ya(L) : window, q = j.nodeName && j.nodeName.toLowerCase(), q === "select" || q === "input" && j.type === "file")
            var ce = xp;
          else if (vp(j))
            if (bp)
              ce = CS;
            else {
              ce = bS;
              var Me = xS;
            }
          else
            q = j.nodeName, !q || q.toLowerCase() !== "input" || j.type !== "checkbox" && j.type !== "radio" ? L && Ec(L.elementType) && (ce = xp) : ce = SS;
          if (ce && (ce = ce(e, L))) {
            yp(
              F,
              ce,
              l,
              G
            );
            break e;
          }
          Me && Me(e, j, L);
        }
        switch (Me = L ? Ya(L) : window, e) {
          case "focusin":
            (vp(Me) || Me.contentEditable === "true") && (Yi = Me, Bc = L, Wa = null);
            break;
          case "focusout":
            Wa = Bc = Yi = null;
            break;
          case "mousedown":
            Pc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Pc = !1, Op(F, l, G);
            break;
          case "selectionchange":
            if (_S) break;
          case "keydown":
          case "keyup":
            Op(F, l, G);
        }
        var ge;
        if (Uc)
          e: {
            switch (e) {
              case "compositionstart":
                var me = "onCompositionStart";
                break e;
              case "compositionend":
                me = "onCompositionEnd";
                break e;
              case "compositionupdate":
                me = "onCompositionUpdate";
                break e;
            }
            me = void 0;
          }
        else
          Gi ? mp(e, l) && (me = "onCompositionEnd") : e === "keydown" && l.keyCode === 229 && (me = "onCompositionStart");
        me && (dp && l.locale !== "ko" && (Gi || me !== "onCompositionStart" ? me === "onCompositionEnd" && Gi && (ge = rp()) : (bl = G, Dc = "value" in bl ? bl.value : bl.textContent, Gi = !0)), Me = du(L, me), 0 < Me.length && (me = new sp(
          me,
          e,
          null,
          l,
          G
        ), F.push({ event: me, listeners: Me }), ge ? me.data = ge : (ge = hp(l), ge !== null && (me.data = ge)))), (ge = pS ? mS(e, l) : hS(e, l)) && (me = du(L, "onBeforeInput"), 0 < me.length && (Me = new sp(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          G
        ), F.push({
          event: Me,
          listeners: me
        }), Me.data = ge)), pC(
          F,
          e,
          L,
          l,
          G
        );
      }
      av(F, t);
    });
  }
  function Eo(e, t, l) {
    return {
      instance: e,
      listener: t,
      currentTarget: l
    };
  }
  function du(e, t) {
    for (var l = t + "Capture", i = []; e !== null; ) {
      var u = e, c = u.stateNode;
      if (u = u.tag, u !== 5 && u !== 26 && u !== 27 || c === null || (u = ka(e, l), u != null && i.unshift(
        Eo(e, u, c)
      ), u = ka(e, t), u != null && i.push(
        Eo(e, u, c)
      )), e.tag === 3) return i;
      e = e.return;
    }
    return [];
  }
  function yC(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function rv(e, t, l, i, u) {
    for (var c = t._reactName, g = []; l !== null && l !== i; ) {
      var b = l, T = b.alternate, L = b.stateNode;
      if (b = b.tag, T !== null && T === i) break;
      b !== 5 && b !== 26 && b !== 27 || L === null || (T = L, u ? (L = ka(l, c), L != null && g.unshift(
        Eo(l, L, T)
      )) : u || (L = ka(l, c), L != null && g.push(
        Eo(l, L, T)
      ))), l = l.return;
    }
    g.length !== 0 && e.push({ event: t, listeners: g });
  }
  var xC = /\r\n?/g, bC = /\u0000|\uFFFD/g;
  function uv(e) {
    return (typeof e == "string" ? e : "" + e).replace(xC, `
`).replace(bC, "");
  }
  function cv(e, t) {
    return t = uv(t), uv(e) === t;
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
        ar(e, "class", i);
        break;
      case "tabIndex":
        ar(e, "tabindex", i);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        ar(e, l, i);
        break;
      case "style":
        ip(e, i, c);
        return;
      case "data":
        if (t !== "object") {
          ar(e, "data", i);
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
        i = or(i), e.setAttribute(l, i);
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
        i = or(i), e.setAttribute(l, i);
        break;
      case "onClick":
        i != null && (e.onclick = wn);
        return;
      case "onScroll":
        i != null && Oe("scroll", e);
        return;
      case "onScrollEnd":
        i != null && Oe("scrollend", e);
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
        l = or(i), e.setAttributeNS(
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
        Oe("beforetoggle", e), Oe("toggle", e), ir(e, "popover", i);
        break;
      case "xlinkActuate":
        Fn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          i
        );
        break;
      case "xlinkArcrole":
        Fn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          i
        );
        break;
      case "xlinkRole":
        Fn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          i
        );
        break;
      case "xlinkShow":
        Fn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          i
        );
        break;
      case "xlinkTitle":
        Fn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          i
        );
        break;
      case "xlinkType":
        Fn(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          i
        );
        break;
      case "xmlBase":
        Fn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          i
        );
        break;
      case "xmlLang":
        Fn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          i
        );
        break;
      case "xmlSpace":
        Fn(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          i
        );
        break;
      case "is":
        ir(e, "is", i);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N")
          l = Ib.get(l) || l, ir(e, l, i);
        else return;
    }
    je = !0;
  }
  function _f(e, t, l, i, u, c) {
    switch (l) {
      case "style":
        ip(e, i, c);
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
        i != null && Oe("scroll", e);
        return;
      case "onScrollEnd":
        i != null && Oe("scrollend", e);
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
        if (!$g.hasOwnProperty(l))
          e: {
            if (l[0] === "o" && l[1] === "n" && (u = l.endsWith("Capture"), c = l.slice(2, u ? l.length - 7 : void 0), t = e[Nt] || null, t = t != null ? t[l] : null, typeof t == "function" && e.removeEventListener(c, t, u), typeof i == "function")) {
              typeof t != "function" && t !== null && (l in e ? e[l] = null : e.hasAttribute(l) && e.removeAttribute(l)), e.addEventListener(c, i, u);
              break e;
            }
            je = !0, l in e ? e[l] = i : i === !0 ? e.setAttribute(l, "") : ir(e, l, i);
          }
        return;
    }
    je = !0;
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
        Oe("error", e), Oe("load", e);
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
        Oe("invalid", e);
        var b = c = g = u = null, T = null, L = null;
        for (i in l)
          if (l.hasOwnProperty(i)) {
            var G = l[i];
            if (G != null)
              switch (i) {
                case "name":
                  u = G;
                  break;
                case "type":
                  g = G;
                  break;
                case "checked":
                  T = G;
                  break;
                case "defaultChecked":
                  L = G;
                  break;
                case "value":
                  c = G;
                  break;
                case "defaultValue":
                  b = G;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (G != null)
                    throw Error(r(137, t));
                  break;
                default:
                  Be(e, t, i, G, l, null);
              }
          }
        ep(
          e,
          c,
          b,
          T,
          L,
          g,
          u,
          !1
        );
        return;
      case "select":
        Oe("invalid", e), i = g = c = null;
        for (u in l)
          if (l.hasOwnProperty(u) && (b = l[u], b != null))
            switch (u) {
              case "value":
                c = b;
                break;
              case "defaultValue":
                g = b;
                break;
              case "multiple":
                i = b;
              default:
                Be(e, t, u, b, l, null);
            }
        t = c, l = g, e.multiple = !!i, t != null ? Ii(e, !!i, t, !1) : l != null && Ii(e, !!i, l, !0);
        return;
      case "textarea":
        Oe("invalid", e), c = u = i = null;
        for (g in l)
          if (l.hasOwnProperty(g) && (b = l[g], b != null))
            switch (g) {
              case "value":
                i = b;
                break;
              case "defaultValue":
                u = b;
                break;
              case "children":
                c = b;
                break;
              case "dangerouslySetInnerHTML":
                if (b != null) throw Error(r(91));
                break;
              default:
                Be(e, t, g, b, l, null);
            }
        np(e, i, u, c);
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
        Oe("beforetoggle", e), Oe("toggle", e), Oe("cancel", e), Oe("close", e);
        break;
      case "iframe":
      case "object":
        Oe("load", e);
        break;
      case "video":
      case "audio":
        for (i = 0; i < _o.length; i++)
          Oe(_o[i], e);
        break;
      case "image":
        Oe("error", e), Oe("load", e);
        break;
      case "details":
        Oe("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        Oe("error", e), Oe("load", e);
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
        for (L in l)
          if (l.hasOwnProperty(L) && (i = l[L], i != null))
            switch (L) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(r(137, t));
              default:
                Be(e, t, L, i, l, null);
            }
        return;
      default:
        if (Ec(t)) {
          for (G in l)
            l.hasOwnProperty(G) && (i = l[G], i !== void 0 && _f(
              e,
              t,
              G,
              i,
              l,
              void 0
            ));
          return;
        }
    }
    for (b in l)
      l.hasOwnProperty(b) && (i = l[b], i != null && Be(e, t, b, i, l, null));
  }
  var SC = {};
  function CC(e, t, l, i) {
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
        var u = null, c = null, g = null, b = null, T = null, L = null, G = null;
        for (q in l) {
          var F = l[q];
          if (l.hasOwnProperty(q) && F != null)
            switch (q) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                T = F;
              default:
                i.hasOwnProperty(q) || Be(e, t, q, null, i, F);
            }
        }
        for (var j in i) {
          var q = i[j];
          if (F = l[j], i.hasOwnProperty(j) && (q != null || F != null))
            switch (j) {
              case "type":
                q !== F && (je = !0), c = q;
                break;
              case "name":
                q !== F && (je = !0), u = q;
                break;
              case "checked":
                q !== F && (je = !0), L = q;
                break;
              case "defaultChecked":
                q !== F && (je = !0), G = q;
                break;
              case "value":
                q !== F && (je = !0), g = q;
                break;
              case "defaultValue":
                q !== F && (je = !0), b = q;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (q != null)
                  throw Error(r(137, t));
                break;
              default:
                q !== F && Be(
                  e,
                  t,
                  j,
                  q,
                  i,
                  F
                );
            }
        }
        wc(
          e,
          g,
          b,
          T,
          L,
          G,
          c,
          u
        );
        return;
      case "select":
        q = g = b = j = null;
        for (c in l)
          if (T = l[c], l.hasOwnProperty(c) && T != null)
            switch (c) {
              case "value":
                break;
              case "multiple":
                q = T;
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
                c !== T && (je = !0), j = c;
                break;
              case "defaultValue":
                c !== T && (je = !0), b = c;
                break;
              case "multiple":
                c !== T && (je = !0), g = c;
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
        t = b, l = g, i = q, j != null ? Ii(e, !!l, j, !1) : !!i != !!l && (t != null ? Ii(e, !!l, t, !0) : Ii(e, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        q = j = null;
        for (b in l)
          if (u = l[b], l.hasOwnProperty(b) && u != null && !i.hasOwnProperty(b))
            switch (b) {
              case "value":
                break;
              case "children":
                break;
              default:
                Be(e, t, b, null, i, u);
            }
        for (g in i)
          if (u = i[g], c = l[g], i.hasOwnProperty(g) && (u != null || c != null))
            switch (g) {
              case "value":
                u !== c && (je = !0), j = u;
                break;
              case "defaultValue":
                u !== c && (je = !0), q = u;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (u != null) throw Error(r(91));
                break;
              default:
                u !== c && Be(e, t, g, u, i, c);
            }
        tp(e, j, q);
        return;
      case "option":
        for (var ne in l)
          if (j = l[ne], l.hasOwnProperty(ne) && j != null && !i.hasOwnProperty(ne))
            switch (ne) {
              case "selected":
                e.selected = !1;
                break;
              default:
                Be(
                  e,
                  t,
                  ne,
                  null,
                  i,
                  j
                );
            }
        for (T in i)
          if (j = i[T], q = l[T], i.hasOwnProperty(T) && j !== q && (j != null || q != null))
            switch (T) {
              case "selected":
                j !== q && (je = !0), e.selected = j && typeof j != "function" && typeof j != "symbol";
                break;
              default:
                Be(
                  e,
                  t,
                  T,
                  j,
                  i,
                  q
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
          j = l[se], l.hasOwnProperty(se) && j != null && !i.hasOwnProperty(se) && Be(e, t, se, null, i, j);
        for (L in i)
          if (j = i[L], q = l[L], i.hasOwnProperty(L) && j !== q && (j != null || q != null))
            switch (L) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (j != null)
                  throw Error(r(137, t));
                break;
              default:
                Be(
                  e,
                  t,
                  L,
                  j,
                  i,
                  q
                );
            }
        return;
      default:
        if (Ec(t)) {
          for (var _e in l)
            j = l[_e], l.hasOwnProperty(_e) && j !== void 0 && !i.hasOwnProperty(_e) && _f(
              e,
              t,
              _e,
              void 0,
              i,
              j
            );
          for (G in i)
            j = i[G], q = l[G], !i.hasOwnProperty(G) || j === q || j === void 0 && q === void 0 || _f(
              e,
              t,
              G,
              j,
              i,
              q
            );
          return;
        }
    }
    for (var U in l)
      j = l[U], l.hasOwnProperty(U) && j != null && !i.hasOwnProperty(U) && Be(e, t, U, null, i, j);
    for (F in i)
      j = i[F], q = l[F], !i.hasOwnProperty(F) || j === q || j == null && q == null || Be(e, t, F, j, i, q);
  }
  function sv(e) {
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
  function wC() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, l = performance.getEntriesByType("resource"), i = 0; i < l.length; i++) {
        var u = l[i], c = u.transferSize, g = u.initiatorType, b = u.duration;
        if (c && b && sv(g)) {
          for (g = 0, b = u.responseEnd, i += 1; i < l.length; i++) {
            var T = l[i], L = T.startTime;
            if (L > b) break;
            var G = T.transferSize, F = T.initiatorType;
            G && sv(F) && (T = T.responseEnd, g += G * (T < b ? 1 : (b - L) / (T - L)));
          }
          if (--i, t += 8 * (c + g) / (u.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var Ef = null, Rf = null;
  function Ro(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function fv(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function dv(e, t) {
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
  function gv(e, t, l, i) {
    return l = Ro(
      l
    ).createElement(e), l[vt] = i, l[Nt] = t, Ct(l, e, t), gt(l), l;
  }
  function Tf(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Of = null;
  function _C() {
    var e = window.event;
    return e && e.type === "popstate" ? e === Of ? !1 : (Of = e, !0) : (Of = null, !1);
  }
  var Af = typeof setTimeout == "function" ? setTimeout : void 0, EC = typeof clearTimeout == "function" ? clearTimeout : void 0, pv = typeof Promise == "function" ? Promise : void 0, mv = typeof requestAnimationFrame == "function" ? requestAnimationFrame : Af, RC = typeof queueMicrotask == "function" ? queueMicrotask : typeof pv < "u" ? function(e) {
    return pv.resolve(null).then(e).catch(TC);
  } : Af;
  function TC(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Bl(e) {
    return e === "head";
  }
  function hv(e, t) {
    var l = t, i = 0;
    do {
      var u = l.nextSibling;
      if (e.removeChild(l), u && u.nodeType === 8)
        if (l = u.data, l === "/$" || l === "/&") {
          if (i === 0) {
            e.removeChild(u), wa(t);
            return;
          }
          i--;
        } else if (l === "$" || l === "$?" || l === "$~" || l === "$!" || l === "&")
          i++;
        else if (l === "html")
          Hf(
            e.ownerDocument.documentElement
          );
        else if (l === "head") {
          l = e.ownerDocument.head, Hf(l);
          for (var c = l.firstChild; c; ) {
            var g = c.nextSibling, b = c.nodeName;
            c[Ga] || b === "SCRIPT" || b === "STYLE" || b === "LINK" && c.rel.toLowerCase() === "stylesheet" || l.removeChild(c), c = g;
          }
        } else
          l === "body" && Hf(e.ownerDocument.body);
      l = u;
    } while (l);
    wa(t);
  }
  function vv(e, t) {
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
  function yv(e, t, l) {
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
  function xv(e, t) {
    e = e.style, t = t.style;
    var l = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    e.viewTransitionName = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), l = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, e.viewTransitionClass = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (l = t.display, e.display = l == null || typeof l == "boolean" ? "" : l, l = t.margin, l != null ? e.margin = l : (l = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = l == null || typeof l == "boolean" ? "" : l, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function OC(e, t, l) {
    return l = l.ownerDocument.defaultView, {
      rect: e,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= l.innerHeight && e.left <= l.innerWidth
    };
  }
  function Df(e) {
    var t = e.getBoundingClientRect(), l = getComputedStyle(e);
    return OC(t, l, e);
  }
  function AC(e) {
    return e.documentElement.clientHeight;
  }
  function DC(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function MC(e, t, l, i, u, c, g, b, T) {
    var L = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var G = L.startViewTransition({
        update: function() {
          var j = L.defaultView, q = j.navigation && j.navigation.transition, ne = L.fonts.status;
          i();
          var se = [];
          if (ne === "loaded" && (AC(L), L.fonts.status === "loading" && se.push(L.fonts.ready)), ne = se.length, e !== null)
            for (var _e = e.suspenseyImages, U = 0, A = 0; A < _e.length; A++) {
              var P = _e[A];
              if (!P.complete) {
                var k = P.getBoundingClientRect();
                if (0 < k.bottom && 0 < k.right && k.top < j.innerHeight && k.left < j.innerWidth) {
                  if (U += Bv(P), U > mu) {
                    se.length = ne;
                    break;
                  }
                  P = new Promise(
                    DC.bind(P)
                  ), se.push(P);
                }
              }
            }
          if (0 < se.length)
            return j = Promise.race([
              Promise.all(se),
              new Promise(function(ce) {
                return setTimeout(ce, 500);
              })
            ]).then(u, u), (q ? Promise.allSettled([q.finished, j]) : j).then(c, c);
          if (u(), q)
            return q.finished.then(
              c,
              c
            );
          c();
        },
        types: l
      });
      L.__reactViewTransition = G;
      var F = [];
      return G.ready.then(
        function() {
          for (var j = L.documentElement.getAnimations({
            subtree: !0
          }), q = 0; q < j.length; q++) {
            var ne = j[q], se = ne.effect, _e = se.pseudoElement;
            if (_e != null && _e.startsWith("::view-transition")) {
              F.push(ne), ne = se.getKeyframes();
              for (var U = _e = void 0, A = !0, P = 0; P < ne.length; P++) {
                var k = ne[P], ce = k.width;
                if (_e === void 0) _e = ce;
                else if (_e !== ce) {
                  A = !1;
                  break;
                }
                if (ce = k.height, U === void 0) U = ce;
                else if (U !== ce) {
                  A = !1;
                  break;
                }
                delete k.width, delete k.height, k.transform === "none" && delete k.transform;
              }
              A && _e !== void 0 && U !== void 0 && (se.setKeyframes(ne), A = getComputedStyle(
                se.target,
                se.pseudoElement
              ), A.width !== _e || A.height !== U) && (A = ne[0], A.width = _e, A.height = U, A = ne[ne.length - 1], A.width = _e, A.height = U, se.setKeyframes(ne));
            }
          }
          g();
        },
        function(j) {
          L.__reactViewTransition === G && (L.__reactViewTransition = null);
          try {
            if (typeof j == "object" && j !== null)
              switch (j.name) {
                case "InvalidStateError":
                  (j.message === "View transition was skipped because document visibility state is hidden." || j.message === "Skipping view transition because document visibility state has become hidden." || j.message === "Skipping view transition because viewport size changed." || j.message === "Transition was aborted because of invalid state") && (j = null);
              }
            j !== null && T(j);
          } finally {
            i(), u(), g();
          }
        }
      ), G.finished.finally(function() {
        for (var j = 0; j < F.length; j++)
          F[j].cancel();
        L.__reactViewTransition === G && (L.__reactViewTransition = null), b();
      }), G;
    } catch {
      return i(), u(), g(), null;
    }
  }
  function Ri(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  Ri.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : I({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
  }, Ri.prototype.getAnimations = function() {
    for (var e = this._scope, t = this._selector, l = e.getAnimations({ subtree: !0 }), i = [], u = 0; u < l.length; u++) {
      var c = l[u].effect;
      c !== null && c.target === e && c.pseudoElement === t && i.push(l[u]);
    }
    return i;
  }, Ri.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function bv(e) {
    return {
      name: e,
      group: new Ri("group", e),
      imagePair: new Ri("image-pair", e),
      old: new Ri("old", e),
      new: new Ri("new", e)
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
      if (Cv(c, e, t, l) === -1) {
        var g = this, b = t;
        l != null && typeof l != "boolean" && l.once === !0 && (b = function(T) {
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
        ), i.addEventListener("abort", u, { once: !0 }), u = i.removeEventListener.bind(i, "abort", u)), i = va(l), c.push({
          type: e,
          listener: t,
          optionsOrUseCapture: l,
          attachedListener: b,
          cleanup: u
        }), h(
          this._fragmentFiber.child,
          !1,
          NC,
          e,
          b,
          i
        );
      }
      this._eventListeners = c;
    }
  };
  function NC(e, t, l, i) {
    return R(e).addEventListener(
      t,
      l,
      i
    ), !1;
  }
  Zt.prototype.removeEventListener = function(e, t, l) {
    var i = this._eventListeners;
    if (i !== null && (t = Cv(
      i,
      e,
      t,
      l
    ), t !== -1)) {
      var u = i[t];
      l = u.attachedListener;
      var c = u.cleanup;
      u = va(u.optionsOrUseCapture), h(
        this._fragmentFiber.child,
        !1,
        zC,
        e,
        l,
        u
      ), i.splice(t, 1), c !== null && c();
    }
  };
  function zC(e, t, l, i) {
    return R(e).removeEventListener(
      t,
      l,
      i
    ), !1;
  }
  function va(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function Sv(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function Cv(e, t, l, i) {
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
    var t = x(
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
            va(c.optionsOrUseCapture)
          );
        }
      if (t.appendChild(i), e = i.dispatchEvent(e), l)
        for (u = 0; u < l.length; u++)
          c = l[u], i.removeEventListener(
            c.type,
            c.attachedListener,
            va(c.optionsOrUseCapture)
          );
      return t.removeChild(i), e;
    }
    return t.dispatchEvent(e);
  }, Zt.prototype.focus = function(e) {
    h(
      this._fragmentFiber.child,
      !0,
      wv,
      e,
      void 0,
      void 0
    );
  };
  function wv(e, t) {
    return e.tag === 6 ? !1 : (e = R(e), kC(e, t));
  }
  Zt.prototype.focusLast = function(e) {
    var t = [];
    h(
      this._fragmentFiber.child,
      !0,
      Mf,
      t,
      void 0,
      void 0
    );
    for (var l = t.length - 1; 0 <= l && !wv(t[l], e); l--) ;
  };
  function Mf(e, t) {
    return t.push(e), !1;
  }
  Zt.prototype.blur = function() {
    var e = x(
      this._fragmentFiber
    );
    e !== null && (e = R(e), e = Ro(e).activeElement, e !== null && h(
      this._fragmentFiber.child,
      !1,
      jC,
      e,
      void 0,
      void 0
    ));
  };
  function jC(e, t) {
    return e.tag === 6 ? !1 : (e = R(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  Zt.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), h(
      this._fragmentFiber.child,
      !1,
      UC,
      e,
      void 0,
      void 0
    );
  };
  function UC(e, t) {
    return e.tag === 6 || (e = R(e), t.observe(e)), !1;
  }
  Zt.prototype.unobserveUsing = function(e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      t.delete(e), h(
        this._fragmentFiber.child,
        !1,
        LC,
        e,
        void 0,
        void 0
      );
      for (var l = t = 0; l < xn.length; l++) {
        var i = xn[l];
        i.fragmentInstance === this && i.observer === e ? e.unobserve(i.instance) : xn[t++] = i;
      }
      xn.length = t;
    }
  };
  function LC(e, t) {
    return e.tag === 6 || (e = R(e), t.unobserve(e)), !1;
  }
  var xn = [], Nf = !1;
  function HC(e, t, l) {
    xn.push({
      fragmentInstance: e,
      observer: t,
      instance: l
    }), Nf || (Nf = !0, FC(function() {
      Nf = !1;
      var i = xn;
      xn = [];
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
      VC,
      e,
      void 0,
      void 0
    ), e;
  };
  function VC(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var l = e.ownerDocument.createRange();
      l.selectNodeContents(e), t.push.apply(t, l.getClientRects());
    } else
      e = R(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  Zt.prototype.getRootNode = function(e) {
    var t = x(
      this._fragmentFiber
    );
    return t === null ? this : R(t).getRootNode(e);
  }, Zt.prototype.compareDocumentPosition = function(e) {
    var t = x(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var l = [];
    h(
      this._fragmentFiber.child,
      !1,
      Mf,
      l,
      void 0,
      void 0
    );
    var i = R(t);
    if (l.length === 0) {
      if (l = i, w(this._fragmentFiber)) {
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
      return l === e ? u = Node.DOCUMENT_POSITION_CONTAINS : i & Node.DOCUMENT_POSITION_CONTAINED_BY && (l = _(t)[1], l === null ? u = Node.DOCUMENT_POSITION_PRECEDING : (e = R(l).compareDocumentPosition(
        e
      ), u = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), u |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = R(l[0]), u = R(l[l.length - 1]);
    var c = w(this._fragmentFiber) ? t.parentElement : i;
    if (c == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    i = c.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, c = c.compareDocumentPosition(u) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var g = t.compareDocumentPosition(e), b = u.compareDocumentPosition(e), T = g & Node.DOCUMENT_POSITION_CONTAINED_BY || b & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return b = i && c && g & Node.DOCUMENT_POSITION_FOLLOWING && b & Node.DOCUMENT_POSITION_PRECEDING, t = i && t === e || c && u === e || T || b ? Node.DOCUMENT_POSITION_CONTAINED_BY : !i && t === e || !c && u === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : g, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || IC(
      t,
      this._fragmentFiber,
      l[0],
      l[l.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function IC(e, t, l, i, u) {
    var c = ai(u);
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
        for (c = t, t = x(t); c !== null; ) {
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
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!c) && !(t = c === l) && (t = H(
      l,
      c,
      N
    ), t === null ? t = !1 : (h(
      t,
      !0,
      z,
      c,
      l
    ), c = O, O = null, t = c !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!c) && !(t = c === i) && (t = H(
      i,
      c,
      N
    ), t === null ? t = !1 : (h(
      t,
      !0,
      M,
      c,
      i
    ), c = O, V = O = null, t = c !== null)), t) : !1;
  }
  function _v(e, t) {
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
      Mf,
      t,
      void 0,
      void 0
    );
    var l = e !== !1;
    if (t.length === 0) {
      var i = _(
        this._fragmentFiber
      );
      if (i = l ? i[1] || i[0] || x(this._fragmentFiber) : i[0] || i[1], i === null) return;
      if (i.tag === 6) {
        e = R(i), _v(e, l);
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
      u.tag === 6 ? (u = R(u), _v(u, l)) : R(u).scrollIntoView(e), i += l ? -1 : 1;
    }
  };
  function BC(e, t) {
    return e = R(e), Ev(e, t), !1;
  }
  function Ev(e, t) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(t);
  }
  function Rv(e, t) {
    var l = t._eventListeners;
    if (l !== null)
      for (var i = 0; i < l.length; i++) {
        var u = l[i];
        e.addEventListener(
          u.type,
          u.attachedListener,
          va(u.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (l = t._observers, l !== null && l.forEach(function(c) {
      for (var g = 0, b = 0; b < xn.length; b++) {
        var T = xn[b];
        (T.fragmentInstance !== t || T.observer !== c || T.instance !== e) && (xn[g++] = T);
      }
      xn.length = g, c.observe(e);
    }), Ev(e, t));
  }
  function PC(e, t) {
    var l = t._eventListeners;
    if (l !== null)
      for (var i = 0; i < l.length; i++) {
        var u = l[i];
        e.removeEventListener(
          u.type,
          u.attachedListener,
          va(u.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (l = t._observers, l !== null && l.forEach(function(c) {
      typeof c.rootMargin == "string" ? HC(
        t,
        c,
        e
      ) : c.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(t));
  }
  function zf(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var l = t;
      switch (t = t.nextSibling, l.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          zf(l), lr(l);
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
  function qC(e, t, l, i) {
    for (; e.nodeType === 1; ) {
      var u = l;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!i && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (i) {
        if (!e[Ga])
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
  function GC(e, t, l) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !l || (e = cn(e.nextSibling), e === null)) return null;
    return e;
  }
  function Tv(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = cn(e.nextSibling), e === null)) return null;
    return e;
  }
  function jf(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function Uf(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function YC(e, t) {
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
  var Lf = null;
  function Ov(e) {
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
  function Av(e) {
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
  function kC(e, t) {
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
  function FC(e) {
    mv(function() {
      mv(function(t) {
        return e(t);
      });
    });
  }
  function Dv(e, t, l) {
    switch (t = Ro(l), e) {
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
  function Mv(e, t, l) {
    for (var i in l) {
      var u = l[i];
      l.hasOwnProperty(i) && u != null && Be(e, t, i, null, SC, u);
    }
    l.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === wn && (e.onclick = null), lr(e);
  }
  function Hf(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    lr(e);
  }
  var sn = /* @__PURE__ */ new Map(), Nv = /* @__PURE__ */ new Set();
  function To(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var al = re.d;
  re.d = {
    f: XC,
    r: $C,
    D: QC,
    C: ZC,
    L: KC,
    m: JC,
    X: e1,
    S: WC,
    M: t1
  };
  function XC() {
    var e = al.f(), t = ou();
    return e || t;
  }
  function $C(e) {
    var t = Li(e);
    t !== null && t.tag === 5 && t.type === "form" ? jm(t) : al.r(e);
  }
  var ya = typeof document > "u" ? null : document;
  function zv(e, t, l) {
    var i = ya;
    if (i && typeof t == "string" && t) {
      var u = tn(t);
      u = 'link[rel="' + e + '"][href="' + u + '"]', typeof l == "string" && (u += '[crossorigin="' + l + '"]'), Nv.has(u) || (Nv.add(u), e = { rel: e, crossOrigin: l, href: t }, i.querySelector(u) === null && (t = i.createElement("link"), Ct(t, "link", e), gt(t), i.head.appendChild(t)));
    }
  }
  function QC(e) {
    al.D(e), zv("dns-prefetch", e, null);
  }
  function ZC(e, t) {
    al.C(e, t), zv("preconnect", e, t);
  }
  function KC(e, t, l) {
    al.L(e, t, l);
    var i = ya;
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
          c = xa(e);
          break;
        case "script":
          c = ba(e);
      }
      if (!(sn.has(c) || (e = I(
        {
          rel: "preload",
          href: t === "image" && l && l.imageSrcSet ? void 0 : e,
          as: t
        },
        l
      ), sn.set(c, e), i.querySelector(u) !== null || t === "style" && i.querySelector(Oo(c)) || t === "script" && i.querySelector(Ao(c))))) {
        var g = i.createElement("link");
        Ct(g, "link", e), t === "style" && (g[nr] = !0, g.onload = g.onerror = function() {
          Fg(g);
        }), gt(g), i.head.appendChild(g);
      }
    }
  }
  function JC(e, t) {
    al.m(e, t);
    var l = ya;
    if (l && e) {
      var i = t && typeof t.as == "string" ? t.as : "script", u = 'link[rel="modulepreload"][as="' + tn(i) + '"][href="' + tn(e) + '"]', c = u;
      switch (i) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          c = ba(e);
      }
      if (!sn.has(c) && (e = I({ rel: "modulepreload", href: e }, t), sn.set(c, e), l.querySelector(u) === null)) {
        switch (i) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(Ao(c)))
              return;
        }
        i = l.createElement("link"), Ct(i, "link", e), gt(i), l.head.appendChild(i);
      }
    }
  }
  function WC(e, t, l) {
    al.S(e, t, l);
    var i = ya;
    if (i && e) {
      var u = Hi(i).hoistableStyles, c = xa(e);
      t = t || "default";
      var g = u.get(c);
      if (!g) {
        var b = { loading: 0, preload: null };
        if (g = i.querySelector(
          Oo(c)
        ))
          b.loading = 5;
        else {
          e = I(
            { rel: "stylesheet", href: e, "data-precedence": t },
            l
          ), (l = sn.get(c)) && Vf(e, l);
          var T = g = i.createElement("link");
          gt(T), Ct(T, "link", e), T._p = new Promise(function(L, G) {
            T.onload = L, T.onerror = G;
          }), T.addEventListener("load", function() {
            b.loading |= 1;
          }), T.addEventListener("error", function() {
            b.loading |= 2;
          }), b.loading |= 4, gu(g, t, i);
        }
        g = {
          type: "stylesheet",
          instance: g,
          count: 1,
          state: b
        }, u.set(c, g);
      }
    }
  }
  function e1(e, t) {
    al.X(e, t);
    var l = ya;
    if (l && e) {
      var i = Hi(l).hoistableScripts, u = ba(e), c = i.get(u);
      c || (c = l.querySelector(Ao(u)), c || (e = I({ src: e, async: !0 }, t), (t = sn.get(u)) && If(e, t), c = l.createElement("script"), gt(c), Ct(c, "link", e), l.head.appendChild(c)), c = {
        type: "script",
        instance: c,
        count: 1,
        state: null
      }, i.set(u, c));
    }
  }
  function t1(e, t) {
    al.M(e, t);
    var l = ya;
    if (l && e) {
      var i = Hi(l).hoistableScripts, u = ba(e), c = i.get(u);
      c || (c = l.querySelector(Ao(u)), c || (e = I({ src: e, async: !0, type: "module" }, t), (t = sn.get(u)) && If(e, t), c = l.createElement("script"), gt(c), Ct(c, "link", e), l.head.appendChild(c)), c = {
        type: "script",
        instance: c,
        count: 1,
        state: null
      }, i.set(u, c));
    }
  }
  function jv(e, t, l, i) {
    var u = (u = Cn.current) ? To(u) : null;
    if (!u) throw Error(r(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string" ? (l = xa(l.href), t = Hi(
          u
        ).hoistableStyles, i = t.get(l), i || (i = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(l, i)), i) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (l.rel === "stylesheet" && typeof l.href == "string" && typeof l.precedence == "string") {
          e = xa(l.href);
          var c = Hi(
            u
          ).hoistableStyles, g = c.get(e);
          if (g || (u = u.ownerDocument || u, g = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, c.set(e, g), (c = u.querySelector(
            Oo(e)
          )) ? c._p || (g.instance = c, g.state.loading = 5) : (c = sn.get(e), c || (c = {
            rel: "preload",
            as: "style",
            href: l.href,
            crossOrigin: l.crossOrigin,
            integrity: l.integrity,
            media: l.media,
            hrefLang: l.hrefLang,
            referrerPolicy: l.referrerPolicy
          }, sn.set(e, c)), n1(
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
        return t = l.async, l = l.src, typeof l == "string" && t && typeof t != "function" && typeof t != "symbol" ? (l = ba(l), t = Hi(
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
  function xa(e) {
    return 'href="' + tn(e) + '"';
  }
  function Oo(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function Uv(e) {
    return I({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function n1(e, t, l, i) {
    if (t = e.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[nr] !== !0) {
        i.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[nr] = !0, t.onload = t.onerror = Fg.bind(null, t), Ct(t, "link", l), gt(t), e.head.appendChild(t);
    i.preload = t, t.addEventListener("load", function() {
      return i.loading |= 1;
    }), t.addEventListener("error", function() {
      return i.loading |= 2;
    });
  }
  function ba(e) {
    return '[src="' + tn(e) + '"]';
  }
  function Ao(e) {
    return "script[async]" + e;
  }
  function Lv(e, t, l) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var i = e.querySelector(
            'style[data-href~="' + tn(l.href) + '"]'
          );
          if (i)
            return t.instance = i, gt(i), i;
          var u = I({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return i = (e.ownerDocument || e).createElement(
            "style"
          ), gt(i), Ct(i, "style", u), gu(i, l.precedence, e), t.instance = i;
        case "stylesheet":
          u = xa(l.href);
          var c = e.querySelector(
            Oo(u)
          );
          if (c)
            return t.state.loading |= 4, t.instance = c, gt(c), c;
          i = Uv(l), (u = sn.get(u)) && Vf(i, u), c = (e.ownerDocument || e).createElement("link"), gt(c);
          var g = c;
          return g._p = new Promise(function(b, T) {
            g.onload = b, g.onerror = T;
          }), Ct(c, "link", i), t.state.loading |= 4, gu(c, l.precedence, e), t.instance = c;
        case "script":
          return c = ba(l.src), (u = e.querySelector(
            Ao(c)
          )) ? (t.instance = u, gt(u), u) : (i = l, (u = sn.get(c)) && (i = I({}, l), If(i, u)), e = e.ownerDocument || e, u = e.createElement("script"), gt(u), Ct(u, "link", i), e.head.appendChild(u), t.instance = u);
        case "void":
          return null;
        default:
          throw Error(r(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (i = t.instance, t.state.loading |= 4, gu(i, l.precedence, e));
    return t.instance;
  }
  function gu(e, t, l) {
    for (var i = l.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), u = i.length ? i[i.length - 1] : null, c = u, g = 0; g < i.length; g++) {
      var b = i[g];
      if (b.dataset.precedence === t) c = b;
      else if (c !== u) break;
    }
    c ? c.parentNode.insertBefore(e, c.nextSibling) : (t = l.nodeType === 9 ? l.head : l, t.insertBefore(e, t.firstChild));
  }
  function Vf(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function If(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var pu = null;
  function Hv(e, t, l) {
    if (pu === null) {
      var i = /* @__PURE__ */ new Map(), u = pu = /* @__PURE__ */ new Map();
      u.set(l, i);
    } else
      u = pu, i = u.get(l), i || (i = /* @__PURE__ */ new Map(), u.set(l, i));
    if (i.has(e)) return i;
    for (i.set(e, null), l = l.getElementsByTagName(e), u = 0; u < l.length; u++) {
      var c = l[u];
      if (!(c[Ga] || c[vt] || e === "link" && c.getAttribute("rel") === "stylesheet") && c.namespaceURI !== "http://www.w3.org/2000/svg") {
        var g = c.getAttribute(t) || "";
        g = e + g;
        var b = i.get(g);
        b ? b.push(c) : i.set(g, [c]);
      }
    }
    return i;
  }
  function Bf(e, t, l) {
    e = e.ownerDocument || e, e.head.insertBefore(
      l,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function l1(e, t, l) {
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
  function Vv(e, t) {
    return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function Iv(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function Bv(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Pv(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += Bv(t), e.suspenseyImages.push(t)), e = o1.bind(e), t.decode().then(e, e));
  }
  function i1(e, t, l, i) {
    if (l.type === "stylesheet" && (typeof i.media != "string" || matchMedia(i.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var u = xa(i.href), c = t.querySelector(
          Oo(u)
        );
        if (c) {
          t = c._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = Do.bind(e), t.then(e, e)), l.state.loading |= 4, l.instance = c, gt(c);
          return;
        }
        c = t.ownerDocument || t, i = Uv(i), (u = sn.get(u)) && Vf(i, u), c = c.createElement("link"), gt(c);
        var g = c;
        g._p = new Promise(function(b, T) {
          g.onload = b, g.onerror = T;
        }), Ct(c, "link", i), l.instance = c;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(l, t), (t = l.state.preload) && (l.state.loading & 3) === 0 && (e.count++, l = Do.bind(e), t.addEventListener("load", l), t.addEventListener("error", l));
    }
  }
  var mu = 0;
  function a1(e, t) {
    return e.stylesheets && e.count === 0 && vu(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(l) {
      var i = setTimeout(function() {
        if (e.stylesheets && vu(e, e.stylesheets), e.unsuspend) {
          var c = e.unsuspend;
          e.unsuspend = null, c();
        }
      }, 6e4 + t);
      0 < e.imgBytes && mu === 0 && (mu = 62500 * wC());
      var u = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && vu(e, e.stylesheets), e.unsuspend)) {
            var c = e.unsuspend;
            e.unsuspend = null, c();
          }
        },
        (e.imgBytes > mu ? 50 : 800) + t
      );
      return e.unsuspend = l, function() {
        e.unsuspend = null, clearTimeout(i), clearTimeout(u);
      };
    } : null;
  }
  function qv(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) vu(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function Do() {
    this.count--, qv(this);
  }
  function o1() {
    this.imgCount--, qv(this);
  }
  var hu = null;
  function vu(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, hu = /* @__PURE__ */ new Map(), t.forEach(r1, e), hu = null, Do.call(e));
  }
  function r1(e, t) {
    if (!(t.state.loading & 4)) {
      var l = hu.get(e);
      if (l) var i = l.get(null);
      else {
        l = /* @__PURE__ */ new Map(), hu.set(e, l);
        for (var u = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), c = 0; c < u.length; c++) {
          var g = u[c];
          (g.nodeName === "LINK" || g.getAttribute("media") !== "not all") && (l.set(g.dataset.precedence, g), i = g);
        }
        i && l.set(null, i);
      }
      u = t.instance, g = u.getAttribute("data-precedence"), c = l.get(g) || i, c === i && l.set(null, u), l.set(g, u), this.count++, i = Do.bind(this), u.addEventListener("load", i), u.addEventListener("error", i), c ? c.parentNode.insertBefore(u, c.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(u, e.firstChild)), t.state.loading |= 4;
    }
  }
  var Sa = {
    $$typeof: pe,
    Provider: null,
    Consumer: null,
    _currentValue: Ce,
    _currentValue2: Ce,
    _threadCount: 0
  };
  function u1(e, t, l, i, u, c, g, b, T) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = xc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = xc(0), this.hiddenUpdates = xc(null), this.identifierPrefix = i, this.onUncaughtError = u, this.onCaughtError = c, this.onRecoverableError = g, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = T, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Gv(e, t, l, i, u, c, g, b, T, L, G, F) {
    return e = new u1(
      e,
      t,
      l,
      g,
      T,
      L,
      G,
      F,
      b
    ), t = 1, c === !0 && (t |= 24), c = zt(3, null, null, t), e.current = c, c.stateNode = e, t = es(), t.refCount++, e.pooledCache = t, t.refCount++, c.memoizedState = {
      element: i,
      isDehydrated: l,
      cache: t
    }, is(c), e;
  }
  function Yv(e) {
    return e ? (e = Xi, e) : Xi;
  }
  function kv(e, t, l, i, u, c) {
    u = Yv(u), i.context === null ? i.context = u : i.pendingContext = u, i = Ol(t), i.payload = { element: l }, c = c === void 0 ? null : c, c !== null && (i.callback = c), l = Al(e, i, t), l !== null && (Ht(l, e, t), oo(l, e, t));
  }
  function Fv(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var l = e.retryLane;
      e.retryLane = l !== 0 && l < t ? l : t;
    }
  }
  function Pf(e, t) {
    Fv(e, t), (e = e.alternate) && Fv(e, t);
  }
  function Xv(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = ci(e, 67108864);
      t !== null && Ht(t, e, 67108864), Pf(e, 67108864);
    }
  }
  function $v(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Qt();
      t = bc(t);
      var l = ci(e, t);
      l !== null && Ht(l, e, t), Pf(e, t);
    }
  }
  var Ca = !0;
  function c1(e, t, l, i) {
    var u = te.T;
    te.T = null;
    var c = re.p;
    try {
      re.p = 2, qf(e, t, l, i);
    } finally {
      re.p = c, te.T = u;
    }
  }
  function s1(e, t, l, i) {
    var u = te.T;
    te.T = null;
    var c = re.p;
    try {
      re.p = 8, qf(e, t, l, i);
    } finally {
      re.p = c, te.T = u;
    }
  }
  function qf(e, t, l, i) {
    if (Ca) {
      var u = Gf(i);
      if (u === null)
        wf(
          e,
          t,
          i,
          yu,
          l
        ), Zv(e, i);
      else if (d1(
        u,
        e,
        t,
        l,
        i
      ))
        i.stopPropagation();
      else if (Zv(e, i), t & 4 && -1 < f1.indexOf(e)) {
        for (; u !== null; ) {
          var c = Li(u);
          if (c !== null)
            switch (c.tag) {
              case 3:
                if (c = c.stateNode, c.current.memoizedState.isDehydrated) {
                  var g = ii(c.pendingLanes);
                  if (g !== 0) {
                    var b = c;
                    for (b.pendingLanes |= 2, b.entangledLanes |= 2; g; ) {
                      var T = 1 << 31 - qt(g);
                      b.entanglements[1] |= T, g &= ~T;
                    }
                    zn(c), (Le & 6) === 0 && (lu = Bt() + 500, wo(0));
                  }
                }
                break;
              case 31:
              case 13:
                b = ci(c, 2), b !== null && Ht(b, c, 2), ou(), Pf(c, 2);
            }
          if (c = Gf(i), c === null && wf(
            e,
            t,
            i,
            yu,
            l
          ), c === u) break;
          u = c;
        }
        u !== null && i.stopPropagation();
      } else
        wf(
          e,
          t,
          i,
          null,
          l
        );
    }
  }
  function Gf(e) {
    return e = Tc(e), Yf(e);
  }
  var yu = null;
  function Yf(e) {
    if (yu = null, e = ai(e), e !== null) {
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
    return yu = e, null;
  }
  function Qv(e) {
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
        switch (wb()) {
          case jg:
            return 2;
          case Ug:
            return 8;
          case Ko:
          case _b:
            return 32;
          case Lg:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var kf = !1, Pl = null, ql = null, Gl = null, Mo = /* @__PURE__ */ new Map(), No = /* @__PURE__ */ new Map(), Yl = [], f1 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Zv(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Pl = null;
        break;
      case "dragenter":
      case "dragleave":
        ql = null;
        break;
      case "mouseover":
      case "mouseout":
        Gl = null;
        break;
      case "pointerover":
      case "pointerout":
        Mo.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        No.delete(t.pointerId);
    }
  }
  function zo(e, t, l, i, u, c) {
    return e === null || e.nativeEvent !== c ? (e = {
      blockedOn: t,
      domEventName: l,
      eventSystemFlags: i,
      nativeEvent: c,
      targetContainers: [u]
    }, t !== null && (t = Li(t), t !== null && Xv(t)), e) : (e.eventSystemFlags |= i, t = e.targetContainers, u !== null && t.indexOf(u) === -1 && t.push(u), e);
  }
  function d1(e, t, l, i, u) {
    switch (t) {
      case "focusin":
        return Pl = zo(
          Pl,
          e,
          t,
          l,
          i,
          u
        ), !0;
      case "dragenter":
        return ql = zo(
          ql,
          e,
          t,
          l,
          i,
          u
        ), !0;
      case "mouseover":
        return Gl = zo(
          Gl,
          e,
          t,
          l,
          i,
          u
        ), !0;
      case "pointerover":
        var c = u.pointerId;
        return Mo.set(
          c,
          zo(
            Mo.get(c) || null,
            e,
            t,
            l,
            i,
            u
          )
        ), !0;
      case "gotpointercapture":
        return c = u.pointerId, No.set(
          c,
          zo(
            No.get(c) || null,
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
  function Kv(e) {
    var t = ai(e.target);
    if (t !== null) {
      var l = f(t);
      if (l !== null) {
        if (t = l.tag, t === 13) {
          if (t = d(l), t !== null) {
            e.blockedOn = t, Gg(e.priority, function() {
              $v(l);
            });
            return;
          }
        } else if (t === 31) {
          if (t = p(l), t !== null) {
            e.blockedOn = t, Gg(e.priority, function() {
              $v(l);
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
  function xu(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var l = Gf(e.nativeEvent);
      if (l === null) {
        l = e.nativeEvent;
        var i = new l.constructor(
          l.type,
          l
        );
        Rc = i, l.target.dispatchEvent(i), Rc = null;
      } else
        return t = Li(l), t !== null && Xv(t), e.blockedOn = l, !1;
      t.shift();
    }
    return !0;
  }
  function Jv(e, t, l) {
    xu(e) && l.delete(t);
  }
  function g1() {
    kf = !1, Pl !== null && xu(Pl) && (Pl = null), ql !== null && xu(ql) && (ql = null), Gl !== null && xu(Gl) && (Gl = null), Mo.forEach(Jv), No.forEach(Jv);
  }
  function bu(e, t) {
    e.blockedOn === t && (e.blockedOn = null, kf || (kf = !0, n.unstable_scheduleCallback(
      n.unstable_NormalPriority,
      g1
    )));
  }
  var Su = null;
  function Wv(e) {
    Su !== e && (Su = e, n.unstable_scheduleCallback(
      n.unstable_NormalPriority,
      function() {
        Su === e && (Su = null);
        for (var t = 0; t < e.length; t += 3) {
          var l = e[t], i = e[t + 1], u = e[t + 2];
          if (typeof i != "function") {
            if (Yf(i || l) === null)
              continue;
            break;
          }
          var c = Li(l);
          c !== null && (e.splice(t, 3), t -= 3, Es(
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
  function wa(e) {
    function t(T) {
      return bu(T, e);
    }
    Pl !== null && bu(Pl, e), ql !== null && bu(ql, e), Gl !== null && bu(Gl, e), Mo.forEach(t), No.forEach(t);
    for (var l = 0; l < Yl.length; l++) {
      var i = Yl[l];
      i.blockedOn === e && (i.blockedOn = null);
    }
    for (; 0 < Yl.length && (l = Yl[0], l.blockedOn === null); )
      Kv(l), l.blockedOn === null && Yl.shift();
    if (l = (e.ownerDocument || e).$$reactFormReplay, l != null)
      for (i = 0; i < l.length; i += 3) {
        var u = l[i], c = l[i + 1], g = u[Nt] || null;
        if (typeof c == "function")
          g || Wv(l);
        else if (g) {
          var b = null;
          if (c && c.hasAttribute("formAction")) {
            if (u = c, g = c[Nt] || null)
              b = g.formAction;
            else if (Yf(u) !== null) continue;
          } else b = g.action;
          typeof b == "function" ? l[i + 1] = b : (l.splice(i, 3), i -= 3), Wv(l);
        }
      }
  }
  function ey() {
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
  function Ff(e) {
    this._internalRoot = e;
  }
  Cu.prototype.render = Ff.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(r(409));
    var l = t.current, i = Qt();
    kv(l, i, e, t, null, null);
  }, Cu.prototype.unmount = Ff.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      kv(e.current, 2, null, e, null, null), ou(), t[Ui] = null;
    }
  };
  function Cu(e) {
    this._internalRoot = e;
  }
  Cu.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = qg();
      e = { blockedOn: null, target: e, priority: t };
      for (var l = 0; l < Yl.length && t !== 0 && t < Yl[l].priority; l++) ;
      Yl.splice(l, 0, e), l === 0 && Kv(e);
    }
  };
  var ty = a.version;
  if (ty !== "19.3.1")
    throw Error(
      r(
        527,
        ty,
        "19.3.1"
      )
    );
  re.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(r(188)) : (e = Object.keys(e).join(","), Error(r(268, e)));
    return e = v(t), e = e !== null ? C(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var p1 = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: te,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var wu = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!wu.isDisabled && wu.supportsFiber)
      try {
        Ba = wu.inject(
          p1
        ), Pt = wu;
      } catch {
      }
  }
  return Uo.createRoot = function(e, t) {
    if (!s(e)) throw Error(r(299));
    var l = !1, i = "", u = Ym, c = km, g = Fm;
    return t != null && (t.unstable_strictMode === !0 && (l = !0), t.identifierPrefix !== void 0 && (i = t.identifierPrefix), t.onUncaughtError !== void 0 && (u = t.onUncaughtError), t.onCaughtError !== void 0 && (c = t.onCaughtError), t.onRecoverableError !== void 0 && (g = t.onRecoverableError)), t = Gv(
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
      ey
    ), e[Ui] = t.current, Cf(e), new Ff(t);
  }, Uo.hydrateRoot = function(e, t, l) {
    if (!s(e)) throw Error(r(299));
    var i = !1, u = "", c = Ym, g = km, b = Fm, T = null;
    return l != null && (l.unstable_strictMode === !0 && (i = !0), l.identifierPrefix !== void 0 && (u = l.identifierPrefix), l.onUncaughtError !== void 0 && (c = l.onUncaughtError), l.onCaughtError !== void 0 && (g = l.onCaughtError), l.onRecoverableError !== void 0 && (b = l.onRecoverableError), l.formState !== void 0 && (T = l.formState)), t = Gv(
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
      b,
      ey
    ), t.context = Yv(null), l = t.current, i = Qt(), i = bc(i), u = Ol(i), u.callback = null, Al(l, u, i), l = i, t.current.lanes = l, qa(t, l), zn(t), e[Ui] = t.current, Cf(e), new Cu(t);
  }, Uo.version = "19.3.1", Uo;
}
var py;
function E1() {
  if (py) return Qf.exports;
  py = 1;
  function n() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
      } catch (a) {
        console.error(a);
      }
  }
  return n(), Qf.exports = _1(), Qf.exports;
}
var t0 = E1();
const R1 = '/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */@layer utilities;:where(.pu-page,.pu-drawer,.pu-inspector,.pu-modal,.pu-select-content,.pu-popover),:where(.pu-page,.pu-drawer,.pu-inspector,.pu-modal,.pu-select-content,.pu-popover) *{box-sizing:border-box}:where(.pu-page,.pu-drawer,.pu-inspector,.pu-modal,.pu-select-content,.pu-popover){--pu-canvas:var(--praxis-canvas,#f4f6fa);--pu-surface:#fff;--pu-subtle:var(--praxis-subtle,#f7f9fc);--pu-muted:#f1f3f7;--pu-text:var(--praxis-ink,#17243b);--pu-secondary:var(--praxis-secondary,#50617a);--pu-tertiary:var(--praxis-meta,#607089);--pu-border:var(--praxis-line,#dce3ed);--pu-border-strong:var(--praxis-input,#b9c5d6);--pu-action:var(--praxis-action,#2554ce);--pu-action-hover:var(--praxis-hover,#1b40a6);--pu-action-soft:var(--praxis-selection,#e9efff);--pu-focus:var(--praxis-focus,#3565df);--pu-success:var(--praxis-success,#087451);--pu-success-bg:#137a5014;--pu-warning:var(--praxis-warning,#935407);--pu-warning-bg:#f59e0b1a;--pu-danger:var(--praxis-danger,#b52c36);--pu-danger-bg:#b6362e14;color:var(--pu-text);font-family:var(--praxis-font,-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans", "Microsoft YaHei", system-ui, sans-serif);font-feature-settings:"kern" 1,"tnum" 1;font-size:14px;line-height:1.55}.pu-page{background:var(--pu-canvas);width:min(100%,1440px);min-height:100%;margin:0 auto;padding:28px 32px}.pu-page-header{justify-content:space-between;align-items:flex-start;gap:28px;margin-bottom:20px;display:flex}.pu-eyebrow{color:var(--pu-action);letter-spacing:.16em;text-transform:uppercase;margin:0 0 4px;font-size:12px;font-weight:700}.pu-page-header h1{letter-spacing:-.012em;margin:0 0 4px;font-size:24px;font-weight:650;line-height:32px}.pu-page-description{max-width:720px;color:var(--pu-secondary);margin:5px 0 0;font-size:14px;line-height:22px}.pu-range-control{min-width:210px;color:var(--pu-secondary);flex:0 280px;gap:5px;font-size:12px;display:grid}.pu-select{border:1px solid var(--pu-border-strong);width:100%;height:40px;color:var(--pu-text);background:var(--pu-surface);font:inherit;text-align:left;cursor:pointer;border-radius:10px;outline:none;justify-content:space-between;align-items:center;gap:8px;padding:0 12px;font-weight:500;display:inline-flex;box-shadow:0 1px 2px #17191c0a}.pu-select[data-disabled],.pu-select:disabled{color:var(--pu-secondary);background:var(--pu-subtle);cursor:not-allowed;opacity:.72}.pu-select-icon{color:var(--pu-secondary);flex:none;align-items:center;display:inline-flex}.pu-select-content{z-index:950;min-width:var(--radix-select-trigger-width);max-height:min(320px,var(--radix-select-content-available-height,320px));color:var(--pu-text);background:var(--pu-surface);border:1px solid #17191c1f;border-radius:12px;overflow:hidden;box-shadow:0 14px 36px #17191c29}.pu-select-viewport{padding:4px}.pu-select-item{min-height:32px;color:var(--pu-text);-webkit-user-select:none;-moz-user-select:none;user-select:none;cursor:pointer;border-radius:5px;outline:none;align-items:center;padding:6px 10px 6px 28px;font-size:13px;line-height:1.35;display:flex;position:relative}.pu-select-item[data-highlighted]{color:var(--pu-action);background:var(--pu-action-soft)}.pu-select-item[data-disabled]{color:var(--pu-tertiary);pointer-events:none}.pu-select-indicator{color:var(--pu-action);justify-content:center;align-items:center;display:inline-flex;position:absolute;left:8px}.pu-checkbox{border:1px solid var(--pu-border-strong);color:#fff;background:var(--pu-surface);cursor:pointer;border-radius:4px;flex:0 0 16px;place-items:center;width:16px;height:16px;padding:0;transition:background-color .12s,border-color .12s;display:inline-grid}.pu-checkbox[data-state=checked],.pu-checkbox[data-state=indeterminate]{border-color:var(--pu-action);background:var(--pu-action)}.pu-checkbox[data-disabled]{opacity:.45;cursor:not-allowed}.pu-checkbox-indicator{color:currentColor;justify-content:center;align-items:center;display:inline-flex}.pu-select:focus-visible,.pu-checkbox:focus-visible,.pu-button:focus-visible,.pu-table tbody tr:focus-visible,.pu-icon-button:focus-visible{outline:3px solid var(--pu-focus)}@supports (color:color-mix(in lab,red,red)){.pu-select:focus-visible,.pu-checkbox:focus-visible,.pu-button:focus-visible,.pu-table tbody tr:focus-visible,.pu-icon-button:focus-visible{outline:3px solid color-mix(in srgb,var(--pu-focus) 45%,transparent)}}.pu-select:focus-visible,.pu-checkbox:focus-visible,.pu-button:focus-visible,.pu-table tbody tr:focus-visible,.pu-icon-button:focus-visible{outline-offset:1px}.pu-authority-range{color:var(--pu-secondary);font-variant-numeric:tabular-nums;font-size:12px}.pu-summary{border:1px solid var(--praxis-line,#dce3ed);border-radius:var(--praxis-panel-radius,12px);background:var(--pu-surface);box-shadow:var(--praxis-panel-shadow,0 2px 4px #17243b08);grid-template-columns:repeat(5,minmax(0,1fr));margin-bottom:14px;display:grid;position:relative;overflow:hidden}.pu-summary[data-scope=own]{grid-template-columns:repeat(4,minmax(0,1fr))}.pu-summary-item{border-right:1px solid var(--pu-border);align-content:center;min-width:0;min-height:88px;padding:16px 18px;display:grid}.pu-summary-item:last-of-type{border-right:0}.pu-summary-item>span{color:var(--pu-secondary);font-size:12px}.pu-summary-item strong{overflow-wrap:anywhere;letter-spacing:-.025em;text-overflow:ellipsis;font-variant-numeric:tabular-nums;margin-top:4px;font-size:clamp(18px,1.65vw,25px);font-weight:670;line-height:1.15}.pu-summary-item small{color:var(--pu-tertiary);margin-top:4px;font-size:12px}.pu-summary-warning{color:var(--pu-warning);background:var(--pu-warning-bg);border-radius:5px;padding:4px 7px;font-size:12px;position:absolute;bottom:7px;right:10px}.pu-summary-warning button,.pu-inline-error button{color:inherit;font:inherit;cursor:pointer;background:0 0;border:0;padding:0;font-weight:700;text-decoration:underline}.pu-workspace{border:1px solid var(--praxis-line,#dce3ed);border-radius:var(--praxis-panel-radius,12px);background:var(--pu-surface);box-shadow:var(--praxis-panel-shadow,0 2px 4px #17243b08);overflow:visible}.pu-table-actions{border-bottom:1px solid var(--pu-border);min-height:46px;color:var(--pu-tertiary);justify-content:space-between;align-items:center;padding:6px 14px;font-size:12px;display:flex}.pu-columns{color:var(--pu-secondary);position:relative}.pu-columns-trigger{align-items:center;gap:6px;min-height:32px;padding:0 10px;font-weight:550;display:inline-flex}.pu-popover{z-index:950;border:1px solid var(--pu-border);color:var(--pu-text);background:var(--pu-surface);border-radius:8px;outline:none;box-shadow:0 10px 28px #151d2824}.pu-columns-menu{gap:8px;min-width:192px;padding:10px;display:grid}.pu-columns-menu label{color:var(--pu-text);-webkit-user-select:none;-moz-user-select:none;user-select:none;cursor:pointer;align-items:center;gap:8px;font-size:12px;display:flex}.pu-table-boundary{position:relative;overflow-x:auto}.pu-table{border-collapse:collapse;table-layout:auto;width:100%}.pu-table th{border-bottom:1px solid var(--pu-border);height:38px;color:var(--pu-secondary);background:var(--praxis-subtle,#f7f9fc);letter-spacing:normal;text-align:left;white-space:nowrap;padding:0 12px;font-size:13px;font-weight:600}.pu-table td{border-bottom:1px solid var(--pu-border);height:51px;color:var(--praxis-ink,#17243b);vertical-align:middle;font-variant-numeric:tabular-nums;padding:7px 12px;font-size:13px;line-height:20px}.pu-table tbody tr[tabindex]{cursor:pointer;outline:none}.pu-table tbody tr[tabindex]:hover,.pu-table tbody tr[tabindex]:focus-visible{background:#f7f9fc}.pu-table tbody tr:last-child td{border-bottom:0}.pu-table code{color:#51555b;text-overflow:ellipsis;vertical-align:middle;max-width:210px;font-family:SFMono-Regular,Cascadia Code,ui-monospace,monospace;font-size:12px;display:inline-block;overflow:hidden}.pu-primary-cell{max-width:260px;display:grid}.pu-primary-cell strong,.pu-primary-cell small{text-overflow:ellipsis;overflow:hidden}.pu-primary-cell strong{color:var(--pu-text);font-weight:630}.pu-primary-cell small{color:var(--pu-tertiary);font-size:12px}.pu-badge{border:1px solid #17191c1a;border-radius:9999px;align-items:center;gap:6px;min-height:24px;padding:2px 10px;font-size:12px;font-weight:600;line-height:1.2;display:inline-flex}.pu-badge:before{content:"";opacity:.7;background:currentColor;border-radius:9999px;width:6px;height:6px}.pu-badge--success{color:var(--pu-success);background:var(--pu-success-bg);border-color:#137a5033}.pu-badge--warning{color:var(--pu-warning);background:var(--pu-warning-bg);border-color:#a15c0838}.pu-badge--danger{color:var(--pu-danger);background:var(--pu-danger-bg);border-color:#b6362e38}.pu-badge--neutral{color:var(--pu-secondary);background:var(--pu-subtle);border-color:#17191c1a}.pu-positive{color:var(--pu-success)}.pu-negative{color:var(--pu-danger)}.pu-table-loading{color:var(--pu-secondary);-webkit-backdrop-filter:blur(1px);backdrop-filter:blur(1px);background:#ffffffb8;place-items:center;display:grid;position:absolute;top:0;right:0;bottom:0;left:0}.pu-pagination{border-top:1px solid var(--pu-border);min-height:55px;color:var(--pu-tertiary);flex-wrap:wrap;justify-content:space-between;align-items:center;gap:16px;padding:8px 14px;font-size:12px;display:flex}.pu-pagination__controls{flex-wrap:wrap;align-items:center;gap:8px;display:flex}.pu-pagination label{align-items:center;gap:7px;display:flex}.pu-pagination .pu-select{width:74px;height:34px}.pu-button{border:1px solid var(--pu-border);border-radius:var(--praxis-control-radius,8px);min-height:40px;color:var(--pu-text);background:var(--pu-surface);font:inherit;cursor:pointer;justify-content:center;align-items:center;gap:7px;padding:0 16px;font-size:14px;font-weight:600;transition:background-color .15s,border-color .15s,color .15s,box-shadow .15s;display:inline-flex;box-shadow:0 1px 2px #17191c0d}.pu-button--primary{border-color:var(--pu-action);color:#fff;background:var(--pu-action);box-shadow:0 1px 1px #1c3d9126,0 2px 4px #2554ce24}.pu-button--ghost{box-shadow:none;background:0 0;border-color:#0000}.pu-button:hover:not(:disabled){color:var(--pu-action);background:#fff;border-color:#2457d659}.pu-button--primary:hover:not(:disabled){border-color:var(--pu-action-hover);background:var(--pu-action-hover);color:#fff}.pu-button:disabled{opacity:.45;cursor:not-allowed}.pu-state{min-height:180px;color:var(--pu-secondary);text-align:center;align-content:center;place-items:center;gap:10px;padding:24px;display:grid}.pu-state p{margin:0}.pu-state--error,.pu-state--denied{color:var(--pu-danger)}.pu-inline-error{color:var(--pu-danger);background:var(--pu-danger-bg);border-top:1px solid #f1d6d2;padding:7px 14px;font-size:12px}.pu-skeleton{background:linear-gradient(90deg,#eceef0 25%,#f6f7f8,#eceef0 75%) 0 0/200% 100%;border-radius:4px;animation:1.3s linear infinite pu-shimmer;display:block}.pu-skeleton-label{width:68%;height:11px}.pu-skeleton-value{width:52%;height:27px;margin-top:9px}.pu-skeleton-row{width:min(100%,140px);height:13px}@keyframes pu-shimmer{to{background-position:-200% 0}}.pu-overlay{z-index:900;-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);background:#17191c73;position:fixed;top:0;right:0;bottom:0;left:0}.pu-drawer{z-index:901;border-left:1px solid var(--pu-border);background:var(--pu-surface);outline:none;grid-template-rows:auto minmax(0,1fr);width:min(520px,100vw - 24px);height:100dvh;display:grid;position:fixed;top:0;right:0;box-shadow:-12px 0 36px #14192029}.pu-drawer-heading{border-bottom:1px solid var(--pu-border);justify-content:space-between;align-items:flex-start;gap:20px;min-height:78px;padding:18px 20px 15px;display:flex}.pu-drawer-title{margin:0;font-size:17px;font-weight:680}.pu-drawer-description{color:var(--pu-secondary);margin:3px 0 0;font-size:12px}.pu-icon-button{border:1px solid var(--pu-border);border-radius:var(--praxis-control-radius,8px);width:34px;height:34px;color:var(--pu-secondary);background:var(--pu-surface);cursor:pointer;flex:0 0 34px;place-items:center;display:grid}.pu-drawer-body{padding:16px 20px 28px;overflow-y:auto}.pu-modal{z-index:901;background:var(--pu-surface);border:1px solid #17191c1f;border-radius:18px;outline:none;flex-direction:column;width:min(560px,100vw - 28px);max-height:min(760px,100dvh - 28px);display:flex;position:fixed;top:50%;left:50%;overflow:hidden;transform:translate(-50%,-50%);box-shadow:0 28px 90px #17191c3d}.pu-modal-heading{border-bottom:1px solid var(--pu-border);background:#f8f9fbb8;flex:none;justify-content:space-between;align-items:flex-start;gap:20px;padding:20px 22px 16px;display:flex}.pu-modal-body{overscroll-behavior:contain;flex:auto;min-height:0;scroll-padding-bottom:84px;overflow-y:auto}.pu-form{gap:16px;padding:20px 22px 0;display:grid}.pu-form label{color:var(--pu-text);gap:6px;font-size:12px;font-weight:620;display:grid}.pu-form input,.pu-form textarea,.pu-policy-toolbar input{box-sizing:border-box;border:1px solid var(--pu-border-strong);min-height:38px;color:var(--pu-text);background:var(--pu-surface);font:inherit;border-radius:6px;padding:8px 10px;font-weight:450}.pu-form textarea{resize:vertical}.pu-form input:focus,.pu-form textarea:focus,.pu-policy-toolbar input:focus{border-color:var(--pu-action);outline:2px solid var(--pu-focus)}@supports (color:color-mix(in lab,red,red)){.pu-form input:focus,.pu-form textarea:focus,.pu-policy-toolbar input:focus{outline:2px solid color-mix(in srgb,var(--pu-focus) 35%,transparent)}}.pu-form input:focus,.pu-form textarea:focus,.pu-policy-toolbar input:focus{outline-offset:1px}.pu-form input:disabled,.pu-form .pu-select:disabled{color:var(--pu-secondary);background:var(--pu-subtle)}.pu-form-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;display:grid}.pu-form-errors{border-left:3px solid var(--pu-danger);color:var(--pu-danger);background:var(--pu-danger);padding:9px 12px}@supports (color:color-mix(in lab,red,red)){.pu-form-errors{background:color-mix(in srgb,var(--pu-danger) 7%,var(--pu-surface))}}.pu-form-errors{font-size:12px}.pu-form-errors:focus{outline:2px solid var(--pu-danger);outline-offset:2px}.pu-form-errors ul{margin:5px 0 0;padding-left:18px}.pu-field-error{color:var(--pu-danger);font-weight:520}.pu-modal-actions{z-index:2;border-top:1px solid var(--pu-border);background:var(--pu-surface);flex-wrap:wrap;justify-content:flex-end;gap:8px;margin:12px -22px 0;padding:14px 22px;display:flex;position:sticky;bottom:0}.pu-policy-toolbar{border-bottom:1px solid var(--pu-border);flex-wrap:wrap;align-items:center;gap:8px;padding:12px;display:flex}.pu-policy-toolbar label{flex:280px}.pu-policy-toolbar input{width:100%}.pu-policy-toolbar .pu-select{flex:none;width:auto;min-width:148px}.pu-table th:last-child,.pu-table td:last-child{text-align:right;white-space:nowrap}.pu-row-actions{white-space:nowrap;justify-content:flex-end;align-items:center;gap:6px;display:inline-flex;position:relative}.pu-row-action-btn{border:1px solid var(--pu-border);min-width:0;min-height:28px;color:var(--pu-text);background:var(--pu-surface);font:inherit;white-space:nowrap;cursor:pointer;border-radius:6px;justify-content:center;align-items:center;gap:4px;padding:0 9px;font-size:12px;font-weight:500;line-height:1;transition:background-color .15s,border-color .15s,color .15s;display:inline-flex}.pu-row-action-btn:hover:not(:disabled){background:var(--pu-subtle);color:var(--pu-action);border-color:#2457d659}.pu-row-action-btn:focus-visible{outline:2px solid var(--pu-focus);outline-offset:2px}.pu-row-action-btn:disabled{opacity:.45;cursor:not-allowed}.pu-row-action-btn--primary{color:var(--pu-action);background:var(--pu-action-soft);border-color:#2554ce4d}.pu-row-action-btn--danger{color:var(--pu-danger);background:var(--pu-danger-bg);border-color:#b6362e3d}.pu-row-action-btn--danger:hover:not(:disabled){color:var(--pu-danger);background:#b6362e24;border-color:#b6362e73}.pu-row-action-btn--icon{min-width:28px;padding:0 6px}.pu-row-actions-more{display:inline-flex;position:relative}.pu-row-actions-menu{z-index:160;background:var(--pu-surface);border:1px solid #17191c1f;border-radius:8px;gap:2px;min-width:132px;padding:4px;display:grid;position:absolute;top:calc(100% + 4px);right:0;box-shadow:0 10px 28px #17191c24}.pu-row-actions-item{width:100%;min-width:0;min-height:30px;color:var(--pu-text);font:inherit;text-align:left;white-space:nowrap;cursor:pointer;background:0 0;border:0;border-radius:6px;align-items:center;padding:0 10px;font-size:12px;font-weight:500;display:flex}.pu-row-actions-item:hover:not(:disabled){background:var(--pu-subtle);color:var(--pu-action)}.pu-row-actions-item:disabled{opacity:.45;cursor:not-allowed}.pu-row-actions-item--danger{color:var(--pu-danger)}.pu-row-actions-item--danger:hover:not(:disabled){background:var(--pu-danger-bg);color:var(--pu-danger)}.pu-notice{border:1px solid var(--pu-success);margin-bottom:14px}@supports (color:color-mix(in lab,red,red)){.pu-notice{border:1px solid color-mix(in srgb,var(--pu-success) 35%,var(--pu-border))}}.pu-notice{color:var(--pu-success);background:var(--pu-success);border-radius:7px;padding:10px 12px}@supports (color:color-mix(in lab,red,red)){.pu-notice{background:color-mix(in srgb,var(--pu-success) 6%,var(--pu-surface))}}.pu-notice{font-size:12px}.pu-context-row{border:1px solid var(--pu-border);color:var(--pu-secondary);background:var(--pu-subtle);border-radius:7px;gap:5px;padding:10px 12px;font-size:12px;display:grid}.pu-context-row code{color:var(--pu-text)}.pu-sr-only{clip:rect(0,0,0,0);white-space:nowrap;clip-path:inset(50%);width:1px;height:1px;position:absolute;overflow:hidden}.pu-detail-list{border:1px solid var(--pu-border);border-radius:8px;margin:0;display:grid;overflow:hidden}.pu-detail-list>div{border-bottom:1px solid var(--pu-border);grid-template-columns:minmax(128px,.42fr) minmax(0,1fr);gap:14px;padding:10px 12px;display:grid}.pu-detail-list>div:last-child{border-bottom:0}.pu-detail-list dt{color:var(--pu-secondary);font-size:12px}.pu-detail-list dd{overflow-wrap:anywhere;min-width:0;color:var(--pu-text);font-variant-numeric:tabular-nums;margin:0;font-family:SFMono-Regular,Cascadia Code,ui-monospace,monospace;font-size:12px}.pu-table th{white-space:normal;letter-spacing:normal;background:var(--praxis-subtle,#f7f9fc);font-size:13px;font-weight:600}.pu-modal,.pu-drawer{overflow-wrap:anywhere;overscroll-behavior:contain}.pu-modal-actions{flex-wrap:wrap}.pu-summary-warning{grid-column:1/-1}.pu-summary-item strong{min-width:0}@media(max-width:1120px){.pu-page{padding:20px 18px}.pu-summary-item{padding:12px}.pu-summary-item strong{font-size:18px}}@media(max-width:899px){.pu-page{padding:18px 14px}.pu-page-header{flex-wrap:wrap;gap:12px;margin-bottom:16px}.pu-page-header h1{letter-spacing:-.012em;margin:0 0 4px;font-size:22px;font-weight:650;line-height:32px}.pu-page-header>div{flex:220px}.pu-page-description{font-size:14px;line-height:22px}.pu-range-control{flex:240px;grid-template-columns:auto minmax(0,1fr);align-items:center;-moz-column-gap:12px;column-gap:12px}.pu-authority-range{grid-column:1/-1}.pu-button,.pu-select{min-height:44px}.pu-summary,.pu-summary[data-scope=own]{grid-template-columns:repeat(2,minmax(0,1fr))}.pu-summary-item{min-height:74px;padding:10px 12px}.pu-summary-item:nth-child(2n),.pu-summary-item:last-of-type{border-right:0}.pu-summary-item:nth-child(n+3){border-top:1px solid var(--pu-border)}.pu-summary-item:nth-child(5){grid-column:1/-1;justify-content:space-between;align-items:center;gap:12px;min-height:52px;display:flex}.pu-detail-list>div{grid-template-columns:minmax(0,36%) minmax(0,1fr)}.pu-drawer{width:calc(100vw - 12px)}.pu-policy-toolbar{grid-template-columns:repeat(2,minmax(0,1fr));display:grid}.pu-policy-toolbar label{grid-column:1/-1;min-width:0}.pu-policy-toolbar .pu-select{width:100%;min-width:0}.pu-policy-toolbar .pu-button:only-of-type{grid-column:1/-1}.pu-form,.pu-drawer-heading,.pu-modal-heading{padding:16px}.pu-form-grid{grid-template-columns:1fr}}@media(prefers-reduced-motion:reduce){.pu-skeleton{animation:none}}@container not (min-width:640px){.pu-usage-table .pu-primary-cell :is(strong,small){white-space:normal;overflow-wrap:anywhere}}.pu-summary-item{align-content:start;gap:3px}.pu-summary-item>span{font-size:13px;font-weight:500}.pu-summary-item strong{letter-spacing:-.012em;font-weight:650;line-height:1.25}.pu-summary-item:first-child strong{color:var(--pu-action)}.pu-summary-item small{color:var(--pu-secondary);text-wrap:pretty;font-size:12px;line-height:18px}.pu-table tbody tr:focus-visible{outline-offset:-2px}@container (min-width:640px){.pu-usage-table :is([data-column=tokens],[data-column=charge],[data-column=delta],[data-column=balance]){text-align:right}.pu-usage-table td:is([data-column=charge],[data-column=balance]){font-weight:600}}@media(max-width:700px){.pu-summary-item:nth-child(5){grid-template-columns:1fr auto;display:grid}.pu-summary-item:nth-child(5) small{grid-column:1/-1}}.pu-delta{grid-template-columns:1fr 1fr;gap:8px;display:grid}.pu-delta button[aria-pressed=true]{color:var(--praxis-action);background:var(--praxis-selection);border-color:currentColor}.pu-delta-preview{overflow-wrap:anywhere;justify-content:space-between;gap:8px;font-size:14px;display:flex}.praxis-inspector-pane.pu-inspector{top:var(--praxis-topbar-height,0px);z-index:65;width:clamp(340px,var(--praxis-inspector-width,460px),min(720px,94vw));overflow-wrap:anywhere;border-left:1px solid var(--pu-border);background:var(--pu-surface);flex-direction:column;display:flex;position:fixed;bottom:0;right:0;overflow:hidden;box-shadow:-8px 0 28px #17191c1a}.praxis-inspector-pane.pu-inspector .praxis-inspector-resizer{z-index:2;cursor:col-resize;background:0 0;width:6px;transition:background-color .15s;position:absolute;top:0;bottom:0;left:0}.praxis-inspector-pane.pu-inspector .praxis-inspector-resizer:hover,.praxis-inspector-pane.pu-inspector .praxis-inspector-resizer[data-resizing=true]{background:#2554ce40}.pu-collapse-btn{border:1px solid var(--pu-border);min-height:30px;color:var(--pu-secondary);background:var(--pu-surface);font:inherit;white-space:nowrap;cursor:pointer;border-radius:6px;flex:none;align-items:center;gap:5px;padding:0 10px;font-size:12px;font-weight:500;transition:background-color .15s,border-color .15s,color .15s;display:inline-flex}.pu-collapse-btn:hover{background:var(--pu-subtle);color:var(--pu-action);border-color:#2457d659}.pu-collapse-btn:focus-visible{outline:2px solid var(--pu-focus);outline-offset:2px}';
var y = Gd();
const Oi = /* @__PURE__ */ v1(y), Jl = /* @__PURE__ */ h1({
  __proto__: null,
  default: Oi
}, [y]);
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
function Fl(n, a) {
  return typeof n == "function" ? n(a) : n;
}
function Wt(n, a) {
  return (o) => {
    a.setState((r) => ({
      ...r,
      [n]: Fl(o, r[n])
    }));
  };
}
function Zu(n) {
  return n instanceof Function;
}
function T1(n) {
  return Array.isArray(n) && n.every((a) => typeof a == "number");
}
function O1(n, a) {
  const o = [], r = (s) => {
    s.forEach((f) => {
      o.push(f);
      const d = a(f);
      d != null && d.length && r(d);
    });
  };
  return r(n), o;
}
function ve(n, a, o) {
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
      const C = Math.round((Date.now() - d) * 100) / 100, h = Math.round((Date.now() - v) * 100) / 100, x = h / 16, w = (_, E) => {
        for (_ = String(_); _.length < E; )
          _ = " " + _;
        return _;
      };
      console.info(`%c⏱ ${w(h, 5)} /${w(C, 5)} ms`, `
            font-size: .6rem;
            font-weight: bold;
            color: hsl(${Math.max(0, Math.min(120 - 120 * x, 120))}deg 100% 31%);`, o == null ? void 0 : o.key);
    }
    return s;
  };
}
function ye(n, a, o, r) {
  return {
    debug: () => {
      var s;
      return (s = n == null ? void 0 : n.debugAll) != null ? s : n[a];
    },
    key: !1,
    onChange: r
  };
}
function A1(n, a, o, r) {
  const s = () => {
    var d;
    return (d = f.getValue()) != null ? d : n.options.renderFallbackValue;
  }, f = {
    id: `${a.id}_${o.id}`,
    row: a,
    column: o,
    getValue: () => a.getValue(r),
    renderValue: s,
    getContext: ve(() => [n, o, a, f], (d, p, m, v) => ({
      table: d,
      column: p,
      row: m,
      cell: v,
      getValue: v.getValue,
      renderValue: v.renderValue
    }), ye(n.options, "debugCells"))
  };
  return n._features.forEach((d) => {
    d.createCell == null || d.createCell(f, o, a, n);
  }, {}), f;
}
function D1(n, a, o, r) {
  var s, f;
  const p = {
    ...n._getDefaultColumnDef(),
    ...a
  }, m = p.accessorKey;
  let v = (s = (f = p.id) != null ? f : m ? typeof String.prototype.replaceAll == "function" ? m.replaceAll(".", "_") : m.replace(/\./g, "_") : void 0) != null ? s : typeof p.header == "string" ? p.header : void 0, C;
  if (p.accessorFn ? C = p.accessorFn : m && (m.includes(".") ? C = (x) => {
    let w = x;
    for (const E of m.split(".")) {
      var _;
      w = (_ = w) == null ? void 0 : _[E];
    }
    return w;
  } : C = (x) => x[p.accessorKey]), !v)
    throw new Error();
  let h = {
    id: `${String(v)}`,
    accessorFn: C,
    parent: r,
    depth: o,
    columnDef: p,
    columns: [],
    getFlatColumns: ve(() => [!0], () => {
      var x;
      return [h, ...(x = h.columns) == null ? void 0 : x.flatMap((w) => w.getFlatColumns())];
    }, ye(n.options, "debugColumns")),
    getLeafColumns: ve(() => [n._getOrderColumnsFn()], (x) => {
      var w;
      if ((w = h.columns) != null && w.length) {
        let _ = h.columns.flatMap((E) => E.getLeafColumns());
        return x(_);
      }
      return [h];
    }, ye(n.options, "debugColumns"))
  };
  for (const x of n._features)
    x.createColumn == null || x.createColumn(h, n);
  return h;
}
const Rt = "debugHeaders";
function my(n, a, o) {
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
const M1 = {
  createTable: (n) => {
    n.getHeaderGroups = ve(() => [n.getAllColumns(), n.getVisibleLeafColumns(), n.getState().columnPinning.left, n.getState().columnPinning.right], (a, o, r, s) => {
      var f, d;
      const p = (f = r == null ? void 0 : r.map((h) => o.find((x) => x.id === h)).filter(Boolean)) != null ? f : [], m = (d = s == null ? void 0 : s.map((h) => o.find((x) => x.id === h)).filter(Boolean)) != null ? d : [], v = o.filter((h) => !(r != null && r.includes(h.id)) && !(s != null && s.includes(h.id)));
      return _u(a, [...p, ...v, ...m], n);
    }, ye(n.options, Rt)), n.getCenterHeaderGroups = ve(() => [n.getAllColumns(), n.getVisibleLeafColumns(), n.getState().columnPinning.left, n.getState().columnPinning.right], (a, o, r, s) => (o = o.filter((f) => !(r != null && r.includes(f.id)) && !(s != null && s.includes(f.id))), _u(a, o, n, "center")), ye(n.options, Rt)), n.getLeftHeaderGroups = ve(() => [n.getAllColumns(), n.getVisibleLeafColumns(), n.getState().columnPinning.left], (a, o, r) => {
      var s;
      const f = (s = r == null ? void 0 : r.map((d) => o.find((p) => p.id === d)).filter(Boolean)) != null ? s : [];
      return _u(a, f, n, "left");
    }, ye(n.options, Rt)), n.getRightHeaderGroups = ve(() => [n.getAllColumns(), n.getVisibleLeafColumns(), n.getState().columnPinning.right], (a, o, r) => {
      var s;
      const f = (s = r == null ? void 0 : r.map((d) => o.find((p) => p.id === d)).filter(Boolean)) != null ? s : [];
      return _u(a, f, n, "right");
    }, ye(n.options, Rt)), n.getFooterGroups = ve(() => [n.getHeaderGroups()], (a) => [...a].reverse(), ye(n.options, Rt)), n.getLeftFooterGroups = ve(() => [n.getLeftHeaderGroups()], (a) => [...a].reverse(), ye(n.options, Rt)), n.getCenterFooterGroups = ve(() => [n.getCenterHeaderGroups()], (a) => [...a].reverse(), ye(n.options, Rt)), n.getRightFooterGroups = ve(() => [n.getRightHeaderGroups()], (a) => [...a].reverse(), ye(n.options, Rt)), n.getFlatHeaders = ve(() => [n.getHeaderGroups()], (a) => a.map((o) => o.headers).flat(), ye(n.options, Rt)), n.getLeftFlatHeaders = ve(() => [n.getLeftHeaderGroups()], (a) => a.map((o) => o.headers).flat(), ye(n.options, Rt)), n.getCenterFlatHeaders = ve(() => [n.getCenterHeaderGroups()], (a) => a.map((o) => o.headers).flat(), ye(n.options, Rt)), n.getRightFlatHeaders = ve(() => [n.getRightHeaderGroups()], (a) => a.map((o) => o.headers).flat(), ye(n.options, Rt)), n.getCenterLeafHeaders = ve(() => [n.getCenterFlatHeaders()], (a) => a.filter((o) => {
      var r;
      return !((r = o.subHeaders) != null && r.length);
    }), ye(n.options, Rt)), n.getLeftLeafHeaders = ve(() => [n.getLeftFlatHeaders()], (a) => a.filter((o) => {
      var r;
      return !((r = o.subHeaders) != null && r.length);
    }), ye(n.options, Rt)), n.getRightLeafHeaders = ve(() => [n.getRightFlatHeaders()], (a) => a.filter((o) => {
      var r;
      return !((r = o.subHeaders) != null && r.length);
    }), ye(n.options, Rt)), n.getLeafHeaders = ve(() => [n.getLeftHeaderGroups(), n.getCenterHeaderGroups(), n.getRightHeaderGroups()], (a, o, r) => {
      var s, f, d, p, m, v;
      return [...(s = (f = a[0]) == null ? void 0 : f.headers) != null ? s : [], ...(d = (p = o[0]) == null ? void 0 : p.headers) != null ? d : [], ...(m = (v = r[0]) == null ? void 0 : v.headers) != null ? m : []].map((C) => C.getLeafHeaders()).flat();
    }, ye(n.options, Rt));
  }
};
function _u(n, a, o, r) {
  var s, f;
  let d = 0;
  const p = function(x, w) {
    w === void 0 && (w = 1), d = Math.max(d, w), x.filter((_) => _.getIsVisible()).forEach((_) => {
      var E;
      (E = _.columns) != null && E.length && p(_.columns, w + 1);
    }, 0);
  };
  p(n);
  let m = [];
  const v = (x, w) => {
    const _ = {
      depth: w,
      id: [r, `${w}`].filter(Boolean).join("_"),
      headers: []
    }, E = [];
    x.forEach((R) => {
      const O = [...E].reverse()[0], V = R.column.depth === _.depth;
      let z, M = !1;
      if (V && R.column.parent ? z = R.column.parent : (z = R.column, M = !0), O && (O == null ? void 0 : O.column) === z)
        O.subHeaders.push(R);
      else {
        const N = my(o, z, {
          id: [r, w, z.id, R == null ? void 0 : R.id].filter(Boolean).join("_"),
          isPlaceholder: M,
          placeholderId: M ? `${E.filter((H) => H.column === z).length}` : void 0,
          depth: w,
          index: E.length
        });
        N.subHeaders.push(R), E.push(N);
      }
      _.headers.push(R), R.headerGroup = _;
    }), m.push(_), w > 0 && v(E, w - 1);
  }, C = a.map((x, w) => my(o, x, {
    depth: d,
    index: w
  }));
  v(C, d - 1), m.reverse();
  const h = (x) => x.filter((_) => _.column.getIsVisible()).map((_) => {
    let E = 0, R = 0, O = [0];
    _.subHeaders && _.subHeaders.length ? (O = [], h(_.subHeaders).forEach((z) => {
      let {
        colSpan: M,
        rowSpan: N
      } = z;
      E += M, O.push(N);
    })) : E = 1;
    const V = Math.min(...O);
    return R = R + V, _.colSpan = E, _.rowSpan = R, {
      colSpan: E,
      rowSpan: R
    };
  });
  return h((s = (f = m[0]) == null ? void 0 : f.headers) != null ? s : []), m;
}
const N1 = (n, a, o, r, s, f, d) => {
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
    getLeafRows: () => O1(p.subRows, (m) => m.subRows),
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
    getAllCells: ve(() => [n.getAllLeafColumns()], (m) => m.map((v) => A1(n, p, v, v.id)), ye(n.options, "debugRows")),
    _getAllCellsByColumnId: ve(() => [p.getAllCells()], (m) => m.reduce((v, C) => (v[C.column.id] = C, v), {}), ye(n.options, "debugRows"))
  };
  for (let m = 0; m < n._features.length; m++) {
    const v = n._features[m];
    v == null || v.createRow == null || v.createRow(p, n);
  }
  return p;
}, z1 = {
  createColumn: (n, a) => {
    n._getFacetedRowModel = a.options.getFacetedRowModel && a.options.getFacetedRowModel(a, n.id), n.getFacetedRowModel = () => n._getFacetedRowModel ? n._getFacetedRowModel() : a.getPreFilteredRowModel(), n._getFacetedUniqueValues = a.options.getFacetedUniqueValues && a.options.getFacetedUniqueValues(a, n.id), n.getFacetedUniqueValues = () => n._getFacetedUniqueValues ? n._getFacetedUniqueValues() : /* @__PURE__ */ new Map(), n._getFacetedMinMaxValues = a.options.getFacetedMinMaxValues && a.options.getFacetedMinMaxValues(a, n.id), n.getFacetedMinMaxValues = () => {
      if (n._getFacetedMinMaxValues)
        return n._getFacetedMinMaxValues();
    };
  }
}, n0 = (n, a, o) => {
  var r, s;
  const f = o == null || (r = o.toString()) == null ? void 0 : r.toLowerCase();
  return !!(!((s = n.getValue(a)) == null || (s = s.toString()) == null || (s = s.toLowerCase()) == null) && s.includes(f));
};
n0.autoRemove = (n) => Sn(n);
const l0 = (n, a, o) => {
  var r;
  return !!(!((r = n.getValue(a)) == null || (r = r.toString()) == null) && r.includes(o));
};
l0.autoRemove = (n) => Sn(n);
const i0 = (n, a, o) => {
  var r;
  return ((r = n.getValue(a)) == null || (r = r.toString()) == null ? void 0 : r.toLowerCase()) === (o == null ? void 0 : o.toLowerCase());
};
i0.autoRemove = (n) => Sn(n);
const a0 = (n, a, o) => {
  var r;
  return (r = n.getValue(a)) == null ? void 0 : r.includes(o);
};
a0.autoRemove = (n) => Sn(n);
const o0 = (n, a, o) => !o.some((r) => {
  var s;
  return !((s = n.getValue(a)) != null && s.includes(r));
});
o0.autoRemove = (n) => Sn(n) || !(n != null && n.length);
const r0 = (n, a, o) => o.some((r) => {
  var s;
  return (s = n.getValue(a)) == null ? void 0 : s.includes(r);
});
r0.autoRemove = (n) => Sn(n) || !(n != null && n.length);
const u0 = (n, a, o) => n.getValue(a) === o;
u0.autoRemove = (n) => Sn(n);
const c0 = (n, a, o) => n.getValue(a) == o;
c0.autoRemove = (n) => Sn(n);
const Yd = (n, a, o) => {
  let [r, s] = o;
  const f = n.getValue(a);
  return f >= r && f <= s;
};
Yd.resolveFilterValue = (n) => {
  let [a, o] = n, r = typeof a != "number" ? parseFloat(a) : a, s = typeof o != "number" ? parseFloat(o) : o, f = a === null || Number.isNaN(r) ? -1 / 0 : r, d = o === null || Number.isNaN(s) ? 1 / 0 : s;
  if (f > d) {
    const p = f;
    f = d, d = p;
  }
  return [f, d];
};
Yd.autoRemove = (n) => Sn(n) || Sn(n[0]) && Sn(n[1]);
const ol = {
  includesString: n0,
  includesStringSensitive: l0,
  equalsString: i0,
  arrIncludes: a0,
  arrIncludesAll: o0,
  arrIncludesSome: r0,
  equals: u0,
  weakEquals: c0,
  inNumberRange: Yd
};
function Sn(n) {
  return n == null || n === "";
}
const j1 = {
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
      return typeof r == "string" ? ol.includesString : typeof r == "number" ? ol.inNumberRange : typeof r == "boolean" || r !== null && typeof r == "object" ? ol.equals : Array.isArray(r) ? ol.arrIncludes : ol.weakEquals;
    }, n.getFilterFn = () => {
      var o, r;
      return Zu(n.columnDef.filterFn) ? n.columnDef.filterFn : n.columnDef.filterFn === "auto" ? n.getAutoFilterFn() : (
        // @ts-ignore
        (o = (r = a.options.filterFns) == null ? void 0 : r[n.columnDef.filterFn]) != null ? o : ol[n.columnDef.filterFn]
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
        const s = n.getFilterFn(), f = r == null ? void 0 : r.find((C) => C.id === n.id), d = Fl(o, f ? f.value : void 0);
        if (hy(s, d, n)) {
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
        return (f = Fl(a, s)) == null ? void 0 : f.filter((d) => {
          const p = o.find((m) => m.id === d.id);
          if (p) {
            const m = p.getFilterFn();
            if (hy(m, d.value, p))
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
function hy(n, a, o) {
  return (n && n.autoRemove ? n.autoRemove(a, o) : !1) || typeof a > "u" || typeof a == "string" && !a;
}
const U1 = (n, a, o) => o.reduce((r, s) => {
  const f = s.getValue(n);
  return r + (typeof f == "number" ? f : 0);
}, 0), L1 = (n, a, o) => {
  let r;
  return o.forEach((s) => {
    const f = s.getValue(n);
    f != null && (r > f || r === void 0 && f >= f) && (r = f);
  }), r;
}, H1 = (n, a, o) => {
  let r;
  return o.forEach((s) => {
    const f = s.getValue(n);
    f != null && (r < f || r === void 0 && f >= f) && (r = f);
  }), r;
}, V1 = (n, a, o) => {
  let r, s;
  return o.forEach((f) => {
    const d = f.getValue(n);
    d != null && (r === void 0 ? d >= d && (r = s = d) : (r > d && (r = d), s < d && (s = d)));
  }), [r, s];
}, I1 = (n, a) => {
  let o = 0, r = 0;
  if (a.forEach((s) => {
    let f = s.getValue(n);
    f != null && (f = +f) >= f && (++o, r += f);
  }), o) return r / o;
}, B1 = (n, a) => {
  if (!a.length)
    return;
  const o = a.map((f) => f.getValue(n));
  if (!T1(o))
    return;
  if (o.length === 1)
    return o[0];
  const r = Math.floor(o.length / 2), s = o.sort((f, d) => f - d);
  return o.length % 2 !== 0 ? s[r] : (s[r - 1] + s[r]) / 2;
}, P1 = (n, a) => Array.from(new Set(a.map((o) => o.getValue(n))).values()), q1 = (n, a) => new Set(a.map((o) => o.getValue(n))).size, G1 = (n, a) => a.length, ed = {
  sum: U1,
  min: L1,
  max: H1,
  extent: V1,
  mean: I1,
  median: B1,
  unique: P1,
  uniqueCount: q1,
  count: G1
}, Y1 = {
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
        return ed.sum;
      if (Object.prototype.toString.call(r) === "[object Date]")
        return ed.extent;
    }, n.getAggregationFn = () => {
      var o, r;
      if (!n)
        throw new Error();
      return Zu(n.columnDef.aggregationFn) ? n.columnDef.aggregationFn : n.columnDef.aggregationFn === "auto" ? n.getAutoAggregationFn() : (o = (r = a.options.aggregationFns) == null ? void 0 : r[n.columnDef.aggregationFn]) != null ? o : ed[n.columnDef.aggregationFn];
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
function k1(n, a, o) {
  if (!(a != null && a.length) || !o)
    return n;
  const r = n.filter((f) => !a.includes(f.id));
  return o === "remove" ? r : [...a.map((f) => n.find((d) => d.id === f)).filter(Boolean), ...r];
}
const F1 = {
  getInitialState: (n) => ({
    columnOrder: [],
    ...n
  }),
  getDefaultOptions: (n) => ({
    onColumnOrderChange: Wt("columnOrder", n)
  }),
  createColumn: (n, a) => {
    n.getIndex = ve((o) => [Vo(a, o)], (o) => o.findIndex((r) => r.id === n.id), ye(a.options, "debugColumns")), n.getIsFirstColumn = (o) => {
      var r;
      return ((r = Vo(a, o)[0]) == null ? void 0 : r.id) === n.id;
    }, n.getIsLastColumn = (o) => {
      var r;
      const s = Vo(a, o);
      return ((r = s[s.length - 1]) == null ? void 0 : r.id) === n.id;
    };
  },
  createTable: (n) => {
    n.setColumnOrder = (a) => n.options.onColumnOrderChange == null ? void 0 : n.options.onColumnOrderChange(a), n.resetColumnOrder = (a) => {
      var o;
      n.setColumnOrder(a ? [] : (o = n.initialState.columnOrder) != null ? o : []);
    }, n._getOrderColumnsFn = ve(() => [n.getState().columnOrder, n.getState().grouping, n.options.groupedColumnMode], (a, o, r) => (s) => {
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
      return k1(f, o, r);
    }, ye(n.options, "debugTable"));
  }
}, td = () => ({
  left: [],
  right: []
}), X1 = {
  getInitialState: (n) => ({
    columnPinning: td(),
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
    n.getCenterVisibleCells = ve(() => [n._getAllVisibleCells(), a.getState().columnPinning.left, a.getState().columnPinning.right], (o, r, s) => {
      const f = [...r ?? [], ...s ?? []];
      return o.filter((d) => !f.includes(d.column.id));
    }, ye(a.options, "debugRows")), n.getLeftVisibleCells = ve(() => [n._getAllVisibleCells(), a.getState().columnPinning.left], (o, r) => (r ?? []).map((f) => o.find((d) => d.column.id === f)).filter(Boolean).map((f) => ({
      ...f,
      position: "left"
    })), ye(a.options, "debugRows")), n.getRightVisibleCells = ve(() => [n._getAllVisibleCells(), a.getState().columnPinning.right], (o, r) => (r ?? []).map((f) => o.find((d) => d.column.id === f)).filter(Boolean).map((f) => ({
      ...f,
      position: "right"
    })), ye(a.options, "debugRows"));
  },
  createTable: (n) => {
    n.setColumnPinning = (a) => n.options.onColumnPinningChange == null ? void 0 : n.options.onColumnPinningChange(a), n.resetColumnPinning = (a) => {
      var o, r;
      return n.setColumnPinning(a ? td() : (o = (r = n.initialState) == null ? void 0 : r.columnPinning) != null ? o : td());
    }, n.getIsSomeColumnsPinned = (a) => {
      var o;
      const r = n.getState().columnPinning;
      if (!a) {
        var s, f;
        return !!((s = r.left) != null && s.length || (f = r.right) != null && f.length);
      }
      return !!((o = r[a]) != null && o.length);
    }, n.getLeftLeafColumns = ve(() => [n.getAllLeafColumns(), n.getState().columnPinning.left], (a, o) => (o ?? []).map((r) => a.find((s) => s.id === r)).filter(Boolean), ye(n.options, "debugColumns")), n.getRightLeafColumns = ve(() => [n.getAllLeafColumns(), n.getState().columnPinning.right], (a, o) => (o ?? []).map((r) => a.find((s) => s.id === r)).filter(Boolean), ye(n.options, "debugColumns")), n.getCenterLeafColumns = ve(() => [n.getAllLeafColumns(), n.getState().columnPinning.left, n.getState().columnPinning.right], (a, o, r) => {
      const s = [...o ?? [], ...r ?? []];
      return a.filter((f) => !s.includes(f.id));
    }, ye(n.options, "debugColumns"));
  }
};
function $1(n) {
  return n || (typeof document < "u" ? document : null);
}
const Eu = {
  size: 150,
  minSize: 20,
  maxSize: Number.MAX_SAFE_INTEGER
}, nd = () => ({
  startOffset: null,
  startSize: null,
  deltaOffset: null,
  deltaPercentage: null,
  isResizingColumn: !1,
  columnSizingStart: []
}), Q1 = {
  getDefaultColumnDef: () => Eu,
  getInitialState: (n) => ({
    columnSizing: {},
    columnSizingInfo: nd(),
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
      return Math.min(Math.max((o = n.columnDef.minSize) != null ? o : Eu.minSize, (r = f ?? n.columnDef.size) != null ? r : Eu.size), (s = n.columnDef.maxSize) != null ? s : Eu.maxSize);
    }, n.getStart = ve((o) => [o, Vo(a, o), a.getState().columnSizing], (o, r) => r.slice(0, n.getIndex(o)).reduce((s, f) => s + f.getSize(), 0), ye(a.options, "debugColumns")), n.getAfter = ve((o) => [o, Vo(a, o), a.getState().columnSizing], (o, r) => r.slice(n.getIndex(o) + 1).reduce((s, f) => s + f.getSize(), 0), ye(a.options, "debugColumns")), n.resetSize = () => {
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
        if (!r || !s || (f.persist == null || f.persist(), ld(f) && f.touches && f.touches.length > 1))
          return;
        const d = n.getSize(), p = n ? n.getLeafHeaders().map((O) => [O.column.id, O.column.getSize()]) : [[r.id, r.getSize()]], m = ld(f) ? Math.round(f.touches[0].clientX) : f.clientX, v = {}, C = (O, V) => {
          typeof V == "number" && (a.setColumnSizingInfo((z) => {
            var M, N;
            const H = a.options.columnResizeDirection === "rtl" ? -1 : 1, I = (V - ((M = z == null ? void 0 : z.startOffset) != null ? M : 0)) * H, Y = Math.max(I / ((N = z == null ? void 0 : z.startSize) != null ? N : 0), -0.999999);
            return z.columnSizingStart.forEach((K) => {
              let [W, ae] = K;
              v[W] = Math.round(Math.max(ae + ae * Y, 0) * 100) / 100;
            }), {
              ...z,
              deltaOffset: I,
              deltaPercentage: Y
            };
          }), (a.options.columnResizeMode === "onChange" || O === "end") && a.setColumnSizing((z) => ({
            ...z,
            ...v
          })));
        }, h = (O) => C("move", O), x = (O) => {
          C("end", O), a.setColumnSizingInfo((V) => ({
            ...V,
            isResizingColumn: !1,
            startOffset: null,
            startSize: null,
            deltaOffset: null,
            deltaPercentage: null,
            columnSizingStart: []
          }));
        }, w = $1(o), _ = {
          moveHandler: (O) => h(O.clientX),
          upHandler: (O) => {
            w == null || w.removeEventListener("mousemove", _.moveHandler), w == null || w.removeEventListener("mouseup", _.upHandler), x(O.clientX);
          }
        }, E = {
          moveHandler: (O) => (O.cancelable && (O.preventDefault(), O.stopPropagation()), h(O.touches[0].clientX), !1),
          upHandler: (O) => {
            var V;
            w == null || w.removeEventListener("touchmove", E.moveHandler), w == null || w.removeEventListener("touchend", E.upHandler), O.cancelable && (O.preventDefault(), O.stopPropagation()), x((V = O.touches[0]) == null ? void 0 : V.clientX);
          }
        }, R = Z1() ? {
          passive: !1
        } : !1;
        ld(f) ? (w == null || w.addEventListener("touchmove", E.moveHandler, R), w == null || w.addEventListener("touchend", E.upHandler, R)) : (w == null || w.addEventListener("mousemove", _.moveHandler, R), w == null || w.addEventListener("mouseup", _.upHandler, R)), a.setColumnSizingInfo((O) => ({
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
      n.setColumnSizingInfo(a ? nd() : (o = n.initialState.columnSizingInfo) != null ? o : nd());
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
let Ru = null;
function Z1() {
  if (typeof Ru == "boolean") return Ru;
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
  return Ru = n, Ru;
}
function ld(n) {
  return n.type === "touchstart";
}
const K1 = {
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
    n._getAllVisibleCells = ve(() => [n.getAllCells(), a.getState().columnVisibility], (o) => o.filter((r) => r.column.getIsVisible()), ye(a.options, "debugRows")), n.getVisibleCells = ve(() => [n.getLeftVisibleCells(), n.getCenterVisibleCells(), n.getRightVisibleCells()], (o, r, s) => [...o, ...r, ...s], ye(a.options, "debugRows"));
  },
  createTable: (n) => {
    const a = (o, r) => ve(() => [r(), r().filter((s) => s.getIsVisible()).map((s) => s.id).join("_")], (s) => s.filter((f) => f.getIsVisible == null ? void 0 : f.getIsVisible()), ye(n.options, "debugColumns"));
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
function Vo(n, a) {
  return a ? a === "center" ? n.getCenterVisibleLeafColumns() : a === "left" ? n.getLeftVisibleLeafColumns() : n.getRightVisibleLeafColumns() : n.getVisibleLeafColumns();
}
const J1 = {
  createTable: (n) => {
    n._getGlobalFacetedRowModel = n.options.getFacetedRowModel && n.options.getFacetedRowModel(n, "__global__"), n.getGlobalFacetedRowModel = () => n.options.manualFiltering || !n._getGlobalFacetedRowModel ? n.getPreFilteredRowModel() : n._getGlobalFacetedRowModel(), n._getGlobalFacetedUniqueValues = n.options.getFacetedUniqueValues && n.options.getFacetedUniqueValues(n, "__global__"), n.getGlobalFacetedUniqueValues = () => n._getGlobalFacetedUniqueValues ? n._getGlobalFacetedUniqueValues() : /* @__PURE__ */ new Map(), n._getGlobalFacetedMinMaxValues = n.options.getFacetedMinMaxValues && n.options.getFacetedMinMaxValues(n, "__global__"), n.getGlobalFacetedMinMaxValues = () => {
      if (n._getGlobalFacetedMinMaxValues)
        return n._getGlobalFacetedMinMaxValues();
    };
  }
}, W1 = {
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
    n.getGlobalAutoFilterFn = () => ol.includesString, n.getGlobalFilterFn = () => {
      var a, o;
      const {
        globalFilterFn: r
      } = n.options;
      return Zu(r) ? r : r === "auto" ? n.getGlobalAutoFilterFn() : (a = (o = n.options.filterFns) == null ? void 0 : o[r]) != null ? a : ol[r];
    }, n.setGlobalFilter = (a) => {
      n.options.onGlobalFilterChange == null || n.options.onGlobalFilterChange(a);
    }, n.resetGlobalFilter = (a) => {
      n.setGlobalFilter(a ? void 0 : n.initialState.globalFilter);
    };
  }
}, ew = {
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
}, bd = 0, Sd = 10, id = () => ({
  pageIndex: bd,
  pageSize: Sd
}), tw = {
  getInitialState: (n) => ({
    ...n,
    pagination: {
      ...id(),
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
      const s = (f) => Fl(r, f);
      return n.options.onPaginationChange == null ? void 0 : n.options.onPaginationChange(s);
    }, n.resetPagination = (r) => {
      var s;
      n.setPagination(r ? id() : (s = n.initialState.pagination) != null ? s : id());
    }, n.setPageIndex = (r) => {
      n.setPagination((s) => {
        let f = Fl(r, s.pageIndex);
        const d = typeof n.options.pageCount > "u" || n.options.pageCount === -1 ? Number.MAX_SAFE_INTEGER : n.options.pageCount - 1;
        return f = Math.max(0, Math.min(f, d)), {
          ...s,
          pageIndex: f
        };
      });
    }, n.resetPageIndex = (r) => {
      var s, f;
      n.setPageIndex(r ? bd : (s = (f = n.initialState) == null || (f = f.pagination) == null ? void 0 : f.pageIndex) != null ? s : bd);
    }, n.resetPageSize = (r) => {
      var s, f;
      n.setPageSize(r ? Sd : (s = (f = n.initialState) == null || (f = f.pagination) == null ? void 0 : f.pageSize) != null ? s : Sd);
    }, n.setPageSize = (r) => {
      n.setPagination((s) => {
        const f = Math.max(1, Fl(r, s.pageSize)), d = s.pageSize * s.pageIndex, p = Math.floor(d / f);
        return {
          ...s,
          pageIndex: p,
          pageSize: f
        };
      });
    }, n.setPageCount = (r) => n.setPagination((s) => {
      var f;
      let d = Fl(r, (f = n.options.pageCount) != null ? f : -1);
      return typeof d == "number" && (d = Math.max(-1, d)), {
        ...s,
        pageCount: d
      };
    }), n.getPageOptions = ve(() => [n.getPageCount()], (r) => {
      let s = [];
      return r && r > 0 && (s = [...new Array(r)].fill(null).map((f, d) => d)), s;
    }, ye(n.options, "debugTable")), n.getCanPreviousPage = () => n.getState().pagination.pageIndex > 0, n.getCanNextPage = () => {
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
}, ad = () => ({
  top: [],
  bottom: []
}), nw = {
  getInitialState: (n) => ({
    rowPinning: ad(),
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
          var h, x;
          return {
            top: ((h = m == null ? void 0 : m.top) != null ? h : []).filter((E) => !(p != null && p.has(E))),
            bottom: [...((x = m == null ? void 0 : m.bottom) != null ? x : []).filter((E) => !(p != null && p.has(E))), ...Array.from(p)]
          };
        }
        if (o === "top") {
          var w, _;
          return {
            top: [...((w = m == null ? void 0 : m.top) != null ? w : []).filter((E) => !(p != null && p.has(E))), ...Array.from(p)],
            bottom: ((_ = m == null ? void 0 : m.bottom) != null ? _ : []).filter((E) => !(p != null && p.has(E)))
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
      return n.setRowPinning(a ? ad() : (o = (r = n.initialState) == null ? void 0 : r.rowPinning) != null ? o : ad());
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
    }, n.getTopRows = ve(() => [n.getRowModel().rows, n.getState().rowPinning.top], (a, o) => n._getPinnedRows(a, o, "top"), ye(n.options, "debugRows")), n.getBottomRows = ve(() => [n.getRowModel().rows, n.getState().rowPinning.bottom], (a, o) => n._getPinnedRows(a, o, "bottom"), ye(n.options, "debugRows")), n.getCenterRows = ve(() => [n.getRowModel().rows, n.getState().rowPinning.top, n.getState().rowPinning.bottom], (a, o, r) => {
      const s = /* @__PURE__ */ new Set([...o ?? [], ...r ?? []]);
      return a.filter((f) => !s.has(f.id));
    }, ye(n.options, "debugRows"));
  }
}, lw = {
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
        Cd(s, f.id, r, !0, n);
      }), s;
    }), n.getPreSelectedRowModel = () => n.getCoreRowModel(), n.getSelectedRowModel = ve(() => [n.getState().rowSelection, n.getCoreRowModel()], (a, o) => Object.keys(a).length ? od(n, o) : {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, ye(n.options, "debugTable")), n.getFilteredSelectedRowModel = ve(() => [n.getState().rowSelection, n.getFilteredRowModel()], (a, o) => Object.keys(a).length ? od(n, o) : {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, ye(n.options, "debugTable")), n.getGroupedSelectedRowModel = ve(() => [n.getState().rowSelection, n.getSortedRowModel()], (a, o) => Object.keys(a).length ? od(n, o) : {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, ye(n.options, "debugTable")), n.getIsAllRowsSelected = () => {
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
        return Cd(p, n.id, o, (d = r == null ? void 0 : r.selectChildren) != null ? d : !0, a), p;
      });
    }, n.getIsSelected = () => {
      const {
        rowSelection: o
      } = a.getState();
      return kd(n, o);
    }, n.getIsSomeSelected = () => {
      const {
        rowSelection: o
      } = a.getState();
      return wd(n, o) === "some";
    }, n.getIsAllSubRowsSelected = () => {
      const {
        rowSelection: o
      } = a.getState();
      return wd(n, o) === "all";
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
}, Cd = (n, a, o, r, s) => {
  var f;
  const d = s.getRow(a, !0);
  o ? (d.getCanMultiSelect() || Object.keys(n).forEach((p) => delete n[p]), d.getCanSelect() && (n[a] = !0)) : delete n[a], r && (f = d.subRows) != null && f.length && d.getCanSelectSubRows() && d.subRows.forEach((p) => Cd(n, p.id, o, r, s));
};
function od(n, a) {
  const o = n.getState().rowSelection, r = [], s = {}, f = function(d, p) {
    return d.map((m) => {
      var v;
      const C = kd(m, o);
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
function kd(n, a) {
  var o;
  return (o = a[n.id]) != null ? o : !1;
}
function wd(n, a, o) {
  var r;
  if (!((r = n.subRows) != null && r.length)) return !1;
  let s = !0, f = !1;
  return n.subRows.forEach((d) => {
    if (!(f && !s) && (d.getCanSelect() && (kd(d, a) ? f = !0 : s = !1), d.subRows && d.subRows.length)) {
      const p = wd(d, a);
      p === "all" ? f = !0 : (p === "some" && (f = !0), s = !1);
    }
  }), s ? "all" : f ? "some" : !1;
}
const _d = /([0-9]+)/gm, iw = (n, a, o) => s0(Ql(n.getValue(o)).toLowerCase(), Ql(a.getValue(o)).toLowerCase()), aw = (n, a, o) => s0(Ql(n.getValue(o)), Ql(a.getValue(o))), ow = (n, a, o) => Fd(Ql(n.getValue(o)).toLowerCase(), Ql(a.getValue(o)).toLowerCase()), rw = (n, a, o) => Fd(Ql(n.getValue(o)), Ql(a.getValue(o))), uw = (n, a, o) => {
  const r = n.getValue(o), s = a.getValue(o);
  return r > s ? 1 : r < s ? -1 : 0;
}, cw = (n, a, o) => Fd(n.getValue(o), a.getValue(o));
function Fd(n, a) {
  return n === a ? 0 : n > a ? 1 : -1;
}
function Ql(n) {
  return typeof n == "number" ? isNaN(n) || n === 1 / 0 || n === -1 / 0 ? "" : String(n) : typeof n == "string" ? n : "";
}
function s0(n, a) {
  const o = n.split(_d).filter(Boolean), r = a.split(_d).filter(Boolean);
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
const Lo = {
  alphanumeric: iw,
  alphanumericCaseSensitive: aw,
  text: ow,
  textCaseSensitive: rw,
  datetime: uw,
  basic: cw
}, sw = {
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
          return Lo.datetime;
        if (typeof f == "string" && (r = !0, f.split(_d).length > 1))
          return Lo.alphanumeric;
      }
      return r ? Lo.text : Lo.basic;
    }, n.getAutoSortDir = () => {
      const o = a.getFilteredRowModel().flatRows[0];
      return typeof (o == null ? void 0 : o.getValue(n.id)) == "string" ? "asc" : "desc";
    }, n.getSortingFn = () => {
      var o, r;
      if (!n)
        throw new Error();
      return Zu(n.columnDef.sortingFn) ? n.columnDef.sortingFn : n.columnDef.sortingFn === "auto" ? n.getAutoSortingFn() : (o = (r = a.options.sortingFns) == null ? void 0 : r[n.columnDef.sortingFn]) != null ? o : Lo[n.columnDef.sortingFn];
    }, n.toggleSorting = (o, r) => {
      const s = n.getNextSortingOrder(), f = typeof o < "u" && o !== null;
      a.setSorting((d) => {
        const p = d == null ? void 0 : d.find((w) => w.id === n.id), m = d == null ? void 0 : d.findIndex((w) => w.id === n.id);
        let v = [], C, h = f ? o : s === "desc";
        if (d != null && d.length && n.getCanMultiSort() && r ? p ? C = "toggle" : C = "add" : d != null && d.length && m !== d.length - 1 ? C = "replace" : p ? C = "toggle" : C = "replace", C === "toggle" && (f || s || (C = "remove")), C === "add") {
          var x;
          v = [...d, {
            id: n.id,
            desc: h
          }], v.splice(0, v.length - ((x = a.options.maxMultiSortColCount) != null ? x : Number.MAX_SAFE_INTEGER));
        } else C === "toggle" ? v = d.map((w) => w.id === n.id ? {
          ...w,
          desc: h
        } : w) : C === "remove" ? v = d.filter((w) => w.id !== n.id) : v = [{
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
}, fw = [
  M1,
  K1,
  F1,
  X1,
  z1,
  j1,
  J1,
  //depends on ColumnFaceting
  W1,
  //depends on ColumnFiltering
  sw,
  Y1,
  //depends on RowSorting
  ew,
  tw,
  nw,
  lw,
  Q1
];
function dw(n) {
  var a, o;
  const r = [...fw, ...(a = n._features) != null ? a : []];
  let s = {
    _features: r
  };
  const f = s._features.reduce((x, w) => Object.assign(x, w.getDefaultOptions == null ? void 0 : w.getDefaultOptions(s)), {}), d = (x) => s.options.mergeOptions ? s.options.mergeOptions(f, x) : {
    ...f,
    ...x
  };
  let m = {
    ...{},
    ...(o = n.initialState) != null ? o : {}
  };
  s._features.forEach((x) => {
    var w;
    m = (w = x.getInitialState == null ? void 0 : x.getInitialState(m)) != null ? w : m;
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
    _queue: (x) => {
      v.push(x), C || (C = !0, Promise.resolve().then(() => {
        for (; v.length; )
          v.shift()();
        C = !1;
      }).catch((w) => setTimeout(() => {
        throw w;
      })));
    },
    reset: () => {
      s.setState(s.initialState);
    },
    setOptions: (x) => {
      const w = Fl(x, s.options);
      s.options = d(w);
    },
    getState: () => s.options.state,
    setState: (x) => {
      s.options.onStateChange == null || s.options.onStateChange(x);
    },
    _getRowId: (x, w, _) => {
      var E;
      return (E = s.options.getRowId == null ? void 0 : s.options.getRowId(x, w, _)) != null ? E : `${_ ? [_.id, w].join(".") : w}`;
    },
    getCoreRowModel: () => (s._getCoreRowModel || (s._getCoreRowModel = s.options.getCoreRowModel(s)), s._getCoreRowModel()),
    // The final calls start at the bottom of the model,
    // expanded rows, which then work their way up
    getRowModel: () => s.getPaginationRowModel(),
    //in next version, we should just pass in the row model as the optional 2nd arg
    getRow: (x, w) => {
      let _ = (w ? s.getPrePaginationRowModel() : s.getRowModel()).rowsById[x];
      if (!_ && (_ = s.getCoreRowModel().rowsById[x], !_))
        throw new Error();
      return _;
    },
    _getDefaultColumnDef: ve(() => [s.options.defaultColumn], (x) => {
      var w;
      return x = (w = x) != null ? w : {}, {
        header: (_) => {
          const E = _.header.column.columnDef;
          return E.accessorKey ? E.accessorKey : E.accessorFn ? E.id : null;
        },
        // footer: props => props.header.column.id,
        cell: (_) => {
          var E, R;
          return (E = (R = _.renderValue()) == null || R.toString == null ? void 0 : R.toString()) != null ? E : null;
        },
        ...s._features.reduce((_, E) => Object.assign(_, E.getDefaultColumnDef == null ? void 0 : E.getDefaultColumnDef()), {}),
        ...x
      };
    }, ye(n, "debugColumns")),
    _getColumnDefs: () => s.options.columns,
    getAllColumns: ve(() => [s._getColumnDefs()], (x) => {
      const w = function(_, E, R) {
        return R === void 0 && (R = 0), _.map((O) => {
          const V = D1(s, O, R, E), z = O;
          return V.columns = z.columns ? w(z.columns, V, R + 1) : [], V;
        });
      };
      return w(x);
    }, ye(n, "debugColumns")),
    getAllFlatColumns: ve(() => [s.getAllColumns()], (x) => x.flatMap((w) => w.getFlatColumns()), ye(n, "debugColumns")),
    _getAllFlatColumnsById: ve(() => [s.getAllFlatColumns()], (x) => x.reduce((w, _) => (w[_.id] = _, w), {}), ye(n, "debugColumns")),
    getAllLeafColumns: ve(() => [s.getAllColumns(), s._getOrderColumnsFn()], (x, w) => {
      let _ = x.flatMap((E) => E.getLeafColumns());
      return w(_);
    }, ye(n, "debugColumns")),
    getColumn: (x) => s._getAllFlatColumnsById()[x]
  };
  Object.assign(s, h);
  for (let x = 0; x < s._features.length; x++) {
    const w = s._features[x];
    w == null || w.createTable == null || w.createTable(s);
  }
  return s;
}
function Xd() {
  return (n) => ve(() => [n.options.data], (a) => {
    const o = {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, r = function(s, f, d) {
      f === void 0 && (f = 0);
      const p = [];
      for (let v = 0; v < s.length; v++) {
        const C = N1(n, n._getRowId(s[v], v, d), s[v], v, f, void 0, d == null ? void 0 : d.id);
        if (o.flatRows.push(C), o.rowsById[C.id] = C, p.push(C), n.options.getSubRows) {
          var m;
          C.originalSubRows = n.options.getSubRows(s[v], v), (m = C.originalSubRows) != null && m.length && (C.subRows = r(C.originalSubRows, f + 1, C));
        }
      }
      return p;
    };
    return o.rows = r(a), o;
  }, ye(n.options, "debugTable", "getRowModel", () => n._autoResetPageIndex()));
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
  return n ? gw(n) ? /* @__PURE__ */ y.createElement(n, a) : n : null;
}
function gw(n) {
  return pw(n) || typeof n == "function" || mw(n);
}
function pw(n) {
  return typeof n == "function" && (() => {
    const a = Object.getPrototypeOf(n);
    return a.prototype && a.prototype.isReactComponent;
  })();
}
function mw(n) {
  return typeof n == "object" && typeof n.$$typeof == "symbol" && ["react.memo", "react.forward_ref"].includes(n.$$typeof.description);
}
function $d(n) {
  const a = {
    state: {},
    // Dummy state
    onStateChange: () => {
    },
    // noop
    renderFallbackValue: null,
    ...n
  }, [o] = y.useState(() => ({
    current: dw(a)
  })), [r, s] = y.useState(() => o.current.initialState);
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
const hw = (n) => n.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), f0 = (...n) => n.filter((a, o, r) => !!a && a.trim() !== "" && r.indexOf(a) === o).join(" ").trim();
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var vw = {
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
const yw = y.forwardRef(
  ({
    color: n = "currentColor",
    size: a = 24,
    strokeWidth: o = 2,
    absoluteStrokeWidth: r,
    className: s = "",
    children: f,
    iconNode: d,
    ...p
  }, m) => y.createElement(
    "svg",
    {
      ref: m,
      ...vw,
      width: a,
      height: a,
      stroke: n,
      strokeWidth: r ? Number(o) * 24 / Number(a) : o,
      className: f0("lucide", s),
      ...p
    },
    [
      ...d.map(([v, C]) => y.createElement(v, C)),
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
const Wl = (n, a) => {
  const o = y.forwardRef(
    ({ className: r, ...s }, f) => y.createElement(yw, {
      ref: f,
      iconNode: a,
      className: f0(`lucide-${hw(n)}`, r),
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
const d0 = Wl("Check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const xw = Wl("ChevronDown", [
  ["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const bw = Wl("Columns3", [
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
const Sw = Wl("Ellipsis", [
  ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
  ["circle", { cx: "19", cy: "12", r: "1", key: "1wjl8i" }],
  ["circle", { cx: "5", cy: "12", r: "1", key: "1pcz8c" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Cw = Wl("PanelRightClose", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M15 3v18", key: "14nvp0" }],
  ["path", { d: "m8 9 3 3-3 3", key: "12hl5m" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ww = Wl("Plus", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const _w = Wl("RefreshCw", [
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
const Ew = Wl("X", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]), Qd = "praxis-llm-usage", g0 = {
  own: "usage.own.read",
  tenant: "usage.tenant.read"
}, Ed = {
  policyManage: "usage.policy.manage",
  creditAdjust: "usage.credit.adjust"
};
function p0(n) {
  if (!n || typeof n.locale != "string" || typeof n.hasCapability != "function" || typeof n.request != "function")
    throw new TypeError("Praxis Usage host contract is invalid");
}
class Tt extends Error {
  constructor(a, o) {
    super(o), this.status = a, this.code = o, this.name = "ApiFailure";
  }
}
const Zd = "/api/usage-management/v1", Rw = /^[A-Za-z0-9][A-Za-z0-9_.:/-]{0,255}$/, Ku = /^[A-Za-z0-9_-]{1,2048}$/, Ju = 200;
async function Tw(n, a, o, r) {
  const s = await Kd(n, a, "overview", o, void 0, r);
  return Uw(await ja(s), a, o);
}
async function Ow(n, a, o, r, s, f = 20) {
  const d = await Kd(n, a, "invocations", o, r, s, f);
  return Lw(await ja(d), a);
}
async function Aw(n, a, o, r, s, f = 20) {
  const d = await Kd(n, a, "ledger", o, r, s, f);
  return Hw(await ja(d), a);
}
async function Dw(n, a, o, r = 20) {
  if (a !== void 0 && !Ku.test(a)) throw new Tt(400, "invalid_query");
  if (!Wu(r) || r > Ju) throw new Tt(400, "invalid_query");
  const s = new URLSearchParams({ limit: String(r) });
  a && s.set("cursor", a);
  const f = await n.request({
    audience: Qd,
    path: `${Zd}/tenant/policies?${s.toString()}`,
    init: { method: "GET", headers: { Accept: "application/json" }, signal: o }
  });
  return jw(await ja(f));
}
function Mw(n, a, o) {
  return h0(n, "/tenant/policies/create", a.policyId, {
    policy_id: a.policyId,
    scope_type: a.scopeType,
    subject_id: a.scopeType === "user" ? a.subjectId : "",
    period: a.period,
    base_credit_units: a.baseCreditUnits
  }, o);
}
function m0(n, a, o) {
  return h0(n, "/tenant/policies/update", `${a.policyId}:revision:${a.expectedRevision}`, {
    policy_id: a.policyId,
    base_credit_units: a.baseCreditUnits,
    status: a.status
  }, o, a.expectedRevision);
}
async function Nw(n, a, o) {
  const r = await v0(n, "/tenant/credit-adjustments", a.adjustmentId, {
    adjustment_id: a.adjustmentId,
    policy_id: a.policyId,
    credit_delta_units: a.creditDeltaUnits,
    reason: a.reason
  }, o);
  await ja(r);
}
function Kd(n, a, o, r, s, f, d = 20) {
  if (Pw(r), s !== void 0 && !Ku.test(s)) throw new Tt(400, "invalid_query");
  const p = new URLSearchParams({ from_ms: String(r.fromMs), to_ms: String(r.toMs) });
  if (o !== "overview") {
    if (!Wu(d) || d > Ju) throw new Tt(400, "invalid_query");
    p.set("limit", String(d)), s && p.set("cursor", s);
  }
  const m = a === "own" ? "me" : "tenant";
  return n.request({
    audience: Qd,
    path: `${Zd}/${m}/${o}?${p.toString()}`,
    init: { method: "GET", headers: { Accept: "application/json" }, signal: f }
  });
}
async function h0(n, a, o, r, s, f) {
  const d = await v0(n, a, o, r, s, f), p = await ja(d), m = zw(d), v = y0(p, !0);
  return v.revision !== m && Jt(), v;
}
function v0(n, a, o, r, s, f) {
  if (!Ma(o) || f !== void 0 && !Wu(f)) throw new Tt(400, "invalid_request");
  return n.request({
    audience: Qd,
    path: `${Zd}${a}`,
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
function zw(n) {
  const a = n.headers.get("ETag");
  (a === null || !/^"[1-9][0-9]*"$/.test(a)) && Jt();
  const o = a.slice(1, -1), r = Number(o);
  return (!Wu(r) || String(r) !== o) && Jt(), r;
}
function jw(n) {
  return (!Vn(n) || !(gn(n, ["items"]) || gn(n, ["items", "next_cursor"])) || !Array.isArray(n.items) || n.items.length > Ju || "next_cursor" in n && (typeof n.next_cursor != "string" || !Ku.test(n.next_cursor))) && Jt(), {
    items: n.items.map((a) => y0(a, !1)),
    ...typeof n.next_cursor == "string" ? { nextCursor: n.next_cursor } : {}
  };
}
function y0(n, a) {
  Vn(n) || Jt();
  const o = n.scope_type === "user" || n.scope_type === "organization" || n.scope_type === "role", r = ["policy_id", "scope_type", ...o ? ["subject_id"] : [], "period", "base_credit_units", "status", "revision", ...a ? ["replayed"] : []];
  return (!gn(n, r) || !Ma(n.policy_id) || n.scope_type !== "tenant" && n.scope_type !== "organization" && n.scope_type !== "role" && n.scope_type !== "user" || o && !Ma(n.subject_id) || n.period !== "daily" && n.period !== "monthly" || !Hn(n.base_credit_units) || n.base_credit_units < 1 || n.status !== "active" && n.status !== "disabled" || !Hn(n.revision) || n.revision < 1 || a && typeof n.replayed != "boolean") && Jt(), {
    policyId: n.policy_id,
    scopeType: n.scope_type,
    ...o ? { subjectId: n.subject_id } : {},
    period: n.period,
    baseCreditUnits: n.base_credit_units,
    status: n.status,
    revision: n.revision
  };
}
function Uw(n, a, o) {
  (!Vn(n) || !gn(n, ["scope", "from_ms", "to_ms", "balance", "usage"]) || n.scope !== a || n.from_ms !== o.fromMs || n.to_ms !== o.toMs || !Vn(n.balance) || !Vn(n.usage) || !gn(n.balance, ["account_count", "base_credit_units", "adjusted_credit_units", "available_credit_units", "consumed_credit_units", "remaining_credit_units"])) && Jt();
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
  return (!s.every(Hn) || !f.every(Hn) || !Number.isSafeInteger(f.map(Number).reduce((d, p) => d + p, 0)) || a === "tenant" && !Hn(n.usage.provider_cost_micros)) && Jt(), {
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
function Lw(n, a) {
  const o = x0(n, a);
  return { items: o.items.map((r) => Vw(r, a)), ...o.nextCursor ? { nextCursor: o.nextCursor } : {} };
}
function Hw(n, a) {
  const o = x0(n, a);
  return { items: o.items.map(Iw), ...o.nextCursor ? { nextCursor: o.nextCursor } : {} };
}
function Vw(n, a) {
  Vn(n) || Jt();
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
  return (!gn(n, o) || !Vn(n.tokens) || !gn(n.tokens, ["input", "output", "cache_read", "cache_write"]) || ![n.invocation_id, n.request_id, n.route_key, n.protocol, n.provider, n.provider_model, n.outcome, n.usage_source].every(Ma) || a === "tenant" && !Ma(n.user_id) || typeof n.reached_provider != "boolean" || typeof n.usage_trusted != "boolean" || ![n.tokens.input, n.tokens.output, n.tokens.cache_read, n.tokens.cache_write, n.charged_credit_units].every(Hn) || !Number.isSafeInteger([n.tokens.input, n.tokens.output, n.tokens.cache_read, n.tokens.cache_write].map(Number).reduce((r, s) => r + s, 0)) || a === "tenant" && !Hn(n.provider_cost_micros) || !Bo(n.occurred_at_ms) || !Bo(n.recorded_at_ms)) && Jt(), {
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
function Iw(n) {
  return (!Vn(n) || !gn(n, [
    "entry_id",
    "account_id",
    "reference_id",
    "entry_type",
    "credit_delta_units",
    "consumed_after_units",
    "remaining_after_units",
    "created_at_ms"
  ]) || ![n.entry_id, n.account_id, n.reference_id, n.entry_type].every(Ma) || !Rd(n.credit_delta_units) || !Hn(n.consumed_after_units) || !Rd(n.remaining_after_units) || !Bo(n.created_at_ms)) && Jt(), {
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
function x0(n, a) {
  return (!Vn(n) || !(gn(n, ["scope", "items"]) || gn(n, ["scope", "items", "next_cursor"])) || n.scope !== a || !Array.isArray(n.items) || n.items.length > Ju || "next_cursor" in n && (typeof n.next_cursor != "string" || !Ku.test(n.next_cursor))) && Jt(), { items: n.items, ...typeof n.next_cursor == "string" ? { nextCursor: n.next_cursor } : {} };
}
async function ja(n) {
  if (!n.ok) throw await Bw(n);
  if (S0(n) !== "application/json") throw new Tt(502, "invalid_response");
  const a = await b0(n, 256 * 1024);
  try {
    return JSON.parse(a);
  } catch {
    throw new Tt(502, "invalid_response");
  }
}
async function Bw(n) {
  let a = "request_failed";
  try {
    if (S0(n) === "application/json") {
      const o = JSON.parse(await b0(n, 8192));
      Vn(o) && gn(o, ["code"]) && qw(o.code) && (a = o.code);
    }
  } catch {
  }
  return new Tt(n.status, a);
}
async function b0(n, a) {
  const o = Number(n.headers.get("Content-Length"));
  if (Number.isFinite(o) && o > a) throw new Tt(502, "response_too_large");
  if (!n.body) return "";
  const r = n.body.getReader(), s = new TextDecoder();
  let f = 0, d = "";
  for (; ; ) {
    const { done: p, value: m } = await r.read();
    if (p) break;
    if (f += m.byteLength, f > a)
      throw await r.cancel(), new Tt(502, "response_too_large");
    d += s.decode(m, { stream: !0 });
  }
  return d + s.decode();
}
function S0(n) {
  var a, o;
  return ((o = (a = n.headers.get("Content-Type")) == null ? void 0 : a.split(";", 1)[0]) == null ? void 0 : o.trim().toLowerCase()) ?? "";
}
function Pw(n) {
  if (!Bo(n.fromMs) || !Bo(n.toMs) || n.toMs <= n.fromMs || n.toMs - n.fromMs > 316224e5)
    throw new Tt(400, "invalid_query");
}
function gn(n, a) {
  return Object.keys(n).length === a.length && a.every((r) => Object.prototype.hasOwnProperty.call(n, r));
}
function Ma(n) {
  return typeof n == "string" && Rw.test(n);
}
function qw(n) {
  return typeof n == "string" && /^[a-z][a-z0-9_.:-]{0,127}$/.test(n);
}
function Rd(n) {
  return typeof n == "number" && Number.isSafeInteger(n);
}
function Hn(n) {
  return Rd(n) && n >= 0;
}
function Wu(n) {
  return Hn(n) && n > 0;
}
function Bo(n) {
  return Hn(n) && n > 0;
}
function Vn(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function Jt() {
  throw new Tt(502, "invalid_response");
}
var Gw = Object.defineProperty, Jd = (n, a) => Gw(n, "name", { value: a, configurable: !0 });
function Td(n, a) {
  if (typeof n == "function")
    return n(a);
  n != null && (n.current = a);
}
Jd(Td, "setRef");
function C0(...n) {
  return (a) => {
    let o = !1;
    const r = n.map((s) => {
      const f = Td(s, a);
      return !o && typeof f == "function" && (o = !0), f;
    });
    if (o)
      return () => {
        for (let s = 0; s < r.length; s++) {
          const f = r[s];
          typeof f == "function" ? f() : Td(n[s], null);
        }
      };
  };
}
Jd(C0, "composeRefs");
function Xe(...n) {
  return y.useCallback(C0(...n), n);
}
Jd(Xe, "useComposedRefs");
var Yw = Object.defineProperty, fn = (n, a) => Yw(n, "name", { value: a, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function kw(n, a) {
  const o = y.createContext(a);
  o.displayName = n + "Context";
  const r = /* @__PURE__ */ fn((f) => {
    const { children: d, ...p } = f, m = y.useMemo(() => p, Object.values(p));
    return /* @__PURE__ */ S.jsx(o.Provider, { value: m, children: d });
  }, "Provider");
  r.displayName = n + "Provider";
  function s(f, d = {}) {
    const { optional: p = !1 } = d, m = y.useContext(o);
    if (m) return m;
    if (a !== void 0) return a;
    if (!p)
      throw new Error(`\`${f}\` must be used within \`${n}\``);
  }
  return fn(s, "useContext"), [r, s];
}
fn(kw, "createContext");
// @__NO_SIDE_EFFECTS__
function ei(n, a = []) {
  let o = [];
  function r(f, d) {
    const p = y.createContext(d);
    p.displayName = f + "Context";
    const m = o.length;
    o = [...o, d];
    const v = /* @__PURE__ */ fn((h) => {
      var O;
      const { scope: x, children: w, ..._ } = h, E = ((O = x == null ? void 0 : x[n]) == null ? void 0 : O[m]) || p, R = y.useMemo(() => _, Object.values(_));
      return /* @__PURE__ */ S.jsx(E.Provider, { value: R, children: w });
    }, "Provider");
    v.displayName = f + "Provider";
    function C(h, x, w = {}) {
      var O;
      const { optional: _ = !1 } = w, E = ((O = x == null ? void 0 : x[n]) == null ? void 0 : O[m]) || p, R = y.useContext(E);
      if (R) return R;
      if (d !== void 0) return d;
      if (!_)
        throw new Error(`\`${h}\` must be used within \`${f}\``);
    }
    return fn(C, "useContext"), [v, C];
  }
  fn(r, "createContext");
  const s = /* @__PURE__ */ fn(() => {
    const f = o.map((d) => y.createContext(d));
    return /* @__PURE__ */ fn(function(p) {
      const m = (p == null ? void 0 : p[n]) || f;
      return y.useMemo(
        () => ({ [`__scope${n}`]: { ...p, [n]: m } }),
        [p, m]
      );
    }, "useScope");
  }, "createScope");
  return s.scopeName = n, [r, w0(s, ...a)];
}
fn(ei, "createContextScope");
function w0(...n) {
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
      return y.useMemo(() => ({ [`__scope${a.scopeName}`]: d }), [d]);
    }, "useComposedScopes");
  }, "createScope");
  return o.scopeName = a.scopeName, o;
}
fn(w0, "composeContextScopes");
var _0 = !!(typeof window < "u" && window.document && window.document.createElement), Fw = Object.defineProperty, Ua = (n, a) => Fw(n, "name", { value: a, configurable: !0 });
function Pe(n, a, { checkForDefaultPrevented: o = !0 } = {}) {
  return /* @__PURE__ */ Ua(function(s) {
    if (n == null || n(s), o === !1 || !s || !s.defaultPrevented)
      return a == null ? void 0 : a(s);
  }, "handleEvent");
}
Ua(Pe, "composeEventHandlers");
function Xw(n) {
  var a;
  if (!_0)
    throw new Error("Cannot access window outside of the DOM");
  return ((a = n == null ? void 0 : n.ownerDocument) == null ? void 0 : a.defaultView) ?? window;
}
Ua(Xw, "getOwnerWindow");
function Od(n) {
  if (!_0)
    throw new Error("Cannot access document outside of the DOM");
  return (n == null ? void 0 : n.ownerDocument) ?? document;
}
Ua(Od, "getOwnerDocument");
function E0(n, a = !1) {
  const { activeElement: o } = Od(n);
  if (!(o != null && o.nodeName))
    return null;
  if (R0(o) && o.contentDocument)
    return E0(o.contentDocument.body, a);
  if (a) {
    const r = o.getAttribute("aria-activedescendant");
    if (r) {
      const s = Od(o).getElementById(r);
      if (s)
        return s;
    }
  }
  return o;
}
Ua(E0, "getActiveElement");
function R0(n) {
  return n.tagName === "IFRAME";
}
Ua(R0, "isFrame");
var nt = globalThis != null && globalThis.document ? y.useLayoutEffect : () => {
}, $w = Object.defineProperty, Qw = (n, a) => $w(n, "name", { value: a, configurable: !0 }), vy = Jl[" useEffectEvent ".trim().toString()], yy = Jl[" useInsertionEffect ".trim().toString()];
function T0(n) {
  if (typeof vy == "function")
    return vy(n);
  const a = y.useRef(() => {
    throw new Error("Cannot call an event handler while rendering.");
  });
  return typeof yy == "function" ? yy(() => {
    a.current = n;
  }) : nt(() => {
    a.current = n;
  }), y.useMemo(() => ((...o) => {
    var r;
    return (r = a.current) == null ? void 0 : r.call(a, ...o);
  }), []);
}
Qw(T0, "useEffectEvent");
var Zw = Object.defineProperty, ko = (n, a) => Zw(n, "name", { value: a, configurable: !0 }), Kw = Jl[" useInsertionEffect ".trim().toString()] || nt;
function Na({
  prop: n,
  defaultProp: a,
  onChange: o = /* @__PURE__ */ ko(() => {
  }, "onChange"),
  caller: r
}) {
  const [s, f, d] = O0({
    defaultProp: a,
    onChange: o
  }), p = n !== void 0, m = p ? n : s, v = y.useCallback(
    (C) => {
      var h;
      if (p) {
        const x = A0(C) ? C(n) : C;
        x !== n && ((h = d.current) == null || h.call(d, x));
      } else
        f(C);
    },
    [p, n, f, d]
  );
  return [m, v];
}
ko(Na, "useControllableState");
function O0({
  defaultProp: n,
  onChange: a
}) {
  const [o, r] = y.useState(n), s = y.useRef(o), f = y.useRef(a);
  return Kw(() => {
    f.current = a;
  }, [a]), y.useEffect(() => {
    var d;
    s.current !== o && ((d = f.current) == null || d.call(f, o), s.current = o);
  }, [o, s]), [o, r, f];
}
ko(O0, "useUncontrolledState");
function A0(n) {
  return typeof n == "function";
}
ko(A0, "isFunction");
var xy = Symbol("RADIX:SYNC_STATE");
function Jw(n, a, o, r) {
  const { prop: s, defaultProp: f, onChange: d, caller: p } = a, m = s !== void 0, v = T0(d), C = [{ ...o, state: f }];
  r && C.push(r);
  const [h, x] = y.useReducer(
    (R, O) => {
      if (O.type === xy)
        return { ...R, state: O.state };
      const V = n(R, O);
      return m && !Object.is(V.state, R.state) && v(V.state), V;
    },
    ...C
  ), w = h.state, _ = y.useRef(w);
  y.useEffect(() => {
    _.current !== w && (_.current = w, m || v(w));
  }, [w, _, m]);
  const E = y.useMemo(() => s !== void 0 ? { ...h, state: s } : h, [h, s]);
  return y.useEffect(() => {
    m && !Object.is(s, h.state) && x({ type: xy, state: s });
  }, [s, h.state, m]), [E, x];
}
ko(Jw, "useControllableStateReducer");
var Ww = Object.defineProperty, Wd = (n, a) => Ww(n, "name", { value: a, configurable: !0 }), rd = !1;
function D0() {
  const [n, a] = y.useState(rd);
  return y.useEffect(() => {
    rd || (rd = !0, a(!0));
  }, []), n;
}
Wd(D0, "useIsHydrated");
var M0 = Jl[" useSyncExternalStore ".trim().toString()];
function N0() {
  return () => {
  };
}
Wd(N0, "subscribe");
function z0() {
  return M0(
    N0,
    () => !0,
    () => !1
  );
}
Wd(z0, "useIsHydratedModern");
var e_ = typeof M0 == "function" ? z0 : D0, t_ = Object.defineProperty, n_ = (n, a) => t_(n, "name", { value: a, configurable: !0 });
function eg(n) {
  const [a, o] = y.useState(void 0);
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
n_(eg, "useSize");
var l_ = Object.defineProperty, fl = (n, a) => l_(n, "name", { value: a, configurable: !0 });
function j0(n, a) {
  return y.useReducer((o, r) => a[o][r] ?? o, n);
}
fl(j0, "useStateMachine");
var Ni = /* @__PURE__ */ fl((n) => {
  const { present: a, children: o } = n, r = U0(a), s = typeof o == "function" ? o({ present: r.isPresent }) : y.Children.only(o), f = L0(r.ref, H0(s));
  return typeof o == "function" || r.isPresent ? y.cloneElement(s, { ref: f }) : null;
}, "Presence");
function U0(n) {
  const [a, o] = y.useState(), r = y.useRef(null), s = y.useRef(n), f = y.useRef("none"), d = y.useRef(void 0), p = n ? "mounted" : "unmounted", [m, v] = j0(p, {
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
  return y.useEffect(() => {
    m === "mounted" ? (f.current = d.current ?? Ta(r.current), d.current = void 0) : f.current = "none";
  }, [m]), nt(() => {
    const C = r.current, h = s.current;
    if (h !== n) {
      const w = f.current, _ = Ta(C);
      n ? (d.current = _, v("MOUNT")) : _ === "none" || (C == null ? void 0 : C.display) === "none" ? v("UNMOUNT") : v(h && w !== _ ? "ANIMATION_OUT" : "UNMOUNT"), s.current = n;
    }
  }, [n, v]), nt(() => {
    if (a) {
      let C;
      const h = a.ownerDocument.defaultView ?? window, x = /* @__PURE__ */ fl((_) => {
        const R = Ta(r.current).includes(CSS.escape(_.animationName));
        if (_.target === a && R && (v("ANIMATION_END"), !s.current)) {
          const O = a.style.animationFillMode;
          a.style.animationFillMode = "forwards", C = h.setTimeout(() => {
            a.style.animationFillMode === "forwards" && (a.style.animationFillMode = O);
          });
        }
      }, "handleAnimationEnd"), w = /* @__PURE__ */ fl((_) => {
        _.target === a && (f.current = Ta(r.current));
      }, "handleAnimationStart");
      return a.addEventListener("animationstart", w), a.addEventListener("animationcancel", x), a.addEventListener("animationend", x), () => {
        h.clearTimeout(C), a.removeEventListener("animationstart", w), a.removeEventListener("animationcancel", x), a.removeEventListener("animationend", x);
      };
    } else
      v("ANIMATION_END");
  }, [a, v]), {
    isPresent: ["mounted", "unmountSuspended"].includes(m),
    ref: y.useCallback((C) => {
      if (C) {
        const h = getComputedStyle(C);
        r.current = h, d.current = Ta(h);
      } else
        r.current = null;
      o(C);
    }, [])
  };
}
fl(U0, "usePresence");
function Ad(n, a) {
  if (typeof n == "function")
    return n(a);
  n != null && (n.current = a);
}
fl(Ad, "setRef");
function L0(...n) {
  const a = y.useRef(n);
  return a.current = n, y.useCallback((o) => {
    const r = a.current;
    let s = !1;
    const f = r.map((d) => {
      const p = Ad(d, o);
      return !s && typeof p == "function" && (s = !0), p;
    });
    if (s)
      return () => {
        for (let d = 0; d < f.length; d++) {
          const p = f[d];
          typeof p == "function" ? p() : Ad(r[d], null);
        }
      };
  }, []);
}
fl(L0, "useStableComposedRefs");
function Ta(n) {
  return (n == null ? void 0 : n.animationName) || "none";
}
fl(Ta, "getAnimationName");
function H0(n) {
  var r, s;
  let a = (r = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : r.get, o = a && "isReactWarning" in a && a.isReactWarning;
  return o ? n.ref : (a = (s = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : s.get, o = a && "isReactWarning" in a && a.isReactWarning, o ? n.props.ref : n.props.ref || n.ref);
}
fl(H0, "getElementRef");
var La = e0(), i_ = Object.defineProperty, V0 = (n, a) => i_(n, "name", { value: a, configurable: !0 });
function a_(n) {
  return !(!n || {}.toString.call(n) !== "[object Function]");
}
V0(a_, "isFunction");
function I0(n) {
  return typeof n == "object" && n !== null && "then" in n;
}
V0(I0, "isPromiseLike");
var o_ = Object.defineProperty, B0 = (n, a) => o_(n, "name", { value: a, configurable: !0 }), by = Jl[" use ".trim().toString()], r_ = Symbol.for("react.lazy");
function tg(n) {
  return n != null && typeof n == "object" && "$$typeof" in n && n.$$typeof === r_ && "_payload" in n && I0(n._payload);
}
B0(tg, "isLazyComponent");
function P0(n) {
  let a = n;
  for (; tg(a) && typeof by == "function"; )
    a = by(a._payload);
  return a;
}
B0(P0, "useUnwrappedLazy");
var u_ = Object.defineProperty, qn = (n, a) => u_(n, "name", { value: a, configurable: !0 }), Sy = Jl[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function dl(n) {
  const a = y.forwardRef((o, r) => {
    let { children: s, ...f } = o, d = null, p = !1;
    const m = [];
    s = P0(s), y.Children.forEach(s, (x) => {
      var w;
      if (k0(x)) {
        p = !0;
        const _ = x;
        let E = "child" in _.props ? _.props.child : _.props.children;
        for (; tg(E) && typeof Sy == "function"; )
          E = Sy(E._payload);
        d = s_(_, E), m.push((w = d == null ? void 0 : d.props) == null ? void 0 : w.children);
      } else
        m.push(x);
    }), d ? d = y.cloneElement(d, void 0, m) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && y.Children.count(s) === 1 && y.isValidElement(s) && (d = s)
    );
    const v = d ? Y0(d) : void 0, C = Xe(r, v);
    if (!d) {
      if (s || s === 0)
        throw new Error(
          p ? d_(n) : f_(n)
        );
      return s;
    }
    const h = G0(f, d.props ?? {});
    return d.type !== y.Fragment && (h.ref = r ? C : v), y.cloneElement(d, h);
  });
  return a.displayName = `${n}.Slot`, a;
}
qn(dl, "createSlot");
var q0 = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function c_(n) {
  const a = /* @__PURE__ */ qn((o) => "child" in o ? o.children(o.child) : o.children, "Slottable");
  return a.displayName = `${n}.Slottable`, a.__radixId = q0, a;
}
qn(c_, "createSlottable");
var s_ = /* @__PURE__ */ qn((n, a) => "child" in n.props ? y.isValidElement(a) ? y.cloneElement(a, void 0, n.props.children(a.props.children)) : null : y.isValidElement(a) ? a : null, "getSlottableElementFromSlottable");
function G0(n, a) {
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
qn(G0, "mergeProps");
function Y0(n) {
  var r, s;
  let a = (r = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : r.get, o = a && "isReactWarning" in a && a.isReactWarning;
  return o ? n.ref : (a = (s = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : s.get, o = a && "isReactWarning" in a && a.isReactWarning, o ? n.props.ref : n.props.ref || n.ref);
}
qn(Y0, "getElementRef");
function k0(n) {
  return y.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === q0;
}
qn(k0, "isSlottable");
function F0(...n) {
  const a = /* @__PURE__ */ new Set();
  for (const o of n)
    if (typeof o == "string")
      for (const r of String(o).trim().split(/\s+/))
        r && a.add(r);
  return a.size > 0 ? Array.from(a).join(" ") : void 0;
}
qn(F0, "concatAriaDescribedby");
var f_ = /* @__PURE__ */ qn((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), d_ = /* @__PURE__ */ qn((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), g_ = Object.defineProperty, p_ = (n, a) => g_(n, "name", { value: a, configurable: !0 }), m_ = [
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
], We = m_.reduce((n, a) => {
  const o = /* @__PURE__ */ dl(`Primitive.${a}`), r = y.forwardRef((s, f) => {
    const { asChild: d, ...p } = s, m = d ? o : a;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ S.jsx(m, { ...p, ref: f });
  });
  return r.displayName = `Primitive.${a}`, { ...n, [a]: r };
}, {});
function X0(n, a) {
  n && La.flushSync(() => n.dispatchEvent(a));
}
p_(X0, "dispatchDiscreteCustomEvent");
var h_ = Object.defineProperty, gl = (n, a) => h_(n, "name", { value: a, configurable: !0 }), ng = "Checkbox", [v_, D2] = /* @__PURE__ */ ei(ng), [y_, lg] = v_(ng);
function $0(n) {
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
  } = n, [x, w] = Na({
    prop: o,
    defaultProp: s ?? !1,
    onChange: m,
    caller: ng
  }), [_, E] = y.useState(null), [R, O] = y.useState(null), [V, z] = y.useState(null), M = e_(), N = _ ? !!d || !!_.closest("form") : (
    // We set this to true by default so that events bubble to forms without JS (SSR)
    !M
  ), H = {
    checked: x,
    disabled: f,
    setChecked: w,
    control: _,
    setControl: E,
    name: p,
    form: d,
    value: C,
    userClick: V,
    onUserClick: z,
    required: v,
    defaultChecked: dn(s) ? !1 : s,
    isFormControl: N,
    bubbleInput: R,
    setBubbleInput: O
  };
  return /* @__PURE__ */ S.jsx(
    y_,
    {
      scope: a,
      ...H,
      children: Q0(h) ? h(H) : r
    }
  );
}
gl($0, "CheckboxProvider");
var x_ = "CheckboxTrigger", b_ = /* @__PURE__ */ y.forwardRef(
  /* @__PURE__ */ gl(function({ __scopeCheckbox: a, onKeyDown: o, onClick: r, ...s }, f) {
    const {
      control: d,
      value: p,
      disabled: m,
      checked: v,
      required: C,
      setControl: h,
      setChecked: x,
      onUserClick: w,
      isFormControl: _,
      bubbleInput: E
    } = lg(x_, a), R = Xe(f, h), O = y.useRef(v);
    return y.useEffect(() => {
      const V = d == null ? void 0 : d.form;
      if (V) {
        const z = /* @__PURE__ */ gl(() => x(O.current), "reset");
        return V.addEventListener("reset", z), () => V.removeEventListener("reset", z);
      }
    }, [d, x]), /* @__PURE__ */ S.jsx(
      We.button,
      {
        type: "button",
        role: "checkbox",
        "aria-checked": dn(v) ? "mixed" : v,
        "aria-required": C,
        "data-state": ig(v),
        "data-disabled": m ? "" : void 0,
        disabled: m,
        value: p,
        ...s,
        ref: R,
        onKeyDown: Pe(o, (V) => {
          V.key === "Enter" && V.preventDefault();
        }),
        onClick: Pe(r, (V) => {
          const z = V.isPropagationStopped();
          w({
            requestedChecked: dn(v) ? !0 : !v,
            hasConsumerStoppedPropagation: z
          }), x((M) => dn(M) ? !0 : !M), E && _ && (z || V.stopPropagation());
        })
      }
    );
  }, "CheckboxTrigger")
), S_ = /* @__PURE__ */ y.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ gl(function(a, o) {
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
      ...x
    } = a;
    return /* @__PURE__ */ S.jsx(
      $0,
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
        internal_do_not_use_render: ({ isFormControl: w }) => /* @__PURE__ */ S.jsxs(S.Fragment, { children: [
          /* @__PURE__ */ S.jsx(
            b_,
            {
              ...x,
              ref: o,
              __scopeCheckbox: r
            }
          ),
          w && /* @__PURE__ */ S.jsx(
            E_,
            {
              __scopeCheckbox: r
            }
          )
        ] })
      }
    );
  }, "Checkbox")
), C_ = "CheckboxIndicator", w_ = /* @__PURE__ */ y.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ gl(function(a, o) {
    const { __scopeCheckbox: r, forceMount: s, ...f } = a, d = lg(C_, r);
    return /* @__PURE__ */ S.jsx(
      Ni,
      {
        present: s || dn(d.checked) || d.checked === !0,
        children: /* @__PURE__ */ S.jsx(
          We.span,
          {
            "data-state": ig(d.checked),
            "data-disabled": d.disabled ? "" : void 0,
            ...f,
            ref: o,
            style: { pointerEvents: "none", ...a.style }
          }
        )
      }
    );
  }, "CheckboxIndicator")
), __ = "CheckboxBubbleInput", E_ = /* @__PURE__ */ y.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ gl(function({ __scopeCheckbox: a, onClick: o, ...r }, s) {
    const {
      control: f,
      userClick: d,
      checked: p,
      defaultChecked: m,
      required: v,
      disabled: C,
      name: h,
      value: x,
      form: w,
      bubbleInput: _,
      setBubbleInput: E
    } = lg(__, a), R = Xe(s, E), O = eg(f), V = y.useRef(!1), z = y.useRef(p), M = y.useRef(d), N = y.useRef(null);
    y.useEffect(() => {
      const I = _;
      if (!I) return;
      const Y = window.HTMLInputElement.prototype, W = Object.getOwnPropertyDescriptor(
        Y,
        "checked"
      ).set;
      if (!W) return;
      const ae = z.current !== p;
      z.current = p;
      const ie = d !== null && d !== M.current;
      if (M.current = d, ie)
        N.current = ae ? null : d, ae && (I.indeterminate = dn(p), W.call(I, dn(p) ? !1 : p)), I.dispatchEvent(
          new Event("click", { bubbles: !d.hasConsumerStoppedPropagation })
        );
      else if (ae) {
        const fe = N.current;
        N.current = null;
        const de = (fe == null ? void 0 : fe.requestedChecked) === p;
        V.current = !0, I.indeterminate = dn(p), W.call(I, dn(p) ? !1 : p), I.dispatchEvent(
          new Event("click", {
            bubbles: !(de && fe.hasConsumerStoppedPropagation)
          })
        ), V.current = !1;
      }
    }, [_, p, d]);
    const H = y.useRef(dn(p) ? !1 : p);
    return /* @__PURE__ */ S.jsx(
      We.input,
      {
        type: "checkbox",
        "aria-hidden": !0,
        defaultChecked: m ?? H.current,
        required: v,
        disabled: C,
        name: h,
        value: x,
        form: w,
        ...r,
        tabIndex: -1,
        ref: R,
        onClick: Pe(o, (I) => {
          V.current && I.stopPropagation();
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
function Q0(n) {
  return typeof n == "function";
}
gl(Q0, "isFunction");
function dn(n) {
  return n === "indeterminate";
}
gl(dn, "isIndeterminate");
function ig(n) {
  return dn(n) ? "indeterminate" : n ? "checked" : "unchecked";
}
gl(ig, "getState");
var R_ = Object.defineProperty, T_ = (n, a) => R_(n, "name", { value: a, configurable: !0 }), O_ = Jl[" useId ".trim().toString()] || (() => {
}), A_ = 0;
function ul(n) {
  const [a, o] = y.useState(O_());
  return nt(() => {
    n || o((r) => r ?? String(A_++));
  }, [n]), n || (a ? `radix-${a}` : "");
}
T_(ul, "useId");
var D_ = Object.defineProperty, M_ = (n, a) => D_(n, "name", { value: a, configurable: !0 }), Cy = Jl[" useInsertionEffect ".trim().toString()];
function In(n) {
  const a = y.useRef(n);
  return typeof Cy == "function" ? Cy(() => {
    a.current = n;
  }) : nt(() => {
    a.current = n;
  }), y.useMemo(() => ((...o) => {
    var r;
    return (r = a.current) == null ? void 0 : r.call(a, ...o);
  }), []);
}
M_(In, "useCallbackRef");
var N_ = Object.defineProperty, ct = (n, a) => N_(n, "name", { value: a, configurable: !0 }), Dd = "dismissableLayer.update", z_ = "dismissableLayer.pointerDownOutside", j_ = "dismissableLayer.focusOutside", wy, Z0 = y.createContext({
  layers: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set(),
  // Outside elements that belong to a layer's own dismiss affordance (eg, a
  // dialog overlay). Pressing them should dismiss the layer regardless of
  // whether or not they stop propagation.
  //
  // See https://github.com/radix-ui/primitives/issues/3346
  dismissableSurfaces: /* @__PURE__ */ new Set()
}), ag = /* @__PURE__ */ y.forwardRef(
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
    } = a, h = y.useContext(Z0), [x, w] = y.useState(null), _ = (x == null ? void 0 : x.ownerDocument) ?? (globalThis == null ? void 0 : globalThis.document), [, E] = y.useState({}), R = Xe(o, w), O = Array.from(h.layers), [V] = [
      ...h.layersWithOutsidePointerEventsDisabled
    ].slice(-1), z = V ? O.indexOf(V) : -1, M = x ? O.indexOf(x) : -1, N = h.layersWithOutsidePointerEventsDisabled.size > 0 || r, H = M >= z, I = y.useRef(!1), Y = J0(
      (ie) => {
        d == null || d(ie), m == null || m(ie), ie.defaultPrevented || v == null || v();
      },
      {
        ownerDocument: _,
        deferPointerDownOutside: s,
        isDeferredPointerDownOutsideRef: I,
        dismissableSurfaces: h.dismissableSurfaces,
        shouldHandlePointerDownOutside: y.useCallback(
          (ie) => {
            if (!(ie instanceof Node))
              return !1;
            const fe = [...h.branches].some(
              (de) => de.contains(ie)
            );
            return H && !fe;
          },
          [h.branches, H]
        )
      }
    ), K = W0((ie) => {
      if (s && I.current)
        return;
      const fe = ie.target;
      [...h.branches].some((pe) => pe.contains(fe)) || (p == null || p(ie), m == null || m(ie), ie.defaultPrevented || v == null || v());
    }, _), W = x ? M === O.length - 1 : !1, ae = In((ie) => {
      ie.key === "Escape" && (ie.isComposing || ie.keyCode === 229 || (f == null || f(ie), !ie.defaultPrevented && v && (ie.preventDefault(), v())));
    });
    return y.useEffect(() => {
      if (W)
        return _.addEventListener("keydown", ae, { capture: !0 }), () => _.removeEventListener("keydown", ae, { capture: !0 });
    }, [_, W, ae]), y.useEffect(() => {
      if (x)
        return r && (h.layersWithOutsidePointerEventsDisabled.size === 0 && (wy = _.body.style.pointerEvents, _.body.style.pointerEvents = "none"), h.layersWithOutsidePointerEventsDisabled.add(x)), h.layers.add(x), Md(), () => {
          r && (h.layersWithOutsidePointerEventsDisabled.delete(x), h.layersWithOutsidePointerEventsDisabled.size === 0 && (_.body.style.pointerEvents = wy));
        };
    }, [x, _, r, h]), y.useEffect(() => () => {
      x && (h.layers.delete(x), h.layersWithOutsidePointerEventsDisabled.delete(x), Md());
    }, [x, h]), y.useEffect(() => {
      const ie = /* @__PURE__ */ ct(() => E({}), "handleUpdate");
      return document.addEventListener(Dd, ie), () => document.removeEventListener(Dd, ie);
    }, []), /* @__PURE__ */ S.jsx(
      We.div,
      {
        ...C,
        ref: R,
        style: {
          pointerEvents: N ? H ? "auto" : "none" : void 0,
          ...a.style
        },
        onFocusCapture: Pe(a.onFocusCapture, K.onFocusCapture),
        onBlurCapture: Pe(a.onBlurCapture, K.onBlurCapture),
        onPointerDownCapture: Pe(
          a.onPointerDownCapture,
          Y.onPointerDownCapture
        )
      }
    );
  }, "DismissableLayer")
), _y = /* @__PURE__ */ ct(() => {
}, "NOOP_CLICK_LISTENER_FOR_IOS_SAFARI_TAPS");
function K0() {
  const n = y.useContext(Z0), [a, o] = y.useState(null);
  return y.useEffect(() => {
    if (a)
      return n.dismissableSurfaces.add(a), a.addEventListener("click", _y), () => {
        n.dismissableSurfaces.delete(a), a.removeEventListener("click", _y);
      };
  }, [a, n.dismissableSurfaces]), o;
}
ct(K0, "useDismissableLayerSurface");
var U_ = /* @__PURE__ */ ct(() => !0, "IS_TRUE");
function J0(n, a) {
  const {
    ownerDocument: o = globalThis == null ? void 0 : globalThis.document,
    deferPointerDownOutside: r = !1,
    isDeferredPointerDownOutsideRef: s,
    dismissableSurfaces: f,
    shouldHandlePointerDownOutside: d = U_
  } = a, p = In(n), m = y.useRef(!1), v = y.useRef(!1), C = y.useRef(/* @__PURE__ */ new Map()), h = y.useRef((x) => {
  });
  return y.useEffect(() => {
    let x = !0;
    const w = /* @__PURE__ */ new Set();
    function _() {
      v.current = !1, s.current = !1, C.current.clear();
    }
    ct(_, "resetOutsideInteraction");
    function E() {
      return Array.from(C.current.values()).some(Boolean);
    }
    ct(E, "isOutsideInteractionIntercepted");
    function R(N) {
      if (!v.current)
        return;
      const H = N.target;
      if (H instanceof Node && [...f].some((Y) => Y.contains(H)) || C.current.set(N.type, !0), N.type === "click") {
        const Y = window.setTimeout(() => {
          w.delete(Y), v.current && h.current(N);
        }, 0);
        w.add(Y);
      }
    }
    ct(R, "handleInteractionCapture");
    function O(N) {
      v.current && C.current.set(N.type, !1);
    }
    ct(O, "handleInteractionBubble");
    const V = /* @__PURE__ */ ct((N) => {
      if (N.target && !m.current) {
        let H = function() {
          o.removeEventListener("click", h.current);
          const Y = E();
          _(), Y || og(
            z_,
            p,
            I,
            { discrete: !0 }
          );
        };
        if (ct(H, "handleAndDispatchPointerDownOutsideEvent"), !d(N.target)) {
          o.removeEventListener("click", h.current), _(), m.current = !1;
          return;
        }
        const I = { originalEvent: N };
        v.current = !0, s.current = r && N.button === 0, C.current.clear(), !r || N.button !== 0 ? H() : (o.removeEventListener("click", h.current), h.current = (Y) => {
          if (Y.isTrusted) {
            H();
            return;
          }
          queueMicrotask(() => {
            x && v.current && H();
          });
        }, o.addEventListener("click", h.current, { once: !0 }));
      } else
        o.removeEventListener("click", h.current), _();
      m.current = !1;
    }, "handlePointerDown"), z = [
      "pointerup",
      "mousedown",
      "mouseup",
      "touchstart",
      "touchend",
      "click"
    ];
    for (const N of z)
      o.addEventListener(N, R, !0), o.addEventListener(N, O);
    const M = window.setTimeout(() => {
      w.delete(M), o.addEventListener("pointerdown", V);
    }, 0);
    return w.add(M), () => {
      x = !1, _();
      for (const N of w)
        window.clearTimeout(N);
      o.removeEventListener("pointerdown", V), o.removeEventListener("click", h.current);
      for (const N of z)
        o.removeEventListener(N, R, !0), o.removeEventListener(N, O);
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
ct(J0, "usePointerDownOutside");
function W0(n, a = globalThis == null ? void 0 : globalThis.document) {
  const o = In(n), r = y.useRef(!1);
  return y.useEffect(() => {
    const s = /* @__PURE__ */ ct((f) => {
      f.target && !r.current && og(j_, o, { originalEvent: f }, {
        discrete: !1
      });
    }, "handleFocus");
    return a.addEventListener("focusin", s), () => a.removeEventListener("focusin", s);
  }, [a, o]), {
    onFocusCapture: /* @__PURE__ */ ct(() => r.current = !0, "onFocusCapture"),
    onBlurCapture: /* @__PURE__ */ ct(() => r.current = !1, "onBlurCapture")
  };
}
ct(W0, "useFocusOutside");
function Md() {
  const n = new CustomEvent(Dd);
  document.dispatchEvent(n);
}
ct(Md, "dispatchUpdate");
function og(n, a, o, { discrete: r }) {
  const s = o.originalEvent.target, f = new CustomEvent(n, { bubbles: !1, cancelable: !0, detail: o });
  a && s.addEventListener(n, a, { once: !0 }), r ? X0(s, f) : s.dispatchEvent(f);
}
ct(og, "handleAndDispatchCustomEvent");
var L_ = Object.defineProperty, rt = (n, a) => L_(n, "name", { value: a, configurable: !0 }), ud = "focusScope.autoFocusOnMount", cd = "focusScope.autoFocusOnUnmount", Ey = { bubbles: !1, cancelable: !0 }, rg = /* @__PURE__ */ y.forwardRef(
  /* @__PURE__ */ rt(function(a, o) {
    const {
      loop: r = !1,
      trapped: s = !1,
      branches: f,
      onMountAutoFocus: d,
      onUnmountAutoFocus: p,
      ...m
    } = a, [v, C] = y.useState(null), h = In(d), x = In(p), w = y.useRef(null), _ = Xe(o, C), E = y.useRef(f);
    y.useEffect(() => {
      E.current = f;
    });
    const R = y.useCallback(
      (z) => {
        if (!z)
          return !1;
        if (v != null && v.contains(z))
          return !0;
        const M = E.current;
        return M ? M.some((N) => N.contains(z)) : !1;
      },
      [v]
    ), O = y.useRef({
      paused: !1,
      pause() {
        this.paused = !0;
      },
      resume() {
        this.paused = !1;
      }
    }).current;
    y.useEffect(() => {
      if (!s)
        return;
      function z(I) {
        if (O.paused || !v)
          return;
        const Y = I.target;
        R(Y) ? w.current = Y : rl(w.current, { select: !0 });
      }
      rt(z, "handleFocusIn");
      function M(I) {
        if (O.paused || !v)
          return;
        const Y = I.relatedTarget;
        Y !== null && (R(Y) || rl(w.current, { select: !0 }));
      }
      rt(M, "handleFocusOut");
      function N(I) {
        if (document.activeElement === document.body && !R(w.current)) {
          for (const K of I)
            if (K.removedNodes.length > 0) {
              rl(v);
              return;
            }
        }
      }
      rt(N, "handleMutations"), document.addEventListener("focusin", z), document.addEventListener("focusout", M);
      const H = new MutationObserver(N);
      return v && H.observe(v, { childList: !0, subtree: !0 }), () => {
        document.removeEventListener("focusin", z), document.removeEventListener("focusout", M), H.disconnect();
      };
    }, [s, v, O.paused, R]), y.useEffect(() => {
      if (v) {
        Ry.add(O);
        const z = document.activeElement;
        if (!v.contains(z)) {
          const N = new CustomEvent(ud, Ey);
          v.addEventListener(ud, h), v.dispatchEvent(N), N.defaultPrevented || (nx(rx(sg(v)), { select: !0 }), document.activeElement === z && rl(v));
        }
        return () => {
          v.removeEventListener(ud, h);
          const N = v.ownerDocument, H = CustomEvent;
          setTimeout(() => {
            const I = new H(cd, Ey);
            v.addEventListener(cd, x), v.dispatchEvent(I), I.defaultPrevented || rl(z ?? N.body, { select: !0 }), v.removeEventListener(cd, x), Ry.remove(O);
          }, 0);
        };
      }
    }, [v, h, x, O]);
    const V = y.useCallback(
      (z) => {
        if (!r && !s || O.paused || z.nativeEvent.isComposing || z.keyCode === 229)
          return;
        const M = z.key === "Tab" && !z.altKey && !z.ctrlKey && !z.metaKey, N = document.activeElement;
        if (M && N) {
          const H = z.currentTarget, [I, Y] = lx(H);
          I && Y ? !z.shiftKey && N === Y ? (z.preventDefault(), r && rl(I, { select: !0 })) : z.shiftKey && N === I && (z.preventDefault(), r && rl(Y, { select: !0 })) : N === H && z.preventDefault();
        }
      },
      [r, s, O.paused]
    );
    return /* @__PURE__ */ S.jsx(We.div, { tabIndex: -1, ...m, ref: _, onKeyDown: V });
  }, "FocusScope")
), ex = y.createContext(null);
function ug({ registry: n, children: a }) {
  return n ? /* @__PURE__ */ S.jsx(ex.Provider, { value: n, children: a }) : a;
}
rt(ug, "FocusScopeBranchProvider");
function cg() {
  const [n, a] = y.useState([]), o = y.useMemo(
    () => ({
      add: /* @__PURE__ */ rt((r) => a((s) => s.includes(r) ? s : [...s, r]), "add"),
      remove: /* @__PURE__ */ rt((r) => a((s) => s.filter((f) => f !== r)), "remove")
    }),
    []
  );
  return { nodes: n, registry: o };
}
rt(cg, "useFocusScopeBranchRegistry");
function tx(n) {
  const a = y.useContext(ex);
  y.useEffect(() => {
    if (!(!n || !a))
      return a.add(n), () => a.remove(n);
  }, [n, a]);
}
rt(tx, "useFocusScopeBranch");
function nx(n, { select: a = !1 } = {}) {
  const o = document.activeElement;
  for (const r of n)
    if (rl(r, { select: a }), document.activeElement !== o) return;
}
rt(nx, "focusFirst");
function lx(n) {
  const a = sg(n), o = Nd(a, n), r = Nd(a.reverse(), n);
  return [o, r];
}
rt(lx, "getTabbableEdges");
function sg(n) {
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
rt(sg, "getTabbableCandidates");
function Nd(n, a) {
  const o = typeof a.checkVisibility == "function" && a.checkVisibility({ checkVisibilityCSS: !0 });
  for (const r of n)
    if (!(o ? !r.checkVisibility({ checkVisibilityCSS: !0 }) : ix(r, { upTo: a })))
      return r;
}
rt(Nd, "findVisible");
function ix(n, { upTo: a }) {
  if (getComputedStyle(n).visibility === "hidden") return !0;
  for (; n; ) {
    if (a !== void 0 && n === a) return !1;
    if (getComputedStyle(n).display === "none") return !0;
    n = n.parentElement;
  }
  return !1;
}
rt(ix, "isHidden");
function ax(n) {
  return n.tagName === "INPUT" && typeof n.select == "function";
}
rt(ax, "isSelectableInput");
function rl(n, { select: a = !1 } = {}) {
  if (n && n.focus) {
    const r = (n.ownerDocument ?? document).activeElement;
    n.focus({ preventScroll: !0 }), n !== r && ax(n) && a && n.select();
  }
}
rt(rl, "focus");
var Ry = ox();
function ox() {
  let n = [];
  return {
    add(a) {
      const o = n[0];
      a !== o && (o == null || o.pause()), n = zd(n, a), n.unshift(a);
    },
    remove(a) {
      var o;
      n = zd(n, a), (o = n[0]) == null || o.resume();
    }
  };
}
rt(ox, "createFocusScopesStack");
function zd(n, a) {
  const o = [...n], r = o.indexOf(a);
  return r !== -1 && o.splice(r, 1), o;
}
rt(zd, "arrayRemove");
function rx(n) {
  return n.filter((a) => a.tagName !== "A");
}
rt(rx, "removeLinks");
var H_ = Object.defineProperty, V_ = (n, a) => H_(n, "name", { value: a, configurable: !0 }), fg = /* @__PURE__ */ y.forwardRef(
  /* @__PURE__ */ V_(function(a, o) {
    var m;
    const { container: r, ...s } = a, [f, d] = y.useState(!1);
    nt(() => d(!0), []);
    const p = r || f && ((m = globalThis == null ? void 0 : globalThis.document) == null ? void 0 : m.body);
    return p ? La.createPortal(/* @__PURE__ */ S.jsx(We.div, { ...s, ref: o }), p) : null;
  }, "Portal")
), I_ = Object.defineProperty, dg = (n, a) => I_(n, "name", { value: a, configurable: !0 }), Tu = 0, jn = null;
function B_(n) {
  return Fo(), n.children;
}
dg(B_, "FocusGuards");
function Fo() {
  y.useEffect(() => {
    jn || (jn = { start: jd(), end: jd() });
    const { start: n, end: a } = jn;
    return document.body.firstElementChild !== n && document.body.insertAdjacentElement("afterbegin", n), document.body.lastElementChild !== a && document.body.insertAdjacentElement("beforeend", a), Tu++, () => {
      Tu === 1 && (jn == null || jn.start.remove(), jn == null || jn.end.remove(), jn = null), Tu = Math.max(0, Tu - 1);
    };
  }, []);
}
dg(Fo, "useFocusGuards");
function jd() {
  const n = document.createElement("span");
  return n.setAttribute("data-radix-focus-guard", ""), n.tabIndex = 0, n.style.outline = "none", n.style.opacity = "0", n.style.position = "fixed", n.style.pointerEvents = "none", n;
}
dg(jd, "createFocusGuard");
var Un = function() {
  return Un = Object.assign || function(a) {
    for (var o, r = 1, s = arguments.length; r < s; r++) {
      o = arguments[r];
      for (var f in o) Object.prototype.hasOwnProperty.call(o, f) && (a[f] = o[f]);
    }
    return a;
  }, Un.apply(this, arguments);
};
function ux(n, a) {
  var o = {};
  for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && a.indexOf(r) < 0 && (o[r] = n[r]);
  if (n != null && typeof Object.getOwnPropertySymbols == "function")
    for (var s = 0, r = Object.getOwnPropertySymbols(n); s < r.length; s++)
      a.indexOf(r[s]) < 0 && Object.prototype.propertyIsEnumerable.call(n, r[s]) && (o[r[s]] = n[r[s]]);
  return o;
}
function P_(n, a, o) {
  if (o || arguments.length === 2) for (var r = 0, s = a.length, f; r < s; r++)
    (f || !(r in a)) && (f || (f = Array.prototype.slice.call(a, 0, r)), f[r] = a[r]);
  return n.concat(f || Array.prototype.slice.call(a));
}
var Uu = "right-scroll-bar-position", Lu = "width-before-scroll-bar", q_ = "with-scroll-bars-hidden", G_ = "--removed-body-scroll-bar-size";
function sd(n, a) {
  return typeof n == "function" ? n(a) : n && (n.current = a), n;
}
function Y_(n, a) {
  var o = y.useState(function() {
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
var k_ = typeof window < "u" ? y.useLayoutEffect : y.useEffect, Ty = /* @__PURE__ */ new WeakMap();
function F_(n, a) {
  var o = Y_(null, function(r) {
    return n.forEach(function(s) {
      return sd(s, r);
    });
  });
  return k_(function() {
    var r = Ty.get(o);
    if (r) {
      var s = new Set(r), f = new Set(n), d = o.current;
      s.forEach(function(p) {
        f.has(p) || sd(p, null);
      }), f.forEach(function(p) {
        s.has(p) || sd(p, d);
      });
    }
    Ty.set(o, n);
  }, [n]), o;
}
function X_(n) {
  return n;
}
function $_(n, a) {
  a === void 0 && (a = X_);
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
function Q_(n) {
  n === void 0 && (n = {});
  var a = $_(null);
  return a.options = Un({ async: !0, ssr: !1 }, n), a;
}
var cx = function(n) {
  var a = n.sideCar, o = ux(n, ["sideCar"]);
  if (!a)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var r = a.read();
  if (!r)
    throw new Error("Sidecar medium not found");
  return y.createElement(r, Un({}, o));
};
cx.isSideCarExport = !0;
function Z_(n, a) {
  return n.useMedium(a), cx;
}
var sx = Q_(), fd = function() {
}, ec = y.forwardRef(function(n, a) {
  var o = y.useRef(null), r = y.useState({
    onScrollCapture: fd,
    onWheelCapture: fd,
    onTouchMoveCapture: fd
  }), s = r[0], f = r[1], d = n.forwardProps, p = n.children, m = n.className, v = n.removeScrollBar, C = n.enabled, h = n.shards, x = n.sideCar, w = n.noRelative, _ = n.noIsolation, E = n.inert, R = n.allowPinchZoom, O = n.as, V = O === void 0 ? "div" : O, z = n.gapMode, M = ux(n, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), N = x, H = F_([o, a]), I = Un(Un({}, M), s);
  return y.createElement(
    y.Fragment,
    null,
    C && y.createElement(N, { sideCar: sx, removeScrollBar: v, shards: h, noRelative: w, noIsolation: _, inert: E, setCallbacks: f, allowPinchZoom: !!R, lockRef: o, gapMode: z }),
    d ? y.cloneElement(y.Children.only(p), Un(Un({}, I), { ref: H })) : y.createElement(V, Un({}, I, { className: m, ref: H }), p)
  );
});
ec.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
ec.classNames = {
  fullWidth: Lu,
  zeroRight: Uu
};
var K_ = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function J_() {
  if (!document)
    return null;
  var n = document.createElement("style");
  n.type = "text/css";
  var a = K_();
  return a && n.setAttribute("nonce", a), n;
}
function W_(n, a) {
  n.styleSheet ? n.styleSheet.cssText = a : n.appendChild(document.createTextNode(a));
}
function eE(n) {
  var a = document.head || document.getElementsByTagName("head")[0];
  a.appendChild(n);
}
var tE = function() {
  var n = 0, a = null;
  return {
    add: function(o) {
      n == 0 && (a = J_()) && (W_(a, o), eE(a)), n++;
    },
    remove: function() {
      n--, !n && a && (a.parentNode && a.parentNode.removeChild(a), a = null);
    }
  };
}, nE = function() {
  var n = tE();
  return function(a, o) {
    y.useEffect(function() {
      return n.add(a), function() {
        n.remove();
      };
    }, [a && o]);
  };
}, fx = function() {
  var n = nE(), a = function(o) {
    var r = o.styles, s = o.dynamic;
    return n(r, s), null;
  };
  return a;
}, lE = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, dd = function(n) {
  return parseInt(n || "", 10) || 0;
}, iE = function(n) {
  var a = window.getComputedStyle(document.body), o = a[n === "padding" ? "paddingLeft" : "marginLeft"], r = a[n === "padding" ? "paddingTop" : "marginTop"], s = a[n === "padding" ? "paddingRight" : "marginRight"];
  return [dd(o), dd(r), dd(s)];
}, aE = function(n) {
  if (n === void 0 && (n = "margin"), typeof window > "u")
    return lE;
  var a = iE(n), o = document.documentElement.clientWidth, r = window.innerWidth;
  return {
    left: a[0],
    top: a[1],
    right: a[2],
    gap: Math.max(0, r - o + a[2] - a[0])
  };
}, oE = fx(), Oa = "data-scroll-locked", rE = function(n, a, o, r) {
  var s = n.left, f = n.top, d = n.right, p = n.gap;
  return o === void 0 && (o = "margin"), `
  .`.concat(q_, ` {
   overflow: hidden `).concat(r, `;
   padding-right: `).concat(p, "px ").concat(r, `;
  }
  body[`).concat(Oa, `] {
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
  
  .`).concat(Uu, ` {
    right: `).concat(p, "px ").concat(r, `;
  }
  
  .`).concat(Lu, ` {
    margin-right: `).concat(p, "px ").concat(r, `;
  }
  
  .`).concat(Uu, " .").concat(Uu, ` {
    right: 0 `).concat(r, `;
  }
  
  .`).concat(Lu, " .").concat(Lu, ` {
    margin-right: 0 `).concat(r, `;
  }
  
  body[`).concat(Oa, `] {
    `).concat(G_, ": ").concat(p, `px;
  }
`);
}, Oy = function() {
  var n = parseInt(document.body.getAttribute(Oa) || "0", 10);
  return isFinite(n) ? n : 0;
}, uE = function() {
  y.useEffect(function() {
    return document.body.setAttribute(Oa, (Oy() + 1).toString()), function() {
      var n = Oy() - 1;
      n <= 0 ? document.body.removeAttribute(Oa) : document.body.setAttribute(Oa, n.toString());
    };
  }, []);
}, cE = function(n) {
  var a = n.noRelative, o = n.noImportant, r = n.gapMode, s = r === void 0 ? "margin" : r;
  uE();
  var f = y.useMemo(function() {
    return aE(s);
  }, [s]);
  return y.createElement(oE, { styles: rE(f, !a, s, o ? "" : "!important") });
}, Ud = !1;
if (typeof window < "u")
  try {
    var Ou = Object.defineProperty({}, "passive", {
      get: function() {
        return Ud = !0, !0;
      }
    });
    window.addEventListener("test", Ou, Ou), window.removeEventListener("test", Ou, Ou);
  } catch {
    Ud = !1;
  }
var _a = Ud ? { passive: !1 } : !1, sE = function(n) {
  return n.tagName === "TEXTAREA";
}, dx = function(n, a) {
  if (!(n instanceof Element))
    return !1;
  var o = window.getComputedStyle(n);
  return (
    // not-not-scrollable
    o[a] !== "hidden" && // contains scroll inside self
    !(o.overflowY === o.overflowX && !sE(n) && o[a] === "visible")
  );
}, fE = function(n) {
  return dx(n, "overflowY");
}, dE = function(n) {
  return dx(n, "overflowX");
}, Ay = function(n, a) {
  var o = a.ownerDocument, r = a;
  do {
    typeof ShadowRoot < "u" && r instanceof ShadowRoot && (r = r.host);
    var s = gx(n, r);
    if (s) {
      var f = px(n, r), d = f[1], p = f[2];
      if (d > p)
        return !0;
    }
    r = r.parentNode;
  } while (r && r !== o.body);
  return !1;
}, gE = function(n) {
  var a = n.scrollTop, o = n.scrollHeight, r = n.clientHeight;
  return [
    a,
    o,
    r
  ];
}, pE = function(n) {
  var a = n.scrollLeft, o = n.scrollWidth, r = n.clientWidth;
  return [
    a,
    o,
    r
  ];
}, gx = function(n, a) {
  return n === "v" ? fE(a) : dE(a);
}, px = function(n, a) {
  return n === "v" ? gE(a) : pE(a);
}, mE = function(n, a) {
  return n === "h" && a === "rtl" ? -1 : 1;
}, hE = function(n, a, o, r, s) {
  var f = mE(n, window.getComputedStyle(a).direction), d = f * r, p = o.target, m = a.contains(p), v = !1, C = d > 0, h = 0, x = 0;
  do {
    if (!p)
      break;
    var w = px(n, p), _ = w[0], E = w[1], R = w[2], O = E - R - f * _;
    (_ || O) && gx(n, p) && (h += O, x += _);
    var V = p.parentNode;
    p = V && V.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? V.host : V;
  } while (
    // portaled content
    !m && p !== document.body || // self content
    m && (a.contains(p) || a === p)
  );
  return (C && Math.abs(h) < 1 || !C && Math.abs(x) < 1) && (v = !0), v;
}, Au = function(n) {
  return "changedTouches" in n ? [n.changedTouches[0].clientX, n.changedTouches[0].clientY] : [0, 0];
}, Dy = function(n) {
  return [n.deltaX, n.deltaY];
}, My = function(n) {
  return n && "current" in n ? n.current : n;
}, vE = function(n, a) {
  return n[0] === a[0] && n[1] === a[1];
}, yE = function(n) {
  return `
  .block-interactivity-`.concat(n, ` {pointer-events: none;}
  .allow-interactivity-`).concat(n, ` {pointer-events: all;}
`);
}, xE = 0, Ea = [];
function bE(n) {
  var a = y.useRef([]), o = y.useRef([0, 0]), r = y.useRef(), s = y.useState(xE++)[0], f = y.useState(fx)[0], d = y.useRef(n);
  y.useEffect(function() {
    d.current = n;
  }, [n]), y.useEffect(function() {
    if (n.inert) {
      document.body.classList.add("block-interactivity-".concat(s));
      var E = P_([n.lockRef.current], (n.shards || []).map(My), !0).filter(Boolean);
      return E.forEach(function(R) {
        return R.classList.add("allow-interactivity-".concat(s));
      }), function() {
        document.body.classList.remove("block-interactivity-".concat(s)), E.forEach(function(R) {
          return R.classList.remove("allow-interactivity-".concat(s));
        });
      };
    }
  }, [n.inert, n.lockRef.current, n.shards]);
  var p = y.useCallback(function(E, R) {
    if ("touches" in E && E.touches.length === 2 || E.type === "wheel" && E.ctrlKey)
      return !d.current.allowPinchZoom;
    var O = Au(E), V = o.current, z = "deltaX" in E ? E.deltaX : V[0] - O[0], M = "deltaY" in E ? E.deltaY : V[1] - O[1], N, H = E.target, I = Math.abs(z) > Math.abs(M) ? "h" : "v";
    if ("touches" in E && I === "h" && H.type === "range")
      return !1;
    var Y = window.getSelection(), K = Y && Y.anchorNode, W = K ? K === H || K.contains(H) : !1;
    if (W)
      return !1;
    var ae = Ay(I, H);
    if (!ae)
      return !0;
    if (ae ? N = I : (N = I === "v" ? "h" : "v", ae = Ay(I, H)), !ae)
      return !1;
    if (!r.current && "changedTouches" in E && (z || M) && (r.current = N), !N)
      return !0;
    var ie = r.current || N;
    return hE(ie, R, E, ie === "h" ? z : M);
  }, []), m = y.useCallback(function(E) {
    var R = E;
    if (!(!Ea.length || Ea[Ea.length - 1] !== f)) {
      var O = "deltaY" in R ? Dy(R) : Au(R), V = a.current.filter(function(N) {
        return N.name === R.type && (N.target === R.target || R.target === N.shadowParent) && vE(N.delta, O);
      })[0];
      if (V && V.should) {
        R.cancelable && R.preventDefault();
        return;
      }
      if (!V) {
        var z = (d.current.shards || []).map(My).filter(Boolean).filter(function(N) {
          return N.contains(R.target);
        }), M = z.length > 0 ? p(R, z[0]) : !d.current.noIsolation;
        M && R.cancelable && R.preventDefault();
      }
    }
  }, []), v = y.useCallback(function(E, R, O, V) {
    var z = { name: E, delta: R, target: O, should: V, shadowParent: SE(O) };
    a.current.push(z), setTimeout(function() {
      a.current = a.current.filter(function(M) {
        return M !== z;
      });
    }, 1);
  }, []), C = y.useCallback(function(E) {
    o.current = Au(E), r.current = void 0;
  }, []), h = y.useCallback(function(E) {
    v(E.type, Dy(E), E.target, p(E, n.lockRef.current));
  }, []), x = y.useCallback(function(E) {
    v(E.type, Au(E), E.target, p(E, n.lockRef.current));
  }, []);
  y.useEffect(function() {
    return Ea.push(f), n.setCallbacks({
      onScrollCapture: h,
      onWheelCapture: h,
      onTouchMoveCapture: x
    }), document.addEventListener("wheel", m, _a), document.addEventListener("touchmove", m, _a), document.addEventListener("touchstart", C, _a), function() {
      Ea = Ea.filter(function(E) {
        return E !== f;
      }), document.removeEventListener("wheel", m, _a), document.removeEventListener("touchmove", m, _a), document.removeEventListener("touchstart", C, _a);
    };
  }, []);
  var w = n.removeScrollBar, _ = n.inert;
  return y.createElement(
    y.Fragment,
    null,
    _ ? y.createElement(f, { styles: yE(s) }) : null,
    w ? y.createElement(cE, { noRelative: n.noRelative, gapMode: n.gapMode }) : null
  );
}
function SE(n) {
  for (var a = null; n !== null; )
    n instanceof ShadowRoot && (a = n.host, n = n.host), n = n.parentNode;
  return a;
}
const CE = Z_(sx, bE);
var tc = y.forwardRef(function(n, a) {
  return y.createElement(ec, Un({}, n, { ref: a, sideCar: CE }));
});
tc.classNames = ec.classNames;
var wE = Object.defineProperty, ml = (n, a) => wE(n, "name", { value: a, configurable: !0 }), Ho = /* @__PURE__ */ new WeakMap(), Du = /* @__PURE__ */ new WeakMap(), gd = 0, pd = /* @__PURE__ */ new Map(), _E = /* @__PURE__ */ new Set([
  //
  "link",
  "meta",
  "noscript",
  "script",
  "style",
  "template"
]), EE = "[aria-live], [data-radix-aria-hidden-exclude]", Ld = "radix-aria-hidden-exclude-mount", Hd = "radix-aria-hidden-exclude-unmount";
function RE(n) {
  n.dispatchEvent(new Event(Ld, { bubbles: !0, composed: !0 }));
}
ml(RE, "notifyExcludedElementMounted");
function TE(n) {
  n.dispatchEvent(
    new Event(Hd, { bubbles: !0, composed: !0 })
  );
}
ml(TE, "notifyExcludedElementUnmounting");
function gg(n) {
  return n && (n.host || gg(n.parentNode));
}
ml(gg, "unwrapHost");
function mx(n, a) {
  const o = /* @__PURE__ */ new Set();
  for (const r of a)
    if (n.contains(r))
      o.add(r);
    else {
      const s = gg(r);
      s && n.contains(s) && o.add(s);
    }
  return o;
}
ml(mx, "correctTargets");
function pg(n, a, o, r) {
  const s = mx(a, n), f = pd.get(o) ?? /* @__PURE__ */ new WeakMap();
  pd.set(o, f);
  const d = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new WeakSet(), m = new Set(s);
  for (const N of a.querySelectorAll(EE))
    m.add(N);
  let v = /* @__PURE__ */ new Set(), C = /* @__PURE__ */ new Set(), h = !1;
  return x(a, m), gd++, a.addEventListener(Ld, O), a.addEventListener(Hd, V), () => {
    h = !0, a.removeEventListener(Ld, O), a.removeEventListener(Hd, V);
    for (const N of d)
      _(N);
    gd--, gd || (Ho = /* @__PURE__ */ new WeakMap(), Du = /* @__PURE__ */ new WeakMap(), pd.clear());
  };
  function x(N, H) {
    v = /* @__PURE__ */ new Set(), C = new Set(m);
    for (const I of H)
      z(I);
    M(N), v.clear(), C.clear();
  }
  function w(N) {
    const H = N.getAttribute(r), I = r === "inert" ? H !== null : H !== null && H !== "false", Y = (Ho.get(N) || 0) + 1, K = (f.get(N) || 0) + 1;
    Ho.set(N, Y), f.set(N, K), d.add(N), Y === 1 && I && Du.set(N, !0), K === 1 && N.setAttribute(o, "true"), I || N.setAttribute(r, "true");
  }
  function _(N) {
    const H = Ho.get(N) - 1, I = f.get(N) - 1;
    Ho.set(N, H), f.set(N, I), d.delete(N), H || (Du.has(N) || N.removeAttribute(r), Du.delete(N)), I || N.removeAttribute(o);
  }
  function E(N) {
    for (const H of m)
      if (N.contains(H))
        return !0;
    return !1;
  }
  function R(N) {
    for (const H of m)
      if (H.contains(N))
        return !0;
    return !1;
  }
  function O(N) {
    const H = N.target;
    let I = null, Y = !1, K = H;
    for (; K && K !== a; ) {
      if (d.has(K)) {
        I = K;
        break;
      }
      p.has(K) && (Y = !0), K = K.parentElement;
    }
    I ? (m.add(H), _(I), x(I, [H])) : Y && m.add(H);
  }
  function V(N) {
    const H = N.target;
    if (!m.has(H))
      return;
    const I = [];
    let Y = H.parentElement;
    for (; Y && Y !== a; )
      I.push(Y), Y = Y.parentElement;
    queueMicrotask(() => {
      if (h || H.isConnected)
        return;
      m.delete(H);
      let K = null;
      for (const W of I)
        if (W.isConnected) {
          if (E(W) || R(W))
            break;
          p.has(W) && (K = W);
        }
      if (K) {
        for (const W of d)
          K.contains(W) && _(W);
        w(K);
      }
    });
  }
  function z(N) {
    !N || v.has(N) || (v.add(N), z(N.parentNode));
  }
  function M(N) {
    if (!(!N || C.has(N))) {
      p.add(N);
      for (const H of N.children)
        if (!_E.has(H.localName))
          if (v.has(H))
            M(H);
          else
            try {
              w(H);
            } catch {
            }
    }
  }
}
ml(pg, "applyAttributeToOthers");
function Xo(n, a, o = "data-aria-hidden") {
  return pg(n, a, o, "aria-hidden");
}
ml(Xo, "hideOthers");
function hx(n, a, o = "data-inert-ed") {
  return pg(n, a, o, "inert");
}
ml(hx, "inertOthers");
function vx() {
  return typeof HTMLElement < "u" && HTMLElement.prototype.hasOwnProperty("inert");
}
ml(vx, "supportsInert");
function OE(n, a, o = "data-suppressed") {
  return (vx() ? hx : Xo)(n, a, o);
}
ml(OE, "suppressOthers");
var AE = Object.defineProperty, It = (n, a) => AE(n, "name", { value: a, configurable: !0 }), mg = "Dialog", [yx, M2] = /* @__PURE__ */ ei(mg), [DE, Gn] = yx(mg), ME = /* @__PURE__ */ It((n) => {
  const {
    __scopeDialog: a,
    children: o,
    open: r,
    defaultOpen: s,
    onOpenChange: f,
    modal: d = !0
  } = n, p = y.useRef(null), m = y.useRef(null), { nodes: v, registry: C } = cg(), [h, x] = Na({
    prop: r,
    defaultProp: s ?? !1,
    onChange: f,
    caller: mg
  }), w = ul(), _ = ul(), [E, R] = y.useState(w), [O, V] = y.useState(_), [z, M] = y.useState(() => /* @__PURE__ */ new Set()), [N, H] = y.useState(0);
  return /* @__PURE__ */ S.jsx(
    DE,
    {
      scope: a,
      triggerRef: p,
      contentRef: m,
      contentId: O || _,
      setContentId: V,
      titleId: E || w,
      setTitleId: R,
      descriptionIds: z,
      setDescriptionIds: M,
      titlePresent: N > 0,
      descriptionPresent: z.size > 0,
      setTitleCount: H,
      open: h,
      onOpenChange: x,
      onOpenToggle: y.useCallback(() => x((I) => !I), [x]),
      modal: d,
      branchNodes: v,
      branchRegistry: C,
      children: o
    }
  );
}, "Dialog"), xx = "DialogPortal", [NE, bx] = yx(xx, {
  forceMount: void 0
}), zE = /* @__PURE__ */ It((n) => {
  const { __scopeDialog: a, forceMount: o, children: r, container: s } = n, f = Gn(xx, a);
  return /* @__PURE__ */ S.jsx(NE, { scope: a, forceMount: o, children: y.Children.map(r, (d) => /* @__PURE__ */ S.jsx(Ni, { present: o || f.open, children: /* @__PURE__ */ S.jsx(fg, { asChild: !0, container: s, children: d }) })) });
}, "DialogPortal"), Vd = "DialogOverlay", jE = /* @__PURE__ */ y.forwardRef(
  /* @__PURE__ */ It(function(a, o) {
    const r = bx(Vd, a.__scopeDialog), { forceMount: s = r.forceMount, ...f } = a, d = Gn(Vd, a.__scopeDialog);
    return d.modal ? /* @__PURE__ */ S.jsx(Ni, { present: s || d.open, children: /* @__PURE__ */ S.jsx(LE, { ...f, ref: o }) }) : null;
  }, "DialogOverlay")
), UE = /* @__PURE__ */ dl("DialogOverlay.RemoveScroll"), LE = /* @__PURE__ */ y.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ It(function(a, o) {
    const { __scopeDialog: r, ...s } = a, f = Gn(Vd, r), d = K0(), p = Xe(o, d);
    return (
      // Make sure `Content` is scrollable even when it doesn't live inside
      // `RemoveScroll` (eg. when `Overlay` and `Content` are siblings). Nested
      // layers are registered as branches and added as shards so they remain
      // scrollable too. See https://github.com/radix-ui/primitives/issues/3423
      /* @__PURE__ */ S.jsx(
        tc,
        {
          as: UE,
          allowPinchZoom: !0,
          shards: y.useMemo(
            () => [f.contentRef, ...f.branchNodes.map((m) => ({ current: m }))],
            [f.contentRef, f.branchNodes]
          ),
          children: /* @__PURE__ */ S.jsx(
            We.div,
            {
              "data-state": hg(f.open),
              ...s,
              ref: p,
              style: { pointerEvents: "auto", ...s.style }
            }
          )
        }
      )
    );
  }, "DialogOverlayImpl")
), Po = "DialogContent", HE = /* @__PURE__ */ y.forwardRef(
  /* @__PURE__ */ It(function(a, o) {
    const r = bx(Po, a.__scopeDialog), { forceMount: s = r.forceMount, ...f } = a, d = Gn(Po, a.__scopeDialog);
    return /* @__PURE__ */ S.jsx(Ni, { present: s || d.open, children: d.modal ? /* @__PURE__ */ S.jsx(VE, { ...f, ref: o }) : /* @__PURE__ */ S.jsx(IE, { ...f, ref: o }) });
  }, "DialogContent")
), VE = /* @__PURE__ */ y.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ It(function(a, o) {
    const r = Gn(Po, a.__scopeDialog), s = y.useRef(null), f = Xe(o, r.contentRef, s);
    return y.useEffect(() => {
      const d = s.current;
      if (d) {
        const p = d.ownerDocument;
        return Xo(/* @__PURE__ */ new Set([d]), p.body);
      }
    }, []), /* @__PURE__ */ S.jsx(
      Sx,
      {
        ...a,
        ref: f,
        trapFocus: r.open,
        disableOutsidePointerEvents: r.open,
        onCloseAutoFocus: Pe(a.onCloseAutoFocus, (d) => {
          var p;
          d.preventDefault(), (p = r.triggerRef.current) == null || p.focus();
        }),
        onPointerDownOutside: Pe(a.onPointerDownOutside, (d) => {
          const p = d.detail.originalEvent, m = p.button === 0 && p.ctrlKey === !0;
          (p.button === 2 || m) && d.preventDefault();
        }),
        onFocusOutside: Pe(
          a.onFocusOutside,
          (d) => d.preventDefault()
        )
      }
    );
  }, "DialogContentModal")
), IE = /* @__PURE__ */ y.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ It(function(a, o) {
    const r = Gn(Po, a.__scopeDialog), s = y.useRef(!1), f = y.useRef(!1);
    return /* @__PURE__ */ S.jsx(
      Sx,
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
), Sx = /* @__PURE__ */ y.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ It(function(a, o) {
    const {
      __scopeDialog: r,
      trapFocus: s,
      onOpenAutoFocus: f,
      onCloseAutoFocus: d,
      "aria-describedby": p,
      children: m,
      id: v,
      ...C
    } = a, h = Gn(Po, r);
    Fo();
    const { setContentId: x } = h;
    return nt(() => (x(nc(v) || void 0), () => x(void 0)), [v, x]), /* @__PURE__ */ S.jsx(ug, { registry: h.branchRegistry, children: /* @__PURE__ */ S.jsx(
      rg,
      {
        asChild: !0,
        loop: !0,
        trapped: s,
        branches: h.branchNodes,
        onMountAutoFocus: f,
        onUnmountAutoFocus: d,
        children: /* @__PURE__ */ S.jsx(
          ag,
          {
            role: "dialog",
            id: h.contentId,
            "aria-labelledby": h.titlePresent ? h.titleId : void 0,
            "aria-describedby": h.descriptionPresent ? Cx(p, ...h.descriptionIds) : p,
            "data-state": hg(h.open),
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
), BE = /* @__PURE__ */ y.forwardRef(
  /* @__PURE__ */ It(function(a, o) {
    const { __scopeDialog: r, id: s, ...f } = a, d = Gn("DialogTitle", r), { setTitleCount: p, setTitleId: m } = d;
    return nt(() => (p((v) => v + 1), () => p((v) => v - 1)), [p]), nt(() => (m(nc(s) || void 0), () => m(void 0)), [s, m]), /* @__PURE__ */ S.jsx(We.h2, { id: d.titleId, ...f, ref: o });
  }, "DialogTitle")
), PE = /* @__PURE__ */ y.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ It(function(a, o) {
    const { __scopeDialog: r, id: s, ...f } = a, d = Gn("DialogDescription", r), { setDescriptionIds: p } = d, m = ul(), v = nc(s) || m;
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
    }), [p, v]), /* @__PURE__ */ S.jsx(We.p, { id: v, ...f, ref: o });
  }, "DialogDescription")
), qE = "DialogClose", GE = /* @__PURE__ */ y.forwardRef(
  /* @__PURE__ */ It(function(a, o) {
    const { __scopeDialog: r, ...s } = a, f = Gn(qE, r);
    return /* @__PURE__ */ S.jsx(
      We.button,
      {
        type: "button",
        ...s,
        ref: o,
        onClick: Pe(a.onClick, () => f.onOpenChange(!1))
      }
    );
  }, "DialogClose")
);
function Cx(...n) {
  const a = /* @__PURE__ */ new Set();
  for (const o of n)
    if (typeof o == "string")
      for (const r of o.trim().split(/\s+/))
        r && a.add(r);
  return a.size > 0 ? Array.from(a).join(" ") : void 0;
}
It(Cx, "concatAriaDescribedby");
function hg(n) {
  return n ? "open" : "closed";
}
It(hg, "getState");
function nc(n) {
  return typeof n == "number" ? String(n) : n;
}
It(nc, "toValidId");
const YE = ["top", "right", "bottom", "left"], Zl = Math.min, cl = Math.max, Pu = Math.round, Mu = Math.floor, sl = (n) => ({
  x: n,
  y: n
}), kE = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function wx(n, a, o) {
  return cl(n, Zl(a, o));
}
function pl(n, a) {
  return typeof n == "function" ? n(a) : n;
}
function Kl(n) {
  return n.split("-")[0];
}
function Ha(n) {
  return n.split("-")[1];
}
function vg(n) {
  return n === "x" ? "y" : "x";
}
function yg(n) {
  return n === "y" ? "height" : "width";
}
function Ln(n) {
  const a = n[0];
  return a === "t" || a === "b" ? "y" : "x";
}
function xg(n) {
  return vg(Ln(n));
}
function FE(n, a, o) {
  o === void 0 && (o = !1);
  const r = Ha(n), s = xg(n), f = yg(s);
  let d = s === "x" ? r === (o ? "end" : "start") ? "right" : "left" : r === "start" ? "bottom" : "top";
  return a.reference[f] > a.floating[f] && (d = qu(d)), [d, qu(d)];
}
function XE(n) {
  const a = qu(n);
  return [Id(n), a, Id(a)];
}
function Id(n) {
  return n.includes("start") ? n.replace("start", "end") : n.replace("end", "start");
}
const Ny = ["left", "right"], zy = ["right", "left"], $E = ["top", "bottom"], QE = ["bottom", "top"];
function ZE(n, a, o) {
  switch (n) {
    case "top":
    case "bottom":
      return o ? a ? zy : Ny : a ? Ny : zy;
    case "left":
    case "right":
      return a ? $E : QE;
    default:
      return [];
  }
}
function KE(n, a, o, r) {
  const s = Ha(n);
  let f = ZE(Kl(n), o === "start", r);
  return s && (f = f.map((d) => d + "-" + s), a && (f = f.concat(f.map(Id)))), f;
}
function qu(n) {
  const a = Kl(n);
  return kE[a] + n.slice(a.length);
}
function JE(n) {
  var a, o, r, s;
  return {
    top: (a = n.top) != null ? a : 0,
    right: (o = n.right) != null ? o : 0,
    bottom: (r = n.bottom) != null ? r : 0,
    left: (s = n.left) != null ? s : 0
  };
}
function _x(n) {
  return typeof n != "number" ? JE(n) : {
    top: n,
    right: n,
    bottom: n,
    left: n
  };
}
function Gu(n) {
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
function jy(n, a, o) {
  let {
    reference: r,
    floating: s
  } = n;
  const f = Ln(a), d = xg(a), p = yg(d), m = Kl(a), v = f === "y", C = r.x + r.width / 2 - s.width / 2, h = r.y + r.height / 2 - s.height / 2, x = r[p] / 2 - s[p] / 2;
  let w;
  switch (m) {
    case "top":
      w = {
        x: C,
        y: r.y - s.height
      };
      break;
    case "bottom":
      w = {
        x: C,
        y: r.y + r.height
      };
      break;
    case "right":
      w = {
        x: r.x + r.width,
        y: h
      };
      break;
    case "left":
      w = {
        x: r.x - s.width,
        y: h
      };
      break;
    default:
      w = {
        x: r.x,
        y: r.y
      };
  }
  const _ = Ha(a);
  return _ && (w[d] += x * (_ === "end" ? 1 : -1) * (o && v ? -1 : 1)), w;
}
async function WE(n, a) {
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
    altBoundary: x = !1,
    padding: w = 0
  } = pl(a, n), _ = _x(w), R = p[x ? h === "floating" ? "reference" : "floating" : h], O = Gu(await f.getClippingRect({
    element: (o = await (f.isElement == null ? void 0 : f.isElement(R))) == null || o ? R : R.contextElement || await (f.getDocumentElement == null ? void 0 : f.getDocumentElement(p.floating)),
    boundary: v,
    rootBoundary: C,
    strategy: m
  })), V = h === "floating" ? {
    x: r,
    y: s,
    width: d.floating.width,
    height: d.floating.height
  } : d.reference, z = await (f.getOffsetParent == null ? void 0 : f.getOffsetParent(p.floating)), M = await (f.isElement == null ? void 0 : f.isElement(z)) && await (f.getScale == null ? void 0 : f.getScale(z)) || {
    x: 1,
    y: 1
  }, N = Gu(f.convertOffsetParentRelativeRectToViewportRelativeRect ? await f.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: p,
    rect: V,
    offsetParent: z,
    strategy: m
  }) : V);
  return {
    top: (O.top - N.top + _.top) / M.y,
    bottom: (N.bottom - O.bottom + _.bottom) / M.y,
    left: (O.left - N.left + _.left) / M.x,
    right: (N.right - O.right + _.right) / M.x
  };
}
const eR = 50, tR = async (n, a, o) => {
  const {
    placement: r = "bottom",
    strategy: s = "absolute",
    middleware: f = [],
    platform: d
  } = o, p = d.detectOverflow ? d : {
    ...d,
    detectOverflow: WE
  }, m = await (d.isRTL == null ? void 0 : d.isRTL(a));
  let v = await d.getElementRects({
    reference: n,
    floating: a,
    strategy: s
  }), {
    x: C,
    y: h
  } = jy(v, r, m), x = r, w = 0;
  const _ = {};
  for (let E = 0; E < f.length; E++) {
    const R = f[E];
    if (!R)
      continue;
    const {
      name: O,
      fn: V
    } = R, {
      x: z,
      y: M,
      data: N,
      reset: H
    } = await V({
      x: C,
      y: h,
      initialPlacement: r,
      placement: x,
      strategy: s,
      middlewareData: _,
      rects: v,
      platform: p,
      elements: {
        reference: n,
        floating: a
      }
    });
    C = z ?? C, h = M ?? h, _[O] = {
      ..._[O],
      ...N
    }, H && w < eR && (w++, typeof H == "object" && (H.placement && (x = H.placement), H.rects && (v = H.rects === !0 ? await d.getElementRects({
      reference: n,
      floating: a,
      strategy: s
    }) : H.rects), {
      x: C,
      y: h
    } = jy(v, x, m)), E = -1);
  }
  return {
    x: C,
    y: h,
    placement: x,
    strategy: s,
    middlewareData: _
  };
}, nR = (n) => ({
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
    } = pl(n, a) || {};
    if (v == null)
      return {};
    const h = _x(C), x = {
      x: o,
      y: r
    }, w = xg(s), _ = yg(w), E = await d.getDimensions(v), R = w === "y", O = R ? "top" : "left", V = R ? "bottom" : "right", z = R ? "clientHeight" : "clientWidth", M = f.reference[_] + f.reference[w] - x[w] - f.floating[_], N = x[w] - f.reference[w], H = await (d.getOffsetParent == null ? void 0 : d.getOffsetParent(v));
    let I = H ? H[z] : 0;
    (!I || !await (d.isElement == null ? void 0 : d.isElement(H))) && (I = p.floating[z] || f.floating[_]);
    const Y = M / 2 - N / 2, K = I / 2 - E[_] / 2 - 1, W = Zl(h[O], K), ae = Zl(h[V], K), ie = I - E[_] - ae, fe = I / 2 - E[_] / 2 + Y, de = wx(W, fe, ie), pe = !m.arrow && Ha(s) != null && fe !== de && f.reference[_] / 2 - (fe < W ? W : ae) - E[_] / 2 < 0, X = pe ? fe < W ? fe - W : fe - ie : 0;
    return {
      [w]: x[w] + X,
      data: {
        [w]: de,
        centerOffset: fe - de - X,
        ...pe && {
          alignmentOffset: X
        }
      },
      reset: pe
    };
  }
}), lR = function(n) {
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
        fallbackPlacements: x,
        fallbackStrategy: w = "bestFit",
        fallbackAxisSideDirection: _ = "none",
        flipAlignment: E = !0,
        ...R
      } = pl(n, a);
      if ((o = f.arrow) != null && o.alignmentOffset)
        return {};
      const O = Kl(s), V = Ln(p), z = Kl(p) === p, M = await (m.isRTL == null ? void 0 : m.isRTL(v.floating)), N = x || (z || !E ? [qu(p)] : XE(p)), H = _ !== "none";
      !x && H && N.push(...KE(p, E, _, M));
      const I = [p, ...N], Y = await m.detectOverflow(a, R), K = [];
      let W = ((r = f.flip) == null ? void 0 : r.overflows) || [];
      if (C && K.push(Y[O]), h) {
        const de = FE(s, d, M);
        K.push(Y[de[0]], Y[de[1]]);
      }
      if (W = [...W, {
        placement: s,
        overflows: K
      }], !K.every((de) => de <= 0)) {
        var ae, ie;
        const de = (((ae = f.flip) == null ? void 0 : ae.index) || 0) + 1, pe = I[de];
        if (pe && (!(h === "alignment" ? V !== Ln(pe) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        W.every((Z) => Ln(Z.placement) === V ? Z.overflows[0] > 0 : !0)))
          return {
            data: {
              index: de,
              overflows: W
            },
            reset: {
              placement: pe
            }
          };
        let X = (ie = W.filter((J) => J.overflows[0] <= 0).sort((J, Z) => J.overflows[1] - Z.overflows[1])[0]) == null ? void 0 : ie.placement;
        if (!X)
          switch (w) {
            case "bestFit": {
              var fe;
              const J = (fe = W.filter((Z) => {
                if (H) {
                  const oe = Ln(Z.placement);
                  return oe === V || // Create a bias to the `y` side axis due to horizontal
                  // reading directions favoring greater width.
                  oe === "y";
                }
                return !0;
              }).map((Z) => [Z.placement, Z.overflows.filter((oe) => oe > 0).reduce((oe, $) => oe + $, 0)]).sort((Z, oe) => Z[1] - oe[1])[0]) == null ? void 0 : fe[0];
              J && (X = J);
              break;
            }
            case "initialPlacement":
              X = p;
              break;
          }
        if (s !== X)
          return {
            reset: {
              placement: X
            }
          };
      }
      return {};
    }
  };
};
function Uy(n, a) {
  return {
    top: n.top - a.height,
    right: n.right - a.width,
    bottom: n.bottom - a.height,
    left: n.left - a.width
  };
}
function Ly(n) {
  return YE.some((a) => n[a] >= 0);
}
const iR = function(n) {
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
      } = pl(n, a);
      switch (s) {
        case "referenceHidden": {
          const d = await r.detectOverflow(a, {
            ...f,
            elementContext: "reference"
          }), p = Uy(d, o.reference);
          return {
            data: {
              referenceHiddenOffsets: p,
              referenceHidden: Ly(p)
            }
          };
        }
        case "escaped": {
          const d = await r.detectOverflow(a, {
            ...f,
            altBoundary: !0
          }), p = Uy(d, o.floating);
          return {
            data: {
              escapedOffsets: p,
              escaped: Ly(p)
            }
          };
        }
        default:
          return {};
      }
    }
  };
}, Ex = /* @__PURE__ */ new Set(["left", "top"]);
async function aR(n, a) {
  const {
    placement: o,
    platform: r,
    elements: s
  } = n, f = await (r.isRTL == null ? void 0 : r.isRTL(s.floating)), d = Kl(o), p = Ha(o), m = Ln(o) === "y", v = Ex.has(d) ? -1 : 1, C = f && m ? -1 : 1, h = pl(a, n);
  let {
    mainAxis: x,
    crossAxis: w,
    alignmentAxis: _
  } = typeof h == "number" ? {
    mainAxis: h,
    crossAxis: 0,
    alignmentAxis: null
  } : {
    mainAxis: h.mainAxis || 0,
    crossAxis: h.crossAxis || 0,
    alignmentAxis: h.alignmentAxis
  };
  return p && typeof _ == "number" && (w = p === "end" ? _ * -1 : _), m ? {
    x: w * C,
    y: x * v
  } : {
    x: x * v,
    y: w * C
  };
}
const oR = function(n) {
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
      } = a, m = await aR(a, n);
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
}, rR = function(n) {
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
          fn: (V) => {
            let {
              x: z,
              y: M
            } = V;
            return {
              x: z,
              y: M
            };
          }
        },
        ...v
      } = pl(n, a), C = {
        x: o,
        y: r
      }, h = await f.detectOverflow(a, v), x = Ln(s), w = vg(x);
      let _ = C[w], E = C[x];
      const R = (V, z) => wx(z + h[V === "y" ? "top" : "left"], z, z - h[V === "y" ? "bottom" : "right"]);
      d && (_ = R(w, _)), p && (E = R(x, E));
      const O = m.fn({
        ...a,
        [w]: _,
        [x]: E
      });
      return {
        ...O,
        data: {
          x: O.x - o,
          y: O.y - r,
          enabled: {
            [w]: d,
            [x]: p
          }
        }
      };
    }
  };
}, uR = function(n) {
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
      } = pl(n, a), x = {
        x: s,
        y: f
      }, w = Ln(d), _ = vg(w);
      let E = x[_], R = x[w];
      const O = pl(v, a), V = typeof O == "number" ? {
        mainAxis: O,
        crossAxis: 0
      } : {
        mainAxis: (o = O.mainAxis) != null ? o : 0,
        crossAxis: (r = O.crossAxis) != null ? r : 0
      };
      if (C) {
        const N = _ === "y" ? "height" : "width", H = p.reference[_] - p.floating[N] + V.mainAxis, I = p.reference[_] + p.reference[N] - V.mainAxis;
        E < H ? E = H : E > I && (E = I);
      }
      if (h) {
        var z, M;
        const N = _ === "y" ? "width" : "height", H = Ex.has(Kl(d)), I = p.reference[w] - p.floating[N] + (H && ((z = m.offset) == null ? void 0 : z[w]) || 0) + (H ? 0 : V.crossAxis), Y = p.reference[w] + p.reference[N] + (H ? 0 : ((M = m.offset) == null ? void 0 : M[w]) || 0) - (H ? V.crossAxis : 0);
        R < I ? R = I : R > Y && (R = Y);
      }
      return {
        [_]: E,
        [w]: R
      };
    }
  };
}, cR = function(n) {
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
      } = pl(n, a), m = await s.detectOverflow(a, p), v = Kl(o), C = Ha(o), h = Ln(o) === "y", {
        width: x,
        height: w
      } = r.floating;
      let _, E;
      v === "top" || v === "bottom" ? (_ = v, E = C === (await (s.isRTL == null ? void 0 : s.isRTL(f.floating)) ? "start" : "end") ? "left" : "right") : (E = v, _ = C === "end" ? "top" : "bottom");
      const R = w - m.top - m.bottom, O = x - m.left - m.right, V = Zl(w - m[_], R), z = Zl(x - m[E], O), M = a.middlewareData.shift, N = !M;
      let H = V, I = z;
      M != null && M.enabled.x && (I = O), M != null && M.enabled.y && (H = R), N && !C && (h ? I = x - 2 * cl(m.left, m.right) : H = w - 2 * cl(m.top, m.bottom)), await d({
        ...a,
        availableWidth: I,
        availableHeight: H
      });
      const Y = await s.getDimensions(f.floating);
      return x !== Y.width || w !== Y.height ? {
        reset: {
          rects: !0
        }
      } : {};
    }
  };
};
function lc() {
  return typeof window < "u";
}
function Va(n) {
  return Rx(n) ? (n.nodeName || "").toLowerCase() : "#document";
}
function Vt(n) {
  var a;
  return (n == null || (a = n.ownerDocument) == null ? void 0 : a.defaultView) || window;
}
function hl(n) {
  var a;
  return (a = (Rx(n) ? n.ownerDocument : n.document) || window.document) == null ? void 0 : a.documentElement;
}
function Rx(n) {
  return lc() ? n instanceof Node || n instanceof Vt(n).Node : !1;
}
function Bn(n) {
  return lc() ? n instanceof Element || n instanceof Vt(n).Element : !1;
}
function ti(n) {
  return lc() ? n instanceof HTMLElement || n instanceof Vt(n).HTMLElement : !1;
}
function Hy(n) {
  return !lc() || typeof ShadowRoot > "u" ? !1 : n instanceof ShadowRoot || n instanceof Vt(n).ShadowRoot;
}
function ic(n) {
  const {
    overflow: a,
    overflowX: o,
    overflowY: r,
    display: s
  } = Pn(n);
  return /auto|scroll|overlay|hidden|clip/.test(a + r + o) && s !== "inline" && s !== "contents";
}
function sR(n) {
  return /^(table|td|th)$/.test(Va(n));
}
function ac(n) {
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
const fR = /transform|translate|scale|rotate|perspective|filter/, dR = /paint|layout|strict|content/, Ti = (n) => !!n && n !== "none";
let md;
function bg(n) {
  const a = Bn(n) ? Pn(n) : n;
  return Ti(a.transform) || Ti(a.translate) || Ti(a.scale) || Ti(a.rotate) || Ti(a.perspective) || !Sg() && (Ti(a.backdropFilter) || Ti(a.filter)) || fR.test(a.willChange || "") || dR.test(a.contain || "");
}
function gR(n) {
  let a = Ai(n);
  for (; ti(a) && !qo(a); ) {
    if (bg(a))
      return a;
    if (ac(a))
      return null;
    a = Ai(a);
  }
  return null;
}
function Sg() {
  return md == null && (md = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), md;
}
function qo(n) {
  return /^(html|body|#document)$/.test(Va(n));
}
function Pn(n) {
  return Vt(n).getComputedStyle(n);
}
function oc(n) {
  return Bn(n) ? {
    scrollLeft: n.scrollLeft,
    scrollTop: n.scrollTop
  } : {
    scrollLeft: n.scrollX,
    scrollTop: n.scrollY
  };
}
function Ai(n) {
  if (Va(n) === "html")
    return n;
  const a = (
    // Step into the shadow DOM of the parent of a slotted node.
    n.assignedSlot || // DOM Element detected.
    n.parentNode || // ShadowRoot detected.
    Hy(n) && n.host || // Fallback.
    hl(n)
  );
  return Hy(a) ? a.host : a;
}
function Tx(n) {
  const a = Ai(n);
  return qo(a) ? (n.ownerDocument || n).body : ti(a) && ic(a) ? a : Tx(a);
}
function Go(n, a, o) {
  var r;
  a === void 0 && (a = []), o === void 0 && (o = !0);
  const s = Tx(n), f = s === ((r = n.ownerDocument) == null ? void 0 : r.body), d = Vt(s);
  if (f) {
    const p = Bd(d);
    return a.concat(d, d.visualViewport || [], ic(s) ? s : [], p && o ? Go(p) : []);
  } else
    return a.concat(s, Go(s, [], o));
}
function Bd(n) {
  return n.parent && Object.getPrototypeOf(n.parent) ? n.frameElement : null;
}
function Ox(n) {
  const a = Pn(n);
  let o = parseFloat(a.width) || 0, r = parseFloat(a.height) || 0;
  const s = ti(n), f = s ? n.offsetWidth : o, d = s ? n.offsetHeight : r, p = Pu(o) !== f || Pu(r) !== d;
  return p && (o = f, r = d), {
    width: o,
    height: r,
    $: p
  };
}
function Cg(n) {
  return Bn(n) ? n : n.contextElement;
}
function Aa(n) {
  const a = Cg(n);
  if (!ti(a))
    return sl(1);
  const o = a.getBoundingClientRect(), {
    width: r,
    height: s,
    $: f
  } = Ox(a);
  let d = (f ? Pu(o.width) : o.width) / r, p = (f ? Pu(o.height) : o.height) / s;
  return (!d || !Number.isFinite(d)) && (d = 1), (!p || !Number.isFinite(p)) && (p = 1), {
    x: d,
    y: p
  };
}
const pR = /* @__PURE__ */ sl(0);
function Ax(n) {
  const a = Vt(n);
  return !Sg() || !a.visualViewport ? pR : {
    x: a.visualViewport.offsetLeft,
    y: a.visualViewport.offsetTop
  };
}
function mR(n, a, o) {
  return a === void 0 && (a = !1), !!o && a && o === Vt(n);
}
function Di(n, a, o, r) {
  a === void 0 && (a = !1), o === void 0 && (o = !1);
  const s = n.getBoundingClientRect(), f = Cg(n);
  let d = sl(1);
  a && (r ? Bn(r) && (d = Aa(r)) : d = Aa(n));
  const p = mR(f, o, r) ? Ax(f) : sl(0);
  let m = (s.left + p.x) / d.x, v = (s.top + p.y) / d.y, C = s.width / d.x, h = s.height / d.y;
  if (f && r) {
    const x = Vt(f), w = Bn(r) ? Vt(r) : r;
    let _ = x, E = Bd(_);
    for (; E && w !== _; ) {
      const R = Aa(E), O = E.getBoundingClientRect(), V = Pn(E), z = O.left + (E.clientLeft + parseFloat(V.paddingLeft)) * R.x, M = O.top + (E.clientTop + parseFloat(V.paddingTop)) * R.y;
      m *= R.x, v *= R.y, C *= R.x, h *= R.y, m += z, v += M, _ = Vt(E), E = Bd(_);
    }
  }
  return Gu({
    width: C,
    height: h,
    x: m,
    y: v
  });
}
function rc(n, a) {
  const o = oc(n).scrollLeft;
  return a ? a.left + o : Di(hl(n)).left + o;
}
function Dx(n, a) {
  const o = n.getBoundingClientRect(), r = o.left + a.scrollLeft - rc(n, o), s = o.top + a.scrollTop;
  return {
    x: r,
    y: s
  };
}
function hR(n) {
  let {
    elements: a,
    rect: o,
    offsetParent: r,
    strategy: s
  } = n;
  const f = s === "fixed", d = hl(r), p = a ? ac(a.floating) : !1;
  if (r === d || p && f)
    return o;
  let m = {
    scrollLeft: 0,
    scrollTop: 0
  }, v = sl(1);
  const C = sl(0), h = ti(r);
  if ((h || !f) && ((Va(r) !== "body" || ic(d)) && (m = oc(r)), h)) {
    const w = Di(r);
    v = Aa(r), C.x = w.x + r.clientLeft, C.y = w.y + r.clientTop;
  }
  const x = d && !h && !f ? Dx(d, m) : sl(0);
  return {
    width: o.width * v.x,
    height: o.height * v.y,
    x: o.x * v.x - m.scrollLeft * v.x + C.x + x.x,
    y: o.y * v.y - m.scrollTop * v.y + C.y + x.y
  };
}
function vR(n) {
  return n.getClientRects ? Array.from(n.getClientRects()) : [];
}
function yR(n) {
  const a = oc(n), o = n.ownerDocument.body, r = cl(n.scrollWidth, n.clientWidth, o.scrollWidth, o.clientWidth), s = cl(n.scrollHeight, n.clientHeight, o.scrollHeight, o.clientHeight);
  let f = -a.scrollLeft + rc(n);
  const d = -a.scrollTop;
  return Pn(o).direction === "rtl" && (f += cl(n.clientWidth, o.clientWidth) - r), {
    width: r,
    height: s,
    x: f,
    y: d
  };
}
const xR = 25;
function bR(n, a, o) {
  o === void 0 && (o = "viewport");
  const r = o === "layoutViewport", s = Vt(n), f = hl(n), d = s.visualViewport;
  let p = f.clientWidth, m = f.clientHeight, v = 0, C = 0;
  if (d) {
    const x = !Sg() || a === "fixed";
    r ? x || (v = -d.offsetLeft, C = -d.offsetTop) : (p = d.width, m = d.height, x && (v = d.offsetLeft, C = d.offsetTop));
  }
  if (rc(f) <= 0) {
    const x = f.ownerDocument, w = x.body, _ = getComputedStyle(w), E = x.compatMode === "CSS1Compat" && parseFloat(_.marginLeft) + parseFloat(_.marginRight) || 0, R = Math.abs(f.clientWidth - w.clientWidth - E), O = getComputedStyle(f).scrollbarGutter === "stable both-edges" ? R / 2 : R;
    O <= xR && (p -= O);
  }
  return {
    width: p,
    height: m,
    x: v,
    y: C
  };
}
function SR(n, a) {
  const o = Di(n, !0, a === "fixed"), r = o.top + n.clientTop, s = o.left + n.clientLeft, f = Aa(n), d = n.clientWidth * f.x, p = n.clientHeight * f.y, m = s * f.x, v = r * f.y;
  return {
    width: d,
    height: p,
    x: m,
    y: v
  };
}
function Vy(n, a, o) {
  let r;
  if (a === "viewport" || a === "layoutViewport")
    r = bR(n, o, a);
  else if (a === "document")
    r = yR(hl(n));
  else if (Bn(a))
    r = SR(a, o);
  else {
    const s = Ax(n);
    r = {
      x: a.x - s.x,
      y: a.y - s.y,
      width: a.width,
      height: a.height
    };
  }
  return Gu(r);
}
function CR(n, a) {
  const o = a.get(n);
  if (o)
    return o;
  let r = Go(n, [], !1).filter((p) => Bn(p) && Va(p) !== "body"), s = null;
  const f = Pn(n).position === "fixed";
  let d = f ? Ai(n) : n;
  for (; Bn(d) && !qo(d); ) {
    const p = Pn(d), m = bg(d), v = s ? s.position : f ? "fixed" : "";
    !m && (v === "fixed" || v === "absolute" && p.position === "static") ? r = r.filter((h) => h !== d) : s = p, d = Ai(d);
  }
  return a.set(n, r), r;
}
function wR(n) {
  let {
    element: a,
    boundary: o,
    rootBoundary: r,
    strategy: s
  } = n;
  const d = [...o === "clippingAncestors" ? ac(a) ? [] : CR(a, this._c) : [].concat(o), r], p = Vy(a, d[0], s);
  let m = p.top, v = p.right, C = p.bottom, h = p.left;
  for (let x = 1; x < d.length; x++) {
    const w = Vy(a, d[x], s);
    m = cl(w.top, m), v = Zl(w.right, v), C = Zl(w.bottom, C), h = cl(w.left, h);
  }
  return {
    width: v - h,
    height: C - m,
    x: h,
    y: m
  };
}
function _R(n) {
  const {
    width: a,
    height: o
  } = Ox(n);
  return {
    width: a,
    height: o
  };
}
function ER(n, a, o) {
  const r = ti(a), s = hl(a), f = o === "fixed", d = Di(n, !0, f, a);
  let p = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const m = sl(0);
  if ((r || !f) && ((Va(a) !== "body" || ic(s)) && (p = oc(a)), r)) {
    const x = Di(a, !0, f, a);
    m.x = x.x + a.clientLeft, m.y = x.y + a.clientTop;
  }
  !r && s && (m.x = rc(s));
  const v = s && !r && !f ? Dx(s, p) : sl(0), C = d.left + p.scrollLeft - m.x - v.x, h = d.top + p.scrollTop - m.y - v.y;
  return {
    x: C,
    y: h,
    width: d.width,
    height: d.height
  };
}
function hd(n) {
  return Pn(n).position === "static";
}
function Iy(n, a) {
  if (!ti(n) || Pn(n).position === "fixed")
    return null;
  if (a)
    return a(n);
  let o = n.offsetParent;
  return hl(n) === o && (o = o.ownerDocument.body), o;
}
function Mx(n, a) {
  const o = Vt(n);
  if (ac(n))
    return o;
  if (!ti(n)) {
    let s = Ai(n);
    for (; s && !qo(s); ) {
      if (Bn(s) && !hd(s))
        return s;
      s = Ai(s);
    }
    return o;
  }
  let r = Iy(n, a);
  for (; r && sR(r) && hd(r); )
    r = Iy(r, a);
  return r && qo(r) && hd(r) && !bg(r) ? o : r || gR(n) || o;
}
const RR = async function(n) {
  const a = this.getOffsetParent || Mx, o = this.getDimensions, r = await o(n.floating);
  return {
    reference: ER(n.reference, await a(n.floating), n.strategy),
    floating: {
      x: 0,
      y: 0,
      width: r.width,
      height: r.height
    }
  };
};
function TR(n) {
  return Pn(n).direction === "rtl";
}
const OR = {
  convertOffsetParentRelativeRectToViewportRelativeRect: hR,
  getDocumentElement: hl,
  getClippingRect: wR,
  getOffsetParent: Mx,
  getElementRects: RR,
  getClientRects: vR,
  getDimensions: _R,
  getScale: Aa,
  isElement: Bn,
  isRTL: TR
};
function Nx(n, a) {
  return n.x === a.x && n.y === a.y && n.width === a.width && n.height === a.height;
}
function AR(n, a, o) {
  let r = null, s;
  const f = hl(n);
  function d() {
    var C;
    clearTimeout(s), (C = r) == null || C.disconnect(), r = null;
  }
  function p(C, h) {
    C === void 0 && (C = !1), h === void 0 && (h = 1), d();
    const x = n.getBoundingClientRect(), {
      left: w,
      top: _,
      width: E,
      height: R
    } = x;
    if (C || a(), !E || !R)
      return;
    const O = Mu(_), V = Mu(f.clientWidth - (w + E)), z = Mu(f.clientHeight - (_ + R)), M = Mu(w), H = {
      rootMargin: -O + "px " + -V + "px " + -z + "px " + -M + "px",
      threshold: cl(0, Zl(1, h)) || 1
    };
    let I = !0;
    function Y(K) {
      const W = K[0].intersectionRatio;
      if (!Nx(x, n.getBoundingClientRect()))
        return p();
      if (W !== h) {
        if (!I)
          return p();
        W ? p(!1, W) : s = setTimeout(() => {
          p(!1, 1e-7);
        }, 1e3);
      }
      I = !1;
    }
    try {
      r = new IntersectionObserver(Y, {
        ...H,
        // Handle <iframe>s
        root: f.ownerDocument
      });
    } catch {
      r = new IntersectionObserver(Y, H);
    }
    r.observe(n);
  }
  const m = Vt(n), v = () => p(o);
  return m.addEventListener("resize", v), p(!0), () => {
    m.removeEventListener("resize", v), d();
  };
}
function DR(n, a, o, r) {
  r === void 0 && (r = {});
  const {
    ancestorScroll: s = !0,
    ancestorResize: f = !0,
    elementResize: d = typeof ResizeObserver == "function",
    layoutShift: p = typeof IntersectionObserver == "function",
    animationFrame: m = !1
  } = r, v = Cg(n), C = s || f ? [...v ? Go(v) : [], ...a ? Go(a) : []] : [];
  C.forEach((O) => {
    s && O.addEventListener("scroll", o), f && O.addEventListener("resize", o);
  });
  const h = v && p ? AR(v, o, f) : null;
  let x = -1, w = null;
  d && (w = new ResizeObserver((O) => {
    let [V] = O;
    V && V.target === v && w && a && (w.unobserve(a), cancelAnimationFrame(x), x = requestAnimationFrame(() => {
      var z;
      (z = w) == null || z.observe(a);
    })), o();
  }), v && !m && w.observe(v), a && w.observe(a));
  let _, E = m ? Di(n) : null;
  m && R();
  function R() {
    const O = Di(n);
    E && !Nx(E, O) && o(), E = O, _ = requestAnimationFrame(R);
  }
  return o(), () => {
    var O;
    C.forEach((V) => {
      s && V.removeEventListener("scroll", o), f && V.removeEventListener("resize", o);
    }), h == null || h(), (O = w) == null || O.disconnect(), w = null, m && cancelAnimationFrame(_);
  };
}
const MR = oR, NR = rR, zR = lR, jR = cR, UR = iR, By = nR, LR = uR, HR = (n, a, o) => {
  const r = /* @__PURE__ */ new Map(), s = o ?? {}, f = {
    ...OR,
    ...s.platform,
    _c: r
  };
  return tR(n, a, {
    ...s,
    platform: f
  });
};
var VR = typeof document < "u", IR = function() {
}, Hu = VR ? y.useLayoutEffect : IR;
function Yu(n, a) {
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
        if (!Yu(n[r], a[r]))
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
      if (!(f === "_owner" && n.$$typeof) && !Yu(n[f], a[f]))
        return !1;
    }
    return !0;
  }
  return n !== n && a !== a;
}
function zx(n) {
  return typeof window > "u" ? 1 : (n.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function Py(n, a) {
  const o = zx(n);
  return Math.round(a * o) / o;
}
function vd(n) {
  const a = y.useRef(n);
  return Hu(() => {
    a.current = n;
  }), a;
}
function BR(n) {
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
  } = n, [C, h] = y.useState({
    x: 0,
    y: 0,
    strategy: o,
    placement: a,
    middlewareData: {},
    isPositioned: !1
  }), [x, w] = y.useState(r);
  Yu(x, r) || w(r);
  const [_, E] = y.useState(null), [R, O] = y.useState(null), V = y.useCallback((Z) => {
    Z !== H.current && (H.current = Z, E(Z));
  }, []), z = y.useCallback((Z) => {
    Z !== I.current && (I.current = Z, O(Z));
  }, []), M = f || _, N = d || R, H = y.useRef(null), I = y.useRef(null), Y = y.useRef(C), K = m != null, W = vd(m), ae = vd(s), ie = vd(v), fe = y.useCallback(() => {
    if (!H.current || !I.current)
      return;
    const Z = {
      placement: a,
      strategy: o,
      middleware: x
    };
    ae.current && (Z.platform = ae.current), HR(H.current, I.current, Z).then((oe) => {
      const $ = {
        ...oe,
        // The floating element's position may be recomputed while it's closed
        // but still mounted (such as when transitioning out). To ensure
        // `isPositioned` will be `false` initially on the next open, avoid
        // setting it to `true` when `open === false` (must be specified).
        isPositioned: ie.current !== !1
      };
      de.current && !Yu(Y.current, $) && (Y.current = $, La.flushSync(() => {
        h($);
      }));
    });
  }, [x, a, o, ae, ie]);
  Hu(() => {
    v === !1 && Y.current.isPositioned && (Y.current.isPositioned = !1, h((Z) => ({
      ...Z,
      isPositioned: !1
    })));
  }, [v]);
  const de = y.useRef(!1);
  Hu(() => (de.current = !0, () => {
    de.current = !1;
  }), []), Hu(() => {
    if (M && (H.current = M), N && (I.current = N), M && N) {
      if (W.current)
        return W.current(M, N, fe);
      fe();
    }
  }, [M, N, fe, W, K]);
  const pe = y.useMemo(() => ({
    reference: H,
    floating: I,
    setReference: V,
    setFloating: z
  }), [V, z]), X = y.useMemo(() => ({
    reference: M,
    floating: N
  }), [M, N]), J = y.useMemo(() => {
    const Z = {
      position: o,
      left: 0,
      top: 0
    };
    if (!X.floating)
      return Z;
    const oe = Py(X.floating, C.x), $ = Py(X.floating, C.y);
    return p ? {
      ...Z,
      transform: "translate(" + oe + "px, " + $ + "px)",
      ...zx(X.floating) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: o,
      left: oe,
      top: $
    };
  }, [o, p, X.floating, C.x, C.y]);
  return y.useMemo(() => ({
    ...C,
    update: fe,
    refs: pe,
    elements: X,
    floatingStyles: J
  }), [C, fe, pe, X, J]);
}
const PR = (n) => {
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
      return r && a(r) ? r.current != null ? By({
        element: r.current,
        padding: s
      }).fn(o) : {} : r ? By({
        element: r,
        padding: s
      }).fn(o) : {};
    }
  };
}, qR = (n, a) => {
  const o = MR(n);
  return {
    name: o.name,
    fn: o.fn,
    options: [n, a]
  };
}, GR = (n, a) => {
  const o = NR(n);
  return {
    name: o.name,
    fn: o.fn,
    options: [n, a]
  };
}, YR = (n, a) => ({
  fn: LR(n).fn,
  options: [n, a]
}), kR = (n, a) => {
  const o = zR(n);
  return {
    name: o.name,
    fn: o.fn,
    options: [n, a]
  };
}, FR = (n, a) => {
  const o = jR(n);
  return {
    name: o.name,
    fn: o.fn,
    options: [n, a]
  };
}, XR = (n, a) => {
  const o = UR(n);
  return {
    name: o.name,
    fn: o.fn,
    options: [n, a]
  };
}, $R = (n, a) => {
  const o = PR(n);
  return {
    name: o.name,
    fn: o.fn,
    options: [n, a]
  };
};
var QR = Object.defineProperty, Xl = (n, a) => QR(n, "name", { value: a, configurable: !0 }), qy = {
  Partial: "partial"
}, Gy = {
  Optimized: "optimized",
  Always: "always"
}, jx = "Popper", [Ux, uc] = /* @__PURE__ */ ei(jx), [ZR, Lx] = Ux(jx), Hx = /* @__PURE__ */ Xl((n) => {
  const { __scopePopper: a, children: o } = n, [r, s] = y.useState(null), [f, d] = y.useState(void 0);
  return /* @__PURE__ */ S.jsx(
    ZR,
    {
      scope: a,
      anchor: r,
      onAnchorChange: s,
      placementState: f,
      setPlacementState: d,
      children: o
    }
  );
}, "Popper"), KR = "PopperAnchor", Vx = /* @__PURE__ */ y.forwardRef(
  /* @__PURE__ */ Xl(function(a, o) {
    const { __scopePopper: r, virtualRef: s, ...f } = a, d = Lx(KR, r), p = y.useRef(null), m = d.onAnchorChange, v = y.useCallback(
      (E) => {
        p.current = E, E && m(E);
      },
      [m]
    ), C = Xe(o, v), h = y.useRef(null);
    y.useEffect(() => {
      if (!s)
        return;
      const E = h.current;
      h.current = s.current, E !== h.current && m(h.current);
    });
    const x = d.placementState && cc(d.placementState), w = x == null ? void 0 : x[0], _ = x == null ? void 0 : x[1];
    return s ? null : /* @__PURE__ */ S.jsx(
      We.div,
      {
        "data-radix-popper-side": w,
        "data-radix-popper-align": _,
        ...f,
        ref: C
      }
    );
  }, "PopperAnchor")
), Ix = "PopperContent", [JR, N2] = Ux(Ix), Bx = /* @__PURE__ */ y.forwardRef(
  /* @__PURE__ */ Xl(function(a, o) {
    var xe, le, te, re, Ce, Re, Ae;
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
      sticky: x = qy.Partial,
      hideWhenDetached: w = !1,
      updatePositionStrategy: _ = Gy.Optimized,
      onPlaced: E,
      ...R
    } = a, O = Lx(Ix, r), [V, z] = y.useState(null), M = Xe(o, z), [N, H] = y.useState(null), I = eg(N), Y = (I == null ? void 0 : I.width) ?? 0, K = (I == null ? void 0 : I.height) ?? 0, W = s + (d !== "center" ? "-" + d : ""), ae = typeof h == "number" ? h : { top: 0, right: 0, bottom: 0, left: 0, ...h }, ie = Array.isArray(C) ? C : [C], fe = ie.length > 0, de = {
      padding: ae,
      boundary: ie.filter(Px),
      // with `strategy: 'fixed'`, this is the only way to get it to respect boundaries
      altBoundary: fe
    }, { refs: pe, floatingStyles: X, placement: J, isPositioned: Z, middlewareData: oe } = BR({
      // default to `fixed` strategy so users don't have to pick and we also avoid focus scroll issues
      strategy: "fixed",
      placement: W,
      whileElementsMounted: /* @__PURE__ */ Xl((...dt) => DR(...dt, {
        animationFrame: _ === Gy.Always
      }), "whileElementsMounted"),
      elements: {
        reference: O.anchor
      },
      middleware: [
        qR({ mainAxis: f + K, alignmentAxis: p }),
        v && GR({
          mainAxis: !0,
          crossAxis: !1,
          // Spread rather than passing `limiter: undefined`, which
          // `exactOptionalPropertyTypes` rejects for Floating UI's optional option.
          ...x === qy.Partial ? { limiter: YR() } : {},
          ...de
        }),
        v && kR({ ...de }),
        FR({
          ...de,
          apply: /* @__PURE__ */ Xl(({ elements: dt, rects: $e, availableWidth: ze, availableHeight: en }) => {
            const { width: li, height: Cn } = $e.reference, Yn = dt.floating.style;
            Yn.setProperty("--radix-popper-available-width", `${ze}px`), Yn.setProperty("--radix-popper-available-height", `${en}px`), Yn.setProperty("--radix-popper-anchor-width", `${li}px`), Yn.setProperty("--radix-popper-anchor-height", `${Cn}px`);
          }, "apply")
        }),
        N && $R({ element: N, padding: m }),
        WR({ arrowWidth: Y, arrowHeight: K }),
        w && // `hide` detects whether the anchor (reference) is clipped, so when
        // no explicit `collisionBoundary` is set we omit `boundary` entirely
        // and fall back to Floating UI's default clipping ancestors (e.g. a
        // scrollable menu). This lets an occluded submenu hide once its anchor
        // scrolls out of view (#3237). The collision/size middlewares
        // deliberately keep the viewport-based default to avoid clamping
        // content rendered inside transformed or overflow-clipping portal
        // containers. The key is omitted rather than set to `undefined`
        // because `exactOptionalPropertyTypes` rejects the explicit value.
        XR(
          fe ? { strategy: "referenceHidden", ...de } : {
            strategy: "referenceHidden",
            padding: de.padding,
            altBoundary: de.altBoundary
          }
        )
      ]
    }), $ = O.setPlacementState;
    nt(() => ($(J), () => {
      $(void 0);
    }), [J, $]);
    const [ue, he] = cc(J), Ue = In(E);
    nt(() => {
      Z && (Ue == null || Ue());
    }, [Z, Ue]);
    const D = (xe = oe.arrow) == null ? void 0 : xe.x, B = (le = oe.arrow) == null ? void 0 : le.y, Q = ((te = oe.arrow) == null ? void 0 : te.centerOffset) !== 0, [ee, Se] = y.useState();
    return nt(() => {
      V && Se(window.getComputedStyle(V).zIndex);
    }, [V]), /* @__PURE__ */ S.jsx(
      "div",
      {
        ref: pe.setFloating,
        "data-radix-popper-content-wrapper": "",
        style: {
          ...X,
          transform: Z ? X.transform : "translate(0, -200%)",
          // keep off the page when measuring
          minWidth: "max-content",
          zIndex: ee,
          "--radix-popper-transform-origin": [
            (re = oe.transformOrigin) == null ? void 0 : re.x,
            (Ce = oe.transformOrigin) == null ? void 0 : Ce.y
          ].join(" "),
          // hide the content if using the hide middleware and should be hidden
          // set visibility to hidden and disable pointer events so the UI behaves
          // as if the PopperContent isn't there at all
          ...((Re = oe.hide) == null ? void 0 : Re.referenceHidden) && {
            visibility: "hidden",
            pointerEvents: "none"
          }
        },
        dir: a.dir,
        children: /* @__PURE__ */ S.jsx(
          JR,
          {
            scope: r,
            placedSide: ue,
            placedAlign: he,
            onArrowChange: H,
            arrowX: D,
            arrowY: B,
            shouldHideArrow: Q,
            children: /* @__PURE__ */ S.jsx(
              We.div,
              {
                "data-side": ue,
                "data-align": he,
                ...R,
                ref: M,
                style: {
                  ...R.style,
                  // if the PopperContent hasn't been placed yet (not all
                  // measurements done) we prevent animations so that users'
                  // animations don't kick in too early from the wrong sides.
                  animation: Z ? (Ae = R.style) == null ? void 0 : Ae.animation : "none"
                }
              }
            )
          }
        )
      }
    );
  }, "PopperContent")
);
function Px(n) {
  return n !== null;
}
Xl(Px, "isNotNull");
var WR = /* @__PURE__ */ Xl((n) => ({
  name: "transformOrigin",
  options: n,
  fn(a) {
    var R, O, V;
    const { placement: o, rects: r, middlewareData: s } = a, d = ((R = s.arrow) == null ? void 0 : R.centerOffset) !== 0, p = d ? 0 : n.arrowWidth, m = d ? 0 : n.arrowHeight, [v, C] = cc(o), h = { start: "0%", center: "50%", end: "100%" }[C], x = (((O = s.arrow) == null ? void 0 : O.x) ?? 0) + p / 2, w = (((V = s.arrow) == null ? void 0 : V.y) ?? 0) + m / 2;
    let _ = "", E = "";
    return v === "bottom" ? (_ = d ? h : `${x}px`, E = `${-m}px`) : v === "top" ? (_ = d ? h : `${x}px`, E = `${r.floating.height + m}px`) : v === "right" ? (_ = `${-m}px`, E = d ? h : `${w}px`) : v === "left" && (_ = `${r.floating.width + m}px`, E = d ? h : `${w}px`), { data: { x: _, y: E } };
  }
}), "transformOrigin");
function cc(n) {
  const [a, o = "center"] = n.split("-");
  return [a, o];
}
Xl(cc, "getSideAndAlignFromPlacement");
var eT = Object.defineProperty, vl = (n, a) => eT(n, "name", { value: a, configurable: !0 }), wg = "Popover", [qx, z2] = /* @__PURE__ */ ei(wg, [
  uc
]), _g = uc(), [tT, Ia] = qx(wg), nT = /* @__PURE__ */ vl((n) => {
  const {
    __scopePopover: a,
    children: o,
    open: r,
    defaultOpen: s,
    onOpenChange: f,
    modal: d = !1
  } = n, p = _g(a), m = y.useRef(null), [v, C] = y.useState(!1), [h, x] = y.useState(0), [w, _] = y.useState(0), [E, R] = Na({
    prop: r,
    defaultProp: s ?? !1,
    onChange: f,
    caller: wg
  });
  return /* @__PURE__ */ S.jsx(Hx, { ...p, children: /* @__PURE__ */ S.jsx(
    tT,
    {
      scope: a,
      contentId: ul(),
      titleId: ul(),
      descriptionId: ul(),
      titlePresent: h > 0,
      descriptionPresent: w > 0,
      setTitleCount: x,
      setDescriptionCount: _,
      triggerRef: m,
      open: E,
      onOpenChange: R,
      onOpenToggle: y.useCallback(() => R((O) => !O), [R]),
      hasCustomAnchor: v,
      onCustomAnchorAdd: y.useCallback(() => C(!0), []),
      onCustomAnchorRemove: y.useCallback(() => C(!1), []),
      modal: d,
      children: o
    }
  ) });
}, "Popover"), lT = "PopoverTrigger", iT = /* @__PURE__ */ y.forwardRef(
  /* @__PURE__ */ vl(function(a, o) {
    const { __scopePopover: r, ...s } = a, f = Ia(lT, r), d = _g(r), p = Xe(o, f.triggerRef), m = /* @__PURE__ */ S.jsx(
      We.button,
      {
        type: "button",
        "aria-haspopup": "dialog",
        "aria-expanded": f.open,
        "aria-controls": f.open ? f.contentId : void 0,
        "data-state": Eg(f.open),
        ...s,
        ref: p,
        onClick: Pe(a.onClick, f.onOpenToggle)
      }
    );
    return f.hasCustomAnchor ? m : /* @__PURE__ */ S.jsx(Vx, { asChild: !0, ...d, children: m });
  }, "PopoverTrigger")
), Gx = "PopoverPortal", [aT, oT] = qx(Gx, {
  forceMount: void 0
}), rT = /* @__PURE__ */ vl((n) => {
  const { __scopePopover: a, forceMount: o, children: r, container: s } = n, f = Ia(Gx, a);
  return /* @__PURE__ */ S.jsx(aT, { scope: a, forceMount: o, children: /* @__PURE__ */ S.jsx(Ni, { present: o || f.open, children: /* @__PURE__ */ S.jsx(fg, { asChild: !0, container: s, children: r }) }) });
}, "PopoverPortal"), Yo = "PopoverContent", uT = /* @__PURE__ */ y.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ vl(function(a, o) {
    const r = oT(Yo, a.__scopePopover), { forceMount: s = r.forceMount, ...f } = a, d = Ia(Yo, a.__scopePopover);
    return /* @__PURE__ */ S.jsx(Ni, { present: s || d.open, children: d.modal ? /* @__PURE__ */ S.jsx(sT, { ...f, ref: o }) : /* @__PURE__ */ S.jsx(fT, { ...f, ref: o }) });
  }, "PopoverContent")
), cT = /* @__PURE__ */ dl("PopoverContent.RemoveScroll"), sT = /* @__PURE__ */ y.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ vl(function(a, o) {
    const r = Ia(Yo, a.__scopePopover), s = y.useRef(null), f = Xe(o, s), d = y.useRef(!1), { nodes: p, registry: m } = cg();
    return y.useEffect(() => {
      const v = s.current;
      if (v) {
        const C = v.ownerDocument;
        return Xo(/* @__PURE__ */ new Set([v]), C.body);
      }
    }, []), /* @__PURE__ */ S.jsx(
      tc,
      {
        as: cT,
        allowPinchZoom: !0,
        shards: y.useMemo(
          () => [s, ...p.map((v) => ({ current: v }))],
          [s, p]
        ),
        children: /* @__PURE__ */ S.jsx(
          Yx,
          {
            ...a,
            ref: f,
            branchNodes: p,
            branchRegistry: m,
            trapFocus: r.open,
            disableOutsidePointerEvents: !0,
            onCloseAutoFocus: Pe(a.onCloseAutoFocus, (v) => {
              var C;
              v.preventDefault(), d.current || (C = r.triggerRef.current) == null || C.focus();
            }),
            onPointerDownOutside: Pe(
              a.onPointerDownOutside,
              (v) => {
                const C = v.detail.originalEvent, h = C.button === 0 && C.ctrlKey === !0, x = C.button === 2 || h;
                d.current = x;
              },
              { checkForDefaultPrevented: !1 }
            ),
            onFocusOutside: Pe(
              a.onFocusOutside,
              (v) => v.preventDefault(),
              { checkForDefaultPrevented: !1 }
            )
          }
        )
      }
    );
  }, "PopoverContentModal")
), fT = /* @__PURE__ */ y.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ vl(function(a, o) {
    const r = Ia(Yo, a.__scopePopover), s = y.useRef(!1), f = y.useRef(!1);
    return /* @__PURE__ */ S.jsx(
      Yx,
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
), Yx = /* @__PURE__ */ y.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ vl(function(a, o) {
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
      "aria-describedby": x,
      branchNodes: w,
      branchRegistry: _,
      ...E
    } = a, R = Ia(Yo, r), O = _g(r), [V, z] = y.useState(null), M = Xe(o, z);
    return tx(V), Fo(), /* @__PURE__ */ S.jsx(ug, { registry: _, children: /* @__PURE__ */ S.jsx(
      rg,
      {
        asChild: !0,
        loop: !0,
        trapped: s,
        branches: w,
        onMountAutoFocus: f,
        onUnmountAutoFocus: d,
        children: /* @__PURE__ */ S.jsx(
          ag,
          {
            asChild: !0,
            disableOutsidePointerEvents: p,
            onInteractOutside: h,
            onEscapeKeyDown: m,
            onPointerDownOutside: v,
            onFocusOutside: C,
            onDismiss: () => R.onOpenChange(!1),
            deferPointerDownOutside: !0,
            children: /* @__PURE__ */ S.jsx(
              Bx,
              {
                "data-state": Eg(R.open),
                role: "dialog",
                id: R.contentId,
                "aria-labelledby": R.titlePresent ? R.titleId : void 0,
                "aria-describedby": R.descriptionPresent ? kx(x, R.descriptionId) : x,
                ...O,
                ...E,
                ref: M,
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
function Eg(n) {
  return n ? "open" : "closed";
}
vl(Eg, "getState");
function kx(...n) {
  const a = /* @__PURE__ */ new Set();
  for (const o of n)
    if (typeof o == "string")
      for (const r of String(o).trim().split(/\s+/))
        r && a.add(r);
  return a.size > 0 ? Array.from(a).join(" ") : void 0;
}
vl(kx, "concatAriaDescribedby");
var dT = Object.defineProperty, st = (n, a) => dT(n, "name", { value: a, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function Fx(n) {
  const a = n + "CollectionProvider", [o, r] = /* @__PURE__ */ ei(a), [s, f] = o(
    a,
    { collectionRef: { current: null }, itemMap: /* @__PURE__ */ new Map() }
  ), d = /* @__PURE__ */ st((E) => {
    const { scope: R, children: O } = E, V = y.useRef(null), z = y.useRef(/* @__PURE__ */ new Map()).current;
    return /* @__PURE__ */ S.jsx(s, { scope: R, itemMap: z, collectionRef: V, children: O });
  }, "CollectionProvider");
  d.displayName = a;
  const p = n + "CollectionSlot", m = /* @__PURE__ */ dl(p), v = y.forwardRef(
    (E, R) => {
      const { scope: O, children: V } = E, z = f(p, O), M = Xe(R, z.collectionRef);
      return /* @__PURE__ */ S.jsx(m, { ref: M, children: V });
    }
  );
  v.displayName = p;
  const C = n + "CollectionItemSlot", h = "data-radix-collection-item", x = /* @__PURE__ */ dl(C), w = y.forwardRef(
    (E, R) => {
      const { scope: O, children: V, ...z } = E, M = y.useRef(null), N = Xe(R, M), H = f(C, O);
      return y.useEffect(() => (H.itemMap.set(M, { ref: M, ...z }), () => void H.itemMap.delete(M))), /* @__PURE__ */ S.jsx(x, { [h]: "", ref: N, children: V });
    }
  );
  w.displayName = C;
  function _(E) {
    const R = f(n + "CollectionConsumer", E);
    return y.useCallback(() => {
      const V = R.collectionRef.current;
      if (!V) return [];
      const z = Array.from(V.querySelectorAll(`[${h}]`));
      return Array.from(R.itemMap.values()).sort(
        (H, I) => z.indexOf(H.ref.current) - z.indexOf(I.ref.current)
      );
    }, [R.collectionRef, R.itemMap]);
  }
  return st(_, "useCollection"), [
    { Provider: d, Slot: v, ItemSlot: w },
    _,
    r
  ];
}
st(Fx, "createCollection");
var Yy = /* @__PURE__ */ new WeakMap(), tt, Kt, Nu = (Kt = class extends Map {
  constructor(o) {
    super(o);
    iy(this, tt);
    Xf(this, tt, [...super.keys()]), Yy.set(this, !0);
  }
  set(o, r) {
    return Yy.get(this) && !this.has(o) && wt(this, tt).push(o), super.set(o, r), this;
  }
  /**
   * Sets a key-value pair so that it ends up at the given index.
   * - Existing keys are moved
   * - Negative indices count from the end of the resulting dictionary, so
   *   inserting at -1 makes the item the last one, -2 the second to last, etc.
   * - Out-of-range indices are clamped
   */
  insert(o, r, s) {
    const f = this.has(r), d = f ? this.size : this.size + 1, p = Rg(o), m = p >= 0 ? Math.min(p, d - 1) : Math.max(d + p, 0);
    if (f ? wt(this, tt).indexOf(r) === m : m === this.size)
      return this.set(r, s), this;
    const v = wt(this, tt).filter((h) => h !== r);
    v.splice(m, 0, r);
    const C = v.map((h) => [
      h,
      h === r ? s : this.get(h)
    ]);
    this.clear();
    for (const [h, x] of C)
      this.set(h, x);
    return this;
  }
  with(o, r, s) {
    const f = new Kt(this);
    return f.insert(o, r, s), f;
  }
  before(o) {
    const r = wt(this, tt).indexOf(o) - 1;
    if (!(r < 0))
      return this.entryAt(r);
  }
  /**
   * Sets a new key-value pair at the position before the given key.
   */
  setBefore(o, r, s) {
    const f = wt(this, tt).indexOf(o);
    if (f === -1)
      return this;
    const d = wt(this, tt).indexOf(r), p = d !== -1 && d < f ? f - 1 : f;
    return this.insert(p, r, s);
  }
  after(o) {
    let r = wt(this, tt).indexOf(o);
    if (r = r === -1 || r === this.size - 1 ? -1 : r + 1, r !== -1)
      return this.entryAt(r);
  }
  /**
   * Sets a new key-value pair at the position after the given key.
   */
  setAfter(o, r, s) {
    const f = wt(this, tt).indexOf(o);
    if (f === -1)
      return this;
    const d = wt(this, tt).indexOf(r), p = d !== -1 && d <= f ? f : f + 1;
    return this.insert(p, r, s);
  }
  first() {
    return this.entryAt(0);
  }
  last() {
    return this.entryAt(-1);
  }
  clear() {
    return Xf(this, tt, []), super.clear();
  }
  delete(o) {
    const r = super.delete(o);
    return r && wt(this, tt).splice(wt(this, tt).indexOf(o), 1), r;
  }
  deleteAt(o) {
    const r = this.keyAt(o);
    return r !== void 0 ? this.delete(r) : !1;
  }
  at(o) {
    const r = Vu(wt(this, tt), o);
    if (r !== void 0)
      return this.get(r);
  }
  entryAt(o) {
    const r = Vu(wt(this, tt), o);
    if (r !== void 0)
      return [r, this.get(r)];
  }
  indexOf(o) {
    return wt(this, tt).indexOf(o);
  }
  keyAt(o) {
    return Vu(wt(this, tt), o);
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
    for (const f of wt(this, tt).slice(o, r))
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
}, tt = new WeakMap(), st(Kt, "OrderedDict"), Kt);
function Vu(n, a) {
  if ("at" in Array.prototype)
    return Array.prototype.at.call(n, a);
  const o = Xx(n, a);
  return o === -1 ? void 0 : n[o];
}
st(Vu, "at");
function Xx(n, a) {
  const o = n.length, r = Rg(a), s = r >= 0 ? r : o + r;
  return s < 0 || s >= o ? -1 : s;
}
st(Xx, "toSafeIndex");
function Rg(n) {
  return n !== n || n === 0 ? 0 : Math.trunc(n);
}
st(Rg, "toSafeInteger");
// @__NO_SIDE_EFFECTS__
function gT(n) {
  const a = n + "CollectionProvider", [o, r] = /* @__PURE__ */ ei(a), [s, f] = o(a);
  s.displayName = n + "CollectionStableContextProvider";
  const [d, p] = o(a);
  d.displayName = n + "CollectionStatefulContextProvider";
  const m = /* @__PURE__ */ st(({ state: H, ...I }) => H ? /* @__PURE__ */ S.jsx(C, { ...I, state: H }) : /* @__PURE__ */ S.jsx(v, { ...I }), "CollectionProvider");
  m.displayName = a;
  const v = /* @__PURE__ */ st((H) => {
    const I = V();
    return /* @__PURE__ */ S.jsx(C, { ...H, state: I });
  }, "CollectionInit");
  v.displayName = n + "CollectionInit";
  const C = /* @__PURE__ */ st((H) => {
    const { scope: I, children: Y, state: K } = H, W = y.useRef(null), [ae, ie] = y.useState(
      null
    ), fe = Xe(W, ie), [de, pe] = K, X = y.useRef(
      new Nu()
    ), J = y.useCallback(() => {
      const Z = X.current;
      return Zx(Z) || Z.sort(Iu), Z;
    }, []);
    return y.useEffect(() => {
      if (!ae)
        return;
      const Z = Kx(() => {
        pe((oe) => {
          const $ = oe.toSorted(Iu);
          return $.some(([he], Ue) => oe.keyAt(Ue) !== he) ? $ : oe;
        });
      });
      return Z.observe(ae, {
        childList: !0,
        subtree: !0
      }), () => {
        Z.disconnect();
      };
    }, [ae, pe]), /* @__PURE__ */ S.jsx(
      s,
      {
        scope: I,
        collectionElementRef: fe,
        collectionElementRefObject: W,
        getCollection: J,
        setCollection: pe,
        registryRef: X,
        children: /* @__PURE__ */ S.jsx(
          d,
          {
            scope: I,
            collectionElement: ae,
            collection: de,
            children: Y
          }
        )
      }
    );
  }, "CollectionProviderImpl");
  C.displayName = n + "CollectionProviderImpl";
  const h = n + "CollectionSlot", x = /* @__PURE__ */ dl(h), w = y.forwardRef(
    (H, I) => {
      const { scope: Y, children: K } = H, W = f(h, Y), ae = Xe(I, W.collectionElementRef);
      return /* @__PURE__ */ S.jsx(x, { ref: ae, children: K });
    }
  );
  w.displayName = h;
  const _ = n + "CollectionItemSlot", E = "data-radix-collection-item", R = /* @__PURE__ */ dl(_), O = y.forwardRef(
    (H, I) => {
      const { scope: Y, children: K, ...W } = H, ae = y.useRef(null), ie = f(_, Y), { setCollection: fe, registryRef: de } = ie, pe = y.useRef(W);
      $x(pe.current, W) || (pe.current = W);
      const X = pe.current, J = y.useCallback(
        ($) => {
          const ue = de.current;
          $ ? ue.set($, {
            ...pe.current,
            element: $
          }) : ae.current && ue.delete(ae.current);
        },
        [de]
      ), Z = Xe(I, J, ae);
      nt(() => {
        const $ = ae.current, ue = de.current;
        $ && ue.has($) && ue.set($, { ...X, element: $ });
      }, [X, de]);
      const oe = y.useRef(null);
      return y.useEffect(() => {
        const $ = ae.current, ue = oe.current;
        ((ue == null ? void 0 : ue.element) ?? null) === $ && (!$ || (ue == null ? void 0 : ue.itemData) === X) || (oe.current = $ ? { element: $, itemData: X } : null, fe((he) => {
          const Ue = new Nu(he);
          return ue && ue.element !== $ && Ue.delete(ue.element), $ && Ue.set($, { ...X, element: $ }), Ue.sort(Iu);
        }));
      }), y.useEffect(() => () => {
        const $ = oe.current;
        oe.current = null, $ && fe((ue) => {
          if (!ue.has($.element))
            return ue;
          const he = new Nu(ue);
          return he.delete($.element), he;
        });
      }, [fe]), /* @__PURE__ */ S.jsx(R, { [E]: "", ref: Z, children: K });
    }
  );
  O.displayName = _;
  function V() {
    return y.useState(new Nu());
  }
  st(V, "useInitCollection");
  function z(H) {
    const { collection: I } = p(n + "CollectionConsumer", H);
    return I;
  }
  st(z, "useCollection");
  function M(H) {
    const { getCollection: I } = f(n + "CollectionConsumer", H);
    return I;
  }
  return st(M, "useGetCollection"), [
    { Provider: m, Slot: w, ItemSlot: O },
    {
      createCollectionScope: r,
      useCollection: z,
      useGetCollection: M,
      useInitCollection: V
    }
  ];
}
st(gT, "createCollection");
function $x(n, a) {
  if (n === a) return !0;
  if (typeof n != "object" || typeof a != "object" || n == null || a == null) return !1;
  const o = Object.keys(n), r = Object.keys(a);
  if (o.length !== r.length) return !1;
  for (const s of o)
    if (!Object.prototype.hasOwnProperty.call(a, s) || n[s] !== a[s]) return !1;
  return !0;
}
st($x, "shallowEqual");
function Qx(n, a) {
  return !!(a.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_PRECEDING);
}
st(Qx, "isElementPreceding");
function Zx(n) {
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
st(Zx, "isInDocumentOrder");
function Iu(n, a) {
  return !n[1].element || !a[1].element ? 0 : Qx(n[1].element, a[1].element) ? -1 : 1;
}
st(Iu, "sortByDocumentPosition");
function Kx(n) {
  return new MutationObserver((o) => {
    for (const r of o)
      if (r.type === "childList") {
        n();
        return;
      }
  });
}
st(Kx, "getChildListObserver");
var pT = Object.defineProperty, mT = (n, a) => pT(n, "name", { value: a, configurable: !0 }), hT = {
  LTR: "ltr"
}, vT = y.createContext(void 0);
function Jx(n) {
  const a = y.useContext(vT);
  return n || a || hT.LTR;
}
mT(Jx, "useDirection");
var yT = Object.freeze({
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
}), xT = Object.defineProperty, Wx = (n, a) => xT(n, "name", { value: a, configurable: !0 });
function bT(n, a) {
  return n.width === a.width && n.height === a.height && n.top === a.top && n.right === a.right && n.bottom === a.bottom && n.left === a.left;
}
Wx(bT, "rectEquals");
function Pd(n, [a, o]) {
  return Math.min(o, Math.max(a, n));
}
Wx(Pd, "clamp");
var ST = Object.defineProperty, qe = (n, a) => ST(n, "name", { value: a, configurable: !0 }), ky = {
  ItemAligned: "item-aligned",
  Popper: "popper"
}, CT = {
  RTL: "rtl"
}, wT = [" ", "Enter", "ArrowUp", "ArrowDown"], _T = [" ", "Enter"], za = "Select", [sc, Tg, ET] = /* @__PURE__ */ Fx(za), [zi, j2] = /* @__PURE__ */ ei(za, [
  ET,
  uc
]), Og = uc(), [RT, ni] = zi(za), [TT, OT] = zi(za);
function eb(n) {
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
    disabled: x,
    required: w,
    form: _,
    // @ts-expect-error internal render prop used by `Select` to compose its default parts
    internal_do_not_use_render: E
  } = n, R = Og(a), [O, V] = y.useState(null), [z, M] = y.useState(null), [N, H] = y.useState(!1), I = Jx(v), [Y, K] = Na({
    prop: r,
    defaultProp: s ?? !1,
    onChange: f,
    caller: za
  }), [W, ae] = Na({
    prop: d,
    defaultProp: p,
    onChange: m,
    caller: za
  }), ie = y.useRef(null), fe = y.useRef(!1), [de, pe] = y.useState(null), X = /* @__PURE__ */ qe((Q) => {
    pe({
      value: Q,
      hasConsumerStoppedPropagation: fe.current
    }), ae(Q);
  }, "handleUserSelect"), J = y.useRef(W);
  y.useEffect(() => {
    const Q = _ ? O == null ? void 0 : O.ownerDocument.getElementById(_) : O == null ? void 0 : O.form;
    if (Q instanceof HTMLFormElement) {
      const ee = /* @__PURE__ */ qe(() => ae(J.current), "reset");
      return Q.addEventListener("reset", ee), () => Q.removeEventListener("reset", ee);
    }
  }, [_, O, ae]);
  const Z = O ? !!_ || !!O.closest("form") : !0, [oe, $] = y.useState(/* @__PURE__ */ new Set()), ue = ul(), he = Array.from(oe).map((Q) => Q.props.value).join(";"), Ue = y.useCallback((Q) => {
    $((ee) => new Set(ee).add(Q));
  }, []), D = y.useCallback((Q) => {
    $((ee) => {
      const Se = new Set(ee);
      return Se.delete(Q), Se;
    });
  }, []), B = {
    required: w,
    trigger: O,
    onTriggerChange: V,
    valueNode: z,
    onValueNodeChange: M,
    valueNodeHasChildren: N,
    onValueNodeHasChildrenChange: H,
    contentId: ue,
    value: W,
    onValueChange: ae,
    hasConsumerStoppedPropagationRef: fe,
    userSelection: de,
    onUserSelect: X,
    open: Y,
    onOpenChange: K,
    dir: I,
    triggerPointerDownPosRef: ie,
    disabled: x,
    name: C,
    autoComplete: h,
    form: _,
    nativeOptions: oe,
    nativeSelectKey: he,
    isFormControl: Z
  };
  return /* @__PURE__ */ S.jsx(Hx, { ...R, children: /* @__PURE__ */ S.jsx(RT, { scope: a, ...B, children: /* @__PURE__ */ S.jsx(sc.Provider, { scope: a, children: /* @__PURE__ */ S.jsx(
    TT,
    {
      scope: a,
      onNativeOptionAdd: Ue,
      onNativeOptionRemove: D,
      children: lb(E) ? E(B) : o
    }
  ) }) }) });
}
qe(eb, "SelectProvider");
var AT = /* @__PURE__ */ qe((n) => {
  const { __scopeSelect: a, children: o, ...r } = n;
  return /* @__PURE__ */ S.jsx(
    eb,
    {
      __scopeSelect: a,
      ...r,
      internal_do_not_use_render: ({ isFormControl: s }) => /* @__PURE__ */ S.jsxs(S.Fragment, { children: [
        o,
        s ? /* @__PURE__ */ S.jsx(
          e2,
          {
            __scopeSelect: a
          }
        ) : null
      ] })
    }
  );
}, "Select"), DT = "SelectTrigger", MT = /* @__PURE__ */ y.forwardRef(
  /* @__PURE__ */ qe(function(a, o) {
    const { __scopeSelect: r, disabled: s = !1, ...f } = a, d = Og(r), p = ni(DT, r), m = p.disabled || s, v = Xe(o, p.onTriggerChange), C = Tg(r), h = y.useRef("touch"), [x, w, _] = Ag((R) => {
      const O = C().filter((M) => !M.disabled), V = O.find((M) => M.value === p.value), z = Dg(O, R, V);
      z !== void 0 && p.onUserSelect(z.value);
    }), E = /* @__PURE__ */ qe((R) => {
      m || (p.onOpenChange(!0), _()), R && (p.triggerPointerDownPosRef.current = {
        x: Math.round(R.pageX),
        y: Math.round(R.pageY)
      });
    }, "handleOpen");
    return /* @__PURE__ */ S.jsx(Vx, { asChild: !0, ...d, children: /* @__PURE__ */ S.jsx(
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
        "data-placeholder": $o(p.value) ? "" : void 0,
        ...f,
        ref: v,
        onClick: Pe(f.onClick, (R) => {
          R.currentTarget.focus(), h.current !== "mouse" && E(R);
        }),
        onPointerDown: Pe(f.onPointerDown, (R) => {
          h.current = R.pointerType;
          const O = R.target;
          O.hasPointerCapture(R.pointerId) && O.releasePointerCapture(R.pointerId), R.button === 0 && R.ctrlKey === !1 && R.pointerType === "mouse" && (E(R), R.preventDefault());
        }),
        onKeyDown: Pe(f.onKeyDown, (R) => {
          const O = x.current !== "";
          !(R.ctrlKey || R.altKey || R.metaKey) && R.key.length === 1 && (p.hasConsumerStoppedPropagationRef.current = R.isPropagationStopped(), w(R.key)), !(O && R.key === " ") && wT.includes(R.key) && (E(), R.preventDefault());
        })
      }
    ) });
  }, "SelectTrigger")
), NT = "SelectValue", zT = /* @__PURE__ */ y.forwardRef(
  /* @__PURE__ */ qe(function(a, o) {
    const { __scopeSelect: r, className: s, style: f, children: d, placeholder: p = "", ...m } = a, v = ni(NT, r), { onValueNodeHasChildrenChange: C } = v, h = d !== void 0, x = Xe(o, v.onValueNodeChange);
    nt(() => {
      C(h);
    }, [C, h]);
    const w = $o(v.value);
    return /* @__PURE__ */ S.jsx(
      We.span,
      {
        ...m,
        asChild: w ? !1 : m.asChild,
        ref: x,
        style: { pointerEvents: "none" },
        children: /* @__PURE__ */ S.jsx(y.Fragment, { children: w ? p : d }, w ? "placeholder" : "value")
      }
    );
  }, "SelectValue")
), jT = /* @__PURE__ */ y.forwardRef(
  /* @__PURE__ */ qe(function(a, o) {
    const { __scopeSelect: r, children: s, ...f } = a;
    return /* @__PURE__ */ S.jsx(We.span, { "aria-hidden": !0, ...f, ref: o, children: s || "▼" });
  }, "SelectIcon")
), UT = "SelectPortal", [LT, HT] = zi(UT, {
  forceMount: void 0
}), VT = /* @__PURE__ */ qe((n) => {
  const { __scopeSelect: a, forceMount: o, ...r } = n;
  return /* @__PURE__ */ S.jsx(LT, { scope: n.__scopeSelect, forceMount: o, children: /* @__PURE__ */ S.jsx(fg, { asChild: !0, ...r }) });
}, "SelectPortal"), Mi = "SelectContent", IT = /* @__PURE__ */ y.forwardRef(
  /* @__PURE__ */ qe(function(a, o) {
    const r = HT(Mi, a.__scopeSelect), { forceMount: s = r.forceMount, ...f } = a, d = ni(Mi, a.__scopeSelect), [p, m] = y.useState();
    return nt(() => {
      m(new DocumentFragment());
    }, []), /* @__PURE__ */ S.jsx(Ni, { present: s || d.open, children: ({ present: v }) => v ? /* @__PURE__ */ S.jsx(qT, { ...f, ref: o }) : /* @__PURE__ */ S.jsx(BT, { ...f, fragment: p }) });
  }, "SelectContent")
), BT = /* @__PURE__ */ y.forwardRef(/* @__PURE__ */ qe(function(a, o) {
  const { __scopeSelect: r, children: s, fragment: f } = a;
  return f ? La.createPortal(
    /* @__PURE__ */ S.jsx(tb, { scope: r, children: /* @__PURE__ */ S.jsx(sc.Slot, { scope: r, children: /* @__PURE__ */ S.jsx("div", { ref: o, children: s }) }) }),
    f
  ) : null;
}, "SelectContentFragment")), bn = 10, [tb, fc] = zi(Mi), PT = /* @__PURE__ */ dl("SelectContent.RemoveScroll"), qT = /* @__PURE__ */ y.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ qe(function(a, o) {
    const { __scopeSelect: r } = a, {
      position: s = ky.ItemAligned,
      onCloseAutoFocus: f,
      onEscapeKeyDown: d,
      onPointerDownOutside: p,
      //
      // PopperContent props
      side: m,
      sideOffset: v,
      align: C,
      alignOffset: h,
      arrowPadding: x,
      collisionBoundary: w,
      collisionPadding: _,
      sticky: E,
      hideWhenDetached: R,
      avoidCollisions: O,
      //
      ...V
    } = a, z = ni(Mi, r), [M, N] = y.useState(null), [H, I] = y.useState(null), Y = Xe(o, N), [K, W] = y.useState(null), [ae, ie] = y.useState(
      null
    ), fe = Tg(r), [de, pe] = y.useState(!1), X = y.useRef(!1), J = y.useRef(!1), Z = y.useRef(!1);
    y.useEffect(() => {
      if (M) {
        const le = M.ownerDocument;
        return Xo(/* @__PURE__ */ new Set([M]), le.body);
      }
    }, [M]), Fo();
    const oe = y.useCallback(
      (le) => {
        const [te, ...re] = fe().map((Ae) => Ae.ref.current), [Ce] = re.slice(-1), Re = document.activeElement;
        for (const Ae of le)
          if (Ae === Re || (Ae == null || Ae.scrollIntoView({ block: "nearest" }), Ae === te && H && (H.scrollTop = 0), Ae === Ce && H && (H.scrollTop = H.scrollHeight), Ae == null || Ae.focus(), document.activeElement !== Re)) return;
      },
      [fe, H]
    ), $ = y.useCallback(
      () => oe([K, M]),
      [oe, K, M]
    );
    y.useEffect(() => {
      de && $();
    }, [de, $]);
    const { onOpenChange: ue, triggerPointerDownPosRef: he } = z;
    y.useEffect(() => {
      if (M) {
        let le = { x: 0, y: 0 };
        const te = /* @__PURE__ */ qe((Ce) => {
          var Re, Ae;
          le = {
            x: Math.abs(Math.round(Ce.pageX) - (((Re = he.current) == null ? void 0 : Re.x) ?? 0)),
            y: Math.abs(Math.round(Ce.pageY) - (((Ae = he.current) == null ? void 0 : Ae.y) ?? 0))
          };
        }, "handlePointerMove"), re = /* @__PURE__ */ qe((Ce) => {
          le.x <= 10 && le.y <= 10 ? Ce.preventDefault() : Ce.composedPath().includes(M) || ue(!1), document.removeEventListener("pointermove", te), he.current = null;
        }, "handlePointerUp");
        return he.current !== null && (document.addEventListener("pointermove", te), document.addEventListener("pointerup", re, { capture: !0, once: !0 })), () => {
          document.removeEventListener("pointermove", te), document.removeEventListener("pointerup", re, { capture: !0 });
        };
      }
    }, [M, ue, he]), y.useEffect(() => {
      const le = /* @__PURE__ */ qe(() => ue(!1), "close");
      return window.addEventListener("blur", le), window.addEventListener("resize", le), () => {
        window.removeEventListener("blur", le), window.removeEventListener("resize", le);
      };
    }, [ue]);
    const [Ue, D] = Ag((le) => {
      const te = fe().filter((Re) => !Re.disabled), re = te.find((Re) => Re.ref.current === document.activeElement), Ce = Dg(te, le, re);
      Ce && setTimeout(() => {
        var Re;
        return (Re = Ce.ref.current) == null ? void 0 : Re.focus();
      });
    }), B = y.useCallback(
      (le, te, re) => {
        const Ce = !J.current;
        Ce && (J.current = !0);
        const Re = !X.current && !re;
        z.value !== void 0 && z.value === te || Re ? (W(le), Re && (X.current = !0)) : Ce && W(le);
      },
      [z.value]
    ), Q = y.useCallback(() => M == null ? void 0 : M.focus(), [M]), ee = y.useCallback(
      (le, te, re) => {
        if (!le) return;
        const Ce = !Z.current;
        Ce && (Z.current = !0);
        const Re = !X.current && !re;
        (z.value !== void 0 && z.value === te || Re || Ce) && ie(le);
      },
      [z.value]
    ), Se = s === ky.Popper ? Fy : GT, xe = Se === Fy ? {
      side: m,
      sideOffset: v,
      align: C,
      alignOffset: h,
      arrowPadding: x,
      collisionBoundary: w,
      collisionPadding: _,
      sticky: E,
      hideWhenDetached: R,
      avoidCollisions: O
    } : {};
    return /* @__PURE__ */ S.jsx(
      tb,
      {
        scope: r,
        content: M,
        viewport: H,
        onViewportChange: I,
        itemRefCallback: B,
        selectedItem: K,
        onItemLeave: Q,
        itemTextRefCallback: ee,
        focusSelectedItem: $,
        selectedItemText: ae,
        position: s,
        isPositioned: de,
        searchRef: Ue,
        children: /* @__PURE__ */ S.jsx(tc, { as: PT, allowPinchZoom: !0, children: /* @__PURE__ */ S.jsx(
          rg,
          {
            asChild: !0,
            trapped: z.open,
            onMountAutoFocus: (le) => {
              le.preventDefault();
            },
            onUnmountAutoFocus: Pe(f, (le) => {
              var te;
              (te = z.trigger) == null || te.focus({ preventScroll: !0 }), le.preventDefault();
            }),
            children: /* @__PURE__ */ S.jsx(
              ag,
              {
                asChild: !0,
                disableOutsidePointerEvents: !0,
                onEscapeKeyDown: d,
                onPointerDownOutside: p,
                onFocusOutside: (le) => le.preventDefault(),
                onDismiss: () => z.onOpenChange(!1),
                children: /* @__PURE__ */ S.jsx(
                  Se,
                  {
                    role: "listbox",
                    id: z.contentId,
                    "data-state": z.open ? "open" : "closed",
                    dir: z.dir,
                    onContextMenu: (le) => le.preventDefault(),
                    ...V,
                    ...xe,
                    onPlaced: () => pe(!0),
                    ref: Y,
                    style: {
                      // flex layout so we can place the scroll buttons properly
                      display: "flex",
                      flexDirection: "column",
                      // reset the outline by default as the content MAY get focused
                      outline: "none",
                      ...V.style
                    },
                    onKeyDown: Pe(V.onKeyDown, (le) => {
                      const te = le.ctrlKey || le.altKey || le.metaKey;
                      if (le.key === "Tab" && le.preventDefault(), !te && le.key.length === 1 && D(le.key), ["ArrowUp", "ArrowDown", "Home", "End"].includes(le.key)) {
                        let Ce = fe().filter((Re) => !Re.disabled).map((Re) => Re.ref.current);
                        if (["ArrowUp", "End"].includes(le.key) && (Ce = Ce.slice().reverse()), ["ArrowUp", "ArrowDown"].includes(le.key)) {
                          const Re = le.target, Ae = Ce.indexOf(Re);
                          Ce = Ce.slice(Ae + 1);
                        }
                        setTimeout(() => oe(Ce)), le.preventDefault();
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
), GT = /* @__PURE__ */ y.forwardRef(/* @__PURE__ */ qe(function(a, o) {
  const { __scopeSelect: r, onPlaced: s, ...f } = a, d = ni(Mi, r), p = fc(Mi, r), [m, v] = y.useState(null), [C, h] = y.useState(null), x = Xe(o, h), w = Tg(r), _ = y.useRef(!1), E = y.useRef(!0), { viewport: R, selectedItem: O, selectedItemText: V, focusSelectedItem: z } = p, M = y.useCallback(() => {
    if (d.trigger && d.valueNode && m && C && R && O && V) {
      const Y = d.trigger.getBoundingClientRect(), K = C.getBoundingClientRect(), W = d.valueNode.getBoundingClientRect(), ae = V.getBoundingClientRect();
      if (d.dir !== CT.RTL) {
        const re = ae.left - K.left, Ce = W.left - re, Re = Y.left - Ce, Ae = Y.width + Re, dt = Math.max(Ae, K.width), $e = window.innerWidth - bn, ze = Pd(Ce, [
          bn,
          // Prevents the content from going off the starting edge of the
          // viewport. It may still go off the ending edge, but this can be
          // controlled by the user since they may want to manage overflow in a
          // specific way.
          // https://github.com/radix-ui/primitives/issues/2049
          Math.max(bn, $e - dt)
        ]);
        m.style.minWidth = Ae + "px", m.style.left = ze + "px";
      } else {
        const re = K.right - ae.right, Ce = window.innerWidth - W.right - re, Re = window.innerWidth - Y.right - Ce, Ae = Y.width + Re, dt = Math.max(Ae, K.width), $e = window.innerWidth - bn, ze = Pd(Ce, [
          bn,
          Math.max(bn, $e - dt)
        ]);
        m.style.minWidth = Ae + "px", m.style.right = ze + "px";
      }
      const ie = w(), fe = window.innerHeight - bn * 2, de = R.scrollHeight, pe = window.getComputedStyle(C), X = parseInt(pe.borderTopWidth, 10), J = parseInt(pe.paddingTop, 10), Z = parseInt(pe.borderBottomWidth, 10), oe = parseInt(pe.paddingBottom, 10), $ = X + J + de + oe + Z, ue = Math.min(O.offsetHeight * 5, $), he = window.getComputedStyle(R), Ue = parseInt(he.paddingTop, 10), D = parseInt(he.paddingBottom, 10), B = Y.top + Y.height / 2 - bn, Q = fe - B, ee = O.offsetHeight / 2, Se = O.offsetTop + ee, xe = X + J + Se, le = $ - xe;
      if (xe <= B) {
        const re = ie.length > 0 && O === ie[ie.length - 1].ref.current;
        m.style.bottom = "0px";
        const Ce = C.clientHeight - R.offsetTop - R.offsetHeight, Re = Math.max(
          Q,
          ee + // viewport might have padding bottom, include it to avoid a scrollable viewport
          (re ? D : 0) + Ce + Z
        ), Ae = xe + Re;
        m.style.height = Ae + "px";
      } else {
        const re = ie.length > 0 && O === ie[0].ref.current;
        m.style.top = "0px";
        const Re = Math.max(
          B,
          X + R.offsetTop + // viewport might have padding top, include it to avoid a scrollable viewport
          (re ? Ue : 0) + ee
        ) + le;
        m.style.height = Re + "px", R.scrollTop = xe - B + R.offsetTop;
      }
      m.style.margin = `${bn}px 0`, m.style.minHeight = ue + "px", m.style.maxHeight = fe + "px", s == null || s(), requestAnimationFrame(() => _.current = !0);
    }
  }, [
    w,
    d.trigger,
    d.valueNode,
    m,
    C,
    R,
    O,
    V,
    d.dir,
    s
  ]);
  nt(() => M(), [M]);
  const [N, H] = y.useState();
  nt(() => {
    C && H(window.getComputedStyle(C).zIndex);
  }, [C]);
  const I = y.useCallback(
    (Y) => {
      Y && E.current === !0 && (M(), z == null || z(), E.current = !1);
    },
    [M, z]
  );
  return /* @__PURE__ */ S.jsx(
    YT,
    {
      scope: r,
      contentWrapper: m,
      shouldExpandOnScrollRef: _,
      onScrollButtonChange: I,
      children: /* @__PURE__ */ S.jsx(
        "div",
        {
          ref: v,
          style: {
            display: "flex",
            flexDirection: "column",
            position: "fixed",
            zIndex: N
          },
          children: /* @__PURE__ */ S.jsx(
            We.div,
            {
              ...f,
              ref: x,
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
}, "SelectItemAlignedPosition")), Fy = /* @__PURE__ */ y.forwardRef(/* @__PURE__ */ qe(function(a, o) {
  const {
    __scopeSelect: r,
    align: s = "start",
    collisionPadding: f = bn,
    ...d
  } = a, p = Og(r);
  return /* @__PURE__ */ S.jsx(
    Bx,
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
}, "SelectPopperPosition")), [YT, kT] = zi(Mi, {}), Xy = "SelectViewport", FT = /* @__PURE__ */ y.forwardRef(
  /* @__PURE__ */ qe(function(a, o) {
    const { __scopeSelect: r, nonce: s, ...f } = a, d = fc(Xy, r), p = kT(Xy, r), m = Xe(o, d.onViewportChange), v = y.useRef(0);
    return /* @__PURE__ */ S.jsxs(S.Fragment, { children: [
      /* @__PURE__ */ S.jsx(
        "style",
        {
          dangerouslySetInnerHTML: {
            __html: "[data-radix-select-viewport]{scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;}[data-radix-select-viewport]::-webkit-scrollbar{display:none}"
          },
          nonce: s
        }
      ),
      /* @__PURE__ */ S.jsx(sc.Slot, { scope: r, children: /* @__PURE__ */ S.jsx(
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
          onScroll: Pe(f.onScroll, (C) => {
            const h = C.currentTarget, { contentWrapper: x, shouldExpandOnScrollRef: w } = p;
            if (w != null && w.current && x) {
              const _ = Math.abs(v.current - h.scrollTop);
              if (_ > 0) {
                const E = window.innerHeight - bn * 2, R = parseFloat(x.style.minHeight), O = parseFloat(x.style.height), V = Math.max(R, O);
                if (V < E) {
                  const z = V + _, M = Math.min(E, z), N = z - M;
                  x.style.height = M + "px", x.style.bottom === "0px" && (h.scrollTop = N > 0 ? N : 0, x.style.justifyContent = "flex-end");
                }
              }
            }
            v.current = h.scrollTop;
          })
        }
      ) })
    ] });
  }, "SelectViewport")
), XT = "SelectGroup", [U2, L2] = zi(XT), qd = "SelectItem", [$T, nb] = zi(qd), QT = /* @__PURE__ */ y.forwardRef(
  /* @__PURE__ */ qe(function(a, o) {
    const {
      __scopeSelect: r,
      value: s,
      disabled: f = !1,
      textValue: d,
      ...p
    } = a, m = ni(qd, r), v = fc(qd, r), C = m.value === s, [h, x] = y.useState(d ?? ""), [w, _] = y.useState(!1), E = In(
      (M) => {
        var N;
        return (N = v.itemRefCallback) == null ? void 0 : N.call(v, M, s, f);
      }
    ), R = Xe(o, E), O = ul(), V = y.useRef("touch");
    function z(M) {
      m.hasConsumerStoppedPropagationRef.current = M.isPropagationStopped(), m.onUserSelect(s), m.onOpenChange(!1);
    }
    return qe(z, "handleSelect"), /* @__PURE__ */ S.jsx(
      $T,
      {
        scope: r,
        value: s,
        disabled: f,
        textId: O,
        isSelected: C,
        onItemTextChange: y.useCallback((M) => {
          x((N) => N || ((M == null ? void 0 : M.textContent) ?? "").trim());
        }, []),
        children: /* @__PURE__ */ S.jsx(
          sc.ItemSlot,
          {
            scope: r,
            value: s,
            disabled: f,
            textValue: h,
            children: /* @__PURE__ */ S.jsx(
              We.div,
              {
                role: "option",
                "aria-labelledby": O,
                "data-highlighted": w ? "" : void 0,
                "aria-selected": C && w,
                "data-state": C ? "checked" : "unchecked",
                "aria-disabled": f || void 0,
                "data-disabled": f ? "" : void 0,
                tabIndex: f ? void 0 : -1,
                ...p,
                ref: R,
                onFocus: Pe(p.onFocus, () => _(!0)),
                onBlur: Pe(p.onBlur, () => _(!1)),
                onClick: Pe(p.onClick, (M) => {
                  f || V.current !== "mouse" && z(M);
                }),
                onPointerUp: Pe(p.onPointerUp, (M) => {
                  f || V.current === "mouse" && z(M);
                }),
                onPointerDown: Pe(p.onPointerDown, (M) => {
                  V.current = M.pointerType;
                }),
                onPointerMove: Pe(p.onPointerMove, (M) => {
                  var N;
                  V.current = M.pointerType, f ? (N = v.onItemLeave) == null || N.call(v) : V.current === "mouse" && M.currentTarget.focus({ preventScroll: !0 });
                }),
                onPointerLeave: Pe(p.onPointerLeave, (M) => {
                  var N;
                  M.currentTarget === document.activeElement && ((N = v.onItemLeave) == null || N.call(v));
                }),
                onKeyDown: Pe(p.onKeyDown, (M) => {
                  var H;
                  f || M.target !== M.currentTarget || ((H = v.searchRef) == null ? void 0 : H.current) !== "" && M.key === " " || (_T.includes(M.key) && z(M), M.key === " " && M.preventDefault());
                })
              }
            )
          }
        )
      }
    );
  }, "SelectItem")
), zu = "SelectItemText", ZT = /* @__PURE__ */ y.forwardRef(
  /* @__PURE__ */ qe(function(a, o) {
    const { __scopeSelect: r, className: s, style: f, ...d } = a, p = ni(zu, r), m = fc(zu, r), v = nb(zu, r), C = OT(zu, r), [h, x] = y.useState(null), w = In(
      (z) => {
        var M;
        return (M = m.itemTextRefCallback) == null ? void 0 : M.call(m, z, v.value, v.disabled);
      }
    ), _ = Xe(
      o,
      x,
      v.onItemTextChange,
      w
    ), E = h == null ? void 0 : h.textContent, R = y.useMemo(
      () => /* @__PURE__ */ S.jsx("option", { value: v.value, disabled: v.disabled, children: E }, v.value),
      [v.disabled, v.value, E]
    ), { onNativeOptionAdd: O, onNativeOptionRemove: V } = C;
    return nt(() => (O(R), () => V(R)), [O, V, R]), /* @__PURE__ */ S.jsxs(S.Fragment, { children: [
      /* @__PURE__ */ S.jsx(We.span, { id: v.textId, ...d, ref: _ }),
      v.isSelected && p.valueNode && !p.valueNodeHasChildren && !$o(p.value) ? La.createPortal(d.children, p.valueNode) : null
    ] });
  }, "SelectItemText")
), KT = "SelectItemIndicator", JT = /* @__PURE__ */ y.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ qe(function(a, o) {
    const { __scopeSelect: r, ...s } = a;
    return nb(KT, r).isSelected ? /* @__PURE__ */ S.jsx(We.span, { "aria-hidden": !0, ...s, ref: o }) : null;
  }, "SelectItemIndicator")
), WT = "SelectBubbleInput", e2 = /* @__PURE__ */ y.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ qe(function({ __scopeSelect: a, ...o }, r) {
    const s = ni(WT, a), { value: f, onValueChange: d, required: p, disabled: m, name: v, autoComplete: C, form: h, userSelection: x } = s, { nativeOptions: w, nativeSelectKey: _ } = s, E = y.useRef(null), R = Xe(r, E), O = f ?? "", V = y.useRef(O), z = y.useRef(x), M = y.useRef(!1), N = Array.from(w).some(
      (H) => (H.props.value ?? "") === ""
    );
    return y.useEffect(() => {
      const H = E.current;
      if (!H) return;
      const I = window.HTMLSelectElement.prototype, K = Object.getOwnPropertyDescriptor(
        I,
        "value"
      ).set, W = x !== null && x !== z.current;
      z.current = x;
      const ae = V.current !== O;
      V.current = O;
      const ie = W && ae;
      if (W && !ae && x.value !== O && !x.hasConsumerStoppedPropagation && K) {
        M.current = !0;
        try {
          K.call(H, x.value), H.dispatchEvent(new Event("change", { bubbles: !0 }));
        } finally {
          M.current = !1, K.call(H, O);
        }
        return;
      }
      const fe = ie && !x.hasConsumerStoppedPropagation;
      if (ae && K) {
        const de = new Event("change", { bubbles: fe });
        K.call(H, O), H.dispatchEvent(de);
      }
    }, [O, x]), /* @__PURE__ */ S.jsxs(
      We.select,
      {
        "aria-hidden": !0,
        required: p,
        tabIndex: -1,
        name: v,
        autoComplete: C,
        disabled: m,
        form: h,
        onChange: (H) => {
          M.current || d(H.target.value);
        },
        ...o,
        style: { ...yT, ...o.style },
        ref: R,
        defaultValue: O,
        children: [
          $o(f) && !N ? /* @__PURE__ */ S.jsx("option", { value: "" }) : null,
          Array.from(w)
        ]
      },
      _
    );
  }, "SelectBubbleInput")
);
function lb(n) {
  return typeof n == "function";
}
qe(lb, "isFunction");
function $o(n) {
  return n === "" || n === void 0;
}
qe($o, "shouldShowPlaceholder");
function Ag(n) {
  const a = In(n), o = y.useRef(""), r = y.useRef(0), s = y.useCallback(
    (d) => {
      const p = o.current + d;
      a(p);
      function m(v) {
        o.current = v, window.clearTimeout(r.current), v !== "" && (r.current = window.setTimeout(() => m(""), 1e3));
      }
      qe(m, "updateSearch"), m(p);
    },
    [a]
  ), f = y.useCallback(() => {
    o.current = "", window.clearTimeout(r.current);
  }, []);
  return y.useEffect(() => () => window.clearTimeout(r.current), []), [o, s, f];
}
qe(Ag, "useTypeaheadSearch");
function Dg(n, a, o) {
  const s = a.length > 1 && Array.from(a).every((v) => v === a[0]) ? a[0] : a, f = o ? n.indexOf(o) : -1;
  let d = ib(n, Math.max(f, 0));
  s.length === 1 && (d = d.filter((v) => v !== o));
  const m = d.find(
    (v) => v.textValue.toLowerCase().startsWith(s.toLowerCase())
  );
  return m !== o ? m : void 0;
}
qe(Dg, "findNextItem");
function ib(n, a) {
  return n.map((o, r) => n[(a + r) % n.length]);
}
qe(ib, "wrapArray");
const Mg = "__praxis_empty__";
function t2(n) {
  return null;
}
function yd(n) {
  if (n === void 0) return;
  const a = Array.isArray(n) ? String(n[0] ?? "") : String(n);
  return a === "" ? Mg : a;
}
function n2(n) {
  return n === Mg ? "" : n;
}
function ab(n, a) {
  if (n && n.length > 0)
    return n.map((r) => ({
      value: String(r.value),
      label: r.label,
      disabled: r.disabled
    }));
  const o = [];
  return Oi.Children.forEach(a, (r) => {
    if (Oi.isValidElement(r)) {
      if (r.type === Oi.Fragment) {
        const s = r.props;
        o.push(...ab(void 0, s.children));
        return;
      }
      if (r.type === "option" || r.type === t2) {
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
const ft = Oi.forwardRef(
  function({ className: a = "", variant: o = "secondary", ...r }, s) {
    return /* @__PURE__ */ S.jsx("button", { ref: s, className: `pu-button pu-button--${o} ${a}`.trim(), ...r });
  }
);
function $l({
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
  "aria-label": x,
  "aria-labelledby": w,
  "aria-describedby": _,
  "aria-invalid": E,
  title: R,
  tabIndex: O,
  autoFocus: V
}) {
  const z = ab(C, h), M = yd(a), N = yd(o);
  function H(I) {
    const Y = n2(I);
    s == null || s(Y), r && r({
      target: { value: Y, name: p ?? "" },
      currentTarget: { value: Y, name: p ?? "" }
    });
  }
  return /* @__PURE__ */ S.jsxs(
    AT,
    {
      value: M,
      defaultValue: N,
      onValueChange: H,
      disabled: f,
      required: d,
      name: p,
      children: [
        /* @__PURE__ */ S.jsxs(
          MT,
          {
            id: m,
            className: `pu-select ${n}`.trim(),
            "aria-label": x,
            "aria-labelledby": w,
            "aria-describedby": _,
            "aria-invalid": E,
            title: R,
            tabIndex: O,
            autoFocus: V,
            children: [
              /* @__PURE__ */ S.jsx(zT, { placeholder: v }),
              /* @__PURE__ */ S.jsx(jT, { className: "pu-select-icon", children: /* @__PURE__ */ S.jsx(xw, { "aria-hidden": "true", size: 15 }) })
            ]
          }
        ),
        /* @__PURE__ */ S.jsx(VT, { children: /* @__PURE__ */ S.jsx(IT, { className: "pu-select-content", position: "popper", sideOffset: 4, children: /* @__PURE__ */ S.jsx(FT, { className: "pu-select-viewport", children: z.map((I, Y) => {
          const K = yd(I.value) ?? Mg;
          return /* @__PURE__ */ S.jsxs(
            QT,
            {
              value: K,
              disabled: I.disabled,
              className: "pu-select-item",
              children: [
                /* @__PURE__ */ S.jsx(JT, { className: "pu-select-indicator", children: /* @__PURE__ */ S.jsx(d0, { "aria-hidden": "true", size: 14 }) }),
                /* @__PURE__ */ S.jsx(ZT, { children: I.label })
              ]
            },
            `${K}-${Y}`
          );
        }) }) }) })
      ]
    }
  );
}
function Io({ className: n = "", ...a }) {
  return /* @__PURE__ */ S.jsx("input", { className: `pu-input ${n}`.trim(), ...a });
}
const l2 = Oi.forwardRef(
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
    onCheckedChange: x,
    onChange: w
  }, _) {
    return /* @__PURE__ */ S.jsx(
      S_,
      {
        ref: _,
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
          x == null || x(E), w && w({
            target: { checked: E === !0, value: p ?? "on", name: d ?? "" },
            currentTarget: { checked: E === !0, value: p ?? "on", name: d ?? "" }
          });
        },
        children: /* @__PURE__ */ S.jsx(w_, { className: "pu-checkbox-indicator", children: /* @__PURE__ */ S.jsx(d0, { "aria-hidden": "true", size: 12, strokeWidth: 2.75 }) })
      }
    );
  }
), i2 = nT, a2 = iT;
function o2({
  className: n = "",
  align: a = "end",
  sideOffset: o = 6,
  ...r
}) {
  return /* @__PURE__ */ S.jsx(rT, { children: /* @__PURE__ */ S.jsx(
    uT,
    {
      align: a,
      sideOffset: o,
      className: `pu-popover ${n}`.trim(),
      ...r
    }
  ) });
}
function r2({ className: n = "", ...a }) {
  return /* @__PURE__ */ S.jsx("textarea", { className: `pu-textarea ${n}`.trim(), ...a });
}
function ku({ tone: n, children: a }) {
  return /* @__PURE__ */ S.jsx("span", { className: `pu-badge pu-badge--${n}`, children: a });
}
const ob = ME;
function rb({ title: n, description: a, closeLabel: o, restoreFocusRef: r, children: s }) {
  return /* @__PURE__ */ S.jsxs(zE, { children: [
    /* @__PURE__ */ S.jsx(jE, { className: "pu-overlay" }),
    /* @__PURE__ */ S.jsxs(HE, { className: "pu-modal", onCloseAutoFocus: (f) => {
      const d = r == null ? void 0 : r.current;
      d != null && d.isConnected && (f.preventDefault(), d.focus());
    }, children: [
      /* @__PURE__ */ S.jsxs("div", { className: "pu-modal-heading", children: [
        /* @__PURE__ */ S.jsxs("div", { children: [
          /* @__PURE__ */ S.jsx(BE, { className: "pu-drawer-title", children: n }),
          /* @__PURE__ */ S.jsx(PE, { className: "pu-drawer-description", children: a })
        ] }),
        /* @__PURE__ */ S.jsx(GE, { className: "pu-icon-button", "aria-label": o, children: /* @__PURE__ */ S.jsx(Ew, { "aria-hidden": "true", size: 18 }) })
      ] }),
      /* @__PURE__ */ S.jsx("div", { className: "pu-modal-body", children: s })
    ] })
  ] });
}
let ju = 0;
const ub = "praxis.console.inspectorWidth";
function $y() {
  try {
    const n = window.localStorage.getItem(ub);
    if (!n) return;
    const a = Number(n);
    if (Number.isFinite(a)) return Math.min(720, Math.max(340, Math.round(a)));
  } catch {
  }
}
function Qy(n) {
  try {
    window.localStorage.setItem(ub, String(n));
  } catch {
  }
}
function cb({ open: n, title: a, description: o, collapseLabel: r, onClose: s, children: f }) {
  const d = y.useRef(null), [p, m] = y.useState(!1);
  y.useEffect(() => {
    if (!n) return;
    ju += 1, document.documentElement.dataset.praxisInspectorOpen = "true";
    const h = $y();
    h && document.documentElement.style.setProperty("--praxis-inspector-width", `${h}px`);
    function x(w) {
      w.key === "Escape" && (document.querySelector('[role="dialog"], [role="alertdialog"]') || s());
    }
    return window.addEventListener("keydown", x), () => {
      window.removeEventListener("keydown", x), ju = Math.max(0, ju - 1), ju === 0 && delete document.documentElement.dataset.praxisInspectorOpen;
    };
  }, [n, s]);
  function v(h) {
    var O;
    h.preventDefault();
    const x = h.clientX, w = ((O = d.current) == null ? void 0 : O.getBoundingClientRect().width) || $y() || 460;
    let _ = w;
    m(!0);
    function E(V) {
      _ = Math.min(720, Math.max(340, Math.round(w + (x - V.clientX)))), document.documentElement.style.setProperty("--praxis-inspector-width", `${_}px`);
    }
    function R() {
      m(!1), Qy(_), window.removeEventListener("mousemove", E), window.removeEventListener("mouseup", R);
    }
    window.addEventListener("mousemove", E), window.addEventListener("mouseup", R);
  }
  function C() {
    document.documentElement.style.setProperty("--praxis-inspector-width", "460px"), Qy(460);
  }
  return !n || typeof document > "u" ? null : La.createPortal(
    /* @__PURE__ */ S.jsxs("aside", { ref: d, className: "praxis-inspector-pane pu-inspector", role: "complementary", "aria-label": a, children: [
      /* @__PURE__ */ S.jsx(
        "div",
        {
          className: "praxis-inspector-resizer",
          role: "separator",
          "aria-orientation": "vertical",
          "data-resizing": p ? "true" : void 0,
          onMouseDown: v,
          onDoubleClick: C
        }
      ),
      /* @__PURE__ */ S.jsxs("div", { className: "pu-drawer-heading", children: [
        /* @__PURE__ */ S.jsxs("div", { children: [
          /* @__PURE__ */ S.jsx("h2", { className: "pu-drawer-title", children: a }),
          o ? /* @__PURE__ */ S.jsx("p", { className: "pu-drawer-description", children: o }) : null
        ] }),
        /* @__PURE__ */ S.jsxs("button", { type: "button", className: "pu-collapse-btn", onClick: s, "aria-label": r, children: [
          /* @__PURE__ */ S.jsx(Cw, { "aria-hidden": "true", size: 16 }),
          /* @__PURE__ */ S.jsx("span", { children: r })
        ] })
      ] }),
      /* @__PURE__ */ S.jsx("div", { className: "pu-drawer-body", children: f })
    ] }),
    document.body
  );
}
function u2({ actions: n, moreLabel: a, maxInline: o = 3 }) {
  const [r, s] = y.useState(!1), [f, d] = y.useState(), p = y.useRef(null), m = y.useRef(null), v = n.slice(0, o), C = n.slice(o);
  y.useEffect(() => {
    if (!r) return;
    function x(E) {
      p.current && !p.current.contains(E.target) && s(!1);
    }
    function w(E) {
      E.key === "Escape" && s(!1);
    }
    function _() {
      s(!1);
    }
    return document.addEventListener("mousedown", x), document.addEventListener("keydown", w), window.addEventListener("scroll", _, !0), () => {
      document.removeEventListener("mousedown", x), document.removeEventListener("keydown", w), window.removeEventListener("scroll", _, !0);
    };
  }, [r]);
  function h(x) {
    var _;
    if (x.stopPropagation(), r) {
      s(!1);
      return;
    }
    const w = (_ = m.current) == null ? void 0 : _.getBoundingClientRect();
    w && (w.width > 0 || w.height > 0) ? d({ position: "fixed", top: w.bottom + 4, right: Math.max(8, window.innerWidth - w.right) }) : d(void 0), s(!0);
  }
  return /* @__PURE__ */ S.jsxs(
    "div",
    {
      ref: p,
      className: "pu-row-actions",
      onClick: (x) => x.stopPropagation(),
      onKeyDown: (x) => {
        (x.key === "Enter" || x.key === " ") && x.stopPropagation();
      },
      children: [
        v.map((x) => /* @__PURE__ */ S.jsx(
          "button",
          {
            type: "button",
            disabled: x.disabled,
            className: `pu-row-action-btn${x.variant && x.variant !== "default" ? ` pu-row-action-btn--${x.variant}` : ""}`,
            onClick: (w) => {
              w.stopPropagation(), x.onClick(w);
            },
            children: x.label
          },
          x.key
        )),
        C.length > 0 && /* @__PURE__ */ S.jsxs("div", { className: "pu-row-actions-more", children: [
          /* @__PURE__ */ S.jsx(
            "button",
            {
              ref: m,
              type: "button",
              className: "pu-row-action-btn pu-row-action-btn--icon",
              "aria-label": a,
              "aria-haspopup": "menu",
              "aria-expanded": r,
              onClick: h,
              children: /* @__PURE__ */ S.jsx(Sw, { "aria-hidden": "true", size: 15 })
            }
          ),
          r && /* @__PURE__ */ S.jsx("div", { className: "pu-row-actions-menu", role: "menu", style: f, children: C.map((x) => /* @__PURE__ */ S.jsx(
            "button",
            {
              type: "button",
              role: "menuitem",
              disabled: x.disabled,
              className: `pu-row-actions-item${x.variant === "danger" ? " pu-row-actions-item--danger" : ""}`,
              onClick: (w) => {
                w.stopPropagation(), s(!1), x.onClick(w);
              },
              children: x.label
            },
            x.key
          )) })
        ] })
      ]
    }
  );
}
const c2 = {
  creditIncrease: "Add",
  creditDecrease: "Deduct",
  creditDirection: "Adjustment type",
  creditChangePreview: "Change",
  noCreditAccount: "No credit account in range",
  creditPeriods: "Across overlapping billing cycles",
  costUnit: "1,000,000 micros per currency unit",
  callRange: "In selected range",
  completedLabel: "Succeeded",
  failedLabel: "Failed",
  cancelledLabel: "Cancelled",
  rejectedLabel: "Rejected",
  ledgerUsage: "Usage charge",
  ledgerAdjustment: "Credit adjustment",
  pageRows: "{count} on this page",
  searchThisPage: "Search this page by policy or user ID",
  filterReset: "Clear filters",
  noMatch: "No matching policies on this page.",
  moduleEyebrow: "AI resources",
  ownTitle: "My usage",
  tenantTitle: "Organization usage",
  ownDescription: "Review your model calls and credit changes.",
  tenantDescription: "Compare member usage, provider costs and credits.",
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
  rowsPerPage: "Rows per page",
  close: "Close",
  collapse: "Collapse",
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
  creditDelta: "Amount",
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
  policyDescription: "Manage recurring limits and adjust current credits for users or the organization.",
  policyBoundary: "The organization is fixed by your signed-in identity. It cannot be selected in this screen.",
  createPolicy: "Create policy",
  editPolicy: "Edit policy",
  adjustCredits: "Adjust credits",
  policyId: "Policy ID",
  scope: "Scope",
  scopeTenant: "Organization",
  scopeOrgUnit: "Department",
  scopeRole: "Role",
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
  moreActions: "More actions",
  viewDetails: "Details",
  enableAction: "Enable",
  disableAction: "Disable",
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
  nonZeroDelta: "Enter a positive whole number.",
  plainTextReason: "Enter plain text without markup, up to 256 characters.",
  policySaved: "Policy saved.",
  adjustmentSaved: "Credit adjustment recorded.",
  conflictMessage: "This policy changed. Refresh the list and try again.",
  rateLimitMessage: "Too many changes were submitted. Wait briefly and try again.",
  identityUnavailable: "Permission verification is temporarily unavailable.",
  policyLoadFailed: "Policies could not be loaded.",
  refresh: "Refresh"
}, s2 = {
  creditIncrease: "追加",
  creditDecrease: "減額",
  creditDirection: "調整方法",
  creditChangePreview: "今回の変更",
  noCreditAccount: "対象期間の利用枠なし",
  creditPeriods: "関連する請求期間の合計",
  costUnit: "100万マイクロ単位 = 1通貨単位",
  callRange: "対象期間内",
  completedLabel: "成功",
  failedLabel: "失敗",
  cancelledLabel: "キャンセル済み",
  rejectedLabel: "拒否",
  ledgerUsage: "利用分の引き落とし",
  ledgerAdjustment: "クレジット調整",
  pageRows: "このページは {count} 件",
  searchThisPage: "このページのポリシー・ユーザー ID を検索",
  filterReset: "絞り込みを解除",
  noMatch: "このページに該当するポリシーはありません。",
  moduleEyebrow: "AI リソース",
  ownTitle: "自分の使用量",
  tenantTitle: "組織の使用量",
  ownDescription: "モデル呼び出しとクレジットの増減を確認します。",
  tenantDescription: "メンバーの利用状況、プロバイダー費用、クレジットの増減を確認します。",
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
  rowsPerPage: "1 ページの行数",
  close: "閉じる",
  collapse: "折りたたむ",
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
  creditDelta: "調整額",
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
  policyDescription: "組織と個人の定期上限を管理し、今期の残高を調整します。",
  policyBoundary: "組織はサインイン中の ID で固定され、この画面から選択または変更できません。",
  createPolicy: "ポリシーを作成",
  editPolicy: "ポリシーを編集",
  adjustCredits: "クレジットを調整",
  policyId: "ポリシー ID",
  scope: "スコープ",
  scopeTenant: "組織",
  scopeOrgUnit: "部門",
  scopeRole: "ロール",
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
  moreActions: "その他の操作",
  viewDetails: "詳細",
  enableAction: "有効化",
  disableAction: "無効化",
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
  nonZeroDelta: "正の整数を入力してください。",
  plainTextReason: "マークアップを含まない 256 文字以内のテキストを入力してください。",
  policySaved: "ポリシーを保存しました。",
  adjustmentSaved: "クレジット調整を記録しました。",
  conflictMessage: "ポリシーが変更されています。一覧を更新して再試行してください。",
  rateLimitMessage: "変更の送信回数が多すぎます。しばらく待って再試行してください。",
  identityUnavailable: "権限の確認を一時的に利用できません。",
  policyLoadFailed: "ポリシーを読み込めませんでした。",
  refresh: "更新"
}, f2 = {
  creditIncrease: "增加",
  creditDecrease: "扣减",
  creditDirection: "调整方式",
  creditChangePreview: "本次变动",
  noCreditAccount: "所选期间没有额度账户",
  creditPeriods: "按相关计费周期汇总",
  costUnit: "100 万微单位 = 1 个货币单位",
  callRange: "所选时间内",
  completedLabel: "成功",
  failedLabel: "失败",
  cancelledLabel: "已取消",
  rejectedLabel: "已拒绝",
  ledgerUsage: "用量扣减",
  ledgerAdjustment: "额度调整",
  pageRows: "本页 {count} 条",
  searchThisPage: "搜索本页策略或用户 ID",
  filterReset: "清除筛选",
  noMatch: "本页没有符合条件的策略。",
  moduleEyebrow: "AI 资源",
  ownTitle: "我的用量",
  tenantTitle: "组织用量",
  ownDescription: "查看个人额度、模型调用和扣费明细。",
  tenantDescription: "核对成员调用、额度扣减和供应商成本。",
  authorityTitle: "统计范围",
  ownAuthority: "仅统计你的个人额度账户和调用。",
  tenantAuthority: "仅统计当前企业的账户和调用。",
  rangeLabel: "时间范围",
  range7: "最近 7 天",
  range30: "最近 30 天",
  range90: "最近 90 天",
  remainingCredits: "剩余额度",
  consumedCredits: "已用额度",
  invocationCount: "调用次数",
  totalTokens: "Token 总量",
  providerCostMicros: "供应商成本（微单位）",
  accountCount: "{count} 个额度账户",
  invocationsTab: "调用记录",
  ledgerTab: "额度明细",
  columns: "显示列",
  time: "时间",
  outcome: "结果",
  model: "模型",
  user: "用户",
  route: "路由",
  tokens: "Token 数",
  trust: "用量可信度",
  charge: "扣减额度",
  type: "类型",
  delta: "额度变动",
  balanceAfter: "变动后剩余",
  loading: "正在加载用量…",
  emptyInvocations: "此时间范围内没有调用记录。",
  emptyLedger: "所选时间内没有额度变动，请尝试更长的时间范围。",
  retry: "重试",
  resetRange: "重置时间范围",
  previous: "上一页",
  next: "下一页",
  pageNumber: "第 {page} 页",
  rowsPerPage: "每页行数",
  close: "关闭",
  collapse: "收起",
  invocationDetails: "调用详情",
  invocationDetailsDescription: "核对本次请求的结果、Token 用量和扣减额度。",
  ledgerDetails: "额度变动详情",
  ledgerDetailsDescription: "按关联 ID 核对本次增减和变动后的余额。",
  invocationId: "调用 ID",
  requestId: "请求 ID",
  userId: "用户 ID",
  provider: "供应商",
  providerModel: "供应商模型",
  protocol: "协议",
  reachedProvider: "请求已送达供应商",
  usageSource: "用量来源",
  usageTrusted: "用量可信",
  inputTokens: "输入 Token",
  outputTokens: "输出 Token",
  cacheReadTokens: "缓存读取 Token",
  cacheWriteTokens: "缓存写入 Token",
  chargedCredits: "扣减额度",
  occurredAt: "发生时间",
  recordedAt: "记录时间",
  entryId: "条目 ID",
  accountId: "账户 ID",
  referenceId: "关联 ID",
  entryType: "条目类型",
  creditDelta: "调整数量",
  consumedAfter: "变动后已用额度",
  remainingAfter: "变动后余额",
  createdAt: "创建时间",
  trusted: "可信",
  untrusted: "不可信",
  yes: "是",
  no: "否",
  unavailable: "用量数据暂时不可用。",
  permissionDenied: "你没有查看该用量范围的权限。",
  invalidQuery: "所选用量时间范围无效或已经过期。",
  invalidResponse: "返回的用量记录不完整，请刷新重试。",
  requestFailed: "无法加载用量数据。",
  openDetails: "打开 {id} 的详情",
  toggleColumn: "显示{column}",
  policyTitle: "用量与额度策略",
  policyDescription: "为企业或指定成员设置周期额度。临时调整余额只影响当前周期。",
  policyBoundary: "组织由当前登录身份确定，不能在此页面选择或切换。",
  createPolicy: "新建策略",
  editPolicy: "编辑策略",
  adjustCredits: "调整额度",
  policyId: "策略 ID",
  scope: "范围",
  scopeTenant: "组织",
  scopeOrgUnit: "部门",
  scopeRole: "角色",
  scopeUser: "用户",
  subjectId: "适用成员",
  period: "周期",
  periodDaily: "每日",
  periodMonthly: "每月",
  baseCredits: "基础额度",
  status: "状态",
  statusActive: "启用",
  statusDisabled: "停用",
  revision: "版本",
  actions: "操作",
  moreActions: "更多操作",
  viewDetails: "详情",
  enableAction: "启用",
  disableAction: "停用",
  searchPolicies: "搜索策略",
  allStatuses: "全部状态",
  allScopes: "全部范围",
  emptyPolicies: "当前条件下没有策略。",
  policyCreateDescription: "选择企业或成员，设置每个周期可使用的额度。",
  policyEditDescription: "可修改后续周期的基础额度或停用策略。适用范围和周期保持不变。",
  adjustDescription: "增加或扣减本期余额。调整金额和原因将写入审计记录。",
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
  nonZeroDelta: "请输入正整数。",
  plainTextReason: "请输入不含标记、最多 256 个字符的纯文本。",
  policySaved: "策略已保存。",
  adjustmentSaved: "额度调整已记录。",
  conflictMessage: "策略已发生变化，请刷新列表后重试。",
  rateLimitMessage: "提交过于频繁，请稍后重试。",
  identityUnavailable: "权限校验暂时不可用。",
  policyLoadFailed: "无法加载策略。",
  refresh: "刷新"
}, d2 = {
  "en-US": c2,
  "zh-CN": f2,
  "ja-JP": s2
};
function g2(n) {
  const a = n.trim().toLowerCase();
  return a === "zh" || a.startsWith("zh-") ? "zh-CN" : a === "ja" || a.startsWith("ja-") ? "ja-JP" : "en-US";
}
function sb(n) {
  const a = g2(n), o = d2[a], r = new Intl.NumberFormat(a, { maximumFractionDigits: 0 }), s = new Intl.NumberFormat(a, { maximumFractionDigits: 0, signDisplay: "always" }), f = new Intl.DateTimeFormat(a, { dateStyle: "medium", timeStyle: "short" });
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
const fb = [], Ra = () => ({ pageIndex: 0, cursors: [void 0] });
function p2({ host: n, scope: a }) {
  const o = y.useMemo(() => sb(n.locale), [n.locale]), [r, s] = y.useState(30), [f, d] = y.useState(() => Zy(30)), [p, m] = y.useState("invocations"), [v, C] = y.useState({ loading: !0 }), [h, x] = y.useState({ loading: !0 }), [w, _] = y.useState({ loading: !1 }), [E, R] = y.useState(Ra), [O, V] = y.useState(Ra), [z, M] = y.useState(20), [N, H] = y.useState(20), [I, Y] = y.useState(0), [K, W] = y.useState(0), [ae, ie] = y.useState(0), [fe, de] = y.useState(), [pe, X] = y.useState(), J = n.hasCapability(g0[a]);
  if (y.useEffect(() => {
    if (!J) return;
    const $ = new AbortController();
    return C((ue) => ({ loading: !0, value: ue.value })), Tw(n, a, f, $.signal).then(
      (ue) => C({ loading: !1, value: ue }),
      (ue) => {
        $.signal.aborted || C((he) => ({ loading: !1, value: he.value, error: xd(ue) }));
      }
    ), () => $.abort();
  }, [J, n, a, I, f]), y.useEffect(() => {
    if (!J || p !== "invocations") return;
    const $ = new AbortController();
    x((he) => ({ loading: !0, value: he.value }));
    const ue = E.cursors[E.pageIndex];
    return Ow(n, a, f, ue, $.signal, z).then(
      (he) => x({ loading: !1, value: he }),
      (he) => {
        $.signal.aborted || x((Ue) => ({ loading: !1, value: Ue.value, error: xd(he) }));
      }
    ), () => $.abort();
  }, [J, n, a, K, E, z, f, p]), y.useEffect(() => {
    if (!J || p !== "ledger") return;
    const $ = new AbortController();
    _((he) => ({ loading: !0, value: he.value }));
    const ue = O.cursors[O.pageIndex];
    return Aw(n, a, f, ue, $.signal, N).then(
      (he) => _({ loading: !1, value: he }),
      (he) => {
        $.signal.aborted || _((Ue) => ({ loading: !1, value: Ue.value, error: xd(he) }));
      }
    ), () => $.abort();
  }, [J, n, a, ae, O, N, f, p]), !J)
    return /* @__PURE__ */ S.jsx("main", { className: "pu-page", children: /* @__PURE__ */ S.jsx(Fu, { kind: "denied", message: o.text("permissionDenied") }) });
  function Z($) {
    const ue = Zy($);
    s($), d(ue), R(Ra()), V(Ra()), de(void 0), X(void 0), C({ loading: !0 }), x({ loading: p === "invocations" }), _({ loading: p === "ledger" });
  }
  function oe() {
    p === "invocations" ? W(($) => $ + 1) : ie(($) => $ + 1);
  }
  return /* @__PURE__ */ S.jsxs("main", { className: "pu-page", children: [
    /* @__PURE__ */ S.jsxs("header", { className: "pu-page-header", children: [
      /* @__PURE__ */ S.jsxs("div", { children: [
        /* @__PURE__ */ S.jsx("h1", { children: o.text(a === "own" ? "ownTitle" : "tenantTitle") }),
        /* @__PURE__ */ S.jsx("p", { className: "pu-page-description", children: o.text(a === "own" ? "ownDescription" : "tenantDescription") })
      ] }),
      /* @__PURE__ */ S.jsxs("label", { className: "pu-range-control", children: [
        /* @__PURE__ */ S.jsx("span", { children: o.text("rangeLabel") }),
        /* @__PURE__ */ S.jsx(
          $l,
          {
            "aria-label": o.text("rangeLabel"),
            value: r,
            onChange: ($) => Z(Number($.target.value)),
            options: [
              { value: 7, label: o.text("range7") },
              { value: 30, label: o.text("range30") },
              { value: 90, label: o.text("range90") }
            ]
          }
        ),
        /* @__PURE__ */ S.jsxs("small", { className: "pu-authority-range", children: [
          o.dateTime(f.fromMs),
          " – ",
          o.dateTime(f.toMs)
        ] })
      ] })
    ] }),
    /* @__PURE__ */ S.jsx(m2, { state: v, scope: a, t: o, onRetry: () => Y(($) => $ + 1) }),
    /* @__PURE__ */ S.jsxs("div", { "data-praxis-tabs": !0, role: "tablist", "aria-label": o.text(a === "own" ? "ownTitle" : "tenantTitle"), children: [
      /* @__PURE__ */ S.jsx(ft, { variant: "ghost", role: "tab", id: "usage-invocations", "aria-controls": "usage-panel", tabIndex: p === "invocations" ? 0 : -1, "aria-selected": p === "invocations", onClick: () => m("invocations"), children: o.text("invocationsTab") }),
      /* @__PURE__ */ S.jsx(ft, { variant: "ghost", role: "tab", id: "usage-ledger", "aria-controls": "usage-panel", tabIndex: p === "ledger" ? 0 : -1, "aria-selected": p === "ledger", onClick: () => m("ledger"), children: o.text("ledgerTab") })
    ] }),
    /* @__PURE__ */ S.jsx("section", { className: "pu-workspace", id: "usage-panel", role: "tabpanel", "aria-labelledby": `usage-${p}`, children: p === "invocations" ? /* @__PURE__ */ S.jsx(
      h2,
      {
        state: h,
        navigation: E,
        setNavigation: R,
        pageSize: z,
        onPageSizeChange: ($) => {
          M($), R(Ra());
        },
        scope: a,
        t: o,
        onSelect: ($) => de((ue) => (ue == null ? void 0 : ue.invocationId) === $.invocationId ? void 0 : $),
        onRetry: oe
      }
    ) : /* @__PURE__ */ S.jsx(
      v2,
      {
        state: w,
        navigation: O,
        setNavigation: V,
        pageSize: N,
        onPageSizeChange: ($) => {
          H($), V(Ra());
        },
        t: o,
        onSelect: ($) => X((ue) => (ue == null ? void 0 : ue.entryId) === $.entryId ? void 0 : $),
        onRetry: oe
      }
    ) }),
    /* @__PURE__ */ S.jsx(y2, { value: fe, onOpenChange: ($) => {
      $ || de(void 0);
    }, t: o, scope: a }),
    /* @__PURE__ */ S.jsx(x2, { value: pe, onOpenChange: ($) => {
      $ || X(void 0);
    }, t: o })
  ] });
}
function m2({ state: n, scope: a, t: o, onRetry: r }) {
  if (!n.value && n.loading)
    return /* @__PURE__ */ S.jsx("section", { className: "pu-summary", "data-scope": a, "aria-busy": "true", "aria-label": o.text("loading"), children: Array.from({ length: a === "tenant" ? 5 : 4 }, (m, v) => /* @__PURE__ */ S.jsxs("div", { className: "pu-summary-item", children: [
      /* @__PURE__ */ S.jsx("span", { className: "pu-skeleton pu-skeleton-label" }),
      /* @__PURE__ */ S.jsx("span", { className: "pu-skeleton pu-skeleton-value" })
    ] }, v)) });
  if (!n.value && n.error)
    return /* @__PURE__ */ S.jsx(Fu, { kind: "error", message: Xu(o, n.error), action: o.text("retry"), onAction: r });
  if (!n.value) return null;
  const s = n.value, f = s.usage.inputTokens + s.usage.outputTokens + s.usage.cacheReadTokens + s.usage.cacheWriteTokens, d = s.balance.accountCount > 0, p = [
    { label: o.text("remainingCredits"), value: d ? o.number(s.balance.remainingCreditUnits) : "—", note: d ? o.text("accountCount", { count: o.number(s.balance.accountCount) }) : o.text("noCreditAccount") },
    { label: o.text("consumedCredits"), value: d ? o.number(s.balance.consumedCreditUnits) : "—", note: d ? o.text("creditPeriods") : void 0 },
    { label: o.text("invocationCount"), value: o.number(s.usage.invocationCount), note: o.text("callRange") },
    { label: o.text("totalTokens"), value: o.number(f), note: o.text("callRange") },
    ...a === "tenant" ? [{ label: o.text("providerCostMicros"), value: s.usage.providerCostMicros == null ? "—" : o.number(s.usage.providerCostMicros), note: o.text("costUnit") }] : []
  ];
  return /* @__PURE__ */ S.jsxs("section", { className: "pu-summary", "data-scope": a, "aria-busy": n.loading, children: [
    p.map((m) => /* @__PURE__ */ S.jsxs("div", { className: "pu-summary-item", children: [
      /* @__PURE__ */ S.jsx("span", { children: m.label }),
      /* @__PURE__ */ S.jsx("strong", { children: m.value }),
      m.note ? /* @__PURE__ */ S.jsx("small", { children: m.note }) : null
    ] }, m.label)),
    n.error ? /* @__PURE__ */ S.jsxs("div", { className: "pu-summary-warning", role: "status", children: [
      Xu(o, n.error),
      " ",
      /* @__PURE__ */ S.jsx(ft, { variant: "ghost", onClick: r, children: o.text("retry") })
    ] }) : null
  ] });
}
function h2({ state: n, navigation: a, setNavigation: o, pageSize: r, onPageSizeChange: s, scope: f, t: d, onSelect: p, onRetry: m }) {
  var w;
  const [v, C] = y.useState({ protocol: !1, route: !1 }), h = y.useMemo(() => [
    { id: "time", enableHiding: !1, header: d.text("time"), cell: ({ row: _ }) => /* @__PURE__ */ S.jsx("time", { dateTime: new Date(_.original.occurredAtMs).toISOString(), children: d.dateTime(_.original.occurredAtMs) }) },
    { id: "outcome", header: d.text("outcome"), cell: ({ row: _ }) => /* @__PURE__ */ S.jsx(ku, { tone: S2(_.original.outcome), children: pb(_.original.outcome, d) }) },
    { id: "model", header: d.text("model"), cell: ({ row: _ }) => /* @__PURE__ */ S.jsxs("span", { className: "pu-primary-cell", children: [
      /* @__PURE__ */ S.jsx("strong", { children: _.original.providerModel }),
      /* @__PURE__ */ S.jsx("small", { children: _.original.provider })
    ] }) },
    ...f === "tenant" ? [{ id: "user", header: d.text("user"), cell: ({ row: _ }) => /* @__PURE__ */ S.jsx("code", { children: _.original.userId }) }] : [],
    { id: "route", header: d.text("route"), cell: ({ row: _ }) => /* @__PURE__ */ S.jsx("code", { children: _.original.routeKey }) },
    { id: "protocol", header: d.text("protocol"), cell: ({ row: _ }) => _.original.protocol },
    { id: "tokens", header: d.text("tokens"), cell: ({ row: _ }) => d.number(b2(_.original)) },
    { id: "trust", header: d.text("trust"), cell: ({ row: _ }) => /* @__PURE__ */ S.jsx(ku, { tone: _.original.usageTrusted ? "success" : "warning", children: d.text(_.original.usageTrusted ? "trusted" : "untrusted") }) },
    { id: "charge", header: d.text("charge"), cell: ({ row: _ }) => d.number(_.original.chargedCreditUnits) }
  ], [p, f, d]), x = $d({ data: ((w = n.value) == null ? void 0 : w.items) ?? fb, columns: h, manualPagination: !0, getCoreRowModel: Xd(), state: { columnVisibility: v }, onColumnVisibilityChange: C });
  return /* @__PURE__ */ S.jsx(
    db,
    {
      table: x,
      state: n,
      navigation: a,
      setNavigation: o,
      pageSize: r,
      onPageSizeChange: s,
      emptyMessage: d.text("emptyInvocations"),
      t: d,
      onRetry: m,
      rowLabel: (_) => d.text("openDetails", { id: _.invocationId }),
      onSelect: p
    }
  );
}
function v2({ state: n, navigation: a, setNavigation: o, pageSize: r, onPageSizeChange: s, t: f, onSelect: d, onRetry: p }) {
  var x;
  const [m, v] = y.useState({ account: !1, reference: !1 }), C = y.useMemo(() => [
    { id: "time", enableHiding: !1, header: f.text("time"), cell: ({ row: w }) => /* @__PURE__ */ S.jsx("time", { dateTime: new Date(w.original.createdAtMs).toISOString(), children: f.dateTime(w.original.createdAtMs) }) },
    { id: "type", header: f.text("type"), cell: ({ row: w }) => /* @__PURE__ */ S.jsx(ku, { tone: "neutral", children: mb(w.original.entryType, f) }) },
    { id: "reference", header: f.text("referenceId"), cell: ({ row: w }) => /* @__PURE__ */ S.jsx("code", { children: w.original.referenceId }) },
    { id: "account", header: f.text("accountId"), cell: ({ row: w }) => /* @__PURE__ */ S.jsx("code", { children: w.original.accountId }) },
    { id: "delta", header: f.text("delta"), cell: ({ row: w }) => /* @__PURE__ */ S.jsx("span", { className: w.original.creditDeltaUnits < 0 ? "pu-negative" : "pu-positive", children: f.signedNumber(w.original.creditDeltaUnits) }) },
    { id: "balance", header: f.text("balanceAfter"), cell: ({ row: w }) => f.number(w.original.remainingAfterUnits) }
  ], [d, f]), h = $d({ data: ((x = n.value) == null ? void 0 : x.items) ?? fb, columns: C, manualPagination: !0, getCoreRowModel: Xd(), state: { columnVisibility: m }, onColumnVisibilityChange: v });
  return /* @__PURE__ */ S.jsx(
    db,
    {
      table: h,
      state: n,
      navigation: a,
      setNavigation: o,
      pageSize: r,
      onPageSizeChange: s,
      emptyMessage: f.text("emptyLedger"),
      t: f,
      onRetry: p,
      rowLabel: (w) => f.text("openDetails", { id: w.entryId }),
      onSelect: d
    }
  );
}
function db({ table: n, state: a, navigation: o, setNavigation: r, pageSize: s, onPageSizeChange: f, emptyMessage: d, t: p, onRetry: m, rowLabel: v, onSelect: C }) {
  const h = a.value;
  function x() {
    h != null && h.nextCursor && r((_) => {
      const E = _.pageIndex + 1, R = _.cursors.slice(0, E);
      return R[E] = h.nextCursor, { pageIndex: E, cursors: R };
    });
  }
  function w() {
    r((_) => ({ ..._, pageIndex: Math.max(0, _.pageIndex - 1) }));
  }
  return /* @__PURE__ */ S.jsxs(S.Fragment, { children: [
    /* @__PURE__ */ S.jsxs("div", { className: "pu-table-actions", children: [
      /* @__PURE__ */ S.jsx("span", { children: h && p.text("pageRows", { count: h.items.length }) }),
      /* @__PURE__ */ S.jsx("div", { className: "pu-columns", children: /* @__PURE__ */ S.jsxs(i2, { children: [
        /* @__PURE__ */ S.jsx(a2, { asChild: !0, children: /* @__PURE__ */ S.jsxs(ft, { type: "button", className: "pu-columns-trigger", children: [
          /* @__PURE__ */ S.jsx(bw, { "aria-hidden": "true", size: 15 }),
          p.text("columns")
        ] }) }),
        /* @__PURE__ */ S.jsx(o2, { className: "pu-columns-menu", align: "end", children: n.getAllLeafColumns().filter((_) => _.getCanHide()).map((_) => /* @__PURE__ */ S.jsxs("label", { children: [
          /* @__PURE__ */ S.jsx(
            l2,
            {
              checked: _.getIsVisible(),
              onCheckedChange: (E) => _.toggleVisibility(!!E)
            }
          ),
          /* @__PURE__ */ S.jsx("span", { children: String(_.columnDef.header) })
        ] }, _.id)) })
      ] }) })
    ] }),
    /* @__PURE__ */ S.jsxs("div", { className: "pu-table-boundary", "data-praxis-records": !0, "aria-busy": a.loading, children: [
      /* @__PURE__ */ S.jsxs("table", { className: "pu-table pu-usage-table", children: [
        /* @__PURE__ */ S.jsx("thead", { children: n.getHeaderGroups().map((_) => /* @__PURE__ */ S.jsx("tr", { children: _.headers.map((E) => /* @__PURE__ */ S.jsx("th", { "data-column": E.column.id, children: E.isPlaceholder ? null : Bu(E.column.columnDef.header, E.getContext()) }, E.id)) }, _.id)) }),
        /* @__PURE__ */ S.jsxs("tbody", { children: [
          a.loading && !h ? Array.from({ length: 6 }, (_, E) => /* @__PURE__ */ S.jsx("tr", { "aria-hidden": "true", children: n.getVisibleLeafColumns().map((R) => /* @__PURE__ */ S.jsx("td", { children: /* @__PURE__ */ S.jsx("span", { className: "pu-skeleton pu-skeleton-row" }) }, R.id)) }, E)) : null,
          !a.loading && a.error && !h ? /* @__PURE__ */ S.jsx("tr", { children: /* @__PURE__ */ S.jsx("td", { colSpan: n.getVisibleLeafColumns().length, children: /* @__PURE__ */ S.jsx(Fu, { kind: "error", message: Xu(p, a.error), action: p.text("retry"), onAction: m }) }) }) : null,
          !a.loading && !a.error && (h == null ? void 0 : h.items.length) === 0 ? /* @__PURE__ */ S.jsx("tr", { children: /* @__PURE__ */ S.jsx("td", { colSpan: n.getVisibleLeafColumns().length, children: /* @__PURE__ */ S.jsx(Fu, { kind: "empty", message: d }) }) }) : null,
          n.getRowModel().rows.map((_) => /* @__PURE__ */ S.jsx(
            "tr",
            {
              tabIndex: 0,
              "aria-label": v(_.original),
              onClick: () => C(_.original),
              onKeyDown: (E) => {
                (E.key === "Enter" || E.key === " ") && (E.preventDefault(), C(_.original));
              },
              children: _.getVisibleCells().map((E) => /* @__PURE__ */ S.jsx("td", { "data-column": E.column.id, "data-label": typeof E.column.columnDef.header == "string" ? E.column.columnDef.header : void 0, children: Bu(E.column.columnDef.cell, E.getContext()) }, E.id))
            },
            _.id
          ))
        ] })
      ] }),
      a.loading && h ? /* @__PURE__ */ S.jsx("div", { className: "pu-table-loading", role: "status", children: p.text("loading") }) : null
    ] }),
    a.error && h ? /* @__PURE__ */ S.jsxs("div", { className: "pu-inline-error", role: "status", children: [
      Xu(p, a.error),
      " ",
      /* @__PURE__ */ S.jsx(ft, { variant: "ghost", onClick: m, children: p.text("retry") })
    ] }) : null,
    (((h == null ? void 0 : h.items.length) ?? 0) > 0 || o.pageIndex > 0) && /* @__PURE__ */ S.jsxs("footer", { className: "pu-pagination", children: [
      /* @__PURE__ */ S.jsx("span", { children: p.text("pageNumber", { page: o.pageIndex + 1 }) }),
      /* @__PURE__ */ S.jsxs("div", { className: "pu-pagination__controls", children: [
        /* @__PURE__ */ S.jsxs("label", { children: [
          /* @__PURE__ */ S.jsx("span", { children: p.text("rowsPerPage") }),
          /* @__PURE__ */ S.jsx(
            $l,
            {
              "aria-label": p.text("rowsPerPage"),
              value: s,
              onChange: (_) => f(Number(_.target.value)),
              options: [
                { value: 10, label: "10" },
                { value: 20, label: "20" },
                { value: 50, label: "50" },
                { value: 100, label: "100" }
              ]
            }
          )
        ] }),
        /* @__PURE__ */ S.jsx(ft, { onClick: w, disabled: o.pageIndex === 0 || a.loading, children: p.text("previous") }),
        /* @__PURE__ */ S.jsx(ft, { onClick: x, disabled: !(h != null && h.nextCursor) || a.loading, children: p.text("next") })
      ] })
    ] })
  ] });
}
function y2({ value: n, onOpenChange: a, t: o, scope: r }) {
  return /* @__PURE__ */ S.jsx(cb, { open: !!n, title: o.text("invocationDetails"), description: o.text("invocationDetailsDescription"), collapseLabel: o.text("collapse"), onClose: () => a(!1), children: n ? /* @__PURE__ */ S.jsx(gb, { values: [
    [o.text("invocationId"), n.invocationId],
    [o.text("requestId"), n.requestId],
    ...r === "tenant" ? [[o.text("userId"), n.userId ?? ""]] : [],
    [o.text("route"), n.routeKey],
    [o.text("provider"), n.provider],
    [o.text("providerModel"), n.providerModel],
    [o.text("protocol"), n.protocol],
    [o.text("outcome"), pb(n.outcome, o)],
    [o.text("reachedProvider"), o.text(n.reachedProvider ? "yes" : "no")],
    [o.text("usageSource"), n.usageSource],
    [o.text("usageTrusted"), o.text(n.usageTrusted ? "trusted" : "untrusted")],
    [o.text("inputTokens"), o.number(n.tokens.input)],
    [o.text("outputTokens"), o.number(n.tokens.output)],
    [o.text("cacheReadTokens"), o.number(n.tokens.cacheRead)],
    [o.text("cacheWriteTokens"), o.number(n.tokens.cacheWrite)],
    [o.text("chargedCredits"), o.number(n.chargedCreditUnits)],
    ...r === "tenant" ? [[o.text("providerCostMicros"), n.providerCostMicros == null ? "—" : o.number(n.providerCostMicros)]] : [],
    [o.text("occurredAt"), o.dateTime(n.occurredAtMs)],
    [o.text("recordedAt"), o.dateTime(n.recordedAtMs)]
  ] }) : null });
}
function x2({ value: n, onOpenChange: a, t: o }) {
  return /* @__PURE__ */ S.jsx(cb, { open: !!n, title: o.text("ledgerDetails"), description: o.text("ledgerDetailsDescription"), collapseLabel: o.text("collapse"), onClose: () => a(!1), children: n ? /* @__PURE__ */ S.jsx(gb, { values: [
    [o.text("entryId"), n.entryId],
    [o.text("accountId"), n.accountId],
    [o.text("referenceId"), n.referenceId],
    [o.text("entryType"), mb(n.entryType, o)],
    [o.text("creditDelta"), o.signedNumber(n.creditDeltaUnits)],
    [o.text("consumedAfter"), o.number(n.consumedAfterUnits)],
    [o.text("remainingAfter"), o.number(n.remainingAfterUnits)],
    [o.text("createdAt"), o.dateTime(n.createdAtMs)]
  ] }) : null });
}
function gb({ values: n }) {
  return /* @__PURE__ */ S.jsx("dl", { className: "pu-detail-list", children: n.map(([a, o]) => /* @__PURE__ */ S.jsxs("div", { children: [
    /* @__PURE__ */ S.jsx("dt", { children: a }),
    /* @__PURE__ */ S.jsx("dd", { children: o })
  ] }, a)) });
}
function Fu({ kind: n, message: a, action: o, onAction: r }) {
  return /* @__PURE__ */ S.jsxs("div", { className: `pu-state pu-state--${n}`, role: n === "error" || n === "denied" ? "alert" : "status", children: [
    /* @__PURE__ */ S.jsx("p", { children: a }),
    o && r ? /* @__PURE__ */ S.jsx(ft, { onClick: r, children: o }) : null
  ] });
}
function Zy(n) {
  const a = Date.now();
  return { fromMs: a - n * 24 * 60 * 60 * 1e3, toMs: a };
}
function b2(n) {
  return n.tokens.input + n.tokens.output + n.tokens.cacheRead + n.tokens.cacheWrite;
}
function pb(n, a) {
  switch (n.toLowerCase()) {
    case "success":
    case "completed":
      return a.text("completedLabel");
    case "failed":
    case "error":
      return a.text("failedLabel");
    case "cancelled":
    case "canceled":
      return a.text("cancelledLabel");
    case "rejected":
      return a.text("rejectedLabel");
    default:
      return n;
  }
}
function mb(n, a) {
  return n === "usage" ? a.text("ledgerUsage") : n === "adjustment" ? a.text("ledgerAdjustment") : n;
}
function S2(n) {
  const a = n.toLowerCase();
  return a.includes("success") || a.includes("complete") ? "success" : a.includes("fail") || a.includes("error") || a.includes("reject") ? "danger" : a.includes("cancel") || a.includes("limit") ? "warning" : "neutral";
}
function xd(n) {
  return n instanceof Tt ? n : new Tt(0, "request_failed");
}
function Xu(n, a) {
  return a.status === 401 || a.status === 403 || a.code === "permission_denied" || a.code === "auth.permission_denied" || a.code === "auth.password_change_required" ? n.text("permissionDenied") : a.status === 400 || a.code === "invalid_query" || a.code === "invalid_request" ? n.text("invalidQuery") : a.code === "invalid_response" || a.code === "response_too_large" ? n.text("invalidResponse") : a.status === 0 || a.status >= 500 || a.code === "identity_unavailable" || a.code === "unavailable" ? n.text("unavailable") : n.text("requestFailed");
}
const Ky = /^[A-Za-z0-9][A-Za-z0-9_.:/-]{0,255}$/;
function C2({ host: n }) {
  const a = y.useMemo(() => sb(n.locale), [n.locale]), [o, r] = y.useState({ loading: !0, items: [] }), [s, f] = y.useState(0), [d, p] = y.useState(0), [m, v] = y.useState([void 0]), [C, h] = y.useState(20), [x, w] = y.useState(""), [_, E] = y.useState("all"), [R, O] = y.useState("all"), [V, z] = y.useState(!1), [M, N] = y.useState(), [H, I] = y.useState(), [Y, K] = y.useState(), [W, ae] = y.useState(), [ie, fe] = y.useState(""), de = y.useRef(null), pe = y.useRef(null), X = y.useRef(null), J = n.hasCapability(Ed.policyManage), Z = n.hasCapability(Ed.creditAdjust);
  y.useEffect(() => {
    if (!J) return;
    const B = new AbortController();
    return r((Q) => ({ ...Q, loading: !0, error: void 0 })), Dw(n, m[d], B.signal, C).then(
      (Q) => r({ loading: !1, items: Q.items, nextCursor: Q.nextCursor }),
      (Q) => {
        B.signal.aborted || r((ee) => ({ ...ee, loading: !1, error: $u(Q) }));
      }
    ), () => B.abort();
  }, [s, J, n, m, d, C]);
  const oe = y.useMemo(() => {
    const B = x.trim().toLowerCase();
    return o.items.filter(
      (Q) => {
        var ee;
        return (_ === "all" || Q.status === _) && (R === "all" || Q.scopeType === R) && (B === "" || Q.policyId.toLowerCase().includes(B) || ((ee = Q.subjectId) == null ? void 0 : ee.toLowerCase().includes(B)));
      }
    );
  }, [R, x, o.items, _]);
  async function $(B) {
    K(B.policyId), ae(void 0);
    try {
      const Q = B.status === "active" ? "disabled" : "active";
      await m0(n, { policyId: B.policyId, expectedRevision: B.revision, baseCreditUnits: B.baseCreditUnits, status: Q }), D(a.text("policySaved"));
    } catch (Q) {
      ae(vb(a, $u(Q)));
    } finally {
      K(void 0);
    }
  }
  const ue = y.useMemo(() => [
    { accessorKey: "policyId", header: a.text("policyId"), cell: ({ row: B }) => /* @__PURE__ */ S.jsx("code", { children: B.original.policyId }) },
    { id: "scope", header: a.text("scope"), cell: ({ row: B }) => {
      const Q = B.original.scopeType === "tenant" ? "scopeTenant" : B.original.scopeType === "organization" ? "scopeOrgUnit" : B.original.scopeType === "role" ? "scopeRole" : "scopeUser";
      return /* @__PURE__ */ S.jsxs("span", { className: "pu-primary-cell", children: [
        /* @__PURE__ */ S.jsx("strong", { children: a.text(Q) }),
        B.original.subjectId ? /* @__PURE__ */ S.jsx("small", { children: B.original.subjectId }) : null
      ] });
    } },
    { id: "period", header: a.text("period"), cell: ({ row: B }) => a.text(B.original.period === "daily" ? "periodDaily" : "periodMonthly") },
    { accessorKey: "baseCreditUnits", header: a.text("baseCredits"), cell: ({ row: B }) => a.number(B.original.baseCreditUnits) },
    { id: "status", header: a.text("status"), cell: ({ row: B }) => /* @__PURE__ */ S.jsx(ku, { tone: B.original.status === "active" ? "success" : "neutral", children: a.text(B.original.status === "active" ? "statusActive" : "statusDisabled") }) },
    { accessorKey: "revision", header: a.text("revision") },
    {
      id: "actions",
      header: a.text("actions"),
      cell: ({ row: B }) => {
        const Q = B.original, ee = Y === Q.policyId, Se = [
          { key: "edit", label: a.text("editPolicy"), disabled: ee, onClick: (xe) => {
            pe.current = xe.currentTarget, N(Q);
          } },
          ...Z && Q.status === "active" ? [{ key: "adjust", label: a.text("adjustCredits"), disabled: ee, onClick: (xe) => {
            X.current = xe.currentTarget, I(Q);
          } }] : [],
          { key: "toggle", label: a.text(Q.status === "active" ? "disableAction" : "enableAction"), variant: Q.status === "active" ? "danger" : "default", disabled: ee, onClick: () => {
            $(Q);
          } }
        ];
        return /* @__PURE__ */ S.jsx(u2, { moreLabel: a.text("moreActions"), actions: Se });
      }
    }
  ], [Z, a, Y]), he = !!x.trim() || _ !== "all" || R !== "all", Ue = $d({ data: oe, columns: ue, getCoreRowModel: Xd() });
  if (!J) return /* @__PURE__ */ S.jsx("main", { className: "pu-page", children: /* @__PURE__ */ S.jsx("div", { className: "pu-state pu-state--denied", role: "alert", children: /* @__PURE__ */ S.jsx("p", { children: a.text("permissionDenied") }) }) });
  function D(B) {
    fe(B), p(0), v([void 0]), f((Q) => Q + 1);
  }
  return /* @__PURE__ */ S.jsxs("main", { className: "pu-page", children: [
    /* @__PURE__ */ S.jsxs("header", { className: "pu-page-header", children: [
      /* @__PURE__ */ S.jsxs("div", { children: [
        /* @__PURE__ */ S.jsx("h1", { children: a.text("policyTitle") }),
        /* @__PURE__ */ S.jsx("p", { className: "pu-page-description", children: a.text("policyDescription") })
      ] }),
      /* @__PURE__ */ S.jsxs(ft, { ref: de, variant: "primary", onClick: () => z(!0), children: [
        /* @__PURE__ */ S.jsx(ww, { "aria-hidden": "true", size: 16 }),
        a.text("createPolicy")
      ] })
    ] }),
    ie ? /* @__PURE__ */ S.jsx("div", { className: "pu-notice", role: "status", children: ie }) : null,
    W ? /* @__PURE__ */ S.jsx("div", { className: "pu-inline-error", role: "alert", children: W }) : null,
    /* @__PURE__ */ S.jsxs("section", { className: "pu-workspace", "aria-label": a.text("policyTitle"), children: [
      /* @__PURE__ */ S.jsxs("div", { className: "pu-policy-toolbar", children: [
        /* @__PURE__ */ S.jsxs("label", { children: [
          /* @__PURE__ */ S.jsx("span", { className: "pu-sr-only", children: a.text("searchPolicies") }),
          /* @__PURE__ */ S.jsx(Io, { value: x, onChange: (B) => w(B.target.value), placeholder: a.text("searchThisPage"), type: "search" })
        ] }),
        /* @__PURE__ */ S.jsx(
          $l,
          {
            "aria-label": a.text("status"),
            value: _,
            onChange: (B) => E(B.target.value),
            options: [
              { value: "all", label: a.text("allStatuses") },
              { value: "active", label: a.text("statusActive") },
              { value: "disabled", label: a.text("statusDisabled") }
            ]
          }
        ),
        /* @__PURE__ */ S.jsx(
          $l,
          {
            "aria-label": a.text("scope"),
            value: R,
            onChange: (B) => O(B.target.value),
            options: [
              { value: "all", label: a.text("allScopes") },
              { value: "tenant", label: a.text("scopeTenant") },
              { value: "user", label: a.text("scopeUser") }
            ]
          }
        ),
        he && /* @__PURE__ */ S.jsx(ft, { variant: "ghost", onClick: () => {
          w(""), E("all"), O("all");
        }, children: a.text("filterReset") }),
        /* @__PURE__ */ S.jsxs(ft, { onClick: () => f((B) => B + 1), disabled: o.loading, children: [
          /* @__PURE__ */ S.jsx(_w, { "aria-hidden": "true", size: 15 }),
          a.text("refresh")
        ] })
      ] }),
      /* @__PURE__ */ S.jsxs("div", { className: "pu-table-boundary", "data-praxis-records": !0, "aria-busy": o.loading, children: [
        /* @__PURE__ */ S.jsxs("table", { className: "pu-table", children: [
          /* @__PURE__ */ S.jsx("thead", { children: Ue.getHeaderGroups().map((B) => /* @__PURE__ */ S.jsx("tr", { children: B.headers.map((Q) => /* @__PURE__ */ S.jsx("th", { children: Bu(Q.column.columnDef.header, Q.getContext()) }, Q.id)) }, B.id)) }),
          /* @__PURE__ */ S.jsxs("tbody", { children: [
            o.error && o.items.length === 0 ? /* @__PURE__ */ S.jsx("tr", { children: /* @__PURE__ */ S.jsx("td", { colSpan: ue.length, children: /* @__PURE__ */ S.jsxs("div", { className: "pu-state pu-state--error", role: "alert", children: [
              /* @__PURE__ */ S.jsx("p", { children: a.text("policyLoadFailed") }),
              /* @__PURE__ */ S.jsx(ft, { onClick: () => f((B) => B + 1), children: a.text("retry") })
            ] }) }) }) : null,
            !o.loading && !o.error && oe.length === 0 ? /* @__PURE__ */ S.jsx("tr", { children: /* @__PURE__ */ S.jsx("td", { colSpan: ue.length, children: /* @__PURE__ */ S.jsx("div", { className: "pu-state pu-state--empty", children: /* @__PURE__ */ S.jsx("p", { children: a.text(he ? "noMatch" : "emptyPolicies") }) }) }) }) : null,
            Ue.getRowModel().rows.map((B) => /* @__PURE__ */ S.jsx("tr", { children: B.getVisibleCells().map((Q) => /* @__PURE__ */ S.jsx("td", { "data-label": typeof Q.column.columnDef.header == "string" ? Q.column.columnDef.header : void 0, children: Bu(Q.column.columnDef.cell, Q.getContext()) }, Q.id)) }, B.id))
          ] })
        ] }),
        o.loading ? /* @__PURE__ */ S.jsx("div", { className: "pu-table-loading", role: "status", children: a.text("loading") }) : null
      ] }),
      (o.items.length > 0 || d > 0) && /* @__PURE__ */ S.jsxs("footer", { className: "pu-pagination", children: [
        /* @__PURE__ */ S.jsx("span", { children: a.text("pageNumber", { page: d + 1 }) }),
        /* @__PURE__ */ S.jsxs("div", { className: "pu-pagination__controls", children: [
          /* @__PURE__ */ S.jsxs("label", { children: [
            /* @__PURE__ */ S.jsx("span", { children: a.text("rowsPerPage") }),
            /* @__PURE__ */ S.jsx($l, { "aria-label": a.text("rowsPerPage"), value: C, onChange: (B) => {
              h(Number(B.target.value)), p(0), v([void 0]);
            }, options: [{ value: 10, label: "10" }, { value: 20, label: "20" }, { value: 50, label: "50" }, { value: 100, label: "100" }] })
          ] }),
          /* @__PURE__ */ S.jsx(ft, { disabled: d === 0 || o.loading, onClick: () => p((B) => Math.max(0, B - 1)), children: a.text("previous") }),
          /* @__PURE__ */ S.jsx(ft, { disabled: !o.nextCursor || o.loading, onClick: () => {
            if (!o.nextCursor) return;
            const B = d + 1;
            v((Q) => {
              const ee = Q.slice(0, B);
              return ee[B] = o.nextCursor, ee;
            }), p(B);
          }, children: a.text("next") })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ S.jsx(Jy, { open: V, onOpenChange: z, host: n, t: a, restoreFocusRef: de, onComplete: () => D(a.text("policySaved")) }),
    /* @__PURE__ */ S.jsx(Jy, { open: !!M, onOpenChange: (B) => {
      B || N(void 0);
    }, host: n, t: a, policy: M, restoreFocusRef: pe, onComplete: () => D(a.text("policySaved")) }),
    /* @__PURE__ */ S.jsx(w2, { open: !!H, onOpenChange: (B) => {
      B || I(void 0);
    }, host: n, t: a, policy: H, restoreFocusRef: X, onComplete: () => D(a.text("adjustmentSaved")) })
  ] });
}
function Jy({ open: n, onOpenChange: a, host: o, t: r, policy: s, restoreFocusRef: f, onComplete: d }) {
  var z;
  const [p, m] = y.useState({ policyId: "", scopeType: "tenant", subjectId: "", period: "monthly", baseCreditUnits: 0 }), [v, C] = y.useState("active"), [h, x] = y.useState({}), [w, _] = y.useState(), [E, R] = y.useState(!1), O = y.useRef(null);
  y.useEffect(() => {
    n && (m(s ? { policyId: s.policyId, scopeType: s.scopeType, subjectId: s.subjectId ?? "", period: s.period, baseCreditUnits: s.baseCreditUnits } : { policyId: "", scopeType: "tenant", subjectId: "", period: "monthly", baseCreditUnits: 0 }), C((s == null ? void 0 : s.status) ?? "active"), x({}), _(void 0), R(!1));
  }, [n, s]);
  async function V(M) {
    M.preventDefault();
    const N = _2(p, r);
    if (x(N), Object.keys(N).length > 0) {
      queueMicrotask(() => {
        var H;
        return (H = O.current) == null ? void 0 : H.focus();
      });
      return;
    }
    R(!0), _(void 0);
    try {
      s ? await m0(o, { policyId: s.policyId, expectedRevision: s.revision, baseCreditUnits: p.baseCreditUnits, status: v }) : await Mw(o, p), a(!1), d();
    } catch (H) {
      _($u(H));
    } finally {
      R(!1);
    }
  }
  return /* @__PURE__ */ S.jsx(ob, { open: n, onOpenChange: (M) => {
    E || a(M);
  }, children: /* @__PURE__ */ S.jsx(rb, { title: r.text(s ? "editPolicy" : "createPolicy"), description: r.text(s ? "policyEditDescription" : "policyCreateDescription"), closeLabel: r.text("close"), restoreFocusRef: f, children: /* @__PURE__ */ S.jsxs("form", { className: "pu-form", noValidate: !0, onSubmit: V, children: [
    /* @__PURE__ */ S.jsx(hb, { ref: O, errors: h, failure: w, t: r }),
    /* @__PURE__ */ S.jsxs("label", { children: [
      r.text("policyId"),
      /* @__PURE__ */ S.jsx(Io, { name: "policyId", disabled: !!s, autoFocus: !s, value: p.policyId, onChange: (M) => m({ ...p, policyId: M.target.value }) }),
      h.policyId ? /* @__PURE__ */ S.jsx("small", { className: "pu-field-error", children: h.policyId }) : null
    ] }),
    /* @__PURE__ */ S.jsxs("div", { className: "pu-form-grid", children: [
      /* @__PURE__ */ S.jsxs("label", { children: [
        r.text("scope"),
        /* @__PURE__ */ S.jsx($l, { disabled: !!s, value: p.scopeType, onChange: (M) => m({ ...p, scopeType: M.target.value, subjectId: "" }), options: [{ value: "tenant", label: r.text("scopeTenant") }, { value: "organization", label: r.text("scopeOrgUnit") }, { value: "role", label: r.text("scopeRole") }, { value: "user", label: r.text("scopeUser") }] })
      ] }),
      /* @__PURE__ */ S.jsxs("label", { children: [
        r.text("period"),
        /* @__PURE__ */ S.jsx($l, { disabled: !!s, value: p.period, onChange: (M) => m({ ...p, period: M.target.value }), options: [{ value: "daily", label: r.text("periodDaily") }, { value: "monthly", label: r.text("periodMonthly") }] })
      ] })
    ] }),
    p.scopeType !== "tenant" ? /* @__PURE__ */ S.jsxs("label", { children: [
      r.text("subjectId"),
      !s && p.scopeType === "user" && ((z = o.choices) != null && z.members) ? /* @__PURE__ */ S.jsx("praxis-choice", { config: {
        label: r.text("subjectId"),
        value: p.subjectId,
        load: o.choices.members,
        onPick: (M) => m({ ...p, subjectId: M })
      } }) : /* @__PURE__ */ S.jsx(Io, { disabled: !!s, value: p.subjectId, onChange: (M) => m({ ...p, subjectId: M.target.value }) }),
      h.subjectId ? /* @__PURE__ */ S.jsx("small", { className: "pu-field-error", children: h.subjectId }) : null
    ] }) : null,
    /* @__PURE__ */ S.jsxs("label", { children: [
      r.text("baseCredits"),
      /* @__PURE__ */ S.jsx(Io, { inputMode: "numeric", value: p.baseCreditUnits || "", onChange: (M) => m({ ...p, baseCreditUnits: Number(M.target.value) }) }),
      h.baseCreditUnits ? /* @__PURE__ */ S.jsx("small", { className: "pu-field-error", children: h.baseCreditUnits }) : null
    ] }),
    s ? /* @__PURE__ */ S.jsxs("label", { children: [
      r.text("status"),
      /* @__PURE__ */ S.jsx($l, { value: v, onChange: (M) => C(M.target.value), options: [{ value: "active", label: r.text("statusActive") }, { value: "disabled", label: r.text("statusDisabled") }] })
    ] }) : null,
    /* @__PURE__ */ S.jsxs("div", { className: "pu-modal-actions", children: [
      /* @__PURE__ */ S.jsx(ft, { type: "button", onClick: () => a(!1), disabled: E, children: r.text("cancel") }),
      /* @__PURE__ */ S.jsx(ft, { variant: "primary", type: "submit", disabled: E, children: r.text(E ? "submitting" : s ? "save" : "create") })
    ] })
  ] }) }) });
}
function w2({ open: n, onOpenChange: a, host: o, t: r, policy: s, restoreFocusRef: f, onComplete: d }) {
  const [p, m] = y.useState(""), [v, C] = y.useState(1), h = /^\d+$/.test(p) ? Number(p) * v : 0, [x, w] = y.useState(""), [_, E] = y.useState(""), [R, O] = y.useState({}), [V, z] = y.useState(), [M, N] = y.useState(!1), H = y.useRef(null);
  y.useEffect(() => {
    n && (m(""), C(1), w(""), E(E2()), O({}), z(void 0), N(!1));
  }, [n]);
  async function I(Y) {
    Y.preventDefault();
    const K = {};
    if ((!Number.isSafeInteger(h) || h === 0) && (K.delta = r.text("nonZeroDelta")), (x.trim() !== x || x.length === 0 || x.length > 256 || /[<>\u0000-\u001f\u007f]/.test(x)) && (K.reason = r.text("plainTextReason")), O(K), Object.keys(K).length > 0) {
      queueMicrotask(() => {
        var W;
        return (W = H.current) == null ? void 0 : W.focus();
      });
      return;
    }
    if (s) {
      N(!0), z(void 0);
      try {
        await Nw(o, { adjustmentId: _, policyId: s.policyId, creditDeltaUnits: h, reason: x }), a(!1), d();
      } catch (W) {
        z($u(W));
      } finally {
        N(!1);
      }
    }
  }
  return /* @__PURE__ */ S.jsx(ob, { open: n, onOpenChange: (Y) => {
    M || a(Y);
  }, children: /* @__PURE__ */ S.jsx(rb, { title: r.text("adjustCredits"), description: r.text("adjustDescription"), closeLabel: r.text("close"), restoreFocusRef: f, children: /* @__PURE__ */ S.jsxs("form", { className: "pu-form", noValidate: !0, onSubmit: I, children: [
    /* @__PURE__ */ S.jsx("div", { className: "pu-context-row", children: /* @__PURE__ */ S.jsx("code", { children: s == null ? void 0 : s.policyId }) }),
    /* @__PURE__ */ S.jsx(hb, { ref: H, errors: R, failure: V, t: r }),
    /* @__PURE__ */ S.jsx("div", { role: "group", className: "pu-delta", "aria-label": r.text("creditDirection"), children: [1, -1].map((Y) => /* @__PURE__ */ S.jsx(
      ft,
      {
        type: "button",
        disabled: M,
        "aria-pressed": Y === v,
        onClick: () => C(Y),
        children: r.text(Y === 1 ? "creditIncrease" : "creditDecrease")
      },
      Y
    )) }),
    /* @__PURE__ */ S.jsxs("label", { children: [
      /* @__PURE__ */ S.jsxs("span", { className: "praxis-title", children: [
        r.text("creditDelta"),
        /* @__PURE__ */ S.jsx("praxis-tip", { label: r.text("creditDelta"), text: r.text("currentPeriodOnly") })
      ] }),
      /* @__PURE__ */ S.jsx(Io, { autoFocus: !0, inputMode: "numeric", disabled: M, value: p, onChange: (Y) => m(Y.target.value) }),
      R.delta ? /* @__PURE__ */ S.jsx("small", { className: "pu-field-error", children: R.delta }) : null
    ] }),
    Number.isSafeInteger(h) && h !== 0 && /* @__PURE__ */ S.jsxs("output", { className: "pu-delta-preview", children: [
      r.text("creditChangePreview"),
      " ",
      /* @__PURE__ */ S.jsxs("strong", { children: [
        h > 0 ? "+" : "",
        h
      ] })
    ] }),
    /* @__PURE__ */ S.jsxs("label", { children: [
      r.text("adjustmentReason"),
      /* @__PURE__ */ S.jsx(r2, { rows: 4, value: x, onChange: (Y) => w(Y.target.value) }),
      R.reason ? /* @__PURE__ */ S.jsx("small", { className: "pu-field-error", children: R.reason }) : null
    ] }),
    /* @__PURE__ */ S.jsxs("div", { className: "pu-modal-actions", children: [
      /* @__PURE__ */ S.jsx(ft, { type: "button", onClick: () => a(!1), disabled: M, children: r.text("cancel") }),
      /* @__PURE__ */ S.jsx(ft, { variant: "primary", type: "submit", disabled: M, children: r.text(M ? "submitting" : "applyAdjustment") })
    ] })
  ] }) }) });
}
const hb = Oi.forwardRef(function({ errors: a, failure: o, t: r }, s) {
  const f = Object.values(a);
  return !o && f.length === 0 ? null : /* @__PURE__ */ S.jsxs("div", { className: "pu-form-errors", role: "alert", tabIndex: -1, ref: s, children: [
    /* @__PURE__ */ S.jsx("strong", { children: r.text("formProblem") }),
    /* @__PURE__ */ S.jsxs("ul", { children: [
      o ? /* @__PURE__ */ S.jsx("li", { children: vb(r, o) }) : null,
      f.map((d) => /* @__PURE__ */ S.jsx("li", { children: d }, d))
    ] })
  ] });
});
function _2(n, a) {
  const o = {};
  return Ky.test(n.policyId) || (o.policyId = n.policyId ? a.text("identifierInvalid") : a.text("fieldRequired")), n.scopeType !== "tenant" && !Ky.test(n.subjectId) && (o.subjectId = n.subjectId ? a.text("identifierInvalid") : a.text("fieldRequired")), (!Number.isSafeInteger(n.baseCreditUnits) || n.baseCreditUnits < 1) && (o.baseCreditUnits = a.text("positiveCredits")), o;
}
function E2() {
  const n = new Uint8Array(16);
  return crypto.getRandomValues(n), `adjustment-${Array.from(n, (a) => a.toString(16).padStart(2, "0")).join("")}`;
}
function $u(n) {
  return n instanceof Tt ? n : new Tt(0, "request_failed");
}
function vb(n, a) {
  return a.status === 409 ? n.text("conflictMessage") : a.status === 429 ? n.text("rateLimitMessage") : a.status === 401 || a.status === 403 ? n.text("permissionDenied") : a.code === "identity_unavailable" || a.code === "rate_limit_unavailable" ? n.text("identityUnavailable") : n.text("unavailable");
}
const Qu = "praxis-llm-usage-module-v0.2.7";
let Da = 0;
function yb(n, a, o) {
  if (!(n instanceof HTMLElement)) throw new TypeError("Praxis Usage mount container is invalid");
  if (p0(a), !a.hasCapability(g0[o])) throw new TypeError("Praxis Usage capability is missing");
  xb(), Da += 1;
  const r = t0.createRoot(n);
  r.render(/* @__PURE__ */ S.jsx(p2, { host: a, scope: o }));
  let s = !0;
  return {
    unmount() {
      var f;
      s && (s = !1, r.unmount(), Da -= 1, Da === 0 && ((f = document.querySelector(`style[data-praxis-module="${Qu}"]`)) == null || f.remove()));
    }
  };
}
function R2(n, a) {
  return yb(n, a, "own");
}
function T2(n, a) {
  return yb(n, a, "tenant");
}
function O2(n, a) {
  if (!(n instanceof HTMLElement)) throw new TypeError("Praxis Usage mount container is invalid");
  if (p0(a), !a.hasCapability(Ed.policyManage)) throw new TypeError("Praxis Usage policy capability is missing");
  xb(), Da += 1;
  const o = t0.createRoot(n);
  o.render(/* @__PURE__ */ S.jsx(C2, { host: a }));
  let r = !0;
  return {
    unmount() {
      var s;
      r && (r = !1, o.unmount(), Da -= 1, Da === 0 && ((s = document.querySelector(`style[data-praxis-module="${Qu}"]`)) == null || s.remove()));
    }
  };
}
function xb() {
  if (document.querySelector(`style[data-praxis-module="${Qu}"]`)) return;
  const n = document.createElement("style");
  n.dataset.praxisModule = Qu, n.textContent = R1, document.head.append(n);
}
var Wy;
(Wy = window.__PRAXIS_CONSOLE_SOURCE_MODULE_REGISTRY_V1__) == null || Wy.register({
  moduleKey: "praxis-llm-usage",
  ownerService: "praxis-llm-usage",
  version: "0.2.7",
  exports: { mountPraxisUsageOwnModule: R2, mountPraxisUsageTenantModule: T2, mountPraxisUsagePolicyModule: O2 }
});
export {
  R2 as mountPraxisUsageOwnModule,
  O2 as mountPraxisUsagePolicyModule,
  T2 as mountPraxisUsageTenantModule
};
