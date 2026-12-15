var ny = (n) => {
  throw TypeError(n);
};
var ly = (n, a, o) => a.has(n) || ny("Cannot " + o);
var Rt = (n, a, o) => (ly(n, a, "read from private field"), o ? o.call(n) : a.get(n)), iy = (n, a, o) => a.has(n) ? ny("Cannot add the same private member more than once") : a instanceof WeakSet ? a.add(n) : a.set(n, o), Zf = (n, a, o, r) => (ly(n, a, "write to private field"), r ? r.call(n, o) : a.set(n, o), o);
function x1(n, a) {
  for (var o = 0; o < a.length; o++) {
    const r = a[o];
    if (typeof r != "string" && !Array.isArray(r)) {
      for (const c in r)
        if (c !== "default" && !(c in n)) {
          const f = Object.getOwnPropertyDescriptor(r, c);
          f && Object.defineProperty(n, c, f.get ? f : {
            enumerable: !0,
            get: () => r[c]
          });
        }
    }
  }
  return Object.freeze(Object.defineProperty(n, Symbol.toStringTag, { value: "Module" }));
}
function b1(n) {
  return n && n.__esModule && Object.prototype.hasOwnProperty.call(n, "default") ? n.default : n;
}
var Kf = { exports: {} }, Bo = {};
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
function S1() {
  if (ay) return Bo;
  ay = 1;
  var n = Symbol.for("react.transitional.element"), a = Symbol.for("react.fragment");
  function o(r, c, f) {
    var d = null;
    if (f !== void 0 && (d = "" + f), c.key !== void 0 && (d = "" + c.key), "key" in c) {
      f = {};
      for (var p in c)
        p !== "key" && (f[p] = c[p]);
    } else f = c;
    return c = f.ref, {
      $$typeof: n,
      type: r,
      key: d,
      ref: c !== void 0 ? c : null,
      props: f
    };
  }
  return Bo.Fragment = a, Bo.jsx = o, Bo.jsxs = o, Bo;
}
var oy;
function C1() {
  return oy || (oy = 1, Kf.exports = S1()), Kf.exports;
}
var m = C1(), Jf = { exports: {} }, qo = {}, Wf = { exports: {} }, ed = {};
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
function w1() {
  return ry || (ry = 1, (function(n) {
    function a(Y, ae) {
      var K = Y.length;
      Y.push(ae);
      e: for (; 0 < K; ) {
        var ce = K - 1 >>> 1, ne = Y[ce];
        if (0 < c(ne, ae))
          Y[ce] = ae, Y[K] = ne, K = ce;
        else break e;
      }
    }
    function o(Y) {
      return Y.length === 0 ? null : Y[0];
    }
    function r(Y) {
      if (Y.length === 0) return null;
      var ae = Y[0], K = Y.pop();
      if (K !== ae) {
        Y[0] = K;
        e: for (var ce = 0, ne = Y.length, Se = ne >>> 1; ce < Se; ) {
          var De = 2 * (ce + 1) - 1, Ne = Y[De], M = De + 1, $ = Y[M];
          if (0 > c(Ne, K))
            M < ne && 0 > c($, Ne) ? (Y[ce] = $, Y[M] = K, ce = M) : (Y[ce] = Ne, Y[De] = K, ce = De);
          else if (M < ne && 0 > c($, K))
            Y[ce] = $, Y[M] = K, ce = M;
          else break e;
        }
      }
      return ae;
    }
    function c(Y, ae) {
      var K = Y.sortIndex - ae.sortIndex;
      return K !== 0 ? K : Y.id - ae.id;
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
    var h = [], y = [], C = 1, v = null, b = 3, w = !1, _ = !1, E = !1, R = !1, O = typeof setTimeout == "function" ? setTimeout : null, I = typeof clearTimeout == "function" ? clearTimeout : null, N = typeof setImmediate < "u" ? setImmediate : null;
    function j(Y) {
      for (var ae = o(y); ae !== null; ) {
        if (ae.callback === null) r(y);
        else if (ae.startTime <= Y)
          r(y), ae.sortIndex = ae.expirationTime, a(h, ae);
        else break;
        ae = o(y);
      }
    }
    function A(Y) {
      if (E = !1, j(Y), !_)
        if (o(h) !== null)
          _ = !0, H || (H = !0, se());
        else {
          var ae = o(y);
          ae !== null && ye(A, ae.startTime - Y);
        }
    }
    var H = !1, V = -1, G = 5, W = -1;
    function te() {
      return R ? !0 : !(n.unstable_now() - W < G);
    }
    function le() {
      if (R = !1, H) {
        var Y = n.unstable_now();
        W = Y;
        var ae = !0;
        try {
          e: {
            _ = !1, E && (E = !1, I(V), V = -1), w = !0;
            var K = b;
            try {
              t: {
                for (j(Y), v = o(h); v !== null && !(v.expirationTime > Y && te()); ) {
                  var ce = v.callback;
                  if (typeof ce == "function") {
                    v.callback = null, b = v.priorityLevel;
                    var ne = ce(
                      v.expirationTime <= Y
                    );
                    if (Y = n.unstable_now(), typeof ne == "function") {
                      v.callback = ne, j(Y), ae = !0;
                      break t;
                    }
                    v === o(h) && r(h), j(Y);
                  } else r(h);
                  v = o(h);
                }
                if (v !== null) ae = !0;
                else {
                  var Se = o(y);
                  Se !== null && ye(
                    A,
                    Se.startTime - Y
                  ), ae = !1;
                }
              }
              break e;
            } finally {
              v = null, b = K, w = !1;
            }
            ae = void 0;
          }
        } finally {
          ae ? se() : H = !1;
        }
      }
    }
    var se;
    if (typeof N == "function")
      se = function() {
        N(le);
      };
    else if (typeof MessageChannel < "u") {
      var ge = new MessageChannel(), me = ge.port2;
      ge.port1.onmessage = le, se = function() {
        me.postMessage(null);
      };
    } else
      se = function() {
        O(le, 0);
      };
    function ye(Y, ae) {
      V = O(function() {
        Y(n.unstable_now());
      }, ae);
    }
    n.unstable_IdlePriority = 5, n.unstable_ImmediatePriority = 1, n.unstable_LowPriority = 4, n.unstable_NormalPriority = 3, n.unstable_Profiling = null, n.unstable_UserBlockingPriority = 2, n.unstable_cancelCallback = function(Y) {
      Y.callback = null;
    }, n.unstable_forceFrameRate = function(Y) {
      0 > Y || 125 < Y ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : G = 0 < Y ? Math.floor(1e3 / Y) : 5;
    }, n.unstable_getCurrentPriorityLevel = function() {
      return b;
    }, n.unstable_next = function(Y) {
      switch (b) {
        case 1:
        case 2:
        case 3:
          var ae = 3;
          break;
        default:
          ae = b;
      }
      var K = b;
      b = ae;
      try {
        return Y();
      } finally {
        b = K;
      }
    }, n.unstable_requestPaint = function() {
      R = !0;
    }, n.unstable_runWithPriority = function(Y, ae) {
      switch (Y) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          Y = 3;
      }
      var K = b;
      b = Y;
      try {
        return ae();
      } finally {
        b = K;
      }
    }, n.unstable_scheduleCallback = function(Y, ae, K) {
      var ce = n.unstable_now();
      switch (typeof K == "object" && K !== null ? (K = K.delay, K = typeof K == "number" && 0 < K ? ce + K : ce) : K = ce, Y) {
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
      return ne = K + ne, Y = {
        id: C++,
        callback: ae,
        priorityLevel: Y,
        startTime: K,
        expirationTime: ne,
        sortIndex: -1
      }, K > ce ? (Y.sortIndex = K, a(y, Y), o(h) === null && Y === o(y) && (E ? (I(V), V = -1) : E = !0, ye(A, K - ce))) : (Y.sortIndex = ne, a(h, Y), _ || w || (_ = !0, H || (H = !0, se()))), Y;
    }, n.unstable_shouldYield = te, n.unstable_wrapCallback = function(Y) {
      var ae = b;
      return function() {
        var K = b;
        b = ae;
        try {
          return Y.apply(this, arguments);
        } finally {
          b = K;
        }
      };
    };
  })(ed)), ed;
}
var uy;
function _1() {
  return uy || (uy = 1, Wf.exports = w1()), Wf.exports;
}
var td = { exports: {} }, Ee = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var sy;
function E1() {
  if (sy) return Ee;
  sy = 1;
  var n = Symbol.for("react.transitional.element"), a = Symbol.for("react.portal"), o = Symbol.for("react.fragment"), r = Symbol.for("react.strict_mode"), c = Symbol.for("react.profiler"), f = Symbol.for("react.consumer"), d = Symbol.for("react.context"), p = Symbol.for("react.forward_ref"), h = Symbol.for("react.suspense"), y = Symbol.for("react.memo"), C = Symbol.for("react.lazy"), v = Symbol.for("react.activity"), b = Symbol.for("react.view_transition"), w = Symbol.iterator;
  function _(M) {
    return M === null || typeof M != "object" ? null : (M = w && M[w] || M["@@iterator"], typeof M == "function" ? M : null);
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
  function I(M, $, ue) {
    this.props = M, this.context = $, this.refs = O, this.updater = ue || E;
  }
  I.prototype.isReactComponent = {}, I.prototype.setState = function(M, $) {
    if (typeof M != "object" && typeof M != "function" && M != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, M, $, "setState");
  }, I.prototype.forceUpdate = function(M) {
    this.updater.enqueueForceUpdate(this, M, "forceUpdate");
  };
  function N() {
  }
  N.prototype = I.prototype;
  function j(M, $, ue) {
    this.props = M, this.context = $, this.refs = O, this.updater = ue || E;
  }
  var A = j.prototype = new N();
  A.constructor = j, R(A, I.prototype), A.isPureReactComponent = !0;
  var H = Array.isArray;
  function V() {
  }
  var G = { H: null, A: null, T: null, S: null }, W = Object.prototype.hasOwnProperty;
  function te(M, $, ue) {
    var re = ue.ref;
    return {
      $$typeof: n,
      type: M,
      key: $,
      ref: re !== void 0 ? re : null,
      props: ue
    };
  }
  function le(M, $) {
    return te(M.type, $, M.props);
  }
  function se(M) {
    return typeof M == "object" && M !== null && M.$$typeof === n;
  }
  function ge(M) {
    var $ = { "=": "=0", ":": "=2" };
    return "$" + M.replace(/[=:]/g, function(ue) {
      return $[ue];
    });
  }
  var me = /\/+/g;
  function ye(M, $) {
    return typeof M == "object" && M !== null && M.key != null ? ge("" + M.key) : $.toString(36);
  }
  function Y(M) {
    switch (M.status) {
      case "fulfilled":
        return M.value;
      case "rejected":
        throw M.reason;
      default:
        switch (typeof M.status == "string" ? M.then(V, V) : (M.status = "pending", M.then(
          function($) {
            M.status === "pending" && (M.status = "fulfilled", M.value = $);
          },
          function($) {
            M.status === "pending" && (M.status = "rejected", M.reason = $);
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
  function ae(M, $, ue, re, k) {
    var ee = typeof M;
    (ee === "undefined" || ee === "boolean") && (M = null);
    var Z = !1;
    if (M === null) Z = !0;
    else
      switch (ee) {
        case "bigint":
        case "string":
        case "number":
          Z = !0;
          break;
        case "object":
          switch (M.$$typeof) {
            case n:
            case a:
              Z = !0;
              break;
            case C:
              return Z = M._init, ae(
                Z(M._payload),
                $,
                ue,
                re,
                k
              );
          }
      }
    if (Z)
      return k = k(M), Z = re === "" ? "." + ye(M, 0) : re, H(k) ? (ue = "", Z != null && (ue = Z.replace(me, "$&/") + "/"), ae(k, $, ue, "", function(xe) {
        return xe;
      })) : k != null && (se(k) && (k = le(
        k,
        ue + (k.key == null || M && M.key === k.key ? "" : ("" + k.key).replace(
          me,
          "$&/"
        ) + "/") + Z
      )), $.push(k)), 1;
    Z = 0;
    var J = re === "" ? "." : re + ":";
    if (H(M))
      for (var ie = 0; ie < M.length; ie++)
        re = M[ie], ee = J + ye(re, ie), Z += ae(
          re,
          $,
          ue,
          ee,
          k
        );
    else if (ie = _(M), typeof ie == "function")
      for (M = ie.call(M), ie = 0; !(re = M.next()).done; )
        re = re.value, ee = J + ye(re, ie++), Z += ae(
          re,
          $,
          ue,
          ee,
          k
        );
    else if (ee === "object") {
      if (typeof M.then == "function")
        return ae(
          Y(M),
          $,
          ue,
          re,
          k
        );
      throw $ = String(M), Error(
        "Objects are not valid as a React child (found: " + ($ === "[object Object]" ? "object with keys {" + Object.keys(M).join(", ") + "}" : $) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return Z;
  }
  function K(M, $, ue) {
    if (M == null) return M;
    var re = [], k = 0;
    return ae(M, re, "", "", function(ee) {
      return $.call(ue, ee, k++);
    }), re;
  }
  function ce(M) {
    if (M._status === -1) {
      var $ = M._result, ue = $();
      ue.then(
        function(re) {
          (M._status === 0 || M._status === -1) && (M._status = 1, M._result = re, ue.status === void 0 && (ue.status = "fulfilled", ue.value = re));
        },
        function(re) {
          (M._status === 0 || M._status === -1) && (M._status = 2, M._result = re, ue.status === void 0 && (ue.status = "rejected", ue.reason = re));
        }
      ), M._status === -1 && (M._status = 0, M._result = ue);
    }
    if (M._status === 1) return M._result.default;
    throw M._result;
  }
  var ne = typeof reportError == "function" ? reportError : function(M) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var $ = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof M == "object" && M !== null && typeof M.message == "string" ? String(M.message) : String(M),
        error: M
      });
      if (!window.dispatchEvent($)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", M);
      return;
    }
    console.error(M);
  };
  function Se(M) {
    var $ = G.T, ue = {};
    ue.types = $ !== null ? $.types : null, G.T = ue;
    try {
      var re = M(), k = G.S;
      k !== null && k(ue, re), typeof re == "object" && re !== null && typeof re.then == "function" && re.then(V, ne);
    } catch (ee) {
      ne(ee);
    } finally {
      $ !== null && ue.types !== null && ($.types = ue.types), G.T = $;
    }
  }
  function De(M) {
    var $ = G.T;
    if ($ !== null) {
      var ue = $.types;
      ue === null ? $.types = [M] : ue.indexOf(M) === -1 && ue.push(M);
    } else Se(De.bind(null, M));
  }
  var Ne = {
    map: K,
    forEach: function(M, $, ue) {
      K(
        M,
        function() {
          $.apply(this, arguments);
        },
        ue
      );
    },
    count: function(M) {
      var $ = 0;
      return K(M, function() {
        $++;
      }), $;
    },
    toArray: function(M) {
      return K(M, function($) {
        return $;
      }) || [];
    },
    only: function(M) {
      if (!se(M))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return M;
    }
  };
  return Ee.Activity = v, Ee.Children = Ne, Ee.Component = I, Ee.Fragment = o, Ee.Profiler = c, Ee.PureComponent = j, Ee.StrictMode = r, Ee.Suspense = h, Ee.ViewTransition = b, Ee.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = G, Ee.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(M) {
      return G.H.useMemoCache(M);
    }
  }, Ee.addTransitionType = De, Ee.cache = function(M) {
    return function() {
      return M.apply(null, arguments);
    };
  }, Ee.cacheSignal = function() {
    return null;
  }, Ee.cloneElement = function(M, $, ue) {
    if (M == null)
      throw Error(
        "The argument must be a React element, but you passed " + M + "."
      );
    var re = R({}, M.props), k = M.key;
    if ($ != null)
      for (ee in $.key !== void 0 && (k = "" + $.key), $)
        !W.call($, ee) || ee === "key" || ee === "__self" || ee === "__source" || ee === "ref" && $.ref === void 0 || (re[ee] = $[ee]);
    var ee = arguments.length - 2;
    if (ee === 1) re.children = ue;
    else if (1 < ee) {
      for (var Z = Array(ee), J = 0; J < ee; J++)
        Z[J] = arguments[J + 2];
      re.children = Z;
    }
    return te(M.type, k, re);
  }, Ee.createContext = function(M) {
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
  }, Ee.createElement = function(M, $, ue) {
    var re, k = {}, ee = null;
    if ($ != null)
      for (re in $.key !== void 0 && (ee = "" + $.key), $)
        W.call($, re) && re !== "key" && re !== "__self" && re !== "__source" && (k[re] = $[re]);
    var Z = arguments.length - 2;
    if (Z === 1) k.children = ue;
    else if (1 < Z) {
      for (var J = Array(Z), ie = 0; ie < Z; ie++)
        J[ie] = arguments[ie + 2];
      k.children = J;
    }
    if (M && M.defaultProps)
      for (re in Z = M.defaultProps, Z)
        k[re] === void 0 && (k[re] = Z[re]);
    return te(M, ee, k);
  }, Ee.createRef = function() {
    return { current: null };
  }, Ee.forwardRef = function(M) {
    return { $$typeof: p, render: M };
  }, Ee.isValidElement = se, Ee.lazy = function(M) {
    return {
      $$typeof: C,
      _payload: { _status: -1, _result: M },
      _init: ce
    };
  }, Ee.memo = function(M, $) {
    return {
      $$typeof: y,
      type: M,
      compare: $ === void 0 ? null : $
    };
  }, Ee.startTransition = Se, Ee.unstable_useCacheRefresh = function() {
    return G.H.useCacheRefresh();
  }, Ee.use = function(M) {
    return G.H.use(M);
  }, Ee.useActionState = function(M, $, ue) {
    return G.H.useActionState(M, $, ue);
  }, Ee.useCallback = function(M, $) {
    return G.H.useCallback(M, $);
  }, Ee.useContext = function(M) {
    return G.H.useContext(M);
  }, Ee.useDebugValue = function() {
  }, Ee.useDeferredValue = function(M, $) {
    return G.H.useDeferredValue(M, $);
  }, Ee.useEffect = function(M, $) {
    return G.H.useEffect(M, $);
  }, Ee.useEffectEvent = function(M) {
    return G.H.useEffectEvent(M);
  }, Ee.useId = function() {
    return G.H.useId();
  }, Ee.useImperativeHandle = function(M, $, ue) {
    return G.H.useImperativeHandle(M, $, ue);
  }, Ee.useInsertionEffect = function(M, $) {
    return G.H.useInsertionEffect(M, $);
  }, Ee.useLayoutEffect = function(M, $) {
    return G.H.useLayoutEffect(M, $);
  }, Ee.useMemo = function(M, $) {
    return G.H.useMemo(M, $);
  }, Ee.useOptimistic = function(M, $) {
    return G.H.useOptimistic(M, $);
  }, Ee.useReducer = function(M, $, ue) {
    return G.H.useReducer(M, $, ue);
  }, Ee.useRef = function(M) {
    return G.H.useRef(M);
  }, Ee.useState = function(M) {
    return G.H.useState(M);
  }, Ee.useSyncExternalStore = function(M, $, ue) {
    return G.H.useSyncExternalStore(
      M,
      $,
      ue
    );
  }, Ee.useTransition = function() {
    return G.H.useTransition();
  }, Ee.version = "19.3.1", Ee;
}
var cy;
function Fd() {
  return cy || (cy = 1, td.exports = E1()), td.exports;
}
var nd = { exports: {} }, Tt = {};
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
function R1() {
  if (fy) return Tt;
  fy = 1;
  var n = Fd();
  function a(C) {
    var v = "https://react.dev/errors/" + C;
    if (1 < arguments.length) {
      v += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var b = 2; b < arguments.length; b++)
        v += "&args[]=" + encodeURIComponent(arguments[b]);
    }
    return "Minified React error #" + C + "; visit " + v + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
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
  }, c = Symbol.for("react.portal"), f = Symbol.for("react.recoverable"), d = Symbol.for("react.optimistic_key");
  function p(C, v, b) {
    var w = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: c,
      key: w == null ? null : w === d ? d : "" + w,
      children: C,
      containerInfo: v,
      implementation: b
    };
  }
  var h = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function y(C, v) {
    if (C === "font") return "";
    if (typeof v == "string")
      return v === "use-credentials" ? v : "";
  }
  return Tt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = r, Tt.browser = function(C) {
    return { $$typeof: f, _reason: C };
  }, Tt.createPortal = function(C, v) {
    var b = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!v || v.nodeType !== 1 && v.nodeType !== 9 && v.nodeType !== 11)
      throw Error(a(299));
    return p(C, v, null, b);
  }, Tt.flushSync = function(C) {
    var v = h.T, b = r.p;
    try {
      if (h.T = null, r.p = 2, C) return C();
    } finally {
      h.T = v, r.p = b, r.d.f();
    }
  }, Tt.preconnect = function(C, v) {
    typeof C == "string" && (v ? (v = v.crossOrigin, v = typeof v == "string" ? v === "use-credentials" ? v : "" : void 0) : v = null, r.d.C(C, v));
  }, Tt.prefetchDNS = function(C) {
    typeof C == "string" && r.d.D(C);
  }, Tt.preinit = function(C, v) {
    if (typeof C == "string" && v && typeof v.as == "string") {
      var b = v.as, w = y(b, v.crossOrigin), _ = typeof v.integrity == "string" ? v.integrity : void 0, E = typeof v.fetchPriority == "string" ? v.fetchPriority : void 0;
      b === "style" ? r.d.S(
        C,
        typeof v.precedence == "string" ? v.precedence : void 0,
        {
          crossOrigin: w,
          integrity: _,
          fetchPriority: E
        }
      ) : b === "script" && r.d.X(C, {
        crossOrigin: w,
        integrity: _,
        fetchPriority: E,
        nonce: typeof v.nonce == "string" ? v.nonce : void 0
      });
    }
  }, Tt.preinitModule = function(C, v) {
    if (typeof C == "string")
      if (typeof v == "object" && v !== null) {
        if (v.as == null || v.as === "script") {
          var b = y(
            v.as,
            v.crossOrigin
          );
          r.d.M(C, {
            crossOrigin: b,
            integrity: typeof v.integrity == "string" ? v.integrity : void 0,
            nonce: typeof v.nonce == "string" ? v.nonce : void 0,
            fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0
          });
        }
      } else v == null && r.d.M(C);
  }, Tt.preload = function(C, v) {
    if (typeof C == "string" && typeof v == "object" && v !== null && typeof v.as == "string") {
      var b = v.as, w = y(b, v.crossOrigin);
      r.d.L(C, b, {
        crossOrigin: w,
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
  }, Tt.preloadModule = function(C, v) {
    if (typeof C == "string")
      if (v) {
        var b = y(v.as, v.crossOrigin);
        r.d.m(C, {
          as: typeof v.as == "string" && v.as !== "script" ? v.as : void 0,
          crossOrigin: b,
          integrity: typeof v.integrity == "string" ? v.integrity : void 0,
          nonce: typeof v.nonce == "string" ? v.nonce : void 0,
          fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0
        });
      } else r.d.m(C);
  }, Tt.requestFormReset = function(C) {
    r.d.r(C);
  }, Tt.unstable_batchedUpdates = function(C, v) {
    return C(v);
  }, Tt.useFormState = function(C, v, b) {
    return h.H.useFormState(C, v, b);
  }, Tt.useFormStatus = function() {
    return h.H.useHostTransitionStatus();
  }, Tt.version = "19.3.1", Tt;
}
var dy;
function l0() {
  if (dy) return nd.exports;
  dy = 1;
  function n() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
      } catch (a) {
        console.error(a);
      }
  }
  return n(), nd.exports = R1(), nd.exports;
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
var py;
function T1() {
  if (py) return qo;
  py = 1;
  var n = _1(), a = Fd(), o = l0();
  function r(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var l = 2; l < arguments.length; l++)
        t += "&args[]=" + encodeURIComponent(arguments[l]);
    }
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function c(e) {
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
  function h(e) {
    if (f(e) !== e)
      throw Error(r(188));
  }
  function y(e) {
    var t = e.alternate;
    if (!t) {
      if (t = f(e), t === null) throw Error(r(188));
      return t !== e ? null : e;
    }
    for (var l = e, i = t; ; ) {
      var u = l.return;
      if (u === null) break;
      var s = u.alternate;
      if (s === null) {
        if (i = u.return, i !== null) {
          l = i;
          continue;
        }
        break;
      }
      if (u.child === s.child) {
        for (s = u.child; s; ) {
          if (s === l) return h(u), e;
          if (s === i) return h(u), t;
          s = s.sibling;
        }
        throw Error(r(188));
      }
      if (l.return !== i.return) l = u, i = s;
      else {
        for (var g = !1, S = u.child; S; ) {
          if (S === l) {
            g = !0, l = u, i = s;
            break;
          }
          if (S === i) {
            g = !0, i = u, l = s;
            break;
          }
          S = S.sibling;
        }
        if (!g) {
          for (S = s.child; S; ) {
            if (S === l) {
              g = !0, l = s, i = u;
              break;
            }
            if (S === i) {
              g = !0, i = s, l = u;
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
  function v(e, t, l, i, u, s) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && l(e, i, u, s) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && v(
        e.child,
        t,
        l,
        i,
        u,
        s
      ))
        return !0;
      e = e.sibling;
    }
    return !1;
  }
  function b(e) {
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
    var t = [null, null], l = b(e);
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
  var O = null, I = null;
  function N(e, t, l) {
    return e === l ? !0 : e === t ? (O = e, !0) : !1;
  }
  function j(e, t, l) {
    return e === l ? (I = e, !1) : e === t ? (I !== null && (O = e), !0) : !1;
  }
  function A(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function H(e, t, l) {
    for (var i = 0, u = e; u; u = l(u)) i++;
    u = 0;
    for (var s = t; s; s = l(s)) u++;
    for (; 0 < i - u; ) e = l(e), i--;
    for (; 0 < u - i; ) t = l(t), u--;
    for (; i--; ) {
      if (e === t || t !== null && e === t.alternate)
        return e;
      e = l(e), t = l(t);
    }
    return null;
  }
  var V = Object.assign, G = Symbol.for("react.element"), W = Symbol.for("react.transitional.element"), te = Symbol.for("react.portal"), le = Symbol.for("react.fragment"), se = Symbol.for("react.strict_mode"), ge = Symbol.for("react.profiler"), me = Symbol.for("react.consumer"), ye = Symbol.for("react.context"), Y = Symbol.for("react.forward_ref"), ae = Symbol.for("react.suspense"), K = Symbol.for("react.suspense_list"), ce = Symbol.for("react.memo"), ne = Symbol.for("react.lazy"), Se = Symbol.for("react.activity"), De = Symbol.for("react.legacy_hidden"), Ne = Symbol.for("react.memo_cache_sentinel"), M = Symbol.for("react.view_transition"), $ = Symbol.for("react.recoverable"), ue = Symbol.iterator;
  function re(e) {
    return e === null || typeof e != "object" ? null : (e = ue && e[ue] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var k = Symbol.for("react.client.reference");
  function ee(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === k ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case le:
        return "Fragment";
      case ge:
        return "Profiler";
      case se:
        return "StrictMode";
      case ae:
        return "Suspense";
      case K:
        return "SuspenseList";
      case Se:
        return "Activity";
      case M:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case te:
          return "Portal";
        case ye:
          return e.displayName || "Context";
        case me:
          return (e._context.displayName || "Context") + ".Consumer";
        case Y:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case ce:
          return t = e.displayName || null, t !== null ? t : ee(e.type) || "Memo";
        case ne:
          t = e._payload, e = e._init;
          try {
            return ee(e(t));
          } catch {
          }
      }
    return null;
  }
  var Z = Array.isArray, J = a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ie = o.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, xe = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Re = [], Ce = -1;
  function We(e) {
    return { current: e };
  }
  function qe(e) {
    0 > Ce || (e.current = Re[Ce], Re[Ce] = null, Ce--);
  }
  function pe(e, t) {
    Ce++, Re[Ce] = e.current, e.current = t;
  }
  var Mt = We(null), Jn = We(null), Lt = We(null), on = We(null);
  function ci(e, t) {
    switch (pe(Lt, t), pe(Jn, e), pe(Mt, null), t.nodeType) {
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
    qe(Mt), pe(Mt, e);
  }
  function Sn() {
    qe(Mt), qe(Jn), qe(Lt);
  }
  function Q(e) {
    var t = e.memoizedState;
    t !== null && (Aa._currentValue = t.memoizedState, pe(on, e)), t = Mt.current;
    var l = dv(t, e.type);
    t !== l && (pe(Jn, e), pe(Mt, l));
  }
  function he(e) {
    Jn.current === e && (qe(Mt), qe(Jn)), on.current === e && (qe(on), Aa._currentValue = xe);
  }
  var Ve, nr;
  function rn(e) {
    if (Ve === void 0)
      try {
        throw Error();
      } catch (l) {
        var t = l.stack.trim().match(/\n( *(at )?)/);
        Ve = t && t[1] || "", nr = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Ve + e + nr;
  }
  var vs = !1;
  function ys(e, t) {
    if (!e || vs) return "";
    vs = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var i = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var X = function() {
                throw Error();
              };
              if (Object.defineProperty(X.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(X, []);
                } catch (oe) {
                  var z = oe;
                }
                Reflect.construct(e, [], X);
              } else {
                try {
                  X.call();
                } catch (oe) {
                  z = oe;
                }
                X = !1;
                try {
                  var B = Object.getOwnPropertyDescriptor(
                    e.prototype,
                    "props"
                  );
                  Object.defineProperty(e.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), X = !0, new e();
                } finally {
                  X && (B !== void 0 ? Object.defineProperty(e.prototype, "props", B) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (oe) {
                z = oe;
              }
              (X = e()) && typeof X.catch == "function" && X.catch(function() {
              });
            }
          } catch (oe) {
            if (oe && z && typeof oe.stack == "string")
              return [oe.stack, z.stack];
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
      var s = i.DetermineComponentFrameRoot(), g = s[0], S = s[1];
      if (g && S) {
        var T = g.split(`
`), L = S.split(`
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
                  var q = `
` + T[i].replace(" at new ", " at ");
                  return e.displayName && q.includes("<anonymous>") && (q = q.replace("<anonymous>", e.displayName)), q;
                }
              while (1 <= i && 0 <= u);
            break;
          }
      }
    } finally {
      vs = !1, Error.prepareStackTrace = l;
    }
    return (l = e ? e.displayName || e.name : "") ? rn(l) : "";
  }
  function wb(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return rn(e.type);
      case 16:
        return rn("Lazy");
      case 13:
        return e.child !== t && t !== null ? rn("Suspense Fallback") : rn("Suspense");
      case 19:
        return rn("SuspenseList");
      case 0:
      case 15:
        return ys(e.type, !1);
      case 11:
        return ys(e.type.render, !1);
      case 1:
        return ys(e.type, !0);
      case 31:
        return rn("Activity");
      case 30:
        return rn("ViewTransition");
      default:
        return "";
    }
  }
  function Np(e) {
    try {
      var t = "", l = null;
      do
        t += wb(e, l), l = e, e = e.return;
      while (e);
      return t;
    } catch (i) {
      return `
Error generating stack: ` + i.message + `
` + i.stack;
    }
  }
  var xs = Object.prototype.hasOwnProperty, bs = n.unstable_scheduleCallback, Ss = n.unstable_cancelCallback, _b = n.unstable_shouldYield, Eb = n.unstable_requestPaint, Yt = n.unstable_now, Rb = n.unstable_getCurrentPriorityLevel, zp = n.unstable_ImmediatePriority, Up = n.unstable_UserBlockingPriority, lr = n.unstable_NormalPriority, Tb = n.unstable_LowPriority, Lp = n.unstable_IdlePriority, Ob = n.log, Ab = n.unstable_setDisableYieldValue, Xa = null, Ft = null;
  function Tl(e) {
    if (typeof Ob == "function" && Ab(e), Ft && typeof Ft.setStrictMode == "function")
      try {
        Ft.setStrictMode(Xa, e);
      } catch {
      }
  }
  var Xt = Math.clz32 ? Math.clz32 : jb, Db = Math.log, Mb = Math.LN2;
  function jb(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Db(e) / Mb | 0) | 0;
  }
  var ir = 256, ar = 262144, or = 4194304;
  function fi(e) {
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
  function rr(e, t, l) {
    var i = e.pendingLanes;
    if (i === 0) return 0;
    var u = 0, s = e.suspendedLanes, g = e.pingedLanes;
    e = e.warmLanes;
    var S = i & 134217727;
    return S !== 0 ? (i = S & ~s, i !== 0 ? u = fi(i) : (g &= S, g !== 0 ? u = fi(g) : l || (l = S & ~e, l !== 0 && (u = fi(l))))) : (S = i & ~s, S !== 0 ? u = fi(S) : g !== 0 ? u = fi(g) : l || (l = i & ~e, l !== 0 && (u = fi(l)))), u === 0 ? 0 : t !== 0 && t !== u && (t & s) === 0 && (s = u & -u, l = t & -t, s >= l || s === 32 && (l & 4194048) !== 0) ? t : u;
  }
  function $a(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function Hp(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var l = e.entangledLanes;
    if (l !== 0)
      for (e = e.entanglements, l &= t; 0 < l; ) {
        var i = 31 - Xt(l), u = 1 << i;
        t |= e[i], l &= ~u;
      }
    return t;
  }
  function Nb(e, t) {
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
  function Ip() {
    var e = or;
    return or <<= 1, (or & 62914560) === 0 && (or = 4194304), e;
  }
  function Cs(e) {
    for (var t = [], l = 0; 31 > l; l++) t.push(e);
    return t;
  }
  function Qa(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function zb(e, t, l, i, u, s) {
    var g = e.pendingLanes;
    e.pendingLanes = l, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= l, e.entangledLanes &= l, e.errorRecoveryDisabledLanes &= l, e.shellSuspendCounter = 0;
    var S = e.entanglements, T = e.expirationTimes, L = e.hiddenUpdates;
    for (l = g & ~l; 0 < l; ) {
      var q = 31 - Xt(l), X = 1 << q;
      S[q] = 0, T[q] = -1;
      var z = L[q];
      if (z !== null)
        for (L[q] = null, q = 0; q < z.length; q++) {
          var B = z[q];
          B !== null && (B.lane &= -536870913);
        }
      l &= ~X;
    }
    i !== 0 && Vp(e, i, 0), s !== 0 && u === 0 && e.tag !== 0 && (e.suspendedLanes |= s & ~(g & ~t));
  }
  function Vp(e, t, l) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var i = 31 - Xt(t);
    e.entangledLanes |= t, e.entanglements[i] = e.entanglements[i] | 1073741824 | l & 261930;
  }
  function Pp(e, t) {
    var l = e.entangledLanes |= t;
    for (e = e.entanglements; l; ) {
      var i = 31 - Xt(l), u = 1 << i;
      u & t | e[i] & t && (e[i] |= t), l &= ~u;
    }
  }
  function Bp(e, t) {
    var l = t & -t;
    return l = (l & 42) !== 0 ? 1 : ws(l), (l & (e.suspendedLanes | t)) !== 0 ? 0 : l;
  }
  function ws(e) {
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
  function _s(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function qp() {
    var e = ie.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : Qv(e.type));
  }
  function Gp(e, t) {
    var l = ie.p;
    try {
      return ie.p = e, t();
    } finally {
      ie.p = l;
    }
  }
  var Wn = Math.random().toString(36).slice(2), bt = "__reactFiber$" + Wn, Ht = "__reactProps$" + Wn, Gi = "__reactContainer$" + Wn, kp = "__reactEvents$" + Wn, Ub = "__reactListeners$" + Wn, Lb = "__reactHandles$" + Wn, Yp = "__reactResources$" + Wn, Za = "__reactMarker$" + Wn, ur = "__reactLoad$" + Wn;
  function sr(e) {
    delete e[bt], delete e[Ht], delete e[Ub], delete e[Lb];
  }
  function di(e) {
    var t;
    if (t = e[bt]) return t;
    for (var l = e.parentNode; l; ) {
      if (t = l[Gi] || l[bt]) {
        if (l = t.alternate, t.child !== null || l !== null && l.child !== null)
          for (e = Av(e); e !== null; ) {
            if (l = e[bt]) return l;
            e = Av(e);
          }
        return t;
      }
      e = l, l = e.parentNode;
    }
    return null;
  }
  function ki(e) {
    if (e = e[bt] || e[Gi]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function Ka(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(r(33));
  }
  function Yi(e) {
    var t = e[Yp];
    return t || (t = e[Yp] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function ht(e) {
    e[Za] = !0;
  }
  function Fp(e) {
    e[ur] = void 0;
  }
  var Xp = /* @__PURE__ */ new Set(), $p = {};
  function pi(e, t) {
    Fi(e, t), Fi(e + "Capture", t);
  }
  function Fi(e, t) {
    for ($p[e] = t, e = 0; e < t.length; e++)
      Xp.add(t[e]);
  }
  var Hb = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Qp = {}, Zp = {};
  function Ib(e) {
    return xs.call(Zp, e) ? !0 : xs.call(Qp, e) ? !1 : Hb.test(e) ? Zp[e] = !0 : (Qp[e] = !0, !1);
  }
  var He = !1;
  function Kp() {
    var e = He;
    return He = !1, e;
  }
  function cr(e, t, l) {
    if (Ib(t))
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
  function fr(e, t, l) {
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
  function el(e, t, l, i) {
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
  function $t(e) {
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
  function Jp(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function Vb(e, t, l) {
    var i = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof i < "u" && typeof i.get == "function" && typeof i.set == "function") {
      var u = i.get, s = i.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return u.call(this);
        },
        set: function(g) {
          l = "" + g, s.call(this, g);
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
  function Es(e) {
    if (!e._valueTracker) {
      var t = Jp(e) ? "checked" : "value";
      e._valueTracker = Vb(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function Wp(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var l = t.getValue(), i = "";
    return e && (i = Jp(e) ? e.checked ? "true" : "false" : e.value), e = i, e !== l ? (t.setValue(e), !0) : !1;
  }
  var Pb = /[\n"\\]/g;
  function un(e) {
    return e.replace(
      Pb,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Rs(e, t, l, i, u, s, g, S) {
    e.name = "", g != null && typeof g != "function" && typeof g != "symbol" && typeof g != "boolean" ? e.type = g : e.removeAttribute("type"), t != null ? g === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + $t(t)) : e.value !== "" + $t(t) && (e.value = "" + $t(t)) : g !== "submit" && g !== "reset" || e.removeAttribute("value"), t != null ? g === "number" && e.value == t ? Ts(e, $t(e.value)) : Ts(e, $t(t)) : l != null ? Ts(e, $t(l)) : i != null && e.removeAttribute("value"), u == null && s != null && (e.defaultChecked = !!s), u != null && (e.checked = u && typeof u != "function" && typeof u != "symbol"), S != null && typeof S != "function" && typeof S != "symbol" && typeof S != "boolean" ? e.name = "" + $t(S) : e.removeAttribute("name");
  }
  function eg(e, t, l, i, u, s, g, S) {
    if (s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" && (e.type = s), t != null || l != null) {
      if (!(s !== "submit" && s !== "reset" || t != null)) {
        Es(e);
        return;
      }
      l = l != null ? "" + $t(l) : "", t = t != null ? "" + $t(t) : l, S || t === e.value || (e.value = t), e.defaultValue = t;
    }
    i = i ?? u, i = typeof i != "function" && typeof i != "symbol" && !!i, e.checked = S ? e.checked : !!i, e.defaultChecked = !!i, g != null && typeof g != "function" && typeof g != "symbol" && typeof g != "boolean" && (e.name = g), Es(e);
  }
  function Ts(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function Xi(e, t, l, i) {
    if (e = e.options, t) {
      t = {};
      for (var u = 0; u < l.length; u++)
        t["$" + l[u]] = !0;
      for (l = 0; l < e.length; l++)
        u = t.hasOwnProperty("$" + e[l].value), e[l].selected !== u && (e[l].selected = u), u && i && (e[l].defaultSelected = !0);
    } else {
      for (l = "" + $t(l), t = null, u = 0; u < e.length; u++) {
        if (e[u].value === l) {
          e[u].selected = !0, i && (e[u].defaultSelected = !0);
          return;
        }
        t !== null || e[u].disabled || (t = e[u]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function tg(e, t, l) {
    if (t != null && (t = "" + $t(t), t !== e.value && (e.value = t), l == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = l != null ? "" + $t(l) : "";
  }
  function ng(e, t, l, i) {
    if (t == null) {
      if (i != null) {
        if (l != null) throw Error(r(92));
        if (Z(i)) {
          if (1 < i.length) throw Error(r(93));
          i = i[0];
        }
        l = i;
      }
      l == null && (l = ""), t = l;
    }
    l = $t(t), e.defaultValue = l, i = e.textContent, i === l && i !== "" && i !== null && (e.value = i), Es(e);
  }
  function $i(e, t) {
    if (t) {
      var l = e.firstChild;
      if (l && l === e.lastChild && l.nodeType === 3) {
        l.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Bb = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function lg(e, t, l) {
    var i = t.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? i ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : i ? e.setProperty(t, l) : typeof l != "number" || l === 0 || Bb.has(t) ? t === "float" ? e.cssFloat = l : e[t] = ("" + l).trim() : e[t] = l + "px";
  }
  function ig(e, t, l) {
    if (t != null && typeof t != "object")
      throw Error(r(62));
    if (e = e.style, l != null) {
      for (var i in l)
        !l.hasOwnProperty(i) || t != null && t.hasOwnProperty(i) || (i.indexOf("--") === 0 ? e.setProperty(i, "") : i === "float" ? e.cssFloat = "" : e[i] = "", He = !0);
      for (var u in t)
        i = t[u], t.hasOwnProperty(u) && l[u] !== i && (lg(e, u, i), He = !0);
    } else
      for (var s in t)
        t.hasOwnProperty(s) && lg(e, s, t[s]);
  }
  function Os(e) {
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
  var qb = /* @__PURE__ */ new Map([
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
  ]), Gb = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function dr(e) {
    return Gb.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function Dn() {
  }
  var As = null;
  function Ds(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Qi = null, Zi = null;
  function ag(e) {
    var t = ki(e);
    if (t && (e = t.stateNode)) {
      var l = e[Ht] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (Rs(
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
              'input[name="' + un(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < l.length; t++) {
              var i = l[t];
              if (i !== e && i.form === e.form) {
                var u = i[Ht] || null;
                if (!u) throw Error(r(90));
                Rs(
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
              i = l[t], i.form === e.form && Wp(i);
          }
          break e;
        case "textarea":
          tg(e, l.value, l.defaultValue);
          break e;
        case "select":
          t = l.value, t != null && Xi(e, !!l.multiple, t, !1);
      }
    }
  }
  var Ms = !1;
  function og(e, t, l) {
    if (Ms) return e(t, l);
    Ms = !0;
    try {
      var i = e(t);
      return i;
    } finally {
      if (Ms = !1, (Qi !== null || Zi !== null) && (du(), Qi && (t = Qi, e = Zi, Zi = Qi = null, ag(t), e)))
        for (t = 0; t < e.length; t++) ag(e[t]);
    }
  }
  function Ja(e, t) {
    var l = e.stateNode;
    if (l === null) return null;
    var i = l[Ht] || null;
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
  var tl = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), js = !1;
  if (tl)
    try {
      var Wa = {};
      Object.defineProperty(Wa, "passive", {
        get: function() {
          js = !0;
        }
      }), window.addEventListener("test", Wa, Wa), window.removeEventListener("test", Wa, Wa);
    } catch {
      js = !1;
    }
  var Ol = null, Ns = null, pr = null;
  function rg() {
    if (pr) return pr;
    var e, t = Ns, l = t.length, i, u = "value" in Ol ? Ol.value : Ol.textContent, s = u.length;
    for (e = 0; e < l && t[e] === u[e]; e++) ;
    var g = l - e;
    for (i = 1; i <= g && t[l - i] === u[s - i]; i++) ;
    return pr = u.slice(e, 1 < i ? 1 - i : void 0);
  }
  function gr(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function mr() {
    return !0;
  }
  function ug() {
    return !1;
  }
  function jt(e) {
    function t(l, i, u, s, g) {
      this._reactName = l, this._targetInst = u, this.type = i, this.nativeEvent = s, this.target = g, this.currentTarget = null;
      for (var S in e)
        e.hasOwnProperty(S) && (l = e[S], this[S] = l ? l(s) : s[S]);
      return this.isDefaultPrevented = (s.defaultPrevented != null ? s.defaultPrevented : s.returnValue === !1) ? mr : ug, this.isPropagationStopped = ug, this;
    }
    return V(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var l = this.nativeEvent;
        l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = mr);
      },
      stopPropagation: function() {
        var l = this.nativeEvent;
        l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = mr);
      },
      persist: function() {
      },
      isPersistent: mr
    }), t;
  }
  var Al = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, hr = jt(Al), eo = V({}, Al, { view: 0, detail: 0 }), kb = jt(eo), zs, Us, to, vr = V({}, eo, {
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
    getModifierState: Hs,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== to && (to && e.type === "mousemove" ? (zs = e.screenX - to.screenX, Us = e.screenY - to.screenY) : Us = zs = 0, to = e), zs);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : Us;
    }
  }), sg = jt(vr), Yb = V({}, vr, { dataTransfer: 0 }), Fb = jt(Yb), Xb = V({}, eo, { relatedTarget: 0 }), Ls = jt(Xb), $b = V({}, Al, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Qb = jt($b), Zb = V({}, Al, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), Kb = jt(Zb), Jb = V({}, Al, { data: 0 }), cg = jt(Jb), Wb = {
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
  }, eS = {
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
  }, tS = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function nS(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = tS[e]) ? !!t[e] : !1;
  }
  function Hs() {
    return nS;
  }
  var lS = V({}, eo, {
    key: function(e) {
      if (e.key) {
        var t = Wb[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = gr(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? eS[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Hs,
    charCode: function(e) {
      return e.type === "keypress" ? gr(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? gr(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), iS = jt(lS), aS = V({}, vr, {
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
  }), fg = jt(aS), oS = V({}, Al, { submitter: 0 }), rS = jt(oS), uS = V({}, eo, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Hs
  }), sS = jt(uS), cS = V({}, Al, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), fS = jt(cS), dS = V({}, vr, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), pS = jt(dS), gS = V({}, Al, {
    newState: 0,
    oldState: 0,
    source: 0
  }), mS = jt(gS), hS = [9, 13, 27, 32], Is = tl && "CompositionEvent" in window, no = null;
  tl && "documentMode" in document && (no = document.documentMode);
  var vS = tl && "TextEvent" in window && !no, dg = tl && (!Is || no && 8 < no && 11 >= no), pg = " ", gg = !1;
  function mg(e, t) {
    switch (e) {
      case "keyup":
        return hS.indexOf(t.keyCode) !== -1;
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
  function hg(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Ki = !1;
  function yS(e, t) {
    switch (e) {
      case "compositionend":
        return hg(t);
      case "keypress":
        return t.which !== 32 ? null : (gg = !0, pg);
      case "textInput":
        return e = t.data, e === pg && gg ? null : e;
      default:
        return null;
    }
  }
  function xS(e, t) {
    if (Ki)
      return e === "compositionend" || !Is && mg(e, t) ? (e = rg(), pr = Ns = Ol = null, Ki = !1, e) : null;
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
        return dg && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var bS = {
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
  function vg(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!bS[e.type] : t === "textarea";
  }
  function yg(e, t, l, i) {
    Qi ? Zi ? Zi.push(i) : Zi = [i] : Qi = i, t = yu(t, "onChange"), 0 < t.length && (l = new hr(
      "onChange",
      "change",
      null,
      l,
      i
    ), e.push({ event: l, listeners: t }));
  }
  var lo = null, io = null;
  function SS(e) {
    av(e, 0);
  }
  function yr(e) {
    var t = Ka(e);
    if (Wp(t)) return e;
  }
  function xg(e, t) {
    if (e === "change") return t;
  }
  var bg = !1;
  if (tl) {
    var Vs;
    if (tl) {
      var Ps = "oninput" in document;
      if (!Ps) {
        var Sg = document.createElement("div");
        Sg.setAttribute("oninput", "return;"), Ps = typeof Sg.oninput == "function";
      }
      Vs = Ps;
    } else Vs = !1;
    bg = Vs && (!document.documentMode || 9 < document.documentMode);
  }
  function Cg() {
    lo && (lo.detachEvent("onpropertychange", wg), io = lo = null);
  }
  function wg(e) {
    if (e.propertyName === "value" && yr(io)) {
      var t = [];
      yg(
        t,
        io,
        e,
        Ds(e)
      ), og(SS, t);
    }
  }
  function CS(e, t, l) {
    e === "focusin" ? (Cg(), lo = t, io = l, lo.attachEvent("onpropertychange", wg)) : e === "focusout" && Cg();
  }
  function wS(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return yr(io);
  }
  function _S(e, t) {
    if (e === "click") return yr(t);
  }
  function ES(e, t) {
    if (e === "input" || e === "change")
      return yr(t);
  }
  function RS(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Qt = typeof Object.is == "function" ? Object.is : RS;
  function ao(e, t) {
    if (Qt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var l = Object.keys(e), i = Object.keys(t);
    if (l.length !== i.length) return !1;
    for (i = 0; i < l.length; i++) {
      var u = l[i];
      if (!xs.call(t, u) || !Qt(e[u], t[u]))
        return !1;
    }
    return !0;
  }
  function Bs(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function _g(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Eg(e, t) {
    var l = _g(e);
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
      l = _g(l);
    }
  }
  function Rg(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Rg(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Tg(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = Bs(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var l = typeof t.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) e = t.contentWindow;
      else break;
      t = Bs(e.document);
    }
    return t;
  }
  function qs(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var TS = tl && "documentMode" in document && 11 >= document.documentMode, Ji = null, Gs = null, oo = null, ks = !1;
  function Og(e, t, l) {
    var i = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    ks || Ji == null || Ji !== Bs(i) || (i = Ji, "selectionStart" in i && qs(i) ? i = { start: i.selectionStart, end: i.selectionEnd } : (i = (i.ownerDocument && i.ownerDocument.defaultView || window).getSelection(), i = {
      anchorNode: i.anchorNode,
      anchorOffset: i.anchorOffset,
      focusNode: i.focusNode,
      focusOffset: i.focusOffset
    }), oo && ao(oo, i) || (oo = i, i = yu(Gs, "onSelect"), 0 < i.length && (t = new hr(
      "onSelect",
      "select",
      null,
      t,
      l
    ), e.push({ event: t, listeners: i }), t.target = Ji)));
  }
  function gi(e, t) {
    var l = {};
    return l[e.toLowerCase()] = t.toLowerCase(), l["Webkit" + e] = "webkit" + t, l["Moz" + e] = "moz" + t, l;
  }
  var Wi = {
    animationend: gi("Animation", "AnimationEnd"),
    animationiteration: gi("Animation", "AnimationIteration"),
    animationstart: gi("Animation", "AnimationStart"),
    transitionrun: gi("Transition", "TransitionRun"),
    transitionstart: gi("Transition", "TransitionStart"),
    transitioncancel: gi("Transition", "TransitionCancel"),
    transitionend: gi("Transition", "TransitionEnd")
  }, Ys = {}, Ag = {};
  tl && (Ag = document.createElement("div").style, "AnimationEvent" in window || (delete Wi.animationend.animation, delete Wi.animationiteration.animation, delete Wi.animationstart.animation), "TransitionEvent" in window || delete Wi.transitionend.transition);
  function mi(e) {
    if (Ys[e]) return Ys[e];
    if (!Wi[e]) return e;
    var t = Wi[e], l;
    for (l in t)
      if (t.hasOwnProperty(l) && l in Ag)
        return Ys[e] = t[l];
    return e;
  }
  var Dg = mi("animationend"), Mg = mi("animationiteration"), jg = mi("animationstart"), OS = mi("transitionrun"), AS = mi("transitionstart"), DS = mi("transitioncancel"), Ng = mi("transitionend"), zg = /* @__PURE__ */ new Map(), Fs = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Fs.push("scrollEnd");
  function Cn(e, t) {
    zg.set(e, t), pi(t, [e]);
  }
  var MS = 0;
  function nl(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = Rn.identifierPrefix;
    var l = MS++;
    return e = "_" + e + "t_" + l.toString(32) + "_", t.autoName = e;
  }
  function Ug(e) {
    if (e == null || typeof e == "string")
      return e;
    var t = null, l = xa;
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
  function ll(e, t) {
    return e = Ug(e), t = Ug(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
  }
  var xr = typeof reportError == "function" ? reportError : function(e) {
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
  }, sn = [], ea = 0, Xs = 0;
  function br() {
    for (var e = ea, t = Xs = ea = 0; t < e; ) {
      var l = sn[t];
      sn[t++] = null;
      var i = sn[t];
      sn[t++] = null;
      var u = sn[t];
      sn[t++] = null;
      var s = sn[t];
      if (sn[t++] = null, i !== null && u !== null) {
        var g = i.pending;
        g === null ? u.next = u : (u.next = g.next, g.next = u), i.pending = u;
      }
      s !== 0 && Lg(l, u, s);
    }
  }
  function Sr(e, t, l, i) {
    sn[ea++] = e, sn[ea++] = t, sn[ea++] = l, sn[ea++] = i, Xs |= i, e.lanes |= i, e = e.alternate, e !== null && (e.lanes |= i);
  }
  function $s(e, t, l, i) {
    return Sr(e, t, l, i), Cr(e);
  }
  function hi(e, t) {
    return Sr(e, null, null, t), Cr(e);
  }
  function Lg(e, t, l) {
    e.lanes |= l;
    var i = e.alternate;
    i !== null && (i.lanes |= l);
    for (var u = !1, s = e.return; s !== null; )
      s.childLanes |= l, i = s.alternate, i !== null && (i.childLanes |= l), s.tag === 22 && (e = s.stateNode, e === null || e._visibility & 1 || (u = !0)), e = s, s = s.return;
    return e.tag === 3 ? (s = e.stateNode, u && t !== null && (u = 31 - Xt(l), e = s.hiddenUpdates, i = e[u], i === null ? e[u] = [t] : i.push(t), t.lane = l | 536870912), s) : null;
  }
  function Cr(e) {
    if (50 < Ao)
      throw Ao = 0, fu = null, Error(r(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var ta = {};
  function jS(e, t, l, i) {
    this.tag = e, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = i, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function It(e, t, l, i) {
    return new jS(e, t, l, i);
  }
  function Qs(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function il(e, t) {
    var l = e.alternate;
    return l === null ? (l = It(
      e.tag,
      t,
      e.key,
      e.mode
    ), l.elementType = e.elementType, l.type = e.type, l.stateNode = e.stateNode, l.alternate = e, e.alternate = l) : (l.pendingProps = t, l.type = e.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = e.flags & 1206910976, l.childLanes = e.childLanes, l.lanes = e.lanes, l.child = e.child, l.memoizedProps = e.memoizedProps, l.memoizedState = e.memoizedState, l.updateQueue = e.updateQueue, t = e.dependencies, l.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, l.sibling = e.sibling, l.index = e.index, l.ref = e.ref, l.refCleanup = e.refCleanup, l;
  }
  function Hg(e, t) {
    e.flags &= 1206910978;
    var l = e.alternate;
    return l === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = l.childLanes, e.lanes = l.lanes, e.child = l.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = l.memoizedProps, e.memoizedState = l.memoizedState, e.updateQueue = l.updateQueue, e.type = l.type, t = l.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function wr(e, t, l, i, u, s) {
    var g = 0;
    if (i = e, typeof i == "function") Qs(i) && (g = 1);
    else if (typeof i == "string")
      g = o1(
        e,
        l,
        Mt.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (i) {
        case Se:
          return e = It(31, l, t, u), e.elementType = Se, e.lanes = s, e;
        case le:
          return vi(l.children, u, s, t);
        case se:
          g = 8, u |= 24;
          break;
        case ge:
          return e = It(12, l, t, u | 2), e.elementType = ge, e.lanes = s, e;
        case ae:
          return e = It(13, l, t, u), e.elementType = ae, e.lanes = s, e;
        case K:
          return e = It(19, l, t, u), e.elementType = K, e.lanes = s, e;
        case De:
        case M:
          return e = u | 32, e = It(30, l, t, e), e.elementType = M, e.lanes = s, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof i == "object" && i !== null)
            switch (i.$$typeof) {
              case ye:
                g = 10;
                break e;
              case me:
                g = 9;
                break e;
              case Y:
                g = 11;
                break e;
              case ce:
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
    return t = It(g, l, t, u), t.elementType = e, t.type = i, t.lanes = s, t;
  }
  function vi(e, t, l, i) {
    return e = It(7, e, i, t), e.lanes = l, e;
  }
  function Zs(e, t, l) {
    return e = It(6, e, null, t), e.lanes = l, e;
  }
  function Ig(e) {
    var t = It(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function Ks(e, t, l) {
    return t = It(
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
  var Vg = /* @__PURE__ */ new WeakMap();
  function cn(e, t) {
    if (typeof e == "object" && e !== null) {
      var l = Vg.get(e);
      return l !== void 0 ? l : (t = {
        value: e,
        source: t,
        stack: Np(t)
      }, Vg.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: Np(t)
    };
  }
  var na = [], la = 0, _r = null, ro = 0, fn = [], dn = 0, Dl = null, Mn = 1, jn = "";
  function al(e, t) {
    na[la++] = ro, na[la++] = _r, _r = e, ro = t;
  }
  function Pg(e, t, l) {
    fn[dn++] = Mn, fn[dn++] = jn, fn[dn++] = Dl, Dl = e;
    var i = Mn;
    e = jn;
    var u = 32 - Xt(i) - 1;
    i &= ~(1 << u), l += 1;
    var s = 32 - Xt(t) + u;
    if (30 < s) {
      var g = u - u % 5;
      s = (i & (1 << g) - 1).toString(32), i >>= g, u -= g, Mn = 1 << 32 - Xt(t) + u | l << u | i, jn = s + e;
    } else
      Mn = 1 << s | l << u | i, jn = e;
  }
  function Er(e) {
    e.return !== null && (al(e, 1), Pg(e, 1, 0));
  }
  function Js(e) {
    for (; e === _r; )
      _r = na[--la], na[la] = null, ro = na[--la], na[la] = null;
    for (; e === Dl; )
      Dl = fn[--dn], fn[dn] = null, jn = fn[--dn], fn[dn] = null, Mn = fn[--dn], fn[dn] = null;
  }
  function Bg(e, t) {
    fn[dn++] = Mn, fn[dn++] = jn, fn[dn++] = Dl, Mn = t.id, jn = t.overflow, Dl = e;
  }
  var vt = null, Ze = null, Ae = !1, Ml = null, pn = !1, Ws = Error(r(519));
  function jl(e) {
    var t = Error(
      r(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw uo(cn(t, e)), Ws;
  }
  function qg(e) {
    var t = e.stateNode, l = e.type, i = e.memoizedProps;
    switch (t[bt] = e, t[Ht] = i, l) {
      case "dialog":
        je("cancel", t), je("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        je("load", t);
        break;
      case "video":
      case "audio":
        for (l = 0; l < Mo.length; l++)
          je(Mo[l], t);
        break;
      case "source":
        je("error", t);
        break;
      case "img":
      case "image":
      case "link":
        je("error", t), je("load", t);
        break;
      case "details":
        je("toggle", t);
        break;
      case "input":
        je("invalid", t), eg(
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
        je("invalid", t);
        break;
      case "textarea":
        je("invalid", t), ng(t, i.value, i.defaultValue, i.children);
    }
    l = i.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || t.textContent === "" + l || i.suppressHydrationWarning === !0 || sv(t.textContent, l) ? (i.popover != null && (je("beforetoggle", t), je("toggle", t)), i.onScroll != null && je("scroll", t), i.onScrollEnd != null && je("scrollend", t), i.onClick != null && (t.onclick = Dn), t = !0) : t = !1, t || jl(e, !0);
  }
  function Rr(e) {
    for (vt = e.return; vt; )
      switch (vt.tag) {
        case 5:
        case 31:
        case 13:
          pn = !1;
          return;
        case 27:
        case 3:
          pn = !0;
          return;
        default:
          vt = vt.return;
      }
  }
  function ia(e) {
    if (e !== vt) return !1;
    if (!Ae) return Rr(e), Ae = !0, !1;
    var t = e.tag, l;
    if ((l = t !== 3 && t !== 27) && ((l = t === 5) && (l = e.type, l = !(l !== "form" && l !== "button") || Df(e.type, e.memoizedProps)), l = !l), l && Ze && jl(e), Rr(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(317));
      Ze = Ov(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(317));
      Ze = Ov(e);
    } else
      t === 27 ? (t = Ze, $l(e.type) ? (e = Vf, Vf = null, Ze = e) : Ze = t) : Ze = vt ? mn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function yi() {
    Ze = vt = null, Ae = !1;
  }
  function ec() {
    var e = Ml;
    return e !== null && (Bt === null ? Bt = e : Bt.push.apply(
      Bt,
      e
    ), Ml = null), e;
  }
  function uo(e) {
    Ml === null ? Ml = [e] : Ml.push(e);
  }
  var tc = We(null), xi = null, ol = null;
  function Nl(e, t, l) {
    pe(tc, t._currentValue), t._currentValue = l;
  }
  function rl(e) {
    e._currentValue = tc.current, qe(tc);
  }
  function Tr(e, t, l) {
    for (; e !== null; ) {
      var i = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, i !== null && (i.childLanes |= t)) : i !== null && (i.childLanes & t) !== t && (i.childLanes |= t), e === l) break;
      e = e.return;
    }
  }
  function nc(e, t, l, i) {
    var u = e.child;
    for (u !== null && (u.return = e); u !== null; ) {
      var s = u.dependencies;
      if (s !== null) {
        var g = u.child;
        s = s.firstContext;
        e: for (; s !== null; ) {
          var S = s;
          s = u;
          for (var T = 0; T < t.length; T++)
            if (S.context === t[T]) {
              s.lanes |= l, S = s.alternate, S !== null && (S.lanes |= l), Tr(
                s.return,
                l,
                e
              ), i || (g = null);
              break e;
            }
          s = S.next;
        }
      } else if (u.tag === 18) {
        if (g = u.return, g === null) throw Error(r(341));
        g.lanes |= l, s = g.alternate, s !== null && (s.lanes |= l), Tr(g, l, e), g = null;
      } else
        u.tag === 13 && u.memoizedState !== null && u.memoizedState.dehydrated === null ? (u.lanes |= l, g = u.alternate, g !== null && (g.lanes |= l), Tr(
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
  function bi(e, t, l, i) {
    e = null;
    for (var u = t, s = !1; u !== null; ) {
      if (!s) {
        if ((u.flags & 524288) !== 0) s = !0;
        else if ((u.flags & 262144) !== 0) break;
      }
      if (u.tag === 10) {
        var g = u.alternate;
        if (g === null) throw Error(r(387));
        if (g = g.memoizedProps, g !== null) {
          var S = u.type;
          Qt(u.pendingProps.value, g.value) || (e !== null ? e.push(S) : e = [S]);
        }
      } else if (u === on.current) {
        if (g = u.alternate, g === null) throw Error(r(387));
        g.memoizedState.memoizedState !== u.memoizedState.memoizedState && (e !== null ? e.push(Aa) : e = [Aa]);
      }
      u = u.return;
    }
    return e !== null && nc(
      t,
      e,
      l,
      i
    ), t.flags |= 262144, e !== null;
  }
  function Or(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!Qt(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function Si(e) {
    xi = e, ol = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function St(e) {
    return Gg(xi, e);
  }
  function Ar(e, t) {
    return xi === null && Si(e), Gg(e, t);
  }
  function Gg(e, t) {
    var l = t._currentValue;
    if (t = { context: t, memoizedValue: l, next: null }, ol === null) {
      if (e === null) throw Error(r(308));
      ol = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else ol = ol.next = t;
    return l;
  }
  var NS = typeof AbortController < "u" ? AbortController : function() {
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
  }, zS = n.unstable_scheduleCallback, US = n.unstable_NormalPriority, ut = {
    $$typeof: ye,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function lc() {
    return {
      controller: new NS(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function so(e) {
    e.refCount--, e.refCount === 0 && zS(US, function() {
      e.controller.abort();
    });
  }
  function kg(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var l = e.transitionTypes;
      for (l === null && (l = e.transitionTypes = []), e = 0; e < t.length; e++) {
        var i = t[e];
        l.indexOf(i) === -1 && l.push(i);
      }
    }
  }
  var co = null;
  function LS(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var fo = null, ic = 0, Ci = 0, aa = null;
  function HS(e, t) {
    if (fo === null) {
      var l = fo = [];
      ic = 0, Ci = Sf(), aa = {
        status: "pending",
        value: void 0,
        then: function(i) {
          l.push(i);
        }
      };
    }
    return ic++, t.then(Yg, Yg), t;
  }
  function Yg() {
    if (--ic === 0 && (co = null, fo !== null)) {
      aa !== null && (aa.status = "fulfilled");
      var e = fo;
      fo = null, Ci = 0, aa = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function IS(e, t) {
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
  var Fg = J.S;
  J.S = function(e, t) {
    if (Ih = Yt(), typeof t == "object" && t !== null && typeof t.then == "function" && HS(e, t), co !== null)
      for (var l = wa; l !== null; )
        kg(l, co), l = l.next;
    if (l = e.types, l !== null) {
      for (var i = wa; i !== null; )
        kg(i, l), i = i.next;
      if (Ci !== 0) {
        i = co, i === null && (i = co = []);
        for (var u = 0; u < l.length; u++) {
          var s = l[u];
          i.indexOf(s) === -1 && i.push(s);
        }
      }
    }
    Fg !== null && Fg(e, t);
  };
  var wi = We(null);
  function ac() {
    var e = wi.current;
    return e !== null ? e : Qe.pooledCache;
  }
  function Dr(e, t) {
    t === null ? pe(wi, wi.current) : pe(wi, t.pool);
  }
  function Xg() {
    var e = ac();
    return e === null ? null : { parent: ut._currentValue, pool: e };
  }
  var oa = Error(r(460)), oc = Error(r(474)), Mr = Error(r(542)), jr = { then: function() {
  } };
  function $g(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function Qg(e, t, l) {
    switch (l = e[l], l === void 0 ? e.push(t) : l !== t && (t.then(Dn, Dn), t = l), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, Kg(e), e === void 0 && !("reason" in t) ? Error(r(600)) : e;
      default:
        if (typeof t.status == "string") t.then(Dn, Dn);
        else {
          if (e = Qe, e !== null && 100 < e.shellSuspendCounter)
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
            throw e = t.reason, Kg(e), e;
        }
        throw Ei = t, oa;
    }
  }
  function _i(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (Ei = l, oa) : l;
    }
  }
  var Ei = null;
  function Zg() {
    if (Ei === null) throw Error(r(459));
    var e = Ei;
    return Ei = null, e;
  }
  function Kg(e) {
    if (e === oa || e === Mr)
      throw Error(r(483));
  }
  var ra = null, po = 0;
  function Nr(e) {
    var t = po;
    return po += 1, ra === null && (ra = []), Qg(ra, e, t);
  }
  function zl(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function zr(e, t) {
    throw t.$$typeof === G ? Error(r(525)) : (e = Object.prototype.toString.call(t), Error(
      r(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function Jg(e) {
    function t(U, D) {
      if (e) {
        var P = U.deletions;
        P === null ? (U.deletions = [D], U.flags |= 16) : P.push(D);
      }
    }
    function l(U, D) {
      if (!e) return null;
      for (; D !== null; )
        t(U, D), D = D.sibling;
      return null;
    }
    function i(U) {
      for (var D = /* @__PURE__ */ new Map(); U !== null; )
        U.key === null ? D.set(U.index, U) : D.set(U.key, U), U = U.sibling;
      return D;
    }
    function u(U, D) {
      return U = il(U, D), U.index = 0, U.sibling = null, U;
    }
    function s(U, D, P) {
      return U.index = P, e ? (P = U.alternate, P !== null ? (P = P.index, P < D ? (U.flags |= 2, D) : P) : (U.flags |= 134217730, D)) : (U.flags |= 1048576, D);
    }
    function g(U) {
      return e && U.alternate === null && (U.flags |= 134217730), U;
    }
    function S(U, D, P, F) {
      return D === null || D.tag !== 6 ? (D = Zs(P, U.mode, F), D.return = U, D) : (D = u(D, P), D.return = U, D);
    }
    function T(U, D, P, F) {
      var fe = P.type;
      return fe === le ? (U = q(
        U,
        D,
        P.props.children,
        F,
        P.key
      ), zl(U, P), U) : D !== null && (D.elementType === fe || typeof fe == "object" && fe !== null && fe.$$typeof === ne && _i(fe) === D.type) ? (D = u(D, P.props), zl(D, P), D.return = U, D) : (D = wr(
        P.type,
        P.key,
        P.props,
        null,
        U.mode,
        F
      ), zl(D, P), D.return = U, D);
    }
    function L(U, D, P, F) {
      return D === null || D.tag !== 4 || D.stateNode.containerInfo !== P.containerInfo || D.stateNode.implementation !== P.implementation ? (D = Ks(P, U.mode, F), D.return = U, D) : (D = u(D, P.children || []), D.return = U, D);
    }
    function q(U, D, P, F, fe) {
      return D === null || D.tag !== 7 ? (D = vi(
        P,
        U.mode,
        F,
        fe
      ), D.return = U, D) : (D = u(D, P), D.return = U, D);
    }
    function X(U, D, P) {
      if (typeof D == "string" && D !== "" || typeof D == "number" || typeof D == "bigint")
        return D = Zs(
          "" + D,
          U.mode,
          P
        ), D.return = U, D;
      if (typeof D == "object" && D !== null) {
        switch (D.$$typeof) {
          case W:
            return P = wr(
              D.type,
              D.key,
              D.props,
              null,
              U.mode,
              P
            ), zl(P, D), P.return = U, P;
          case te:
            return D = Ks(
              D,
              U.mode,
              P
            ), D.return = U, D;
          case ne:
            return D = _i(D), X(U, D, P);
        }
        if (Z(D) || re(D))
          return D = vi(
            D,
            U.mode,
            P,
            null
          ), D.return = U, D;
        if (typeof D.then == "function")
          return X(U, Nr(D), P);
        if (D.$$typeof === ye)
          return X(
            U,
            Ar(U, D),
            P
          );
        zr(U, D);
      }
      return null;
    }
    function z(U, D, P, F) {
      var fe = D !== null ? D.key : null;
      if (typeof P == "string" && P !== "" || typeof P == "number" || typeof P == "bigint")
        return fe !== null ? null : S(U, D, "" + P, F);
      if (typeof P == "object" && P !== null) {
        switch (P.$$typeof) {
          case W:
            return P.key === fe ? T(U, D, P, F) : null;
          case te:
            return P.key === fe ? L(U, D, P, F) : null;
          case ne:
            return P = _i(P), z(U, D, P, F);
        }
        if (Z(P) || re(P))
          return fe !== null ? null : q(U, D, P, F, null);
        if (typeof P.then == "function")
          return z(
            U,
            D,
            Nr(P),
            F
          );
        if (P.$$typeof === ye)
          return z(
            U,
            D,
            Ar(U, P),
            F
          );
        zr(U, P);
      }
      return null;
    }
    function B(U, D, P, F, fe) {
      if (typeof F == "string" && F !== "" || typeof F == "number" || typeof F == "bigint")
        return U = U.get(P) || null, S(D, U, "" + F, fe);
      if (typeof F == "object" && F !== null) {
        switch (F.$$typeof) {
          case W:
            return U = U.get(
              F.key === null ? P : F.key
            ) || null, T(D, U, F, fe);
          case te:
            return U = U.get(
              F.key === null ? P : F.key
            ) || null, L(D, U, F, fe);
          case ne:
            return F = _i(F), B(
              U,
              D,
              P,
              F,
              fe
            );
        }
        if (Z(F) || re(F))
          return U = U.get(P) || null, q(D, U, F, fe, null);
        if (typeof F.then == "function")
          return B(
            U,
            D,
            P,
            Nr(F),
            fe
          );
        if (F.$$typeof === ye)
          return B(
            U,
            D,
            P,
            Ar(D, F),
            fe
          );
        zr(D, F);
      }
      return null;
    }
    function oe(U, D, P, F) {
      for (var fe = null, Ue = null, ve = D, be = D = 0, ft = null; ve !== null && be < P.length; be++) {
        ve.index > be ? (ft = ve, ve = null) : ft = ve.sibling;
        var Le = z(
          U,
          ve,
          P[be],
          F
        );
        if (Le === null) {
          ve === null && (ve = ft);
          break;
        }
        e && ve && Le.alternate === null && t(U, ve), D = s(Le, D, be), Ue === null ? fe = Le : Ue.sibling = Le, Ue = Le, ve = ft;
      }
      if (be === P.length)
        return l(U, ve), Ae && al(U, be), fe;
      if (ve === null) {
        for (; be < P.length; be++)
          ve = X(U, P[be], F), ve !== null && (D = s(
            ve,
            D,
            be
          ), Ue === null ? fe = ve : Ue.sibling = ve, Ue = ve);
        return Ae && al(U, be), fe;
      }
      for (ve = i(ve); be < P.length; be++)
        ft = B(
          ve,
          U,
          be,
          P[be],
          F
        ), ft !== null && (e && (Le = ft.alternate, Le !== null && ve.delete(Le.key === null ? be : Le.key)), D = s(
          ft,
          D,
          be
        ), Ue === null ? fe = ft : Ue.sibling = ft, Ue = ft);
      return e && ve.forEach(function(Wl) {
        return t(U, Wl);
      }), Ae && al(U, be), fe;
    }
    function de(U, D, P, F) {
      if (P == null) throw Error(r(151));
      for (var fe = null, Ue = null, ve = D, be = D = 0, ft = null, Le = P.next(); ve !== null && !Le.done; be++, Le = P.next()) {
        ve.index > be ? (ft = ve, ve = null) : ft = ve.sibling;
        var Wl = z(U, ve, Le.value, F);
        if (Wl === null) {
          ve === null && (ve = ft);
          break;
        }
        e && ve && Wl.alternate === null && t(U, ve), D = s(Wl, D, be), Ue === null ? fe = Wl : Ue.sibling = Wl, Ue = Wl, ve = ft;
      }
      if (Le.done)
        return l(U, ve), Ae && al(U, be), fe;
      if (ve === null) {
        for (; !Le.done; be++, Le = P.next())
          Le = X(U, Le.value, F), Le !== null && (D = s(Le, D, be), Ue === null ? fe = Le : Ue.sibling = Le, Ue = Le);
        return Ae && al(U, be), fe;
      }
      for (ve = i(ve); !Le.done; be++, Le = P.next())
        Le = B(ve, U, be, Le.value, F), Le !== null && (e && (ft = Le.alternate, ft !== null && ve.delete(
          ft.key === null ? be : ft.key
        )), D = s(Le, D, be), Ue === null ? fe = Le : Ue.sibling = Le, Ue = Le);
      return e && ve.forEach(function(y1) {
        return t(U, y1);
      }), Ae && al(U, be), fe;
    }
    function Oe(U, D, P, F) {
      if (typeof P == "object" && P !== null && P.type === le && P.key === null && P.props.ref === void 0 && (P = P.props.children), typeof P == "object" && P !== null) {
        switch (P.$$typeof) {
          case W:
            e: {
              for (var fe = P.key; D !== null; ) {
                if (D.key === fe) {
                  if (fe = P.type, fe === le) {
                    if (D.tag === 7) {
                      l(
                        U,
                        D.sibling
                      ), F = u(
                        D,
                        P.props.children
                      ), zl(F, P), F.return = U, U = F;
                      break e;
                    }
                  } else if (D.elementType === fe || typeof fe == "object" && fe !== null && fe.$$typeof === ne && _i(fe) === D.type) {
                    l(
                      U,
                      D.sibling
                    ), F = u(D, P.props), zl(F, P), F.return = U, U = F;
                    break e;
                  }
                  l(U, D);
                  break;
                } else t(U, D);
                D = D.sibling;
              }
              P.type === le ? (F = vi(
                P.props.children,
                U.mode,
                F,
                P.key
              ), zl(F, P), F.return = U, U = F) : (F = wr(
                P.type,
                P.key,
                P.props,
                null,
                U.mode,
                F
              ), zl(F, P), F.return = U, U = F);
            }
            return g(U);
          case te:
            e: {
              for (fe = P.key; D !== null; ) {
                if (D.key === fe)
                  if (D.tag === 4 && D.stateNode.containerInfo === P.containerInfo && D.stateNode.implementation === P.implementation) {
                    l(
                      U,
                      D.sibling
                    ), F = u(D, P.children || []), F.return = U, U = F;
                    break e;
                  } else {
                    l(U, D);
                    break;
                  }
                else t(U, D);
                D = D.sibling;
              }
              F = Ks(P, U.mode, F), F.return = U, U = F;
            }
            return g(U);
          case ne:
            return P = _i(P), Oe(
              U,
              D,
              P,
              F
            );
        }
        if (Z(P))
          return oe(
            U,
            D,
            P,
            F
          );
        if (re(P)) {
          if (fe = re(P), typeof fe != "function") throw Error(r(150));
          return P = fe.call(P), de(
            U,
            D,
            P,
            F
          );
        }
        if (typeof P.then == "function")
          return Oe(
            U,
            D,
            Nr(P),
            F
          );
        if (P.$$typeof === ye)
          return Oe(
            U,
            D,
            Ar(U, P),
            F
          );
        zr(U, P);
      }
      return typeof P == "string" && P !== "" || typeof P == "number" || typeof P == "bigint" ? (P = "" + P, D !== null && D.tag === 6 ? (l(U, D.sibling), F = u(D, P), F.return = U, U = F) : (l(U, D), F = Zs(P, U.mode, F), F.return = U, U = F), g(U)) : l(U, D);
    }
    return function(U, D, P, F) {
      try {
        po = 0;
        var fe = Oe(
          U,
          D,
          P,
          F
        );
        return ra = null, fe;
      } catch (ve) {
        if (ve === oa || ve === Mr) throw ve;
        var Ue = It(29, ve, null, U.mode);
        return Ue.lanes = F, Ue.return = U, Ue;
      } finally {
      }
    };
  }
  var Ri = Jg(!0), Wg = Jg(!1), Ul = !1;
  function rc(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function uc(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function Ll(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function Hl(e, t, l) {
    var i = e.updateQueue;
    if (i === null) return null;
    if (i = i.shared, (Pe & 2) !== 0) {
      var u = i.pending;
      return u === null ? t.next = t : (t.next = u.next, u.next = t), i.pending = t, t = Cr(e), Lg(e, null, l), t;
    }
    return Sr(e, i, t, l), Cr(e);
  }
  function go(e, t, l) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (l & 4194048) !== 0)) {
      var i = t.lanes;
      i &= e.pendingLanes, l |= i, t.lanes = l, Pp(e, l);
    }
  }
  function sc(e, t) {
    var l = e.updateQueue, i = e.alternate;
    if (i !== null && (i = i.updateQueue, l === i)) {
      var u = null, s = null;
      if (l = l.firstBaseUpdate, l !== null) {
        do {
          var g = {
            lane: l.lane,
            tag: l.tag,
            payload: l.payload,
            callback: null,
            next: null
          };
          s === null ? u = s = g : s = s.next = g, l = l.next;
        } while (l !== null);
        s === null ? u = s = t : s = s.next = t;
      } else u = s = t;
      l = {
        baseState: i.baseState,
        firstBaseUpdate: u,
        lastBaseUpdate: s,
        shared: i.shared,
        callbacks: i.callbacks
      }, e.updateQueue = l;
      return;
    }
    e = l.lastBaseUpdate, e === null ? l.firstBaseUpdate = t : e.next = t, l.lastBaseUpdate = t;
  }
  var cc = !1;
  function mo() {
    if (cc) {
      var e = aa;
      if (e !== null) throw e;
    }
  }
  function ho(e, t, l, i) {
    cc = !1;
    var u = e.updateQueue;
    Ul = !1;
    var s = u.firstBaseUpdate, g = u.lastBaseUpdate, S = u.shared.pending;
    if (S !== null) {
      u.shared.pending = null;
      var T = S, L = T.next;
      T.next = null, g === null ? s = L : g.next = L, g = T;
      var q = e.alternate;
      q !== null && (q = q.updateQueue, S = q.lastBaseUpdate, S !== g && (S === null ? q.firstBaseUpdate = L : S.next = L, q.lastBaseUpdate = T));
    }
    if (s !== null) {
      var X = u.baseState;
      g = 0, q = L = T = null, S = s;
      do {
        var z = S.lane & -536870913, B = z !== S.lane;
        if (B ? (ze & z) === z : (i & z) === z) {
          z !== 0 && z === Ci && (cc = !0), q !== null && (q = q.next = {
            lane: 0,
            tag: S.tag,
            payload: S.payload,
            callback: null,
            next: null
          });
          e: {
            var oe = e, de = S;
            z = t;
            var Oe = l;
            switch (de.tag) {
              case 1:
                if (oe = de.payload, typeof oe == "function") {
                  X = oe.call(Oe, X, z);
                  break e;
                }
                X = oe;
                break e;
              case 3:
                oe.flags = oe.flags & -65537 | 128;
              case 0:
                if (oe = de.payload, z = typeof oe == "function" ? oe.call(Oe, X, z) : oe, z == null) break e;
                X = V({}, X, z);
                break e;
              case 2:
                Ul = !0;
            }
          }
          z = S.callback, z !== null && (e.flags |= 64, B && (e.flags |= 8192), B = u.callbacks, B === null ? u.callbacks = [z] : B.push(z));
        } else
          B = {
            lane: z,
            tag: S.tag,
            payload: S.payload,
            callback: S.callback,
            next: null
          }, q === null ? (L = q = B, T = X) : q = q.next = B, g |= z;
        if (S = S.next, S === null) {
          if (S = u.shared.pending, S === null)
            break;
          B = S, S = B.next, B.next = null, u.lastBaseUpdate = B, u.shared.pending = null;
        }
      } while (!0);
      q === null && (T = X), u.baseState = T, u.firstBaseUpdate = L, u.lastBaseUpdate = q, s === null && (u.shared.lanes = 0), kl |= g, e.lanes = g, e.memoizedState = X;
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
  var Il = We(null), Ur = We(0);
  function nm(e, t) {
    e = dl, pe(Ur, e), pe(Il, t), dl = e | t.baseLanes;
  }
  function fc() {
    pe(Ur, dl), pe(Il, Il.current);
  }
  function dc() {
    dl = Ur.current, qe(Il), qe(Ur);
  }
  var Ct = We(null), Ot = null;
  function Vl(e) {
    var t = e.alternate;
    pe(wt, wt.current & 1), pe(Ct, e), Ot === null && (t === null || Il.current !== null || t.memoizedState !== null) && (Ot = e);
  }
  function pc(e) {
    pe(wt, wt.current), pe(Ct, e), Ot === null && (Ot = e);
  }
  function lm(e) {
    e.tag === 22 ? (pe(wt, wt.current), pe(Ct, e), Ot === null && (Ot = e)) : Pl();
  }
  function Pl() {
    pe(wt, wt.current), pe(Ct, Ct.current);
  }
  function Zt(e) {
    qe(Ct), Ot === e && (Ot = null), qe(wt);
  }
  var wt = We(0);
  function vo(e, t) {
    pe(Ct, Ct.current), pe(wt, t);
  }
  function gc(e) {
    qe(wt), qe(Ct), Ot === e && (Ot = null);
  }
  function Lr(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var l = t.memoizedState;
        if (l !== null && (l = l.dehydrated, l === null || Hf(l) || If(l)))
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
  var ul = 0, Te = null, $e = null, st = null, Hr = !1, ua = !1, Ti = !1, Ir = 0, yo = 0, sa = null, VS = 0;
  function nt() {
    throw Error(r(321));
  }
  function mc(e, t) {
    if (t === null) return !1;
    for (var l = 0; l < t.length && l < e.length; l++)
      if (!Qt(e[l], t[l])) return !1;
    return !0;
  }
  function hc(e, t, l, i, u, s) {
    return ul = s, Te = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, J.H = e === null || e.memoizedState === null ? Pm : Bm, Ti = !1, s = l(i, u), Ti = !1, ua && (s = am(
      t,
      l,
      i,
      u
    )), im(e), s;
  }
  function im(e) {
    J.H = Yr;
    var t = $e !== null && $e.next !== null;
    if (ul = 0, st = $e = Te = null, Hr = !1, yo = 0, sa = null, t) throw Error(r(300));
    e === null || ct || (e = e.dependencies, e !== null && Or(e) && (ct = !0));
  }
  function am(e, t, l, i) {
    Te = e;
    var u = 0;
    do {
      if (ua && (sa = null), yo = 0, ua = !1, 25 <= u) throw Error(r(301));
      if (u += 1, st = $e = null, e.updateQueue != null) {
        var s = e.updateQueue;
        s.lastEffect = null, s.events = null, s.stores = null, s.memoCache != null && (s.memoCache.index = 0);
      }
      J.H = XS, s = t(l, i);
    } while (ua);
    return s;
  }
  function PS() {
    var e = J.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? xo(t) : t, e = e.useState()[0], ($e !== null ? $e.memoizedState : null) !== e && (Te.flags |= 1024), t;
  }
  function vc() {
    var e = Ir !== 0;
    return Ir = 0, e;
  }
  function yc(e, t, l) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l;
  }
  function xc(e) {
    if (Hr) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      Hr = !1;
    }
    ul = 0, st = $e = Te = null, ua = !1, yo = Ir = 0, sa = null;
  }
  function Nt() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return st === null ? Te.memoizedState = st = e : st = st.next = e, st;
  }
  function at() {
    if ($e === null) {
      var e = Te.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = $e.next;
    var t = st === null ? Te.memoizedState : st.next;
    if (t !== null)
      st = t, $e = e;
    else {
      if (e === null)
        throw Te.alternate === null ? Error(r(467)) : Error(r(310));
      $e = e, e = {
        memoizedState: $e.memoizedState,
        baseState: $e.baseState,
        baseQueue: $e.baseQueue,
        queue: $e.queue,
        next: null
      }, st === null ? Te.memoizedState = st = e : st = st.next = e;
    }
    return st;
  }
  function Vr() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function xo(e) {
    var t = yo;
    return yo += 1, sa === null && (sa = []), e = Qg(sa, e, t), t = Te, (st === null ? t.memoizedState : st.next) === null && (t = t.alternate, J.H = t === null || t.memoizedState === null ? Pm : Bm), e;
  }
  function Pr(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return xo(e);
      if (e.$$typeof === $) return;
      if (e.$$typeof === ye) return St(e);
    }
    throw Error(r(438, String(e)));
  }
  function bc(e) {
    var t = null, l = Te.updateQueue;
    if (l !== null && (t = l.memoCache), t == null) {
      var i = Te.alternate;
      i !== null && (i = i.updateQueue, i !== null && (i = i.memoCache, i != null && (t = {
        data: i.data.map(function(u) {
          return u.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), l === null && (l = Vr(), Te.updateQueue = l), l.memoCache = t, l = t.data[t.index], l === void 0)
      for (l = t.data[t.index] = Array(e), i = 0; i < e; i++)
        l[i] = Ne;
    return t.index++, l;
  }
  function sl(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Br(e) {
    var t = at();
    return Sc(t, $e, e);
  }
  function Sc(e, t, l) {
    var i = e.queue;
    if (i === null) throw Error(r(311));
    i.lastRenderedReducer = l;
    var u = e.baseQueue, s = i.pending;
    if (s !== null) {
      if (u !== null) {
        var g = u.next;
        u.next = s.next, s.next = g;
      }
      t.baseQueue = u = s, i.pending = null;
    }
    if (s = e.baseState, u === null) e.memoizedState = s;
    else {
      t = u.next;
      var S = g = null, T = null, L = t, q = !1;
      do {
        var X = L.lane & -536870913;
        if (X !== L.lane ? (ze & X) === X : (ul & X) === X) {
          var z = L.revertLane;
          if (z === 0)
            T !== null && (T = T.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: L.action,
              hasEagerState: L.hasEagerState,
              eagerState: L.eagerState,
              next: null
            }), X === Ci && (q = !0);
          else if ((ul & z) === z) {
            L = L.next, z === Ci && (q = !0);
            continue;
          } else
            X = {
              lane: 0,
              revertLane: L.revertLane,
              gesture: null,
              action: L.action,
              hasEagerState: L.hasEagerState,
              eagerState: L.eagerState,
              next: null
            }, T === null ? (S = T = X, g = s) : T = T.next = X, Te.lanes |= z, kl |= z;
          X = L.action, Ti && l(s, X), s = L.hasEagerState ? L.eagerState : l(s, X);
        } else
          z = {
            lane: X,
            revertLane: L.revertLane,
            gesture: L.gesture,
            action: L.action,
            hasEagerState: L.hasEagerState,
            eagerState: L.eagerState,
            next: null
          }, T === null ? (S = T = z, g = s) : T = T.next = z, Te.lanes |= X, kl |= X;
        L = L.next;
      } while (L !== null && L !== t);
      if (T === null ? g = s : T.next = S, !Qt(s, e.memoizedState) && (ct = !0, q && (l = aa, l !== null)))
        throw l;
      e.memoizedState = s, e.baseState = g, e.baseQueue = T, i.lastRenderedState = s;
    }
    return u === null && (i.lanes = 0), [e.memoizedState, i.dispatch];
  }
  function Cc(e) {
    var t = at(), l = t.queue;
    if (l === null) throw Error(r(311));
    l.lastRenderedReducer = e;
    var i = l.dispatch, u = l.pending, s = t.memoizedState;
    if (u !== null) {
      l.pending = null;
      var g = u = u.next;
      do
        s = e(s, g.action), g = g.next;
      while (g !== u);
      Qt(s, t.memoizedState) || (ct = !0), t.memoizedState = s, t.baseQueue === null && (t.baseState = s), l.lastRenderedState = s;
    }
    return [s, i];
  }
  function om(e, t, l) {
    var i = Te, u = at(), s = Ae;
    if (s) {
      if (l === void 0) throw Error(r(407));
      l = l();
    } else l = t();
    var g = !Qt(
      ($e || u).memoizedState,
      l
    );
    if (g && (u.memoizedState = l, ct = !0), u = u.queue, Ec(sm.bind(null, i, u, e), [
      e
    ]), e = u.getSnapshot !== t || g || st !== null && (st.memoizedState.tag & 1) !== 0, ca(
      e ? 9 : 8,
      { destroy: void 0 },
      um.bind(null, i, u, l, t),
      null
    ), e) {
      if (i.flags |= 2048, Qe === null) throw Error(r(349));
      s || (ul & 127) !== 0 || rm(i, t, l);
    }
    return l;
  }
  function rm(e, t, l) {
    e.flags |= 16384, e = { getSnapshot: t, value: l }, t = Te.updateQueue, t === null ? (t = Vr(), Te.updateQueue = t, t.stores = [e]) : (l = t.stores, l === null ? t.stores = [e] : l.push(e));
  }
  function um(e, t, l, i) {
    t.value = l, t.getSnapshot = i, cm(t) && fm(e);
  }
  function sm(e, t, l) {
    return l(function() {
      cm(t) && fm(e);
    });
  }
  function cm(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var l = t();
      return !Qt(e, l);
    } catch {
      return !0;
    }
  }
  function fm(e) {
    var t = hi(e, 2);
    t !== null && qt(t, e, 2);
  }
  function wc(e) {
    var t = Nt();
    if (typeof e == "function") {
      var l = e;
      if (e = l(), Ti) {
        Tl(!0);
        try {
          l();
        } finally {
          Tl(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: sl,
      lastRenderedState: e
    }, t;
  }
  function dm(e, t, l, i) {
    return e.baseState = l, Sc(
      e,
      $e,
      typeof i == "function" ? i : sl
    );
  }
  function BS(e, t, l, i, u) {
    if (kr(e)) throw Error(r(485));
    if (e = t.action, e !== null) {
      var s = {
        payload: u,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(g) {
          s.listeners.push(g);
        }
      };
      J.T !== null ? l(!0) : s.isTransition = !1, i(s), l = t.pending, l === null ? (s.next = t.pending = s, pm(t, s)) : (s.next = l.next, t.pending = l.next = s);
    }
  }
  function pm(e, t) {
    var l = t.action, i = t.payload, u = e.state;
    if (t.isTransition) {
      var s = J.T, g = {};
      g.types = s !== null ? s.types : null, J.T = g;
      try {
        var S = l(u, i), T = J.S;
        T !== null && T(g, S), gm(e, t, S);
      } catch (L) {
        _c(e, t, L);
      } finally {
        s !== null && g.types !== null && (s.types = g.types), J.T = s;
      }
    } else
      try {
        s = l(u, i), gm(e, t, s);
      } catch (L) {
        _c(e, t, L);
      }
  }
  function gm(e, t, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(i) {
        mm(e, t, i);
      },
      function(i) {
        return _c(e, t, i);
      }
    ) : mm(e, t, l);
  }
  function mm(e, t, l) {
    t.status = "fulfilled", t.value = l, hm(t), e.state = l, t = e.pending, t !== null && (l = t.next, l === t ? e.pending = null : (l = l.next, t.next = l, pm(e, l)));
  }
  function _c(e, t, l) {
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
    if (Ae) {
      var l = Qe.formState;
      if (l !== null) {
        e: {
          var i = Te;
          if (Ae) {
            if (Ze) {
              t: {
                for (var u = Ze, s = pn; u.nodeType !== 8; ) {
                  if (!s) {
                    u = null;
                    break t;
                  }
                  if (u = mn(
                    u.nextSibling
                  ), u === null) {
                    u = null;
                    break t;
                  }
                }
                s = u.data, u = s === "F!" || s === "F" ? u : null;
              }
              if (u) {
                Ze = mn(
                  u.nextSibling
                ), i = u.data === "F!";
                break e;
              }
            }
            jl(i);
          }
          i = !1;
        }
        i && (t = l[0]);
      }
    }
    return l = Nt(), l.memoizedState = l.baseState = t, i = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: vm,
      lastRenderedState: t
    }, l.queue = i, l = Hm.bind(
      null,
      Te,
      i
    ), i.dispatch = l, i = wc(!1), s = Dc.bind(
      null,
      Te,
      !1,
      i.queue
    ), i = Nt(), u = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, i.queue = u, l = BS.bind(
      null,
      Te,
      u,
      s,
      l
    ), u.dispatch = l, i.memoizedState = e, [t, l, !1];
  }
  function xm(e) {
    var t = at();
    return bm(t, $e, e);
  }
  function bm(e, t, l) {
    if (t = Sc(
      e,
      t,
      vm
    )[0], e = Br(sl)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var i = xo(t);
      } catch (g) {
        throw g === oa ? Mr : g;
      }
    else i = t;
    t = at();
    var u = t.queue, s = u.dispatch;
    return l !== t.memoizedState && (Te.flags |= 2048, ca(
      9,
      { destroy: void 0 },
      qS.bind(null, u, l),
      null
    )), [i, s, e];
  }
  function qS(e, t) {
    e.action = t;
  }
  function Sm(e) {
    var t = at(), l = $e;
    if (l !== null)
      return bm(t, l, e);
    at(), t = t.memoizedState, l = at();
    var i = l.queue.dispatch;
    return l.memoizedState = e, [t, i, !1];
  }
  function ca(e, t, l, i) {
    return e = { tag: e, create: l, deps: i, inst: t, next: null }, t = Te.updateQueue, t === null && (t = Vr(), Te.updateQueue = t), l = t.lastEffect, l === null ? t.lastEffect = e.next = e : (i = l.next, l.next = e, e.next = i, t.lastEffect = e), e;
  }
  function Cm() {
    return at().memoizedState;
  }
  function qr(e, t, l, i) {
    var u = Nt();
    Te.flags |= e, u.memoizedState = ca(
      1 | t,
      { destroy: void 0 },
      l,
      i === void 0 ? null : i
    );
  }
  function Gr(e, t, l, i) {
    var u = at();
    i = i === void 0 ? null : i;
    var s = u.memoizedState.inst;
    $e !== null && i !== null && mc(i, $e.memoizedState.deps) ? u.memoizedState = ca(t, s, l, i) : (Te.flags |= e, u.memoizedState = ca(
      1 | t,
      s,
      l,
      i
    ));
  }
  function wm(e, t) {
    qr(8390656, 8, e, t);
  }
  function Ec(e, t) {
    Gr(2048, 8, e, t);
  }
  function GS(e) {
    Te.flags |= 4;
    var t = Te.updateQueue;
    if (t === null)
      t = Vr(), Te.updateQueue = t, t.events = [e];
    else {
      var l = t.events;
      l === null ? t.events = [e] : l.push(e);
    }
  }
  function _m(e) {
    var t = at().memoizedState;
    return GS({ ref: t, nextImpl: e }), function() {
      if ((Pe & 2) !== 0) throw Error(r(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function Em(e, t) {
    return Gr(4, 2, e, t);
  }
  function Rm(e, t) {
    return Gr(4, 4, e, t);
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
    l = l != null ? l.concat([e]) : null, Gr(4, 4, Tm.bind(null, t, e), l);
  }
  function Rc() {
  }
  function Am(e, t) {
    var l = at();
    t = t === void 0 ? null : t;
    var i = l.memoizedState;
    return t !== null && mc(t, i[1]) ? i[0] : (l.memoizedState = [e, t], e);
  }
  function Dm(e, t) {
    var l = at();
    t = t === void 0 ? null : t;
    var i = l.memoizedState;
    if (t !== null && mc(t, i[1]))
      return i[0];
    if (i = e(), Ti) {
      Tl(!0);
      try {
        e();
      } finally {
        Tl(!1);
      }
    }
    return l.memoizedState = [i, t], i;
  }
  function Tc(e, t, l) {
    return l === void 0 || (ul & 1073741824) !== 0 && (ze & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = l, e = Ph(), Te.lanes |= e, kl |= e, l);
  }
  function Mm(e, t, l, i) {
    return Qt(l, t) ? l : Il.current !== null ? (e = Tc(e, l, i), Qt(e, t) || (ct = !0), e) : (ul & 106) === 0 || (ul & 1073741824) !== 0 && (ze & 261930) === 0 ? (ct = !0, e.memoizedState = l) : (e = Ph(), Te.lanes |= e, kl |= e, t);
  }
  function jm(e, t, l, i, u) {
    var s = ie.p;
    ie.p = s !== 0 && 8 > s ? s : 8;
    var g = J.T, S = {};
    S.types = g !== null ? g.types : null, J.T = S, Dc(e, !1, t, l);
    try {
      var T = u(), L = J.S;
      if (L !== null && L(S, T), T !== null && typeof T == "object" && typeof T.then == "function") {
        var q = IS(
          T,
          i
        );
        bo(
          e,
          t,
          q,
          en(e)
        );
      } else
        bo(
          e,
          t,
          i,
          en(e)
        );
    } catch (X) {
      bo(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: X },
        en()
      );
    } finally {
      ie.p = s, g !== null && S.types !== null && (g.types = S.types), J.T = g;
    }
  }
  function kS() {
  }
  function Oc(e, t, l, i) {
    if (e.tag !== 5) throw Error(r(476));
    var u = Nm(e).queue;
    jm(
      e,
      u,
      t,
      xe,
      l === null ? kS : function() {
        return zm(e), l(i);
      }
    );
  }
  function Nm(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: xe,
      baseState: xe,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: sl,
        lastRenderedState: xe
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
        lastRenderedReducer: sl,
        lastRenderedState: l
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function zm(e) {
    var t = Nm(e);
    t.next === null && (t = e.alternate.memoizedState), bo(
      e,
      t.next.queue,
      {},
      en()
    );
  }
  function Ac() {
    return St(Aa);
  }
  function Um() {
    return at().memoizedState;
  }
  function Lm() {
    return at().memoizedState;
  }
  function YS(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var l = en();
          e = Ll(l);
          var i = Hl(t, e, l);
          i !== null && (qt(i, t, l), go(i, t, l)), t = { cache: lc() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function FS(e, t, l) {
    var i = en();
    l = {
      lane: i,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, kr(e) ? Im(t, l) : (l = $s(e, t, l, i), l !== null && (qt(l, e, i), Vm(l, t, i)));
  }
  function Hm(e, t, l) {
    var i = en();
    bo(e, t, l, i);
  }
  function bo(e, t, l, i) {
    var u = {
      lane: i,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (kr(e)) Im(t, u);
    else {
      var s = e.alternate;
      if (e.lanes === 0 && (s === null || s.lanes === 0) && (s = t.lastRenderedReducer, s !== null))
        try {
          var g = t.lastRenderedState, S = s(g, l);
          if (u.hasEagerState = !0, u.eagerState = S, Qt(S, g))
            return Sr(e, t, u, 0), Qe === null && br(), !1;
        } catch {
        } finally {
        }
      if (l = $s(e, t, u, i), l !== null)
        return qt(l, e, i), Vm(l, t, i), !0;
    }
    return !1;
  }
  function Dc(e, t, l, i) {
    if (i = {
      lane: 2,
      revertLane: Sf(),
      gesture: null,
      action: i,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, kr(e)) {
      if (t) throw Error(r(479));
    } else
      t = $s(
        e,
        l,
        i,
        2
      ), t !== null && qt(t, e, 2);
  }
  function kr(e) {
    var t = e.alternate;
    return e === Te || t !== null && t === Te;
  }
  function Im(e, t) {
    ua = Hr = !0;
    var l = e.pending;
    l === null ? t.next = t : (t.next = l.next, l.next = t), e.pending = t;
  }
  function Vm(e, t, l) {
    if ((l & 4194048) !== 0) {
      var i = t.lanes;
      i &= e.pendingLanes, l |= i, t.lanes = l, Pp(e, l);
    }
  }
  var Yr = {
    readContext: St,
    use: Pr,
    useCallback: nt,
    useContext: nt,
    useEffect: nt,
    useImperativeHandle: nt,
    useLayoutEffect: nt,
    useInsertionEffect: nt,
    useMemo: nt,
    useReducer: nt,
    useRef: nt,
    useState: nt,
    useDebugValue: nt,
    useDeferredValue: nt,
    useTransition: nt,
    useSyncExternalStore: nt,
    useId: nt,
    useHostTransitionStatus: nt,
    useFormState: nt,
    useActionState: nt,
    useOptimistic: nt,
    useMemoCache: nt,
    useCacheRefresh: nt,
    useEffectEvent: nt
  }, Pm = {
    readContext: St,
    use: Pr,
    useCallback: function(e, t) {
      return Nt().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: St,
    useEffect: wm,
    useImperativeHandle: function(e, t, l) {
      l = l != null ? l.concat([e]) : null, qr(
        4194308,
        4,
        Tm.bind(null, t, e),
        l
      );
    },
    useLayoutEffect: function(e, t) {
      return qr(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      qr(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var l = Nt();
      t = t === void 0 ? null : t;
      var i = e();
      if (Ti) {
        Tl(!0);
        try {
          e();
        } finally {
          Tl(!1);
        }
      }
      return l.memoizedState = [i, t], i;
    },
    useReducer: function(e, t, l) {
      var i = Nt();
      if (l !== void 0) {
        var u = l(t);
        if (Ti) {
          Tl(!0);
          try {
            l(t);
          } finally {
            Tl(!1);
          }
        }
      } else u = t;
      return i.memoizedState = i.baseState = u, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: u
      }, i.queue = e, e = e.dispatch = FS.bind(
        null,
        Te,
        e
      ), [i.memoizedState, e];
    },
    useRef: function(e) {
      var t = Nt();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = wc(e);
      var t = e.queue, l = Hm.bind(null, Te, t);
      return t.dispatch = l, [e.memoizedState, l];
    },
    useDebugValue: Rc,
    useDeferredValue: function(e, t) {
      var l = Nt();
      return Tc(l, e, t);
    },
    useTransition: function() {
      var e = wc(!1);
      return e = jm.bind(
        null,
        Te,
        e.queue,
        !0,
        !1
      ), Nt().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, l) {
      var i = Te, u = Nt();
      if (Ae) {
        if (l === void 0)
          throw Error(r(407));
        l = l();
      } else {
        if (l = t(), Qe === null)
          throw Error(r(349));
        (ze & 127) !== 0 || rm(i, t, l);
      }
      u.memoizedState = l;
      var s = { value: l, getSnapshot: t };
      return u.queue = s, wm(sm.bind(null, i, s, e), [
        e
      ]), i.flags |= 2048, ca(
        9,
        { destroy: void 0 },
        um.bind(
          null,
          i,
          s,
          l,
          t
        ),
        null
      ), l;
    },
    useId: function() {
      var e = Nt(), t = Qe.identifierPrefix;
      if (Ae) {
        var l = jn, i = Mn;
        l = (i & ~(1 << 32 - Xt(i) - 1)).toString(32) + l, t = "_" + t + "R_" + l, l = Ir++, 0 < l && (t += "H" + l.toString(32)), t += "_";
      } else
        l = VS++, t = "_" + t + "r_" + l.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: Ac,
    useFormState: ym,
    useActionState: ym,
    useOptimistic: function(e) {
      var t = Nt();
      t.memoizedState = t.baseState = e;
      var l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = l, t = Dc.bind(
        null,
        Te,
        !0,
        l
      ), l.dispatch = t, [e, t];
    },
    useMemoCache: bc,
    useCacheRefresh: function() {
      return Nt().memoizedState = YS.bind(
        null,
        Te
      );
    },
    useEffectEvent: function(e) {
      var t = Nt(), l = { impl: e };
      return t.memoizedState = l, function() {
        if ((Pe & 2) !== 0)
          throw Error(r(440));
        return l.impl.apply(void 0, arguments);
      };
    }
  }, Bm = {
    readContext: St,
    use: Pr,
    useCallback: Am,
    useContext: St,
    useEffect: Ec,
    useImperativeHandle: Om,
    useInsertionEffect: Em,
    useLayoutEffect: Rm,
    useMemo: Dm,
    useReducer: Br,
    useRef: Cm,
    useState: function() {
      return Br(sl);
    },
    useDebugValue: Rc,
    useDeferredValue: function(e, t) {
      var l = at();
      return Mm(
        l,
        $e.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Br(sl)[0], t = at().memoizedState;
      return [
        typeof e == "boolean" ? e : xo(e),
        t
      ];
    },
    useSyncExternalStore: om,
    useId: Um,
    useHostTransitionStatus: Ac,
    useFormState: xm,
    useActionState: xm,
    useOptimistic: function(e, t) {
      var l = at();
      return dm(l, $e, e, t);
    },
    useMemoCache: bc,
    useCacheRefresh: Lm,
    useEffectEvent: _m
  }, XS = {
    readContext: St,
    use: Pr,
    useCallback: Am,
    useContext: St,
    useEffect: Ec,
    useImperativeHandle: Om,
    useInsertionEffect: Em,
    useLayoutEffect: Rm,
    useMemo: Dm,
    useReducer: Cc,
    useRef: Cm,
    useState: function() {
      return Cc(sl);
    },
    useDebugValue: Rc,
    useDeferredValue: function(e, t) {
      var l = at();
      return $e === null ? Tc(l, e, t) : Mm(
        l,
        $e.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Cc(sl)[0], t = at().memoizedState;
      return [
        typeof e == "boolean" ? e : xo(e),
        t
      ];
    },
    useSyncExternalStore: om,
    useId: Um,
    useHostTransitionStatus: Ac,
    useFormState: Sm,
    useActionState: Sm,
    useOptimistic: function(e, t) {
      var l = at();
      return $e !== null ? dm(l, $e, e, t) : (l.baseState = e, [e, l.queue.dispatch]);
    },
    useMemoCache: bc,
    useCacheRefresh: Lm,
    useEffectEvent: _m
  };
  function Mc(e, t, l, i) {
    t = e.memoizedState, l = l(i, t), l = l == null ? t : V({}, t, l), e.memoizedState = l, e.lanes === 0 && (e.updateQueue.baseState = l);
  }
  var jc = {
    enqueueSetState: function(e, t, l) {
      e = e._reactInternals;
      var i = en(), u = Ll(i);
      u.payload = t, l != null && (u.callback = l), t = Hl(e, u, i), t !== null && (qt(t, e, i), go(t, e, i));
    },
    enqueueReplaceState: function(e, t, l) {
      e = e._reactInternals;
      var i = en(), u = Ll(i);
      u.tag = 1, u.payload = t, l != null && (u.callback = l), t = Hl(e, u, i), t !== null && (qt(t, e, i), go(t, e, i));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var l = en(), i = Ll(l);
      i.tag = 2, t != null && (i.callback = t), t = Hl(e, i, l), t !== null && (qt(t, e, l), go(t, e, l));
    }
  };
  function qm(e, t, l, i, u, s, g) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(i, s, g) : t.prototype && t.prototype.isPureReactComponent ? !ao(l, i) || !ao(u, s) : !0;
  }
  function Gm(e, t, l, i) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(l, i), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(l, i), t.state !== e && jc.enqueueReplaceState(t, t.state, null);
  }
  function Oi(e, t) {
    var l = t;
    if ("ref" in t) {
      l = {};
      for (var i in t)
        i !== "ref" && (l[i] = t[i]);
    }
    if (e = e.defaultProps) {
      l === t && (l = V({}, l));
      for (var u in e)
        l[u] === void 0 && (l[u] = e[u]);
    }
    return l;
  }
  function km(e) {
    xr(e);
  }
  function Ym(e) {
    console.error(e);
  }
  function Fm(e) {
    xr(e);
  }
  function Fr(e, t) {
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
  function Nc(e, t, l) {
    return l = Ll(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      Fr(e, t);
    }, l;
  }
  function $m(e) {
    return e = Ll(e), e.tag = 3, e;
  }
  function Qm(e, t, l, i) {
    var u = l.type.getDerivedStateFromError;
    if (typeof u == "function") {
      var s = i.value;
      e.payload = function() {
        return u(s);
      }, e.callback = function() {
        Xm(t, l, i);
      };
    }
    var g = l.stateNode;
    g !== null && typeof g.componentDidCatch == "function" && (e.callback = function() {
      Xm(t, l, i), typeof u != "function" && (Yl === null ? Yl = /* @__PURE__ */ new Set([this]) : Yl.add(this));
      var S = i.stack;
      this.componentDidCatch(i.value, {
        componentStack: S !== null ? S : ""
      });
    });
  }
  function $S(e, t, l, i, u) {
    if (l.flags |= 32768, i !== null && typeof i == "object" && typeof i.then == "function") {
      if (t = l.alternate, t !== null && bi(
        t,
        l,
        u,
        !0
      ), l = Ct.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
          case 19:
            return Ot === null ? pu() : l.alternate === null && lt === 0 && (lt = 3), l.flags &= -257, l.flags |= 65536, l.lanes = u, i === jr ? l.flags |= 16384 : (t = l.updateQueue, t === null ? l.updateQueue = /* @__PURE__ */ new Set([i]) : t.add(i), yf(e, i, u)), !1;
          case 22:
            return l.flags |= 65536, i === jr ? l.flags |= 16384 : (t = l.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([i])
            }, l.updateQueue = t) : (l = t.retryQueue, l === null ? t.retryQueue = /* @__PURE__ */ new Set([i]) : l.add(i)), yf(e, i, u)), !1;
        }
        throw Error(r(435, l.tag));
      }
      return yf(e, i, u), pu(), !1;
    }
    if (Ae)
      return t = Ct.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = u, i !== Ws && (e = Error(r(422), { cause: i }), uo(cn(e, l)))) : (i !== Ws && (t = Error(r(423), {
        cause: i
      }), uo(
        cn(t, l)
      )), e = e.current.alternate, e.flags |= 65536, u &= -u, e.lanes |= u, i = cn(i, l), u = Nc(
        e.stateNode,
        i,
        u
      ), sc(e, u), lt !== 4 && (lt = 2)), !1;
    var s = Error(r(520), { cause: i });
    if (s = cn(s, l), Oo === null ? Oo = [s] : Oo.push(s), lt !== 4 && (lt = 2), t === null) return !0;
    i = cn(i, l), l = t;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, e = u & -u, l.lanes |= e, e = Nc(l.stateNode, i, e), sc(l, e), !1;
        case 1:
          if (t = l.type, s = l.stateNode, (l.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || s !== null && typeof s.componentDidCatch == "function" && (Yl === null || !Yl.has(s))))
            return l.flags |= 65536, u &= -u, l.lanes |= u, u = $m(u), Qm(
              u,
              e,
              l,
              i
            ), sc(l, u), !1;
          break;
        case 22:
          if (l.memoizedState !== null)
            return l.flags |= 65536, !1;
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var zc = Error(r(461)), ct = !1;
  function pt(e, t, l, i) {
    t.child = e === null ? Wg(t, null, l, i) : Ri(
      t,
      e.child,
      l,
      i
    );
  }
  function Zm(e, t, l, i, u) {
    l = l.render;
    var s = t.ref;
    if ("ref" in i) {
      var g = {};
      for (var S in i)
        S !== "ref" && (g[S] = i[S]);
    } else g = i;
    return Si(t), i = hc(
      e,
      t,
      l,
      g,
      s,
      u
    ), S = vc(), e !== null && !ct ? (yc(e, t, u), cl(e, t, u)) : (Ae && S && Er(t), t.flags |= 1, pt(e, t, i, u), t.child);
  }
  function Km(e, t, l, i, u) {
    if (e === null) {
      var s = l.type;
      return typeof s == "function" && !Qs(s) && s.defaultProps === void 0 && l.compare === null ? (t.tag = 15, t.type = s, Jm(
        e,
        t,
        s,
        i,
        u
      )) : (e = wr(
        l.type,
        null,
        i,
        t,
        t.mode,
        u
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (s = e.child, !qc(e, u)) {
      var g = s.memoizedProps;
      if (l = l.compare, l = l !== null ? l : ao, l(g, i) && e.ref === t.ref)
        return cl(e, t, u);
    }
    return t.flags |= 1, e = il(s, i), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Jm(e, t, l, i, u) {
    if (e !== null) {
      var s = e.memoizedProps;
      if (ao(s, i) && e.ref === t.ref)
        if (ct = !1, t.pendingProps = i = s, qc(e, u))
          (e.flags & 131072) !== 0 && (ct = !0);
        else
          return t.lanes = e.lanes, cl(e, t, u);
    }
    return Uc(
      e,
      t,
      l,
      i,
      u
    );
  }
  function Wm(e, t, l, i) {
    var u = i.children, s = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), i.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (s = s !== null ? s.baseLanes | l : l, e !== null) {
          for (i = t.child = e.child, u = 0; i !== null; )
            u = u | i.lanes | i.childLanes, i = i.sibling;
          i = u & ~s;
        } else i = 0, t.child = null;
        return eh(
          e,
          t,
          s,
          l,
          i
        );
      }
      if ((l & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && Dr(
          t,
          s !== null ? s.cachePool : null
        ), s !== null ? nm(t, s) : fc(), lm(t);
      else
        return i = t.lanes = 536870912, eh(
          e,
          t,
          s !== null ? s.baseLanes | l : l,
          l,
          i
        );
    } else
      s !== null ? (Dr(t, s.cachePool), nm(t, s), Pl(), t.memoizedState = null) : (e !== null && Dr(t, null), fc(), Pl());
    return pt(e, t, u, l), t.child;
  }
  function So(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function eh(e, t, l, i, u) {
    var s = ac();
    return s = s === null ? null : { parent: ut._currentValue, pool: s }, t.memoizedState = {
      baseLanes: l,
      cachePool: s
    }, e !== null && Dr(t, null), fc(), lm(t), e !== null && bi(e, t, i, !0), t.childLanes = u, null;
  }
  function Xr(e, t) {
    return t = $r(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function th(e, t, l) {
    return Ri(t, e.child, null, l), e = Xr(t, t.pendingProps), e.flags |= 2, Zt(t), t.memoizedState = null, e;
  }
  function QS(e, t, l) {
    var i = t.pendingProps, u = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (Ae) {
        if (i.mode === "hidden")
          return e = Xr(t, i), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, So(null, e);
        if (pc(t), (e = Ze) ? (e = Tv(
          e,
          pn
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Dl !== null ? { id: Mn, overflow: jn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = Ig(e), l.return = t, t.child = l, vt = t, Ze = null)) : e = null, e === null) throw jl(t);
        return t.lanes = 536870912, null;
      }
      return Xr(t, i);
    }
    var s = e.memoizedState;
    if (s !== null) {
      var g = s.dehydrated;
      if (pc(t), u)
        if (t.flags & 256)
          t.flags &= -257, t = th(
            e,
            t,
            l
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(r(558));
      else if (ct || bi(e, t, l, !1), u = (l & e.childLanes) !== 0, ct || u) {
        if (Il.current === null) {
          if (i = Qe, i !== null && (g = Bp(i, l), g !== 0 && g !== s.retryLane))
            throw s.retryLane = g, hi(e, g), qt(i, e, g), zc;
          pu();
        }
        t = th(
          e,
          t,
          l
        );
      } else
        e = s.treeContext, Ze = mn(g.nextSibling), vt = t, Ae = !0, Ml = null, pn = !1, e !== null && Bg(t, e), t = Xr(t, i), t.flags |= 134221824;
      return t;
    }
    return e = il(e.child, {
      mode: i.mode,
      children: i.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function fa(e, t) {
    var l = t.ref;
    if (l === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object")
        throw Error(r(284));
      (e === null || e.ref !== l) && (t.flags |= 4194816);
    }
  }
  function Uc(e, t, l, i, u) {
    return Si(t), l = hc(
      e,
      t,
      l,
      i,
      void 0,
      u
    ), i = vc(), e !== null && !ct ? (yc(e, t, u), cl(e, t, u)) : (Ae && i && Er(t), t.flags |= 1, pt(e, t, l, u), t.child);
  }
  function nh(e, t, l, i, u, s) {
    return Si(t), t.updateQueue = null, l = am(
      t,
      i,
      l,
      u
    ), im(e), i = vc(), e !== null && !ct ? (yc(e, t, s), cl(e, t, s)) : (Ae && i && Er(t), t.flags |= 1, pt(e, t, l, s), t.child);
  }
  function lh(e, t, l, i, u) {
    if (Si(t), t.stateNode === null) {
      var s = ta, g = l.contextType;
      typeof g == "object" && g !== null && (s = St(g)), s = new l(i, s), t.memoizedState = s.state !== null && s.state !== void 0 ? s.state : null, s.updater = jc, t.stateNode = s, s._reactInternals = t, s = t.stateNode, s.props = i, s.state = t.memoizedState, s.refs = {}, rc(t), g = l.contextType, s.context = typeof g == "object" && g !== null ? St(g) : ta, s.state = t.memoizedState, g = l.getDerivedStateFromProps, typeof g == "function" && (Mc(
        t,
        l,
        g,
        i
      ), s.state = t.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof s.getSnapshotBeforeUpdate == "function" || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (g = s.state, typeof s.componentWillMount == "function" && s.componentWillMount(), typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount(), g !== s.state && jc.enqueueReplaceState(s, s.state, null), ho(t, i, s, u), mo(), s.state = t.memoizedState), typeof s.componentDidMount == "function" && (t.flags |= 4194308), i = !0;
    } else if (e === null) {
      s = t.stateNode;
      var S = t.memoizedProps, T = Oi(l, S);
      s.props = T;
      var L = s.context, q = l.contextType;
      g = ta, typeof q == "object" && q !== null && (g = St(q));
      var X = l.getDerivedStateFromProps;
      q = typeof X == "function" || typeof s.getSnapshotBeforeUpdate == "function", S = t.pendingProps !== S, q || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (S || L !== g) && Gm(
        t,
        s,
        i,
        g
      ), Ul = !1;
      var z = t.memoizedState;
      s.state = z, ho(t, i, s, u), mo(), L = t.memoizedState, S || z !== L || Ul ? (typeof X == "function" && (Mc(
        t,
        l,
        X,
        i
      ), L = t.memoizedState), (T = Ul || qm(
        t,
        l,
        T,
        i,
        z,
        L,
        g
      )) ? (q || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (typeof s.componentWillMount == "function" && s.componentWillMount(), typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount()), typeof s.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = i, t.memoizedState = L), s.props = i, s.state = L, s.context = g, i = T) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308), i = !1);
    } else {
      s = t.stateNode, uc(e, t), g = t.memoizedProps, q = Oi(l, g), s.props = q, X = t.pendingProps, z = s.context, L = l.contextType, T = ta, typeof L == "object" && L !== null && (T = St(L)), S = l.getDerivedStateFromProps, (L = typeof S == "function" || typeof s.getSnapshotBeforeUpdate == "function") || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (g !== X || z !== T) && Gm(
        t,
        s,
        i,
        T
      ), Ul = !1, z = t.memoizedState, s.state = z, ho(t, i, s, u), mo();
      var B = t.memoizedState;
      g !== X || z !== B || Ul || e !== null && e.dependencies !== null && Or(e.dependencies) ? (typeof S == "function" && (Mc(
        t,
        l,
        S,
        i
      ), B = t.memoizedState), (q = Ul || qm(
        t,
        l,
        q,
        i,
        z,
        B,
        T
      ) || e !== null && e.dependencies !== null && Or(e.dependencies)) ? (L || typeof s.UNSAFE_componentWillUpdate != "function" && typeof s.componentWillUpdate != "function" || (typeof s.componentWillUpdate == "function" && s.componentWillUpdate(i, B, T), typeof s.UNSAFE_componentWillUpdate == "function" && s.UNSAFE_componentWillUpdate(
        i,
        B,
        T
      )), typeof s.componentDidUpdate == "function" && (t.flags |= 4), typeof s.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof s.componentDidUpdate != "function" || g === e.memoizedProps && z === e.memoizedState || (t.flags |= 4), typeof s.getSnapshotBeforeUpdate != "function" || g === e.memoizedProps && z === e.memoizedState || (t.flags |= 1024), t.memoizedProps = i, t.memoizedState = B), s.props = i, s.state = B, s.context = T, i = q) : (typeof s.componentDidUpdate != "function" || g === e.memoizedProps && z === e.memoizedState || (t.flags |= 4), typeof s.getSnapshotBeforeUpdate != "function" || g === e.memoizedProps && z === e.memoizedState || (t.flags |= 1024), i = !1);
    }
    return s = i, fa(e, t), i = (t.flags & 128) !== 0, s || i ? (s = t.stateNode, l = i && typeof l.getDerivedStateFromError != "function" ? null : s.render(), t.flags |= 1, e !== null && i ? (t.child = Ri(
      t,
      e.child,
      null,
      u
    ), t.child = Ri(
      t,
      null,
      l,
      u
    )) : pt(e, t, l, u), t.memoizedState = s.state, e = t.child) : e = cl(
      e,
      t,
      u
    ), e;
  }
  function ih(e, t, l, i) {
    return yi(), t.flags |= 256, pt(e, t, l, i), t.child;
  }
  var Lc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Hc(e) {
    return { baseLanes: e, cachePool: Xg() };
  }
  function Ic(e, t, l) {
    return e = e !== null ? e.childLanes & ~l : 0, t && (e |= Wt), e;
  }
  function ah(e, t, l) {
    var i = t.pendingProps, u = !1, s = (t.flags & 128) !== 0, g;
    if ((g = s) || (g = e !== null && e.memoizedState === null ? !1 : (wt.current & 2) !== 0), g && (u = !0, t.flags &= -129), g = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (Ae) {
        if (u ? Vl(t) : Pl(), (e = Ze) ? (e = Tv(
          e,
          pn
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Dl !== null ? { id: Mn, overflow: jn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = Ig(e), l.return = t, t.child = l, vt = t, Ze = null)) : e = null, e === null) throw jl(t);
        return If(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return s = i.children, i = i.fallback, u ? (Pl(), u = t.mode, s = $r(
        { mode: "hidden", children: s },
        u
      ), i = vi(
        i,
        u,
        l,
        null
      ), s.return = t, i.return = t, s.sibling = i, t.child = s, i = t.child, i.memoizedState = Hc(l), i.childLanes = Ic(
        e,
        g,
        l
      ), t.memoizedState = Lc, So(null, i)) : (Vl(t), Vc(t, s));
    }
    var S = e.memoizedState;
    if (S !== null) {
      var T = S.dehydrated;
      if (T !== null)
        return ZS(
          e,
          t,
          s,
          g,
          i,
          T,
          S,
          l
        );
    }
    return u ? (Pl(), u = i.fallback, s = t.mode, S = e.child, T = S.sibling, i = il(S, {
      mode: "hidden",
      children: i.children
    }), i.subtreeFlags = S.subtreeFlags & 1206910976, T !== null ? u = il(T, u) : (u = vi(
      u,
      s,
      l,
      null
    ), u.flags |= 2), u.return = t, i.return = t, i.sibling = u, t.child = i, So(null, i), i = t.child, u = e.child.memoizedState, u === null ? u = Hc(l) : (s = u.cachePool, s !== null ? (S = ut._currentValue, s = s.parent !== S ? { parent: S, pool: S } : s) : s = Xg(), u = {
      baseLanes: u.baseLanes | l,
      cachePool: s
    }), i.memoizedState = u, i.childLanes = Ic(
      e,
      g,
      l
    ), t.memoizedState = Lc, So(e.child, i)) : (Vl(t), l = e.child, e = l.sibling, l = il(l, {
      mode: "visible",
      children: i.children
    }), l.return = t, l.sibling = null, e !== null && (g = t.deletions, g === null ? (t.deletions = [e], t.flags |= 16) : g.push(e)), t.child = l, t.memoizedState = null, l);
  }
  function Vc(e, t) {
    return t = $r(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function $r(e, t) {
    return e = It(22, e, null, t), e.lanes = 0, e;
  }
  function Qr(e, t, l) {
    return Ri(t, e.child, null, l), e = Vc(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function ZS(e, t, l, i, u, s, g, S) {
    if (l)
      return t.flags & 256 ? (Vl(t), t.flags &= -257, Qr(
        e,
        t,
        S
      )) : t.memoizedState !== null ? (Pl(), t.child = e.child, t.flags |= 128, null) : (Pl(), s = u.fallback, g = t.mode, u = $r(
        { mode: "visible", children: u.children },
        g
      ), s = vi(
        s,
        g,
        S,
        null
      ), s.flags |= 2, u.return = t, s.return = t, u.sibling = s, t.child = u, Ri(t, e.child, null, S), u = t.child, u.memoizedState = Hc(S), u.childLanes = Ic(
        e,
        i,
        S
      ), t.memoizedState = Lc, So(null, u));
    if (Vl(t), If(s)) {
      if (i = s.nextSibling && s.nextSibling.dataset, i) var T = i.dgst;
      return i = T, i !== "" && (u = Error(r(419)), u.stack = "", u.digest = i, uo({ value: u, source: null, stack: null })), Qr(
        e,
        t,
        S
      );
    }
    if (ct || bi(e, t, S, !1), i = (S & e.childLanes) !== 0, ct || i) {
      if (Il.current !== null)
        return Qr(
          e,
          t,
          S
        );
      if (i = Qe, i !== null && (u = Bp(
        i,
        S
      ), u !== 0 && u !== g.retryLane))
        throw g.retryLane = u, hi(e, u), qt(i, e, u), zc;
      return Hf(s) || pu(), Qr(
        e,
        t,
        S
      );
    }
    return Hf(s) ? (t.flags |= 192, t.child = e.child, null) : (e = g.treeContext, Ze = mn(s.nextSibling), vt = t, Ae = !0, Ml = null, pn = !1, e !== null && Bg(t, e), t = Vc(
      t,
      u.children
    ), t.flags |= 134221824, t);
  }
  function oh(e, t, l) {
    e.lanes |= t;
    var i = e.alternate;
    i !== null && (i.lanes |= t), Tr(e.return, t, l);
  }
  function rh(e) {
    for (var t = null; e !== null; ) {
      var l = e.alternate;
      l !== null && Lr(l) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function Zr(e, t, l, i, u, s) {
    var g = e.memoizedState;
    g === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: i,
      tail: l,
      tailMode: u,
      treeForkCount: s
    } : (g.isBackwards = t, g.rendering = null, g.renderingStartTime = 0, g.last = i, g.tail = l, g.tailMode = u, g.treeForkCount = s);
  }
  function Pc(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var l = t.sibling;
      t.sibling = e.child, e.child = t, t = l;
    }
  }
  function Bc(e, t, l) {
    var i = t.pendingProps, u = i.revealOrder, s = i.tail;
    i = i.children;
    var g = wt.current;
    if (t.flags & 128)
      return vo(t, g), null;
    var S = (g & 2) !== 0;
    if (S ? (g = g & 1 | 2, t.flags |= 128) : g &= 1, vo(t, g), u === "backwards" && e !== null ? (Pc(e), pt(e, t, i, l), Pc(e)) : pt(e, t, i, l), i = Ae ? ro : 0, !S && e !== null && (e.flags & 128) !== 0)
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
        l = rh(t.child), l === null ? (u = t.child, t.child = null) : (u = l.sibling, l.sibling = null, Pc(t)), Zr(
          t,
          !0,
          u,
          null,
          s,
          i
        );
        break;
      case "unstable_legacy-backwards":
        for (l = null, u = t.child, t.child = null; u !== null; ) {
          if (e = u.alternate, e !== null && Lr(e) === null) {
            t.child = u;
            break;
          }
          e = u.sibling, u.sibling = l, l = u, u = e;
        }
        Zr(
          t,
          !0,
          l,
          null,
          s,
          i
        );
        break;
      case "together":
        Zr(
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
        l = rh(t.child), l === null ? (u = t.child, t.child = null) : (u = l.sibling, l.sibling = null), Zr(
          t,
          !1,
          u,
          l,
          s,
          i
        );
    }
    return t.child;
  }
  function uh(e, t, l) {
    var i = t.pendingProps;
    return Nl(t, t.type, i.value), pt(e, t, i.children, l), t.child;
  }
  function cl(e, t, l) {
    if (e !== null && (t.dependencies = e.dependencies), kl |= t.lanes, (l & t.childLanes) === 0)
      if (e !== null) {
        if (bi(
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
      for (e = t.child, l = il(e, e.pendingProps), t.child = l, l.return = t; e.sibling !== null; )
        e = e.sibling, l = l.sibling = il(e, e.pendingProps), l.return = t;
      l.sibling = null;
    }
    return t.child;
  }
  function qc(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && Or(e)));
  }
  function KS(e, t, l) {
    switch (t.tag) {
      case 3:
        ci(t, t.stateNode.containerInfo), Nl(t, ut, e.memoizedState.cache), yi();
        break;
      case 27:
      case 5:
        Q(t);
        break;
      case 4:
        ci(t, t.stateNode.containerInfo);
        break;
      case 10:
        Nl(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, pc(t), null;
        break;
      case 13:
        var i = t.memoizedState;
        if (i !== null) {
          if (i.dehydrated !== null)
            return Vl(t), t.flags |= 128, null;
          i = bi(
            e,
            t,
            l,
            !1
          );
          var u = t.child.childLanes;
          return i || (l & u) !== 0 ? ah(e, t, l) : (Vl(t), e = cl(
            e,
            t,
            l
          ), e !== null ? e.sibling : null);
        }
        Vl(t);
        break;
      case 19:
        if (t.flags & 128)
          return Bc(
            e,
            t,
            l
          );
        if (u = (e.flags & 128) !== 0, i = (l & t.childLanes) !== 0, i || (bi(
          e,
          t,
          l,
          !1
        ), i = (l & t.childLanes) !== 0), u) {
          if (i)
            return Bc(
              e,
              t,
              l
            );
          t.flags |= 128;
        }
        if (u = t.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), vo(t, wt.current), i) break;
        return null;
      case 22:
        return t.lanes = 0, Wm(
          e,
          t,
          l,
          t.pendingProps
        );
      case 24:
        Nl(t, ut, e.memoizedState.cache);
    }
    return cl(e, t, l);
  }
  function sh(e, t, l) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        ct = !0;
      else {
        if (!qc(e, l) && (t.flags & 128) === 0)
          return ct = !1, KS(
            e,
            t,
            l
          );
        ct = (e.flags & 131072) !== 0;
      }
    else
      ct = !1, Ae && (t.flags & 1048576) !== 0 && Pg(t, ro, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var i = t.pendingProps;
          if (e = _i(t.elementType), t.type = e, typeof e == "function")
            Qs(e) ? (i = Oi(e, i), t.tag = 1, t = lh(
              null,
              t,
              e,
              i,
              l
            )) : (t.tag = 0, t = Uc(
              null,
              t,
              e,
              i,
              l
            ));
          else {
            if (e != null) {
              var u = e.$$typeof;
              if (u === Y) {
                t.tag = 11, t = Zm(
                  null,
                  t,
                  e,
                  i,
                  l
                );
                break e;
              } else if (u === ce) {
                t.tag = 14, t = Km(
                  null,
                  t,
                  e,
                  i,
                  l
                );
                break e;
              } else if (u === ye) {
                t.tag = 10, t.type = e, t = uh(
                  null,
                  t,
                  l
                );
                break e;
              }
            }
            throw t = ee(e) || e, Error(r(306, t, ""));
          }
        }
        return t;
      case 0:
        return Uc(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 1:
        return i = t.type, u = Oi(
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
          if (ci(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(r(387));
          i = t.pendingProps;
          var s = t.memoizedState;
          u = s.element, uc(e, t), ho(t, i, null, l);
          var g = t.memoizedState;
          if (i = g.cache, Nl(t, ut, i), i !== s.cache && nc(
            t,
            [ut],
            l,
            !0
          ), mo(), i = g.element, s.isDehydrated)
            if (s = {
              element: i,
              isDehydrated: !1,
              cache: g.cache
            }, t.updateQueue.baseState = s, t.memoizedState = s, t.flags & 256) {
              t = ih(
                e,
                t,
                i,
                l
              );
              break e;
            } else if (i !== u) {
              u = cn(
                Error(r(424)),
                t
              ), uo(u), t = ih(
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
              for (Ze = mn(e.firstChild), vt = t, Ae = !0, Ml = null, pn = !0, l = Wg(
                t,
                null,
                i,
                l
              ), t.child = l; l; )
                l.flags = l.flags & -3 | 134221824, l = l.sibling;
            }
          else {
            if (yi(), i === u) {
              t = cl(
                e,
                t,
                l
              );
              break e;
            }
            pt(e, t, i, l);
          }
          t = t.child;
        }
        return t;
      case 26:
        return fa(e, t), e === null ? (l = zv(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = l : Ae || (t.stateNode = pv(
          t.type,
          t.pendingProps,
          Lt.current,
          t
        )) : t.memoizedState = zv(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return Q(t), e === null && Ae && (i = t.stateNode = Dv(
          t.type,
          t.pendingProps,
          Lt.current
        ), vt = t, pn = !0, u = Ze, $l(t.type) ? (Vf = u, Ze = mn(i.firstChild)) : Ze = u), pt(
          e,
          t,
          t.pendingProps.children,
          l
        ), fa(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && Ae && ((u = i = Ze) && (i = YC(
          i,
          t.type,
          t.pendingProps,
          pn
        ), i !== null ? (t.stateNode = i, vt = t, Ze = mn(i.firstChild), pn = !1, u = !0) : u = !1), u || jl(t)), Q(t), u = t.type, s = t.pendingProps, g = e !== null ? e.memoizedProps : null, i = s.children, Df(u, s) ? i = null : g !== null && Df(u, g) && (t.flags |= 32), t.memoizedState !== null && (u = hc(
          e,
          t,
          PS,
          null,
          null,
          l
        ), Aa._currentValue = u), fa(e, t), pt(e, t, i, l), t.child;
      case 6:
        return e === null && Ae && ((e = l = Ze) && (l = FC(
          l,
          t.pendingProps,
          pn
        ), l !== null ? (t.stateNode = l, vt = t, Ze = null, e = !0) : e = !1), e || jl(t)), null;
      case 13:
        return ah(e, t, l);
      case 4:
        return ci(
          t,
          t.stateNode.containerInfo
        ), i = t.pendingProps, e === null ? t.child = Ri(
          t,
          null,
          i,
          l
        ) : pt(e, t, i, l), t.child;
      case 11:
        return Zm(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 7:
        return i = t.pendingProps, fa(e, t), pt(e, t, i, l), t.child;
      case 8:
        return pt(
          e,
          t,
          t.pendingProps.children,
          l
        ), t.child;
      case 12:
        return pt(
          e,
          t,
          t.pendingProps.children,
          l
        ), t.child;
      case 10:
        return uh(e, t, l);
      case 9:
        return u = t.type._context, i = t.pendingProps.children, Si(t), u = St(u), i = i(u), t.flags |= 1, pt(e, t, i, l), t.child;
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
        return Bc(e, t, l);
      case 31:
        return QS(e, t, l);
      case 22:
        return Wm(
          e,
          t,
          l,
          t.pendingProps
        );
      case 24:
        return Si(t), i = St(ut), e === null ? (u = ac(), u === null && (u = Qe, s = lc(), u.pooledCache = s, s.refCount++, s !== null && (u.pooledCacheLanes |= l), u = s), t.memoizedState = { parent: i, cache: u }, rc(t), Nl(t, ut, u)) : ((e.lanes & l) !== 0 && (uc(e, t), ho(t, null, null, l), mo()), u = e.memoizedState, s = t.memoizedState, u.parent !== i ? (u = { parent: i, cache: i }, t.memoizedState = u, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = u), Nl(t, ut, i)) : (i = s.cache, Nl(t, ut, i), i !== u.cache && nc(
          t,
          [ut],
          l,
          !0
        ))), pt(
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
        }), i = t.pendingProps, i.name != null && i.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : Ae && Er(t), e !== null && e.memoizedProps.name !== i.name ? t.flags |= 4194816 : fa(e, t), pt(e, t, i.children, l), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(r(156, t.tag));
  }
  function fl(e) {
    e.flags |= 4;
  }
  function Gc(e, t, l, i, u) {
    var s;
    if ((s = (e.mode & 32) !== 0) && (s = l === null ? Iv(t, i) : Iv(t, i) && (i.src !== l.src || i.srcSet !== l.srcSet)), s) {
      if (e.flags |= 16777216, (u & 335544128) === u)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (kh()) e.flags |= 8192;
        else
          throw Ei = jr, oc;
    } else e.flags &= -16777217;
  }
  function ch(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !Vv(t))
      if (kh()) e.flags |= 8192;
      else
        throw Ei = jr, oc;
  }
  function Kr(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? Ip() : 536870912, e.lanes |= t, ha |= t);
  }
  function Co(e, t) {
    if (!Ae)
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
  function Ke(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, l = 0, i = 0;
    if (t)
      for (var u = e.child; u !== null; )
        l |= u.lanes | u.childLanes, i |= u.subtreeFlags & 1206910976, i |= u.flags & 1206910976, u.return = e, u = u.sibling;
    else
      for (u = e.child; u !== null; )
        l |= u.lanes | u.childLanes, i |= u.subtreeFlags, i |= u.flags, u.return = e, u = u.sibling;
    return e.subtreeFlags |= i, e.childLanes = l, t;
  }
  function JS(e, t, l) {
    var i = t.pendingProps;
    switch (Js(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Ke(t), null;
      case 1:
        return Ke(t), null;
      case 3:
        return l = t.stateNode, i = null, e !== null && (i = e.memoizedState.cache), t.memoizedState.cache !== i && (t.flags |= 2048), rl(ut), Sn(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (e === null || e.child === null) && (ia(t) ? fl(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, ec())), Ke(t), null;
      case 26:
        var u = t.type, s = t.memoizedState;
        return e === null ? (fl(t), s !== null ? (Ke(t), ch(t, s)) : (Ke(t), Gc(
          t,
          u,
          null,
          i,
          l
        ))) : s ? s !== e.memoizedState ? (fl(t), Ke(t), ch(t, s)) : (Ke(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== i && fl(t), Ke(t), Gc(
          t,
          u,
          e,
          i,
          l
        )), null;
      case 27:
        if (he(t), l = Lt.current, u = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== i && fl(t);
        else {
          if (!i) {
            if (t.stateNode === null)
              throw Error(r(166));
            return Ke(t), t.subtreeFlags &= -33554433, null;
          }
          e = Mt.current, ia(t) ? qg(t) : (e = Dv(u, i, l), t.stateNode = e, fl(t));
        }
        return Ke(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (he(t), u = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== i && fl(t);
        else {
          if (!i) {
            if (t.stateNode === null)
              throw Error(r(166));
            return Ke(t), t.subtreeFlags &= -33554433, null;
          }
          if (s = Mt.current, ia(t))
            qg(t);
          else {
            var g = No(
              Lt.current
            );
            switch (s) {
              case 1:
                s = g.createElementNS(
                  "http://www.w3.org/2000/svg",
                  u
                );
                break;
              case 2:
                s = g.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  u
                );
                break;
              default:
                switch (u) {
                  case "svg":
                    s = g.createElementNS(
                      "http://www.w3.org/2000/svg",
                      u
                    );
                    break;
                  case "math":
                    s = g.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      u
                    );
                    break;
                  case "script":
                    s = g.createElement("div"), s.innerHTML = "<script><\/script>", s = s.removeChild(
                      s.firstChild
                    );
                    break;
                  case "select":
                    s = typeof i.is == "string" ? g.createElement("select", {
                      is: i.is
                    }) : g.createElement("select"), i.multiple ? s.multiple = !0 : i.size && (s.size = i.size);
                    break;
                  default:
                    s = typeof i.is == "string" ? g.createElement(u, { is: i.is }) : g.createElement(u);
                }
            }
            s[bt] = t, s[Ht] = i;
            e: for (g = t.child; g !== null; ) {
              if (g.tag === 5 || g.tag === 6)
                s.appendChild(g.stateNode);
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
            t.stateNode = s;
            e: switch (Et(s, u, i), u) {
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
            i && fl(t);
          }
        }
        return Ke(t), t.subtreeFlags &= -33554433, Gc(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          l
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== i && fl(t);
        else {
          if (typeof i != "string" && t.stateNode === null)
            throw Error(r(166));
          if (e = Lt.current, ia(t)) {
            if (e = t.stateNode, l = t.memoizedProps, i = null, u = vt, u !== null)
              switch (u.tag) {
                case 27:
                case 5:
                  i = u.memoizedProps;
              }
            e[bt] = t, e = !!(e.nodeValue === l || i !== null && i.suppressHydrationWarning === !0 || sv(e.nodeValue, l)), e || jl(t, !0);
          } else
            e = No(e).createTextNode(
              i
            ), e[bt] = t, t.stateNode = e;
        }
        return Ke(t), null;
      case 31:
        if (l = t.memoizedState, e === null || e.memoizedState !== null) {
          if (i = ia(t), l !== null) {
            if (e === null) {
              if (!i) throw Error(r(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(557));
              e[bt] = t;
            } else
              yi(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ke(t), e = !1;
          } else
            l = ec(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = l), e = !0;
          if (!e)
            return t.flags & 256 ? (Zt(t), t) : (Zt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(r(558));
        }
        return Ke(t), null;
      case 13:
        if (i = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (u = ia(t), i !== null && i.dehydrated !== null) {
            if (e === null) {
              if (!u) throw Error(r(318));
              if (u = t.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(r(317));
              u[bt] = t;
            } else
              yi(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ke(t), u = !1;
          } else
            u = ec(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = u), u = !0;
          if (!u)
            return t.flags & 256 ? (Zt(t), t) : (Zt(t), null);
        }
        return Zt(t), (t.flags & 128) !== 0 ? (t.lanes = l, t) : (l = i !== null, e = e !== null && e.memoizedState !== null, l && (i = t.child, u = null, i.alternate !== null && i.alternate.memoizedState !== null && i.alternate.memoizedState.cachePool !== null && (u = i.alternate.memoizedState.cachePool.pool), s = null, i.memoizedState !== null && i.memoizedState.cachePool !== null && (s = i.memoizedState.cachePool.pool), s !== u && (i.flags |= 2048)), l !== e && l && (t.child.flags |= 8192), Kr(t, t.updateQueue), Ke(t), null);
      case 4:
        return Sn(), e === null && Ef(t.stateNode.containerInfo), t.flags |= 67108864, Ke(t), null;
      case 10:
        return rl(t.type), Ke(t), null;
      case 19:
        if (gc(t), i = t.memoizedState, i === null) return Ke(t), null;
        if (u = (t.flags & 128) !== 0, s = i.rendering, s === null)
          if (u) Co(i, !1);
          else {
            if (lt !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (s = Lr(e), s !== null) {
                  for (t.flags |= 128, Co(i, !1), e = s.updateQueue, t.updateQueue = e, Kr(t, e), t.subtreeFlags = 0, e = l, l = t.child; l !== null; )
                    Hg(l, e), l = l.sibling;
                  return vo(
                    t,
                    wt.current & 1 | 2
                  ), Ae && al(t, i.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            i.tail !== null && Yt() > su && (t.flags |= 128, u = !0, Co(i, !1), t.lanes = 4194304);
          }
        else {
          if (!u)
            if (e = Lr(s), e !== null) {
              if (t.flags |= 128, u = !0, e = e.updateQueue, t.updateQueue = e, Kr(t, e), Co(i, !0), i.tail === null && i.tailMode !== "collapsed" && i.tailMode !== "visible" && !s.alternate && !Ae)
                return Ke(t), null;
            } else
              2 * Yt() - i.renderingStartTime > su && l !== 536870912 && (t.flags |= 128, u = !0, Co(i, !1), t.lanes = 4194304);
          i.isBackwards ? (s.sibling = t.child, t.child = s) : (e = i.last, e !== null ? e.sibling = s : t.child = s, i.last = s);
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
          return i.rendering = e, i.tail = e.sibling, i.renderingStartTime = Yt(), e.sibling = null, s = wt.current, s = u ? s & 1 | 2 : s & 1, i.tailMode === "visible" || i.tailMode === "collapsed" || !l || Ae ? vo(t, s) : (l = s, pe(Ct, t), pe(wt, l), Ot === null && (Ot = t)), Ae && al(t, i.treeForkCount), e;
        }
        return Ke(t), null;
      case 22:
      case 23:
        return Zt(t), dc(), i = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== i && (t.flags |= 8192) : i && (t.flags |= 8192), i ? (l & 536870912) !== 0 && (t.flags & 128) === 0 && (Ke(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Ke(t), l = t.updateQueue, l !== null && Kr(t, l.retryQueue), l = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), i = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (i = t.memoizedState.cachePool.pool), i !== l && (t.flags |= 2048), e !== null && qe(wi), null;
      case 24:
        return l = null, e !== null && (l = e.memoizedState.cache), t.memoizedState.cache !== l && (t.flags |= 2048), rl(ut), Ke(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, Ke(t), null;
    }
    throw Error(r(156, t.tag));
  }
  function WS(e, t) {
    switch (Js(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return rl(ut), Sn(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return he(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (Zt(t), t.alternate === null)
            throw Error(r(340));
          yi();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (Zt(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(r(340));
          yi();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return gc(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return Sn(), null;
      case 10:
        return rl(t.type), null;
      case 22:
      case 23:
        return Zt(t), dc(), e !== null && qe(wi), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return rl(ut), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function fh(e, t) {
    switch (Js(t), t.tag) {
      case 3:
        rl(ut), Sn();
        break;
      case 26:
      case 27:
      case 5:
        he(t);
        break;
      case 4:
        Sn();
        break;
      case 31:
        t.memoizedState !== null && Zt(t);
        break;
      case 13:
        Zt(t);
        break;
      case 19:
        gc(t);
        break;
      case 10:
        rl(t.type);
        break;
      case 22:
      case 23:
        Zt(t), dc(), e !== null && qe(wi);
        break;
      case 24:
        rl(ut);
    }
  }
  function wo(e, t) {
    try {
      var l = t.updateQueue, i = l !== null ? l.lastEffect : null;
      if (i !== null) {
        var u = i.next;
        l = u;
        do {
          if ((l.tag & e) === e) {
            i = void 0;
            var s = l.create, g = l.inst;
            i = s(), g.destroy = i;
          }
          l = l.next;
        } while (l !== u);
      }
    } catch (S) {
      ke(t, t.return, S);
    }
  }
  function Bl(e, t, l) {
    try {
      var i = t.updateQueue, u = i !== null ? i.lastEffect : null;
      if (u !== null) {
        var s = u.next;
        i = s;
        do {
          if ((i.tag & e) === e) {
            var g = i.inst, S = g.destroy;
            if (S !== void 0) {
              g.destroy = void 0, u = t;
              var T = l, L = S;
              try {
                L();
              } catch (q) {
                ke(
                  u,
                  T,
                  q
                );
              }
            }
          }
          i = i.next;
        } while (i !== s);
      }
    } catch (q) {
      ke(t, t.return, q);
    }
  }
  function dh(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var l = e.stateNode;
      try {
        tm(t, l);
      } catch (i) {
        ke(e, e.return, i);
      }
    }
  }
  function ph(e, t, l) {
    l.props = Oi(
      e.type,
      e.memoizedProps
    ), l.state = e.memoizedState;
    try {
      l.componentWillUnmount();
    } catch (i) {
      ke(e, t, i);
    }
  }
  function Nn(e, t) {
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
            var u = e.stateNode, s = nl(e.memoizedProps, u);
            (u.ref === null || u.ref.name !== s) && (u.ref = bv(s)), i = u.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var g = new tn(e);
              v(
                e.child,
                !1,
                GC,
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
      ke(e, t, S);
    }
  }
  function _t(e, t) {
    var l = e.ref, i = e.refCleanup;
    if (l !== null)
      if (typeof i == "function")
        try {
          i();
        } catch (u) {
          ke(e, t, u);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (u) {
          ke(e, t, u);
        }
      else l.current = null;
  }
  function Jr(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
      for (var l = 0; l < t.length; l++)
        Rv(
          e.stateNode,
          t[l]
        );
  }
  function gh(e) {
    for (var t = e.return; t !== null && (Yc(t) && Rv(e.stateNode, t.stateNode), !kc(t)); )
      t = t.return;
  }
  function _o(e) {
    for (var t = e.return; t !== null && (Yc(t) && kC(e.stateNode, t.stateNode), !kc(t)); )
      t = t.return;
  }
  function kc(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function Yc(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function Fc(e) {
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
      ke(e, e.return, u);
    }
  }
  function Xc(e, t, l) {
    try {
      var i = e.stateNode;
      EC(i, e.type, l, t), i[Ht] = t;
    } catch (u) {
      ke(e, e.return, u);
    }
  }
  function mh(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && $l(e.type) || e.tag === 4;
  }
  function $c(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || mh(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && $l(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Qc(e, t, l, i) {
    var u = e.tag;
    if (u === 5 || u === 6)
      u = e.stateNode, t ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(u, t) : (t = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, t.appendChild(u), l = l._reactRootContainer, l != null || t.onclick !== null || (t.onclick = Dn)), Jr(e, i), He = !0;
    else if (u !== 4 && (u === 27 && (Jr(e, i), i = null, $l(e.type) && (l = e.stateNode, t = null)), e = e.child, e !== null))
      for (Qc(
        e,
        t,
        l,
        i
      ), e = e.sibling; e !== null; )
        Qc(
          e,
          t,
          l,
          i
        ), e = e.sibling;
  }
  function Wr(e, t, l, i) {
    var u = e.tag;
    if (u === 5 || u === 6)
      u = e.stateNode, t ? l.insertBefore(u, t) : l.appendChild(u), Jr(e, i), He = !0;
    else if (u !== 4 && (u === 27 && (Jr(e, i), i = null, $l(e.type) && (l = e.stateNode)), e = e.child, e !== null))
      for (Wr(
        e,
        t,
        l,
        i
      ), e = e.sibling; e !== null; )
        Wr(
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
      Et(t, i, l), t[bt] = e, t[Ht] = l;
    } catch (s) {
      ke(e, e.return, s);
    }
  }
  var eu = !1, Kt = null;
  function vh(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (eu = !0);
  }
  var zn = null;
  function yh() {
    var e = zn;
    return zn = null, e;
  }
  var Vt = 0;
  function da(e, t, l, i, u) {
    return Vt = 0, xh(
      e.child,
      t,
      l,
      i,
      u
    );
  }
  function xh(e, t, l, i, u) {
    for (var s = !1; e !== null; ) {
      if (e.tag === 5) {
        var g = e.stateNode;
        if (i !== null) {
          var S = Nf(g);
          i.push(S), S.view && (s = !0);
        } else
          s || Nf(g).view && (s = !0);
        eu = !0, yv(
          g,
          Vt === 0 ? t : t + "_" + Vt,
          l
        ), Vt++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && u || xh(
        e.child,
        t,
        l,
        i,
        u
      ) && (s = !0));
      e = e.sibling;
    }
    return s;
  }
  function Un(e, t) {
    for (; e !== null; )
      e.tag === 5 ? xv(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || Un(
        e.child,
        t
      )), e = e.sibling;
  }
  function tu(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (tu(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(r(544));
          var l = t.name;
          t = ll(t.default, t.share), t !== "none" && (da(
            e,
            l,
            t,
            null,
            !1
          ) || Un(e.child, !1));
        }
        e = e.sibling;
      }
  }
  function Zc(e, t) {
    if (e.tag === 30) {
      var l = e.stateNode, i = e.memoizedProps, u = nl(i, l), s = ll(
        i.default,
        l.paired ? i.share : i.enter
      );
      s !== "none" ? da(e, u, s, null, !1) ? (tu(e), l.paired || t || ba(e, i.onEnter)) : Un(e.child, !1) : tu(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Zc(e, t), e = e.sibling;
    else tu(e);
  }
  function Kc(e) {
    if (Kt !== null && Kt.size !== 0) {
      var t = Kt;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var l = e.memoizedProps, i = l.name;
              if (i != null && i !== "auto") {
                var u = t.get(i);
                if (u !== void 0) {
                  var s = ll(
                    l.default,
                    l.share
                  );
                  if (s !== "none" && (da(
                    e,
                    i,
                    s,
                    null,
                    !1
                  ) ? (s = e.stateNode, u.paired = s, s.paired = u, ba(e, l.onShare)) : Un(e.child, !1)), t.delete(i), t.size === 0) break;
                }
              }
            }
            Kc(e);
          }
          e = e.sibling;
        }
    }
  }
  function Jc(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps, l = nl(t, e.stateNode), i = Kt !== null ? Kt.get(l) : void 0, u = ll(
        t.default,
        i !== void 0 ? t.share : t.exit
      );
      u !== "none" && (da(e, l, u, null, !1) ? i !== void 0 ? (u = e.stateNode, i.paired = u, u.paired = i, Kt.delete(l), ba(e, t.onShare)) : ba(e, t.onExit) : Un(e.child, !1)), Kt !== null && Kc(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Jc(e), e = e.sibling;
    else
      Kt !== null && Kc(e);
  }
  function bh(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, l = nl(t, e.stateNode);
        t = ll(t.default, t.update), e.flags &= -5, t !== "none" && da(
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
  function Wc(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && (t.paired = null, Un(e.child, !1));
          }
          Wc(e);
        }
        e = e.sibling;
      }
  }
  function nu(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, Un(e.child, !1), Wc(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        nu(e), e = e.sibling;
    else Wc(e);
  }
  function Sh(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? Un(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && Sh(e), e = e.sibling;
  }
  function ef(e, t, l, i, u, s, g) {
    for (var S = !1; t !== null; ) {
      if (t.tag === 5) {
        var T = t.stateNode;
        if (s !== null && Vt < s.length) {
          var L = s[Vt], q = Nf(T);
          (L.view || q.view) && (S = !0);
          var X;
          if (X = (e.flags & 4) === 0)
            if (q.clip) X = !0;
            else {
              X = L.rect;
              var z = q.rect;
              X = X.y !== z.y || X.x !== z.x || X.height !== z.height || X.width !== z.width;
            }
          X && (e.flags |= 4), q.abs ? q = !L.abs : (L = L.rect, q = q.rect, q = L.height !== q.height || L.width !== q.width), q && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && yv(
          T,
          Vt === 0 ? l : l + "_" + Vt,
          u
        ), S && (e.flags & 4) !== 0 || (zn === null && (zn = []), zn.push(
          T,
          Vt === 0 ? i : i + "_" + Vt,
          t.memoizedProps
        )), Vt++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && g ? e.flags |= t.flags & 32 : ef(
        e,
        t.child,
        l,
        i,
        u,
        s,
        g
      ) && (S = !0));
      t = t.sibling;
    }
    return S;
  }
  function Ch(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var l = e.memoizedProps, i = e.stateNode, u = nl(l, i), s = ll(l.default, l.update), g;
        g = e.memoizedState, e.memoizedState = null, i = e;
        var S = e.child;
        Vt = 0, u = ef(
          i,
          S,
          u,
          u,
          s,
          g,
          !1
        ), (e.flags & 4) !== 0 && u && ba(e, l.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && Ch(e);
      e = e.sibling;
    }
  }
  var yt = !1, Be = !1, Ln = !1, tf = !1, wh = typeof WeakSet == "function" ? WeakSet : Set, xt = null, Hn = !1, Eo = !1, lu = !1, nf = !1;
  function eC(e, t, l) {
    if (e = e.containerInfo, Of = Da, e = Tg(e), qs(e)) {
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
            var s = u.anchorOffset, g = u.focusNode;
            u = u.focusOffset;
            try {
              i.nodeType, g.nodeType;
            } catch {
              i = null;
              break e;
            }
            var S = 0, T = -1, L = -1, q = 0, X = 0, z = e, B = null;
            t: for (; ; ) {
              for (var oe; z !== i || s !== 0 && z.nodeType !== 3 || (T = S + s), z !== g || u !== 0 && z.nodeType !== 3 || (L = S + u), z.nodeType === 3 && (S += z.nodeValue.length), (oe = z.firstChild) !== null; )
                B = z, z = oe;
              for (; ; ) {
                if (z === e) break t;
                if (B === i && ++q === s && (T = S), B === g && ++X === u && (L = S), (oe = z.nextSibling) !== null) break;
                z = B, B = z.parentNode;
              }
              z = oe;
            }
            i = T === -1 || L === -1 ? null : { start: T, end: L };
          } else i = null;
        }
      i = i || { start: 0, end: 0 };
    } else i = null;
    for (Af = { focusedElem: e, selectionRange: i }, Da = !1, l = (l & 335544064) === l, xt = t, t = l ? 9270 : 1024; xt !== null; ) {
      if (e = xt, l && (i = e.deletions, i !== null))
        for (s = 0; s < i.length; s++)
          l && Jc(i[s]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        l && vh(e), iu(l);
      else {
        if (e.tag === 22) {
          if (i = e.alternate, e.memoizedState !== null) {
            i !== null && i.memoizedState === null && l && Jc(i), iu(l);
            continue;
          } else if (i !== null && i.memoizedState !== null) {
            l && vh(e), iu(l);
            continue;
          }
        }
        i = e.child, (e.subtreeFlags & t) !== 0 && i !== null ? (i.return = e, xt = i) : (l && bh(e), iu(l));
      }
    }
    Kt = null;
  }
  function iu(e) {
    for (; xt !== null; ) {
      var t = xt, l = e, i = t.alternate, u = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((u & 1024) !== 0 && i !== null) {
            l = void 0, u = i.memoizedProps, i = i.memoizedState;
            var s = t.stateNode;
            try {
              var g = Oi(
                t.type,
                u
              );
              l = s.getSnapshotBeforeUpdate(
                g,
                i
              ), s.__reactInternalSnapshotBeforeUpdate = l;
            } catch (S) {
              ke(t, t.return, S);
            }
          }
          break;
        case 3:
          if ((u & 1024) !== 0) {
            if (i = t.stateNode.containerInfo, l = i.nodeType, l === 9)
              Lf(i);
            else if (l === 1)
              switch (i.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Lf(i);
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
          l && i !== null && (l = nl(
            i.memoizedProps,
            i.stateNode
          ), u = t.memoizedProps, u = ll(u.default, u.update), u !== "none" && da(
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
        i.return = t.return, xt = i;
        break;
      }
      xt = t.return;
    }
  }
  function _h(e, t, l) {
    var i = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        In(e, l), i & 4 && wo(5, l);
        break;
      case 1:
        if (In(e, l), i & 4)
          if (e = l.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (g) {
              ke(l, l.return, g);
            }
          else {
            var u = Oi(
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
              ke(
                l,
                l.return,
                g
              );
            }
          }
        i & 64 && dh(l), i & 512 && Nn(l, l.return);
        break;
      case 3:
        if (In(e, l), i & 64 && (e = l.updateQueue, e !== null)) {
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
            ke(l, l.return, g);
          }
        }
        break;
      case 27:
        t === null && i & 4 && hh(l);
      case 26:
      case 5:
        In(e, l), t === null && i & 4 && Fc(l), i & 512 && Nn(l, l.return);
        break;
      case 12:
        In(e, l);
        break;
      case 31:
        In(e, l), i & 4 && Oh(e, l);
        break;
      case 13:
        In(e, l), i & 4 && Ah(e, l), i & 64 && (e = l.memoizedState, e !== null && (e = e.dehydrated, e !== null && (l = dC.bind(
          null,
          l
        ), XC(e, l))));
        break;
      case 22:
        if (i = l.memoizedState !== null || yt, !i) {
          var s = t !== null && t.memoizedState !== null || Be;
          t = yt, u = Be, yt = i, (Be = s) && !u ? (i = 2, (l.subtreeFlags & 8772) !== 0 && (i |= 1), En(
            e,
            l,
            i
          )) : In(e, l), yt = t, Be = u;
        }
        break;
      case 30:
        In(e, l), i & 512 && Nn(l, l.return);
        break;
      case 7:
        i & 512 && Nn(l, l.return);
      default:
        In(e, l);
    }
  }
  function lf(e, t) {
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
            var u = e.stateNode, s = e.memoizedProps.style, g = s != null && s.hasOwnProperty("display") ? s.display : null;
            u.style.display = g == null || typeof g == "boolean" ? "" : ("" + g).trim();
          }
        } catch (T) {
          ke(e, e.return, T);
        }
        af(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, He = !0;
        } catch (T) {
          ke(e, e.return, T);
        }
        break;
      case 18:
        try {
          var S = e.stateNode;
          t ? vv(S, !0) : vv(e.stateNode, !1);
        } catch (T) {
          ke(e, e.return, T);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && lf(e, t);
        break;
      default:
        lf(e, t);
    }
  }
  function af(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var l = e, i = t;
          switch (l.tag) {
            case 4:
              Eh(l, i);
              break e;
            case 22:
              l.memoizedState === null && af(l, i);
              break e;
            default:
              af(l, i);
          }
        }
        e = e.sibling;
      }
  }
  function Rh(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Rh(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && sr(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var et = null, Pt = !1;
  function wn(e, t, l) {
    for (l = l.child; l !== null; )
      Th(e, t, l), l = l.sibling;
  }
  function Th(e, t, l) {
    if (Ft && typeof Ft.onCommitFiberUnmount == "function")
      try {
        Ft.onCommitFiberUnmount(Xa, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        Be || _t(l, t), wn(
          e,
          t,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && !Be && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        Be || _t(l, t), _o(l);
        var i = et, u = Pt;
        $l(l.type) && (et = l.stateNode, Pt = !1), wn(
          e,
          t,
          l
        ), Mv(
          l.stateNode,
          l.type,
          l.memoizedProps
        ), et = i, Pt = u;
        break;
      case 5:
        Be || _t(l, t), _o(l);
      case 6:
        if (l.tag === 6 && _o(l), i = et, u = Pt, et = null, wn(
          e,
          t,
          l
        ), et = i, Pt = u, et !== null)
          if (Pt)
            try {
              (et.nodeType === 9 ? et.body : et.nodeName === "HTML" ? et.ownerDocument.body : et).removeChild(l.stateNode), He = !0;
            } catch (s) {
              ke(
                l,
                t,
                s
              );
            }
          else
            try {
              et.removeChild(l.stateNode), He = !0;
            } catch (s) {
              ke(
                l,
                t,
                s
              );
            }
        break;
      case 18:
        et !== null && (Pt ? (e = et, hv(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          l.stateNode
        ), Ma(e)) : hv(et, l.stateNode));
        break;
      case 4:
        i = et, u = Pt, et = l.stateNode.containerInfo, Pt = !0, wn(
          e,
          t,
          l
        ), et = i, Pt = u;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Bl(2, l, t), Be || Bl(4, l, t), wn(
          e,
          t,
          l
        );
        break;
      case 1:
        Be || (_t(l, t), i = l.stateNode, typeof i.componentWillUnmount == "function" && ph(
          l,
          t,
          i
        )), wn(
          e,
          t,
          l
        );
        break;
      case 21:
        wn(
          e,
          t,
          l
        );
        break;
      case 22:
        Be = (i = Be) || l.memoizedState !== null, wn(
          e,
          t,
          l
        ), Be = i;
        break;
      case 30:
        _t(l, t), wn(
          e,
          t,
          l
        );
        break;
      case 7:
        Be || _t(l, t), wn(
          e,
          t,
          l
        );
        break;
      default:
        wn(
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
        Ma(e);
      } catch (l) {
        ke(t, t.return, l);
      }
    }
  }
  function Ah(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        Ma(e);
      } catch (l) {
        ke(t, t.return, l);
      }
  }
  function tC(e) {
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
  function au(e, t) {
    var l = tC(e);
    t.forEach(function(i) {
      if (!l.has(i)) {
        l.add(i);
        var u = pC.bind(null, e, i);
        i.then(u, u);
      }
    });
  }
  function zt(e, t, l) {
    var i = t.deletions;
    if (i !== null)
      for (var u = 0; u < i.length; u++) {
        var s = i[u], g = e, S = t, T = S;
        e: for (; T !== null; ) {
          switch (T.tag) {
            case 27:
              if ($l(T.type)) {
                et = T.stateNode, Pt = !1;
                break e;
              }
              break;
            case 5:
              et = T.stateNode, Pt = !1;
              break e;
            case 3:
            case 4:
              et = T.stateNode.containerInfo, Pt = !0;
              break e;
          }
          T = T.return;
        }
        if (et === null) throw Error(r(160));
        Th(g, S, s), et = null, Pt = !1, g = s.alternate, g !== null && (g.return = null), s.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        Dh(t, e, l), t = t.sibling;
  }
  var _n = null;
  function Dh(e, t, l) {
    var i = e.alternate, u = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (u & 4 && (i = e.updateQueue, i = i !== null ? i.events : null, i !== null))
          for (var s = 0; s < i.length; s++) {
            var g = i[s];
            g.ref.impl = g.nextImpl;
          }
        zt(t, e, l), Ut(e), u & 4 && (Bl(3, e, e.return), wo(3, e), Bl(5, e, e.return));
        break;
      case 1:
        zt(t, e, l), Ut(e), u & 512 && (Be || i === null || _t(i, i.return)), u & 64 && yt && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (l = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = l === null ? t : l.concat(t))));
        break;
      case 26:
        if (s = _n, zt(t, e, l), Ut(e), u & 512 && (Be || i === null || _t(i, i.return)), u & 4)
          if (u = i !== null ? i.memoizedState : null, l = e.memoizedState, i === null)
            if (l === null)
              if (e.stateNode === null)
                if (yt)
                  e.stateNode = pv(
                    e.type,
                    e.memoizedProps,
                    t.containerInfo,
                    e
                  );
                else {
                  e: {
                    t = e.type, l = e.memoizedProps, u = s.ownerDocument || s;
                    t: switch (t) {
                      case "title":
                        i = u.getElementsByTagName("title")[0], (!i || i[Za] || i[bt] || i.namespaceURI === "http://www.w3.org/2000/svg" || i.hasAttribute("itemprop")) && (i = u.createElement(t), u.head.insertBefore(
                          i,
                          u.querySelector("head > title")
                        )), Et(i, t, l), i[bt] = e, ht(i), t = i;
                        break e;
                      case "link":
                        if (s = Hv(
                          "link",
                          "href",
                          u
                        ).get(t + (l.href || ""))) {
                          for (g = 0; g < s.length; g++)
                            if (i = s[g], i.getAttribute("href") === (l.href == null || l.href === "" ? null : l.href) && i.getAttribute("rel") === (l.rel == null ? null : l.rel) && i.getAttribute("title") === (l.title == null ? null : l.title) && i.getAttribute("crossorigin") === (l.crossOrigin == null ? null : l.crossOrigin)) {
                              s.splice(g, 1);
                              break t;
                            }
                        }
                        i = u.createElement(t), Et(i, t, l), u.head.appendChild(i);
                        break;
                      case "meta":
                        if (s = Hv(
                          "meta",
                          "content",
                          u
                        ).get(t + (l.content || ""))) {
                          for (g = 0; g < s.length; g++)
                            if (i = s[g], i.getAttribute("content") === (l.content == null ? null : "" + l.content) && i.getAttribute("name") === (l.name == null ? null : l.name) && i.getAttribute("property") === (l.property == null ? null : l.property) && i.getAttribute("http-equiv") === (l.httpEquiv == null ? null : l.httpEquiv) && i.getAttribute("charset") === (l.charSet == null ? null : l.charSet)) {
                              s.splice(g, 1);
                              break t;
                            }
                        }
                        i = u.createElement(t), Et(i, t, l), u.head.appendChild(i);
                        break;
                      default:
                        throw Error(r(468, t));
                    }
                    i[bt] = e, ht(i), t = i;
                  }
                  e.stateNode = t;
                }
              else
                yt || Gf(s, e.type, e.stateNode);
            else
              e.stateNode = Lv(
                s,
                l,
                e.memoizedProps
              );
          else
            u !== l ? (u === null ? (t = i.stateNode, t === null || Be || t.parentNode.removeChild(t)) : u.count--, l === null ? yt || Gf(s, e.type, e.stateNode) : Lv(s, l, e.memoizedProps)) : l === null && e.stateNode !== null && Xc(
              e,
              e.memoizedProps,
              i.memoizedProps
            );
        break;
      case 27:
        zt(t, e, l), Ut(e), u & 512 && (Be || i === null || _t(i, i.return)), i !== null && u & 4 && Xc(
          e,
          e.memoizedProps,
          i.memoizedProps
        );
        break;
      case 5:
        if (s = Ln, Ln = !1, zt(t, e, l), Ln = s, Ut(e), u & 512 && (Be || i === null || _t(i, i.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            $i(t, ""), He = !0;
          } catch (q) {
            ke(e, e.return, q);
          }
        }
        u & 4 && e.stateNode != null && (t = e.memoizedProps, Xc(
          e,
          t,
          i !== null ? i.memoizedProps : t
        )), u & 1024 && (tf = !0);
        break;
      case 6:
        if (zt(t, e, l), Ut(e), u & 4) {
          if (e.stateNode === null)
            throw Error(r(162));
          t = e.memoizedProps, l = e.stateNode;
          try {
            l.nodeValue = t, He = !0;
          } catch (q) {
            ke(e, e.return, q);
          }
        }
        break;
      case 3:
        if (He = !1, bu = null, s = _n, _n = zo(t.containerInfo), zt(t, e, l), _n = s, Ut(e), u & 4 && i !== null && i.memoizedState.isDehydrated)
          try {
            Ma(t.containerInfo);
          } catch (q) {
            ke(e, e.return, q);
          }
        tf && (tf = !1, Mh(e)), He = !1;
        break;
      case 4:
        u = Ln, Ln = yt, i = Kp(), s = _n, _n = zo(
          e.stateNode.containerInfo
        ), zt(t, e, l), Ut(e), _n = s, He && Eo && (lu = !0), He = i, Ln = u;
        break;
      case 12:
        zt(t, e, l), Ut(e);
        break;
      case 31:
        zt(t, e, l), Ut(e), u & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, au(e, t)));
        break;
      case 13:
        zt(t, e, l), Ut(e), e.child.flags & 8192 && e.memoizedState !== null != (i !== null && i.memoizedState !== null) && (uu = Yt()), u & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, au(e, t)));
        break;
      case 22:
        s = e.memoizedState !== null, g = i !== null && i.memoizedState !== null;
        var S = yt, T = Be, L = Ln;
        yt = S || s, Ln = L || s, Be = T || g, zt(t, e, l), Be = T, Ln = L, yt = S, Ut(e), u & 8192 && (t = e.stateNode, t._visibility = s ? t._visibility & -2 : t._visibility | 1, !s || i === null || g || yt || Be || (t = g || Be, l = yt, i = Be, yt = s || yt, Be = t, ql(e, 2), yt = l, Be = i), !s && Ln || lf(e, s)), u & 4 && (t = e.updateQueue, t !== null && (l = t.retryQueue, l !== null && (t.retryQueue = null, au(e, l))));
        break;
      case 19:
        zt(t, e, l), Ut(e), u & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, au(e, t)));
        break;
      case 30:
        u & 512 && (Be || i === null || _t(i, i.return)), u = Kp(), s = Eo, g = (l & 335544064) === l, S = e.memoizedProps, Eo = g && ll(
          S.default,
          S.update
        ) !== "none", zt(t, e, l), Ut(e), g && i !== null && He && (e.flags |= 4), Eo = s, He = u;
        break;
      case 21:
        break;
      case 7:
        u & 512 && (Be || i === null || _t(i, i.return)), i && i.stateNode !== null && (i.stateNode._fragmentFiber = e);
      default:
        zt(t, e, l), Ut(e);
    }
  }
  function Ut(e) {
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
          if (Yc(u)) {
            var s = u.stateNode;
            i === null ? i = [s] : i.push(s);
          }
          if (kc(u)) break;
          u = u.return;
        }
        var g = i;
        if (l == null) throw Error(r(160));
        switch (l.tag) {
          case 27:
            var S = l.stateNode, T = $c(e);
            Wr(
              e,
              T,
              S,
              g
            );
            break;
          case 5:
            var L = l.stateNode;
            l.flags & 32 && ($i(L, ""), l.flags &= -33);
            var q = $c(e);
            Wr(
              e,
              q,
              L,
              g
            );
            break;
          case 3:
          case 4:
            var X = l.stateNode.containerInfo, z = $c(e);
            Qc(
              e,
              z,
              X,
              g
            );
            break;
          default:
            throw Error(r(161));
        }
      } catch (B) {
        ke(e, e.return, B);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Mh(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        Mh(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, Da = !0, t.reset(), Da = !1), e = e.sibling;
      }
  }
  function pa(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        jh(t, e), t = t.sibling;
    else Ch(t);
  }
  function jh(e, t) {
    var l = e.alternate;
    if (l === null) Zc(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (nf = Hn = !1, yh(), pa(t, e), !Hn && !lu) {
            if (e = zn, e !== null)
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
            )), nf = !0;
          }
          zn = null;
          break;
        case 5:
          pa(t, e);
          break;
        case 4:
          i = Hn, Hn = !1, pa(t, e), Hn && (lu = !0), Hn = i;
          break;
        case 22:
          e.memoizedState === null && (l.memoizedState !== null ? Zc(e, !1) : pa(t, e));
          break;
        case 30:
          i = Hn, u = yh(), Hn = !1, pa(t, e), Hn && (e.flags |= 4);
          var s = e.memoizedProps, g = e.stateNode;
          t = nl(s, g), g = nl(l.memoizedProps, g);
          var S = ll(s.default, s.update);
          S === "none" ? t = !1 : (s = l.memoizedState, l.memoizedState = null, l = e.child, Vt = 0, t = ef(
            e,
            l,
            t,
            g,
            S,
            s,
            !0
          ), Vt !== (s === null ? 0 : s.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (ba(
            e,
            e.memoizedProps.onUpdate
          ), zn = u) : u !== null && (u.push.apply(u, zn), zn = u), Hn = (e.flags & 32) !== 0 ? !0 : i;
          break;
        default:
          pa(t, e);
      }
  }
  function In(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        _h(e, t.alternate, t), t = t.sibling;
  }
  function ql(e, t) {
    for (e = e.child; e !== null; ) {
      var l = e, i = t;
      switch (l.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Bl(4, l, l.return), ql(
            l,
            i
          );
          break;
        case 1:
          _t(l, l.return);
          var u = l.stateNode;
          typeof u.componentWillUnmount == "function" && ph(
            l,
            l.return,
            u
          ), ql(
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
          _t(l, l.return), l.tag !== 5 && l.tag !== 27 || _o(l), ql(
            l,
            i
          );
          break;
        case 6:
          _o(l);
          break;
        case 26:
          _t(l, l.return), u = l.stateNode, l.memoizedState !== null || u === null || Be || u.parentNode.removeChild(u), ql(
            l,
            i
          );
          break;
        case 22:
          l.memoizedState === null && ql(
            l,
            i
          );
          break;
        case 30:
          _t(l, l.return), ql(
            l,
            i
          );
          break;
        case 7:
          _t(l, l.return);
        default:
          ql(
            l,
            i
          );
      }
      e = e.sibling;
    }
  }
  function En(e, t, l) {
    for (l = (t.subtreeFlags & 8772) !== 0 ? l : l & -2, t = t.child; t !== null; ) {
      var i = t.alternate, u = e, s = t, g = s.flags, S = (l & 1) !== 0;
      switch (s.tag) {
        case 0:
        case 11:
        case 15:
          En(
            u,
            s,
            l
          ), wo(4, s);
          break;
        case 1:
          if (En(
            u,
            s,
            l
          ), i = s, u = i.stateNode, typeof u.componentDidMount == "function")
            try {
              u.componentDidMount();
            } catch (q) {
              ke(i, i.return, q);
            }
          if (i = s, u = i.updateQueue, u !== null) {
            var T = i.stateNode;
            try {
              var L = u.shared.hiddenCallbacks;
              if (L !== null)
                for (u.shared.hiddenCallbacks = null, u = 0; u < L.length; u++)
                  em(L[u], T);
            } catch (q) {
              ke(i, i.return, q);
            }
          }
          S && g & 64 && dh(s), Nn(s, s.return);
          break;
        case 27:
          (l & 2) !== 0 && hh(s);
        case 5:
          s.tag !== 5 && s.tag !== 27 || gh(s), En(
            u,
            s,
            l
          ), S && i === null && g & 4 && Fc(s), Nn(s, s.return);
          break;
        case 6:
          gh(s);
          break;
        case 26:
          T = s.stateNode, s.memoizedState !== null || T === null || yt || Gf(
            zo(T.ownerDocument),
            s.type,
            T
          ), En(
            u,
            s,
            l
          ), S && i === null && g & 4 && Fc(s), Nn(s, s.return);
          break;
        case 12:
          En(
            u,
            s,
            l
          );
          break;
        case 31:
          En(
            u,
            s,
            l
          ), S && g & 4 && Oh(u, s);
          break;
        case 13:
          En(
            u,
            s,
            l
          ), S && g & 4 && Ah(u, s);
          break;
        case 22:
          s.memoizedState === null && En(
            u,
            s,
            l
          ), Nn(s, s.return);
          break;
        case 30:
          En(
            u,
            s,
            l
          ), Nn(s, s.return);
          break;
        case 7:
          Nn(s, s.return);
        default:
          En(
            u,
            s,
            l
          );
      }
      t = t.sibling;
    }
  }
  function of(e, t) {
    var l = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== l && (e != null && e.refCount++, l != null && so(l));
  }
  function rf(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && so(e));
  }
  function gn(e, t, l, i) {
    var u = (l & 335544064) === l;
    if (t.subtreeFlags & (u ? 10262 : 10256))
      for (t = t.child; t !== null; )
        Nh(
          e,
          t,
          l,
          i
        ), t = t.sibling;
    else u && Sh(t);
  }
  function Nh(e, t, l, i) {
    var u = (l & 335544064) === l;
    u && t.alternate === null && t.return !== null && t.return.alternate !== null && nu(t);
    var s = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        gn(
          e,
          t,
          l,
          i
        ), s & 2048 && wo(9, t);
        break;
      case 1:
        gn(
          e,
          t,
          l,
          i
        );
        break;
      case 3:
        gn(
          e,
          t,
          l,
          i
        ), u && nf && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), s & 2048 && (s = null, t.alternate !== null && (s = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== s && (t.refCount++, s != null && so(s)));
        break;
      case 12:
        if (s & 2048) {
          gn(
            e,
            t,
            l,
            i
          ), s = t.stateNode;
          try {
            var g = t.memoizedProps, S = g.id, T = g.onPostCommit;
            typeof T == "function" && T(
              S,
              t.alternate === null ? "mount" : "update",
              s.passiveEffectDuration,
              -0
            );
          } catch (L) {
            ke(t, t.return, L);
          }
        } else
          gn(
            e,
            t,
            l,
            i
          );
        break;
      case 31:
        gn(
          e,
          t,
          l,
          i
        );
        break;
      case 13:
        gn(
          e,
          t,
          l,
          i
        );
        break;
      case 23:
        break;
      case 22:
        g = t.stateNode, S = t.alternate, t.memoizedState !== null ? (u && S !== null && S.memoizedState === null && nu(S), g._visibility & 2 ? gn(
          e,
          t,
          l,
          i
        ) : Ro(
          e,
          t
        )) : (u && S !== null && S.memoizedState !== null && nu(t), g._visibility & 2 ? gn(
          e,
          t,
          l,
          i
        ) : (g._visibility |= 2, ga(
          e,
          t,
          l,
          i,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), s & 2048 && of(S, t);
        break;
      case 24:
        gn(
          e,
          t,
          l,
          i
        ), s & 2048 && rf(t.alternate, t);
        break;
      case 30:
        u && (s = t.alternate, s !== null && (Un(s.child, !0), Un(t.child, !0))), gn(
          e,
          t,
          l,
          i
        );
        break;
      default:
        gn(
          e,
          t,
          l,
          i
        );
    }
  }
  function ga(e, t, l, i, u) {
    for (u = u && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var s = e, g = t, S = l, T = i, L = g.flags;
      switch (g.tag) {
        case 0:
        case 11:
        case 15:
          ga(
            s,
            g,
            S,
            T,
            u
          ), wo(8, g);
          break;
        case 23:
          break;
        case 22:
          var q = g.stateNode;
          g.memoizedState !== null ? q._visibility & 2 ? ga(
            s,
            g,
            S,
            T,
            u
          ) : Ro(
            s,
            g
          ) : (q._visibility |= 2, ga(
            s,
            g,
            S,
            T,
            u
          )), u && L & 2048 && of(
            g.alternate,
            g
          );
          break;
        case 24:
          ga(
            s,
            g,
            S,
            T,
            u
          ), u && L & 2048 && rf(g.alternate, g);
          break;
        default:
          ga(
            s,
            g,
            S,
            T,
            u
          );
      }
      t = t.sibling;
    }
  }
  function Ro(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var l = e, i = t, u = i.flags;
        switch (i.tag) {
          case 22:
            Ro(l, i), u & 2048 && of(
              i.alternate,
              i
            );
            break;
          case 24:
            Ro(l, i), u & 2048 && rf(i.alternate, i);
            break;
          default:
            Ro(l, i);
        }
        t = t.sibling;
      }
  }
  var Ai = 8192;
  function Di(e, t, l) {
    if (e.subtreeFlags & Ai)
      for (e = e.child; e !== null; )
        zh(
          e,
          t,
          l
        ), e = e.sibling;
  }
  function zh(e, t, l) {
    switch (e.tag) {
      case 26:
        Di(
          e,
          t,
          l
        ), e.flags & Ai && (e.memoizedState !== null ? r1(
          l,
          _n,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (t & 335544128) === t && Bv(l, e)));
        break;
      case 5:
        Di(
          e,
          t,
          l
        ), e.flags & Ai && (e = e.stateNode, (t & 335544128) === t && Bv(l, e));
        break;
      case 3:
      case 4:
        var i = _n;
        _n = zo(e.stateNode.containerInfo), Di(
          e,
          t,
          l
        ), _n = i;
        break;
      case 22:
        e.memoizedState === null && (i = e.alternate, i !== null && i.memoizedState !== null ? (i = Ai, Ai = 16777216, Di(
          e,
          t,
          l
        ), Ai = i) : Di(
          e,
          t,
          l
        ));
        break;
      case 30:
        if ((e.flags & Ai) !== 0 && (i = e.memoizedProps.name, i != null && i !== "auto")) {
          var u = e.stateNode;
          u.paired = null, Kt === null && (Kt = /* @__PURE__ */ new Map()), Kt.set(i, u);
        }
        Di(
          e,
          t,
          l
        );
        break;
      default:
        Di(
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
  function To(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var i = t[l];
          xt = i, Hh(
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
        To(e), e.flags & 2048 && Bl(9, e, e.return);
        break;
      case 3:
        To(e);
        break;
      case 12:
        To(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, ou(e)) : To(e);
        break;
      default:
        To(e);
    }
  }
  function ou(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var i = t[l];
          xt = i, Hh(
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
          Bl(8, t, t.return), ou(t);
          break;
        case 22:
          l = t.stateNode, l._visibility & 2 && (l._visibility &= -3, ou(t));
          break;
        default:
          ou(t);
      }
      e = e.sibling;
    }
  }
  function Hh(e, t) {
    for (; xt !== null; ) {
      var l = xt;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          Bl(8, l, t);
          break;
        case 23:
        case 22:
          if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
            var i = l.memoizedState.cachePool.pool;
            i != null && i.refCount++;
          }
          break;
        case 24:
          so(l.memoizedState.cache);
      }
      if (i = l.child, i !== null) i.return = l, xt = i;
      else
        e: for (l = e; xt !== null; ) {
          i = xt;
          var u = i.sibling, s = i.return;
          if (Rh(i), i === l) {
            xt = null;
            break e;
          }
          if (u !== null) {
            u.return = s, xt = u;
            break e;
          }
          xt = s;
        }
    }
  }
  var nC = {
    getCacheForType: function(e) {
      var t = St(ut), l = t.data.get(e);
      return l === void 0 && (l = e(), t.data.set(e, l)), l;
    },
    cacheSignal: function() {
      return St(ut).controller.signal;
    }
  }, lC = typeof WeakMap == "function" ? WeakMap : Map, Pe = 0, Qe = null, Me = null, ze = 0, Ge = 0, Jt = null, Gl = !1, ma = !1, uf = !1, dl = 0, lt = 0, kl = 0, Mi = 0, ru = 0, Wt = 0, ha = 0, Oo = null, Bt = null, sf = !1, uu = 0, Ih = 0, su = 1 / 0, cu = null, Yl = null, tt = 0, Rn = null, ji = null, Vn = 0, cf = 0, ff = null, Vh = null, va = null, ya = null, xa = null, Ao = 0, fu = null;
  function en() {
    return (Pe & 2) !== 0 && ze !== 0 ? ze & -ze : J.T !== null ? Sf() : qp();
  }
  function Ph() {
    if (Wt === 0)
      if ((ze & 536870912) === 0 || Ae) {
        var e = ar;
        ar <<= 1, (ar & 3932160) === 0 && (ar = 262144), Wt = e;
      } else Wt = 536870912;
    return e = Ct.current, e !== null && (e.flags |= 32), Wt;
  }
  function ba(e, t) {
    if (t != null) {
      var l = e.stateNode, i = l.ref;
      i === null && (i = l.ref = bv(
        nl(e.memoizedProps, l)
      )), ya === null && (ya = []), ya.push(t.bind(null, i));
    }
  }
  function qt(e, t, l) {
    (e === Qe && (Ge === 2 || Ge === 9) || e.cancelPendingCommit !== null) && (Sa(e, 0), Fl(
      e,
      ze,
      Wt,
      !1
    )), Qa(e, l), ((Pe & 2) === 0 || e !== Qe) && (e === Qe && ((Pe & 2) === 0 && (Mi |= l), lt === 4 && Fl(
      e,
      ze,
      Wt,
      !1
    )), Pn(e));
  }
  function Bh(e, t, l) {
    if ((Pe & 6) !== 0) throw Error(r(327));
    var i = !l && (t & 127) === 0 && (t & e.expiredLanes) === 0 || $a(e, t), u = i ? oC(e, t) : pf(e, t, !0), s = i;
    do {
      if (u === 0) {
        ma && !i && Fl(e, t, 0, !1);
        break;
      } else {
        if (l = e.current.alternate, s && !iC(l)) {
          u = pf(e, t, !1), s = !1;
          continue;
        }
        if (u === 2) {
          if (s = t, e.errorRecoveryDisabledLanes & s)
            var g = 0;
          else
            g = e.pendingLanes & -536870913, g = g !== 0 ? g : g & 536870912 ? 536870912 : 0;
          if (g !== 0) {
            t = g;
            e: {
              var S = e;
              u = Oo;
              var T = S.current.memoizedState.isDehydrated;
              if (T && (Sa(S, g).flags |= 256), g = pf(
                S,
                g,
                !1
              ), g !== 2 && g !== 6) {
                if (uf && !T) {
                  S.errorRecoveryDisabledLanes |= s, Mi |= s, u = 4;
                  break e;
                }
                s = Bt, Bt = u, s !== null && (Bt === null ? Bt = s : Bt.push.apply(
                  Bt,
                  s
                ));
              }
              u = g;
            }
            if (s = !1, u !== 2) continue;
          }
        }
        if (u === 1) {
          Sa(e, 0), Fl(e, t, 0, !0);
          break;
        }
        e: {
          switch (i = e, s = u, s) {
            case 0:
            case 1:
              throw Error(r(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              Fl(
                i,
                t,
                Wt,
                !Gl
              );
              break e;
            case 2:
              Bt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(r(329));
          }
          if ((t & 62914560) === t && (u = uu + 300 - Yt(), 10 < u)) {
            if (Fl(
              i,
              t,
              Wt,
              !Gl
            ), rr(i, 0, !0) !== 0) break e;
            Vn = t, i.timeoutHandle = jf(
              qh.bind(
                null,
                i,
                l,
                Bt,
                cu,
                sf,
                t,
                Wt,
                Mi,
                ha,
                Gl,
                s,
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
            Bt,
            cu,
            sf,
            t,
            Wt,
            Mi,
            ha,
            Gl,
            s,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    Pn(e);
  }
  function qh(e, t, l, i, u, s, g, S, T, L, q, X, z, B) {
    e.timeoutHandle = -1;
    var oe = t.subtreeFlags, de = (s & 335544064) === s;
    if (X = null, (de || oe & 8192 || (oe & 16785408) === 16785408) && (X = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Dn
    }, Kt = null, zh(
      t,
      s,
      X
    ), de && (oe = X, de = e.containerInfo, de = (de.nodeType === 9 ? de : de.ownerDocument).__reactViewTransition, de != null && (oe.count++, oe.waitingForViewTransition = !0, oe = Ho.bind(oe), de.finished.then(oe, oe))), oe = (s & 62914560) === s ? uu - Yt() : (s & 4194048) === s ? Ih - Yt() : 0, oe = u1(
      X,
      oe
    ), oe !== null)) {
      Vn = s, e.cancelPendingCommit = oe(
        Zh.bind(
          null,
          e,
          t,
          s,
          l,
          i,
          u,
          g,
          S,
          T,
          L,
          q,
          X,
          null,
          z,
          B
        )
      ), Fl(e, s, g, !L);
      return;
    }
    Zh(
      e,
      t,
      s,
      l,
      i,
      u,
      g,
      S,
      T,
      L,
      q,
      X
    );
  }
  function iC(e) {
    for (var t = e; ; ) {
      var l = t.tag;
      if ((l === 0 || l === 11 || l === 15) && t.flags & 16384 && (l = t.updateQueue, l !== null && (l = l.stores, l !== null)))
        for (var i = 0; i < l.length; i++) {
          var u = l[i], s = u.getSnapshot;
          u = u.value;
          try {
            if (!Qt(s(), u)) return !1;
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
  function Fl(e, t, l, i) {
    t = Hp(e, t), t &= ~ru, t &= ~Mi, e.suspendedLanes |= t, e.pingedLanes &= ~t, i && (e.warmLanes |= t), i = e.expirationTimes;
    for (var u = t; 0 < u; ) {
      var s = 31 - Xt(u), g = 1 << s;
      i[s] = -1, u &= ~g;
    }
    l !== 0 && Vp(e, l, t);
  }
  function du() {
    return (Pe & 6) === 0 ? (Do(0), !1) : !0;
  }
  function df() {
    if (Me !== null) {
      if (Ge === 0)
        var e = Me.return;
      else
        e = Me, ol = xi = null, xc(e), ra = null, po = 0, e = Me;
      for (; e !== null; )
        fh(e.alternate, e), e = e.return;
      Me = null;
    }
  }
  function Sa(e, t) {
    var l = e.timeoutHandle;
    return l !== -1 && (e.timeoutHandle = -1, OC(l)), l = e.cancelPendingCommit, l !== null && (e.cancelPendingCommit = null, l()), Vn = 0, df(), Qe = e, Me = l = il(e.current, null), ze = t, Ge = 0, Jt = null, Gl = !1, ma = $a(e, t), uf = !1, ha = Wt = ru = Mi = kl = lt = 0, Bt = Oo = null, sf = !1, dl = Hp(e, t), br(), l;
  }
  function Gh(e, t) {
    Te = null, J.H = Yr, t === oa || t === Mr ? (t = Zg(), Ge = 3) : t === oc ? (t = Zg(), Ge = 4) : Ge = t === zc ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, Jt = t, Me === null && (lt = 1, Fr(
      e,
      cn(t, e.current)
    ));
  }
  function kh() {
    var e = Ct.current;
    return e === null ? !0 : (ze & 4194048) === ze ? Ot === null : (ze & 62914560) === ze || (ze & 536870912) !== 0 ? e === Ot : !1;
  }
  function Yh() {
    var e = J.H;
    return J.H = Yr, e === null ? Yr : e;
  }
  function Fh() {
    var e = J.A;
    return J.A = nC, e;
  }
  function pu() {
    lt = 4, Gl || (ze & 4194048) !== ze && Ct.current !== null || (ma = !0), (kl & 134217727) === 0 && (Mi & 134217727) === 0 || Qe === null || Fl(
      Qe,
      ze,
      Wt,
      !1
    );
  }
  function pf(e, t, l) {
    var i = Pe;
    Pe |= 2;
    var u = Yh(), s = Fh();
    (Qe !== e || ze !== t) && (cu = null, Sa(e, t)), t = !1;
    var g = lt;
    e: do
      try {
        if (Ge !== 0 && Me !== null) {
          var S = Me, T = Jt;
          switch (Ge) {
            case 8:
              df(), g = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              Ct.current === null && (t = !0);
              var L = Ge;
              if (Ge = 0, Jt = null, Ca(e, S, T, L), l && ma) {
                g = 0;
                break e;
              }
              break;
            default:
              L = Ge, Ge = 0, Jt = null, Ca(e, S, T, L);
          }
        }
        aC(), g = lt;
        break;
      } catch (q) {
        Gh(e, q);
      }
    while (!0);
    return t && e.shellSuspendCounter++, ol = xi = null, Pe = i, J.H = u, J.A = s, Me === null && (Qe = null, ze = 0, br()), g;
  }
  function aC() {
    for (; Me !== null; ) Xh(Me);
  }
  function oC(e, t) {
    var l = Pe;
    Pe |= 2;
    var i = Yh(), u = Fh();
    Qe !== e || ze !== t ? (cu = null, su = Yt() + 500, Sa(e, t)) : ma = $a(
      e,
      t
    );
    e: do
      try {
        if (Ge !== 0 && Me !== null) {
          t = Me;
          var s = Jt;
          t: switch (Ge) {
            case 1:
              Ge = 0, Jt = null, Ca(e, t, s, 1);
              break;
            case 2:
            case 9:
              if ($g(s)) {
                Ge = 0, Jt = null, $h(t);
                break;
              }
              t = function() {
                Ge !== 2 && Ge !== 9 || Qe !== e || (Ge = 7), Pn(e);
              }, s.then(t, t);
              break e;
            case 3:
              Ge = 7;
              break e;
            case 4:
              Ge = 5;
              break e;
            case 7:
              $g(s) ? (Ge = 0, Jt = null, $h(t)) : (Ge = 0, Jt = null, Ca(e, t, s, 7));
              break;
            case 5:
              var g = null;
              switch (Me.tag) {
                case 26:
                  g = Me.memoizedState;
                case 5:
                case 27:
                  var S = Me;
                  if (g ? Vv(g) : S.stateNode.complete) {
                    Ge = 0, Jt = null;
                    var T = S.sibling;
                    if (T !== null) Me = T;
                    else {
                      var L = S.return;
                      L !== null ? (Me = L, gu(L)) : Me = null;
                    }
                    break t;
                  }
              }
              Ge = 0, Jt = null, Ca(e, t, s, 5);
              break;
            case 6:
              Ge = 0, Jt = null, Ca(e, t, s, 6);
              break;
            case 8:
              df(), lt = 6;
              break e;
            default:
              throw Error(r(462));
          }
        }
        rC();
        break;
      } catch (q) {
        Gh(e, q);
      }
    while (!0);
    return ol = xi = null, J.H = i, J.A = u, Pe = l, Me !== null ? 0 : (Qe = null, ze = 0, br(), lt);
  }
  function rC() {
    for (; Me !== null && !_b(); )
      Xh(Me);
  }
  function Xh(e) {
    var t = sh(e.alternate, e, dl);
    e.memoizedProps = e.pendingProps, t === null ? gu(e) : Me = t;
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
          ze
        );
        break;
      case 11:
        t = nh(
          l,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          ze
        );
        break;
      case 5:
        xc(t);
        var i = t;
        i === vt && (Ae ? (Rr(i), i.tag === 5 && i.stateNode != null && (Ze = i.stateNode)) : (Rr(i), Ae = !0));
      default:
        fh(l, t), t = Me = Hg(t, dl), t = sh(l, t, dl);
    }
    e.memoizedProps = e.pendingProps, t === null ? gu(e) : Me = t;
  }
  function Ca(e, t, l, i) {
    ol = xi = null, xc(t), ra = null, po = 0;
    var u = t.return;
    try {
      if ($S(
        e,
        u,
        t,
        l,
        ze
      )) {
        lt = 1, Fr(
          e,
          cn(l, e.current)
        ), Me = null;
        return;
      }
    } catch (s) {
      if (u !== null) throw Me = u, s;
      lt = 1, Fr(
        e,
        cn(l, e.current)
      ), Me = null;
      return;
    }
    t.flags & 32768 ? (Ae || i === 1 ? e = !0 : ma || (ze & 536870912) !== 0 ? e = !1 : (Gl = e = !0, (i === 2 || i === 9 || i === 3 || i === 6) && (i = Ct.current, i !== null && i.tag === 13 && (i.flags |= 16384))), Qh(t, e)) : gu(t);
  }
  function gu(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        Qh(
          t,
          Gl
        );
        return;
      }
      e = t.return;
      var l = JS(
        t.alternate,
        t,
        dl
      );
      if (l !== null) {
        Me = l;
        return;
      }
      if (t = t.sibling, t !== null) {
        Me = t;
        return;
      }
      Me = t = e;
    } while (t !== null);
    lt === 0 && (lt = 5);
  }
  function Qh(e, t) {
    do {
      var l = WS(e.alternate, e);
      if (l !== null) {
        l.flags &= 32767, Me = l;
        return;
      }
      if (l = e.return, l !== null && (l.flags |= 32768, l.subtreeFlags = 0, l.deletions = null), !t && (e = e.sibling, e !== null)) {
        Me = e;
        return;
      }
      Me = e = l;
    } while (e !== null);
    lt = 6, Me = null;
  }
  function Zh(e, t, l, i, u, s, g, S, T, L, q, X) {
    e.cancelPendingCommit = null;
    do
      mu();
    while (tt !== 0);
    if ((Pe & 6) !== 0) throw Error(r(327));
    if (t !== null) {
      if (t === e.current) throw Error(r(177));
      e === Qe && (Me = Qe = null, ze = 0), ji = t, Rn = e, Vn = l, ff = u, Vh = i, uC(
        e,
        t,
        l,
        g,
        S,
        T,
        X
      );
    }
  }
  function uC(e, t, l, i, u, s, g) {
    var S = t.lanes | t.childLanes;
    if (cf = S, S |= Xs, zb(
      e,
      l,
      S,
      i,
      u,
      s
    ), ya = null, (l & 335544064) === l ? (xa = LS(e), i = 10262) : (xa = null, i = 10256), (t.subtreeFlags & i) !== 0 || (t.flags & i) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, gC(lr, function() {
      return vf(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), eu = !1, i = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || i) {
      i = J.T, J.T = null, u = ie.p, ie.p = 2, s = Pe, Pe |= 4;
      try {
        eC(e, t, l);
      } finally {
        Pe = s, ie.p = u, J.T = i;
      }
    }
    tt = 1, eu ? va = zC(
      g,
      e.containerInfo,
      xa,
      gf,
      mf,
      cC,
      hf,
      vf,
      sC
    ) : (gf(), mf(), hf());
  }
  function sC(e) {
    if (tt !== 0) {
      var t = Rn.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function cC() {
    tt === 3 && (tt = 0, jh(ji, Rn), tt = 4);
  }
  function gf() {
    if (tt === 1) {
      tt = 0;
      var e = Rn, t = ji, l = Vn, i = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || i) {
        i = J.T, J.T = null;
        var u = ie.p;
        ie.p = 2;
        var s = Pe;
        Pe |= 4;
        try {
          Eo = lu = !1, Dh(t, e, l), l = Af;
          var g = Tg(e.containerInfo), S = l.focusedElem, T = l.selectionRange;
          if (g !== S && S && S.ownerDocument && Rg(
            S.ownerDocument.documentElement,
            S
          )) {
            if (T !== null && qs(S)) {
              var L = T.start, q = T.end;
              if (q === void 0 && (q = L), "selectionStart" in S)
                S.selectionStart = L, S.selectionEnd = Math.min(
                  q,
                  S.value.length
                );
              else {
                var X = S.ownerDocument || document, z = X && X.defaultView || window;
                if (z.getSelection) {
                  var B = z.getSelection(), oe = S.textContent.length, de = Math.min(T.start, oe), Oe = T.end === void 0 ? de : Math.min(T.end, oe);
                  !B.extend && de > Oe && (g = Oe, Oe = de, de = g);
                  var U = Eg(
                    S,
                    de
                  ), D = Eg(
                    S,
                    Oe
                  );
                  if (U && D && (B.rangeCount !== 1 || B.anchorNode !== U.node || B.anchorOffset !== U.offset || B.focusNode !== D.node || B.focusOffset !== D.offset)) {
                    var P = X.createRange();
                    P.setStart(U.node, U.offset), B.removeAllRanges(), de > Oe ? (B.addRange(P), B.extend(D.node, D.offset)) : (P.setEnd(D.node, D.offset), B.addRange(P));
                  }
                }
              }
            }
            for (X = [], B = S; B = B.parentNode; )
              B.nodeType === 1 && X.push({
                element: B,
                left: B.scrollLeft,
                top: B.scrollTop
              });
            for (typeof S.focus == "function" && S.focus(), S = 0; S < X.length; S++) {
              var F = X[S];
              F.element.scrollLeft = F.left, F.element.scrollTop = F.top;
            }
          }
          Da = !!Of, Af = Of = null;
        } finally {
          Pe = s, ie.p = u, J.T = i;
        }
      }
      e.current = t, tt = 2;
    }
  }
  function mf() {
    if (tt === 2) {
      tt = 0;
      var e = Rn, t = ji, l = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || l) {
        l = J.T, J.T = null;
        var i = ie.p;
        ie.p = 2;
        var u = Pe;
        Pe |= 4;
        try {
          _h(e, t.alternate, t);
        } finally {
          Pe = u, ie.p = i, J.T = l;
        }
      }
      tt = 3;
    }
  }
  function hf() {
    if (tt === 4 || tt === 3) {
      tt = 0;
      var e = va;
      va = null, Eb();
      var t = Rn, l = ji, i = Vn, u = Vh, s = (i & 335544064) === i ? 10262 : 10256;
      if ((l.subtreeFlags & s) !== 0 || (l.flags & s) !== 0 ? tt = 5 : (tt = 0, ji = Rn = null, Kh(t, t.pendingLanes)), s = t.pendingLanes, s === 0 && (Yl = null), _s(i), l = l.stateNode, Ft && typeof Ft.onCommitFiberRoot == "function")
        try {
          Ft.onCommitFiberRoot(
            Xa,
            l,
            void 0,
            (l.current.flags & 128) === 128
          );
        } catch {
        }
      if (u !== null) {
        l = J.T, s = ie.p, ie.p = 2, J.T = null;
        try {
          for (var g = t.onRecoverableError, S = 0; S < u.length; S++) {
            var T = u[S];
            g(T.value, {
              componentStack: T.stack
            });
          }
        } finally {
          J.T = l, ie.p = s;
        }
      }
      if (u = ya, g = xa, xa = null, u !== null && (ya = null, g === null && (g = []), e !== null))
        for (T = 0; T < u.length; T++)
          l = (0, u[T])(
            g
          ), l !== void 0 && e.finished.finally(l);
      (Vn & 3) !== 0 && mu(), Pn(t), s = t.pendingLanes, (i & 261930) !== 0 && (s & 42) !== 0 ? t === fu ? Ao++ : (Ao = 0, fu = t) : (Ao = 0, fu = null), Do(0);
    }
  }
  function Kh(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, so(t)));
  }
  function mu() {
    return va !== null && (va.skipTransition(), va = null), gf(), mf(), hf(), vf();
  }
  function vf() {
    if (tt !== 5) return !1;
    var e = Rn, t = cf;
    cf = 0;
    var l = _s(Vn), i = J.T, u = ie.p;
    try {
      ie.p = 32 > l ? 32 : l, J.T = null, l = ff, ff = null;
      var s = Rn, g = Vn;
      if (tt = 0, ji = Rn = null, Vn = 0, (Pe & 6) !== 0) throw Error(r(331));
      var S = Pe;
      if (Pe |= 4, Lh(s.current), Nh(
        s,
        s.current,
        g,
        l
      ), Pe = S, Do(0, !1), Ft && typeof Ft.onPostCommitFiberRoot == "function")
        try {
          Ft.onPostCommitFiberRoot(Xa, s);
        } catch {
        }
      return !0;
    } finally {
      ie.p = u, J.T = i, Kh(e, t);
    }
  }
  function Jh(e, t, l) {
    t = cn(l, t), t = Nc(e.stateNode, t, 2), e = Hl(e, t, 2), e !== null && (Qa(e, 2), Pn(e));
  }
  function ke(e, t, l) {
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
          if (typeof t.type.getDerivedStateFromError == "function" || typeof i.componentDidCatch == "function" && (Yl === null || !Yl.has(i))) {
            e = cn(l, e), l = $m(2), i = Hl(t, l, 2), i !== null && (Qm(
              l,
              i,
              t,
              e
            ), Qa(i, 2), Pn(i));
            break;
          }
        }
        t = t.return;
      }
  }
  function yf(e, t, l) {
    var i = e.pingCache;
    if (i === null) {
      i = e.pingCache = new lC();
      var u = /* @__PURE__ */ new Set();
      i.set(t, u);
    } else
      u = i.get(t), u === void 0 && (u = /* @__PURE__ */ new Set(), i.set(t, u));
    u.has(l) || (uf = !0, u.add(l), e = fC.bind(null, e, t, l), t.then(e, e));
  }
  function fC(e, t, l) {
    var i = e.pingCache;
    i !== null && i.delete(t), e.pingedLanes |= e.suspendedLanes & l, e.warmLanes &= ~l, Qe === e && (ze & l) === l && ((lt === 4 || lt === 3 && (ze & 62914560) === ze && 300 > Yt() - uu) && (Pe & 2) === 0 ? Sa(e, 0) : ru |= l, ha === ze && (ha = 0)), Pn(e);
  }
  function Wh(e, t) {
    t === 0 && (t = Ip()), e = hi(e, t), e !== null && (Qa(e, t), Pn(e));
  }
  function dC(e) {
    var t = e.memoizedState, l = 0;
    t !== null && (l = t.retryLane), Wh(e, l);
  }
  function pC(e, t) {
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
  function gC(e, t) {
    return bs(e, t);
  }
  var wa = null, _a = null, xf = !1, hu = !1, bf = !1, Xl = 0;
  function Pn(e) {
    e !== _a && e.next === null && (_a === null ? wa = _a = e : _a = _a.next = e), hu = !0, xf || (xf = !0, hC());
  }
  function Do(e, t) {
    if (!bf && hu) {
      bf = !0;
      do
        for (var l = !1, i = wa; i !== null; ) {
          if (e !== 0) {
            var u = i.pendingLanes;
            if (u === 0) var s = 0;
            else {
              var g = i.suspendedLanes, S = i.pingedLanes;
              s = (1 << 31 - Xt(42 | e) + 1) - 1, s &= u & ~(g & ~S), s = s & 201326741 ? s & 201326741 | 1 : s ? s | 2 : 0;
            }
            s !== 0 && (l = !0, lv(i, s));
          } else
            s = ze, s = rr(
              i,
              i === Qe ? s : 0,
              i.cancelPendingCommit !== null || i.timeoutHandle !== -1
            ), (s & 3) === 0 || $a(i, s) || (l = !0, lv(i, s));
          i = i.next;
        }
      while (l);
      bf = !1;
    }
  }
  function mC() {
    ev();
  }
  function ev() {
    hu = xf = !1;
    var e = 0;
    Xl !== 0 && TC() && (e = Xl);
    for (var t = Yt(), l = null, i = wa; i !== null; ) {
      var u = i.next, s = tv(i, t);
      s === 0 ? (i.next = null, l === null ? wa = u : l.next = u, u === null && (_a = l)) : (l = i, (e !== 0 || (s & 3) !== 0) && (hu = !0)), i = u;
    }
    tt !== 0 && tt !== 5 || Do(e), Xl !== 0 && (Xl = 0);
  }
  function tv(e, t) {
    for (var l = e.suspendedLanes, i = e.pingedLanes, u = e.expirationTimes, s = e.pendingLanes & -62914561; 0 < s; ) {
      var g = 31 - Xt(s), S = 1 << g, T = u[g];
      T === -1 ? ((S & l) === 0 || (S & i) !== 0) && (u[g] = Nb(S, t)) : T <= t && (e.expiredLanes |= S), s &= ~S;
    }
    if (t = Qe, l = ze, l = rr(
      e,
      e === t ? l : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), i = e.callbackNode, l === 0 || e === t && (Ge === 2 || Ge === 9) || e.cancelPendingCommit !== null)
      return i !== null && i !== null && Ss(i), e.callbackNode = null, e.callbackPriority = 0;
    if ((l & 3) === 0 || $a(e, l)) {
      if (t = l & -l, t === e.callbackPriority) return t;
      switch (i !== null && Ss(i), _s(l)) {
        case 2:
        case 8:
          l = Up;
          break;
        case 32:
          l = lr;
          break;
        case 268435456:
          l = Lp;
          break;
        default:
          l = lr;
      }
      return i = nv.bind(null, e), l = bs(l, i), e.callbackPriority = t, e.callbackNode = l, t;
    }
    return i !== null && i !== null && Ss(i), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function nv(e, t) {
    if (tt !== 0 && tt !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var l = e.callbackNode;
    if (mu() && e.callbackNode !== l)
      return null;
    var i = ze;
    return i = rr(
      e,
      e === Qe ? i : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), i === 0 ? null : (Bh(e, i, t), tv(e, Yt()), e.callbackNode != null && e.callbackNode === l ? nv.bind(null, e) : null);
  }
  function lv(e, t) {
    if (mu()) return null;
    Bh(e, t, !0);
  }
  function hC() {
    AC(function() {
      (Pe & 6) !== 0 ? bs(
        zp,
        mC
      ) : ev();
    });
  }
  function Sf() {
    if (Xl === 0) {
      var e = Ci;
      e === 0 && (e = ir, ir <<= 1, (ir & 261888) === 0 && (ir = 256)), Xl = e;
    }
    return Xl;
  }
  function iv(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : dr(e);
  }
  function vC(e, t, l, i, u) {
    if (t === "submit" && l && l.stateNode === u) {
      var s = iv(
        (u[Ht] || null).action
      ), g = i.submitter;
      g && (t = (t = g[Ht] || null) ? iv(t.formAction) : g.getAttribute("formAction"), t !== null && (s = t, g = null));
      var S = new hr(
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
                if (Xl !== 0) {
                  var T = new FormData(u, g);
                  Oc(
                    l,
                    {
                      pending: !0,
                      data: T,
                      method: u.method,
                      action: s
                    },
                    null,
                    T
                  );
                }
              } else
                typeof s == "function" && (S.preventDefault(), T = new FormData(u, g), Oc(
                  l,
                  {
                    pending: !0,
                    data: T,
                    method: u.method,
                    action: s
                  },
                  s,
                  T
                ));
            },
            currentTarget: u
          }
        ]
      });
    }
  }
  for (var Cf = 0; Cf < Fs.length; Cf++) {
    var wf = Fs[Cf], yC = wf.toLowerCase(), xC = wf[0].toUpperCase() + wf.slice(1);
    Cn(
      yC,
      "on" + xC
    );
  }
  Cn(Dg, "onAnimationEnd"), Cn(Mg, "onAnimationIteration"), Cn(jg, "onAnimationStart"), Cn("dblclick", "onDoubleClick"), Cn("focusin", "onFocus"), Cn("focusout", "onBlur"), Cn(OS, "onTransitionRun"), Cn(AS, "onTransitionStart"), Cn(DS, "onTransitionCancel"), Cn(Ng, "onTransitionEnd"), Fi("onMouseEnter", ["mouseout", "mouseover"]), Fi("onMouseLeave", ["mouseout", "mouseover"]), Fi("onPointerEnter", ["pointerout", "pointerover"]), Fi("onPointerLeave", ["pointerout", "pointerover"]), pi(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), pi(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), pi("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), pi(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), pi(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), pi(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var Mo = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), bC = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Mo)
  );
  function av(e, t) {
    t = (t & 4) !== 0;
    for (var l = 0; l < e.length; l++) {
      var i = e[l], u = i.event;
      i = i.listeners;
      e: {
        var s = void 0;
        if (t)
          for (var g = i.length - 1; 0 <= g; g--) {
            var S = i[g], T = S.instance, L = S.currentTarget;
            if (S = S.listener, T !== s && u.isPropagationStopped())
              break e;
            s = S, u.currentTarget = L;
            try {
              s(u);
            } catch (q) {
              xr(q);
            }
            u.currentTarget = null, s = T;
          }
        else
          for (g = 0; g < i.length; g++) {
            if (S = i[g], T = S.instance, L = S.currentTarget, S = S.listener, T !== s && u.isPropagationStopped())
              break e;
            s = S, u.currentTarget = L;
            try {
              s(u);
            } catch (q) {
              xr(q);
            }
            u.currentTarget = null, s = T;
          }
      }
    }
  }
  function je(e, t) {
    var l = t[kp];
    l === void 0 && (l = t[kp] = /* @__PURE__ */ new Set());
    var i = e + "__bubble";
    l.has(i) || (ov(t, e, 2, !1), l.add(i));
  }
  function _f(e, t, l) {
    var i = 0;
    t && (i |= 4), ov(
      l,
      e,
      i,
      t
    );
  }
  var vu = "_reactListening" + Math.random().toString(36).slice(2);
  function Ef(e) {
    if (!e[vu]) {
      e[vu] = !0, Xp.forEach(function(l) {
        l !== "selectionchange" && (bC.has(l) || _f(l, !1, e), _f(l, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[vu] || (t[vu] = !0, _f("selectionchange", !1, t));
    }
  }
  function ov(e, t, l, i) {
    switch (Qv(t)) {
      case 2:
        var u = d1;
        break;
      case 8:
        u = p1;
        break;
      default:
        u = Yf;
    }
    l = u.bind(
      null,
      t,
      l,
      e
    ), u = void 0, !js || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (u = !0), i ? u !== void 0 ? e.addEventListener(t, l, {
      capture: !0,
      passive: u
    }) : e.addEventListener(t, l, !0) : u !== void 0 ? e.addEventListener(t, l, {
      passive: u
    }) : e.addEventListener(t, l, !1);
  }
  function Rf(e, t, l, i, u) {
    var s = i;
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
            if (g = di(S), g === null) return;
            if (T = g.tag, T === 5 || T === 6 || T === 26 || T === 27) {
              i = s = g;
              continue e;
            }
            S = S.parentNode;
          }
        }
        i = i.return;
      }
    og(function() {
      var L = s, q = Ds(l), X = [];
      e: {
        var z = zg.get(e);
        if (z !== void 0) {
          var B = hr, oe = e;
          switch (e) {
            case "keypress":
              if (gr(l) === 0) break e;
            case "keydown":
            case "keyup":
              B = iS;
              break;
            case "focusin":
              oe = "focus", B = Ls;
              break;
            case "focusout":
              oe = "blur", B = Ls;
              break;
            case "beforeblur":
            case "afterblur":
              B = Ls;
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
              B = sg;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              B = Fb;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              B = sS;
              break;
            case Dg:
            case Mg:
            case jg:
              B = Qb;
              break;
            case Ng:
              B = fS;
              break;
            case "scroll":
            case "scrollend":
              B = kb;
              break;
            case "wheel":
              B = pS;
              break;
            case "copy":
            case "cut":
            case "paste":
              B = Kb;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              B = fg;
              break;
            case "submit":
              B = rS;
              break;
            case "toggle":
            case "beforetoggle":
              B = mS;
          }
          var de = (t & 4) !== 0, Oe = !de && (e === "scroll" || e === "scrollend"), U = de ? z !== null ? z + "Capture" : null : z;
          de = [];
          for (var D = L, P; D !== null; ) {
            var F = D;
            if (P = F.stateNode, F = F.tag, F !== 5 && F !== 26 && F !== 27 || P === null || U === null || (F = Ja(D, U), F != null && de.push(
              jo(D, F, P)
            )), Oe) break;
            D = D.return;
          }
          0 < de.length && (z = new B(
            z,
            oe,
            null,
            l,
            q
          ), X.push({ event: z, listeners: de }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (B = e === "mouseover" || e === "pointerover", z = e === "mouseout" || e === "pointerout", B && l !== As && (oe = l.relatedTarget || l.fromElement) && (di(oe) || oe[Gi]))
            break e;
          (z || B) && (oe = q.window === q ? q : (B = q.ownerDocument) ? B.defaultView || B.parentWindow : window, z ? (B = l.relatedTarget || l.toElement, z = L, B = B ? di(B) : null, B !== null && (Oe = f(B), de = B.tag, B !== Oe || de !== 5 && de !== 27 && de !== 6) && (B = null)) : (z = null, B = L), z !== B && (de = sg, F = "onMouseLeave", U = "onMouseEnter", D = "mouse", (e === "pointerout" || e === "pointerover") && (de = fg, F = "onPointerLeave", U = "onPointerEnter", D = "pointer"), Oe = z == null ? oe : Ka(z), P = B == null ? oe : Ka(B), oe = new de(
            F,
            D + "leave",
            z,
            l,
            q
          ), oe.target = Oe, oe.relatedTarget = P, F = null, di(q) === L && (de = new de(
            U,
            D + "enter",
            B,
            l,
            q
          ), de.target = P, de.relatedTarget = Oe, F = de), Oe = F, de = z && B ? H(
            z,
            B,
            SC
          ) : null, z !== null && rv(
            X,
            oe,
            z,
            de,
            !1
          ), B !== null && Oe !== null && rv(
            X,
            Oe,
            B,
            de,
            !0
          )));
        }
        e: {
          if (z = L ? Ka(L) : window, B = z.nodeName && z.nodeName.toLowerCase(), B === "select" || B === "input" && z.type === "file")
            var fe = xg;
          else if (vg(z))
            if (bg)
              fe = ES;
            else {
              fe = wS;
              var Ue = CS;
            }
          else
            B = z.nodeName, !B || B.toLowerCase() !== "input" || z.type !== "checkbox" && z.type !== "radio" ? L && Os(L.elementType) && (fe = xg) : fe = _S;
          if (fe && (fe = fe(e, L))) {
            yg(
              X,
              fe,
              l,
              q
            );
            break e;
          }
          Ue && Ue(e, z, L);
        }
        switch (Ue = L ? Ka(L) : window, e) {
          case "focusin":
            (vg(Ue) || Ue.contentEditable === "true") && (Ji = Ue, Gs = L, oo = null);
            break;
          case "focusout":
            oo = Gs = Ji = null;
            break;
          case "mousedown":
            ks = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ks = !1, Og(X, l, q);
            break;
          case "selectionchange":
            if (TS) break;
          case "keydown":
          case "keyup":
            Og(X, l, q);
        }
        var ve;
        if (Is)
          e: {
            switch (e) {
              case "compositionstart":
                var be = "onCompositionStart";
                break e;
              case "compositionend":
                be = "onCompositionEnd";
                break e;
              case "compositionupdate":
                be = "onCompositionUpdate";
                break e;
            }
            be = void 0;
          }
        else
          Ki ? mg(e, l) && (be = "onCompositionEnd") : e === "keydown" && l.keyCode === 229 && (be = "onCompositionStart");
        be && (dg && l.locale !== "ko" && (Ki || be !== "onCompositionStart" ? be === "onCompositionEnd" && Ki && (ve = rg()) : (Ol = q, Ns = "value" in Ol ? Ol.value : Ol.textContent, Ki = !0)), Ue = yu(L, be), 0 < Ue.length && (be = new cg(
          be,
          e,
          null,
          l,
          q
        ), X.push({ event: be, listeners: Ue }), ve ? be.data = ve : (ve = hg(l), ve !== null && (be.data = ve)))), (ve = vS ? yS(e, l) : xS(e, l)) && (be = yu(L, "onBeforeInput"), 0 < be.length && (Ue = new cg(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          q
        ), X.push({
          event: Ue,
          listeners: be
        }), Ue.data = ve)), vC(
          X,
          e,
          L,
          l,
          q
        );
      }
      av(X, t);
    });
  }
  function jo(e, t, l) {
    return {
      instance: e,
      listener: t,
      currentTarget: l
    };
  }
  function yu(e, t) {
    for (var l = t + "Capture", i = []; e !== null; ) {
      var u = e, s = u.stateNode;
      if (u = u.tag, u !== 5 && u !== 26 && u !== 27 || s === null || (u = Ja(e, l), u != null && i.unshift(
        jo(e, u, s)
      ), u = Ja(e, t), u != null && i.push(
        jo(e, u, s)
      )), e.tag === 3) return i;
      e = e.return;
    }
    return [];
  }
  function SC(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function rv(e, t, l, i, u) {
    for (var s = t._reactName, g = []; l !== null && l !== i; ) {
      var S = l, T = S.alternate, L = S.stateNode;
      if (S = S.tag, T !== null && T === i) break;
      S !== 5 && S !== 26 && S !== 27 || L === null || (T = L, u ? (L = Ja(l, s), L != null && g.unshift(
        jo(l, L, T)
      )) : u || (L = Ja(l, s), L != null && g.push(
        jo(l, L, T)
      ))), l = l.return;
    }
    g.length !== 0 && e.push({ event: t, listeners: g });
  }
  var CC = /\r\n?/g, wC = /\u0000|\uFFFD/g;
  function uv(e) {
    return (typeof e == "string" ? e : "" + e).replace(CC, `
`).replace(wC, "");
  }
  function sv(e, t) {
    return t = uv(t), uv(e) === t;
  }
  function Ye(e, t, l, i, u, s) {
    switch (l) {
      case "children":
        if (typeof i == "string")
          t === "body" || t === "textarea" && i === "" || $i(e, i);
        else if (typeof i == "number" || typeof i == "bigint")
          t !== "body" && $i(e, "" + i);
        else return;
        break;
      case "className":
        fr(e, "class", i);
        break;
      case "tabIndex":
        fr(e, "tabindex", i);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        fr(e, l, i);
        break;
      case "style":
        ig(e, i, s);
        return;
      case "data":
        if (t !== "object") {
          fr(e, "data", i);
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
        i = dr(i), e.setAttribute(l, i);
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
          typeof s == "function" && (l === "formAction" ? (t !== "input" && Ye(e, t, "name", u.name, u, null), Ye(
            e,
            t,
            "formEncType",
            u.formEncType,
            u,
            null
          ), Ye(
            e,
            t,
            "formMethod",
            u.formMethod,
            u,
            null
          ), Ye(
            e,
            t,
            "formTarget",
            u.formTarget,
            u,
            null
          )) : (Ye(e, t, "encType", u.encType, u, null), Ye(e, t, "method", u.method, u, null), Ye(e, t, "target", u.target, u, null)));
        if (i == null || typeof i == "symbol" || typeof i == "boolean") {
          e.removeAttribute(l);
          break;
        }
        i = dr(i), e.setAttribute(l, i);
        break;
      case "onClick":
        i != null && (e.onclick = Dn);
        return;
      case "onScroll":
        i != null && je("scroll", e);
        return;
      case "onScrollEnd":
        i != null && je("scrollend", e);
        return;
      case "dangerouslySetInnerHTML":
        if (i != null) {
          if (typeof i != "object" || !("__html" in i))
            throw Error(r(61));
          if (l = i.__html, l != null) {
            if (u.children != null) throw Error(r(60));
            (s != null ? s.__html : void 0) !== l && (e.innerHTML = l);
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
        l = dr(i), e.setAttributeNS(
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
        je("beforetoggle", e), je("toggle", e), cr(e, "popover", i);
        break;
      case "xlinkActuate":
        el(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          i
        );
        break;
      case "xlinkArcrole":
        el(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          i
        );
        break;
      case "xlinkRole":
        el(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          i
        );
        break;
      case "xlinkShow":
        el(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          i
        );
        break;
      case "xlinkTitle":
        el(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          i
        );
        break;
      case "xlinkType":
        el(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          i
        );
        break;
      case "xmlBase":
        el(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          i
        );
        break;
      case "xmlLang":
        el(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          i
        );
        break;
      case "xmlSpace":
        el(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          i
        );
        break;
      case "is":
        cr(e, "is", i);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N")
          l = qb.get(l) || l, cr(e, l, i);
        else return;
    }
    He = !0;
  }
  function Tf(e, t, l, i, u, s) {
    switch (l) {
      case "style":
        ig(e, i, s);
        return;
      case "dangerouslySetInnerHTML":
        if (i != null) {
          if (typeof i != "object" || !("__html" in i))
            throw Error(r(61));
          if (l = i.__html, l != null) {
            if (u.children != null) throw Error(r(60));
            (s != null ? s.__html : void 0) !== l && (e.innerHTML = l);
          }
        }
        break;
      case "children":
        if (typeof i == "string") $i(e, i);
        else if (typeof i == "number" || typeof i == "bigint")
          $i(e, "" + i);
        else return;
        break;
      case "onScroll":
        i != null && je("scroll", e);
        return;
      case "onScrollEnd":
        i != null && je("scrollend", e);
        return;
      case "onClick":
        i != null && (e.onclick = Dn);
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
        if (!$p.hasOwnProperty(l))
          e: {
            if (l[0] === "o" && l[1] === "n" && (u = l.endsWith("Capture"), s = l.slice(2, u ? l.length - 7 : void 0), t = e[Ht] || null, t = t != null ? t[l] : null, typeof t == "function" && e.removeEventListener(s, t, u), typeof i == "function")) {
              typeof t != "function" && t !== null && (l in e ? e[l] = null : e.hasAttribute(l) && e.removeAttribute(l)), e.addEventListener(s, i, u);
              break e;
            }
            He = !0, l in e ? e[l] = i : i === !0 ? e.setAttribute(l, "") : cr(e, l, i);
          }
        return;
    }
    He = !0;
  }
  function Et(e, t, l) {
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
        je("error", e), je("load", e);
        var i = !1, u = !1, s;
        for (s in l)
          if (l.hasOwnProperty(s)) {
            var g = l[s];
            if (g != null)
              switch (s) {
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
                  Ye(e, t, s, g, l, null);
              }
          }
        u && Ye(e, t, "srcSet", l.srcSet, l, null), i && Ye(e, t, "src", l.src, l, null);
        return;
      case "input":
        je("invalid", e);
        var S = s = g = u = null, T = null, L = null;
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
                  L = q;
                  break;
                case "value":
                  s = q;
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
                  Ye(e, t, i, q, l, null);
              }
          }
        eg(
          e,
          s,
          S,
          T,
          L,
          g,
          u,
          !1
        );
        return;
      case "select":
        je("invalid", e), i = g = s = null;
        for (u in l)
          if (l.hasOwnProperty(u) && (S = l[u], S != null))
            switch (u) {
              case "value":
                s = S;
                break;
              case "defaultValue":
                g = S;
                break;
              case "multiple":
                i = S;
              default:
                Ye(e, t, u, S, l, null);
            }
        t = s, l = g, e.multiple = !!i, t != null ? Xi(e, !!i, t, !1) : l != null && Xi(e, !!i, l, !0);
        return;
      case "textarea":
        je("invalid", e), s = u = i = null;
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
                s = S;
                break;
              case "dangerouslySetInnerHTML":
                if (S != null) throw Error(r(91));
                break;
              default:
                Ye(e, t, g, S, l, null);
            }
        ng(e, i, u, s);
        return;
      case "option":
        for (T in l)
          if (l.hasOwnProperty(T) && (i = l[T], i != null))
            switch (T) {
              case "selected":
                e.selected = i && typeof i != "function" && typeof i != "symbol";
                break;
              default:
                Ye(e, t, T, i, l, null);
            }
        return;
      case "dialog":
        je("beforetoggle", e), je("toggle", e), je("cancel", e), je("close", e);
        break;
      case "iframe":
      case "object":
        je("load", e);
        break;
      case "video":
      case "audio":
        for (i = 0; i < Mo.length; i++)
          je(Mo[i], e);
        break;
      case "image":
        je("error", e), je("load", e);
        break;
      case "details":
        je("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        je("error", e), je("load", e);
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
                Ye(e, t, L, i, l, null);
            }
        return;
      default:
        if (Os(t)) {
          for (q in l)
            l.hasOwnProperty(q) && (i = l[q], i !== void 0 && Tf(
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
      l.hasOwnProperty(S) && (i = l[S], i != null && Ye(e, t, S, i, l, null));
  }
  var _C = {};
  function EC(e, t, l, i) {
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
        var u = null, s = null, g = null, S = null, T = null, L = null, q = null;
        for (B in l) {
          var X = l[B];
          if (l.hasOwnProperty(B) && X != null)
            switch (B) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                T = X;
              default:
                i.hasOwnProperty(B) || Ye(e, t, B, null, i, X);
            }
        }
        for (var z in i) {
          var B = i[z];
          if (X = l[z], i.hasOwnProperty(z) && (B != null || X != null))
            switch (z) {
              case "type":
                B !== X && (He = !0), s = B;
                break;
              case "name":
                B !== X && (He = !0), u = B;
                break;
              case "checked":
                B !== X && (He = !0), L = B;
                break;
              case "defaultChecked":
                B !== X && (He = !0), q = B;
                break;
              case "value":
                B !== X && (He = !0), g = B;
                break;
              case "defaultValue":
                B !== X && (He = !0), S = B;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (B != null)
                  throw Error(r(137, t));
                break;
              default:
                B !== X && Ye(
                  e,
                  t,
                  z,
                  B,
                  i,
                  X
                );
            }
        }
        Rs(
          e,
          g,
          S,
          T,
          L,
          q,
          s,
          u
        );
        return;
      case "select":
        B = g = S = z = null;
        for (s in l)
          if (T = l[s], l.hasOwnProperty(s) && T != null)
            switch (s) {
              case "value":
                break;
              case "multiple":
                B = T;
              default:
                i.hasOwnProperty(s) || Ye(
                  e,
                  t,
                  s,
                  null,
                  i,
                  T
                );
            }
        for (u in i)
          if (s = i[u], T = l[u], i.hasOwnProperty(u) && (s != null || T != null))
            switch (u) {
              case "value":
                s !== T && (He = !0), z = s;
                break;
              case "defaultValue":
                s !== T && (He = !0), S = s;
                break;
              case "multiple":
                s !== T && (He = !0), g = s;
              default:
                s !== T && Ye(
                  e,
                  t,
                  u,
                  s,
                  i,
                  T
                );
            }
        t = S, l = g, i = B, z != null ? Xi(e, !!l, z, !1) : !!i != !!l && (t != null ? Xi(e, !!l, t, !0) : Xi(e, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        B = z = null;
        for (S in l)
          if (u = l[S], l.hasOwnProperty(S) && u != null && !i.hasOwnProperty(S))
            switch (S) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ye(e, t, S, null, i, u);
            }
        for (g in i)
          if (u = i[g], s = l[g], i.hasOwnProperty(g) && (u != null || s != null))
            switch (g) {
              case "value":
                u !== s && (He = !0), z = u;
                break;
              case "defaultValue":
                u !== s && (He = !0), B = u;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (u != null) throw Error(r(91));
                break;
              default:
                u !== s && Ye(e, t, g, u, i, s);
            }
        tg(e, z, B);
        return;
      case "option":
        for (var oe in l)
          if (z = l[oe], l.hasOwnProperty(oe) && z != null && !i.hasOwnProperty(oe))
            switch (oe) {
              case "selected":
                e.selected = !1;
                break;
              default:
                Ye(
                  e,
                  t,
                  oe,
                  null,
                  i,
                  z
                );
            }
        for (T in i)
          if (z = i[T], B = l[T], i.hasOwnProperty(T) && z !== B && (z != null || B != null))
            switch (T) {
              case "selected":
                z !== B && (He = !0), e.selected = z && typeof z != "function" && typeof z != "symbol";
                break;
              default:
                Ye(
                  e,
                  t,
                  T,
                  z,
                  i,
                  B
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
        for (var de in l)
          z = l[de], l.hasOwnProperty(de) && z != null && !i.hasOwnProperty(de) && Ye(e, t, de, null, i, z);
        for (L in i)
          if (z = i[L], B = l[L], i.hasOwnProperty(L) && z !== B && (z != null || B != null))
            switch (L) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (z != null)
                  throw Error(r(137, t));
                break;
              default:
                Ye(
                  e,
                  t,
                  L,
                  z,
                  i,
                  B
                );
            }
        return;
      default:
        if (Os(t)) {
          for (var Oe in l)
            z = l[Oe], l.hasOwnProperty(Oe) && z !== void 0 && !i.hasOwnProperty(Oe) && Tf(
              e,
              t,
              Oe,
              void 0,
              i,
              z
            );
          for (q in i)
            z = i[q], B = l[q], !i.hasOwnProperty(q) || z === B || z === void 0 && B === void 0 || Tf(
              e,
              t,
              q,
              z,
              i,
              B
            );
          return;
        }
    }
    for (var U in l)
      z = l[U], l.hasOwnProperty(U) && z != null && !i.hasOwnProperty(U) && Ye(e, t, U, null, i, z);
    for (X in i)
      z = i[X], B = l[X], !i.hasOwnProperty(X) || z === B || z == null && B == null || Ye(e, t, X, z, i, B);
  }
  function cv(e) {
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
  function RC() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, l = performance.getEntriesByType("resource"), i = 0; i < l.length; i++) {
        var u = l[i], s = u.transferSize, g = u.initiatorType, S = u.duration;
        if (s && S && cv(g)) {
          for (g = 0, S = u.responseEnd, i += 1; i < l.length; i++) {
            var T = l[i], L = T.startTime;
            if (L > S) break;
            var q = T.transferSize, X = T.initiatorType;
            q && cv(X) && (T = T.responseEnd, g += q * (T < S ? 1 : (S - L) / (T - L)));
          }
          if (--i, t += 8 * (s + g) / (u.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var Of = null, Af = null;
  function No(e) {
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
  function pv(e, t, l, i) {
    return l = No(
      l
    ).createElement(e), l[bt] = i, l[Ht] = t, Et(l, e, t), ht(l), l;
  }
  function Df(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Mf = null;
  function TC() {
    var e = window.event;
    return e && e.type === "popstate" ? e === Mf ? !1 : (Mf = e, !0) : (Mf = null, !1);
  }
  var jf = typeof setTimeout == "function" ? setTimeout : void 0, OC = typeof clearTimeout == "function" ? clearTimeout : void 0, gv = typeof Promise == "function" ? Promise : void 0, mv = typeof requestAnimationFrame == "function" ? requestAnimationFrame : jf, AC = typeof queueMicrotask == "function" ? queueMicrotask : typeof gv < "u" ? function(e) {
    return gv.resolve(null).then(e).catch(DC);
  } : jf;
  function DC(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function $l(e) {
    return e === "head";
  }
  function hv(e, t) {
    var l = t, i = 0;
    do {
      var u = l.nextSibling;
      if (e.removeChild(l), u && u.nodeType === 8)
        if (l = u.data, l === "/$" || l === "/&") {
          if (i === 0) {
            e.removeChild(u), Ma(t);
            return;
          }
          i--;
        } else if (l === "$" || l === "$?" || l === "$~" || l === "$!" || l === "&")
          i++;
        else if (l === "html")
          Pf(
            e.ownerDocument.documentElement
          );
        else if (l === "head") {
          l = e.ownerDocument.head, Pf(l);
          for (var s = l.firstChild; s; ) {
            var g = s.nextSibling, S = s.nodeName;
            s[Za] || S === "SCRIPT" || S === "STYLE" || S === "LINK" && s.rel.toLowerCase() === "stylesheet" || l.removeChild(s), s = g;
          }
        } else
          l === "body" && Pf(e.ownerDocument.body);
      l = u;
    } while (l);
    Ma(t);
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
          var s = t[u];
          0 < s.width && 0 < s.height && i++;
        }
      i === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + l.paddingTop, e.marginBottom = "-" + l.paddingBottom);
    }
  }
  function xv(e, t) {
    e = e.style, t = t.style;
    var l = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    e.viewTransitionName = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), l = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, e.viewTransitionClass = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (l = t.display, e.display = l == null || typeof l == "boolean" ? "" : l, l = t.margin, l != null ? e.margin = l : (l = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = l == null || typeof l == "boolean" ? "" : l, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function MC(e, t, l) {
    return l = l.ownerDocument.defaultView, {
      rect: e,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= l.innerHeight && e.left <= l.innerWidth
    };
  }
  function Nf(e) {
    var t = e.getBoundingClientRect(), l = getComputedStyle(e);
    return MC(t, l, e);
  }
  function jC(e) {
    return e.documentElement.clientHeight;
  }
  function NC(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function zC(e, t, l, i, u, s, g, S, T) {
    var L = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var q = L.startViewTransition({
        update: function() {
          var z = L.defaultView, B = z.navigation && z.navigation.transition, oe = L.fonts.status;
          i();
          var de = [];
          if (oe === "loaded" && (jC(L), L.fonts.status === "loading" && de.push(L.fonts.ready)), oe = de.length, e !== null)
            for (var Oe = e.suspenseyImages, U = 0, D = 0; D < Oe.length; D++) {
              var P = Oe[D];
              if (!P.complete) {
                var F = P.getBoundingClientRect();
                if (0 < F.bottom && 0 < F.right && F.top < z.innerHeight && F.left < z.innerWidth) {
                  if (U += Pv(P), U > Su) {
                    de.length = oe;
                    break;
                  }
                  P = new Promise(
                    NC.bind(P)
                  ), de.push(P);
                }
              }
            }
          if (0 < de.length)
            return z = Promise.race([
              Promise.all(de),
              new Promise(function(fe) {
                return setTimeout(fe, 500);
              })
            ]).then(u, u), (B ? Promise.allSettled([B.finished, z]) : z).then(s, s);
          if (u(), B)
            return B.finished.then(
              s,
              s
            );
          s();
        },
        types: l
      });
      L.__reactViewTransition = q;
      var X = [];
      return q.ready.then(
        function() {
          for (var z = L.documentElement.getAnimations({
            subtree: !0
          }), B = 0; B < z.length; B++) {
            var oe = z[B], de = oe.effect, Oe = de.pseudoElement;
            if (Oe != null && Oe.startsWith("::view-transition")) {
              X.push(oe), oe = de.getKeyframes();
              for (var U = Oe = void 0, D = !0, P = 0; P < oe.length; P++) {
                var F = oe[P], fe = F.width;
                if (Oe === void 0) Oe = fe;
                else if (Oe !== fe) {
                  D = !1;
                  break;
                }
                if (fe = F.height, U === void 0) U = fe;
                else if (U !== fe) {
                  D = !1;
                  break;
                }
                delete F.width, delete F.height, F.transform === "none" && delete F.transform;
              }
              D && Oe !== void 0 && U !== void 0 && (de.setKeyframes(oe), D = getComputedStyle(
                de.target,
                de.pseudoElement
              ), D.width !== Oe || D.height !== U) && (D = oe[0], D.width = Oe, D.height = U, D = oe[oe.length - 1], D.width = Oe, D.height = U, de.setKeyframes(oe));
            }
          }
          g();
        },
        function(z) {
          L.__reactViewTransition === q && (L.__reactViewTransition = null);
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
        for (var z = 0; z < X.length; z++)
          X[z].cancel();
        L.__reactViewTransition === q && (L.__reactViewTransition = null), S();
      }), q;
    } catch {
      return i(), u(), g(), null;
    }
  }
  function Ni(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  Ni.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : V({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
  }, Ni.prototype.getAnimations = function() {
    for (var e = this._scope, t = this._selector, l = e.getAnimations({ subtree: !0 }), i = [], u = 0; u < l.length; u++) {
      var s = l[u].effect;
      s !== null && s.target === e && s.pseudoElement === t && i.push(l[u]);
    }
    return i;
  }, Ni.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function bv(e) {
    return {
      name: e,
      group: new Ni("group", e),
      imagePair: new Ni("image-pair", e),
      old: new Ni("old", e),
      new: new Ni("new", e)
    };
  }
  function tn(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  tn.prototype.addEventListener = function(e, t, l) {
    var i = null, u = null;
    if (!(l != null && typeof l != "boolean" && (i = l.signal || null, i !== null && i.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var s = this._eventListeners;
      if (Cv(s, e, t, l) === -1) {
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
        ), i.addEventListener("abort", u, { once: !0 }), u = i.removeEventListener.bind(i, "abort", u)), i = Ea(l), s.push({
          type: e,
          listener: t,
          optionsOrUseCapture: l,
          attachedListener: S,
          cleanup: u
        }), v(
          this._fragmentFiber.child,
          !1,
          UC,
          e,
          S,
          i
        );
      }
      this._eventListeners = s;
    }
  };
  function UC(e, t, l, i) {
    return R(e).addEventListener(
      t,
      l,
      i
    ), !1;
  }
  tn.prototype.removeEventListener = function(e, t, l) {
    var i = this._eventListeners;
    if (i !== null && (t = Cv(
      i,
      e,
      t,
      l
    ), t !== -1)) {
      var u = i[t];
      l = u.attachedListener;
      var s = u.cleanup;
      u = Ea(u.optionsOrUseCapture), v(
        this._fragmentFiber.child,
        !1,
        LC,
        e,
        l,
        u
      ), i.splice(t, 1), s !== null && s();
    }
  };
  function LC(e, t, l, i) {
    return R(e).removeEventListener(
      t,
      l,
      i
    ), !1;
  }
  function Ea(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function Sv(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function Cv(e, t, l, i) {
    if (e.length === 0) return -1;
    i = Sv(i);
    for (var u = 0; u < e.length; u++) {
      var s = e[u];
      if (s.type === t && s.listener === l && Sv(s.optionsOrUseCapture) === i)
        return u;
    }
    return -1;
  }
  tn.prototype.dispatchEvent = function(e) {
    var t = b(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = R(t);
    var l = this._eventListeners;
    if (l !== null && 0 < l.length || !e.bubbles) {
      var i = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (l)
        for (var u = 0; u < l.length; u++) {
          var s = l[u];
          i.addEventListener(
            s.type,
            s.attachedListener,
            Ea(s.optionsOrUseCapture)
          );
        }
      if (t.appendChild(i), e = i.dispatchEvent(e), l)
        for (u = 0; u < l.length; u++)
          s = l[u], i.removeEventListener(
            s.type,
            s.attachedListener,
            Ea(s.optionsOrUseCapture)
          );
      return t.removeChild(i), e;
    }
    return t.dispatchEvent(e);
  }, tn.prototype.focus = function(e) {
    v(
      this._fragmentFiber.child,
      !0,
      wv,
      e,
      void 0,
      void 0
    );
  };
  function wv(e, t) {
    return e.tag === 6 ? !1 : (e = R(e), $C(e, t));
  }
  tn.prototype.focusLast = function(e) {
    var t = [];
    v(
      this._fragmentFiber.child,
      !0,
      zf,
      t,
      void 0,
      void 0
    );
    for (var l = t.length - 1; 0 <= l && !wv(t[l], e); l--) ;
  };
  function zf(e, t) {
    return t.push(e), !1;
  }
  tn.prototype.blur = function() {
    var e = b(
      this._fragmentFiber
    );
    e !== null && (e = R(e), e = No(e).activeElement, e !== null && v(
      this._fragmentFiber.child,
      !1,
      HC,
      e,
      void 0,
      void 0
    ));
  };
  function HC(e, t) {
    return e.tag === 6 ? !1 : (e = R(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  tn.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), v(
      this._fragmentFiber.child,
      !1,
      IC,
      e,
      void 0,
      void 0
    );
  };
  function IC(e, t) {
    return e.tag === 6 || (e = R(e), t.observe(e)), !1;
  }
  tn.prototype.unobserveUsing = function(e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      t.delete(e), v(
        this._fragmentFiber.child,
        !1,
        VC,
        e,
        void 0,
        void 0
      );
      for (var l = t = 0; l < Tn.length; l++) {
        var i = Tn[l];
        i.fragmentInstance === this && i.observer === e ? e.unobserve(i.instance) : Tn[t++] = i;
      }
      Tn.length = t;
    }
  };
  function VC(e, t) {
    return e.tag === 6 || (e = R(e), t.unobserve(e)), !1;
  }
  var Tn = [], Uf = !1;
  function PC(e, t, l) {
    Tn.push({
      fragmentInstance: e,
      observer: t,
      instance: l
    }), Uf || (Uf = !0, QC(function() {
      Uf = !1;
      var i = Tn;
      Tn = [];
      for (var u = 0; u < i.length; u++) {
        var s = i[u];
        s.observer.unobserve(s.instance);
      }
    }));
  }
  tn.prototype.getClientRects = function() {
    var e = [];
    return v(
      this._fragmentFiber.child,
      !1,
      BC,
      e,
      void 0,
      void 0
    ), e;
  };
  function BC(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var l = e.ownerDocument.createRange();
      l.selectNodeContents(e), t.push.apply(t, l.getClientRects());
    } else
      e = R(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  tn.prototype.getRootNode = function(e) {
    var t = b(
      this._fragmentFiber
    );
    return t === null ? this : R(t).getRootNode(e);
  }, tn.prototype.compareDocumentPosition = function(e) {
    var t = b(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var l = [];
    v(
      this._fragmentFiber.child,
      !1,
      zf,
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
    var s = w(this._fragmentFiber) ? t.parentElement : i;
    if (s == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    i = s.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, s = s.compareDocumentPosition(u) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var g = t.compareDocumentPosition(e), S = u.compareDocumentPosition(e), T = g & Node.DOCUMENT_POSITION_CONTAINED_BY || S & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return S = i && s && g & Node.DOCUMENT_POSITION_FOLLOWING && S & Node.DOCUMENT_POSITION_PRECEDING, t = i && t === e || s && u === e || T || S ? Node.DOCUMENT_POSITION_CONTAINED_BY : !i && t === e || !s && u === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : g, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || qC(
      t,
      this._fragmentFiber,
      l[0],
      l[l.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function qC(e, t, l, i, u) {
    var s = di(u);
    if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (l = !!s)
        e: {
          for (; s !== null; ) {
            if (s.tag === 7 && (s === t || s.alternate === t)) {
              l = !0;
              break e;
            }
            s = s.return;
          }
          l = !1;
        }
      return l;
    }
    if (e & Node.DOCUMENT_POSITION_CONTAINS) {
      if (s === null)
        return s = u.ownerDocument, u === s || u === s.documentElement || u === s.body;
      e: {
        for (s = t, t = b(t); s !== null; ) {
          if (!(s.tag !== 5 && s.tag !== 3 && s.tag !== 27 || s !== t && s.alternate !== t)) {
            s = !0;
            break e;
          }
          s = s.return;
        }
        s = !1;
      }
      return s;
    }
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!s) && !(t = s === l) && (t = H(
      l,
      s,
      A
    ), t === null ? t = !1 : (v(
      t,
      !0,
      N,
      s,
      l
    ), s = O, O = null, t = s !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!s) && !(t = s === i) && (t = H(
      i,
      s,
      A
    ), t === null ? t = !1 : (v(
      t,
      !0,
      j,
      s,
      i
    ), s = O, I = O = null, t = s !== null)), t) : !1;
  }
  function _v(e, t) {
    var l = e.ownerDocument.createRange();
    l.selectNodeContents(e), e = l.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  tn.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(r(566));
    var t = [];
    v(
      this._fragmentFiber.child,
      !1,
      zf,
      t,
      void 0,
      void 0
    );
    var l = e !== !1;
    if (t.length === 0) {
      var i = _(
        this._fragmentFiber
      );
      if (i = l ? i[1] || i[0] || b(this._fragmentFiber) : i[0] || i[1], i === null) return;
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
  function GC(e, t) {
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
          Ea(u.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (l = t._observers, l !== null && l.forEach(function(s) {
      for (var g = 0, S = 0; S < Tn.length; S++) {
        var T = Tn[S];
        (T.fragmentInstance !== t || T.observer !== s || T.instance !== e) && (Tn[g++] = T);
      }
      Tn.length = g, s.observe(e);
    }), Ev(e, t));
  }
  function kC(e, t) {
    var l = t._eventListeners;
    if (l !== null)
      for (var i = 0; i < l.length; i++) {
        var u = l[i];
        e.removeEventListener(
          u.type,
          u.attachedListener,
          Ea(u.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (l = t._observers, l !== null && l.forEach(function(s) {
      typeof s.rootMargin == "string" ? PC(
        t,
        s,
        e
      ) : s.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(t));
  }
  function Lf(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var l = t;
      switch (t = t.nextSibling, l.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Lf(l), sr(l);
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
  function YC(e, t, l, i) {
    for (; e.nodeType === 1; ) {
      var u = l;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!i && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (i) {
        if (!e[Za])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (s = e.getAttribute("rel"), s === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (s !== u.rel || e.getAttribute("href") !== (u.href == null || u.href === "" ? null : u.href) || e.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin) || e.getAttribute("title") !== (u.title == null ? null : u.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (s = e.getAttribute("src"), (s !== (u.src == null ? null : u.src) || e.getAttribute("type") !== (u.type == null ? null : u.type) || e.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin)) && s && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var s = u.name == null ? null : "" + u.name;
        if (u.type === "hidden" && e.getAttribute("name") === s)
          return e;
      } else return e;
      if (e = mn(e.nextSibling), e === null) break;
    }
    return null;
  }
  function FC(e, t, l) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !l || (e = mn(e.nextSibling), e === null)) return null;
    return e;
  }
  function Tv(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = mn(e.nextSibling), e === null)) return null;
    return e;
  }
  function Hf(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function If(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function XC(e, t) {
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
  function mn(e) {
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
  var Vf = null;
  function Ov(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var l = e.data;
        if (l === "/$" || l === "/&") {
          if (t === 0)
            return mn(e.nextSibling);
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
  function $C(e, t) {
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
  function QC(e) {
    mv(function() {
      mv(function(t) {
        return e(t);
      });
    });
  }
  function Dv(e, t, l) {
    switch (t = No(l), e) {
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
      l.hasOwnProperty(i) && u != null && Ye(e, t, i, null, _C, u);
    }
    l.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === Dn && (e.onclick = null), sr(e);
  }
  function Pf(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    sr(e);
  }
  var hn = /* @__PURE__ */ new Map(), jv = /* @__PURE__ */ new Set();
  function zo(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var pl = ie.d;
  ie.d = {
    f: ZC,
    r: KC,
    D: JC,
    C: WC,
    L: e1,
    m: t1,
    X: l1,
    S: n1,
    M: i1
  };
  function ZC() {
    var e = pl.f(), t = du();
    return e || t;
  }
  function KC(e) {
    var t = ki(e);
    t !== null && t.tag === 5 && t.type === "form" ? zm(t) : pl.r(e);
  }
  var Ra = typeof document > "u" ? null : document;
  function Nv(e, t, l) {
    var i = Ra;
    if (i && typeof t == "string" && t) {
      var u = un(t);
      u = 'link[rel="' + e + '"][href="' + u + '"]', typeof l == "string" && (u += '[crossorigin="' + l + '"]'), jv.has(u) || (jv.add(u), e = { rel: e, crossOrigin: l, href: t }, i.querySelector(u) === null && (t = i.createElement("link"), Et(t, "link", e), ht(t), i.head.appendChild(t)));
    }
  }
  function JC(e) {
    pl.D(e), Nv("dns-prefetch", e, null);
  }
  function WC(e, t) {
    pl.C(e, t), Nv("preconnect", e, t);
  }
  function e1(e, t, l) {
    pl.L(e, t, l);
    var i = Ra;
    if (i && e && t) {
      var u = 'link[rel="preload"][as="' + un(t) + '"]';
      t === "image" && l && l.imageSrcSet ? (u += '[imagesrcset="' + un(
        l.imageSrcSet
      ) + '"]', typeof l.imageSizes == "string" && (u += '[imagesizes="' + un(
        l.imageSizes
      ) + '"]')) : u += '[href="' + un(e) + '"]';
      var s = u;
      switch (t) {
        case "style":
          s = Ta(e);
          break;
        case "script":
          s = Oa(e);
      }
      if (!(hn.has(s) || (e = V(
        {
          rel: "preload",
          href: t === "image" && l && l.imageSrcSet ? void 0 : e,
          as: t
        },
        l
      ), hn.set(s, e), i.querySelector(u) !== null || t === "style" && i.querySelector(Uo(s)) || t === "script" && i.querySelector(Lo(s))))) {
        var g = i.createElement("link");
        Et(g, "link", e), t === "style" && (g[ur] = !0, g.onload = g.onerror = function() {
          Fp(g);
        }), ht(g), i.head.appendChild(g);
      }
    }
  }
  function t1(e, t) {
    pl.m(e, t);
    var l = Ra;
    if (l && e) {
      var i = t && typeof t.as == "string" ? t.as : "script", u = 'link[rel="modulepreload"][as="' + un(i) + '"][href="' + un(e) + '"]', s = u;
      switch (i) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          s = Oa(e);
      }
      if (!hn.has(s) && (e = V({ rel: "modulepreload", href: e }, t), hn.set(s, e), l.querySelector(u) === null)) {
        switch (i) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(Lo(s)))
              return;
        }
        i = l.createElement("link"), Et(i, "link", e), ht(i), l.head.appendChild(i);
      }
    }
  }
  function n1(e, t, l) {
    pl.S(e, t, l);
    var i = Ra;
    if (i && e) {
      var u = Yi(i).hoistableStyles, s = Ta(e);
      t = t || "default";
      var g = u.get(s);
      if (!g) {
        var S = { loading: 0, preload: null };
        if (g = i.querySelector(
          Uo(s)
        ))
          S.loading = 5;
        else {
          e = V(
            { rel: "stylesheet", href: e, "data-precedence": t },
            l
          ), (l = hn.get(s)) && Bf(e, l);
          var T = g = i.createElement("link");
          ht(T), Et(T, "link", e), T._p = new Promise(function(L, q) {
            T.onload = L, T.onerror = q;
          }), T.addEventListener("load", function() {
            S.loading |= 1;
          }), T.addEventListener("error", function() {
            S.loading |= 2;
          }), S.loading |= 4, xu(g, t, i);
        }
        g = {
          type: "stylesheet",
          instance: g,
          count: 1,
          state: S
        }, u.set(s, g);
      }
    }
  }
  function l1(e, t) {
    pl.X(e, t);
    var l = Ra;
    if (l && e) {
      var i = Yi(l).hoistableScripts, u = Oa(e), s = i.get(u);
      s || (s = l.querySelector(Lo(u)), s || (e = V({ src: e, async: !0 }, t), (t = hn.get(u)) && qf(e, t), s = l.createElement("script"), ht(s), Et(s, "link", e), l.head.appendChild(s)), s = {
        type: "script",
        instance: s,
        count: 1,
        state: null
      }, i.set(u, s));
    }
  }
  function i1(e, t) {
    pl.M(e, t);
    var l = Ra;
    if (l && e) {
      var i = Yi(l).hoistableScripts, u = Oa(e), s = i.get(u);
      s || (s = l.querySelector(Lo(u)), s || (e = V({ src: e, async: !0, type: "module" }, t), (t = hn.get(u)) && qf(e, t), s = l.createElement("script"), ht(s), Et(s, "link", e), l.head.appendChild(s)), s = {
        type: "script",
        instance: s,
        count: 1,
        state: null
      }, i.set(u, s));
    }
  }
  function zv(e, t, l, i) {
    var u = (u = Lt.current) ? zo(u) : null;
    if (!u) throw Error(r(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string" ? (l = Ta(l.href), t = Yi(
          u
        ).hoistableStyles, i = t.get(l), i || (i = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(l, i)), i) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (l.rel === "stylesheet" && typeof l.href == "string" && typeof l.precedence == "string") {
          e = Ta(l.href);
          var s = Yi(
            u
          ).hoistableStyles, g = s.get(e);
          if (g || (u = u.ownerDocument || u, g = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, s.set(e, g), (s = u.querySelector(
            Uo(e)
          )) ? s._p || (g.instance = s, g.state.loading = 5) : (s = hn.get(e), s || (s = {
            rel: "preload",
            as: "style",
            href: l.href,
            crossOrigin: l.crossOrigin,
            integrity: l.integrity,
            media: l.media,
            hrefLang: l.hrefLang,
            referrerPolicy: l.referrerPolicy
          }, hn.set(e, s)), a1(
            u,
            e,
            s,
            g.state
          ))), t && i === null)
            throw Error(r(528, ""));
          return g;
        }
        if (t && i !== null)
          throw Error(r(529, ""));
        return null;
      case "script":
        return t = l.async, l = l.src, typeof l == "string" && t && typeof t != "function" && typeof t != "symbol" ? (l = Oa(l), t = Yi(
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
  function Ta(e) {
    return 'href="' + un(e) + '"';
  }
  function Uo(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function Uv(e) {
    return V({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function a1(e, t, l, i) {
    if (t = e.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[ur] !== !0) {
        i.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[ur] = !0, t.onload = t.onerror = Fp.bind(null, t), Et(t, "link", l), ht(t), e.head.appendChild(t);
    i.preload = t, t.addEventListener("load", function() {
      return i.loading |= 1;
    }), t.addEventListener("error", function() {
      return i.loading |= 2;
    });
  }
  function Oa(e) {
    return '[src="' + un(e) + '"]';
  }
  function Lo(e) {
    return "script[async]" + e;
  }
  function Lv(e, t, l) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var i = e.querySelector(
            'style[data-href~="' + un(l.href) + '"]'
          );
          if (i)
            return t.instance = i, ht(i), i;
          var u = V({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return i = (e.ownerDocument || e).createElement(
            "style"
          ), ht(i), Et(i, "style", u), xu(i, l.precedence, e), t.instance = i;
        case "stylesheet":
          u = Ta(l.href);
          var s = e.querySelector(
            Uo(u)
          );
          if (s)
            return t.state.loading |= 4, t.instance = s, ht(s), s;
          i = Uv(l), (u = hn.get(u)) && Bf(i, u), s = (e.ownerDocument || e).createElement("link"), ht(s);
          var g = s;
          return g._p = new Promise(function(S, T) {
            g.onload = S, g.onerror = T;
          }), Et(s, "link", i), t.state.loading |= 4, xu(s, l.precedence, e), t.instance = s;
        case "script":
          return s = Oa(l.src), (u = e.querySelector(
            Lo(s)
          )) ? (t.instance = u, ht(u), u) : (i = l, (u = hn.get(s)) && (i = V({}, l), qf(i, u)), e = e.ownerDocument || e, u = e.createElement("script"), ht(u), Et(u, "link", i), e.head.appendChild(u), t.instance = u);
        case "void":
          return null;
        default:
          throw Error(r(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (i = t.instance, t.state.loading |= 4, xu(i, l.precedence, e));
    return t.instance;
  }
  function xu(e, t, l) {
    for (var i = l.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), u = i.length ? i[i.length - 1] : null, s = u, g = 0; g < i.length; g++) {
      var S = i[g];
      if (S.dataset.precedence === t) s = S;
      else if (s !== u) break;
    }
    s ? s.parentNode.insertBefore(e, s.nextSibling) : (t = l.nodeType === 9 ? l.head : l, t.insertBefore(e, t.firstChild));
  }
  function Bf(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function qf(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var bu = null;
  function Hv(e, t, l) {
    if (bu === null) {
      var i = /* @__PURE__ */ new Map(), u = bu = /* @__PURE__ */ new Map();
      u.set(l, i);
    } else
      u = bu, i = u.get(l), i || (i = /* @__PURE__ */ new Map(), u.set(l, i));
    if (i.has(e)) return i;
    for (i.set(e, null), l = l.getElementsByTagName(e), u = 0; u < l.length; u++) {
      var s = l[u];
      if (!(s[Za] || s[bt] || e === "link" && s.getAttribute("rel") === "stylesheet") && s.namespaceURI !== "http://www.w3.org/2000/svg") {
        var g = s.getAttribute(t) || "";
        g = e + g;
        var S = i.get(g);
        S ? S.push(s) : i.set(g, [s]);
      }
    }
    return i;
  }
  function Gf(e, t, l) {
    e = e.ownerDocument || e, e.head.insertBefore(
      l,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function o1(e, t, l) {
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
  function Iv(e, t) {
    return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function Vv(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function Pv(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Bv(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += Pv(t), e.suspenseyImages.push(t)), e = s1.bind(e), t.decode().then(e, e));
  }
  function r1(e, t, l, i) {
    if (l.type === "stylesheet" && (typeof i.media != "string" || matchMedia(i.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var u = Ta(i.href), s = t.querySelector(
          Uo(u)
        );
        if (s) {
          t = s._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = Ho.bind(e), t.then(e, e)), l.state.loading |= 4, l.instance = s, ht(s);
          return;
        }
        s = t.ownerDocument || t, i = Uv(i), (u = hn.get(u)) && Bf(i, u), s = s.createElement("link"), ht(s);
        var g = s;
        g._p = new Promise(function(S, T) {
          g.onload = S, g.onerror = T;
        }), Et(s, "link", i), l.instance = s;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(l, t), (t = l.state.preload) && (l.state.loading & 3) === 0 && (e.count++, l = Ho.bind(e), t.addEventListener("load", l), t.addEventListener("error", l));
    }
  }
  var Su = 0;
  function u1(e, t) {
    return e.stylesheets && e.count === 0 && wu(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(l) {
      var i = setTimeout(function() {
        if (e.stylesheets && wu(e, e.stylesheets), e.unsuspend) {
          var s = e.unsuspend;
          e.unsuspend = null, s();
        }
      }, 6e4 + t);
      0 < e.imgBytes && Su === 0 && (Su = 62500 * RC());
      var u = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && wu(e, e.stylesheets), e.unsuspend)) {
            var s = e.unsuspend;
            e.unsuspend = null, s();
          }
        },
        (e.imgBytes > Su ? 50 : 800) + t
      );
      return e.unsuspend = l, function() {
        e.unsuspend = null, clearTimeout(i), clearTimeout(u);
      };
    } : null;
  }
  function qv(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) wu(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function Ho() {
    this.count--, qv(this);
  }
  function s1() {
    this.imgCount--, qv(this);
  }
  var Cu = null;
  function wu(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, Cu = /* @__PURE__ */ new Map(), t.forEach(c1, e), Cu = null, Ho.call(e));
  }
  function c1(e, t) {
    if (!(t.state.loading & 4)) {
      var l = Cu.get(e);
      if (l) var i = l.get(null);
      else {
        l = /* @__PURE__ */ new Map(), Cu.set(e, l);
        for (var u = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), s = 0; s < u.length; s++) {
          var g = u[s];
          (g.nodeName === "LINK" || g.getAttribute("media") !== "not all") && (l.set(g.dataset.precedence, g), i = g);
        }
        i && l.set(null, i);
      }
      u = t.instance, g = u.getAttribute("data-precedence"), s = l.get(g) || i, s === i && l.set(null, u), l.set(g, u), this.count++, i = Ho.bind(this), u.addEventListener("load", i), u.addEventListener("error", i), s ? s.parentNode.insertBefore(u, s.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(u, e.firstChild)), t.state.loading |= 4;
    }
  }
  var Aa = {
    $$typeof: ye,
    Provider: null,
    Consumer: null,
    _currentValue: xe,
    _currentValue2: xe,
    _threadCount: 0
  };
  function f1(e, t, l, i, u, s, g, S, T) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Cs(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Cs(0), this.hiddenUpdates = Cs(null), this.identifierPrefix = i, this.onUncaughtError = u, this.onCaughtError = s, this.onRecoverableError = g, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = T, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Gv(e, t, l, i, u, s, g, S, T, L, q, X) {
    return e = new f1(
      e,
      t,
      l,
      g,
      T,
      L,
      q,
      X,
      S
    ), t = 1, s === !0 && (t |= 24), s = It(3, null, null, t), e.current = s, s.stateNode = e, t = lc(), t.refCount++, e.pooledCache = t, t.refCount++, s.memoizedState = {
      element: i,
      isDehydrated: l,
      cache: t
    }, rc(s), e;
  }
  function kv(e) {
    return e ? (e = ta, e) : ta;
  }
  function Yv(e, t, l, i, u, s) {
    u = kv(u), i.context === null ? i.context = u : i.pendingContext = u, i = Ll(t), i.payload = { element: l }, s = s === void 0 ? null : s, s !== null && (i.callback = s), l = Hl(e, i, t), l !== null && (qt(l, e, t), go(l, e, t));
  }
  function Fv(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var l = e.retryLane;
      e.retryLane = l !== 0 && l < t ? l : t;
    }
  }
  function kf(e, t) {
    Fv(e, t), (e = e.alternate) && Fv(e, t);
  }
  function Xv(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = hi(e, 67108864);
      t !== null && qt(t, e, 67108864), kf(e, 67108864);
    }
  }
  function $v(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = en();
      t = ws(t);
      var l = hi(e, t);
      l !== null && qt(l, e, t), kf(e, t);
    }
  }
  var Da = !0;
  function d1(e, t, l, i) {
    var u = J.T;
    J.T = null;
    var s = ie.p;
    try {
      ie.p = 2, Yf(e, t, l, i);
    } finally {
      ie.p = s, J.T = u;
    }
  }
  function p1(e, t, l, i) {
    var u = J.T;
    J.T = null;
    var s = ie.p;
    try {
      ie.p = 8, Yf(e, t, l, i);
    } finally {
      ie.p = s, J.T = u;
    }
  }
  function Yf(e, t, l, i) {
    if (Da) {
      var u = Ff(i);
      if (u === null)
        Rf(
          e,
          t,
          i,
          _u,
          l
        ), Zv(e, i);
      else if (m1(
        u,
        e,
        t,
        l,
        i
      ))
        i.stopPropagation();
      else if (Zv(e, i), t & 4 && -1 < g1.indexOf(e)) {
        for (; u !== null; ) {
          var s = ki(u);
          if (s !== null)
            switch (s.tag) {
              case 3:
                if (s = s.stateNode, s.current.memoizedState.isDehydrated) {
                  var g = fi(s.pendingLanes);
                  if (g !== 0) {
                    var S = s;
                    for (S.pendingLanes |= 2, S.entangledLanes |= 2; g; ) {
                      var T = 1 << 31 - Xt(g);
                      S.entanglements[1] |= T, g &= ~T;
                    }
                    Pn(s), (Pe & 6) === 0 && (su = Yt() + 500, Do(0));
                  }
                }
                break;
              case 31:
              case 13:
                S = hi(s, 2), S !== null && qt(S, s, 2), du(), kf(s, 2);
            }
          if (s = Ff(i), s === null && Rf(
            e,
            t,
            i,
            _u,
            l
          ), s === u) break;
          u = s;
        }
        u !== null && i.stopPropagation();
      } else
        Rf(
          e,
          t,
          i,
          null,
          l
        );
    }
  }
  function Ff(e) {
    return e = Ds(e), Xf(e);
  }
  var _u = null;
  function Xf(e) {
    if (_u = null, e = di(e), e !== null) {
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
    return _u = e, null;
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
        switch (Rb()) {
          case zp:
            return 2;
          case Up:
            return 8;
          case lr:
          case Tb:
            return 32;
          case Lp:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var $f = !1, Ql = null, Zl = null, Kl = null, Io = /* @__PURE__ */ new Map(), Vo = /* @__PURE__ */ new Map(), Jl = [], g1 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Zv(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Ql = null;
        break;
      case "dragenter":
      case "dragleave":
        Zl = null;
        break;
      case "mouseover":
      case "mouseout":
        Kl = null;
        break;
      case "pointerover":
      case "pointerout":
        Io.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Vo.delete(t.pointerId);
    }
  }
  function Po(e, t, l, i, u, s) {
    return e === null || e.nativeEvent !== s ? (e = {
      blockedOn: t,
      domEventName: l,
      eventSystemFlags: i,
      nativeEvent: s,
      targetContainers: [u]
    }, t !== null && (t = ki(t), t !== null && Xv(t)), e) : (e.eventSystemFlags |= i, t = e.targetContainers, u !== null && t.indexOf(u) === -1 && t.push(u), e);
  }
  function m1(e, t, l, i, u) {
    switch (t) {
      case "focusin":
        return Ql = Po(
          Ql,
          e,
          t,
          l,
          i,
          u
        ), !0;
      case "dragenter":
        return Zl = Po(
          Zl,
          e,
          t,
          l,
          i,
          u
        ), !0;
      case "mouseover":
        return Kl = Po(
          Kl,
          e,
          t,
          l,
          i,
          u
        ), !0;
      case "pointerover":
        var s = u.pointerId;
        return Io.set(
          s,
          Po(
            Io.get(s) || null,
            e,
            t,
            l,
            i,
            u
          )
        ), !0;
      case "gotpointercapture":
        return s = u.pointerId, Vo.set(
          s,
          Po(
            Vo.get(s) || null,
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
    var t = di(e.target);
    if (t !== null) {
      var l = f(t);
      if (l !== null) {
        if (t = l.tag, t === 13) {
          if (t = d(l), t !== null) {
            e.blockedOn = t, Gp(e.priority, function() {
              $v(l);
            });
            return;
          }
        } else if (t === 31) {
          if (t = p(l), t !== null) {
            e.blockedOn = t, Gp(e.priority, function() {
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
  function Eu(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var l = Ff(e.nativeEvent);
      if (l === null) {
        l = e.nativeEvent;
        var i = new l.constructor(
          l.type,
          l
        );
        As = i, l.target.dispatchEvent(i), As = null;
      } else
        return t = ki(l), t !== null && Xv(t), e.blockedOn = l, !1;
      t.shift();
    }
    return !0;
  }
  function Jv(e, t, l) {
    Eu(e) && l.delete(t);
  }
  function h1() {
    $f = !1, Ql !== null && Eu(Ql) && (Ql = null), Zl !== null && Eu(Zl) && (Zl = null), Kl !== null && Eu(Kl) && (Kl = null), Io.forEach(Jv), Vo.forEach(Jv);
  }
  function Ru(e, t) {
    e.blockedOn === t && (e.blockedOn = null, $f || ($f = !0, n.unstable_scheduleCallback(
      n.unstable_NormalPriority,
      h1
    )));
  }
  var Tu = null;
  function Wv(e) {
    Tu !== e && (Tu = e, n.unstable_scheduleCallback(
      n.unstable_NormalPriority,
      function() {
        Tu === e && (Tu = null);
        for (var t = 0; t < e.length; t += 3) {
          var l = e[t], i = e[t + 1], u = e[t + 2];
          if (typeof i != "function") {
            if (Xf(i || l) === null)
              continue;
            break;
          }
          var s = ki(l);
          s !== null && (e.splice(t, 3), t -= 3, Oc(
            s,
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
  function Ma(e) {
    function t(T) {
      return Ru(T, e);
    }
    Ql !== null && Ru(Ql, e), Zl !== null && Ru(Zl, e), Kl !== null && Ru(Kl, e), Io.forEach(t), Vo.forEach(t);
    for (var l = 0; l < Jl.length; l++) {
      var i = Jl[l];
      i.blockedOn === e && (i.blockedOn = null);
    }
    for (; 0 < Jl.length && (l = Jl[0], l.blockedOn === null); )
      Kv(l), l.blockedOn === null && Jl.shift();
    if (l = (e.ownerDocument || e).$$reactFormReplay, l != null)
      for (i = 0; i < l.length; i += 3) {
        var u = l[i], s = l[i + 1], g = u[Ht] || null;
        if (typeof s == "function")
          g || Wv(l);
        else if (g) {
          var S = null;
          if (s && s.hasAttribute("formAction")) {
            if (u = s, g = s[Ht] || null)
              S = g.formAction;
            else if (Xf(u) !== null) continue;
          } else S = g.action;
          typeof S == "function" ? l[i + 1] = S : (l.splice(i, 3), i -= 3), Wv(l);
        }
      }
  }
  function ey() {
    function e(s) {
      s.canIntercept && s.info === "react-transition" && s.intercept({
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
        var s = navigation.currentEntry;
        s && s.url != null && navigation.navigate(s.url, {
          state: s.getState(),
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
  function Qf(e) {
    this._internalRoot = e;
  }
  Ou.prototype.render = Qf.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(r(409));
    var l = t.current, i = en();
    Yv(l, i, e, t, null, null);
  }, Ou.prototype.unmount = Qf.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Yv(e.current, 2, null, e, null, null), du(), t[Gi] = null;
    }
  };
  function Ou(e) {
    this._internalRoot = e;
  }
  Ou.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = qp();
      e = { blockedOn: null, target: e, priority: t };
      for (var l = 0; l < Jl.length && t !== 0 && t < Jl[l].priority; l++) ;
      Jl.splice(l, 0, e), l === 0 && Kv(e);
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
  ie.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(r(188)) : (e = Object.keys(e).join(","), Error(r(268, e)));
    return e = y(t), e = e !== null ? C(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var v1 = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: J,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Au = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Au.isDisabled && Au.supportsFiber)
      try {
        Xa = Au.inject(
          v1
        ), Ft = Au;
      } catch {
      }
  }
  return qo.createRoot = function(e, t) {
    if (!c(e)) throw Error(r(299));
    var l = !1, i = "", u = km, s = Ym, g = Fm;
    return t != null && (t.unstable_strictMode === !0 && (l = !0), t.identifierPrefix !== void 0 && (i = t.identifierPrefix), t.onUncaughtError !== void 0 && (u = t.onUncaughtError), t.onCaughtError !== void 0 && (s = t.onCaughtError), t.onRecoverableError !== void 0 && (g = t.onRecoverableError)), t = Gv(
      e,
      1,
      !1,
      null,
      null,
      l,
      i,
      null,
      u,
      s,
      g,
      ey
    ), e[Gi] = t.current, Ef(e), new Qf(t);
  }, qo.hydrateRoot = function(e, t, l) {
    if (!c(e)) throw Error(r(299));
    var i = !1, u = "", s = km, g = Ym, S = Fm, T = null;
    return l != null && (l.unstable_strictMode === !0 && (i = !0), l.identifierPrefix !== void 0 && (u = l.identifierPrefix), l.onUncaughtError !== void 0 && (s = l.onUncaughtError), l.onCaughtError !== void 0 && (g = l.onCaughtError), l.onRecoverableError !== void 0 && (S = l.onRecoverableError), l.formState !== void 0 && (T = l.formState)), t = Gv(
      e,
      1,
      !0,
      t,
      l ?? null,
      i,
      u,
      T,
      s,
      g,
      S,
      ey
    ), t.context = kv(null), l = t.current, i = en(), i = ws(i), u = Ll(i), u.callback = null, Hl(l, u, i), l = i, t.current.lanes = l, Qa(t, l), Pn(t), e[Gi] = t.current, Ef(e), new Ou(t);
  }, qo.version = "19.3.1", qo;
}
var gy;
function O1() {
  if (gy) return Jf.exports;
  gy = 1;
  function n() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
      } catch (a) {
        console.error(a);
      }
  }
  return n(), Jf.exports = T1(), Jf.exports;
}
var i0 = O1();
const A1 = '/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */@layer utilities;:where(.pu-page,.pu-drawer,.pu-inspector,.pu-modal,.pu-select-content,.pu-popover),:where(.pu-page,.pu-drawer,.pu-inspector,.pu-modal,.pu-select-content,.pu-popover) *{box-sizing:border-box}:where(.pu-page,.pu-drawer,.pu-inspector,.pu-modal,.pu-select-content,.pu-popover){--pu-canvas:var(--praxis-canvas,#f4f6fa);--pu-surface:#fff;--pu-subtle:var(--praxis-subtle,#f7f9fc);--pu-muted:#f1f3f7;--pu-text:var(--praxis-ink,#17243b);--pu-secondary:var(--praxis-secondary,#50617a);--pu-tertiary:var(--praxis-meta,#607089);--pu-border:var(--praxis-line,#dce3ed);--pu-border-strong:var(--praxis-input,#b9c5d6);--pu-action:var(--praxis-action,#2554ce);--pu-action-hover:var(--praxis-hover,#1b40a6);--pu-action-soft:var(--praxis-selection,#e9efff);--pu-focus:var(--praxis-focus,#3565df);--pu-success:var(--praxis-success,#087451);--pu-success-bg:#137a5014;--pu-warning:var(--praxis-warning,#935407);--pu-warning-bg:#f59e0b1a;--pu-danger:var(--praxis-danger,#b52c36);--pu-danger-bg:#b6362e14;color:var(--pu-text);font-family:var(--praxis-font,-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans", "Microsoft YaHei", system-ui, sans-serif);font-feature-settings:"kern" 1,"tnum" 1;font-size:14px;line-height:1.55}.pu-page{background:var(--pu-canvas);width:min(100%,1440px);min-height:100%;margin:0 auto;padding:28px 32px}.pu-page-header{justify-content:space-between;align-items:flex-start;gap:28px;margin-bottom:20px;display:flex}.pu-eyebrow{color:var(--pu-action);letter-spacing:.16em;text-transform:uppercase;margin:0 0 4px;font-size:12px;font-weight:700}.pu-page-header h1{letter-spacing:-.012em;margin:0 0 4px;font-size:24px;font-weight:650;line-height:32px}.pu-page-description{max-width:720px;color:var(--pu-secondary);margin:5px 0 0;font-size:14px;line-height:22px}.pu-range-control{min-width:210px;color:var(--pu-secondary);flex:0 280px;gap:5px;font-size:12px;display:grid}.pu-select{border:1px solid var(--pu-border-strong);width:100%;height:40px;color:var(--pu-text);background:var(--pu-surface);font:inherit;text-align:left;cursor:pointer;border-radius:10px;outline:none;justify-content:space-between;align-items:center;gap:8px;padding:0 12px;font-weight:500;display:inline-flex;box-shadow:0 1px 2px #17191c0a}.pu-select[data-disabled],.pu-select:disabled{color:var(--pu-secondary);background:var(--pu-subtle);cursor:not-allowed;opacity:.72}.pu-select-icon{color:var(--pu-secondary);flex:none;align-items:center;display:inline-flex}.pu-select-content{z-index:950;min-width:var(--radix-select-trigger-width);max-height:min(320px,var(--radix-select-content-available-height,320px));color:var(--pu-text);background:var(--pu-surface);border:1px solid #17191c1f;border-radius:12px;overflow:hidden;box-shadow:0 14px 36px #17191c29}.pu-select-viewport{padding:4px}.pu-select-item{min-height:32px;color:var(--pu-text);-webkit-user-select:none;-moz-user-select:none;user-select:none;cursor:pointer;border-radius:5px;outline:none;align-items:center;padding:6px 10px 6px 28px;font-size:13px;line-height:1.35;display:flex;position:relative}.pu-select-item[data-highlighted]{color:var(--pu-action);background:var(--pu-action-soft)}.pu-select-item[data-disabled]{color:var(--pu-tertiary);pointer-events:none}.pu-select-indicator{color:var(--pu-action);justify-content:center;align-items:center;display:inline-flex;position:absolute;left:8px}.pu-checkbox{border:1px solid var(--pu-border-strong);color:#fff;background:var(--pu-surface);cursor:pointer;border-radius:4px;flex:0 0 16px;place-items:center;width:16px;height:16px;padding:0;transition:background-color .12s,border-color .12s;display:inline-grid}.pu-checkbox[data-state=checked],.pu-checkbox[data-state=indeterminate]{border-color:var(--pu-action);background:var(--pu-action)}.pu-checkbox[data-disabled]{opacity:.45;cursor:not-allowed}.pu-checkbox-indicator{color:currentColor;justify-content:center;align-items:center;display:inline-flex}.pu-select:focus-visible,.pu-checkbox:focus-visible,.pu-button:focus-visible,.pu-table tbody tr:focus-visible,.pu-icon-button:focus-visible{outline:3px solid var(--pu-focus)}@supports (color:color-mix(in lab,red,red)){.pu-select:focus-visible,.pu-checkbox:focus-visible,.pu-button:focus-visible,.pu-table tbody tr:focus-visible,.pu-icon-button:focus-visible{outline:3px solid color-mix(in srgb,var(--pu-focus) 45%,transparent)}}.pu-select:focus-visible,.pu-checkbox:focus-visible,.pu-button:focus-visible,.pu-table tbody tr:focus-visible,.pu-icon-button:focus-visible{outline-offset:1px}.pu-authority-range{color:var(--pu-secondary);font-variant-numeric:tabular-nums;font-size:12px}.pu-summary{border:1px solid var(--praxis-line,#dce3ed);border-radius:var(--praxis-panel-radius,12px);background:var(--pu-surface);box-shadow:var(--praxis-panel-shadow,0 2px 4px #17243b08);grid-template-columns:repeat(5,minmax(0,1fr));margin-bottom:14px;display:grid;position:relative;overflow:hidden}.pu-summary[data-scope=own]{grid-template-columns:repeat(4,minmax(0,1fr))}.pu-summary-item{border-right:1px solid var(--pu-border);align-content:center;min-width:0;min-height:88px;padding:16px 18px;display:grid}.pu-summary-item:last-of-type{border-right:0}.pu-summary-item>span{color:var(--pu-secondary);font-size:12px}.pu-summary-item strong{overflow-wrap:anywhere;letter-spacing:-.025em;text-overflow:ellipsis;font-variant-numeric:tabular-nums;margin-top:4px;font-size:clamp(18px,1.65vw,25px);font-weight:670;line-height:1.15}.pu-summary-item small{color:var(--pu-tertiary);margin-top:4px;font-size:12px}.pu-summary-warning{color:var(--pu-warning);background:var(--pu-warning-bg);border-radius:5px;padding:4px 7px;font-size:12px;position:absolute;bottom:7px;right:10px}.pu-summary-warning button,.pu-inline-error button{color:inherit;font:inherit;cursor:pointer;background:0 0;border:0;padding:0;font-weight:700;text-decoration:underline}.pu-workspace{border:1px solid var(--praxis-line,#dce3ed);border-radius:var(--praxis-panel-radius,12px);background:var(--pu-surface);box-shadow:var(--praxis-panel-shadow,0 2px 4px #17243b08);overflow:visible}.pu-table-actions{border-bottom:1px solid var(--pu-border);min-height:46px;color:var(--pu-tertiary);justify-content:space-between;align-items:center;padding:6px 14px;font-size:12px;display:flex}.pu-columns{color:var(--pu-secondary);position:relative}.pu-columns-trigger{align-items:center;gap:6px;min-height:32px;padding:0 10px;font-weight:550;display:inline-flex}.pu-popover{z-index:950;border:1px solid var(--pu-border);color:var(--pu-text);background:var(--pu-surface);border-radius:8px;outline:none;box-shadow:0 10px 28px #151d2824}.pu-columns-menu{gap:8px;min-width:192px;padding:10px;display:grid}.pu-columns-menu label{color:var(--pu-text);-webkit-user-select:none;-moz-user-select:none;user-select:none;cursor:pointer;align-items:center;gap:8px;font-size:12px;display:flex}.pu-table-boundary{position:relative;overflow-x:auto}.pu-table{border-collapse:collapse;table-layout:auto;width:100%}.pu-table th{border-bottom:1px solid var(--pu-border);height:38px;color:var(--pu-secondary);background:var(--praxis-subtle,#f7f9fc);letter-spacing:normal;text-align:left;white-space:nowrap;padding:0 12px;font-size:13px;font-weight:600}.pu-table td{border-bottom:1px solid var(--pu-border);height:51px;color:var(--praxis-ink,#17243b);vertical-align:middle;font-variant-numeric:tabular-nums;padding:7px 12px;font-size:13px;line-height:20px}.pu-table tbody tr[tabindex]{cursor:pointer;outline:none}.pu-table tbody tr[tabindex]:hover,.pu-table tbody tr[tabindex]:focus-visible{background:#f7f9fc}.pu-table tbody tr:last-child td{border-bottom:0}.pu-table code{color:#51555b;text-overflow:ellipsis;vertical-align:middle;max-width:210px;font-family:SFMono-Regular,Cascadia Code,ui-monospace,monospace;font-size:12px;display:inline-block;overflow:hidden}.pu-primary-cell{max-width:260px;display:grid}.pu-primary-cell strong,.pu-primary-cell small{text-overflow:ellipsis;overflow:hidden}.pu-primary-cell strong{color:var(--pu-text);font-weight:630}.pu-primary-cell small{color:var(--pu-tertiary);font-size:12px}.pu-badge{border:1px solid #17191c1a;border-radius:9999px;align-items:center;gap:6px;min-height:24px;padding:2px 10px;font-size:12px;font-weight:600;line-height:1.2;display:inline-flex}.pu-badge:before{content:"";opacity:.7;background:currentColor;border-radius:9999px;width:6px;height:6px}.pu-badge--success{color:var(--pu-success);background:var(--pu-success-bg);border-color:#137a5033}.pu-badge--warning{color:var(--pu-warning);background:var(--pu-warning-bg);border-color:#a15c0838}.pu-badge--danger{color:var(--pu-danger);background:var(--pu-danger-bg);border-color:#b6362e38}.pu-badge--neutral{color:var(--pu-secondary);background:var(--pu-subtle);border-color:#17191c1a}.pu-positive{color:var(--pu-success)}.pu-negative{color:var(--pu-danger)}.pu-table-loading{color:var(--pu-secondary);-webkit-backdrop-filter:blur(1px);backdrop-filter:blur(1px);background:#ffffffb8;place-items:center;display:grid;position:absolute;top:0;right:0;bottom:0;left:0}.pu-pagination{border-top:1px solid var(--pu-border);min-height:55px;color:var(--pu-tertiary);flex-wrap:wrap;justify-content:space-between;align-items:center;gap:16px;padding:8px 14px;font-size:12px;display:flex}.pu-pagination__controls{flex-wrap:wrap;align-items:center;gap:8px;display:flex}.pu-pagination label{align-items:center;gap:7px;display:flex}.pu-pagination .pu-select{width:74px;height:34px}.pu-button{border:1px solid var(--pu-border);border-radius:var(--praxis-control-radius,8px);min-height:40px;color:var(--pu-text);background:var(--pu-surface);font:inherit;cursor:pointer;justify-content:center;align-items:center;gap:7px;padding:0 16px;font-size:14px;font-weight:600;transition:background-color .15s,border-color .15s,color .15s,box-shadow .15s;display:inline-flex;box-shadow:0 1px 2px #17191c0d}.pu-button--primary{border-color:var(--pu-action);color:#fff;background:var(--pu-action);box-shadow:0 1px 1px #1c3d9126,0 2px 4px #2554ce24}.pu-button--ghost{box-shadow:none;background:0 0;border-color:#0000}.pu-button:hover:not(:disabled){color:var(--pu-action);background:#fff;border-color:#2457d659}.pu-button--primary:hover:not(:disabled){border-color:var(--pu-action-hover);background:var(--pu-action-hover);color:#fff}.pu-button:disabled{opacity:.45;cursor:not-allowed}.pu-state{min-height:180px;color:var(--pu-secondary);text-align:center;align-content:center;place-items:center;gap:10px;padding:24px;display:grid}.pu-state p{margin:0}.pu-state--error,.pu-state--denied{color:var(--pu-danger)}.pu-inline-error{color:var(--pu-danger);background:var(--pu-danger-bg);border-top:1px solid #f1d6d2;padding:7px 14px;font-size:12px}.pu-skeleton{background:linear-gradient(90deg,#eceef0 25%,#f6f7f8,#eceef0 75%) 0 0/200% 100%;border-radius:4px;animation:1.3s linear infinite pu-shimmer;display:block}.pu-skeleton-label{width:68%;height:11px}.pu-skeleton-value{width:52%;height:27px;margin-top:9px}.pu-skeleton-row{width:min(100%,140px);height:13px}@keyframes pu-shimmer{to{background-position:-200% 0}}.pu-overlay{z-index:900;-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);background:#17191c73;position:fixed;top:0;right:0;bottom:0;left:0}.pu-drawer{z-index:901;border-left:1px solid var(--pu-border);background:var(--pu-surface);outline:none;grid-template-rows:auto minmax(0,1fr);width:min(520px,100vw - 24px);height:100dvh;display:grid;position:fixed;top:0;right:0;box-shadow:-12px 0 36px #14192029}.pu-drawer-heading{border-bottom:1px solid var(--pu-border);justify-content:space-between;align-items:flex-start;gap:20px;min-height:78px;padding:18px 20px 15px;display:flex}.pu-drawer-title{margin:0;font-size:17px;font-weight:680}.pu-drawer-description{color:var(--pu-secondary);margin:3px 0 0;font-size:12px}.pu-icon-button{border:1px solid var(--pu-border);border-radius:var(--praxis-control-radius,8px);width:34px;height:34px;color:var(--pu-secondary);background:var(--pu-surface);cursor:pointer;flex:0 0 34px;place-items:center;display:grid}.pu-drawer-body{padding:16px 20px 28px;overflow-y:auto}.pu-modal{z-index:901;background:var(--pu-surface);border:1px solid #17191c1f;border-radius:18px;outline:none;flex-direction:column;width:min(560px,100vw - 28px);max-height:min(760px,100dvh - 28px);display:flex;position:fixed;top:50%;left:50%;overflow:hidden;transform:translate(-50%,-50%);box-shadow:0 28px 90px #17191c3d}.pu-modal-heading{border-bottom:1px solid var(--pu-border);background:#f8f9fbb8;flex:none;justify-content:space-between;align-items:flex-start;gap:20px;padding:20px 22px 16px;display:flex}.pu-modal-body{overscroll-behavior:contain;flex:auto;min-height:0;scroll-padding-bottom:84px;overflow-y:auto}.pu-form{gap:16px;padding:20px 22px 0;display:grid}.pu-form label{color:var(--pu-text);gap:6px;font-size:12px;font-weight:620;display:grid}.pu-form input,.pu-form textarea,.pu-policy-toolbar input{box-sizing:border-box;border:1px solid var(--pu-border-strong);min-height:38px;color:var(--pu-text);background:var(--pu-surface);font:inherit;border-radius:6px;padding:8px 10px;font-weight:450}.pu-form textarea{resize:vertical}.pu-form input:focus,.pu-form textarea:focus,.pu-policy-toolbar input:focus{border-color:var(--pu-action);outline:2px solid var(--pu-focus)}@supports (color:color-mix(in lab,red,red)){.pu-form input:focus,.pu-form textarea:focus,.pu-policy-toolbar input:focus{outline:2px solid color-mix(in srgb,var(--pu-focus) 35%,transparent)}}.pu-form input:focus,.pu-form textarea:focus,.pu-policy-toolbar input:focus{outline-offset:1px}.pu-form input:disabled,.pu-form .pu-select:disabled{color:var(--pu-secondary);background:var(--pu-subtle)}.pu-form-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;display:grid}.pu-form-errors{border-left:3px solid var(--pu-danger);color:var(--pu-danger);background:var(--pu-danger);padding:9px 12px}@supports (color:color-mix(in lab,red,red)){.pu-form-errors{background:color-mix(in srgb,var(--pu-danger) 7%,var(--pu-surface))}}.pu-form-errors{font-size:12px}.pu-form-errors:focus{outline:2px solid var(--pu-danger);outline-offset:2px}.pu-form-errors ul{margin:5px 0 0;padding-left:18px}.pu-field-error{color:var(--pu-danger);font-weight:520}.pu-modal-actions{z-index:2;border-top:1px solid var(--pu-border);background:var(--pu-surface);flex-wrap:wrap;justify-content:flex-end;gap:8px;margin:12px -22px 0;padding:14px 22px;display:flex;position:sticky;bottom:0}.pu-policy-toolbar{border-bottom:1px solid var(--pu-border);flex-wrap:wrap;align-items:center;gap:8px;padding:12px;display:flex}.pu-policy-toolbar label{flex:280px}.pu-policy-toolbar input{width:100%}.pu-policy-toolbar .pu-select{flex:none;width:auto;min-width:148px}.pu-table th:last-child,.pu-table td:last-child{text-align:right;white-space:nowrap}.pu-row-actions{white-space:nowrap;justify-content:flex-end;align-items:center;gap:6px;display:inline-flex;position:relative}.pu-row-action-btn{border:1px solid var(--pu-border);min-width:0;min-height:28px;color:var(--pu-text);background:var(--pu-surface);font:inherit;white-space:nowrap;cursor:pointer;border-radius:6px;justify-content:center;align-items:center;gap:4px;padding:0 9px;font-size:12px;font-weight:500;line-height:1;transition:background-color .15s,border-color .15s,color .15s;display:inline-flex}.pu-row-action-btn:hover:not(:disabled){background:var(--pu-subtle);color:var(--pu-action);border-color:#2457d659}.pu-row-action-btn:focus-visible{outline:2px solid var(--pu-focus);outline-offset:2px}.pu-row-action-btn:disabled{opacity:.45;cursor:not-allowed}.pu-row-action-btn--primary{color:var(--pu-action);background:var(--pu-action-soft);border-color:#2554ce4d}.pu-row-action-btn--danger{color:var(--pu-danger);background:var(--pu-danger-bg);border-color:#b6362e3d}.pu-row-action-btn--danger:hover:not(:disabled){color:var(--pu-danger);background:#b6362e24;border-color:#b6362e73}.pu-row-action-btn--icon{min-width:28px;padding:0 6px}.pu-row-actions-more{display:inline-flex;position:relative}.pu-row-actions-menu{z-index:160;background:var(--pu-surface);border:1px solid #17191c1f;border-radius:8px;gap:2px;min-width:132px;padding:4px;display:grid;position:absolute;top:calc(100% + 4px);right:0;box-shadow:0 10px 28px #17191c24}.pu-row-actions-item{width:100%;min-width:0;min-height:30px;color:var(--pu-text);font:inherit;text-align:left;white-space:nowrap;cursor:pointer;background:0 0;border:0;border-radius:6px;align-items:center;padding:0 10px;font-size:12px;font-weight:500;display:flex}.pu-row-actions-item:hover:not(:disabled){background:var(--pu-subtle);color:var(--pu-action)}.pu-row-actions-item:disabled{opacity:.45;cursor:not-allowed}.pu-row-actions-item--danger{color:var(--pu-danger)}.pu-row-actions-item--danger:hover:not(:disabled){background:var(--pu-danger-bg);color:var(--pu-danger)}.pu-notice{border:1px solid var(--pu-success);margin-bottom:14px}@supports (color:color-mix(in lab,red,red)){.pu-notice{border:1px solid color-mix(in srgb,var(--pu-success) 35%,var(--pu-border))}}.pu-notice{color:var(--pu-success);background:var(--pu-success);border-radius:7px;padding:10px 12px}@supports (color:color-mix(in lab,red,red)){.pu-notice{background:color-mix(in srgb,var(--pu-success) 6%,var(--pu-surface))}}.pu-notice{font-size:12px}.pu-context-row{border:1px solid var(--pu-border);color:var(--pu-secondary);background:var(--pu-subtle);border-radius:7px;gap:5px;padding:10px 12px;font-size:12px;display:grid}.pu-context-row code{color:var(--pu-text)}.pu-sr-only{clip:rect(0,0,0,0);white-space:nowrap;clip-path:inset(50%);width:1px;height:1px;position:absolute;overflow:hidden}.pu-detail-list{border:1px solid var(--pu-border);border-radius:8px;margin:0;display:grid;overflow:hidden}.pu-detail-list>div{border-bottom:1px solid var(--pu-border);grid-template-columns:minmax(128px,.42fr) minmax(0,1fr);gap:14px;padding:10px 12px;display:grid}.pu-detail-list>div:last-child{border-bottom:0}.pu-detail-list dt{color:var(--pu-secondary);font-size:12px}.pu-detail-list dd{overflow-wrap:anywhere;min-width:0;color:var(--pu-text);font-variant-numeric:tabular-nums;margin:0;font-family:SFMono-Regular,Cascadia Code,ui-monospace,monospace;font-size:12px}.pu-table th{white-space:normal;letter-spacing:normal;background:var(--praxis-subtle,#f7f9fc);font-size:13px;font-weight:600}.pu-modal,.pu-drawer{overflow-wrap:anywhere;overscroll-behavior:contain}.pu-modal-actions{flex-wrap:wrap}.pu-summary-warning{grid-column:1/-1}.pu-summary-item strong{min-width:0}@media(max-width:1120px){.pu-page{padding:20px 18px}.pu-summary-item{padding:12px}.pu-summary-item strong{font-size:18px}}@media(max-width:899px){.pu-page{padding:18px 14px}.pu-page-header{flex-wrap:wrap;gap:12px;margin-bottom:16px}.pu-page-header h1{letter-spacing:-.012em;margin:0 0 4px;font-size:22px;font-weight:650;line-height:32px}.pu-page-header>div{flex:220px}.pu-page-description{font-size:14px;line-height:22px}.pu-range-control{flex:240px;grid-template-columns:auto minmax(0,1fr);align-items:center;-moz-column-gap:12px;column-gap:12px}.pu-authority-range{grid-column:1/-1}.pu-button,.pu-select{min-height:44px}.pu-summary,.pu-summary[data-scope=own]{grid-template-columns:repeat(2,minmax(0,1fr))}.pu-summary-item{min-height:74px;padding:10px 12px}.pu-summary-item:nth-child(2n),.pu-summary-item:last-of-type{border-right:0}.pu-summary-item:nth-child(n+3){border-top:1px solid var(--pu-border)}.pu-summary-item:nth-child(5){grid-column:1/-1;justify-content:space-between;align-items:center;gap:12px;min-height:52px;display:flex}.pu-detail-list>div{grid-template-columns:minmax(0,36%) minmax(0,1fr)}.pu-drawer{width:calc(100vw - 12px)}.pu-policy-toolbar{grid-template-columns:repeat(2,minmax(0,1fr));display:grid}.pu-policy-toolbar label{grid-column:1/-1;min-width:0}.pu-policy-toolbar .pu-select{width:100%;min-width:0}.pu-policy-toolbar .pu-button:only-of-type{grid-column:1/-1}.pu-form,.pu-drawer-heading,.pu-modal-heading{padding:16px}.pu-form-grid{grid-template-columns:1fr}}@media(prefers-reduced-motion:reduce){.pu-skeleton{animation:none}}@container not (min-width:640px){.pu-usage-table .pu-primary-cell :is(strong,small){white-space:normal;overflow-wrap:anywhere}}.pu-summary-item{align-content:start;gap:3px}.pu-summary-item>span{font-size:13px;font-weight:500}.pu-summary-item strong{letter-spacing:-.012em;font-weight:650;line-height:1.25}.pu-summary-item:first-child strong{color:var(--pu-action)}.pu-summary-item small{color:var(--pu-secondary);text-wrap:pretty;font-size:12px;line-height:18px}.pu-table tbody tr:focus-visible{outline-offset:-2px}@container (min-width:640px){.pu-usage-table :is([data-column=tokens],[data-column=charge],[data-column=delta],[data-column=balance]){text-align:right}.pu-usage-table td:is([data-column=charge],[data-column=balance]){font-weight:600}}@media(max-width:700px){.pu-summary-item:nth-child(5){grid-template-columns:1fr auto;display:grid}.pu-summary-item:nth-child(5) small{grid-column:1/-1}}.pu-delta{grid-template-columns:1fr 1fr;gap:8px;display:grid}.pu-delta button[aria-pressed=true]{color:var(--praxis-action);background:var(--praxis-selection);border-color:currentColor}.pu-delta-preview{overflow-wrap:anywhere;justify-content:space-between;gap:8px;font-size:14px;display:flex}.praxis-inspector-pane.pu-inspector{top:var(--praxis-topbar-height,0px);z-index:65;width:clamp(340px,var(--praxis-inspector-width,460px),min(720px,94vw));overflow-wrap:anywhere;border-left:1px solid var(--pu-border);background:var(--pu-surface);flex-direction:column;display:flex;position:fixed;bottom:0;right:0;overflow:hidden;box-shadow:-8px 0 28px #17191c1a}.praxis-inspector-pane.pu-inspector .praxis-inspector-resizer{z-index:2;cursor:col-resize;background:0 0;width:6px;transition:background-color .15s;position:absolute;top:0;bottom:0;left:0}.praxis-inspector-pane.pu-inspector .praxis-inspector-resizer:hover,.praxis-inspector-pane.pu-inspector .praxis-inspector-resizer[data-resizing=true]{background:#2554ce40}.pu-collapse-btn{border:1px solid var(--pu-border);min-height:30px;color:var(--pu-secondary);background:var(--pu-surface);font:inherit;white-space:nowrap;cursor:pointer;border-radius:6px;flex:none;align-items:center;gap:5px;padding:0 10px;font-size:12px;font-weight:500;transition:background-color .15s,border-color .15s,color .15s;display:inline-flex}.pu-collapse-btn:hover{background:var(--pu-subtle);color:var(--pu-action);border-color:#2457d659}.pu-collapse-btn:focus-visible{outline:2px solid var(--pu-focus);outline-offset:2px}';
var x = Fd();
const Ui = /* @__PURE__ */ b1(x), ai = /* @__PURE__ */ x1({
  __proto__: null,
  default: Ui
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
function ei(n, a) {
  return typeof n == "function" ? n(a) : n;
}
function an(n, a) {
  return (o) => {
    a.setState((r) => ({
      ...r,
      [n]: ei(o, r[n])
    }));
  };
}
function ts(n) {
  return n instanceof Function;
}
function D1(n) {
  return Array.isArray(n) && n.every((a) => typeof a == "number");
}
function M1(n, a) {
  const o = [], r = (c) => {
    c.forEach((f) => {
      o.push(f);
      const d = a(f);
      d != null && d.length && r(d);
    });
  };
  return r(n), o;
}
function we(n, a, o) {
  let r = [], c;
  return (f) => {
    let d;
    o.key && o.debug && (d = Date.now());
    const p = n(f);
    if (!(p.length !== r.length || p.some((C, v) => r[v] !== C)))
      return c;
    r = p;
    let y;
    if (o.key && o.debug && (y = Date.now()), c = a(...p), o == null || o.onChange == null || o.onChange(c), o.key && o.debug && o != null && o.debug()) {
      const C = Math.round((Date.now() - d) * 100) / 100, v = Math.round((Date.now() - y) * 100) / 100, b = v / 16, w = (_, E) => {
        for (_ = String(_); _.length < E; )
          _ = " " + _;
        return _;
      };
      console.info(`%c⏱ ${w(v, 5)} /${w(C, 5)} ms`, `
            font-size: .6rem;
            font-weight: bold;
            color: hsl(${Math.max(0, Math.min(120 - 120 * b, 120))}deg 100% 31%);`, o == null ? void 0 : o.key);
    }
    return c;
  };
}
function _e(n, a, o, r) {
  return {
    debug: () => {
      var c;
      return (c = n == null ? void 0 : n.debugAll) != null ? c : n[a];
    },
    key: !1,
    onChange: r
  };
}
function j1(n, a, o, r) {
  const c = () => {
    var d;
    return (d = f.getValue()) != null ? d : n.options.renderFallbackValue;
  }, f = {
    id: `${a.id}_${o.id}`,
    row: a,
    column: o,
    getValue: () => a.getValue(r),
    renderValue: c,
    getContext: we(() => [n, o, a, f], (d, p, h, y) => ({
      table: d,
      column: p,
      row: h,
      cell: y,
      getValue: y.getValue,
      renderValue: y.renderValue
    }), _e(n.options, "debugCells"))
  };
  return n._features.forEach((d) => {
    d.createCell == null || d.createCell(f, o, a, n);
  }, {}), f;
}
function N1(n, a, o, r) {
  var c, f;
  const p = {
    ...n._getDefaultColumnDef(),
    ...a
  }, h = p.accessorKey;
  let y = (c = (f = p.id) != null ? f : h ? typeof String.prototype.replaceAll == "function" ? h.replaceAll(".", "_") : h.replace(/\./g, "_") : void 0) != null ? c : typeof p.header == "string" ? p.header : void 0, C;
  if (p.accessorFn ? C = p.accessorFn : h && (h.includes(".") ? C = (b) => {
    let w = b;
    for (const E of h.split(".")) {
      var _;
      w = (_ = w) == null ? void 0 : _[E];
    }
    return w;
  } : C = (b) => b[p.accessorKey]), !y)
    throw new Error();
  let v = {
    id: `${String(y)}`,
    accessorFn: C,
    parent: r,
    depth: o,
    columnDef: p,
    columns: [],
    getFlatColumns: we(() => [!0], () => {
      var b;
      return [v, ...(b = v.columns) == null ? void 0 : b.flatMap((w) => w.getFlatColumns())];
    }, _e(n.options, "debugColumns")),
    getLeafColumns: we(() => [n._getOrderColumnsFn()], (b) => {
      var w;
      if ((w = v.columns) != null && w.length) {
        let _ = v.columns.flatMap((E) => E.getLeafColumns());
        return b(_);
      }
      return [v];
    }, _e(n.options, "debugColumns"))
  };
  for (const b of n._features)
    b.createColumn == null || b.createColumn(v, n);
  return v;
}
const At = "debugHeaders";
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
      const d = [], p = (h) => {
        h.subHeaders && h.subHeaders.length && h.subHeaders.map(p), d.push(h);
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
const z1 = {
  createTable: (n) => {
    n.getHeaderGroups = we(() => [n.getAllColumns(), n.getVisibleLeafColumns(), n.getState().columnPinning.left, n.getState().columnPinning.right], (a, o, r, c) => {
      var f, d;
      const p = (f = r == null ? void 0 : r.map((v) => o.find((b) => b.id === v)).filter(Boolean)) != null ? f : [], h = (d = c == null ? void 0 : c.map((v) => o.find((b) => b.id === v)).filter(Boolean)) != null ? d : [], y = o.filter((v) => !(r != null && r.includes(v.id)) && !(c != null && c.includes(v.id)));
      return Du(a, [...p, ...y, ...h], n);
    }, _e(n.options, At)), n.getCenterHeaderGroups = we(() => [n.getAllColumns(), n.getVisibleLeafColumns(), n.getState().columnPinning.left, n.getState().columnPinning.right], (a, o, r, c) => (o = o.filter((f) => !(r != null && r.includes(f.id)) && !(c != null && c.includes(f.id))), Du(a, o, n, "center")), _e(n.options, At)), n.getLeftHeaderGroups = we(() => [n.getAllColumns(), n.getVisibleLeafColumns(), n.getState().columnPinning.left], (a, o, r) => {
      var c;
      const f = (c = r == null ? void 0 : r.map((d) => o.find((p) => p.id === d)).filter(Boolean)) != null ? c : [];
      return Du(a, f, n, "left");
    }, _e(n.options, At)), n.getRightHeaderGroups = we(() => [n.getAllColumns(), n.getVisibleLeafColumns(), n.getState().columnPinning.right], (a, o, r) => {
      var c;
      const f = (c = r == null ? void 0 : r.map((d) => o.find((p) => p.id === d)).filter(Boolean)) != null ? c : [];
      return Du(a, f, n, "right");
    }, _e(n.options, At)), n.getFooterGroups = we(() => [n.getHeaderGroups()], (a) => [...a].reverse(), _e(n.options, At)), n.getLeftFooterGroups = we(() => [n.getLeftHeaderGroups()], (a) => [...a].reverse(), _e(n.options, At)), n.getCenterFooterGroups = we(() => [n.getCenterHeaderGroups()], (a) => [...a].reverse(), _e(n.options, At)), n.getRightFooterGroups = we(() => [n.getRightHeaderGroups()], (a) => [...a].reverse(), _e(n.options, At)), n.getFlatHeaders = we(() => [n.getHeaderGroups()], (a) => a.map((o) => o.headers).flat(), _e(n.options, At)), n.getLeftFlatHeaders = we(() => [n.getLeftHeaderGroups()], (a) => a.map((o) => o.headers).flat(), _e(n.options, At)), n.getCenterFlatHeaders = we(() => [n.getCenterHeaderGroups()], (a) => a.map((o) => o.headers).flat(), _e(n.options, At)), n.getRightFlatHeaders = we(() => [n.getRightHeaderGroups()], (a) => a.map((o) => o.headers).flat(), _e(n.options, At)), n.getCenterLeafHeaders = we(() => [n.getCenterFlatHeaders()], (a) => a.filter((o) => {
      var r;
      return !((r = o.subHeaders) != null && r.length);
    }), _e(n.options, At)), n.getLeftLeafHeaders = we(() => [n.getLeftFlatHeaders()], (a) => a.filter((o) => {
      var r;
      return !((r = o.subHeaders) != null && r.length);
    }), _e(n.options, At)), n.getRightLeafHeaders = we(() => [n.getRightFlatHeaders()], (a) => a.filter((o) => {
      var r;
      return !((r = o.subHeaders) != null && r.length);
    }), _e(n.options, At)), n.getLeafHeaders = we(() => [n.getLeftHeaderGroups(), n.getCenterHeaderGroups(), n.getRightHeaderGroups()], (a, o, r) => {
      var c, f, d, p, h, y;
      return [...(c = (f = a[0]) == null ? void 0 : f.headers) != null ? c : [], ...(d = (p = o[0]) == null ? void 0 : p.headers) != null ? d : [], ...(h = (y = r[0]) == null ? void 0 : y.headers) != null ? h : []].map((C) => C.getLeafHeaders()).flat();
    }, _e(n.options, At));
  }
};
function Du(n, a, o, r) {
  var c, f;
  let d = 0;
  const p = function(b, w) {
    w === void 0 && (w = 1), d = Math.max(d, w), b.filter((_) => _.getIsVisible()).forEach((_) => {
      var E;
      (E = _.columns) != null && E.length && p(_.columns, w + 1);
    }, 0);
  };
  p(n);
  let h = [];
  const y = (b, w) => {
    const _ = {
      depth: w,
      id: [r, `${w}`].filter(Boolean).join("_"),
      headers: []
    }, E = [];
    b.forEach((R) => {
      const O = [...E].reverse()[0], I = R.column.depth === _.depth;
      let N, j = !1;
      if (I && R.column.parent ? N = R.column.parent : (N = R.column, j = !0), O && (O == null ? void 0 : O.column) === N)
        O.subHeaders.push(R);
      else {
        const A = my(o, N, {
          id: [r, w, N.id, R == null ? void 0 : R.id].filter(Boolean).join("_"),
          isPlaceholder: j,
          placeholderId: j ? `${E.filter((H) => H.column === N).length}` : void 0,
          depth: w,
          index: E.length
        });
        A.subHeaders.push(R), E.push(A);
      }
      _.headers.push(R), R.headerGroup = _;
    }), h.push(_), w > 0 && y(E, w - 1);
  }, C = a.map((b, w) => my(o, b, {
    depth: d,
    index: w
  }));
  y(C, d - 1), h.reverse();
  const v = (b) => b.filter((_) => _.column.getIsVisible()).map((_) => {
    let E = 0, R = 0, O = [0];
    _.subHeaders && _.subHeaders.length ? (O = [], v(_.subHeaders).forEach((N) => {
      let {
        colSpan: j,
        rowSpan: A
      } = N;
      E += j, O.push(A);
    })) : E = 1;
    const I = Math.min(...O);
    return R = R + I, _.colSpan = E, _.rowSpan = R, {
      colSpan: E,
      rowSpan: R
    };
  });
  return v((c = (f = h[0]) == null ? void 0 : f.headers) != null ? c : []), h;
}
const U1 = (n, a, o, r, c, f, d) => {
  let p = {
    id: a,
    index: r,
    original: o,
    depth: c,
    parentId: d,
    _valuesCache: {},
    _uniqueValuesCache: {},
    getValue: (h) => {
      if (p._valuesCache.hasOwnProperty(h))
        return p._valuesCache[h];
      const y = n.getColumn(h);
      if (y != null && y.accessorFn)
        return p._valuesCache[h] = y.accessorFn(p.original, r), p._valuesCache[h];
    },
    getUniqueValues: (h) => {
      if (p._uniqueValuesCache.hasOwnProperty(h))
        return p._uniqueValuesCache[h];
      const y = n.getColumn(h);
      if (y != null && y.accessorFn)
        return y.columnDef.getUniqueValues ? (p._uniqueValuesCache[h] = y.columnDef.getUniqueValues(p.original, r), p._uniqueValuesCache[h]) : (p._uniqueValuesCache[h] = [p.getValue(h)], p._uniqueValuesCache[h]);
    },
    renderValue: (h) => {
      var y;
      return (y = p.getValue(h)) != null ? y : n.options.renderFallbackValue;
    },
    subRows: [],
    getLeafRows: () => M1(p.subRows, (h) => h.subRows),
    getParentRow: () => p.parentId ? n.getRow(p.parentId, !0) : void 0,
    getParentRows: () => {
      let h = [], y = p;
      for (; ; ) {
        const C = y.getParentRow();
        if (!C) break;
        h.push(C), y = C;
      }
      return h.reverse();
    },
    getAllCells: we(() => [n.getAllLeafColumns()], (h) => h.map((y) => j1(n, p, y, y.id)), _e(n.options, "debugRows")),
    _getAllCellsByColumnId: we(() => [p.getAllCells()], (h) => h.reduce((y, C) => (y[C.column.id] = C, y), {}), _e(n.options, "debugRows"))
  };
  for (let h = 0; h < n._features.length; h++) {
    const y = n._features[h];
    y == null || y.createRow == null || y.createRow(p, n);
  }
  return p;
}, L1 = {
  createColumn: (n, a) => {
    n._getFacetedRowModel = a.options.getFacetedRowModel && a.options.getFacetedRowModel(a, n.id), n.getFacetedRowModel = () => n._getFacetedRowModel ? n._getFacetedRowModel() : a.getPreFilteredRowModel(), n._getFacetedUniqueValues = a.options.getFacetedUniqueValues && a.options.getFacetedUniqueValues(a, n.id), n.getFacetedUniqueValues = () => n._getFacetedUniqueValues ? n._getFacetedUniqueValues() : /* @__PURE__ */ new Map(), n._getFacetedMinMaxValues = a.options.getFacetedMinMaxValues && a.options.getFacetedMinMaxValues(a, n.id), n.getFacetedMinMaxValues = () => {
      if (n._getFacetedMinMaxValues)
        return n._getFacetedMinMaxValues();
    };
  }
}, a0 = (n, a, o) => {
  var r, c;
  const f = o == null || (r = o.toString()) == null ? void 0 : r.toLowerCase();
  return !!(!((c = n.getValue(a)) == null || (c = c.toString()) == null || (c = c.toLowerCase()) == null) && c.includes(f));
};
a0.autoRemove = (n) => An(n);
const o0 = (n, a, o) => {
  var r;
  return !!(!((r = n.getValue(a)) == null || (r = r.toString()) == null) && r.includes(o));
};
o0.autoRemove = (n) => An(n);
const r0 = (n, a, o) => {
  var r;
  return ((r = n.getValue(a)) == null || (r = r.toString()) == null ? void 0 : r.toLowerCase()) === (o == null ? void 0 : o.toLowerCase());
};
r0.autoRemove = (n) => An(n);
const u0 = (n, a, o) => {
  var r;
  return (r = n.getValue(a)) == null ? void 0 : r.includes(o);
};
u0.autoRemove = (n) => An(n);
const s0 = (n, a, o) => !o.some((r) => {
  var c;
  return !((c = n.getValue(a)) != null && c.includes(r));
});
s0.autoRemove = (n) => An(n) || !(n != null && n.length);
const c0 = (n, a, o) => o.some((r) => {
  var c;
  return (c = n.getValue(a)) == null ? void 0 : c.includes(r);
});
c0.autoRemove = (n) => An(n) || !(n != null && n.length);
const f0 = (n, a, o) => n.getValue(a) === o;
f0.autoRemove = (n) => An(n);
const d0 = (n, a, o) => n.getValue(a) == o;
d0.autoRemove = (n) => An(n);
const Xd = (n, a, o) => {
  let [r, c] = o;
  const f = n.getValue(a);
  return f >= r && f <= c;
};
Xd.resolveFilterValue = (n) => {
  let [a, o] = n, r = typeof a != "number" ? parseFloat(a) : a, c = typeof o != "number" ? parseFloat(o) : o, f = a === null || Number.isNaN(r) ? -1 / 0 : r, d = o === null || Number.isNaN(c) ? 1 / 0 : c;
  if (f > d) {
    const p = f;
    f = d, d = p;
  }
  return [f, d];
};
Xd.autoRemove = (n) => An(n) || An(n[0]) && An(n[1]);
const gl = {
  includesString: a0,
  includesStringSensitive: o0,
  equalsString: r0,
  arrIncludes: u0,
  arrIncludesAll: s0,
  arrIncludesSome: c0,
  equals: f0,
  weakEquals: d0,
  inNumberRange: Xd
};
function An(n) {
  return n == null || n === "";
}
const H1 = {
  getDefaultColumnDef: () => ({
    filterFn: "auto"
  }),
  getInitialState: (n) => ({
    columnFilters: [],
    ...n
  }),
  getDefaultOptions: (n) => ({
    onColumnFiltersChange: an("columnFilters", n),
    filterFromLeafRows: !1,
    maxLeafRowFilterDepth: 100
  }),
  createColumn: (n, a) => {
    n.getAutoFilterFn = () => {
      const o = a.getCoreRowModel().flatRows[0], r = o == null ? void 0 : o.getValue(n.id);
      return typeof r == "string" ? gl.includesString : typeof r == "number" ? gl.inNumberRange : typeof r == "boolean" || r !== null && typeof r == "object" ? gl.equals : Array.isArray(r) ? gl.arrIncludes : gl.weakEquals;
    }, n.getFilterFn = () => {
      var o, r;
      return ts(n.columnDef.filterFn) ? n.columnDef.filterFn : n.columnDef.filterFn === "auto" ? n.getAutoFilterFn() : (
        // @ts-ignore
        (o = (r = a.options.filterFns) == null ? void 0 : r[n.columnDef.filterFn]) != null ? o : gl[n.columnDef.filterFn]
      );
    }, n.getCanFilter = () => {
      var o, r, c;
      return ((o = n.columnDef.enableColumnFilter) != null ? o : !0) && ((r = a.options.enableColumnFilters) != null ? r : !0) && ((c = a.options.enableFilters) != null ? c : !0) && !!n.accessorFn;
    }, n.getIsFiltered = () => n.getFilterIndex() > -1, n.getFilterValue = () => {
      var o;
      return (o = a.getState().columnFilters) == null || (o = o.find((r) => r.id === n.id)) == null ? void 0 : o.value;
    }, n.getFilterIndex = () => {
      var o, r;
      return (o = (r = a.getState().columnFilters) == null ? void 0 : r.findIndex((c) => c.id === n.id)) != null ? o : -1;
    }, n.setFilterValue = (o) => {
      a.setColumnFilters((r) => {
        const c = n.getFilterFn(), f = r == null ? void 0 : r.find((C) => C.id === n.id), d = ei(o, f ? f.value : void 0);
        if (hy(c, d, n)) {
          var p;
          return (p = r == null ? void 0 : r.filter((C) => C.id !== n.id)) != null ? p : [];
        }
        const h = {
          id: n.id,
          value: d
        };
        if (f) {
          var y;
          return (y = r == null ? void 0 : r.map((C) => C.id === n.id ? h : C)) != null ? y : [];
        }
        return r != null && r.length ? [...r, h] : [h];
      });
    };
  },
  createRow: (n, a) => {
    n.columnFilters = {}, n.columnFiltersMeta = {};
  },
  createTable: (n) => {
    n.setColumnFilters = (a) => {
      const o = n.getAllLeafColumns(), r = (c) => {
        var f;
        return (f = ei(a, c)) == null ? void 0 : f.filter((d) => {
          const p = o.find((h) => h.id === d.id);
          if (p) {
            const h = p.getFilterFn();
            if (hy(h, d.value, p))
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
const I1 = (n, a, o) => o.reduce((r, c) => {
  const f = c.getValue(n);
  return r + (typeof f == "number" ? f : 0);
}, 0), V1 = (n, a, o) => {
  let r;
  return o.forEach((c) => {
    const f = c.getValue(n);
    f != null && (r > f || r === void 0 && f >= f) && (r = f);
  }), r;
}, P1 = (n, a, o) => {
  let r;
  return o.forEach((c) => {
    const f = c.getValue(n);
    f != null && (r < f || r === void 0 && f >= f) && (r = f);
  }), r;
}, B1 = (n, a, o) => {
  let r, c;
  return o.forEach((f) => {
    const d = f.getValue(n);
    d != null && (r === void 0 ? d >= d && (r = c = d) : (r > d && (r = d), c < d && (c = d)));
  }), [r, c];
}, q1 = (n, a) => {
  let o = 0, r = 0;
  if (a.forEach((c) => {
    let f = c.getValue(n);
    f != null && (f = +f) >= f && (++o, r += f);
  }), o) return r / o;
}, G1 = (n, a) => {
  if (!a.length)
    return;
  const o = a.map((f) => f.getValue(n));
  if (!D1(o))
    return;
  if (o.length === 1)
    return o[0];
  const r = Math.floor(o.length / 2), c = o.sort((f, d) => f - d);
  return o.length % 2 !== 0 ? c[r] : (c[r - 1] + c[r]) / 2;
}, k1 = (n, a) => Array.from(new Set(a.map((o) => o.getValue(n))).values()), Y1 = (n, a) => new Set(a.map((o) => o.getValue(n))).size, F1 = (n, a) => a.length, ld = {
  sum: I1,
  min: V1,
  max: P1,
  extent: B1,
  mean: q1,
  median: G1,
  unique: k1,
  uniqueCount: Y1,
  count: F1
}, X1 = {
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
    onGroupingChange: an("grouping", n),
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
        return ld.sum;
      if (Object.prototype.toString.call(r) === "[object Date]")
        return ld.extent;
    }, n.getAggregationFn = () => {
      var o, r;
      if (!n)
        throw new Error();
      return ts(n.columnDef.aggregationFn) ? n.columnDef.aggregationFn : n.columnDef.aggregationFn === "auto" ? n.getAutoAggregationFn() : (o = (r = a.options.aggregationFns) == null ? void 0 : r[n.columnDef.aggregationFn]) != null ? o : ld[n.columnDef.aggregationFn];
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
      var c;
      return !n.getIsGrouped() && !n.getIsPlaceholder() && !!((c = o.subRows) != null && c.length);
    };
  }
};
function $1(n, a, o) {
  if (!(a != null && a.length) || !o)
    return n;
  const r = n.filter((f) => !a.includes(f.id));
  return o === "remove" ? r : [...a.map((f) => n.find((d) => d.id === f)).filter(Boolean), ...r];
}
const Q1 = {
  getInitialState: (n) => ({
    columnOrder: [],
    ...n
  }),
  getDefaultOptions: (n) => ({
    onColumnOrderChange: an("columnOrder", n)
  }),
  createColumn: (n, a) => {
    n.getIndex = we((o) => [Yo(a, o)], (o) => o.findIndex((r) => r.id === n.id), _e(a.options, "debugColumns")), n.getIsFirstColumn = (o) => {
      var r;
      return ((r = Yo(a, o)[0]) == null ? void 0 : r.id) === n.id;
    }, n.getIsLastColumn = (o) => {
      var r;
      const c = Yo(a, o);
      return ((r = c[c.length - 1]) == null ? void 0 : r.id) === n.id;
    };
  },
  createTable: (n) => {
    n.setColumnOrder = (a) => n.options.onColumnOrderChange == null ? void 0 : n.options.onColumnOrderChange(a), n.resetColumnOrder = (a) => {
      var o;
      n.setColumnOrder(a ? [] : (o = n.initialState.columnOrder) != null ? o : []);
    }, n._getOrderColumnsFn = we(() => [n.getState().columnOrder, n.getState().grouping, n.options.groupedColumnMode], (a, o, r) => (c) => {
      let f = [];
      if (!(a != null && a.length))
        f = c;
      else {
        const d = [...a], p = [...c];
        for (; p.length && d.length; ) {
          const h = d.shift(), y = p.findIndex((C) => C.id === h);
          y > -1 && f.push(p.splice(y, 1)[0]);
        }
        f = [...f, ...p];
      }
      return $1(f, o, r);
    }, _e(n.options, "debugTable"));
  }
}, id = () => ({
  left: [],
  right: []
}), Z1 = {
  getInitialState: (n) => ({
    columnPinning: id(),
    ...n
  }),
  getDefaultOptions: (n) => ({
    onColumnPinningChange: an("columnPinning", n)
  }),
  createColumn: (n, a) => {
    n.pin = (o) => {
      const r = n.getLeafColumns().map((c) => c.id).filter(Boolean);
      a.setColumnPinning((c) => {
        var f, d;
        if (o === "right") {
          var p, h;
          return {
            left: ((p = c == null ? void 0 : c.left) != null ? p : []).filter((v) => !(r != null && r.includes(v))),
            right: [...((h = c == null ? void 0 : c.right) != null ? h : []).filter((v) => !(r != null && r.includes(v))), ...r]
          };
        }
        if (o === "left") {
          var y, C;
          return {
            left: [...((y = c == null ? void 0 : c.left) != null ? y : []).filter((v) => !(r != null && r.includes(v))), ...r],
            right: ((C = c == null ? void 0 : c.right) != null ? C : []).filter((v) => !(r != null && r.includes(v)))
          };
        }
        return {
          left: ((f = c == null ? void 0 : c.left) != null ? f : []).filter((v) => !(r != null && r.includes(v))),
          right: ((d = c == null ? void 0 : c.right) != null ? d : []).filter((v) => !(r != null && r.includes(v)))
        };
      });
    }, n.getCanPin = () => n.getLeafColumns().some((r) => {
      var c, f, d;
      return ((c = r.columnDef.enablePinning) != null ? c : !0) && ((f = (d = a.options.enableColumnPinning) != null ? d : a.options.enablePinning) != null ? f : !0);
    }), n.getIsPinned = () => {
      const o = n.getLeafColumns().map((p) => p.id), {
        left: r,
        right: c
      } = a.getState().columnPinning, f = o.some((p) => r == null ? void 0 : r.includes(p)), d = o.some((p) => c == null ? void 0 : c.includes(p));
      return f ? "left" : d ? "right" : !1;
    }, n.getPinnedIndex = () => {
      var o, r;
      const c = n.getIsPinned();
      return c ? (o = (r = a.getState().columnPinning) == null || (r = r[c]) == null ? void 0 : r.indexOf(n.id)) != null ? o : -1 : 0;
    };
  },
  createRow: (n, a) => {
    n.getCenterVisibleCells = we(() => [n._getAllVisibleCells(), a.getState().columnPinning.left, a.getState().columnPinning.right], (o, r, c) => {
      const f = [...r ?? [], ...c ?? []];
      return o.filter((d) => !f.includes(d.column.id));
    }, _e(a.options, "debugRows")), n.getLeftVisibleCells = we(() => [n._getAllVisibleCells(), a.getState().columnPinning.left], (o, r) => (r ?? []).map((f) => o.find((d) => d.column.id === f)).filter(Boolean).map((f) => ({
      ...f,
      position: "left"
    })), _e(a.options, "debugRows")), n.getRightVisibleCells = we(() => [n._getAllVisibleCells(), a.getState().columnPinning.right], (o, r) => (r ?? []).map((f) => o.find((d) => d.column.id === f)).filter(Boolean).map((f) => ({
      ...f,
      position: "right"
    })), _e(a.options, "debugRows"));
  },
  createTable: (n) => {
    n.setColumnPinning = (a) => n.options.onColumnPinningChange == null ? void 0 : n.options.onColumnPinningChange(a), n.resetColumnPinning = (a) => {
      var o, r;
      return n.setColumnPinning(a ? id() : (o = (r = n.initialState) == null ? void 0 : r.columnPinning) != null ? o : id());
    }, n.getIsSomeColumnsPinned = (a) => {
      var o;
      const r = n.getState().columnPinning;
      if (!a) {
        var c, f;
        return !!((c = r.left) != null && c.length || (f = r.right) != null && f.length);
      }
      return !!((o = r[a]) != null && o.length);
    }, n.getLeftLeafColumns = we(() => [n.getAllLeafColumns(), n.getState().columnPinning.left], (a, o) => (o ?? []).map((r) => a.find((c) => c.id === r)).filter(Boolean), _e(n.options, "debugColumns")), n.getRightLeafColumns = we(() => [n.getAllLeafColumns(), n.getState().columnPinning.right], (a, o) => (o ?? []).map((r) => a.find((c) => c.id === r)).filter(Boolean), _e(n.options, "debugColumns")), n.getCenterLeafColumns = we(() => [n.getAllLeafColumns(), n.getState().columnPinning.left, n.getState().columnPinning.right], (a, o, r) => {
      const c = [...o ?? [], ...r ?? []];
      return a.filter((f) => !c.includes(f.id));
    }, _e(n.options, "debugColumns"));
  }
};
function K1(n) {
  return n || (typeof document < "u" ? document : null);
}
const Mu = {
  size: 150,
  minSize: 20,
  maxSize: Number.MAX_SAFE_INTEGER
}, ad = () => ({
  startOffset: null,
  startSize: null,
  deltaOffset: null,
  deltaPercentage: null,
  isResizingColumn: !1,
  columnSizingStart: []
}), J1 = {
  getDefaultColumnDef: () => Mu,
  getInitialState: (n) => ({
    columnSizing: {},
    columnSizingInfo: ad(),
    ...n
  }),
  getDefaultOptions: (n) => ({
    columnResizeMode: "onEnd",
    columnResizeDirection: "ltr",
    onColumnSizingChange: an("columnSizing", n),
    onColumnSizingInfoChange: an("columnSizingInfo", n)
  }),
  createColumn: (n, a) => {
    n.getSize = () => {
      var o, r, c;
      const f = a.getState().columnSizing[n.id];
      return Math.min(Math.max((o = n.columnDef.minSize) != null ? o : Mu.minSize, (r = f ?? n.columnDef.size) != null ? r : Mu.size), (c = n.columnDef.maxSize) != null ? c : Mu.maxSize);
    }, n.getStart = we((o) => [o, Yo(a, o), a.getState().columnSizing], (o, r) => r.slice(0, n.getIndex(o)).reduce((c, f) => c + f.getSize(), 0), _e(a.options, "debugColumns")), n.getAfter = we((o) => [o, Yo(a, o), a.getState().columnSizing], (o, r) => r.slice(n.getIndex(o) + 1).reduce((c, f) => c + f.getSize(), 0), _e(a.options, "debugColumns")), n.resetSize = () => {
      a.setColumnSizing((o) => {
        let {
          [n.id]: r,
          ...c
        } = o;
        return c;
      });
    }, n.getCanResize = () => {
      var o, r;
      return ((o = n.columnDef.enableResizing) != null ? o : !0) && ((r = a.options.enableColumnResizing) != null ? r : !0);
    }, n.getIsResizing = () => a.getState().columnSizingInfo.isResizingColumn === n.id;
  },
  createHeader: (n, a) => {
    n.getSize = () => {
      let o = 0;
      const r = (c) => {
        if (c.subHeaders.length)
          c.subHeaders.forEach(r);
        else {
          var f;
          o += (f = c.column.getSize()) != null ? f : 0;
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
      const r = a.getColumn(n.column.id), c = r == null ? void 0 : r.getCanResize();
      return (f) => {
        if (!r || !c || (f.persist == null || f.persist(), od(f) && f.touches && f.touches.length > 1))
          return;
        const d = n.getSize(), p = n ? n.getLeafHeaders().map((O) => [O.column.id, O.column.getSize()]) : [[r.id, r.getSize()]], h = od(f) ? Math.round(f.touches[0].clientX) : f.clientX, y = {}, C = (O, I) => {
          typeof I == "number" && (a.setColumnSizingInfo((N) => {
            var j, A;
            const H = a.options.columnResizeDirection === "rtl" ? -1 : 1, V = (I - ((j = N == null ? void 0 : N.startOffset) != null ? j : 0)) * H, G = Math.max(V / ((A = N == null ? void 0 : N.startSize) != null ? A : 0), -0.999999);
            return N.columnSizingStart.forEach((W) => {
              let [te, le] = W;
              y[te] = Math.round(Math.max(le + le * G, 0) * 100) / 100;
            }), {
              ...N,
              deltaOffset: V,
              deltaPercentage: G
            };
          }), (a.options.columnResizeMode === "onChange" || O === "end") && a.setColumnSizing((N) => ({
            ...N,
            ...y
          })));
        }, v = (O) => C("move", O), b = (O) => {
          C("end", O), a.setColumnSizingInfo((I) => ({
            ...I,
            isResizingColumn: !1,
            startOffset: null,
            startSize: null,
            deltaOffset: null,
            deltaPercentage: null,
            columnSizingStart: []
          }));
        }, w = K1(o), _ = {
          moveHandler: (O) => v(O.clientX),
          upHandler: (O) => {
            w == null || w.removeEventListener("mousemove", _.moveHandler), w == null || w.removeEventListener("mouseup", _.upHandler), b(O.clientX);
          }
        }, E = {
          moveHandler: (O) => (O.cancelable && (O.preventDefault(), O.stopPropagation()), v(O.touches[0].clientX), !1),
          upHandler: (O) => {
            var I;
            w == null || w.removeEventListener("touchmove", E.moveHandler), w == null || w.removeEventListener("touchend", E.upHandler), O.cancelable && (O.preventDefault(), O.stopPropagation()), b((I = O.touches[0]) == null ? void 0 : I.clientX);
          }
        }, R = W1() ? {
          passive: !1
        } : !1;
        od(f) ? (w == null || w.addEventListener("touchmove", E.moveHandler, R), w == null || w.addEventListener("touchend", E.upHandler, R)) : (w == null || w.addEventListener("mousemove", _.moveHandler, R), w == null || w.addEventListener("mouseup", _.upHandler, R)), a.setColumnSizingInfo((O) => ({
          ...O,
          startOffset: h,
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
      n.setColumnSizingInfo(a ? ad() : (o = n.initialState.columnSizingInfo) != null ? o : ad());
    }, n.getTotalSize = () => {
      var a, o;
      return (a = (o = n.getHeaderGroups()[0]) == null ? void 0 : o.headers.reduce((r, c) => r + c.getSize(), 0)) != null ? a : 0;
    }, n.getLeftTotalSize = () => {
      var a, o;
      return (a = (o = n.getLeftHeaderGroups()[0]) == null ? void 0 : o.headers.reduce((r, c) => r + c.getSize(), 0)) != null ? a : 0;
    }, n.getCenterTotalSize = () => {
      var a, o;
      return (a = (o = n.getCenterHeaderGroups()[0]) == null ? void 0 : o.headers.reduce((r, c) => r + c.getSize(), 0)) != null ? a : 0;
    }, n.getRightTotalSize = () => {
      var a, o;
      return (a = (o = n.getRightHeaderGroups()[0]) == null ? void 0 : o.headers.reduce((r, c) => r + c.getSize(), 0)) != null ? a : 0;
    };
  }
};
let ju = null;
function W1() {
  if (typeof ju == "boolean") return ju;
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
  return ju = n, ju;
}
function od(n) {
  return n.type === "touchstart";
}
const ew = {
  getInitialState: (n) => ({
    columnVisibility: {},
    ...n
  }),
  getDefaultOptions: (n) => ({
    onColumnVisibilityChange: an("columnVisibility", n)
  }),
  createColumn: (n, a) => {
    n.toggleVisibility = (o) => {
      n.getCanHide() && a.setColumnVisibility((r) => ({
        ...r,
        [n.id]: o ?? !n.getIsVisible()
      }));
    }, n.getIsVisible = () => {
      var o, r;
      const c = n.columns;
      return (o = c.length ? c.some((f) => f.getIsVisible()) : (r = a.getState().columnVisibility) == null ? void 0 : r[n.id]) != null ? o : !0;
    }, n.getCanHide = () => {
      var o, r;
      return ((o = n.columnDef.enableHiding) != null ? o : !0) && ((r = a.options.enableHiding) != null ? r : !0);
    }, n.getToggleVisibilityHandler = () => (o) => {
      n.toggleVisibility == null || n.toggleVisibility(o.target.checked);
    };
  },
  createRow: (n, a) => {
    n._getAllVisibleCells = we(() => [n.getAllCells(), a.getState().columnVisibility], (o) => o.filter((r) => r.column.getIsVisible()), _e(a.options, "debugRows")), n.getVisibleCells = we(() => [n.getLeftVisibleCells(), n.getCenterVisibleCells(), n.getRightVisibleCells()], (o, r, c) => [...o, ...r, ...c], _e(a.options, "debugRows"));
  },
  createTable: (n) => {
    const a = (o, r) => we(() => [r(), r().filter((c) => c.getIsVisible()).map((c) => c.id).join("_")], (c) => c.filter((f) => f.getIsVisible == null ? void 0 : f.getIsVisible()), _e(n.options, "debugColumns"));
    n.getVisibleFlatColumns = a("getVisibleFlatColumns", () => n.getAllFlatColumns()), n.getVisibleLeafColumns = a("getVisibleLeafColumns", () => n.getAllLeafColumns()), n.getLeftVisibleLeafColumns = a("getLeftVisibleLeafColumns", () => n.getLeftLeafColumns()), n.getRightVisibleLeafColumns = a("getRightVisibleLeafColumns", () => n.getRightLeafColumns()), n.getCenterVisibleLeafColumns = a("getCenterVisibleLeafColumns", () => n.getCenterLeafColumns()), n.setColumnVisibility = (o) => n.options.onColumnVisibilityChange == null ? void 0 : n.options.onColumnVisibilityChange(o), n.resetColumnVisibility = (o) => {
      var r;
      n.setColumnVisibility(o ? {} : (r = n.initialState.columnVisibility) != null ? r : {});
    }, n.toggleAllColumnsVisible = (o) => {
      var r;
      o = (r = o) != null ? r : !n.getIsAllColumnsVisible(), n.setColumnVisibility(n.getAllLeafColumns().reduce((c, f) => ({
        ...c,
        [f.id]: o || !(f.getCanHide != null && f.getCanHide())
      }), {}));
    }, n.getIsAllColumnsVisible = () => !n.getAllLeafColumns().some((o) => !(o.getIsVisible != null && o.getIsVisible())), n.getIsSomeColumnsVisible = () => n.getAllLeafColumns().some((o) => o.getIsVisible == null ? void 0 : o.getIsVisible()), n.getToggleAllColumnsVisibilityHandler = () => (o) => {
      var r;
      n.toggleAllColumnsVisible((r = o.target) == null ? void 0 : r.checked);
    };
  }
};
function Yo(n, a) {
  return a ? a === "center" ? n.getCenterVisibleLeafColumns() : a === "left" ? n.getLeftVisibleLeafColumns() : n.getRightVisibleLeafColumns() : n.getVisibleLeafColumns();
}
const tw = {
  createTable: (n) => {
    n._getGlobalFacetedRowModel = n.options.getFacetedRowModel && n.options.getFacetedRowModel(n, "__global__"), n.getGlobalFacetedRowModel = () => n.options.manualFiltering || !n._getGlobalFacetedRowModel ? n.getPreFilteredRowModel() : n._getGlobalFacetedRowModel(), n._getGlobalFacetedUniqueValues = n.options.getFacetedUniqueValues && n.options.getFacetedUniqueValues(n, "__global__"), n.getGlobalFacetedUniqueValues = () => n._getGlobalFacetedUniqueValues ? n._getGlobalFacetedUniqueValues() : /* @__PURE__ */ new Map(), n._getGlobalFacetedMinMaxValues = n.options.getFacetedMinMaxValues && n.options.getFacetedMinMaxValues(n, "__global__"), n.getGlobalFacetedMinMaxValues = () => {
      if (n._getGlobalFacetedMinMaxValues)
        return n._getGlobalFacetedMinMaxValues();
    };
  }
}, nw = {
  getInitialState: (n) => ({
    globalFilter: void 0,
    ...n
  }),
  getDefaultOptions: (n) => ({
    onGlobalFilterChange: an("globalFilter", n),
    globalFilterFn: "auto",
    getColumnCanGlobalFilter: (a) => {
      var o;
      const r = (o = n.getCoreRowModel().flatRows[0]) == null || (o = o._getAllCellsByColumnId()[a.id]) == null ? void 0 : o.getValue();
      return typeof r == "string" || typeof r == "number";
    }
  }),
  createColumn: (n, a) => {
    n.getCanGlobalFilter = () => {
      var o, r, c, f;
      return ((o = n.columnDef.enableGlobalFilter) != null ? o : !0) && ((r = a.options.enableGlobalFilter) != null ? r : !0) && ((c = a.options.enableFilters) != null ? c : !0) && ((f = a.options.getColumnCanGlobalFilter == null ? void 0 : a.options.getColumnCanGlobalFilter(n)) != null ? f : !0) && !!n.accessorFn;
    };
  },
  createTable: (n) => {
    n.getGlobalAutoFilterFn = () => gl.includesString, n.getGlobalFilterFn = () => {
      var a, o;
      const {
        globalFilterFn: r
      } = n.options;
      return ts(r) ? r : r === "auto" ? n.getGlobalAutoFilterFn() : (a = (o = n.options.filterFns) == null ? void 0 : o[r]) != null ? a : gl[r];
    }, n.setGlobalFilter = (a) => {
      n.options.onGlobalFilterChange == null || n.options.onGlobalFilterChange(a);
    }, n.resetGlobalFilter = (a) => {
      n.setGlobalFilter(a ? void 0 : n.initialState.globalFilter);
    };
  }
}, lw = {
  getInitialState: (n) => ({
    expanded: {},
    ...n
  }),
  getDefaultOptions: (n) => ({
    onExpandedChange: an("expanded", n),
    paginateExpandedRows: !0
  }),
  createTable: (n) => {
    let a = !1, o = !1;
    n._autoResetExpanded = () => {
      var r, c;
      if (!a) {
        n._queue(() => {
          a = !0;
        });
        return;
      }
      if ((r = (c = n.options.autoResetAll) != null ? c : n.options.autoResetExpanded) != null ? r : !n.options.manualExpanding) {
        if (o) return;
        o = !0, n._queue(() => {
          n.resetExpanded(), o = !1;
        });
      }
    }, n.setExpanded = (r) => n.options.onExpandedChange == null ? void 0 : n.options.onExpandedChange(r), n.toggleAllRowsExpanded = (r) => {
      r ?? !n.getIsAllRowsExpanded() ? n.setExpanded(!0) : n.setExpanded({});
    }, n.resetExpanded = (r) => {
      var c, f;
      n.setExpanded(r ? {} : (c = (f = n.initialState) == null ? void 0 : f.expanded) != null ? c : {});
    }, n.getCanSomeRowsExpand = () => n.getPrePaginationRowModel().flatRows.some((r) => r.getCanExpand()), n.getToggleAllRowsExpandedHandler = () => (r) => {
      r.persist == null || r.persist(), n.toggleAllRowsExpanded();
    }, n.getIsSomeRowsExpanded = () => {
      const r = n.getState().expanded;
      return r === !0 || Object.values(r).some(Boolean);
    }, n.getIsAllRowsExpanded = () => {
      const r = n.getState().expanded;
      return typeof r == "boolean" ? r === !0 : !(!Object.keys(r).length || n.getRowModel().flatRows.some((c) => !c.getIsExpanded()));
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
        var c;
        const f = r === !0 ? !0 : !!(r != null && r[n.id]);
        let d = {};
        if (r === !0 ? Object.keys(a.getRowModel().rowsById).forEach((p) => {
          d[p] = !0;
        }) : d = r, o = (c = o) != null ? c : !f, !f && o)
          return {
            ...d,
            [n.id]: !0
          };
        if (f && !o) {
          const {
            [n.id]: p,
            ...h
          } = d;
          return h;
        }
        return r;
      });
    }, n.getIsExpanded = () => {
      var o;
      const r = a.getState().expanded;
      return !!((o = a.options.getIsRowExpanded == null ? void 0 : a.options.getIsRowExpanded(n)) != null ? o : r === !0 || r != null && r[n.id]);
    }, n.getCanExpand = () => {
      var o, r, c;
      return (o = a.options.getRowCanExpand == null ? void 0 : a.options.getRowCanExpand(n)) != null ? o : ((r = a.options.enableExpanding) != null ? r : !0) && !!((c = n.subRows) != null && c.length);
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
}, wd = 0, _d = 10, rd = () => ({
  pageIndex: wd,
  pageSize: _d
}), iw = {
  getInitialState: (n) => ({
    ...n,
    pagination: {
      ...rd(),
      ...n == null ? void 0 : n.pagination
    }
  }),
  getDefaultOptions: (n) => ({
    onPaginationChange: an("pagination", n)
  }),
  createTable: (n) => {
    let a = !1, o = !1;
    n._autoResetPageIndex = () => {
      var r, c;
      if (!a) {
        n._queue(() => {
          a = !0;
        });
        return;
      }
      if ((r = (c = n.options.autoResetAll) != null ? c : n.options.autoResetPageIndex) != null ? r : !n.options.manualPagination) {
        if (o) return;
        o = !0, n._queue(() => {
          n.resetPageIndex(), o = !1;
        });
      }
    }, n.setPagination = (r) => {
      const c = (f) => ei(r, f);
      return n.options.onPaginationChange == null ? void 0 : n.options.onPaginationChange(c);
    }, n.resetPagination = (r) => {
      var c;
      n.setPagination(r ? rd() : (c = n.initialState.pagination) != null ? c : rd());
    }, n.setPageIndex = (r) => {
      n.setPagination((c) => {
        let f = ei(r, c.pageIndex);
        const d = typeof n.options.pageCount > "u" || n.options.pageCount === -1 ? Number.MAX_SAFE_INTEGER : n.options.pageCount - 1;
        return f = Math.max(0, Math.min(f, d)), {
          ...c,
          pageIndex: f
        };
      });
    }, n.resetPageIndex = (r) => {
      var c, f;
      n.setPageIndex(r ? wd : (c = (f = n.initialState) == null || (f = f.pagination) == null ? void 0 : f.pageIndex) != null ? c : wd);
    }, n.resetPageSize = (r) => {
      var c, f;
      n.setPageSize(r ? _d : (c = (f = n.initialState) == null || (f = f.pagination) == null ? void 0 : f.pageSize) != null ? c : _d);
    }, n.setPageSize = (r) => {
      n.setPagination((c) => {
        const f = Math.max(1, ei(r, c.pageSize)), d = c.pageSize * c.pageIndex, p = Math.floor(d / f);
        return {
          ...c,
          pageIndex: p,
          pageSize: f
        };
      });
    }, n.setPageCount = (r) => n.setPagination((c) => {
      var f;
      let d = ei(r, (f = n.options.pageCount) != null ? f : -1);
      return typeof d == "number" && (d = Math.max(-1, d)), {
        ...c,
        pageCount: d
      };
    }), n.getPageOptions = we(() => [n.getPageCount()], (r) => {
      let c = [];
      return r && r > 0 && (c = [...new Array(r)].fill(null).map((f, d) => d)), c;
    }, _e(n.options, "debugTable")), n.getCanPreviousPage = () => n.getState().pagination.pageIndex > 0, n.getCanNextPage = () => {
      const {
        pageIndex: r
      } = n.getState().pagination, c = n.getPageCount();
      return c === -1 ? !0 : c === 0 ? !1 : r < c - 1;
    }, n.previousPage = () => n.setPageIndex((r) => r - 1), n.nextPage = () => n.setPageIndex((r) => r + 1), n.firstPage = () => n.setPageIndex(0), n.lastPage = () => n.setPageIndex(n.getPageCount() - 1), n.getPrePaginationRowModel = () => n.getExpandedRowModel(), n.getPaginationRowModel = () => (!n._getPaginationRowModel && n.options.getPaginationRowModel && (n._getPaginationRowModel = n.options.getPaginationRowModel(n)), n.options.manualPagination || !n._getPaginationRowModel ? n.getPrePaginationRowModel() : n._getPaginationRowModel()), n.getPageCount = () => {
      var r;
      return (r = n.options.pageCount) != null ? r : Math.ceil(n.getRowCount() / n.getState().pagination.pageSize);
    }, n.getRowCount = () => {
      var r;
      return (r = n.options.rowCount) != null ? r : n.getPrePaginationRowModel().rows.length;
    };
  }
}, ud = () => ({
  top: [],
  bottom: []
}), aw = {
  getInitialState: (n) => ({
    rowPinning: ud(),
    ...n
  }),
  getDefaultOptions: (n) => ({
    onRowPinningChange: an("rowPinning", n)
  }),
  createRow: (n, a) => {
    n.pin = (o, r, c) => {
      const f = r ? n.getLeafRows().map((h) => {
        let {
          id: y
        } = h;
        return y;
      }) : [], d = c ? n.getParentRows().map((h) => {
        let {
          id: y
        } = h;
        return y;
      }) : [], p = /* @__PURE__ */ new Set([...d, n.id, ...f]);
      a.setRowPinning((h) => {
        var y, C;
        if (o === "bottom") {
          var v, b;
          return {
            top: ((v = h == null ? void 0 : h.top) != null ? v : []).filter((E) => !(p != null && p.has(E))),
            bottom: [...((b = h == null ? void 0 : h.bottom) != null ? b : []).filter((E) => !(p != null && p.has(E))), ...Array.from(p)]
          };
        }
        if (o === "top") {
          var w, _;
          return {
            top: [...((w = h == null ? void 0 : h.top) != null ? w : []).filter((E) => !(p != null && p.has(E))), ...Array.from(p)],
            bottom: ((_ = h == null ? void 0 : h.bottom) != null ? _ : []).filter((E) => !(p != null && p.has(E)))
          };
        }
        return {
          top: ((y = h == null ? void 0 : h.top) != null ? y : []).filter((E) => !(p != null && p.has(E))),
          bottom: ((C = h == null ? void 0 : h.bottom) != null ? C : []).filter((E) => !(p != null && p.has(E)))
        };
      });
    }, n.getCanPin = () => {
      var o;
      const {
        enableRowPinning: r,
        enablePinning: c
      } = a.options;
      return typeof r == "function" ? r(n) : (o = r ?? c) != null ? o : !0;
    }, n.getIsPinned = () => {
      const o = [n.id], {
        top: r,
        bottom: c
      } = a.getState().rowPinning, f = o.some((p) => r == null ? void 0 : r.includes(p)), d = o.some((p) => c == null ? void 0 : c.includes(p));
      return f ? "top" : d ? "bottom" : !1;
    }, n.getPinnedIndex = () => {
      var o, r;
      const c = n.getIsPinned();
      if (!c) return -1;
      const f = (o = c === "top" ? a.getTopRows() : a.getBottomRows()) == null ? void 0 : o.map((d) => {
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
      return n.setRowPinning(a ? ud() : (o = (r = n.initialState) == null ? void 0 : r.rowPinning) != null ? o : ud());
    }, n.getIsSomeRowsPinned = (a) => {
      var o;
      const r = n.getState().rowPinning;
      if (!a) {
        var c, f;
        return !!((c = r.top) != null && c.length || (f = r.bottom) != null && f.length);
      }
      return !!((o = r[a]) != null && o.length);
    }, n._getPinnedRows = (a, o, r) => {
      var c;
      return ((c = n.options.keepPinnedRows) == null || c ? (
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
    }, n.getTopRows = we(() => [n.getRowModel().rows, n.getState().rowPinning.top], (a, o) => n._getPinnedRows(a, o, "top"), _e(n.options, "debugRows")), n.getBottomRows = we(() => [n.getRowModel().rows, n.getState().rowPinning.bottom], (a, o) => n._getPinnedRows(a, o, "bottom"), _e(n.options, "debugRows")), n.getCenterRows = we(() => [n.getRowModel().rows, n.getState().rowPinning.top, n.getState().rowPinning.bottom], (a, o, r) => {
      const c = /* @__PURE__ */ new Set([...o ?? [], ...r ?? []]);
      return a.filter((f) => !c.has(f.id));
    }, _e(n.options, "debugRows"));
  }
}, ow = {
  getInitialState: (n) => ({
    rowSelection: {},
    ...n
  }),
  getDefaultOptions: (n) => ({
    onRowSelectionChange: an("rowSelection", n),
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
        }, c = n.getPreGroupedRowModel().flatRows;
        return a ? c.forEach((f) => {
          f.getCanSelect() && (r[f.id] = !0);
        }) : c.forEach((f) => {
          delete r[f.id];
        }), r;
      });
    }, n.toggleAllPageRowsSelected = (a) => n.setRowSelection((o) => {
      const r = typeof a < "u" ? a : !n.getIsAllPageRowsSelected(), c = {
        ...o
      };
      return n.getRowModel().rows.forEach((f) => {
        Ed(c, f.id, r, !0, n);
      }), c;
    }), n.getPreSelectedRowModel = () => n.getCoreRowModel(), n.getSelectedRowModel = we(() => [n.getState().rowSelection, n.getCoreRowModel()], (a, o) => Object.keys(a).length ? sd(n, o) : {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, _e(n.options, "debugTable")), n.getFilteredSelectedRowModel = we(() => [n.getState().rowSelection, n.getFilteredRowModel()], (a, o) => Object.keys(a).length ? sd(n, o) : {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, _e(n.options, "debugTable")), n.getGroupedSelectedRowModel = we(() => [n.getState().rowSelection, n.getSortedRowModel()], (a, o) => Object.keys(a).length ? sd(n, o) : {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, _e(n.options, "debugTable")), n.getIsAllRowsSelected = () => {
      const a = n.getFilteredRowModel().flatRows, {
        rowSelection: o
      } = n.getState();
      let r = !!(a.length && Object.keys(o).length);
      return r && a.some((c) => c.getCanSelect() && !o[c.id]) && (r = !1), r;
    }, n.getIsAllPageRowsSelected = () => {
      const a = n.getPaginationRowModel().flatRows.filter((c) => c.getCanSelect()), {
        rowSelection: o
      } = n.getState();
      let r = !!a.length;
      return r && a.some((c) => !o[c.id]) && (r = !1), r;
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
      const c = n.getIsSelected();
      a.setRowSelection((f) => {
        var d;
        if (o = typeof o < "u" ? o : !c, n.getCanSelect() && c === o)
          return f;
        const p = {
          ...f
        };
        return Ed(p, n.id, o, (d = r == null ? void 0 : r.selectChildren) != null ? d : !0, a), p;
      });
    }, n.getIsSelected = () => {
      const {
        rowSelection: o
      } = a.getState();
      return $d(n, o);
    }, n.getIsSomeSelected = () => {
      const {
        rowSelection: o
      } = a.getState();
      return Rd(n, o) === "some";
    }, n.getIsAllSubRowsSelected = () => {
      const {
        rowSelection: o
      } = a.getState();
      return Rd(n, o) === "all";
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
        var c;
        o && n.toggleSelected((c = r.target) == null ? void 0 : c.checked);
      };
    };
  }
}, Ed = (n, a, o, r, c) => {
  var f;
  const d = c.getRow(a, !0);
  o ? (d.getCanMultiSelect() || Object.keys(n).forEach((p) => delete n[p]), d.getCanSelect() && (n[a] = !0)) : delete n[a], r && (f = d.subRows) != null && f.length && d.getCanSelectSubRows() && d.subRows.forEach((p) => Ed(n, p.id, o, r, c));
};
function sd(n, a) {
  const o = n.getState().rowSelection, r = [], c = {}, f = function(d, p) {
    return d.map((h) => {
      var y;
      const C = $d(h, o);
      if (C && (r.push(h), c[h.id] = h), (y = h.subRows) != null && y.length && (h = {
        ...h,
        subRows: f(h.subRows)
      }), C)
        return h;
    }).filter(Boolean);
  };
  return {
    rows: f(a.rows),
    flatRows: r,
    rowsById: c
  };
}
function $d(n, a) {
  var o;
  return (o = a[n.id]) != null ? o : !1;
}
function Rd(n, a, o) {
  var r;
  if (!((r = n.subRows) != null && r.length)) return !1;
  let c = !0, f = !1;
  return n.subRows.forEach((d) => {
    if (!(f && !c) && (d.getCanSelect() && ($d(d, a) ? f = !0 : c = !1), d.subRows && d.subRows.length)) {
      const p = Rd(d, a);
      p === "all" ? f = !0 : (p === "some" && (f = !0), c = !1);
    }
  }), c ? "all" : f ? "some" : !1;
}
const Td = /([0-9]+)/gm, rw = (n, a, o) => p0(ni(n.getValue(o)).toLowerCase(), ni(a.getValue(o)).toLowerCase()), uw = (n, a, o) => p0(ni(n.getValue(o)), ni(a.getValue(o))), sw = (n, a, o) => Qd(ni(n.getValue(o)).toLowerCase(), ni(a.getValue(o)).toLowerCase()), cw = (n, a, o) => Qd(ni(n.getValue(o)), ni(a.getValue(o))), fw = (n, a, o) => {
  const r = n.getValue(o), c = a.getValue(o);
  return r > c ? 1 : r < c ? -1 : 0;
}, dw = (n, a, o) => Qd(n.getValue(o), a.getValue(o));
function Qd(n, a) {
  return n === a ? 0 : n > a ? 1 : -1;
}
function ni(n) {
  return typeof n == "number" ? isNaN(n) || n === 1 / 0 || n === -1 / 0 ? "" : String(n) : typeof n == "string" ? n : "";
}
function p0(n, a) {
  const o = n.split(Td).filter(Boolean), r = a.split(Td).filter(Boolean);
  for (; o.length && r.length; ) {
    const c = o.shift(), f = r.shift(), d = parseInt(c, 10), p = parseInt(f, 10), h = [d, p].sort();
    if (isNaN(h[0])) {
      if (c > f)
        return 1;
      if (f > c)
        return -1;
      continue;
    }
    if (isNaN(h[1]))
      return isNaN(d) ? -1 : 1;
    if (d > p)
      return 1;
    if (p > d)
      return -1;
  }
  return o.length - r.length;
}
const Go = {
  alphanumeric: rw,
  alphanumericCaseSensitive: uw,
  text: sw,
  textCaseSensitive: cw,
  datetime: fw,
  basic: dw
}, pw = {
  getInitialState: (n) => ({
    sorting: [],
    ...n
  }),
  getDefaultColumnDef: () => ({
    sortingFn: "auto",
    sortUndefined: 1
  }),
  getDefaultOptions: (n) => ({
    onSortingChange: an("sorting", n),
    isMultiSortEvent: (a) => a.shiftKey
  }),
  createColumn: (n, a) => {
    n.getAutoSortingFn = () => {
      const o = a.getFilteredRowModel().flatRows.slice(10);
      let r = !1;
      for (const c of o) {
        const f = c == null ? void 0 : c.getValue(n.id);
        if (Object.prototype.toString.call(f) === "[object Date]")
          return Go.datetime;
        if (typeof f == "string" && (r = !0, f.split(Td).length > 1))
          return Go.alphanumeric;
      }
      return r ? Go.text : Go.basic;
    }, n.getAutoSortDir = () => {
      const o = a.getFilteredRowModel().flatRows[0];
      return typeof (o == null ? void 0 : o.getValue(n.id)) == "string" ? "asc" : "desc";
    }, n.getSortingFn = () => {
      var o, r;
      if (!n)
        throw new Error();
      return ts(n.columnDef.sortingFn) ? n.columnDef.sortingFn : n.columnDef.sortingFn === "auto" ? n.getAutoSortingFn() : (o = (r = a.options.sortingFns) == null ? void 0 : r[n.columnDef.sortingFn]) != null ? o : Go[n.columnDef.sortingFn];
    }, n.toggleSorting = (o, r) => {
      const c = n.getNextSortingOrder(), f = typeof o < "u" && o !== null;
      a.setSorting((d) => {
        const p = d == null ? void 0 : d.find((w) => w.id === n.id), h = d == null ? void 0 : d.findIndex((w) => w.id === n.id);
        let y = [], C, v = f ? o : c === "desc";
        if (d != null && d.length && n.getCanMultiSort() && r ? p ? C = "toggle" : C = "add" : d != null && d.length && h !== d.length - 1 ? C = "replace" : p ? C = "toggle" : C = "replace", C === "toggle" && (f || c || (C = "remove")), C === "add") {
          var b;
          y = [...d, {
            id: n.id,
            desc: v
          }], y.splice(0, y.length - ((b = a.options.maxMultiSortColCount) != null ? b : Number.MAX_SAFE_INTEGER));
        } else C === "toggle" ? y = d.map((w) => w.id === n.id ? {
          ...w,
          desc: v
        } : w) : C === "remove" ? y = d.filter((w) => w.id !== n.id) : y = [{
          id: n.id,
          desc: v
        }];
        return y;
      });
    }, n.getFirstSortDir = () => {
      var o, r;
      return ((o = (r = n.columnDef.sortDescFirst) != null ? r : a.options.sortDescFirst) != null ? o : n.getAutoSortDir() === "desc") ? "desc" : "asc";
    }, n.getNextSortingOrder = (o) => {
      var r, c;
      const f = n.getFirstSortDir(), d = n.getIsSorted();
      return d ? d !== f && ((r = a.options.enableSortingRemoval) == null || r) && // If enableSortRemove, enable in general
      (!(o && (c = a.options.enableMultiRemove) != null) || c) ? !1 : d === "desc" ? "asc" : "desc" : f;
    }, n.getCanSort = () => {
      var o, r;
      return ((o = n.columnDef.enableSorting) != null ? o : !0) && ((r = a.options.enableSorting) != null ? r : !0) && !!n.accessorFn;
    }, n.getCanMultiSort = () => {
      var o, r;
      return (o = (r = n.columnDef.enableMultiSort) != null ? r : a.options.enableMultiSort) != null ? o : !!n.accessorFn;
    }, n.getIsSorted = () => {
      var o;
      const r = (o = a.getState().sorting) == null ? void 0 : o.find((c) => c.id === n.id);
      return r ? r.desc ? "desc" : "asc" : !1;
    }, n.getSortIndex = () => {
      var o, r;
      return (o = (r = a.getState().sorting) == null ? void 0 : r.findIndex((c) => c.id === n.id)) != null ? o : -1;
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
}, gw = [
  z1,
  ew,
  Q1,
  Z1,
  L1,
  H1,
  tw,
  //depends on ColumnFaceting
  nw,
  //depends on ColumnFiltering
  pw,
  X1,
  //depends on RowSorting
  lw,
  iw,
  aw,
  ow,
  J1
];
function mw(n) {
  var a, o;
  const r = [...gw, ...(a = n._features) != null ? a : []];
  let c = {
    _features: r
  };
  const f = c._features.reduce((b, w) => Object.assign(b, w.getDefaultOptions == null ? void 0 : w.getDefaultOptions(c)), {}), d = (b) => c.options.mergeOptions ? c.options.mergeOptions(f, b) : {
    ...f,
    ...b
  };
  let h = {
    ...{},
    ...(o = n.initialState) != null ? o : {}
  };
  c._features.forEach((b) => {
    var w;
    h = (w = b.getInitialState == null ? void 0 : b.getInitialState(h)) != null ? w : h;
  });
  const y = [];
  let C = !1;
  const v = {
    _features: r,
    options: {
      ...f,
      ...n
    },
    initialState: h,
    _queue: (b) => {
      y.push(b), C || (C = !0, Promise.resolve().then(() => {
        for (; y.length; )
          y.shift()();
        C = !1;
      }).catch((w) => setTimeout(() => {
        throw w;
      })));
    },
    reset: () => {
      c.setState(c.initialState);
    },
    setOptions: (b) => {
      const w = ei(b, c.options);
      c.options = d(w);
    },
    getState: () => c.options.state,
    setState: (b) => {
      c.options.onStateChange == null || c.options.onStateChange(b);
    },
    _getRowId: (b, w, _) => {
      var E;
      return (E = c.options.getRowId == null ? void 0 : c.options.getRowId(b, w, _)) != null ? E : `${_ ? [_.id, w].join(".") : w}`;
    },
    getCoreRowModel: () => (c._getCoreRowModel || (c._getCoreRowModel = c.options.getCoreRowModel(c)), c._getCoreRowModel()),
    // The final calls start at the bottom of the model,
    // expanded rows, which then work their way up
    getRowModel: () => c.getPaginationRowModel(),
    //in next version, we should just pass in the row model as the optional 2nd arg
    getRow: (b, w) => {
      let _ = (w ? c.getPrePaginationRowModel() : c.getRowModel()).rowsById[b];
      if (!_ && (_ = c.getCoreRowModel().rowsById[b], !_))
        throw new Error();
      return _;
    },
    _getDefaultColumnDef: we(() => [c.options.defaultColumn], (b) => {
      var w;
      return b = (w = b) != null ? w : {}, {
        header: (_) => {
          const E = _.header.column.columnDef;
          return E.accessorKey ? E.accessorKey : E.accessorFn ? E.id : null;
        },
        // footer: props => props.header.column.id,
        cell: (_) => {
          var E, R;
          return (E = (R = _.renderValue()) == null || R.toString == null ? void 0 : R.toString()) != null ? E : null;
        },
        ...c._features.reduce((_, E) => Object.assign(_, E.getDefaultColumnDef == null ? void 0 : E.getDefaultColumnDef()), {}),
        ...b
      };
    }, _e(n, "debugColumns")),
    _getColumnDefs: () => c.options.columns,
    getAllColumns: we(() => [c._getColumnDefs()], (b) => {
      const w = function(_, E, R) {
        return R === void 0 && (R = 0), _.map((O) => {
          const I = N1(c, O, R, E), N = O;
          return I.columns = N.columns ? w(N.columns, I, R + 1) : [], I;
        });
      };
      return w(b);
    }, _e(n, "debugColumns")),
    getAllFlatColumns: we(() => [c.getAllColumns()], (b) => b.flatMap((w) => w.getFlatColumns()), _e(n, "debugColumns")),
    _getAllFlatColumnsById: we(() => [c.getAllFlatColumns()], (b) => b.reduce((w, _) => (w[_.id] = _, w), {}), _e(n, "debugColumns")),
    getAllLeafColumns: we(() => [c.getAllColumns(), c._getOrderColumnsFn()], (b, w) => {
      let _ = b.flatMap((E) => E.getLeafColumns());
      return w(_);
    }, _e(n, "debugColumns")),
    getColumn: (b) => c._getAllFlatColumnsById()[b]
  };
  Object.assign(c, v);
  for (let b = 0; b < c._features.length; b++) {
    const w = c._features[b];
    w == null || w.createTable == null || w.createTable(c);
  }
  return c;
}
function Zd() {
  return (n) => we(() => [n.options.data], (a) => {
    const o = {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, r = function(c, f, d) {
      f === void 0 && (f = 0);
      const p = [];
      for (let y = 0; y < c.length; y++) {
        const C = U1(n, n._getRowId(c[y], y, d), c[y], y, f, void 0, d == null ? void 0 : d.id);
        if (o.flatRows.push(C), o.rowsById[C.id] = C, p.push(C), n.options.getSubRows) {
          var h;
          C.originalSubRows = n.options.getSubRows(c[y], y), (h = C.originalSubRows) != null && h.length && (C.subRows = r(C.originalSubRows, f + 1, C));
        }
      }
      return p;
    };
    return o.rows = r(a), o;
  }, _e(n.options, "debugTable", "getRowModel", () => n._autoResetPageIndex()));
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
function Fu(n, a) {
  return n ? hw(n) ? /* @__PURE__ */ x.createElement(n, a) : n : null;
}
function hw(n) {
  return vw(n) || typeof n == "function" || yw(n);
}
function vw(n) {
  return typeof n == "function" && (() => {
    const a = Object.getPrototypeOf(n);
    return a.prototype && a.prototype.isReactComponent;
  })();
}
function yw(n) {
  return typeof n == "object" && typeof n.$$typeof == "symbol" && ["react.memo", "react.forward_ref"].includes(n.$$typeof.description);
}
function Kd(n) {
  const a = {
    state: {},
    // Dummy state
    onStateChange: () => {
    },
    // noop
    renderFallbackValue: null,
    ...n
  }, [o] = x.useState(() => ({
    current: mw(a)
  })), [r, c] = x.useState(() => o.current.initialState);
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
      c(d), n.onStateChange == null || n.onStateChange(d);
    }
  })), o.current;
}
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const xw = (n) => n.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), g0 = (...n) => n.filter((a, o, r) => !!a && a.trim() !== "" && r.indexOf(a) === o).join(" ").trim();
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var bw = {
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
const Sw = x.forwardRef(
  ({
    color: n = "currentColor",
    size: a = 24,
    strokeWidth: o = 2,
    absoluteStrokeWidth: r,
    className: c = "",
    children: f,
    iconNode: d,
    ...p
  }, h) => x.createElement(
    "svg",
    {
      ref: h,
      ...bw,
      width: a,
      height: a,
      stroke: n,
      strokeWidth: r ? Number(o) * 24 / Number(a) : o,
      className: g0("lucide", c),
      ...p
    },
    [
      ...d.map(([y, C]) => x.createElement(y, C)),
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
const oi = (n, a) => {
  const o = x.forwardRef(
    ({ className: r, ...c }, f) => x.createElement(Sw, {
      ref: f,
      iconNode: a,
      className: g0(`lucide-${xw(n)}`, r),
      ...c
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
const m0 = oi("Check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Cw = oi("ChevronDown", [
  ["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ww = oi("Columns3", [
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
const _w = oi("Ellipsis", [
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
const Ew = oi("PanelRightClose", [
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
const vy = oi("Plus", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const yy = oi("RefreshCw", [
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
const Rw = oi("X", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]), Vi = "praxis-llm-usage", h0 = {
  own: "usage.own.read",
  tenant: "usage.tenant.read"
}, Od = {
  policyManage: "usage.policy.manage",
  creditAdjust: "usage.credit.adjust"
};
function v0(n) {
  if (!n || typeof n.locale != "string" || typeof n.hasCapability != "function" || typeof n.request != "function")
    throw new TypeError("Praxis Usage host contract is invalid");
}
class Dt extends Error {
  constructor(a, o) {
    super(o), this.status = a, this.code = o, this.name = "ApiFailure";
  }
}
const Pi = "/api/usage-management/v1", Tw = /^[A-Za-z0-9][A-Za-z0-9_.:/-]{0,255}$/, ns = /^[A-Za-z0-9_-]{1,2048}$/, ls = 200;
async function Ow(n, a, o, r) {
  const c = await Jd(n, a, "overview", o, void 0, r);
  return Vw(await Qn(c), a, o);
}
async function Aw(n, a, o, r, c, f = 20) {
  const d = await Jd(n, a, "invocations", o, r, c, f);
  return Pw(await Qn(d), a);
}
async function Dw(n, a, o, r, c, f = 20) {
  const d = await Jd(n, a, "ledger", o, r, c, f);
  return Bw(await Qn(d), a);
}
async function Mw(n, a, o, r = 20) {
  if (a !== void 0 && !ns.test(a)) throw new Dt(400, "invalid_query");
  if (!is(r) || r > ls) throw new Dt(400, "invalid_query");
  const c = new URLSearchParams({ limit: String(r) });
  a && c.set("cursor", a);
  const f = await n.request({
    audience: Vi,
    path: `${Pi}/tenant/policies?${c.toString()}`,
    init: { method: "GET", headers: { Accept: "application/json" }, signal: o }
  });
  return Iw(await Qn(f));
}
function jw(n, a, o) {
  return x0(n, "/tenant/policies/create", a.policyId, {
    policy_id: a.policyId,
    scope_type: a.scopeType,
    subject_id: a.scopeType === "user" ? a.subjectId : "",
    period: a.period,
    base_credit_units: a.baseCreditUnits
  }, o);
}
function y0(n, a, o) {
  return x0(n, "/tenant/policies/update", `${a.policyId}:revision:${a.expectedRevision}`, {
    policy_id: a.policyId,
    base_credit_units: a.baseCreditUnits,
    status: a.status
  }, o, a.expectedRevision);
}
async function Nw(n, a, o) {
  const r = await b0(n, "/tenant/credit-adjustments", a.adjustmentId, {
    adjustment_id: a.adjustmentId,
    policy_id: a.policyId,
    credit_delta_units: a.creditDeltaUnits,
    reason: a.reason
  }, o);
  await Qn(r);
}
async function zw(n, a = {}, o) {
  const r = new URLSearchParams();
  r.set("page", String(a.page ?? 1)), r.set("page_size", String(a.pageSize ?? 20)), a.status && r.set("status", a.status), a.scope && r.set("scope", a.scope);
  const c = await n.request({
    audience: Vi,
    path: `${Pi}/topup-requests?${r.toString()}`,
    init: { method: "GET", headers: { Accept: "application/json" }, signal: o }
  }), f = await Qn(c);
  return {
    items: (Array.isArray(f.items) ? f.items : []).map((p) => {
      const h = p;
      return {
        requestId: String(h.request_id ?? ""),
        tenantId: String(h.tenant_id ?? ""),
        requesterId: String(h.requester_id ?? ""),
        scopeType: String(h.scope_type ?? "user"),
        subjectId: String(h.subject_id ?? ""),
        targetPeriod: String(h.target_period ?? ""),
        requestedDeltaUnits: Number(h.requested_delta_units ?? 0),
        reason: String(h.reason ?? ""),
        status: String(h.status ?? "pending"),
        reviewerId: h.reviewer_id ? String(h.reviewer_id) : void 0,
        reviewNote: h.review_note ? String(h.review_note) : void 0,
        createdAtMs: Number(h.created_at_ms ?? 0),
        reviewedAtMs: h.reviewed_at_ms ? Number(h.reviewed_at_ms) : void 0,
        creditedAtMs: h.credited_at_ms ? Number(h.credited_at_ms) : void 0
      };
    }),
    total: Number(f.total ?? 0),
    page: Number(f.page ?? 1),
    pageSize: Number(f.page_size ?? 20)
  };
}
async function Uw(n, a, o) {
  const r = await n.request({
    audience: Vi,
    path: `${Pi}/topup-requests`,
    init: {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: JSON.stringify({
        scope_type: a.scopeType,
        subject_id: a.subjectId,
        target_period: a.targetPeriod,
        requested_delta_units: a.requestedDeltaUnits,
        reason: a.reason
      }),
      signal: o
    }
  });
  await Qn(r);
}
async function Lw(n, a, o, r) {
  const c = await n.request({
    audience: Vi,
    path: `${Pi}/topup-requests/${encodeURIComponent(a)}/review`,
    init: {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: JSON.stringify({
        decision: o.decision,
        review_note: o.reviewNote ?? "",
        confirm_cross_cycle: !!o.confirmCrossCycle
      }),
      signal: r
    }
  });
  await Qn(c);
}
function Jd(n, a, o, r, c, f, d = 20) {
  if (Yw(r), c !== void 0 && !ns.test(c)) throw new Dt(400, "invalid_query");
  const p = new URLSearchParams({ from_ms: String(r.fromMs), to_ms: String(r.toMs) });
  if (o !== "overview") {
    if (!is(d) || d > ls) throw new Dt(400, "invalid_query");
    p.set("limit", String(d)), c && p.set("cursor", c);
  }
  const h = a === "own" ? "me" : "tenant";
  return n.request({
    audience: Vi,
    path: `${Pi}/${h}/${o}?${p.toString()}`,
    init: { method: "GET", headers: { Accept: "application/json" }, signal: f }
  });
}
async function x0(n, a, o, r, c, f) {
  const d = await b0(n, a, o, r, c, f), p = await Qn(d), h = Hw(d), y = S0(p, !0);
  return y.revision !== h && ln(), y;
}
function b0(n, a, o, r, c, f) {
  if (!Va(o) || f !== void 0 && !is(f)) throw new Dt(400, "invalid_request");
  return n.request({
    audience: Vi,
    path: `${Pi}${a}`,
    init: {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        "Idempotency-Key": o,
        ...f === void 0 ? {} : { "If-Match": `"${f}"` }
      },
      body: JSON.stringify(r),
      signal: c
    }
  });
}
function Hw(n) {
  const a = n.headers.get("ETag");
  (a === null || !/^"[1-9][0-9]*"$/.test(a)) && ln();
  const o = a.slice(1, -1), r = Number(o);
  return (!is(r) || String(r) !== o) && ln(), r;
}
function Iw(n) {
  return (!Yn(n) || !(bn(n, ["items"]) || bn(n, ["items", "next_cursor"])) || !Array.isArray(n.items) || n.items.length > ls || "next_cursor" in n && (typeof n.next_cursor != "string" || !ns.test(n.next_cursor))) && ln(), {
    items: n.items.map((a) => S0(a, !1)),
    ...typeof n.next_cursor == "string" ? { nextCursor: n.next_cursor } : {}
  };
}
function S0(n, a) {
  Yn(n) || ln();
  const o = n.scope_type === "user" || n.scope_type === "organization" || n.scope_type === "role", r = ["policy_id", "scope_type", ...o ? ["subject_id"] : [], "period", "base_credit_units", "status", "revision", ...a ? ["replayed"] : []];
  return (!bn(n, r) || !Va(n.policy_id) || n.scope_type !== "tenant" && n.scope_type !== "organization" && n.scope_type !== "role" && n.scope_type !== "user" || o && !Va(n.subject_id) || n.period !== "daily" && n.period !== "monthly" || !kn(n.base_credit_units) || n.base_credit_units < 1 || n.status !== "active" && n.status !== "disabled" || !kn(n.revision) || n.revision < 1 || a && typeof n.replayed != "boolean") && ln(), {
    policyId: n.policy_id,
    scopeType: n.scope_type,
    ...o ? { subjectId: n.subject_id } : {},
    period: n.period,
    baseCreditUnits: n.base_credit_units,
    status: n.status,
    revision: n.revision
  };
}
function Vw(n, a, o) {
  (!Yn(n) || !bn(n, ["scope", "from_ms", "to_ms", "balance", "usage"]) || n.scope !== a || n.from_ms !== o.fromMs || n.to_ms !== o.toMs || !Yn(n.balance) || !Yn(n.usage) || !bn(n.balance, ["account_count", "base_credit_units", "adjusted_credit_units", "available_credit_units", "consumed_credit_units", "remaining_credit_units"])) && ln();
  const r = a === "tenant" ? ["invocation_count", "input_tokens", "output_tokens", "cache_read_tokens", "cache_write_tokens", "charged_credit_units", "provider_cost_micros"] : ["invocation_count", "input_tokens", "output_tokens", "cache_read_tokens", "cache_write_tokens", "charged_credit_units"];
  bn(n.usage, r) || ln();
  const c = [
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
  return (!c.every(kn) || !f.every(kn) || !Number.isSafeInteger(f.map(Number).reduce((d, p) => d + p, 0)) || a === "tenant" && !kn(n.usage.provider_cost_micros)) && ln(), {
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
function Pw(n, a) {
  const o = C0(n, a);
  return { items: o.items.map((r) => qw(r, a)), ...o.nextCursor ? { nextCursor: o.nextCursor } : {} };
}
function Bw(n, a) {
  const o = C0(n, a);
  return { items: o.items.map(Gw), ...o.nextCursor ? { nextCursor: o.nextCursor } : {} };
}
function qw(n, a) {
  Yn(n) || ln();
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
  return (!bn(n, o) || !Yn(n.tokens) || !bn(n.tokens, ["input", "output", "cache_read", "cache_write"]) || ![n.invocation_id, n.request_id, n.route_key, n.protocol, n.provider, n.provider_model, n.outcome, n.usage_source].every(Va) || a === "tenant" && !Va(n.user_id) || typeof n.reached_provider != "boolean" || typeof n.usage_trusted != "boolean" || ![n.tokens.input, n.tokens.output, n.tokens.cache_read, n.tokens.cache_write, n.charged_credit_units].every(kn) || !Number.isSafeInteger([n.tokens.input, n.tokens.output, n.tokens.cache_read, n.tokens.cache_write].map(Number).reduce((r, c) => r + c, 0)) || a === "tenant" && !kn(n.provider_cost_micros) || !Fo(n.occurred_at_ms) || !Fo(n.recorded_at_ms)) && ln(), {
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
function Gw(n) {
  return (!Yn(n) || !bn(n, [
    "entry_id",
    "account_id",
    "reference_id",
    "entry_type",
    "credit_delta_units",
    "consumed_after_units",
    "remaining_after_units",
    "created_at_ms"
  ]) || ![n.entry_id, n.account_id, n.reference_id, n.entry_type].every(Va) || !Ad(n.credit_delta_units) || !kn(n.consumed_after_units) || !Ad(n.remaining_after_units) || !Fo(n.created_at_ms)) && ln(), {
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
function C0(n, a) {
  return (!Yn(n) || !(bn(n, ["scope", "items"]) || bn(n, ["scope", "items", "next_cursor"])) || n.scope !== a || !Array.isArray(n.items) || n.items.length > ls || "next_cursor" in n && (typeof n.next_cursor != "string" || !ns.test(n.next_cursor))) && ln(), { items: n.items, ...typeof n.next_cursor == "string" ? { nextCursor: n.next_cursor } : {} };
}
async function Qn(n) {
  if (!n.ok) throw await kw(n);
  if (_0(n) !== "application/json") throw new Dt(502, "invalid_response");
  const a = await w0(n, 256 * 1024);
  try {
    return JSON.parse(a);
  } catch {
    throw new Dt(502, "invalid_response");
  }
}
async function kw(n) {
  let a = "request_failed";
  try {
    if (_0(n) === "application/json") {
      const o = JSON.parse(await w0(n, 8192));
      Yn(o) && bn(o, ["code"]) && Fw(o.code) && (a = o.code);
    }
  } catch {
  }
  return new Dt(n.status, a);
}
async function w0(n, a) {
  const o = Number(n.headers.get("Content-Length"));
  if (Number.isFinite(o) && o > a) throw new Dt(502, "response_too_large");
  if (!n.body) return "";
  const r = n.body.getReader(), c = new TextDecoder();
  let f = 0, d = "";
  for (; ; ) {
    const { done: p, value: h } = await r.read();
    if (p) break;
    if (f += h.byteLength, f > a)
      throw await r.cancel(), new Dt(502, "response_too_large");
    d += c.decode(h, { stream: !0 });
  }
  return d + c.decode();
}
function _0(n) {
  var a, o;
  return ((o = (a = n.headers.get("Content-Type")) == null ? void 0 : a.split(";", 1)[0]) == null ? void 0 : o.trim().toLowerCase()) ?? "";
}
function Yw(n) {
  if (!Fo(n.fromMs) || !Fo(n.toMs) || n.toMs <= n.fromMs || n.toMs - n.fromMs > 316224e5)
    throw new Dt(400, "invalid_query");
}
function bn(n, a) {
  return Object.keys(n).length === a.length && a.every((r) => Object.prototype.hasOwnProperty.call(n, r));
}
function Va(n) {
  return typeof n == "string" && Tw.test(n);
}
function Fw(n) {
  return typeof n == "string" && /^[a-z][a-z0-9_.:-]{0,127}$/.test(n);
}
function Ad(n) {
  return typeof n == "number" && Number.isSafeInteger(n);
}
function kn(n) {
  return Ad(n) && n >= 0;
}
function is(n) {
  return kn(n) && n > 0;
}
function Fo(n) {
  return kn(n) && n > 0;
}
function Yn(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function ln() {
  throw new Dt(502, "invalid_response");
}
async function Xw(n, a = "monthly", o) {
  const r = await n.request({
    audience: Vi,
    path: `${Pi}/zero-usage-accounts?period=${encodeURIComponent(a)}`,
    init: { method: "GET", headers: { Accept: "application/json" }, signal: o }
  }), c = await Qn(r);
  return (Array.isArray(c.items) ? c.items : []).map((d) => {
    const p = d;
    return {
      userId: String(p.user_id ?? ""),
      displayName: p.display_name ? String(p.display_name) : void 0,
      matchedScope: String(p.matched_scope ?? ""),
      matchedPolicyId: String(p.matched_policy_id ?? ""),
      effectiveCredits: Number(p.effective_credits ?? 0),
      adjustedCredits: Number(p.adjusted_credits ?? 0),
      usedCredits: Number(p.used_credits ?? 0),
      remainingCredits: Number(p.remaining_credits ?? 0),
      invocationCount: Number(p.invocation_count ?? 0)
    };
  });
}
var $w = Object.defineProperty, Wd = (n, a) => $w(n, "name", { value: a, configurable: !0 });
function Dd(n, a) {
  if (typeof n == "function")
    return n(a);
  n != null && (n.current = a);
}
Wd(Dd, "setRef");
function E0(...n) {
  return (a) => {
    let o = !1;
    const r = n.map((c) => {
      const f = Dd(c, a);
      return !o && typeof f == "function" && (o = !0), f;
    });
    if (o)
      return () => {
        for (let c = 0; c < r.length; c++) {
          const f = r[c];
          typeof f == "function" ? f() : Dd(n[c], null);
        }
      };
  };
}
Wd(E0, "composeRefs");
function Je(...n) {
  return x.useCallback(E0(...n), n);
}
Wd(Je, "useComposedRefs");
var Qw = Object.defineProperty, yn = (n, a) => Qw(n, "name", { value: a, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function Zw(n, a) {
  const o = x.createContext(a);
  o.displayName = n + "Context";
  const r = /* @__PURE__ */ yn((f) => {
    const { children: d, ...p } = f, h = x.useMemo(() => p, Object.values(p));
    return /* @__PURE__ */ m.jsx(o.Provider, { value: h, children: d });
  }, "Provider");
  r.displayName = n + "Provider";
  function c(f, d = {}) {
    const { optional: p = !1 } = d, h = x.useContext(o);
    if (h) return h;
    if (a !== void 0) return a;
    if (!p)
      throw new Error(`\`${f}\` must be used within \`${n}\``);
  }
  return yn(c, "useContext"), [r, c];
}
yn(Zw, "createContext");
// @__NO_SIDE_EFFECTS__
function ri(n, a = []) {
  let o = [];
  function r(f, d) {
    const p = x.createContext(d);
    p.displayName = f + "Context";
    const h = o.length;
    o = [...o, d];
    const y = /* @__PURE__ */ yn((v) => {
      var O;
      const { scope: b, children: w, ..._ } = v, E = ((O = b == null ? void 0 : b[n]) == null ? void 0 : O[h]) || p, R = x.useMemo(() => _, Object.values(_));
      return /* @__PURE__ */ m.jsx(E.Provider, { value: R, children: w });
    }, "Provider");
    y.displayName = f + "Provider";
    function C(v, b, w = {}) {
      var O;
      const { optional: _ = !1 } = w, E = ((O = b == null ? void 0 : b[n]) == null ? void 0 : O[h]) || p, R = x.useContext(E);
      if (R) return R;
      if (d !== void 0) return d;
      if (!_)
        throw new Error(`\`${v}\` must be used within \`${f}\``);
    }
    return yn(C, "useContext"), [y, C];
  }
  yn(r, "createContext");
  const c = /* @__PURE__ */ yn(() => {
    const f = o.map((d) => x.createContext(d));
    return /* @__PURE__ */ yn(function(p) {
      const h = (p == null ? void 0 : p[n]) || f;
      return x.useMemo(
        () => ({ [`__scope${n}`]: { ...p, [n]: h } }),
        [p, h]
      );
    }, "useScope");
  }, "createScope");
  return c.scopeName = n, [r, R0(c, ...a)];
}
yn(ri, "createContextScope");
function R0(...n) {
  const a = n[0];
  if (n.length === 1) return a;
  const o = /* @__PURE__ */ yn(() => {
    const r = n.map((c) => ({
      useScope: c(),
      scopeName: c.scopeName
    }));
    return /* @__PURE__ */ yn(function(f) {
      const d = r.reduce((p, { useScope: h, scopeName: y }) => {
        const v = h(f)[`__scope${y}`];
        return { ...p, ...v };
      }, {});
      return x.useMemo(() => ({ [`__scope${a.scopeName}`]: d }), [d]);
    }, "useComposedScopes");
  }, "createScope");
  return o.scopeName = a.scopeName, o;
}
yn(R0, "composeContextScopes");
var T0 = !!(typeof window < "u" && window.document && window.document.createElement), Kw = Object.defineProperty, qa = (n, a) => Kw(n, "name", { value: a, configurable: !0 });
function Fe(n, a, { checkForDefaultPrevented: o = !0 } = {}) {
  return /* @__PURE__ */ qa(function(c) {
    if (n == null || n(c), o === !1 || !c || !c.defaultPrevented)
      return a == null ? void 0 : a(c);
  }, "handleEvent");
}
qa(Fe, "composeEventHandlers");
function Jw(n) {
  var a;
  if (!T0)
    throw new Error("Cannot access window outside of the DOM");
  return ((a = n == null ? void 0 : n.ownerDocument) == null ? void 0 : a.defaultView) ?? window;
}
qa(Jw, "getOwnerWindow");
function Md(n) {
  if (!T0)
    throw new Error("Cannot access document outside of the DOM");
  return (n == null ? void 0 : n.ownerDocument) ?? document;
}
qa(Md, "getOwnerDocument");
function O0(n, a = !1) {
  const { activeElement: o } = Md(n);
  if (!(o != null && o.nodeName))
    return null;
  if (A0(o) && o.contentDocument)
    return O0(o.contentDocument.body, a);
  if (a) {
    const r = o.getAttribute("aria-activedescendant");
    if (r) {
      const c = Md(o).getElementById(r);
      if (c)
        return c;
    }
  }
  return o;
}
qa(O0, "getActiveElement");
function A0(n) {
  return n.tagName === "IFRAME";
}
qa(A0, "isFrame");
var rt = globalThis != null && globalThis.document ? x.useLayoutEffect : () => {
}, Ww = Object.defineProperty, e_ = (n, a) => Ww(n, "name", { value: a, configurable: !0 }), xy = ai[" useEffectEvent ".trim().toString()], by = ai[" useInsertionEffect ".trim().toString()];
function D0(n) {
  if (typeof xy == "function")
    return xy(n);
  const a = x.useRef(() => {
    throw new Error("Cannot call an event handler while rendering.");
  });
  return typeof by == "function" ? by(() => {
    a.current = n;
  }) : rt(() => {
    a.current = n;
  }), x.useMemo(() => ((...o) => {
    var r;
    return (r = a.current) == null ? void 0 : r.call(a, ...o);
  }), []);
}
e_(D0, "useEffectEvent");
var t_ = Object.defineProperty, Jo = (n, a) => t_(n, "name", { value: a, configurable: !0 }), n_ = ai[" useInsertionEffect ".trim().toString()] || rt;
function Pa({
  prop: n,
  defaultProp: a,
  onChange: o = /* @__PURE__ */ Jo(() => {
  }, "onChange"),
  caller: r
}) {
  const [c, f, d] = M0({
    defaultProp: a,
    onChange: o
  }), p = n !== void 0, h = p ? n : c, y = x.useCallback(
    (C) => {
      var v;
      if (p) {
        const b = j0(C) ? C(n) : C;
        b !== n && ((v = d.current) == null || v.call(d, b));
      } else
        f(C);
    },
    [p, n, f, d]
  );
  return [h, y];
}
Jo(Pa, "useControllableState");
function M0({
  defaultProp: n,
  onChange: a
}) {
  const [o, r] = x.useState(n), c = x.useRef(o), f = x.useRef(a);
  return n_(() => {
    f.current = a;
  }, [a]), x.useEffect(() => {
    var d;
    c.current !== o && ((d = f.current) == null || d.call(f, o), c.current = o);
  }, [o, c]), [o, r, f];
}
Jo(M0, "useUncontrolledState");
function j0(n) {
  return typeof n == "function";
}
Jo(j0, "isFunction");
var Sy = Symbol("RADIX:SYNC_STATE");
function l_(n, a, o, r) {
  const { prop: c, defaultProp: f, onChange: d, caller: p } = a, h = c !== void 0, y = D0(d), C = [{ ...o, state: f }];
  r && C.push(r);
  const [v, b] = x.useReducer(
    (R, O) => {
      if (O.type === Sy)
        return { ...R, state: O.state };
      const I = n(R, O);
      return h && !Object.is(I.state, R.state) && y(I.state), I;
    },
    ...C
  ), w = v.state, _ = x.useRef(w);
  x.useEffect(() => {
    _.current !== w && (_.current = w, h || y(w));
  }, [w, _, h]);
  const E = x.useMemo(() => c !== void 0 ? { ...v, state: c } : v, [v, c]);
  return x.useEffect(() => {
    h && !Object.is(c, v.state) && b({ type: Sy, state: c });
  }, [c, v.state, h]), [E, b];
}
Jo(l_, "useControllableStateReducer");
var i_ = Object.defineProperty, ep = (n, a) => i_(n, "name", { value: a, configurable: !0 }), cd = !1;
function N0() {
  const [n, a] = x.useState(cd);
  return x.useEffect(() => {
    cd || (cd = !0, a(!0));
  }, []), n;
}
ep(N0, "useIsHydrated");
var z0 = ai[" useSyncExternalStore ".trim().toString()];
function U0() {
  return () => {
  };
}
ep(U0, "subscribe");
function L0() {
  return z0(
    U0,
    () => !0,
    () => !1
  );
}
ep(L0, "useIsHydratedModern");
var a_ = typeof z0 == "function" ? L0 : N0, o_ = Object.defineProperty, r_ = (n, a) => o_(n, "name", { value: a, configurable: !0 });
function tp(n) {
  const [a, o] = x.useState(void 0);
  return rt(() => {
    if (n) {
      o({ width: n.offsetWidth, height: n.offsetHeight });
      let r = 0;
      const c = new ResizeObserver((f) => {
        if (!Array.isArray(f) || !f.length)
          return;
        const d = f[0];
        window.cancelAnimationFrame(r), r = window.requestAnimationFrame(() => {
          let p, h;
          if ("borderBoxSize" in d) {
            const y = d.borderBoxSize, C = Array.isArray(y) ? y[0] : y;
            p = C.inlineSize, h = C.blockSize;
          } else
            p = n.offsetWidth, h = n.offsetHeight;
          o({ width: p, height: h });
        });
      });
      return c.observe(n, { box: "border-box" }), () => {
        window.cancelAnimationFrame(r), c.unobserve(n);
      };
    } else
      o(void 0);
  }, [n]), a;
}
r_(tp, "useSize");
var u_ = Object.defineProperty, bl = (n, a) => u_(n, "name", { value: a, configurable: !0 });
function H0(n, a) {
  return x.useReducer((o, r) => a[o][r] ?? o, n);
}
bl(H0, "useStateMachine");
var Bi = /* @__PURE__ */ bl((n) => {
  const { present: a, children: o } = n, r = I0(a), c = typeof o == "function" ? o({ present: r.isPresent }) : x.Children.only(o), f = V0(r.ref, P0(c));
  return typeof o == "function" || r.isPresent ? x.cloneElement(c, { ref: f }) : null;
}, "Presence");
function I0(n) {
  const [a, o] = x.useState(), r = x.useRef(null), c = x.useRef(n), f = x.useRef("none"), d = x.useRef(void 0), p = n ? "mounted" : "unmounted", [h, y] = H0(p, {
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
    h === "mounted" ? (f.current = d.current ?? Ua(r.current), d.current = void 0) : f.current = "none";
  }, [h]), rt(() => {
    const C = r.current, v = c.current;
    if (v !== n) {
      const w = f.current, _ = Ua(C);
      n ? (d.current = _, y("MOUNT")) : _ === "none" || (C == null ? void 0 : C.display) === "none" ? y("UNMOUNT") : y(v && w !== _ ? "ANIMATION_OUT" : "UNMOUNT"), c.current = n;
    }
  }, [n, y]), rt(() => {
    if (a) {
      let C;
      const v = a.ownerDocument.defaultView ?? window, b = /* @__PURE__ */ bl((_) => {
        const R = Ua(r.current).includes(CSS.escape(_.animationName));
        if (_.target === a && R && (y("ANIMATION_END"), !c.current)) {
          const O = a.style.animationFillMode;
          a.style.animationFillMode = "forwards", C = v.setTimeout(() => {
            a.style.animationFillMode === "forwards" && (a.style.animationFillMode = O);
          });
        }
      }, "handleAnimationEnd"), w = /* @__PURE__ */ bl((_) => {
        _.target === a && (f.current = Ua(r.current));
      }, "handleAnimationStart");
      return a.addEventListener("animationstart", w), a.addEventListener("animationcancel", b), a.addEventListener("animationend", b), () => {
        v.clearTimeout(C), a.removeEventListener("animationstart", w), a.removeEventListener("animationcancel", b), a.removeEventListener("animationend", b);
      };
    } else
      y("ANIMATION_END");
  }, [a, y]), {
    isPresent: ["mounted", "unmountSuspended"].includes(h),
    ref: x.useCallback((C) => {
      if (C) {
        const v = getComputedStyle(C);
        r.current = v, d.current = Ua(v);
      } else
        r.current = null;
      o(C);
    }, [])
  };
}
bl(I0, "usePresence");
function jd(n, a) {
  if (typeof n == "function")
    return n(a);
  n != null && (n.current = a);
}
bl(jd, "setRef");
function V0(...n) {
  const a = x.useRef(n);
  return a.current = n, x.useCallback((o) => {
    const r = a.current;
    let c = !1;
    const f = r.map((d) => {
      const p = jd(d, o);
      return !c && typeof p == "function" && (c = !0), p;
    });
    if (c)
      return () => {
        for (let d = 0; d < f.length; d++) {
          const p = f[d];
          typeof p == "function" ? p() : jd(r[d], null);
        }
      };
  }, []);
}
bl(V0, "useStableComposedRefs");
function Ua(n) {
  return (n == null ? void 0 : n.animationName) || "none";
}
bl(Ua, "getAnimationName");
function P0(n) {
  var r, c;
  let a = (r = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : r.get, o = a && "isReactWarning" in a && a.isReactWarning;
  return o ? n.ref : (a = (c = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : c.get, o = a && "isReactWarning" in a && a.isReactWarning, o ? n.props.ref : n.props.ref || n.ref);
}
bl(P0, "getElementRef");
var Ga = l0(), s_ = Object.defineProperty, B0 = (n, a) => s_(n, "name", { value: a, configurable: !0 });
function c_(n) {
  return !(!n || {}.toString.call(n) !== "[object Function]");
}
B0(c_, "isFunction");
function q0(n) {
  return typeof n == "object" && n !== null && "then" in n;
}
B0(q0, "isPromiseLike");
var f_ = Object.defineProperty, G0 = (n, a) => f_(n, "name", { value: a, configurable: !0 }), Cy = ai[" use ".trim().toString()], d_ = Symbol.for("react.lazy");
function np(n) {
  return n != null && typeof n == "object" && "$$typeof" in n && n.$$typeof === d_ && "_payload" in n && q0(n._payload);
}
G0(np, "isLazyComponent");
function k0(n) {
  let a = n;
  for (; np(a) && typeof Cy == "function"; )
    a = Cy(a._payload);
  return a;
}
G0(k0, "useUnwrappedLazy");
var p_ = Object.defineProperty, Zn = (n, a) => p_(n, "name", { value: a, configurable: !0 }), wy = ai[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function Sl(n) {
  const a = x.forwardRef((o, r) => {
    let { children: c, ...f } = o, d = null, p = !1;
    const h = [];
    c = k0(c), x.Children.forEach(c, (b) => {
      var w;
      if ($0(b)) {
        p = !0;
        const _ = b;
        let E = "child" in _.props ? _.props.child : _.props.children;
        for (; np(E) && typeof wy == "function"; )
          E = wy(E._payload);
        d = m_(_, E), h.push((w = d == null ? void 0 : d.props) == null ? void 0 : w.children);
      } else
        h.push(b);
    }), d ? d = x.cloneElement(d, void 0, h) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && x.Children.count(c) === 1 && x.isValidElement(c) && (d = c)
    );
    const y = d ? X0(d) : void 0, C = Je(r, y);
    if (!d) {
      if (c || c === 0)
        throw new Error(
          p ? v_(n) : h_(n)
        );
      return c;
    }
    const v = F0(f, d.props ?? {});
    return d.type !== x.Fragment && (v.ref = r ? C : y), x.cloneElement(d, v);
  });
  return a.displayName = `${n}.Slot`, a;
}
Zn(Sl, "createSlot");
var Y0 = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function g_(n) {
  const a = /* @__PURE__ */ Zn((o) => "child" in o ? o.children(o.child) : o.children, "Slottable");
  return a.displayName = `${n}.Slottable`, a.__radixId = Y0, a;
}
Zn(g_, "createSlottable");
var m_ = /* @__PURE__ */ Zn((n, a) => "child" in n.props ? x.isValidElement(a) ? x.cloneElement(a, void 0, n.props.children(a.props.children)) : null : x.isValidElement(a) ? a : null, "getSlottableElementFromSlottable");
function F0(n, a) {
  const o = { ...a };
  for (const r in a) {
    const c = n[r], f = a[r];
    /^on[A-Z]/.test(r) ? c && f ? o[r] = (...p) => {
      const h = f(...p);
      return c(...p), h;
    } : c && (o[r] = c) : r === "style" ? o[r] = { ...c, ...f } : r === "className" ? o[r] = [c, f].filter(Boolean).join(" ") : r === "aria-describedby" && (o[r] = Q0(f, c));
  }
  return { ...n, ...o };
}
Zn(F0, "mergeProps");
function X0(n) {
  var r, c;
  let a = (r = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : r.get, o = a && "isReactWarning" in a && a.isReactWarning;
  return o ? n.ref : (a = (c = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : c.get, o = a && "isReactWarning" in a && a.isReactWarning, o ? n.props.ref : n.props.ref || n.ref);
}
Zn(X0, "getElementRef");
function $0(n) {
  return x.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === Y0;
}
Zn($0, "isSlottable");
function Q0(...n) {
  const a = /* @__PURE__ */ new Set();
  for (const o of n)
    if (typeof o == "string")
      for (const r of String(o).trim().split(/\s+/))
        r && a.add(r);
  return a.size > 0 ? Array.from(a).join(" ") : void 0;
}
Zn(Q0, "concatAriaDescribedby");
var h_ = /* @__PURE__ */ Zn((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), v_ = /* @__PURE__ */ Zn((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), y_ = Object.defineProperty, x_ = (n, a) => y_(n, "name", { value: a, configurable: !0 }), b_ = [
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
], it = b_.reduce((n, a) => {
  const o = /* @__PURE__ */ Sl(`Primitive.${a}`), r = x.forwardRef((c, f) => {
    const { asChild: d, ...p } = c, h = d ? o : a;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ m.jsx(h, { ...p, ref: f });
  });
  return r.displayName = `Primitive.${a}`, { ...n, [a]: r };
}, {});
function Z0(n, a) {
  n && Ga.flushSync(() => n.dispatchEvent(a));
}
x_(Z0, "dispatchDiscreteCustomEvent");
var S_ = Object.defineProperty, Cl = (n, a) => S_(n, "name", { value: a, configurable: !0 }), lp = "Checkbox", [C_, z2] = /* @__PURE__ */ ri(lp), [w_, ip] = C_(lp);
function K0(n) {
  const {
    __scopeCheckbox: a,
    checked: o,
    children: r,
    defaultChecked: c,
    disabled: f,
    form: d,
    name: p,
    onCheckedChange: h,
    required: y,
    value: C = "on",
    // @ts-expect-error
    internal_do_not_use_render: v
  } = n, [b, w] = Pa({
    prop: o,
    defaultProp: c ?? !1,
    onChange: h,
    caller: lp
  }), [_, E] = x.useState(null), [R, O] = x.useState(null), [I, N] = x.useState(null), j = a_(), A = _ ? !!d || !!_.closest("form") : (
    // We set this to true by default so that events bubble to forms without JS (SSR)
    !j
  ), H = {
    checked: b,
    disabled: f,
    setChecked: w,
    control: _,
    setControl: E,
    name: p,
    form: d,
    value: C,
    userClick: I,
    onUserClick: N,
    required: y,
    defaultChecked: xn(c) ? !1 : c,
    isFormControl: A,
    bubbleInput: R,
    setBubbleInput: O
  };
  return /* @__PURE__ */ m.jsx(
    w_,
    {
      scope: a,
      ...H,
      children: J0(v) ? v(H) : r
    }
  );
}
Cl(K0, "CheckboxProvider");
var __ = "CheckboxTrigger", E_ = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ Cl(function({ __scopeCheckbox: a, onKeyDown: o, onClick: r, ...c }, f) {
    const {
      control: d,
      value: p,
      disabled: h,
      checked: y,
      required: C,
      setControl: v,
      setChecked: b,
      onUserClick: w,
      isFormControl: _,
      bubbleInput: E
    } = ip(__, a), R = Je(f, v), O = x.useRef(y);
    return x.useEffect(() => {
      const I = d == null ? void 0 : d.form;
      if (I) {
        const N = /* @__PURE__ */ Cl(() => b(O.current), "reset");
        return I.addEventListener("reset", N), () => I.removeEventListener("reset", N);
      }
    }, [d, b]), /* @__PURE__ */ m.jsx(
      it.button,
      {
        type: "button",
        role: "checkbox",
        "aria-checked": xn(y) ? "mixed" : y,
        "aria-required": C,
        "data-state": ap(y),
        "data-disabled": h ? "" : void 0,
        disabled: h,
        value: p,
        ...c,
        ref: R,
        onKeyDown: Fe(o, (I) => {
          I.key === "Enter" && I.preventDefault();
        }),
        onClick: Fe(r, (I) => {
          const N = I.isPropagationStopped();
          w({
            requestedChecked: xn(y) ? !0 : !y,
            hasConsumerStoppedPropagation: N
          }), b((j) => xn(j) ? !0 : !j), E && _ && (N || I.stopPropagation());
        })
      }
    );
  }, "CheckboxTrigger")
), R_ = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Cl(function(a, o) {
    const {
      __scopeCheckbox: r,
      name: c,
      checked: f,
      defaultChecked: d,
      required: p,
      disabled: h,
      value: y,
      onCheckedChange: C,
      form: v,
      ...b
    } = a;
    return /* @__PURE__ */ m.jsx(
      K0,
      {
        __scopeCheckbox: r,
        checked: f,
        defaultChecked: d,
        disabled: h,
        required: p,
        onCheckedChange: C,
        name: c,
        form: v,
        value: y,
        internal_do_not_use_render: ({ isFormControl: w }) => /* @__PURE__ */ m.jsxs(m.Fragment, { children: [
          /* @__PURE__ */ m.jsx(
            E_,
            {
              ...b,
              ref: o,
              __scopeCheckbox: r
            }
          ),
          w && /* @__PURE__ */ m.jsx(
            D_,
            {
              __scopeCheckbox: r
            }
          )
        ] })
      }
    );
  }, "Checkbox")
), T_ = "CheckboxIndicator", O_ = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Cl(function(a, o) {
    const { __scopeCheckbox: r, forceMount: c, ...f } = a, d = ip(T_, r);
    return /* @__PURE__ */ m.jsx(
      Bi,
      {
        present: c || xn(d.checked) || d.checked === !0,
        children: /* @__PURE__ */ m.jsx(
          it.span,
          {
            "data-state": ap(d.checked),
            "data-disabled": d.disabled ? "" : void 0,
            ...f,
            ref: o,
            style: { pointerEvents: "none", ...a.style }
          }
        )
      }
    );
  }, "CheckboxIndicator")
), A_ = "CheckboxBubbleInput", D_ = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Cl(function({ __scopeCheckbox: a, onClick: o, ...r }, c) {
    const {
      control: f,
      userClick: d,
      checked: p,
      defaultChecked: h,
      required: y,
      disabled: C,
      name: v,
      value: b,
      form: w,
      bubbleInput: _,
      setBubbleInput: E
    } = ip(A_, a), R = Je(c, E), O = tp(f), I = x.useRef(!1), N = x.useRef(p), j = x.useRef(d), A = x.useRef(null);
    x.useEffect(() => {
      const V = _;
      if (!V) return;
      const G = window.HTMLInputElement.prototype, te = Object.getOwnPropertyDescriptor(
        G,
        "checked"
      ).set;
      if (!te) return;
      const le = N.current !== p;
      N.current = p;
      const se = d !== null && d !== j.current;
      if (j.current = d, se)
        A.current = le ? null : d, le && (V.indeterminate = xn(p), te.call(V, xn(p) ? !1 : p)), V.dispatchEvent(
          new Event("click", { bubbles: !d.hasConsumerStoppedPropagation })
        );
      else if (le) {
        const ge = A.current;
        A.current = null;
        const me = (ge == null ? void 0 : ge.requestedChecked) === p;
        I.current = !0, V.indeterminate = xn(p), te.call(V, xn(p) ? !1 : p), V.dispatchEvent(
          new Event("click", {
            bubbles: !(me && ge.hasConsumerStoppedPropagation)
          })
        ), I.current = !1;
      }
    }, [_, p, d]);
    const H = x.useRef(xn(p) ? !1 : p);
    return /* @__PURE__ */ m.jsx(
      it.input,
      {
        type: "checkbox",
        "aria-hidden": !0,
        defaultChecked: h ?? H.current,
        required: y,
        disabled: C,
        name: v,
        value: b,
        form: w,
        ...r,
        tabIndex: -1,
        ref: R,
        onClick: Fe(o, (V) => {
          I.current && V.stopPropagation();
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
function J0(n) {
  return typeof n == "function";
}
Cl(J0, "isFunction");
function xn(n) {
  return n === "indeterminate";
}
Cl(xn, "isIndeterminate");
function ap(n) {
  return xn(n) ? "indeterminate" : n ? "checked" : "unchecked";
}
Cl(ap, "getState");
var M_ = Object.defineProperty, j_ = (n, a) => M_(n, "name", { value: a, configurable: !0 }), N_ = ai[" useId ".trim().toString()] || (() => {
}), z_ = 0;
function vl(n) {
  const [a, o] = x.useState(N_());
  return rt(() => {
    n || o((r) => r ?? String(z_++));
  }, [n]), n || (a ? `radix-${a}` : "");
}
j_(vl, "useId");
var U_ = Object.defineProperty, L_ = (n, a) => U_(n, "name", { value: a, configurable: !0 }), _y = ai[" useInsertionEffect ".trim().toString()];
function Fn(n) {
  const a = x.useRef(n);
  return typeof _y == "function" ? _y(() => {
    a.current = n;
  }) : rt(() => {
    a.current = n;
  }), x.useMemo(() => ((...o) => {
    var r;
    return (r = a.current) == null ? void 0 : r.call(a, ...o);
  }), []);
}
L_(Fn, "useCallbackRef");
var H_ = Object.defineProperty, gt = (n, a) => H_(n, "name", { value: a, configurable: !0 }), Nd = "dismissableLayer.update", I_ = "dismissableLayer.pointerDownOutside", V_ = "dismissableLayer.focusOutside", Ey, W0 = x.createContext({
  layers: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set(),
  // Outside elements that belong to a layer's own dismiss affordance (eg, a
  // dialog overlay). Pressing them should dismiss the layer regardless of
  // whether or not they stop propagation.
  //
  // See https://github.com/radix-ui/primitives/issues/3346
  dismissableSurfaces: /* @__PURE__ */ new Set()
}), op = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ gt(function(a, o) {
    const {
      disableOutsidePointerEvents: r = !1,
      deferPointerDownOutside: c = !1,
      onEscapeKeyDown: f,
      onPointerDownOutside: d,
      onFocusOutside: p,
      onInteractOutside: h,
      onDismiss: y,
      ...C
    } = a, v = x.useContext(W0), [b, w] = x.useState(null), _ = (b == null ? void 0 : b.ownerDocument) ?? (globalThis == null ? void 0 : globalThis.document), [, E] = x.useState({}), R = Je(o, w), O = Array.from(v.layers), [I] = [
      ...v.layersWithOutsidePointerEventsDisabled
    ].slice(-1), N = I ? O.indexOf(I) : -1, j = b ? O.indexOf(b) : -1, A = v.layersWithOutsidePointerEventsDisabled.size > 0 || r, H = j >= N, V = x.useRef(!1), G = tx(
      (se) => {
        d == null || d(se), h == null || h(se), se.defaultPrevented || y == null || y();
      },
      {
        ownerDocument: _,
        deferPointerDownOutside: c,
        isDeferredPointerDownOutsideRef: V,
        dismissableSurfaces: v.dismissableSurfaces,
        shouldHandlePointerDownOutside: x.useCallback(
          (se) => {
            if (!(se instanceof Node))
              return !1;
            const ge = [...v.branches].some(
              (me) => me.contains(se)
            );
            return H && !ge;
          },
          [v.branches, H]
        )
      }
    ), W = nx((se) => {
      if (c && V.current)
        return;
      const ge = se.target;
      [...v.branches].some((ye) => ye.contains(ge)) || (p == null || p(se), h == null || h(se), se.defaultPrevented || y == null || y());
    }, _), te = b ? j === O.length - 1 : !1, le = Fn((se) => {
      se.key === "Escape" && (se.isComposing || se.keyCode === 229 || (f == null || f(se), !se.defaultPrevented && y && (se.preventDefault(), y())));
    });
    return x.useEffect(() => {
      if (te)
        return _.addEventListener("keydown", le, { capture: !0 }), () => _.removeEventListener("keydown", le, { capture: !0 });
    }, [_, te, le]), x.useEffect(() => {
      if (b)
        return r && (v.layersWithOutsidePointerEventsDisabled.size === 0 && (Ey = _.body.style.pointerEvents, _.body.style.pointerEvents = "none"), v.layersWithOutsidePointerEventsDisabled.add(b)), v.layers.add(b), zd(), () => {
          r && (v.layersWithOutsidePointerEventsDisabled.delete(b), v.layersWithOutsidePointerEventsDisabled.size === 0 && (_.body.style.pointerEvents = Ey));
        };
    }, [b, _, r, v]), x.useEffect(() => () => {
      b && (v.layers.delete(b), v.layersWithOutsidePointerEventsDisabled.delete(b), zd());
    }, [b, v]), x.useEffect(() => {
      const se = /* @__PURE__ */ gt(() => E({}), "handleUpdate");
      return document.addEventListener(Nd, se), () => document.removeEventListener(Nd, se);
    }, []), /* @__PURE__ */ m.jsx(
      it.div,
      {
        ...C,
        ref: R,
        style: {
          pointerEvents: A ? H ? "auto" : "none" : void 0,
          ...a.style
        },
        onFocusCapture: Fe(a.onFocusCapture, W.onFocusCapture),
        onBlurCapture: Fe(a.onBlurCapture, W.onBlurCapture),
        onPointerDownCapture: Fe(
          a.onPointerDownCapture,
          G.onPointerDownCapture
        )
      }
    );
  }, "DismissableLayer")
), Ry = /* @__PURE__ */ gt(() => {
}, "NOOP_CLICK_LISTENER_FOR_IOS_SAFARI_TAPS");
function ex() {
  const n = x.useContext(W0), [a, o] = x.useState(null);
  return x.useEffect(() => {
    if (a)
      return n.dismissableSurfaces.add(a), a.addEventListener("click", Ry), () => {
        n.dismissableSurfaces.delete(a), a.removeEventListener("click", Ry);
      };
  }, [a, n.dismissableSurfaces]), o;
}
gt(ex, "useDismissableLayerSurface");
var P_ = /* @__PURE__ */ gt(() => !0, "IS_TRUE");
function tx(n, a) {
  const {
    ownerDocument: o = globalThis == null ? void 0 : globalThis.document,
    deferPointerDownOutside: r = !1,
    isDeferredPointerDownOutsideRef: c,
    dismissableSurfaces: f,
    shouldHandlePointerDownOutside: d = P_
  } = a, p = Fn(n), h = x.useRef(!1), y = x.useRef(!1), C = x.useRef(/* @__PURE__ */ new Map()), v = x.useRef((b) => {
  });
  return x.useEffect(() => {
    let b = !0;
    const w = /* @__PURE__ */ new Set();
    function _() {
      y.current = !1, c.current = !1, C.current.clear();
    }
    gt(_, "resetOutsideInteraction");
    function E() {
      return Array.from(C.current.values()).some(Boolean);
    }
    gt(E, "isOutsideInteractionIntercepted");
    function R(A) {
      if (!y.current)
        return;
      const H = A.target;
      if (H instanceof Node && [...f].some((G) => G.contains(H)) || C.current.set(A.type, !0), A.type === "click") {
        const G = window.setTimeout(() => {
          w.delete(G), y.current && v.current(A);
        }, 0);
        w.add(G);
      }
    }
    gt(R, "handleInteractionCapture");
    function O(A) {
      y.current && C.current.set(A.type, !1);
    }
    gt(O, "handleInteractionBubble");
    const I = /* @__PURE__ */ gt((A) => {
      if (A.target && !h.current) {
        let H = function() {
          o.removeEventListener("click", v.current);
          const G = E();
          _(), G || rp(
            I_,
            p,
            V,
            { discrete: !0 }
          );
        };
        if (gt(H, "handleAndDispatchPointerDownOutsideEvent"), !d(A.target)) {
          o.removeEventListener("click", v.current), _(), h.current = !1;
          return;
        }
        const V = { originalEvent: A };
        y.current = !0, c.current = r && A.button === 0, C.current.clear(), !r || A.button !== 0 ? H() : (o.removeEventListener("click", v.current), v.current = (G) => {
          if (G.isTrusted) {
            H();
            return;
          }
          queueMicrotask(() => {
            b && y.current && H();
          });
        }, o.addEventListener("click", v.current, { once: !0 }));
      } else
        o.removeEventListener("click", v.current), _();
      h.current = !1;
    }, "handlePointerDown"), N = [
      "pointerup",
      "mousedown",
      "mouseup",
      "touchstart",
      "touchend",
      "click"
    ];
    for (const A of N)
      o.addEventListener(A, R, !0), o.addEventListener(A, O);
    const j = window.setTimeout(() => {
      w.delete(j), o.addEventListener("pointerdown", I);
    }, 0);
    return w.add(j), () => {
      b = !1, _();
      for (const A of w)
        window.clearTimeout(A);
      o.removeEventListener("pointerdown", I), o.removeEventListener("click", v.current);
      for (const A of N)
        o.removeEventListener(A, R, !0), o.removeEventListener(A, O);
    };
  }, [
    o,
    p,
    r,
    c,
    f,
    d
  ]), {
    // ensures we check React component tree (not just DOM tree)
    onPointerDownCapture: /* @__PURE__ */ gt(() => h.current = !0, "onPointerDownCapture")
  };
}
gt(tx, "usePointerDownOutside");
function nx(n, a = globalThis == null ? void 0 : globalThis.document) {
  const o = Fn(n), r = x.useRef(!1);
  return x.useEffect(() => {
    const c = /* @__PURE__ */ gt((f) => {
      f.target && !r.current && rp(V_, o, { originalEvent: f }, {
        discrete: !1
      });
    }, "handleFocus");
    return a.addEventListener("focusin", c), () => a.removeEventListener("focusin", c);
  }, [a, o]), {
    onFocusCapture: /* @__PURE__ */ gt(() => r.current = !0, "onFocusCapture"),
    onBlurCapture: /* @__PURE__ */ gt(() => r.current = !1, "onBlurCapture")
  };
}
gt(nx, "useFocusOutside");
function zd() {
  const n = new CustomEvent(Nd);
  document.dispatchEvent(n);
}
gt(zd, "dispatchUpdate");
function rp(n, a, o, { discrete: r }) {
  const c = o.originalEvent.target, f = new CustomEvent(n, { bubbles: !1, cancelable: !0, detail: o });
  a && c.addEventListener(n, a, { once: !0 }), r ? Z0(c, f) : c.dispatchEvent(f);
}
gt(rp, "handleAndDispatchCustomEvent");
var B_ = Object.defineProperty, dt = (n, a) => B_(n, "name", { value: a, configurable: !0 }), fd = "focusScope.autoFocusOnMount", dd = "focusScope.autoFocusOnUnmount", Ty = { bubbles: !1, cancelable: !0 }, up = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ dt(function(a, o) {
    const {
      loop: r = !1,
      trapped: c = !1,
      branches: f,
      onMountAutoFocus: d,
      onUnmountAutoFocus: p,
      ...h
    } = a, [y, C] = x.useState(null), v = Fn(d), b = Fn(p), w = x.useRef(null), _ = Je(o, C), E = x.useRef(f);
    x.useEffect(() => {
      E.current = f;
    });
    const R = x.useCallback(
      (N) => {
        if (!N)
          return !1;
        if (y != null && y.contains(N))
          return !0;
        const j = E.current;
        return j ? j.some((A) => A.contains(N)) : !1;
      },
      [y]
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
      if (!c)
        return;
      function N(V) {
        if (O.paused || !y)
          return;
        const G = V.target;
        R(G) ? w.current = G : ml(w.current, { select: !0 });
      }
      dt(N, "handleFocusIn");
      function j(V) {
        if (O.paused || !y)
          return;
        const G = V.relatedTarget;
        G !== null && (R(G) || ml(w.current, { select: !0 }));
      }
      dt(j, "handleFocusOut");
      function A(V) {
        if (document.activeElement === document.body && !R(w.current)) {
          for (const W of V)
            if (W.removedNodes.length > 0) {
              ml(y);
              return;
            }
        }
      }
      dt(A, "handleMutations"), document.addEventListener("focusin", N), document.addEventListener("focusout", j);
      const H = new MutationObserver(A);
      return y && H.observe(y, { childList: !0, subtree: !0 }), () => {
        document.removeEventListener("focusin", N), document.removeEventListener("focusout", j), H.disconnect();
      };
    }, [c, y, O.paused, R]), x.useEffect(() => {
      if (y) {
        Oy.add(O);
        const N = document.activeElement;
        if (!y.contains(N)) {
          const A = new CustomEvent(fd, Ty);
          y.addEventListener(fd, v), y.dispatchEvent(A), A.defaultPrevented || (ax(cx(fp(y)), { select: !0 }), document.activeElement === N && ml(y));
        }
        return () => {
          y.removeEventListener(fd, v);
          const A = y.ownerDocument, H = CustomEvent;
          setTimeout(() => {
            const V = new H(dd, Ty);
            y.addEventListener(dd, b), y.dispatchEvent(V), V.defaultPrevented || ml(N ?? A.body, { select: !0 }), y.removeEventListener(dd, b), Oy.remove(O);
          }, 0);
        };
      }
    }, [y, v, b, O]);
    const I = x.useCallback(
      (N) => {
        if (!r && !c || O.paused || N.nativeEvent.isComposing || N.keyCode === 229)
          return;
        const j = N.key === "Tab" && !N.altKey && !N.ctrlKey && !N.metaKey, A = document.activeElement;
        if (j && A) {
          const H = N.currentTarget, [V, G] = ox(H);
          V && G ? !N.shiftKey && A === G ? (N.preventDefault(), r && ml(V, { select: !0 })) : N.shiftKey && A === V && (N.preventDefault(), r && ml(G, { select: !0 })) : A === H && N.preventDefault();
        }
      },
      [r, c, O.paused]
    );
    return /* @__PURE__ */ m.jsx(it.div, { tabIndex: -1, ...h, ref: _, onKeyDown: I });
  }, "FocusScope")
), lx = x.createContext(null);
function sp({ registry: n, children: a }) {
  return n ? /* @__PURE__ */ m.jsx(lx.Provider, { value: n, children: a }) : a;
}
dt(sp, "FocusScopeBranchProvider");
function cp() {
  const [n, a] = x.useState([]), o = x.useMemo(
    () => ({
      add: /* @__PURE__ */ dt((r) => a((c) => c.includes(r) ? c : [...c, r]), "add"),
      remove: /* @__PURE__ */ dt((r) => a((c) => c.filter((f) => f !== r)), "remove")
    }),
    []
  );
  return { nodes: n, registry: o };
}
dt(cp, "useFocusScopeBranchRegistry");
function ix(n) {
  const a = x.useContext(lx);
  x.useEffect(() => {
    if (!(!n || !a))
      return a.add(n), () => a.remove(n);
  }, [n, a]);
}
dt(ix, "useFocusScopeBranch");
function ax(n, { select: a = !1 } = {}) {
  const o = document.activeElement;
  for (const r of n)
    if (ml(r, { select: a }), document.activeElement !== o) return;
}
dt(ax, "focusFirst");
function ox(n) {
  const a = fp(n), o = Ud(a, n), r = Ud(a.reverse(), n);
  return [o, r];
}
dt(ox, "getTabbableEdges");
function fp(n) {
  const a = [], r = n.ownerDocument.createTreeWalker(n, NodeFilter.SHOW_ELEMENT, {
    acceptNode: /* @__PURE__ */ dt((c) => {
      const f = c.tagName === "INPUT" && c.type === "hidden";
      return c.disabled || c.hidden || f ? NodeFilter.FILTER_SKIP : c.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
    }, "acceptNode")
  });
  for (; r.nextNode(); )
    a.push(r.currentNode);
  return a;
}
dt(fp, "getTabbableCandidates");
function Ud(n, a) {
  const o = typeof a.checkVisibility == "function" && a.checkVisibility({ checkVisibilityCSS: !0 });
  for (const r of n)
    if (!(o ? !r.checkVisibility({ checkVisibilityCSS: !0 }) : rx(r, { upTo: a })))
      return r;
}
dt(Ud, "findVisible");
function rx(n, { upTo: a }) {
  if (getComputedStyle(n).visibility === "hidden") return !0;
  for (; n; ) {
    if (a !== void 0 && n === a) return !1;
    if (getComputedStyle(n).display === "none") return !0;
    n = n.parentElement;
  }
  return !1;
}
dt(rx, "isHidden");
function ux(n) {
  return n.tagName === "INPUT" && typeof n.select == "function";
}
dt(ux, "isSelectableInput");
function ml(n, { select: a = !1 } = {}) {
  if (n && n.focus) {
    const r = (n.ownerDocument ?? document).activeElement;
    n.focus({ preventScroll: !0 }), n !== r && ux(n) && a && n.select();
  }
}
dt(ml, "focus");
var Oy = sx();
function sx() {
  let n = [];
  return {
    add(a) {
      const o = n[0];
      a !== o && (o == null || o.pause()), n = Ld(n, a), n.unshift(a);
    },
    remove(a) {
      var o;
      n = Ld(n, a), (o = n[0]) == null || o.resume();
    }
  };
}
dt(sx, "createFocusScopesStack");
function Ld(n, a) {
  const o = [...n], r = o.indexOf(a);
  return r !== -1 && o.splice(r, 1), o;
}
dt(Ld, "arrayRemove");
function cx(n) {
  return n.filter((a) => a.tagName !== "A");
}
dt(cx, "removeLinks");
var q_ = Object.defineProperty, G_ = (n, a) => q_(n, "name", { value: a, configurable: !0 }), dp = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ G_(function(a, o) {
    var h;
    const { container: r, ...c } = a, [f, d] = x.useState(!1);
    rt(() => d(!0), []);
    const p = r || f && ((h = globalThis == null ? void 0 : globalThis.document) == null ? void 0 : h.body);
    return p ? Ga.createPortal(/* @__PURE__ */ m.jsx(it.div, { ...c, ref: o }), p) : null;
  }, "Portal")
), k_ = Object.defineProperty, pp = (n, a) => k_(n, "name", { value: a, configurable: !0 }), Nu = 0, Bn = null;
function Y_(n) {
  return Wo(), n.children;
}
pp(Y_, "FocusGuards");
function Wo() {
  x.useEffect(() => {
    Bn || (Bn = { start: Hd(), end: Hd() });
    const { start: n, end: a } = Bn;
    return document.body.firstElementChild !== n && document.body.insertAdjacentElement("afterbegin", n), document.body.lastElementChild !== a && document.body.insertAdjacentElement("beforeend", a), Nu++, () => {
      Nu === 1 && (Bn == null || Bn.start.remove(), Bn == null || Bn.end.remove(), Bn = null), Nu = Math.max(0, Nu - 1);
    };
  }, []);
}
pp(Wo, "useFocusGuards");
function Hd() {
  const n = document.createElement("span");
  return n.setAttribute("data-radix-focus-guard", ""), n.tabIndex = 0, n.style.outline = "none", n.style.opacity = "0", n.style.position = "fixed", n.style.pointerEvents = "none", n;
}
pp(Hd, "createFocusGuard");
var qn = function() {
  return qn = Object.assign || function(a) {
    for (var o, r = 1, c = arguments.length; r < c; r++) {
      o = arguments[r];
      for (var f in o) Object.prototype.hasOwnProperty.call(o, f) && (a[f] = o[f]);
    }
    return a;
  }, qn.apply(this, arguments);
};
function fx(n, a) {
  var o = {};
  for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && a.indexOf(r) < 0 && (o[r] = n[r]);
  if (n != null && typeof Object.getOwnPropertySymbols == "function")
    for (var c = 0, r = Object.getOwnPropertySymbols(n); c < r.length; c++)
      a.indexOf(r[c]) < 0 && Object.prototype.propertyIsEnumerable.call(n, r[c]) && (o[r[c]] = n[r[c]]);
  return o;
}
function F_(n, a, o) {
  if (o || arguments.length === 2) for (var r = 0, c = a.length, f; r < c; r++)
    (f || !(r in a)) && (f || (f = Array.prototype.slice.call(a, 0, r)), f[r] = a[r]);
  return n.concat(f || Array.prototype.slice.call(a));
}
var Bu = "right-scroll-bar-position", qu = "width-before-scroll-bar", X_ = "with-scroll-bars-hidden", $_ = "--removed-body-scroll-bar-size";
function pd(n, a) {
  return typeof n == "function" ? n(a) : n && (n.current = a), n;
}
function Q_(n, a) {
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
          var c = o.value;
          c !== r && (o.value = r, o.callback(r, c));
        }
      }
    };
  })[0];
  return o.callback = a, o.facade;
}
var Z_ = typeof window < "u" ? x.useLayoutEffect : x.useEffect, Ay = /* @__PURE__ */ new WeakMap();
function K_(n, a) {
  var o = Q_(null, function(r) {
    return n.forEach(function(c) {
      return pd(c, r);
    });
  });
  return Z_(function() {
    var r = Ay.get(o);
    if (r) {
      var c = new Set(r), f = new Set(n), d = o.current;
      c.forEach(function(p) {
        f.has(p) || pd(p, null);
      }), f.forEach(function(p) {
        c.has(p) || pd(p, d);
      });
    }
    Ay.set(o, n);
  }, [n]), o;
}
function J_(n) {
  return n;
}
function W_(n, a) {
  a === void 0 && (a = J_);
  var o = [], r = !1, c = {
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
      var h = function() {
        var C = d;
        d = [], C.forEach(f);
      }, y = function() {
        return Promise.resolve().then(h);
      };
      y(), o = {
        push: function(C) {
          d.push(C), y();
        },
        filter: function(C) {
          return d = d.filter(C), o;
        }
      };
    }
  };
  return c;
}
function eE(n) {
  n === void 0 && (n = {});
  var a = W_(null);
  return a.options = qn({ async: !0, ssr: !1 }, n), a;
}
var dx = function(n) {
  var a = n.sideCar, o = fx(n, ["sideCar"]);
  if (!a)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var r = a.read();
  if (!r)
    throw new Error("Sidecar medium not found");
  return x.createElement(r, qn({}, o));
};
dx.isSideCarExport = !0;
function tE(n, a) {
  return n.useMedium(a), dx;
}
var px = eE(), gd = function() {
}, as = x.forwardRef(function(n, a) {
  var o = x.useRef(null), r = x.useState({
    onScrollCapture: gd,
    onWheelCapture: gd,
    onTouchMoveCapture: gd
  }), c = r[0], f = r[1], d = n.forwardProps, p = n.children, h = n.className, y = n.removeScrollBar, C = n.enabled, v = n.shards, b = n.sideCar, w = n.noRelative, _ = n.noIsolation, E = n.inert, R = n.allowPinchZoom, O = n.as, I = O === void 0 ? "div" : O, N = n.gapMode, j = fx(n, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), A = b, H = K_([o, a]), V = qn(qn({}, j), c);
  return x.createElement(
    x.Fragment,
    null,
    C && x.createElement(A, { sideCar: px, removeScrollBar: y, shards: v, noRelative: w, noIsolation: _, inert: E, setCallbacks: f, allowPinchZoom: !!R, lockRef: o, gapMode: N }),
    d ? x.cloneElement(x.Children.only(p), qn(qn({}, V), { ref: H })) : x.createElement(I, qn({}, V, { className: h, ref: H }), p)
  );
});
as.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
as.classNames = {
  fullWidth: qu,
  zeroRight: Bu
};
var nE = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function lE() {
  if (!document)
    return null;
  var n = document.createElement("style");
  n.type = "text/css";
  var a = nE();
  return a && n.setAttribute("nonce", a), n;
}
function iE(n, a) {
  n.styleSheet ? n.styleSheet.cssText = a : n.appendChild(document.createTextNode(a));
}
function aE(n) {
  var a = document.head || document.getElementsByTagName("head")[0];
  a.appendChild(n);
}
var oE = function() {
  var n = 0, a = null;
  return {
    add: function(o) {
      n == 0 && (a = lE()) && (iE(a, o), aE(a)), n++;
    },
    remove: function() {
      n--, !n && a && (a.parentNode && a.parentNode.removeChild(a), a = null);
    }
  };
}, rE = function() {
  var n = oE();
  return function(a, o) {
    x.useEffect(function() {
      return n.add(a), function() {
        n.remove();
      };
    }, [a && o]);
  };
}, gx = function() {
  var n = rE(), a = function(o) {
    var r = o.styles, c = o.dynamic;
    return n(r, c), null;
  };
  return a;
}, uE = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, md = function(n) {
  return parseInt(n || "", 10) || 0;
}, sE = function(n) {
  var a = window.getComputedStyle(document.body), o = a[n === "padding" ? "paddingLeft" : "marginLeft"], r = a[n === "padding" ? "paddingTop" : "marginTop"], c = a[n === "padding" ? "paddingRight" : "marginRight"];
  return [md(o), md(r), md(c)];
}, cE = function(n) {
  if (n === void 0 && (n = "margin"), typeof window > "u")
    return uE;
  var a = sE(n), o = document.documentElement.clientWidth, r = window.innerWidth;
  return {
    left: a[0],
    top: a[1],
    right: a[2],
    gap: Math.max(0, r - o + a[2] - a[0])
  };
}, fE = gx(), La = "data-scroll-locked", dE = function(n, a, o, r) {
  var c = n.left, f = n.top, d = n.right, p = n.gap;
  return o === void 0 && (o = "margin"), `
  .`.concat(X_, ` {
   overflow: hidden `).concat(r, `;
   padding-right: `).concat(p, "px ").concat(r, `;
  }
  body[`).concat(La, `] {
    overflow: hidden `).concat(r, `;
    overscroll-behavior: contain;
    `).concat([
    a && "position: relative ".concat(r, ";"),
    o === "margin" && `
    padding-left: `.concat(c, `px;
    padding-top: `).concat(f, `px;
    padding-right: `).concat(d, `px;
    margin-left:0;
    margin-top:0;
    margin-right: `).concat(p, "px ").concat(r, `;
    `),
    o === "padding" && "padding-right: ".concat(p, "px ").concat(r, ";")
  ].filter(Boolean).join(""), `
  }
  
  .`).concat(Bu, ` {
    right: `).concat(p, "px ").concat(r, `;
  }
  
  .`).concat(qu, ` {
    margin-right: `).concat(p, "px ").concat(r, `;
  }
  
  .`).concat(Bu, " .").concat(Bu, ` {
    right: 0 `).concat(r, `;
  }
  
  .`).concat(qu, " .").concat(qu, ` {
    margin-right: 0 `).concat(r, `;
  }
  
  body[`).concat(La, `] {
    `).concat($_, ": ").concat(p, `px;
  }
`);
}, Dy = function() {
  var n = parseInt(document.body.getAttribute(La) || "0", 10);
  return isFinite(n) ? n : 0;
}, pE = function() {
  x.useEffect(function() {
    return document.body.setAttribute(La, (Dy() + 1).toString()), function() {
      var n = Dy() - 1;
      n <= 0 ? document.body.removeAttribute(La) : document.body.setAttribute(La, n.toString());
    };
  }, []);
}, gE = function(n) {
  var a = n.noRelative, o = n.noImportant, r = n.gapMode, c = r === void 0 ? "margin" : r;
  pE();
  var f = x.useMemo(function() {
    return cE(c);
  }, [c]);
  return x.createElement(fE, { styles: dE(f, !a, c, o ? "" : "!important") });
}, Id = !1;
if (typeof window < "u")
  try {
    var zu = Object.defineProperty({}, "passive", {
      get: function() {
        return Id = !0, !0;
      }
    });
    window.addEventListener("test", zu, zu), window.removeEventListener("test", zu, zu);
  } catch {
    Id = !1;
  }
var ja = Id ? { passive: !1 } : !1, mE = function(n) {
  return n.tagName === "TEXTAREA";
}, mx = function(n, a) {
  if (!(n instanceof Element))
    return !1;
  var o = window.getComputedStyle(n);
  return (
    // not-not-scrollable
    o[a] !== "hidden" && // contains scroll inside self
    !(o.overflowY === o.overflowX && !mE(n) && o[a] === "visible")
  );
}, hE = function(n) {
  return mx(n, "overflowY");
}, vE = function(n) {
  return mx(n, "overflowX");
}, My = function(n, a) {
  var o = a.ownerDocument, r = a;
  do {
    typeof ShadowRoot < "u" && r instanceof ShadowRoot && (r = r.host);
    var c = hx(n, r);
    if (c) {
      var f = vx(n, r), d = f[1], p = f[2];
      if (d > p)
        return !0;
    }
    r = r.parentNode;
  } while (r && r !== o.body);
  return !1;
}, yE = function(n) {
  var a = n.scrollTop, o = n.scrollHeight, r = n.clientHeight;
  return [
    a,
    o,
    r
  ];
}, xE = function(n) {
  var a = n.scrollLeft, o = n.scrollWidth, r = n.clientWidth;
  return [
    a,
    o,
    r
  ];
}, hx = function(n, a) {
  return n === "v" ? hE(a) : vE(a);
}, vx = function(n, a) {
  return n === "v" ? yE(a) : xE(a);
}, bE = function(n, a) {
  return n === "h" && a === "rtl" ? -1 : 1;
}, SE = function(n, a, o, r, c) {
  var f = bE(n, window.getComputedStyle(a).direction), d = f * r, p = o.target, h = a.contains(p), y = !1, C = d > 0, v = 0, b = 0;
  do {
    if (!p)
      break;
    var w = vx(n, p), _ = w[0], E = w[1], R = w[2], O = E - R - f * _;
    (_ || O) && hx(n, p) && (v += O, b += _);
    var I = p.parentNode;
    p = I && I.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? I.host : I;
  } while (
    // portaled content
    !h && p !== document.body || // self content
    h && (a.contains(p) || a === p)
  );
  return (C && Math.abs(v) < 1 || !C && Math.abs(b) < 1) && (y = !0), y;
}, Uu = function(n) {
  return "changedTouches" in n ? [n.changedTouches[0].clientX, n.changedTouches[0].clientY] : [0, 0];
}, jy = function(n) {
  return [n.deltaX, n.deltaY];
}, Ny = function(n) {
  return n && "current" in n ? n.current : n;
}, CE = function(n, a) {
  return n[0] === a[0] && n[1] === a[1];
}, wE = function(n) {
  return `
  .block-interactivity-`.concat(n, ` {pointer-events: none;}
  .allow-interactivity-`).concat(n, ` {pointer-events: all;}
`);
}, _E = 0, Na = [];
function EE(n) {
  var a = x.useRef([]), o = x.useRef([0, 0]), r = x.useRef(), c = x.useState(_E++)[0], f = x.useState(gx)[0], d = x.useRef(n);
  x.useEffect(function() {
    d.current = n;
  }, [n]), x.useEffect(function() {
    if (n.inert) {
      document.body.classList.add("block-interactivity-".concat(c));
      var E = F_([n.lockRef.current], (n.shards || []).map(Ny), !0).filter(Boolean);
      return E.forEach(function(R) {
        return R.classList.add("allow-interactivity-".concat(c));
      }), function() {
        document.body.classList.remove("block-interactivity-".concat(c)), E.forEach(function(R) {
          return R.classList.remove("allow-interactivity-".concat(c));
        });
      };
    }
  }, [n.inert, n.lockRef.current, n.shards]);
  var p = x.useCallback(function(E, R) {
    if ("touches" in E && E.touches.length === 2 || E.type === "wheel" && E.ctrlKey)
      return !d.current.allowPinchZoom;
    var O = Uu(E), I = o.current, N = "deltaX" in E ? E.deltaX : I[0] - O[0], j = "deltaY" in E ? E.deltaY : I[1] - O[1], A, H = E.target, V = Math.abs(N) > Math.abs(j) ? "h" : "v";
    if ("touches" in E && V === "h" && H.type === "range")
      return !1;
    var G = window.getSelection(), W = G && G.anchorNode, te = W ? W === H || W.contains(H) : !1;
    if (te)
      return !1;
    var le = My(V, H);
    if (!le)
      return !0;
    if (le ? A = V : (A = V === "v" ? "h" : "v", le = My(V, H)), !le)
      return !1;
    if (!r.current && "changedTouches" in E && (N || j) && (r.current = A), !A)
      return !0;
    var se = r.current || A;
    return SE(se, R, E, se === "h" ? N : j);
  }, []), h = x.useCallback(function(E) {
    var R = E;
    if (!(!Na.length || Na[Na.length - 1] !== f)) {
      var O = "deltaY" in R ? jy(R) : Uu(R), I = a.current.filter(function(A) {
        return A.name === R.type && (A.target === R.target || R.target === A.shadowParent) && CE(A.delta, O);
      })[0];
      if (I && I.should) {
        R.cancelable && R.preventDefault();
        return;
      }
      if (!I) {
        var N = (d.current.shards || []).map(Ny).filter(Boolean).filter(function(A) {
          return A.contains(R.target);
        }), j = N.length > 0 ? p(R, N[0]) : !d.current.noIsolation;
        j && R.cancelable && R.preventDefault();
      }
    }
  }, []), y = x.useCallback(function(E, R, O, I) {
    var N = { name: E, delta: R, target: O, should: I, shadowParent: RE(O) };
    a.current.push(N), setTimeout(function() {
      a.current = a.current.filter(function(j) {
        return j !== N;
      });
    }, 1);
  }, []), C = x.useCallback(function(E) {
    o.current = Uu(E), r.current = void 0;
  }, []), v = x.useCallback(function(E) {
    y(E.type, jy(E), E.target, p(E, n.lockRef.current));
  }, []), b = x.useCallback(function(E) {
    y(E.type, Uu(E), E.target, p(E, n.lockRef.current));
  }, []);
  x.useEffect(function() {
    return Na.push(f), n.setCallbacks({
      onScrollCapture: v,
      onWheelCapture: v,
      onTouchMoveCapture: b
    }), document.addEventListener("wheel", h, ja), document.addEventListener("touchmove", h, ja), document.addEventListener("touchstart", C, ja), function() {
      Na = Na.filter(function(E) {
        return E !== f;
      }), document.removeEventListener("wheel", h, ja), document.removeEventListener("touchmove", h, ja), document.removeEventListener("touchstart", C, ja);
    };
  }, []);
  var w = n.removeScrollBar, _ = n.inert;
  return x.createElement(
    x.Fragment,
    null,
    _ ? x.createElement(f, { styles: wE(c) }) : null,
    w ? x.createElement(gE, { noRelative: n.noRelative, gapMode: n.gapMode }) : null
  );
}
function RE(n) {
  for (var a = null; n !== null; )
    n instanceof ShadowRoot && (a = n.host, n = n.host), n = n.parentNode;
  return a;
}
const TE = tE(px, EE);
var os = x.forwardRef(function(n, a) {
  return x.createElement(as, qn({}, n, { ref: a, sideCar: TE }));
});
os.classNames = as.classNames;
var OE = Object.defineProperty, _l = (n, a) => OE(n, "name", { value: a, configurable: !0 }), ko = /* @__PURE__ */ new WeakMap(), Lu = /* @__PURE__ */ new WeakMap(), hd = 0, vd = /* @__PURE__ */ new Map(), AE = /* @__PURE__ */ new Set([
  //
  "link",
  "meta",
  "noscript",
  "script",
  "style",
  "template"
]), DE = "[aria-live], [data-radix-aria-hidden-exclude]", Vd = "radix-aria-hidden-exclude-mount", Pd = "radix-aria-hidden-exclude-unmount";
function ME(n) {
  n.dispatchEvent(new Event(Vd, { bubbles: !0, composed: !0 }));
}
_l(ME, "notifyExcludedElementMounted");
function jE(n) {
  n.dispatchEvent(
    new Event(Pd, { bubbles: !0, composed: !0 })
  );
}
_l(jE, "notifyExcludedElementUnmounting");
function gp(n) {
  return n && (n.host || gp(n.parentNode));
}
_l(gp, "unwrapHost");
function yx(n, a) {
  const o = /* @__PURE__ */ new Set();
  for (const r of a)
    if (n.contains(r))
      o.add(r);
    else {
      const c = gp(r);
      c && n.contains(c) && o.add(c);
    }
  return o;
}
_l(yx, "correctTargets");
function mp(n, a, o, r) {
  const c = yx(a, n), f = vd.get(o) ?? /* @__PURE__ */ new WeakMap();
  vd.set(o, f);
  const d = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new WeakSet(), h = new Set(c);
  for (const A of a.querySelectorAll(DE))
    h.add(A);
  let y = /* @__PURE__ */ new Set(), C = /* @__PURE__ */ new Set(), v = !1;
  return b(a, h), hd++, a.addEventListener(Vd, O), a.addEventListener(Pd, I), () => {
    v = !0, a.removeEventListener(Vd, O), a.removeEventListener(Pd, I);
    for (const A of d)
      _(A);
    hd--, hd || (ko = /* @__PURE__ */ new WeakMap(), Lu = /* @__PURE__ */ new WeakMap(), vd.clear());
  };
  function b(A, H) {
    y = /* @__PURE__ */ new Set(), C = new Set(h);
    for (const V of H)
      N(V);
    j(A), y.clear(), C.clear();
  }
  function w(A) {
    const H = A.getAttribute(r), V = r === "inert" ? H !== null : H !== null && H !== "false", G = (ko.get(A) || 0) + 1, W = (f.get(A) || 0) + 1;
    ko.set(A, G), f.set(A, W), d.add(A), G === 1 && V && Lu.set(A, !0), W === 1 && A.setAttribute(o, "true"), V || A.setAttribute(r, "true");
  }
  function _(A) {
    const H = ko.get(A) - 1, V = f.get(A) - 1;
    ko.set(A, H), f.set(A, V), d.delete(A), H || (Lu.has(A) || A.removeAttribute(r), Lu.delete(A)), V || A.removeAttribute(o);
  }
  function E(A) {
    for (const H of h)
      if (A.contains(H))
        return !0;
    return !1;
  }
  function R(A) {
    for (const H of h)
      if (H.contains(A))
        return !0;
    return !1;
  }
  function O(A) {
    const H = A.target;
    let V = null, G = !1, W = H;
    for (; W && W !== a; ) {
      if (d.has(W)) {
        V = W;
        break;
      }
      p.has(W) && (G = !0), W = W.parentElement;
    }
    V ? (h.add(H), _(V), b(V, [H])) : G && h.add(H);
  }
  function I(A) {
    const H = A.target;
    if (!h.has(H))
      return;
    const V = [];
    let G = H.parentElement;
    for (; G && G !== a; )
      V.push(G), G = G.parentElement;
    queueMicrotask(() => {
      if (v || H.isConnected)
        return;
      h.delete(H);
      let W = null;
      for (const te of V)
        if (te.isConnected) {
          if (E(te) || R(te))
            break;
          p.has(te) && (W = te);
        }
      if (W) {
        for (const te of d)
          W.contains(te) && _(te);
        w(W);
      }
    });
  }
  function N(A) {
    !A || y.has(A) || (y.add(A), N(A.parentNode));
  }
  function j(A) {
    if (!(!A || C.has(A))) {
      p.add(A);
      for (const H of A.children)
        if (!AE.has(H.localName))
          if (y.has(H))
            j(H);
          else
            try {
              w(H);
            } catch {
            }
    }
  }
}
_l(mp, "applyAttributeToOthers");
function er(n, a, o = "data-aria-hidden") {
  return mp(n, a, o, "aria-hidden");
}
_l(er, "hideOthers");
function xx(n, a, o = "data-inert-ed") {
  return mp(n, a, o, "inert");
}
_l(xx, "inertOthers");
function bx() {
  return typeof HTMLElement < "u" && HTMLElement.prototype.hasOwnProperty("inert");
}
_l(bx, "supportsInert");
function NE(n, a, o = "data-suppressed") {
  return (bx() ? xx : er)(n, a, o);
}
_l(NE, "suppressOthers");
var zE = Object.defineProperty, kt = (n, a) => zE(n, "name", { value: a, configurable: !0 }), hp = "Dialog", [Sx, U2] = /* @__PURE__ */ ri(hp), [UE, Kn] = Sx(hp), LE = /* @__PURE__ */ kt((n) => {
  const {
    __scopeDialog: a,
    children: o,
    open: r,
    defaultOpen: c,
    onOpenChange: f,
    modal: d = !0
  } = n, p = x.useRef(null), h = x.useRef(null), { nodes: y, registry: C } = cp(), [v, b] = Pa({
    prop: r,
    defaultProp: c ?? !1,
    onChange: f,
    caller: hp
  }), w = vl(), _ = vl(), [E, R] = x.useState(w), [O, I] = x.useState(_), [N, j] = x.useState(() => /* @__PURE__ */ new Set()), [A, H] = x.useState(0);
  return /* @__PURE__ */ m.jsx(
    UE,
    {
      scope: a,
      triggerRef: p,
      contentRef: h,
      contentId: O || _,
      setContentId: I,
      titleId: E || w,
      setTitleId: R,
      descriptionIds: N,
      setDescriptionIds: j,
      titlePresent: A > 0,
      descriptionPresent: N.size > 0,
      setTitleCount: H,
      open: v,
      onOpenChange: b,
      onOpenToggle: x.useCallback(() => b((V) => !V), [b]),
      modal: d,
      branchNodes: y,
      branchRegistry: C,
      children: o
    }
  );
}, "Dialog"), Cx = "DialogPortal", [HE, wx] = Sx(Cx, {
  forceMount: void 0
}), IE = /* @__PURE__ */ kt((n) => {
  const { __scopeDialog: a, forceMount: o, children: r, container: c } = n, f = Kn(Cx, a);
  return /* @__PURE__ */ m.jsx(HE, { scope: a, forceMount: o, children: x.Children.map(r, (d) => /* @__PURE__ */ m.jsx(Bi, { present: o || f.open, children: /* @__PURE__ */ m.jsx(dp, { asChild: !0, container: c, children: d }) })) });
}, "DialogPortal"), Bd = "DialogOverlay", VE = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ kt(function(a, o) {
    const r = wx(Bd, a.__scopeDialog), { forceMount: c = r.forceMount, ...f } = a, d = Kn(Bd, a.__scopeDialog);
    return d.modal ? /* @__PURE__ */ m.jsx(Bi, { present: c || d.open, children: /* @__PURE__ */ m.jsx(BE, { ...f, ref: o }) }) : null;
  }, "DialogOverlay")
), PE = /* @__PURE__ */ Sl("DialogOverlay.RemoveScroll"), BE = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ kt(function(a, o) {
    const { __scopeDialog: r, ...c } = a, f = Kn(Bd, r), d = ex(), p = Je(o, d);
    return (
      // Make sure `Content` is scrollable even when it doesn't live inside
      // `RemoveScroll` (eg. when `Overlay` and `Content` are siblings). Nested
      // layers are registered as branches and added as shards so they remain
      // scrollable too. See https://github.com/radix-ui/primitives/issues/3423
      /* @__PURE__ */ m.jsx(
        os,
        {
          as: PE,
          allowPinchZoom: !0,
          shards: x.useMemo(
            () => [f.contentRef, ...f.branchNodes.map((h) => ({ current: h }))],
            [f.contentRef, f.branchNodes]
          ),
          children: /* @__PURE__ */ m.jsx(
            it.div,
            {
              "data-state": vp(f.open),
              ...c,
              ref: p,
              style: { pointerEvents: "auto", ...c.style }
            }
          )
        }
      )
    );
  }, "DialogOverlayImpl")
), Xo = "DialogContent", qE = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ kt(function(a, o) {
    const r = wx(Xo, a.__scopeDialog), { forceMount: c = r.forceMount, ...f } = a, d = Kn(Xo, a.__scopeDialog);
    return /* @__PURE__ */ m.jsx(Bi, { present: c || d.open, children: d.modal ? /* @__PURE__ */ m.jsx(GE, { ...f, ref: o }) : /* @__PURE__ */ m.jsx(kE, { ...f, ref: o }) });
  }, "DialogContent")
), GE = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ kt(function(a, o) {
    const r = Kn(Xo, a.__scopeDialog), c = x.useRef(null), f = Je(o, r.contentRef, c);
    return x.useEffect(() => {
      const d = c.current;
      if (d) {
        const p = d.ownerDocument;
        return er(/* @__PURE__ */ new Set([d]), p.body);
      }
    }, []), /* @__PURE__ */ m.jsx(
      _x,
      {
        ...a,
        ref: f,
        trapFocus: r.open,
        disableOutsidePointerEvents: r.open,
        onCloseAutoFocus: Fe(a.onCloseAutoFocus, (d) => {
          var p;
          d.preventDefault(), (p = r.triggerRef.current) == null || p.focus();
        }),
        onPointerDownOutside: Fe(a.onPointerDownOutside, (d) => {
          const p = d.detail.originalEvent, h = p.button === 0 && p.ctrlKey === !0;
          (p.button === 2 || h) && d.preventDefault();
        }),
        onFocusOutside: Fe(
          a.onFocusOutside,
          (d) => d.preventDefault()
        )
      }
    );
  }, "DialogContentModal")
), kE = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ kt(function(a, o) {
    const r = Kn(Xo, a.__scopeDialog), c = x.useRef(!1), f = x.useRef(!1);
    return /* @__PURE__ */ m.jsx(
      _x,
      {
        ...a,
        ref: o,
        trapFocus: !1,
        disableOutsidePointerEvents: !1,
        onCloseAutoFocus: (d) => {
          var p, h;
          (p = a.onCloseAutoFocus) == null || p.call(a, d), d.defaultPrevented || (c.current || (h = r.triggerRef.current) == null || h.focus(), d.preventDefault()), c.current = !1, f.current = !1;
        },
        onInteractOutside: (d) => {
          var y, C;
          (y = a.onInteractOutside) == null || y.call(a, d), d.defaultPrevented || (c.current = !0, d.detail.originalEvent.type === "pointerdown" && (f.current = !0));
          const p = d.target;
          ((C = r.triggerRef.current) == null ? void 0 : C.contains(p)) && d.preventDefault(), d.detail.originalEvent.type === "focusin" && f.current && d.preventDefault();
        }
      }
    );
  }, "DialogContentNonModal")
), _x = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ kt(function(a, o) {
    const {
      __scopeDialog: r,
      trapFocus: c,
      onOpenAutoFocus: f,
      onCloseAutoFocus: d,
      "aria-describedby": p,
      children: h,
      id: y,
      ...C
    } = a, v = Kn(Xo, r);
    Wo();
    const { setContentId: b } = v;
    return rt(() => (b(rs(y) || void 0), () => b(void 0)), [y, b]), /* @__PURE__ */ m.jsx(sp, { registry: v.branchRegistry, children: /* @__PURE__ */ m.jsx(
      up,
      {
        asChild: !0,
        loop: !0,
        trapped: c,
        branches: v.branchNodes,
        onMountAutoFocus: f,
        onUnmountAutoFocus: d,
        children: /* @__PURE__ */ m.jsx(
          op,
          {
            role: "dialog",
            id: v.contentId,
            "aria-labelledby": v.titlePresent ? v.titleId : void 0,
            "aria-describedby": v.descriptionPresent ? Ex(p, ...v.descriptionIds) : p,
            "data-state": vp(v.open),
            ...C,
            ref: o,
            deferPointerDownOutside: !0,
            onDismiss: () => v.onOpenChange(!1),
            children: h
          }
        )
      }
    ) });
  }, "DialogContentImpl")
), YE = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ kt(function(a, o) {
    const { __scopeDialog: r, id: c, ...f } = a, d = Kn("DialogTitle", r), { setTitleCount: p, setTitleId: h } = d;
    return rt(() => (p((y) => y + 1), () => p((y) => y - 1)), [p]), rt(() => (h(rs(c) || void 0), () => h(void 0)), [c, h]), /* @__PURE__ */ m.jsx(it.h2, { id: d.titleId, ...f, ref: o });
  }, "DialogTitle")
), FE = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ kt(function(a, o) {
    const { __scopeDialog: r, id: c, ...f } = a, d = Kn("DialogDescription", r), { setDescriptionIds: p } = d, h = vl(), y = rs(c) || h;
    return rt(() => (p((C) => {
      if (C.has(y))
        return C;
      const v = new Set(C);
      return v.add(y), v;
    }), () => {
      p((C) => {
        const v = new Set(C);
        return v.delete(y), v.size === C.size ? C : v;
      });
    }), [p, y]), /* @__PURE__ */ m.jsx(it.p, { id: y, ...f, ref: o });
  }, "DialogDescription")
), XE = "DialogClose", $E = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ kt(function(a, o) {
    const { __scopeDialog: r, ...c } = a, f = Kn(XE, r);
    return /* @__PURE__ */ m.jsx(
      it.button,
      {
        type: "button",
        ...c,
        ref: o,
        onClick: Fe(a.onClick, () => f.onOpenChange(!1))
      }
    );
  }, "DialogClose")
);
function Ex(...n) {
  const a = /* @__PURE__ */ new Set();
  for (const o of n)
    if (typeof o == "string")
      for (const r of o.trim().split(/\s+/))
        r && a.add(r);
  return a.size > 0 ? Array.from(a).join(" ") : void 0;
}
kt(Ex, "concatAriaDescribedby");
function vp(n) {
  return n ? "open" : "closed";
}
kt(vp, "getState");
function rs(n) {
  return typeof n == "number" ? String(n) : n;
}
kt(rs, "toValidId");
const QE = ["top", "right", "bottom", "left"], li = Math.min, yl = Math.max, Xu = Math.round, Hu = Math.floor, xl = (n) => ({
  x: n,
  y: n
}), ZE = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function Rx(n, a, o) {
  return yl(n, li(a, o));
}
function wl(n, a) {
  return typeof n == "function" ? n(a) : n;
}
function ii(n) {
  return n.split("-")[0];
}
function ka(n) {
  return n.split("-")[1];
}
function yp(n) {
  return n === "x" ? "y" : "x";
}
function xp(n) {
  return n === "y" ? "height" : "width";
}
function Gn(n) {
  const a = n[0];
  return a === "t" || a === "b" ? "y" : "x";
}
function bp(n) {
  return yp(Gn(n));
}
function KE(n, a, o) {
  o === void 0 && (o = !1);
  const r = ka(n), c = bp(n), f = xp(c);
  let d = c === "x" ? r === (o ? "end" : "start") ? "right" : "left" : r === "start" ? "bottom" : "top";
  return a.reference[f] > a.floating[f] && (d = $u(d)), [d, $u(d)];
}
function JE(n) {
  const a = $u(n);
  return [qd(n), a, qd(a)];
}
function qd(n) {
  return n.includes("start") ? n.replace("start", "end") : n.replace("end", "start");
}
const zy = ["left", "right"], Uy = ["right", "left"], WE = ["top", "bottom"], eR = ["bottom", "top"];
function tR(n, a, o) {
  switch (n) {
    case "top":
    case "bottom":
      return o ? a ? Uy : zy : a ? zy : Uy;
    case "left":
    case "right":
      return a ? WE : eR;
    default:
      return [];
  }
}
function nR(n, a, o, r) {
  const c = ka(n);
  let f = tR(ii(n), o === "start", r);
  return c && (f = f.map((d) => d + "-" + c), a && (f = f.concat(f.map(qd)))), f;
}
function $u(n) {
  const a = ii(n);
  return ZE[a] + n.slice(a.length);
}
function lR(n) {
  var a, o, r, c;
  return {
    top: (a = n.top) != null ? a : 0,
    right: (o = n.right) != null ? o : 0,
    bottom: (r = n.bottom) != null ? r : 0,
    left: (c = n.left) != null ? c : 0
  };
}
function Tx(n) {
  return typeof n != "number" ? lR(n) : {
    top: n,
    right: n,
    bottom: n,
    left: n
  };
}
function Qu(n) {
  const {
    x: a,
    y: o,
    width: r,
    height: c
  } = n;
  return {
    width: r,
    height: c,
    top: o,
    left: a,
    right: a + r,
    bottom: o + c,
    x: a,
    y: o
  };
}
function Ly(n, a, o) {
  let {
    reference: r,
    floating: c
  } = n;
  const f = Gn(a), d = bp(a), p = xp(d), h = ii(a), y = f === "y", C = r.x + r.width / 2 - c.width / 2, v = r.y + r.height / 2 - c.height / 2, b = r[p] / 2 - c[p] / 2;
  let w;
  switch (h) {
    case "top":
      w = {
        x: C,
        y: r.y - c.height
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
        y: v
      };
      break;
    case "left":
      w = {
        x: r.x - c.width,
        y: v
      };
      break;
    default:
      w = {
        x: r.x,
        y: r.y
      };
  }
  const _ = ka(a);
  return _ && (w[d] += b * (_ === "end" ? 1 : -1) * (o && y ? -1 : 1)), w;
}
async function iR(n, a) {
  var o;
  a === void 0 && (a = {});
  const {
    x: r,
    y: c,
    platform: f,
    rects: d,
    elements: p,
    strategy: h
  } = n, {
    boundary: y = "clippingAncestors",
    rootBoundary: C = "viewport",
    elementContext: v = "floating",
    altBoundary: b = !1,
    padding: w = 0
  } = wl(a, n), _ = Tx(w), R = p[b ? v === "floating" ? "reference" : "floating" : v], O = Qu(await f.getClippingRect({
    element: (o = await (f.isElement == null ? void 0 : f.isElement(R))) == null || o ? R : R.contextElement || await (f.getDocumentElement == null ? void 0 : f.getDocumentElement(p.floating)),
    boundary: y,
    rootBoundary: C,
    strategy: h
  })), I = v === "floating" ? {
    x: r,
    y: c,
    width: d.floating.width,
    height: d.floating.height
  } : d.reference, N = await (f.getOffsetParent == null ? void 0 : f.getOffsetParent(p.floating)), j = await (f.isElement == null ? void 0 : f.isElement(N)) && await (f.getScale == null ? void 0 : f.getScale(N)) || {
    x: 1,
    y: 1
  }, A = Qu(f.convertOffsetParentRelativeRectToViewportRelativeRect ? await f.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: p,
    rect: I,
    offsetParent: N,
    strategy: h
  }) : I);
  return {
    top: (O.top - A.top + _.top) / j.y,
    bottom: (A.bottom - O.bottom + _.bottom) / j.y,
    left: (O.left - A.left + _.left) / j.x,
    right: (A.right - O.right + _.right) / j.x
  };
}
const aR = 50, oR = async (n, a, o) => {
  const {
    placement: r = "bottom",
    strategy: c = "absolute",
    middleware: f = [],
    platform: d
  } = o, p = d.detectOverflow ? d : {
    ...d,
    detectOverflow: iR
  }, h = await (d.isRTL == null ? void 0 : d.isRTL(a));
  let y = await d.getElementRects({
    reference: n,
    floating: a,
    strategy: c
  }), {
    x: C,
    y: v
  } = Ly(y, r, h), b = r, w = 0;
  const _ = {};
  for (let E = 0; E < f.length; E++) {
    const R = f[E];
    if (!R)
      continue;
    const {
      name: O,
      fn: I
    } = R, {
      x: N,
      y: j,
      data: A,
      reset: H
    } = await I({
      x: C,
      y: v,
      initialPlacement: r,
      placement: b,
      strategy: c,
      middlewareData: _,
      rects: y,
      platform: p,
      elements: {
        reference: n,
        floating: a
      }
    });
    C = N ?? C, v = j ?? v, _[O] = {
      ..._[O],
      ...A
    }, H && w < aR && (w++, typeof H == "object" && (H.placement && (b = H.placement), H.rects && (y = H.rects === !0 ? await d.getElementRects({
      reference: n,
      floating: a,
      strategy: c
    }) : H.rects), {
      x: C,
      y: v
    } = Ly(y, b, h)), E = -1);
  }
  return {
    x: C,
    y: v,
    placement: b,
    strategy: c,
    middlewareData: _
  };
}, rR = (n) => ({
  name: "arrow",
  options: n,
  async fn(a) {
    const {
      x: o,
      y: r,
      placement: c,
      rects: f,
      platform: d,
      elements: p,
      middlewareData: h
    } = a, {
      element: y,
      padding: C = 0
    } = wl(n, a) || {};
    if (y == null)
      return {};
    const v = Tx(C), b = {
      x: o,
      y: r
    }, w = bp(c), _ = xp(w), E = await d.getDimensions(y), R = w === "y", O = R ? "top" : "left", I = R ? "bottom" : "right", N = R ? "clientHeight" : "clientWidth", j = f.reference[_] + f.reference[w] - b[w] - f.floating[_], A = b[w] - f.reference[w], H = await (d.getOffsetParent == null ? void 0 : d.getOffsetParent(y));
    let V = H ? H[N] : 0;
    (!V || !await (d.isElement == null ? void 0 : d.isElement(H))) && (V = p.floating[N] || f.floating[_]);
    const G = j / 2 - A / 2, W = V / 2 - E[_] / 2 - 1, te = li(v[O], W), le = li(v[I], W), se = V - E[_] - le, ge = V / 2 - E[_] / 2 + G, me = Rx(te, ge, se), ye = !h.arrow && ka(c) != null && ge !== me && f.reference[_] / 2 - (ge < te ? te : le) - E[_] / 2 < 0, Y = ye ? ge < te ? ge - te : ge - se : 0;
    return {
      [w]: b[w] + Y,
      data: {
        [w]: me,
        centerOffset: ge - me - Y,
        ...ye && {
          alignmentOffset: Y
        }
      },
      reset: ye
    };
  }
}), uR = function(n) {
  return n === void 0 && (n = {}), {
    name: "flip",
    options: n,
    async fn(a) {
      var o, r;
      const {
        placement: c,
        middlewareData: f,
        rects: d,
        initialPlacement: p,
        platform: h,
        elements: y
      } = a, {
        mainAxis: C = !0,
        crossAxis: v = !0,
        fallbackPlacements: b,
        fallbackStrategy: w = "bestFit",
        fallbackAxisSideDirection: _ = "none",
        flipAlignment: E = !0,
        ...R
      } = wl(n, a);
      if ((o = f.arrow) != null && o.alignmentOffset)
        return {};
      const O = ii(c), I = Gn(p), N = ii(p) === p, j = await (h.isRTL == null ? void 0 : h.isRTL(y.floating)), A = b || (N || !E ? [$u(p)] : JE(p)), H = _ !== "none";
      !b && H && A.push(...nR(p, E, _, j));
      const V = [p, ...A], G = await h.detectOverflow(a, R), W = [];
      let te = ((r = f.flip) == null ? void 0 : r.overflows) || [];
      if (C && W.push(G[O]), v) {
        const me = KE(c, d, j);
        W.push(G[me[0]], G[me[1]]);
      }
      if (te = [...te, {
        placement: c,
        overflows: W
      }], !W.every((me) => me <= 0)) {
        var le, se;
        const me = (((le = f.flip) == null ? void 0 : le.index) || 0) + 1, ye = V[me];
        if (ye && (!(v === "alignment" ? I !== Gn(ye) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        te.every((K) => Gn(K.placement) === I ? K.overflows[0] > 0 : !0)))
          return {
            data: {
              index: me,
              overflows: te
            },
            reset: {
              placement: ye
            }
          };
        let Y = (se = te.filter((ae) => ae.overflows[0] <= 0).sort((ae, K) => ae.overflows[1] - K.overflows[1])[0]) == null ? void 0 : se.placement;
        if (!Y)
          switch (w) {
            case "bestFit": {
              var ge;
              const ae = (ge = te.filter((K) => {
                if (H) {
                  const ce = Gn(K.placement);
                  return ce === I || // Create a bias to the `y` side axis due to horizontal
                  // reading directions favoring greater width.
                  ce === "y";
                }
                return !0;
              }).map((K) => [K.placement, K.overflows.filter((ce) => ce > 0).reduce((ce, ne) => ce + ne, 0)]).sort((K, ce) => K[1] - ce[1])[0]) == null ? void 0 : ge[0];
              ae && (Y = ae);
              break;
            }
            case "initialPlacement":
              Y = p;
              break;
          }
        if (c !== Y)
          return {
            reset: {
              placement: Y
            }
          };
      }
      return {};
    }
  };
};
function Hy(n, a) {
  return {
    top: n.top - a.height,
    right: n.right - a.width,
    bottom: n.bottom - a.height,
    left: n.left - a.width
  };
}
function Iy(n) {
  return QE.some((a) => n[a] >= 0);
}
const sR = function(n) {
  return n === void 0 && (n = {}), {
    name: "hide",
    options: n,
    async fn(a) {
      const {
        rects: o,
        platform: r
      } = a, {
        strategy: c = "referenceHidden",
        ...f
      } = wl(n, a);
      switch (c) {
        case "referenceHidden": {
          const d = await r.detectOverflow(a, {
            ...f,
            elementContext: "reference"
          }), p = Hy(d, o.reference);
          return {
            data: {
              referenceHiddenOffsets: p,
              referenceHidden: Iy(p)
            }
          };
        }
        case "escaped": {
          const d = await r.detectOverflow(a, {
            ...f,
            altBoundary: !0
          }), p = Hy(d, o.floating);
          return {
            data: {
              escapedOffsets: p,
              escaped: Iy(p)
            }
          };
        }
        default:
          return {};
      }
    }
  };
}, Ox = /* @__PURE__ */ new Set(["left", "top"]);
async function cR(n, a) {
  const {
    placement: o,
    platform: r,
    elements: c
  } = n, f = await (r.isRTL == null ? void 0 : r.isRTL(c.floating)), d = ii(o), p = ka(o), h = Gn(o) === "y", y = Ox.has(d) ? -1 : 1, C = f && h ? -1 : 1, v = wl(a, n);
  let {
    mainAxis: b,
    crossAxis: w,
    alignmentAxis: _
  } = typeof v == "number" ? {
    mainAxis: v,
    crossAxis: 0,
    alignmentAxis: null
  } : {
    mainAxis: v.mainAxis || 0,
    crossAxis: v.crossAxis || 0,
    alignmentAxis: v.alignmentAxis
  };
  return p && typeof _ == "number" && (w = p === "end" ? _ * -1 : _), h ? {
    x: w * C,
    y: b * y
  } : {
    x: b * y,
    y: w * C
  };
}
const fR = function(n) {
  return n === void 0 && (n = 0), {
    name: "offset",
    options: n,
    async fn(a) {
      var o, r;
      const {
        x: c,
        y: f,
        placement: d,
        middlewareData: p
      } = a, h = await cR(a, n);
      return d === ((o = p.offset) == null ? void 0 : o.placement) && (r = p.arrow) != null && r.alignmentOffset ? {} : {
        x: c + h.x,
        y: f + h.y,
        data: {
          ...h,
          placement: d
        }
      };
    }
  };
}, dR = function(n) {
  return n === void 0 && (n = {}), {
    name: "shift",
    options: n,
    async fn(a) {
      const {
        x: o,
        y: r,
        placement: c,
        platform: f
      } = a, {
        mainAxis: d = !0,
        crossAxis: p = !1,
        limiter: h = {
          fn: (I) => {
            let {
              x: N,
              y: j
            } = I;
            return {
              x: N,
              y: j
            };
          }
        },
        ...y
      } = wl(n, a), C = {
        x: o,
        y: r
      }, v = await f.detectOverflow(a, y), b = Gn(c), w = yp(b);
      let _ = C[w], E = C[b];
      const R = (I, N) => Rx(N + v[I === "y" ? "top" : "left"], N, N - v[I === "y" ? "bottom" : "right"]);
      d && (_ = R(w, _)), p && (E = R(b, E));
      const O = h.fn({
        ...a,
        [w]: _,
        [b]: E
      });
      return {
        ...O,
        data: {
          x: O.x - o,
          y: O.y - r,
          enabled: {
            [w]: d,
            [b]: p
          }
        }
      };
    }
  };
}, pR = function(n) {
  return n === void 0 && (n = {}), {
    options: n,
    fn(a) {
      var o, r;
      const {
        x: c,
        y: f,
        placement: d,
        rects: p,
        middlewareData: h
      } = a, {
        offset: y = 0,
        mainAxis: C = !0,
        crossAxis: v = !0
      } = wl(n, a), b = {
        x: c,
        y: f
      }, w = Gn(d), _ = yp(w);
      let E = b[_], R = b[w];
      const O = wl(y, a), I = typeof O == "number" ? {
        mainAxis: O,
        crossAxis: 0
      } : {
        mainAxis: (o = O.mainAxis) != null ? o : 0,
        crossAxis: (r = O.crossAxis) != null ? r : 0
      };
      if (C) {
        const A = _ === "y" ? "height" : "width", H = p.reference[_] - p.floating[A] + I.mainAxis, V = p.reference[_] + p.reference[A] - I.mainAxis;
        E < H ? E = H : E > V && (E = V);
      }
      if (v) {
        var N, j;
        const A = _ === "y" ? "width" : "height", H = Ox.has(ii(d)), V = p.reference[w] - p.floating[A] + (H && ((N = h.offset) == null ? void 0 : N[w]) || 0) + (H ? 0 : I.crossAxis), G = p.reference[w] + p.reference[A] + (H ? 0 : ((j = h.offset) == null ? void 0 : j[w]) || 0) - (H ? I.crossAxis : 0);
        R < V ? R = V : R > G && (R = G);
      }
      return {
        [_]: E,
        [w]: R
      };
    }
  };
}, gR = function(n) {
  return n === void 0 && (n = {}), {
    name: "size",
    options: n,
    async fn(a) {
      const {
        placement: o,
        rects: r,
        platform: c,
        elements: f
      } = a, {
        apply: d = () => {
        },
        ...p
      } = wl(n, a), h = await c.detectOverflow(a, p), y = ii(o), C = ka(o), v = Gn(o) === "y", {
        width: b,
        height: w
      } = r.floating;
      let _, E;
      y === "top" || y === "bottom" ? (_ = y, E = C === (await (c.isRTL == null ? void 0 : c.isRTL(f.floating)) ? "start" : "end") ? "left" : "right") : (E = y, _ = C === "end" ? "top" : "bottom");
      const R = w - h.top - h.bottom, O = b - h.left - h.right, I = li(w - h[_], R), N = li(b - h[E], O), j = a.middlewareData.shift, A = !j;
      let H = I, V = N;
      j != null && j.enabled.x && (V = O), j != null && j.enabled.y && (H = R), A && !C && (v ? V = b - 2 * yl(h.left, h.right) : H = w - 2 * yl(h.top, h.bottom)), await d({
        ...a,
        availableWidth: V,
        availableHeight: H
      });
      const G = await c.getDimensions(f.floating);
      return b !== G.width || w !== G.height ? {
        reset: {
          rects: !0
        }
      } : {};
    }
  };
};
function us() {
  return typeof window < "u";
}
function Ya(n) {
  return Ax(n) ? (n.nodeName || "").toLowerCase() : "#document";
}
function Gt(n) {
  var a;
  return (n == null || (a = n.ownerDocument) == null ? void 0 : a.defaultView) || window;
}
function El(n) {
  var a;
  return (a = (Ax(n) ? n.ownerDocument : n.document) || window.document) == null ? void 0 : a.documentElement;
}
function Ax(n) {
  return us() ? n instanceof Node || n instanceof Gt(n).Node : !1;
}
function Xn(n) {
  return us() ? n instanceof Element || n instanceof Gt(n).Element : !1;
}
function ui(n) {
  return us() ? n instanceof HTMLElement || n instanceof Gt(n).HTMLElement : !1;
}
function Vy(n) {
  return !us() || typeof ShadowRoot > "u" ? !1 : n instanceof ShadowRoot || n instanceof Gt(n).ShadowRoot;
}
function ss(n) {
  const {
    overflow: a,
    overflowX: o,
    overflowY: r,
    display: c
  } = $n(n);
  return /auto|scroll|overlay|hidden|clip/.test(a + r + o) && c !== "inline" && c !== "contents";
}
function mR(n) {
  return /^(table|td|th)$/.test(Ya(n));
}
function cs(n) {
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
const hR = /transform|translate|scale|rotate|perspective|filter/, vR = /paint|layout|strict|content/, zi = (n) => !!n && n !== "none";
let yd;
function Sp(n) {
  const a = Xn(n) ? $n(n) : n;
  return zi(a.transform) || zi(a.translate) || zi(a.scale) || zi(a.rotate) || zi(a.perspective) || !Cp() && (zi(a.backdropFilter) || zi(a.filter)) || hR.test(a.willChange || "") || vR.test(a.contain || "");
}
function yR(n) {
  let a = Li(n);
  for (; ui(a) && !$o(a); ) {
    if (Sp(a))
      return a;
    if (cs(a))
      return null;
    a = Li(a);
  }
  return null;
}
function Cp() {
  return yd == null && (yd = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), yd;
}
function $o(n) {
  return /^(html|body|#document)$/.test(Ya(n));
}
function $n(n) {
  return Gt(n).getComputedStyle(n);
}
function fs(n) {
  return Xn(n) ? {
    scrollLeft: n.scrollLeft,
    scrollTop: n.scrollTop
  } : {
    scrollLeft: n.scrollX,
    scrollTop: n.scrollY
  };
}
function Li(n) {
  if (Ya(n) === "html")
    return n;
  const a = (
    // Step into the shadow DOM of the parent of a slotted node.
    n.assignedSlot || // DOM Element detected.
    n.parentNode || // ShadowRoot detected.
    Vy(n) && n.host || // Fallback.
    El(n)
  );
  return Vy(a) ? a.host : a;
}
function Dx(n) {
  const a = Li(n);
  return $o(a) ? (n.ownerDocument || n).body : ui(a) && ss(a) ? a : Dx(a);
}
function Qo(n, a, o) {
  var r;
  a === void 0 && (a = []), o === void 0 && (o = !0);
  const c = Dx(n), f = c === ((r = n.ownerDocument) == null ? void 0 : r.body), d = Gt(c);
  if (f) {
    const p = Gd(d);
    return a.concat(d, d.visualViewport || [], ss(c) ? c : [], p && o ? Qo(p) : []);
  } else
    return a.concat(c, Qo(c, [], o));
}
function Gd(n) {
  return n.parent && Object.getPrototypeOf(n.parent) ? n.frameElement : null;
}
function Mx(n) {
  const a = $n(n);
  let o = parseFloat(a.width) || 0, r = parseFloat(a.height) || 0;
  const c = ui(n), f = c ? n.offsetWidth : o, d = c ? n.offsetHeight : r, p = Xu(o) !== f || Xu(r) !== d;
  return p && (o = f, r = d), {
    width: o,
    height: r,
    $: p
  };
}
function wp(n) {
  return Xn(n) ? n : n.contextElement;
}
function Ha(n) {
  const a = wp(n);
  if (!ui(a))
    return xl(1);
  const o = a.getBoundingClientRect(), {
    width: r,
    height: c,
    $: f
  } = Mx(a);
  let d = (f ? Xu(o.width) : o.width) / r, p = (f ? Xu(o.height) : o.height) / c;
  return (!d || !Number.isFinite(d)) && (d = 1), (!p || !Number.isFinite(p)) && (p = 1), {
    x: d,
    y: p
  };
}
const xR = /* @__PURE__ */ xl(0);
function jx(n) {
  const a = Gt(n);
  return !Cp() || !a.visualViewport ? xR : {
    x: a.visualViewport.offsetLeft,
    y: a.visualViewport.offsetTop
  };
}
function bR(n, a, o) {
  return a === void 0 && (a = !1), !!o && a && o === Gt(n);
}
function Hi(n, a, o, r) {
  a === void 0 && (a = !1), o === void 0 && (o = !1);
  const c = n.getBoundingClientRect(), f = wp(n);
  let d = xl(1);
  a && (r ? Xn(r) && (d = Ha(r)) : d = Ha(n));
  const p = bR(f, o, r) ? jx(f) : xl(0);
  let h = (c.left + p.x) / d.x, y = (c.top + p.y) / d.y, C = c.width / d.x, v = c.height / d.y;
  if (f && r) {
    const b = Gt(f), w = Xn(r) ? Gt(r) : r;
    let _ = b, E = Gd(_);
    for (; E && w !== _; ) {
      const R = Ha(E), O = E.getBoundingClientRect(), I = $n(E), N = O.left + (E.clientLeft + parseFloat(I.paddingLeft)) * R.x, j = O.top + (E.clientTop + parseFloat(I.paddingTop)) * R.y;
      h *= R.x, y *= R.y, C *= R.x, v *= R.y, h += N, y += j, _ = Gt(E), E = Gd(_);
    }
  }
  return Qu({
    width: C,
    height: v,
    x: h,
    y
  });
}
function ds(n, a) {
  const o = fs(n).scrollLeft;
  return a ? a.left + o : Hi(El(n)).left + o;
}
function Nx(n, a) {
  const o = n.getBoundingClientRect(), r = o.left + a.scrollLeft - ds(n, o), c = o.top + a.scrollTop;
  return {
    x: r,
    y: c
  };
}
function SR(n) {
  let {
    elements: a,
    rect: o,
    offsetParent: r,
    strategy: c
  } = n;
  const f = c === "fixed", d = El(r), p = a ? cs(a.floating) : !1;
  if (r === d || p && f)
    return o;
  let h = {
    scrollLeft: 0,
    scrollTop: 0
  }, y = xl(1);
  const C = xl(0), v = ui(r);
  if ((v || !f) && ((Ya(r) !== "body" || ss(d)) && (h = fs(r)), v)) {
    const w = Hi(r);
    y = Ha(r), C.x = w.x + r.clientLeft, C.y = w.y + r.clientTop;
  }
  const b = d && !v && !f ? Nx(d, h) : xl(0);
  return {
    width: o.width * y.x,
    height: o.height * y.y,
    x: o.x * y.x - h.scrollLeft * y.x + C.x + b.x,
    y: o.y * y.y - h.scrollTop * y.y + C.y + b.y
  };
}
function CR(n) {
  return n.getClientRects ? Array.from(n.getClientRects()) : [];
}
function wR(n) {
  const a = fs(n), o = n.ownerDocument.body, r = yl(n.scrollWidth, n.clientWidth, o.scrollWidth, o.clientWidth), c = yl(n.scrollHeight, n.clientHeight, o.scrollHeight, o.clientHeight);
  let f = -a.scrollLeft + ds(n);
  const d = -a.scrollTop;
  return $n(o).direction === "rtl" && (f += yl(n.clientWidth, o.clientWidth) - r), {
    width: r,
    height: c,
    x: f,
    y: d
  };
}
const _R = 25;
function ER(n, a, o) {
  o === void 0 && (o = "viewport");
  const r = o === "layoutViewport", c = Gt(n), f = El(n), d = c.visualViewport;
  let p = f.clientWidth, h = f.clientHeight, y = 0, C = 0;
  if (d) {
    const b = !Cp() || a === "fixed";
    r ? b || (y = -d.offsetLeft, C = -d.offsetTop) : (p = d.width, h = d.height, b && (y = d.offsetLeft, C = d.offsetTop));
  }
  if (ds(f) <= 0) {
    const b = f.ownerDocument, w = b.body, _ = getComputedStyle(w), E = b.compatMode === "CSS1Compat" && parseFloat(_.marginLeft) + parseFloat(_.marginRight) || 0, R = Math.abs(f.clientWidth - w.clientWidth - E), O = getComputedStyle(f).scrollbarGutter === "stable both-edges" ? R / 2 : R;
    O <= _R && (p -= O);
  }
  return {
    width: p,
    height: h,
    x: y,
    y: C
  };
}
function RR(n, a) {
  const o = Hi(n, !0, a === "fixed"), r = o.top + n.clientTop, c = o.left + n.clientLeft, f = Ha(n), d = n.clientWidth * f.x, p = n.clientHeight * f.y, h = c * f.x, y = r * f.y;
  return {
    width: d,
    height: p,
    x: h,
    y
  };
}
function Py(n, a, o) {
  let r;
  if (a === "viewport" || a === "layoutViewport")
    r = ER(n, o, a);
  else if (a === "document")
    r = wR(El(n));
  else if (Xn(a))
    r = RR(a, o);
  else {
    const c = jx(n);
    r = {
      x: a.x - c.x,
      y: a.y - c.y,
      width: a.width,
      height: a.height
    };
  }
  return Qu(r);
}
function TR(n, a) {
  const o = a.get(n);
  if (o)
    return o;
  let r = Qo(n, [], !1).filter((p) => Xn(p) && Ya(p) !== "body"), c = null;
  const f = $n(n).position === "fixed";
  let d = f ? Li(n) : n;
  for (; Xn(d) && !$o(d); ) {
    const p = $n(d), h = Sp(d), y = c ? c.position : f ? "fixed" : "";
    !h && (y === "fixed" || y === "absolute" && p.position === "static") ? r = r.filter((v) => v !== d) : c = p, d = Li(d);
  }
  return a.set(n, r), r;
}
function OR(n) {
  let {
    element: a,
    boundary: o,
    rootBoundary: r,
    strategy: c
  } = n;
  const d = [...o === "clippingAncestors" ? cs(a) ? [] : TR(a, this._c) : [].concat(o), r], p = Py(a, d[0], c);
  let h = p.top, y = p.right, C = p.bottom, v = p.left;
  for (let b = 1; b < d.length; b++) {
    const w = Py(a, d[b], c);
    h = yl(w.top, h), y = li(w.right, y), C = li(w.bottom, C), v = yl(w.left, v);
  }
  return {
    width: y - v,
    height: C - h,
    x: v,
    y: h
  };
}
function AR(n) {
  const {
    width: a,
    height: o
  } = Mx(n);
  return {
    width: a,
    height: o
  };
}
function DR(n, a, o) {
  const r = ui(a), c = El(a), f = o === "fixed", d = Hi(n, !0, f, a);
  let p = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const h = xl(0);
  if ((r || !f) && ((Ya(a) !== "body" || ss(c)) && (p = fs(a)), r)) {
    const b = Hi(a, !0, f, a);
    h.x = b.x + a.clientLeft, h.y = b.y + a.clientTop;
  }
  !r && c && (h.x = ds(c));
  const y = c && !r && !f ? Nx(c, p) : xl(0), C = d.left + p.scrollLeft - h.x - y.x, v = d.top + p.scrollTop - h.y - y.y;
  return {
    x: C,
    y: v,
    width: d.width,
    height: d.height
  };
}
function xd(n) {
  return $n(n).position === "static";
}
function By(n, a) {
  if (!ui(n) || $n(n).position === "fixed")
    return null;
  if (a)
    return a(n);
  let o = n.offsetParent;
  return El(n) === o && (o = o.ownerDocument.body), o;
}
function zx(n, a) {
  const o = Gt(n);
  if (cs(n))
    return o;
  if (!ui(n)) {
    let c = Li(n);
    for (; c && !$o(c); ) {
      if (Xn(c) && !xd(c))
        return c;
      c = Li(c);
    }
    return o;
  }
  let r = By(n, a);
  for (; r && mR(r) && xd(r); )
    r = By(r, a);
  return r && $o(r) && xd(r) && !Sp(r) ? o : r || yR(n) || o;
}
const MR = async function(n) {
  const a = this.getOffsetParent || zx, o = this.getDimensions, r = await o(n.floating);
  return {
    reference: DR(n.reference, await a(n.floating), n.strategy),
    floating: {
      x: 0,
      y: 0,
      width: r.width,
      height: r.height
    }
  };
};
function jR(n) {
  return $n(n).direction === "rtl";
}
const NR = {
  convertOffsetParentRelativeRectToViewportRelativeRect: SR,
  getDocumentElement: El,
  getClippingRect: OR,
  getOffsetParent: zx,
  getElementRects: MR,
  getClientRects: CR,
  getDimensions: AR,
  getScale: Ha,
  isElement: Xn,
  isRTL: jR
};
function Ux(n, a) {
  return n.x === a.x && n.y === a.y && n.width === a.width && n.height === a.height;
}
function zR(n, a, o) {
  let r = null, c;
  const f = El(n);
  function d() {
    var C;
    clearTimeout(c), (C = r) == null || C.disconnect(), r = null;
  }
  function p(C, v) {
    C === void 0 && (C = !1), v === void 0 && (v = 1), d();
    const b = n.getBoundingClientRect(), {
      left: w,
      top: _,
      width: E,
      height: R
    } = b;
    if (C || a(), !E || !R)
      return;
    const O = Hu(_), I = Hu(f.clientWidth - (w + E)), N = Hu(f.clientHeight - (_ + R)), j = Hu(w), H = {
      rootMargin: -O + "px " + -I + "px " + -N + "px " + -j + "px",
      threshold: yl(0, li(1, v)) || 1
    };
    let V = !0;
    function G(W) {
      const te = W[0].intersectionRatio;
      if (!Ux(b, n.getBoundingClientRect()))
        return p();
      if (te !== v) {
        if (!V)
          return p();
        te ? p(!1, te) : c = setTimeout(() => {
          p(!1, 1e-7);
        }, 1e3);
      }
      V = !1;
    }
    try {
      r = new IntersectionObserver(G, {
        ...H,
        // Handle <iframe>s
        root: f.ownerDocument
      });
    } catch {
      r = new IntersectionObserver(G, H);
    }
    r.observe(n);
  }
  const h = Gt(n), y = () => p(o);
  return h.addEventListener("resize", y), p(!0), () => {
    h.removeEventListener("resize", y), d();
  };
}
function UR(n, a, o, r) {
  r === void 0 && (r = {});
  const {
    ancestorScroll: c = !0,
    ancestorResize: f = !0,
    elementResize: d = typeof ResizeObserver == "function",
    layoutShift: p = typeof IntersectionObserver == "function",
    animationFrame: h = !1
  } = r, y = wp(n), C = c || f ? [...y ? Qo(y) : [], ...a ? Qo(a) : []] : [];
  C.forEach((O) => {
    c && O.addEventListener("scroll", o), f && O.addEventListener("resize", o);
  });
  const v = y && p ? zR(y, o, f) : null;
  let b = -1, w = null;
  d && (w = new ResizeObserver((O) => {
    let [I] = O;
    I && I.target === y && w && a && (w.unobserve(a), cancelAnimationFrame(b), b = requestAnimationFrame(() => {
      var N;
      (N = w) == null || N.observe(a);
    })), o();
  }), y && !h && w.observe(y), a && w.observe(a));
  let _, E = h ? Hi(n) : null;
  h && R();
  function R() {
    const O = Hi(n);
    E && !Ux(E, O) && o(), E = O, _ = requestAnimationFrame(R);
  }
  return o(), () => {
    var O;
    C.forEach((I) => {
      c && I.removeEventListener("scroll", o), f && I.removeEventListener("resize", o);
    }), v == null || v(), (O = w) == null || O.disconnect(), w = null, h && cancelAnimationFrame(_);
  };
}
const LR = fR, HR = dR, IR = uR, VR = gR, PR = sR, qy = rR, BR = pR, qR = (n, a, o) => {
  const r = /* @__PURE__ */ new Map(), c = o ?? {}, f = {
    ...NR,
    ...c.platform,
    _c: r
  };
  return oR(n, a, {
    ...c,
    platform: f
  });
};
var GR = typeof document < "u", kR = function() {
}, Gu = GR ? x.useLayoutEffect : kR;
function Zu(n, a) {
  if (n === a)
    return !0;
  if (typeof n != typeof a)
    return !1;
  if (typeof n == "function" && n.toString() === a.toString())
    return !0;
  let o, r, c;
  if (n && a && typeof n == "object") {
    if (Array.isArray(n)) {
      if (o = n.length, o !== a.length) return !1;
      for (r = o; r-- !== 0; )
        if (!Zu(n[r], a[r]))
          return !1;
      return !0;
    }
    if (c = Object.keys(n), o = c.length, o !== Object.keys(a).length)
      return !1;
    for (r = o; r-- !== 0; )
      if (!{}.hasOwnProperty.call(a, c[r]))
        return !1;
    for (r = o; r-- !== 0; ) {
      const f = c[r];
      if (!(f === "_owner" && n.$$typeof) && !Zu(n[f], a[f]))
        return !1;
    }
    return !0;
  }
  return n !== n && a !== a;
}
function Lx(n) {
  return typeof window > "u" ? 1 : (n.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function Gy(n, a) {
  const o = Lx(n);
  return Math.round(a * o) / o;
}
function bd(n) {
  const a = x.useRef(n);
  return Gu(() => {
    a.current = n;
  }), a;
}
function YR(n) {
  n === void 0 && (n = {});
  const {
    placement: a = "bottom",
    strategy: o = "absolute",
    middleware: r = [],
    platform: c,
    elements: {
      reference: f,
      floating: d
    } = {},
    transform: p = !0,
    whileElementsMounted: h,
    open: y
  } = n, [C, v] = x.useState({
    x: 0,
    y: 0,
    strategy: o,
    placement: a,
    middlewareData: {},
    isPositioned: !1
  }), [b, w] = x.useState(r);
  Zu(b, r) || w(r);
  const [_, E] = x.useState(null), [R, O] = x.useState(null), I = x.useCallback((K) => {
    K !== H.current && (H.current = K, E(K));
  }, []), N = x.useCallback((K) => {
    K !== V.current && (V.current = K, O(K));
  }, []), j = f || _, A = d || R, H = x.useRef(null), V = x.useRef(null), G = x.useRef(C), W = h != null, te = bd(h), le = bd(c), se = bd(y), ge = x.useCallback(() => {
    if (!H.current || !V.current)
      return;
    const K = {
      placement: a,
      strategy: o,
      middleware: b
    };
    le.current && (K.platform = le.current), qR(H.current, V.current, K).then((ce) => {
      const ne = {
        ...ce,
        // The floating element's position may be recomputed while it's closed
        // but still mounted (such as when transitioning out). To ensure
        // `isPositioned` will be `false` initially on the next open, avoid
        // setting it to `true` when `open === false` (must be specified).
        isPositioned: se.current !== !1
      };
      me.current && !Zu(G.current, ne) && (G.current = ne, Ga.flushSync(() => {
        v(ne);
      }));
    });
  }, [b, a, o, le, se]);
  Gu(() => {
    y === !1 && G.current.isPositioned && (G.current.isPositioned = !1, v((K) => ({
      ...K,
      isPositioned: !1
    })));
  }, [y]);
  const me = x.useRef(!1);
  Gu(() => (me.current = !0, () => {
    me.current = !1;
  }), []), Gu(() => {
    if (j && (H.current = j), A && (V.current = A), j && A) {
      if (te.current)
        return te.current(j, A, ge);
      ge();
    }
  }, [j, A, ge, te, W]);
  const ye = x.useMemo(() => ({
    reference: H,
    floating: V,
    setReference: I,
    setFloating: N
  }), [I, N]), Y = x.useMemo(() => ({
    reference: j,
    floating: A
  }), [j, A]), ae = x.useMemo(() => {
    const K = {
      position: o,
      left: 0,
      top: 0
    };
    if (!Y.floating)
      return K;
    const ce = Gy(Y.floating, C.x), ne = Gy(Y.floating, C.y);
    return p ? {
      ...K,
      transform: "translate(" + ce + "px, " + ne + "px)",
      ...Lx(Y.floating) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: o,
      left: ce,
      top: ne
    };
  }, [o, p, Y.floating, C.x, C.y]);
  return x.useMemo(() => ({
    ...C,
    update: ge,
    refs: ye,
    elements: Y,
    floatingStyles: ae
  }), [C, ge, ye, Y, ae]);
}
const FR = (n) => {
  function a(o) {
    return {}.hasOwnProperty.call(o, "current");
  }
  return {
    name: "arrow",
    options: n,
    fn(o) {
      const {
        element: r,
        padding: c
      } = typeof n == "function" ? n(o) : n;
      return r && a(r) ? r.current != null ? qy({
        element: r.current,
        padding: c
      }).fn(o) : {} : r ? qy({
        element: r,
        padding: c
      }).fn(o) : {};
    }
  };
}, XR = (n, a) => {
  const o = LR(n);
  return {
    name: o.name,
    fn: o.fn,
    options: [n, a]
  };
}, $R = (n, a) => {
  const o = HR(n);
  return {
    name: o.name,
    fn: o.fn,
    options: [n, a]
  };
}, QR = (n, a) => ({
  fn: BR(n).fn,
  options: [n, a]
}), ZR = (n, a) => {
  const o = IR(n);
  return {
    name: o.name,
    fn: o.fn,
    options: [n, a]
  };
}, KR = (n, a) => {
  const o = VR(n);
  return {
    name: o.name,
    fn: o.fn,
    options: [n, a]
  };
}, JR = (n, a) => {
  const o = PR(n);
  return {
    name: o.name,
    fn: o.fn,
    options: [n, a]
  };
}, WR = (n, a) => {
  const o = FR(n);
  return {
    name: o.name,
    fn: o.fn,
    options: [n, a]
  };
};
var eT = Object.defineProperty, ti = (n, a) => eT(n, "name", { value: a, configurable: !0 }), ky = {
  Partial: "partial"
}, Yy = {
  Optimized: "optimized",
  Always: "always"
}, Hx = "Popper", [Ix, ps] = /* @__PURE__ */ ri(Hx), [tT, Vx] = Ix(Hx), Px = /* @__PURE__ */ ti((n) => {
  const { __scopePopper: a, children: o } = n, [r, c] = x.useState(null), [f, d] = x.useState(void 0);
  return /* @__PURE__ */ m.jsx(
    tT,
    {
      scope: a,
      anchor: r,
      onAnchorChange: c,
      placementState: f,
      setPlacementState: d,
      children: o
    }
  );
}, "Popper"), nT = "PopperAnchor", Bx = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ ti(function(a, o) {
    const { __scopePopper: r, virtualRef: c, ...f } = a, d = Vx(nT, r), p = x.useRef(null), h = d.onAnchorChange, y = x.useCallback(
      (E) => {
        p.current = E, E && h(E);
      },
      [h]
    ), C = Je(o, y), v = x.useRef(null);
    x.useEffect(() => {
      if (!c)
        return;
      const E = v.current;
      v.current = c.current, E !== v.current && h(v.current);
    });
    const b = d.placementState && gs(d.placementState), w = b == null ? void 0 : b[0], _ = b == null ? void 0 : b[1];
    return c ? null : /* @__PURE__ */ m.jsx(
      it.div,
      {
        "data-radix-popper-side": w,
        "data-radix-popper-align": _,
        ...f,
        ref: C
      }
    );
  }, "PopperAnchor")
), qx = "PopperContent", [lT, L2] = Ix(qx), Gx = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ ti(function(a, o) {
    var ee, Z, J, ie, xe, Re, Ce;
    const {
      __scopePopper: r,
      side: c = "bottom",
      sideOffset: f = 0,
      align: d = "center",
      alignOffset: p = 0,
      arrowPadding: h = 0,
      avoidCollisions: y = !0,
      collisionBoundary: C = [],
      collisionPadding: v = 0,
      sticky: b = ky.Partial,
      hideWhenDetached: w = !1,
      updatePositionStrategy: _ = Yy.Optimized,
      onPlaced: E,
      ...R
    } = a, O = Vx(qx, r), [I, N] = x.useState(null), j = Je(o, N), [A, H] = x.useState(null), V = tp(A), G = (V == null ? void 0 : V.width) ?? 0, W = (V == null ? void 0 : V.height) ?? 0, te = c + (d !== "center" ? "-" + d : ""), le = typeof v == "number" ? v : { top: 0, right: 0, bottom: 0, left: 0, ...v }, se = Array.isArray(C) ? C : [C], ge = se.length > 0, me = {
      padding: le,
      boundary: se.filter(kx),
      // with `strategy: 'fixed'`, this is the only way to get it to respect boundaries
      altBoundary: ge
    }, { refs: ye, floatingStyles: Y, placement: ae, isPositioned: K, middlewareData: ce } = YR({
      // default to `fixed` strategy so users don't have to pick and we also avoid focus scroll issues
      strategy: "fixed",
      placement: te,
      whileElementsMounted: /* @__PURE__ */ ti((...We) => UR(...We, {
        animationFrame: _ === Yy.Always
      }), "whileElementsMounted"),
      elements: {
        reference: O.anchor
      },
      middleware: [
        XR({ mainAxis: f + W, alignmentAxis: p }),
        y && $R({
          mainAxis: !0,
          crossAxis: !1,
          // Spread rather than passing `limiter: undefined`, which
          // `exactOptionalPropertyTypes` rejects for Floating UI's optional option.
          ...b === ky.Partial ? { limiter: QR() } : {},
          ...me
        }),
        y && ZR({ ...me }),
        KR({
          ...me,
          apply: /* @__PURE__ */ ti(({ elements: We, rects: qe, availableWidth: pe, availableHeight: Mt }) => {
            const { width: Jn, height: Lt } = qe.reference, on = We.floating.style;
            on.setProperty("--radix-popper-available-width", `${pe}px`), on.setProperty("--radix-popper-available-height", `${Mt}px`), on.setProperty("--radix-popper-anchor-width", `${Jn}px`), on.setProperty("--radix-popper-anchor-height", `${Lt}px`);
          }, "apply")
        }),
        A && WR({ element: A, padding: h }),
        iT({ arrowWidth: G, arrowHeight: W }),
        w && // `hide` detects whether the anchor (reference) is clipped, so when
        // no explicit `collisionBoundary` is set we omit `boundary` entirely
        // and fall back to Floating UI's default clipping ancestors (e.g. a
        // scrollable menu). This lets an occluded submenu hide once its anchor
        // scrolls out of view (#3237). The collision/size middlewares
        // deliberately keep the viewport-based default to avoid clamping
        // content rendered inside transformed or overflow-clipping portal
        // containers. The key is omitted rather than set to `undefined`
        // because `exactOptionalPropertyTypes` rejects the explicit value.
        JR(
          ge ? { strategy: "referenceHidden", ...me } : {
            strategy: "referenceHidden",
            padding: me.padding,
            altBoundary: me.altBoundary
          }
        )
      ]
    }), ne = O.setPlacementState;
    rt(() => (ne(ae), () => {
      ne(void 0);
    }), [ae, ne]);
    const [Se, De] = gs(ae), Ne = Fn(E);
    rt(() => {
      K && (Ne == null || Ne());
    }, [K, Ne]);
    const M = (ee = ce.arrow) == null ? void 0 : ee.x, $ = (Z = ce.arrow) == null ? void 0 : Z.y, ue = ((J = ce.arrow) == null ? void 0 : J.centerOffset) !== 0, [re, k] = x.useState();
    return rt(() => {
      I && k(window.getComputedStyle(I).zIndex);
    }, [I]), /* @__PURE__ */ m.jsx(
      "div",
      {
        ref: ye.setFloating,
        "data-radix-popper-content-wrapper": "",
        style: {
          ...Y,
          transform: K ? Y.transform : "translate(0, -200%)",
          // keep off the page when measuring
          minWidth: "max-content",
          zIndex: re,
          "--radix-popper-transform-origin": [
            (ie = ce.transformOrigin) == null ? void 0 : ie.x,
            (xe = ce.transformOrigin) == null ? void 0 : xe.y
          ].join(" "),
          // hide the content if using the hide middleware and should be hidden
          // set visibility to hidden and disable pointer events so the UI behaves
          // as if the PopperContent isn't there at all
          ...((Re = ce.hide) == null ? void 0 : Re.referenceHidden) && {
            visibility: "hidden",
            pointerEvents: "none"
          }
        },
        dir: a.dir,
        children: /* @__PURE__ */ m.jsx(
          lT,
          {
            scope: r,
            placedSide: Se,
            placedAlign: De,
            onArrowChange: H,
            arrowX: M,
            arrowY: $,
            shouldHideArrow: ue,
            children: /* @__PURE__ */ m.jsx(
              it.div,
              {
                "data-side": Se,
                "data-align": De,
                ...R,
                ref: j,
                style: {
                  ...R.style,
                  // if the PopperContent hasn't been placed yet (not all
                  // measurements done) we prevent animations so that users'
                  // animations don't kick in too early from the wrong sides.
                  animation: K ? (Ce = R.style) == null ? void 0 : Ce.animation : "none"
                }
              }
            )
          }
        )
      }
    );
  }, "PopperContent")
);
function kx(n) {
  return n !== null;
}
ti(kx, "isNotNull");
var iT = /* @__PURE__ */ ti((n) => ({
  name: "transformOrigin",
  options: n,
  fn(a) {
    var R, O, I;
    const { placement: o, rects: r, middlewareData: c } = a, d = ((R = c.arrow) == null ? void 0 : R.centerOffset) !== 0, p = d ? 0 : n.arrowWidth, h = d ? 0 : n.arrowHeight, [y, C] = gs(o), v = { start: "0%", center: "50%", end: "100%" }[C], b = (((O = c.arrow) == null ? void 0 : O.x) ?? 0) + p / 2, w = (((I = c.arrow) == null ? void 0 : I.y) ?? 0) + h / 2;
    let _ = "", E = "";
    return y === "bottom" ? (_ = d ? v : `${b}px`, E = `${-h}px`) : y === "top" ? (_ = d ? v : `${b}px`, E = `${r.floating.height + h}px`) : y === "right" ? (_ = `${-h}px`, E = d ? v : `${w}px`) : y === "left" && (_ = `${r.floating.width + h}px`, E = d ? v : `${w}px`), { data: { x: _, y: E } };
  }
}), "transformOrigin");
function gs(n) {
  const [a, o = "center"] = n.split("-");
  return [a, o];
}
ti(gs, "getSideAndAlignFromPlacement");
var aT = Object.defineProperty, Rl = (n, a) => aT(n, "name", { value: a, configurable: !0 }), _p = "Popover", [Yx, H2] = /* @__PURE__ */ ri(_p, [
  ps
]), Ep = ps(), [oT, Fa] = Yx(_p), rT = /* @__PURE__ */ Rl((n) => {
  const {
    __scopePopover: a,
    children: o,
    open: r,
    defaultOpen: c,
    onOpenChange: f,
    modal: d = !1
  } = n, p = Ep(a), h = x.useRef(null), [y, C] = x.useState(!1), [v, b] = x.useState(0), [w, _] = x.useState(0), [E, R] = Pa({
    prop: r,
    defaultProp: c ?? !1,
    onChange: f,
    caller: _p
  });
  return /* @__PURE__ */ m.jsx(Px, { ...p, children: /* @__PURE__ */ m.jsx(
    oT,
    {
      scope: a,
      contentId: vl(),
      titleId: vl(),
      descriptionId: vl(),
      titlePresent: v > 0,
      descriptionPresent: w > 0,
      setTitleCount: b,
      setDescriptionCount: _,
      triggerRef: h,
      open: E,
      onOpenChange: R,
      onOpenToggle: x.useCallback(() => R((O) => !O), [R]),
      hasCustomAnchor: y,
      onCustomAnchorAdd: x.useCallback(() => C(!0), []),
      onCustomAnchorRemove: x.useCallback(() => C(!1), []),
      modal: d,
      children: o
    }
  ) });
}, "Popover"), uT = "PopoverTrigger", sT = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ Rl(function(a, o) {
    const { __scopePopover: r, ...c } = a, f = Fa(uT, r), d = Ep(r), p = Je(o, f.triggerRef), h = /* @__PURE__ */ m.jsx(
      it.button,
      {
        type: "button",
        "aria-haspopup": "dialog",
        "aria-expanded": f.open,
        "aria-controls": f.open ? f.contentId : void 0,
        "data-state": Rp(f.open),
        ...c,
        ref: p,
        onClick: Fe(a.onClick, f.onOpenToggle)
      }
    );
    return f.hasCustomAnchor ? h : /* @__PURE__ */ m.jsx(Bx, { asChild: !0, ...d, children: h });
  }, "PopoverTrigger")
), Fx = "PopoverPortal", [cT, fT] = Yx(Fx, {
  forceMount: void 0
}), dT = /* @__PURE__ */ Rl((n) => {
  const { __scopePopover: a, forceMount: o, children: r, container: c } = n, f = Fa(Fx, a);
  return /* @__PURE__ */ m.jsx(cT, { scope: a, forceMount: o, children: /* @__PURE__ */ m.jsx(Bi, { present: o || f.open, children: /* @__PURE__ */ m.jsx(dp, { asChild: !0, container: c, children: r }) }) });
}, "PopoverPortal"), Zo = "PopoverContent", pT = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Rl(function(a, o) {
    const r = fT(Zo, a.__scopePopover), { forceMount: c = r.forceMount, ...f } = a, d = Fa(Zo, a.__scopePopover);
    return /* @__PURE__ */ m.jsx(Bi, { present: c || d.open, children: d.modal ? /* @__PURE__ */ m.jsx(mT, { ...f, ref: o }) : /* @__PURE__ */ m.jsx(hT, { ...f, ref: o }) });
  }, "PopoverContent")
), gT = /* @__PURE__ */ Sl("PopoverContent.RemoveScroll"), mT = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Rl(function(a, o) {
    const r = Fa(Zo, a.__scopePopover), c = x.useRef(null), f = Je(o, c), d = x.useRef(!1), { nodes: p, registry: h } = cp();
    return x.useEffect(() => {
      const y = c.current;
      if (y) {
        const C = y.ownerDocument;
        return er(/* @__PURE__ */ new Set([y]), C.body);
      }
    }, []), /* @__PURE__ */ m.jsx(
      os,
      {
        as: gT,
        allowPinchZoom: !0,
        shards: x.useMemo(
          () => [c, ...p.map((y) => ({ current: y }))],
          [c, p]
        ),
        children: /* @__PURE__ */ m.jsx(
          Xx,
          {
            ...a,
            ref: f,
            branchNodes: p,
            branchRegistry: h,
            trapFocus: r.open,
            disableOutsidePointerEvents: !0,
            onCloseAutoFocus: Fe(a.onCloseAutoFocus, (y) => {
              var C;
              y.preventDefault(), d.current || (C = r.triggerRef.current) == null || C.focus();
            }),
            onPointerDownOutside: Fe(
              a.onPointerDownOutside,
              (y) => {
                const C = y.detail.originalEvent, v = C.button === 0 && C.ctrlKey === !0, b = C.button === 2 || v;
                d.current = b;
              },
              { checkForDefaultPrevented: !1 }
            ),
            onFocusOutside: Fe(
              a.onFocusOutside,
              (y) => y.preventDefault(),
              { checkForDefaultPrevented: !1 }
            )
          }
        )
      }
    );
  }, "PopoverContentModal")
), hT = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Rl(function(a, o) {
    const r = Fa(Zo, a.__scopePopover), c = x.useRef(!1), f = x.useRef(!1);
    return /* @__PURE__ */ m.jsx(
      Xx,
      {
        ...a,
        ref: o,
        trapFocus: !1,
        disableOutsidePointerEvents: !1,
        onCloseAutoFocus: (d) => {
          var p, h;
          (p = a.onCloseAutoFocus) == null || p.call(a, d), d.defaultPrevented || (c.current || (h = r.triggerRef.current) == null || h.focus(), d.preventDefault()), c.current = !1, f.current = !1;
        },
        onInteractOutside: (d) => {
          var y, C;
          (y = a.onInteractOutside) == null || y.call(a, d), d.defaultPrevented || (c.current = !0, d.detail.originalEvent.type === "pointerdown" && (f.current = !0));
          const p = d.target;
          ((C = r.triggerRef.current) == null ? void 0 : C.contains(p)) && d.preventDefault(), d.detail.originalEvent.type === "focusin" && f.current && d.preventDefault();
        }
      }
    );
  }, "PopoverContentNonModal")
), Xx = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Rl(function(a, o) {
    const {
      __scopePopover: r,
      trapFocus: c,
      onOpenAutoFocus: f,
      onCloseAutoFocus: d,
      disableOutsidePointerEvents: p,
      onEscapeKeyDown: h,
      onPointerDownOutside: y,
      onFocusOutside: C,
      onInteractOutside: v,
      "aria-describedby": b,
      branchNodes: w,
      branchRegistry: _,
      ...E
    } = a, R = Fa(Zo, r), O = Ep(r), [I, N] = x.useState(null), j = Je(o, N);
    return ix(I), Wo(), /* @__PURE__ */ m.jsx(sp, { registry: _, children: /* @__PURE__ */ m.jsx(
      up,
      {
        asChild: !0,
        loop: !0,
        trapped: c,
        branches: w,
        onMountAutoFocus: f,
        onUnmountAutoFocus: d,
        children: /* @__PURE__ */ m.jsx(
          op,
          {
            asChild: !0,
            disableOutsidePointerEvents: p,
            onInteractOutside: v,
            onEscapeKeyDown: h,
            onPointerDownOutside: y,
            onFocusOutside: C,
            onDismiss: () => R.onOpenChange(!1),
            deferPointerDownOutside: !0,
            children: /* @__PURE__ */ m.jsx(
              Gx,
              {
                "data-state": Rp(R.open),
                role: "dialog",
                id: R.contentId,
                "aria-labelledby": R.titlePresent ? R.titleId : void 0,
                "aria-describedby": R.descriptionPresent ? $x(b, R.descriptionId) : b,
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
function Rp(n) {
  return n ? "open" : "closed";
}
Rl(Rp, "getState");
function $x(...n) {
  const a = /* @__PURE__ */ new Set();
  for (const o of n)
    if (typeof o == "string")
      for (const r of String(o).trim().split(/\s+/))
        r && a.add(r);
  return a.size > 0 ? Array.from(a).join(" ") : void 0;
}
Rl($x, "concatAriaDescribedby");
var vT = Object.defineProperty, mt = (n, a) => vT(n, "name", { value: a, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function Qx(n) {
  const a = n + "CollectionProvider", [o, r] = /* @__PURE__ */ ri(a), [c, f] = o(
    a,
    { collectionRef: { current: null }, itemMap: /* @__PURE__ */ new Map() }
  ), d = /* @__PURE__ */ mt((E) => {
    const { scope: R, children: O } = E, I = x.useRef(null), N = x.useRef(/* @__PURE__ */ new Map()).current;
    return /* @__PURE__ */ m.jsx(c, { scope: R, itemMap: N, collectionRef: I, children: O });
  }, "CollectionProvider");
  d.displayName = a;
  const p = n + "CollectionSlot", h = /* @__PURE__ */ Sl(p), y = x.forwardRef(
    (E, R) => {
      const { scope: O, children: I } = E, N = f(p, O), j = Je(R, N.collectionRef);
      return /* @__PURE__ */ m.jsx(h, { ref: j, children: I });
    }
  );
  y.displayName = p;
  const C = n + "CollectionItemSlot", v = "data-radix-collection-item", b = /* @__PURE__ */ Sl(C), w = x.forwardRef(
    (E, R) => {
      const { scope: O, children: I, ...N } = E, j = x.useRef(null), A = Je(R, j), H = f(C, O);
      return x.useEffect(() => (H.itemMap.set(j, { ref: j, ...N }), () => void H.itemMap.delete(j))), /* @__PURE__ */ m.jsx(b, { [v]: "", ref: A, children: I });
    }
  );
  w.displayName = C;
  function _(E) {
    const R = f(n + "CollectionConsumer", E);
    return x.useCallback(() => {
      const I = R.collectionRef.current;
      if (!I) return [];
      const N = Array.from(I.querySelectorAll(`[${v}]`));
      return Array.from(R.itemMap.values()).sort(
        (H, V) => N.indexOf(H.ref.current) - N.indexOf(V.ref.current)
      );
    }, [R.collectionRef, R.itemMap]);
  }
  return mt(_, "useCollection"), [
    { Provider: d, Slot: y, ItemSlot: w },
    _,
    r
  ];
}
mt(Qx, "createCollection");
var Fy = /* @__PURE__ */ new WeakMap(), ot, nn, Iu = (nn = class extends Map {
  constructor(o) {
    super(o);
    iy(this, ot);
    Zf(this, ot, [...super.keys()]), Fy.set(this, !0);
  }
  set(o, r) {
    return Fy.get(this) && !this.has(o) && Rt(this, ot).push(o), super.set(o, r), this;
  }
  /**
   * Sets a key-value pair so that it ends up at the given index.
   * - Existing keys are moved
   * - Negative indices count from the end of the resulting dictionary, so
   *   inserting at -1 makes the item the last one, -2 the second to last, etc.
   * - Out-of-range indices are clamped
   */
  insert(o, r, c) {
    const f = this.has(r), d = f ? this.size : this.size + 1, p = Tp(o), h = p >= 0 ? Math.min(p, d - 1) : Math.max(d + p, 0);
    if (f ? Rt(this, ot).indexOf(r) === h : h === this.size)
      return this.set(r, c), this;
    const y = Rt(this, ot).filter((v) => v !== r);
    y.splice(h, 0, r);
    const C = y.map((v) => [
      v,
      v === r ? c : this.get(v)
    ]);
    this.clear();
    for (const [v, b] of C)
      this.set(v, b);
    return this;
  }
  with(o, r, c) {
    const f = new nn(this);
    return f.insert(o, r, c), f;
  }
  before(o) {
    const r = Rt(this, ot).indexOf(o) - 1;
    if (!(r < 0))
      return this.entryAt(r);
  }
  /**
   * Sets a new key-value pair at the position before the given key.
   */
  setBefore(o, r, c) {
    const f = Rt(this, ot).indexOf(o);
    if (f === -1)
      return this;
    const d = Rt(this, ot).indexOf(r), p = d !== -1 && d < f ? f - 1 : f;
    return this.insert(p, r, c);
  }
  after(o) {
    let r = Rt(this, ot).indexOf(o);
    if (r = r === -1 || r === this.size - 1 ? -1 : r + 1, r !== -1)
      return this.entryAt(r);
  }
  /**
   * Sets a new key-value pair at the position after the given key.
   */
  setAfter(o, r, c) {
    const f = Rt(this, ot).indexOf(o);
    if (f === -1)
      return this;
    const d = Rt(this, ot).indexOf(r), p = d !== -1 && d <= f ? f : f + 1;
    return this.insert(p, r, c);
  }
  first() {
    return this.entryAt(0);
  }
  last() {
    return this.entryAt(-1);
  }
  clear() {
    return Zf(this, ot, []), super.clear();
  }
  delete(o) {
    const r = super.delete(o);
    return r && Rt(this, ot).splice(Rt(this, ot).indexOf(o), 1), r;
  }
  deleteAt(o) {
    const r = this.keyAt(o);
    return r !== void 0 ? this.delete(r) : !1;
  }
  at(o) {
    const r = ku(Rt(this, ot), o);
    if (r !== void 0)
      return this.get(r);
  }
  entryAt(o) {
    const r = ku(Rt(this, ot), o);
    if (r !== void 0)
      return [r, this.get(r)];
  }
  indexOf(o) {
    return Rt(this, ot).indexOf(o);
  }
  keyAt(o) {
    return ku(Rt(this, ot), o);
  }
  from(o, r) {
    const c = this.indexOf(o);
    if (c === -1)
      return;
    let f = c + r;
    return f < 0 && (f = 0), f >= this.size && (f = this.size - 1), this.at(f);
  }
  keyFrom(o, r) {
    const c = this.indexOf(o);
    if (c === -1)
      return;
    let f = c + r;
    return f < 0 && (f = 0), f >= this.size && (f = this.size - 1), this.keyAt(f);
  }
  find(o, r) {
    let c = 0;
    for (const f of this) {
      if (Reflect.apply(o, r, [f, c, this]))
        return f;
      c++;
    }
  }
  findIndex(o, r) {
    let c = 0;
    for (const f of this) {
      if (Reflect.apply(o, r, [f, c, this]))
        return c;
      c++;
    }
    return -1;
  }
  filter(o, r) {
    const c = [];
    let f = 0;
    for (const d of this)
      Reflect.apply(o, r, [d, f, this]) && c.push(d), f++;
    return new nn(c);
  }
  map(o, r) {
    const c = [];
    let f = 0;
    for (const d of this)
      c.push([d[0], Reflect.apply(o, r, [d, f, this])]), f++;
    return new nn(c);
  }
  reduce(...o) {
    const [r, c] = o, f = o.length > 1;
    if (!f && this.size === 0)
      throw new TypeError("Reduce of empty OrderedDict with no initial value");
    let d = 0, p = c;
    for (const h of this)
      d === 0 && !f ? p = h : p = Reflect.apply(r, this, [p, h, d, this]), d++;
    return p;
  }
  reduceRight(...o) {
    const [r, c] = o, f = o.length > 1;
    if (!f && this.size === 0)
      throw new TypeError("Reduce of empty OrderedDict with no initial value");
    let d = c;
    for (let p = this.size - 1; p >= 0; p--) {
      const h = this.entryAt(p);
      p === this.size - 1 && !f ? d = h : d = Reflect.apply(r, this, [d, h, p, this]);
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
    for (const [c, f] of r)
      this.set(c, f);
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
    return new nn(r);
  }
  toReversed() {
    const o = new nn();
    for (let r = this.size - 1; r >= 0; r--) {
      const c = this.keyAt(r), f = this.get(c);
      o.set(c, f);
    }
    return o;
  }
  toSpliced(...o) {
    const r = [...this.entries()];
    return r.splice(...o), new nn(r);
  }
  slice(o, r) {
    const c = new nn();
    for (const f of Rt(this, ot).slice(o, r))
      c.set(f, this.get(f));
    return c;
  }
  every(o, r) {
    let c = 0;
    for (const f of this) {
      if (!Reflect.apply(o, r, [f, c, this]))
        return !1;
      c++;
    }
    return !0;
  }
  some(o, r) {
    let c = 0;
    for (const f of this) {
      if (Reflect.apply(o, r, [f, c, this]))
        return !0;
      c++;
    }
    return !1;
  }
}, ot = new WeakMap(), mt(nn, "OrderedDict"), nn);
function ku(n, a) {
  if ("at" in Array.prototype)
    return Array.prototype.at.call(n, a);
  const o = Zx(n, a);
  return o === -1 ? void 0 : n[o];
}
mt(ku, "at");
function Zx(n, a) {
  const o = n.length, r = Tp(a), c = r >= 0 ? r : o + r;
  return c < 0 || c >= o ? -1 : c;
}
mt(Zx, "toSafeIndex");
function Tp(n) {
  return n !== n || n === 0 ? 0 : Math.trunc(n);
}
mt(Tp, "toSafeInteger");
// @__NO_SIDE_EFFECTS__
function yT(n) {
  const a = n + "CollectionProvider", [o, r] = /* @__PURE__ */ ri(a), [c, f] = o(a);
  c.displayName = n + "CollectionStableContextProvider";
  const [d, p] = o(a);
  d.displayName = n + "CollectionStatefulContextProvider";
  const h = /* @__PURE__ */ mt(({ state: H, ...V }) => H ? /* @__PURE__ */ m.jsx(C, { ...V, state: H }) : /* @__PURE__ */ m.jsx(y, { ...V }), "CollectionProvider");
  h.displayName = a;
  const y = /* @__PURE__ */ mt((H) => {
    const V = I();
    return /* @__PURE__ */ m.jsx(C, { ...H, state: V });
  }, "CollectionInit");
  y.displayName = n + "CollectionInit";
  const C = /* @__PURE__ */ mt((H) => {
    const { scope: V, children: G, state: W } = H, te = x.useRef(null), [le, se] = x.useState(
      null
    ), ge = Je(te, se), [me, ye] = W, Y = x.useRef(
      new Iu()
    ), ae = x.useCallback(() => {
      const K = Y.current;
      return Wx(K) || K.sort(Yu), K;
    }, []);
    return x.useEffect(() => {
      if (!le)
        return;
      const K = eb(() => {
        ye((ce) => {
          const ne = ce.toSorted(Yu);
          return ne.some(([De], Ne) => ce.keyAt(Ne) !== De) ? ne : ce;
        });
      });
      return K.observe(le, {
        childList: !0,
        subtree: !0
      }), () => {
        K.disconnect();
      };
    }, [le, ye]), /* @__PURE__ */ m.jsx(
      c,
      {
        scope: V,
        collectionElementRef: ge,
        collectionElementRefObject: te,
        getCollection: ae,
        setCollection: ye,
        registryRef: Y,
        children: /* @__PURE__ */ m.jsx(
          d,
          {
            scope: V,
            collectionElement: le,
            collection: me,
            children: G
          }
        )
      }
    );
  }, "CollectionProviderImpl");
  C.displayName = n + "CollectionProviderImpl";
  const v = n + "CollectionSlot", b = /* @__PURE__ */ Sl(v), w = x.forwardRef(
    (H, V) => {
      const { scope: G, children: W } = H, te = f(v, G), le = Je(V, te.collectionElementRef);
      return /* @__PURE__ */ m.jsx(b, { ref: le, children: W });
    }
  );
  w.displayName = v;
  const _ = n + "CollectionItemSlot", E = "data-radix-collection-item", R = /* @__PURE__ */ Sl(_), O = x.forwardRef(
    (H, V) => {
      const { scope: G, children: W, ...te } = H, le = x.useRef(null), se = f(_, G), { setCollection: ge, registryRef: me } = se, ye = x.useRef(te);
      Kx(ye.current, te) || (ye.current = te);
      const Y = ye.current, ae = x.useCallback(
        (ne) => {
          const Se = me.current;
          ne ? Se.set(ne, {
            ...ye.current,
            element: ne
          }) : le.current && Se.delete(le.current);
        },
        [me]
      ), K = Je(V, ae, le);
      rt(() => {
        const ne = le.current, Se = me.current;
        ne && Se.has(ne) && Se.set(ne, { ...Y, element: ne });
      }, [Y, me]);
      const ce = x.useRef(null);
      return x.useEffect(() => {
        const ne = le.current, Se = ce.current;
        ((Se == null ? void 0 : Se.element) ?? null) === ne && (!ne || (Se == null ? void 0 : Se.itemData) === Y) || (ce.current = ne ? { element: ne, itemData: Y } : null, ge((De) => {
          const Ne = new Iu(De);
          return Se && Se.element !== ne && Ne.delete(Se.element), ne && Ne.set(ne, { ...Y, element: ne }), Ne.sort(Yu);
        }));
      }), x.useEffect(() => () => {
        const ne = ce.current;
        ce.current = null, ne && ge((Se) => {
          if (!Se.has(ne.element))
            return Se;
          const De = new Iu(Se);
          return De.delete(ne.element), De;
        });
      }, [ge]), /* @__PURE__ */ m.jsx(R, { [E]: "", ref: K, children: W });
    }
  );
  O.displayName = _;
  function I() {
    return x.useState(new Iu());
  }
  mt(I, "useInitCollection");
  function N(H) {
    const { collection: V } = p(n + "CollectionConsumer", H);
    return V;
  }
  mt(N, "useCollection");
  function j(H) {
    const { getCollection: V } = f(n + "CollectionConsumer", H);
    return V;
  }
  return mt(j, "useGetCollection"), [
    { Provider: h, Slot: w, ItemSlot: O },
    {
      createCollectionScope: r,
      useCollection: N,
      useGetCollection: j,
      useInitCollection: I
    }
  ];
}
mt(yT, "createCollection");
function Kx(n, a) {
  if (n === a) return !0;
  if (typeof n != "object" || typeof a != "object" || n == null || a == null) return !1;
  const o = Object.keys(n), r = Object.keys(a);
  if (o.length !== r.length) return !1;
  for (const c of o)
    if (!Object.prototype.hasOwnProperty.call(a, c) || n[c] !== a[c]) return !1;
  return !0;
}
mt(Kx, "shallowEqual");
function Jx(n, a) {
  return !!(a.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_PRECEDING);
}
mt(Jx, "isElementPreceding");
function Wx(n) {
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
mt(Wx, "isInDocumentOrder");
function Yu(n, a) {
  return !n[1].element || !a[1].element ? 0 : Jx(n[1].element, a[1].element) ? -1 : 1;
}
mt(Yu, "sortByDocumentPosition");
function eb(n) {
  return new MutationObserver((o) => {
    for (const r of o)
      if (r.type === "childList") {
        n();
        return;
      }
  });
}
mt(eb, "getChildListObserver");
var xT = Object.defineProperty, bT = (n, a) => xT(n, "name", { value: a, configurable: !0 }), ST = {
  LTR: "ltr"
}, CT = x.createContext(void 0);
function tb(n) {
  const a = x.useContext(CT);
  return n || a || ST.LTR;
}
bT(tb, "useDirection");
var wT = Object.freeze({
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
}), _T = Object.defineProperty, nb = (n, a) => _T(n, "name", { value: a, configurable: !0 });
function ET(n, a) {
  return n.width === a.width && n.height === a.height && n.top === a.top && n.right === a.right && n.bottom === a.bottom && n.left === a.left;
}
nb(ET, "rectEquals");
function kd(n, [a, o]) {
  return Math.min(o, Math.max(a, n));
}
nb(kd, "clamp");
var RT = Object.defineProperty, Xe = (n, a) => RT(n, "name", { value: a, configurable: !0 }), Xy = {
  ItemAligned: "item-aligned",
  Popper: "popper"
}, TT = {
  RTL: "rtl"
}, OT = [" ", "Enter", "ArrowUp", "ArrowDown"], AT = [" ", "Enter"], Ba = "Select", [ms, Op, DT] = /* @__PURE__ */ Qx(Ba), [qi, I2] = /* @__PURE__ */ ri(Ba, [
  DT,
  ps
]), Ap = ps(), [MT, si] = qi(Ba), [jT, NT] = qi(Ba);
function lb(n) {
  const {
    __scopeSelect: a,
    children: o,
    open: r,
    defaultOpen: c,
    onOpenChange: f,
    value: d,
    defaultValue: p,
    onValueChange: h,
    dir: y,
    name: C,
    autoComplete: v,
    disabled: b,
    required: w,
    form: _,
    // @ts-expect-error internal render prop used by `Select` to compose its default parts
    internal_do_not_use_render: E
  } = n, R = Ap(a), [O, I] = x.useState(null), [N, j] = x.useState(null), [A, H] = x.useState(!1), V = tb(y), [G, W] = Pa({
    prop: r,
    defaultProp: c ?? !1,
    onChange: f,
    caller: Ba
  }), [te, le] = Pa({
    prop: d,
    defaultProp: p,
    onChange: h,
    caller: Ba
  }), se = x.useRef(null), ge = x.useRef(!1), [me, ye] = x.useState(null), Y = /* @__PURE__ */ Xe((ue) => {
    ye({
      value: ue,
      hasConsumerStoppedPropagation: ge.current
    }), le(ue);
  }, "handleUserSelect"), ae = x.useRef(te);
  x.useEffect(() => {
    const ue = _ ? O == null ? void 0 : O.ownerDocument.getElementById(_) : O == null ? void 0 : O.form;
    if (ue instanceof HTMLFormElement) {
      const re = /* @__PURE__ */ Xe(() => le(ae.current), "reset");
      return ue.addEventListener("reset", re), () => ue.removeEventListener("reset", re);
    }
  }, [_, O, le]);
  const K = O ? !!_ || !!O.closest("form") : !0, [ce, ne] = x.useState(/* @__PURE__ */ new Set()), Se = vl(), De = Array.from(ce).map((ue) => ue.props.value).join(";"), Ne = x.useCallback((ue) => {
    ne((re) => new Set(re).add(ue));
  }, []), M = x.useCallback((ue) => {
    ne((re) => {
      const k = new Set(re);
      return k.delete(ue), k;
    });
  }, []), $ = {
    required: w,
    trigger: O,
    onTriggerChange: I,
    valueNode: N,
    onValueNodeChange: j,
    valueNodeHasChildren: A,
    onValueNodeHasChildrenChange: H,
    contentId: Se,
    value: te,
    onValueChange: le,
    hasConsumerStoppedPropagationRef: ge,
    userSelection: me,
    onUserSelect: Y,
    open: G,
    onOpenChange: W,
    dir: V,
    triggerPointerDownPosRef: se,
    disabled: b,
    name: C,
    autoComplete: v,
    form: _,
    nativeOptions: ce,
    nativeSelectKey: De,
    isFormControl: K
  };
  return /* @__PURE__ */ m.jsx(Px, { ...R, children: /* @__PURE__ */ m.jsx(MT, { scope: a, ...$, children: /* @__PURE__ */ m.jsx(ms.Provider, { scope: a, children: /* @__PURE__ */ m.jsx(
    jT,
    {
      scope: a,
      onNativeOptionAdd: Ne,
      onNativeOptionRemove: M,
      children: ob(E) ? E($) : o
    }
  ) }) }) });
}
Xe(lb, "SelectProvider");
var zT = /* @__PURE__ */ Xe((n) => {
  const { __scopeSelect: a, children: o, ...r } = n;
  return /* @__PURE__ */ m.jsx(
    lb,
    {
      __scopeSelect: a,
      ...r,
      internal_do_not_use_render: ({ isFormControl: c }) => /* @__PURE__ */ m.jsxs(m.Fragment, { children: [
        o,
        c ? /* @__PURE__ */ m.jsx(
          a2,
          {
            __scopeSelect: a
          }
        ) : null
      ] })
    }
  );
}, "Select"), UT = "SelectTrigger", LT = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ Xe(function(a, o) {
    const { __scopeSelect: r, disabled: c = !1, ...f } = a, d = Ap(r), p = si(UT, r), h = p.disabled || c, y = Je(o, p.onTriggerChange), C = Op(r), v = x.useRef("touch"), [b, w, _] = Dp((R) => {
      const O = C().filter((j) => !j.disabled), I = O.find((j) => j.value === p.value), N = Mp(O, R, I);
      N !== void 0 && p.onUserSelect(N.value);
    }), E = /* @__PURE__ */ Xe((R) => {
      h || (p.onOpenChange(!0), _()), R && (p.triggerPointerDownPosRef.current = {
        x: Math.round(R.pageX),
        y: Math.round(R.pageY)
      });
    }, "handleOpen");
    return /* @__PURE__ */ m.jsx(Bx, { asChild: !0, ...d, children: /* @__PURE__ */ m.jsx(
      it.button,
      {
        type: "button",
        role: "combobox",
        "aria-controls": p.open ? p.contentId : void 0,
        "aria-expanded": p.open,
        "aria-required": p.required,
        "aria-autocomplete": "none",
        dir: p.dir,
        "data-state": p.open ? "open" : "closed",
        disabled: h,
        "data-disabled": h ? "" : void 0,
        "data-placeholder": tr(p.value) ? "" : void 0,
        ...f,
        ref: y,
        onClick: Fe(f.onClick, (R) => {
          R.currentTarget.focus(), v.current !== "mouse" && E(R);
        }),
        onPointerDown: Fe(f.onPointerDown, (R) => {
          v.current = R.pointerType;
          const O = R.target;
          O.hasPointerCapture(R.pointerId) && O.releasePointerCapture(R.pointerId), R.button === 0 && R.ctrlKey === !1 && R.pointerType === "mouse" && (E(R), R.preventDefault());
        }),
        onKeyDown: Fe(f.onKeyDown, (R) => {
          const O = b.current !== "";
          !(R.ctrlKey || R.altKey || R.metaKey) && R.key.length === 1 && (p.hasConsumerStoppedPropagationRef.current = R.isPropagationStopped(), w(R.key)), !(O && R.key === " ") && OT.includes(R.key) && (E(), R.preventDefault());
        })
      }
    ) });
  }, "SelectTrigger")
), HT = "SelectValue", IT = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ Xe(function(a, o) {
    const { __scopeSelect: r, className: c, style: f, children: d, placeholder: p = "", ...h } = a, y = si(HT, r), { onValueNodeHasChildrenChange: C } = y, v = d !== void 0, b = Je(o, y.onValueNodeChange);
    rt(() => {
      C(v);
    }, [C, v]);
    const w = tr(y.value);
    return /* @__PURE__ */ m.jsx(
      it.span,
      {
        ...h,
        asChild: w ? !1 : h.asChild,
        ref: b,
        style: { pointerEvents: "none" },
        children: /* @__PURE__ */ m.jsx(x.Fragment, { children: w ? p : d }, w ? "placeholder" : "value")
      }
    );
  }, "SelectValue")
), VT = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ Xe(function(a, o) {
    const { __scopeSelect: r, children: c, ...f } = a;
    return /* @__PURE__ */ m.jsx(it.span, { "aria-hidden": !0, ...f, ref: o, children: c || "▼" });
  }, "SelectIcon")
), PT = "SelectPortal", [BT, qT] = qi(PT, {
  forceMount: void 0
}), GT = /* @__PURE__ */ Xe((n) => {
  const { __scopeSelect: a, forceMount: o, ...r } = n;
  return /* @__PURE__ */ m.jsx(BT, { scope: n.__scopeSelect, forceMount: o, children: /* @__PURE__ */ m.jsx(dp, { asChild: !0, ...r }) });
}, "SelectPortal"), Ii = "SelectContent", kT = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ Xe(function(a, o) {
    const r = qT(Ii, a.__scopeSelect), { forceMount: c = r.forceMount, ...f } = a, d = si(Ii, a.__scopeSelect), [p, h] = x.useState();
    return rt(() => {
      h(new DocumentFragment());
    }, []), /* @__PURE__ */ m.jsx(Bi, { present: c || d.open, children: ({ present: y }) => y ? /* @__PURE__ */ m.jsx(XT, { ...f, ref: o }) : /* @__PURE__ */ m.jsx(YT, { ...f, fragment: p }) });
  }, "SelectContent")
), YT = /* @__PURE__ */ x.forwardRef(/* @__PURE__ */ Xe(function(a, o) {
  const { __scopeSelect: r, children: c, fragment: f } = a;
  return f ? Ga.createPortal(
    /* @__PURE__ */ m.jsx(ib, { scope: r, children: /* @__PURE__ */ m.jsx(ms.Slot, { scope: r, children: /* @__PURE__ */ m.jsx("div", { ref: o, children: c }) }) }),
    f
  ) : null;
}, "SelectContentFragment")), On = 10, [ib, hs] = qi(Ii), FT = /* @__PURE__ */ Sl("SelectContent.RemoveScroll"), XT = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Xe(function(a, o) {
    const { __scopeSelect: r } = a, {
      position: c = Xy.ItemAligned,
      onCloseAutoFocus: f,
      onEscapeKeyDown: d,
      onPointerDownOutside: p,
      //
      // PopperContent props
      side: h,
      sideOffset: y,
      align: C,
      alignOffset: v,
      arrowPadding: b,
      collisionBoundary: w,
      collisionPadding: _,
      sticky: E,
      hideWhenDetached: R,
      avoidCollisions: O,
      //
      ...I
    } = a, N = si(Ii, r), [j, A] = x.useState(null), [H, V] = x.useState(null), G = Je(o, A), [W, te] = x.useState(null), [le, se] = x.useState(
      null
    ), ge = Op(r), [me, ye] = x.useState(!1), Y = x.useRef(!1), ae = x.useRef(!1), K = x.useRef(!1);
    x.useEffect(() => {
      if (j) {
        const Z = j.ownerDocument;
        return er(/* @__PURE__ */ new Set([j]), Z.body);
      }
    }, [j]), Wo();
    const ce = x.useCallback(
      (Z) => {
        const [J, ...ie] = ge().map((Ce) => Ce.ref.current), [xe] = ie.slice(-1), Re = document.activeElement;
        for (const Ce of Z)
          if (Ce === Re || (Ce == null || Ce.scrollIntoView({ block: "nearest" }), Ce === J && H && (H.scrollTop = 0), Ce === xe && H && (H.scrollTop = H.scrollHeight), Ce == null || Ce.focus(), document.activeElement !== Re)) return;
      },
      [ge, H]
    ), ne = x.useCallback(
      () => ce([W, j]),
      [ce, W, j]
    );
    x.useEffect(() => {
      me && ne();
    }, [me, ne]);
    const { onOpenChange: Se, triggerPointerDownPosRef: De } = N;
    x.useEffect(() => {
      if (j) {
        let Z = { x: 0, y: 0 };
        const J = /* @__PURE__ */ Xe((xe) => {
          var Re, Ce;
          Z = {
            x: Math.abs(Math.round(xe.pageX) - (((Re = De.current) == null ? void 0 : Re.x) ?? 0)),
            y: Math.abs(Math.round(xe.pageY) - (((Ce = De.current) == null ? void 0 : Ce.y) ?? 0))
          };
        }, "handlePointerMove"), ie = /* @__PURE__ */ Xe((xe) => {
          Z.x <= 10 && Z.y <= 10 ? xe.preventDefault() : xe.composedPath().includes(j) || Se(!1), document.removeEventListener("pointermove", J), De.current = null;
        }, "handlePointerUp");
        return De.current !== null && (document.addEventListener("pointermove", J), document.addEventListener("pointerup", ie, { capture: !0, once: !0 })), () => {
          document.removeEventListener("pointermove", J), document.removeEventListener("pointerup", ie, { capture: !0 });
        };
      }
    }, [j, Se, De]), x.useEffect(() => {
      const Z = /* @__PURE__ */ Xe(() => Se(!1), "close");
      return window.addEventListener("blur", Z), window.addEventListener("resize", Z), () => {
        window.removeEventListener("blur", Z), window.removeEventListener("resize", Z);
      };
    }, [Se]);
    const [Ne, M] = Dp((Z) => {
      const J = ge().filter((Re) => !Re.disabled), ie = J.find((Re) => Re.ref.current === document.activeElement), xe = Mp(J, Z, ie);
      xe && setTimeout(() => {
        var Re;
        return (Re = xe.ref.current) == null ? void 0 : Re.focus();
      });
    }), $ = x.useCallback(
      (Z, J, ie) => {
        const xe = !ae.current;
        xe && (ae.current = !0);
        const Re = !Y.current && !ie;
        N.value !== void 0 && N.value === J || Re ? (te(Z), Re && (Y.current = !0)) : xe && te(Z);
      },
      [N.value]
    ), ue = x.useCallback(() => j == null ? void 0 : j.focus(), [j]), re = x.useCallback(
      (Z, J, ie) => {
        if (!Z) return;
        const xe = !K.current;
        xe && (K.current = !0);
        const Re = !Y.current && !ie;
        (N.value !== void 0 && N.value === J || Re || xe) && se(Z);
      },
      [N.value]
    ), k = c === Xy.Popper ? $y : $T, ee = k === $y ? {
      side: h,
      sideOffset: y,
      align: C,
      alignOffset: v,
      arrowPadding: b,
      collisionBoundary: w,
      collisionPadding: _,
      sticky: E,
      hideWhenDetached: R,
      avoidCollisions: O
    } : {};
    return /* @__PURE__ */ m.jsx(
      ib,
      {
        scope: r,
        content: j,
        viewport: H,
        onViewportChange: V,
        itemRefCallback: $,
        selectedItem: W,
        onItemLeave: ue,
        itemTextRefCallback: re,
        focusSelectedItem: ne,
        selectedItemText: le,
        position: c,
        isPositioned: me,
        searchRef: Ne,
        children: /* @__PURE__ */ m.jsx(os, { as: FT, allowPinchZoom: !0, children: /* @__PURE__ */ m.jsx(
          up,
          {
            asChild: !0,
            trapped: N.open,
            onMountAutoFocus: (Z) => {
              Z.preventDefault();
            },
            onUnmountAutoFocus: Fe(f, (Z) => {
              var J;
              (J = N.trigger) == null || J.focus({ preventScroll: !0 }), Z.preventDefault();
            }),
            children: /* @__PURE__ */ m.jsx(
              op,
              {
                asChild: !0,
                disableOutsidePointerEvents: !0,
                onEscapeKeyDown: d,
                onPointerDownOutside: p,
                onFocusOutside: (Z) => Z.preventDefault(),
                onDismiss: () => N.onOpenChange(!1),
                children: /* @__PURE__ */ m.jsx(
                  k,
                  {
                    role: "listbox",
                    id: N.contentId,
                    "data-state": N.open ? "open" : "closed",
                    dir: N.dir,
                    onContextMenu: (Z) => Z.preventDefault(),
                    ...I,
                    ...ee,
                    onPlaced: () => ye(!0),
                    ref: G,
                    style: {
                      // flex layout so we can place the scroll buttons properly
                      display: "flex",
                      flexDirection: "column",
                      // reset the outline by default as the content MAY get focused
                      outline: "none",
                      ...I.style
                    },
                    onKeyDown: Fe(I.onKeyDown, (Z) => {
                      const J = Z.ctrlKey || Z.altKey || Z.metaKey;
                      if (Z.key === "Tab" && Z.preventDefault(), !J && Z.key.length === 1 && M(Z.key), ["ArrowUp", "ArrowDown", "Home", "End"].includes(Z.key)) {
                        let xe = ge().filter((Re) => !Re.disabled).map((Re) => Re.ref.current);
                        if (["ArrowUp", "End"].includes(Z.key) && (xe = xe.slice().reverse()), ["ArrowUp", "ArrowDown"].includes(Z.key)) {
                          const Re = Z.target, Ce = xe.indexOf(Re);
                          xe = xe.slice(Ce + 1);
                        }
                        setTimeout(() => ce(xe)), Z.preventDefault();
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
), $T = /* @__PURE__ */ x.forwardRef(/* @__PURE__ */ Xe(function(a, o) {
  const { __scopeSelect: r, onPlaced: c, ...f } = a, d = si(Ii, r), p = hs(Ii, r), [h, y] = x.useState(null), [C, v] = x.useState(null), b = Je(o, v), w = Op(r), _ = x.useRef(!1), E = x.useRef(!0), { viewport: R, selectedItem: O, selectedItemText: I, focusSelectedItem: N } = p, j = x.useCallback(() => {
    if (d.trigger && d.valueNode && h && C && R && O && I) {
      const G = d.trigger.getBoundingClientRect(), W = C.getBoundingClientRect(), te = d.valueNode.getBoundingClientRect(), le = I.getBoundingClientRect();
      if (d.dir !== TT.RTL) {
        const ie = le.left - W.left, xe = te.left - ie, Re = G.left - xe, Ce = G.width + Re, We = Math.max(Ce, W.width), qe = window.innerWidth - On, pe = kd(xe, [
          On,
          // Prevents the content from going off the starting edge of the
          // viewport. It may still go off the ending edge, but this can be
          // controlled by the user since they may want to manage overflow in a
          // specific way.
          // https://github.com/radix-ui/primitives/issues/2049
          Math.max(On, qe - We)
        ]);
        h.style.minWidth = Ce + "px", h.style.left = pe + "px";
      } else {
        const ie = W.right - le.right, xe = window.innerWidth - te.right - ie, Re = window.innerWidth - G.right - xe, Ce = G.width + Re, We = Math.max(Ce, W.width), qe = window.innerWidth - On, pe = kd(xe, [
          On,
          Math.max(On, qe - We)
        ]);
        h.style.minWidth = Ce + "px", h.style.right = pe + "px";
      }
      const se = w(), ge = window.innerHeight - On * 2, me = R.scrollHeight, ye = window.getComputedStyle(C), Y = parseInt(ye.borderTopWidth, 10), ae = parseInt(ye.paddingTop, 10), K = parseInt(ye.borderBottomWidth, 10), ce = parseInt(ye.paddingBottom, 10), ne = Y + ae + me + ce + K, Se = Math.min(O.offsetHeight * 5, ne), De = window.getComputedStyle(R), Ne = parseInt(De.paddingTop, 10), M = parseInt(De.paddingBottom, 10), $ = G.top + G.height / 2 - On, ue = ge - $, re = O.offsetHeight / 2, k = O.offsetTop + re, ee = Y + ae + k, Z = ne - ee;
      if (ee <= $) {
        const ie = se.length > 0 && O === se[se.length - 1].ref.current;
        h.style.bottom = "0px";
        const xe = C.clientHeight - R.offsetTop - R.offsetHeight, Re = Math.max(
          ue,
          re + // viewport might have padding bottom, include it to avoid a scrollable viewport
          (ie ? M : 0) + xe + K
        ), Ce = ee + Re;
        h.style.height = Ce + "px";
      } else {
        const ie = se.length > 0 && O === se[0].ref.current;
        h.style.top = "0px";
        const Re = Math.max(
          $,
          Y + R.offsetTop + // viewport might have padding top, include it to avoid a scrollable viewport
          (ie ? Ne : 0) + re
        ) + Z;
        h.style.height = Re + "px", R.scrollTop = ee - $ + R.offsetTop;
      }
      h.style.margin = `${On}px 0`, h.style.minHeight = Se + "px", h.style.maxHeight = ge + "px", c == null || c(), requestAnimationFrame(() => _.current = !0);
    }
  }, [
    w,
    d.trigger,
    d.valueNode,
    h,
    C,
    R,
    O,
    I,
    d.dir,
    c
  ]);
  rt(() => j(), [j]);
  const [A, H] = x.useState();
  rt(() => {
    C && H(window.getComputedStyle(C).zIndex);
  }, [C]);
  const V = x.useCallback(
    (G) => {
      G && E.current === !0 && (j(), N == null || N(), E.current = !1);
    },
    [j, N]
  );
  return /* @__PURE__ */ m.jsx(
    QT,
    {
      scope: r,
      contentWrapper: h,
      shouldExpandOnScrollRef: _,
      onScrollButtonChange: V,
      children: /* @__PURE__ */ m.jsx(
        "div",
        {
          ref: y,
          style: {
            display: "flex",
            flexDirection: "column",
            position: "fixed",
            zIndex: A
          },
          children: /* @__PURE__ */ m.jsx(
            it.div,
            {
              ...f,
              ref: b,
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
}, "SelectItemAlignedPosition")), $y = /* @__PURE__ */ x.forwardRef(/* @__PURE__ */ Xe(function(a, o) {
  const {
    __scopeSelect: r,
    align: c = "start",
    collisionPadding: f = On,
    ...d
  } = a, p = Ap(r);
  return /* @__PURE__ */ m.jsx(
    Gx,
    {
      ...p,
      ...d,
      ref: o,
      align: c,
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
}, "SelectPopperPosition")), [QT, ZT] = qi(Ii, {}), Qy = "SelectViewport", KT = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ Xe(function(a, o) {
    const { __scopeSelect: r, nonce: c, ...f } = a, d = hs(Qy, r), p = ZT(Qy, r), h = Je(o, d.onViewportChange), y = x.useRef(0);
    return /* @__PURE__ */ m.jsxs(m.Fragment, { children: [
      /* @__PURE__ */ m.jsx(
        "style",
        {
          dangerouslySetInnerHTML: {
            __html: "[data-radix-select-viewport]{scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;}[data-radix-select-viewport]::-webkit-scrollbar{display:none}"
          },
          nonce: c
        }
      ),
      /* @__PURE__ */ m.jsx(ms.Slot, { scope: r, children: /* @__PURE__ */ m.jsx(
        it.div,
        {
          "data-radix-select-viewport": "",
          role: "presentation",
          ...f,
          ref: h,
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
          onScroll: Fe(f.onScroll, (C) => {
            const v = C.currentTarget, { contentWrapper: b, shouldExpandOnScrollRef: w } = p;
            if (w != null && w.current && b) {
              const _ = Math.abs(y.current - v.scrollTop);
              if (_ > 0) {
                const E = window.innerHeight - On * 2, R = parseFloat(b.style.minHeight), O = parseFloat(b.style.height), I = Math.max(R, O);
                if (I < E) {
                  const N = I + _, j = Math.min(E, N), A = N - j;
                  b.style.height = j + "px", b.style.bottom === "0px" && (v.scrollTop = A > 0 ? A : 0, b.style.justifyContent = "flex-end");
                }
              }
            }
            y.current = v.scrollTop;
          })
        }
      ) })
    ] });
  }, "SelectViewport")
), JT = "SelectGroup", [V2, P2] = qi(JT), Yd = "SelectItem", [WT, ab] = qi(Yd), e2 = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ Xe(function(a, o) {
    const {
      __scopeSelect: r,
      value: c,
      disabled: f = !1,
      textValue: d,
      ...p
    } = a, h = si(Yd, r), y = hs(Yd, r), C = h.value === c, [v, b] = x.useState(d ?? ""), [w, _] = x.useState(!1), E = Fn(
      (j) => {
        var A;
        return (A = y.itemRefCallback) == null ? void 0 : A.call(y, j, c, f);
      }
    ), R = Je(o, E), O = vl(), I = x.useRef("touch");
    function N(j) {
      h.hasConsumerStoppedPropagationRef.current = j.isPropagationStopped(), h.onUserSelect(c), h.onOpenChange(!1);
    }
    return Xe(N, "handleSelect"), /* @__PURE__ */ m.jsx(
      WT,
      {
        scope: r,
        value: c,
        disabled: f,
        textId: O,
        isSelected: C,
        onItemTextChange: x.useCallback((j) => {
          b((A) => A || ((j == null ? void 0 : j.textContent) ?? "").trim());
        }, []),
        children: /* @__PURE__ */ m.jsx(
          ms.ItemSlot,
          {
            scope: r,
            value: c,
            disabled: f,
            textValue: v,
            children: /* @__PURE__ */ m.jsx(
              it.div,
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
                onFocus: Fe(p.onFocus, () => _(!0)),
                onBlur: Fe(p.onBlur, () => _(!1)),
                onClick: Fe(p.onClick, (j) => {
                  f || I.current !== "mouse" && N(j);
                }),
                onPointerUp: Fe(p.onPointerUp, (j) => {
                  f || I.current === "mouse" && N(j);
                }),
                onPointerDown: Fe(p.onPointerDown, (j) => {
                  I.current = j.pointerType;
                }),
                onPointerMove: Fe(p.onPointerMove, (j) => {
                  var A;
                  I.current = j.pointerType, f ? (A = y.onItemLeave) == null || A.call(y) : I.current === "mouse" && j.currentTarget.focus({ preventScroll: !0 });
                }),
                onPointerLeave: Fe(p.onPointerLeave, (j) => {
                  var A;
                  j.currentTarget === document.activeElement && ((A = y.onItemLeave) == null || A.call(y));
                }),
                onKeyDown: Fe(p.onKeyDown, (j) => {
                  var H;
                  f || j.target !== j.currentTarget || ((H = y.searchRef) == null ? void 0 : H.current) !== "" && j.key === " " || (AT.includes(j.key) && N(j), j.key === " " && j.preventDefault());
                })
              }
            )
          }
        )
      }
    );
  }, "SelectItem")
), Vu = "SelectItemText", t2 = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ Xe(function(a, o) {
    const { __scopeSelect: r, className: c, style: f, ...d } = a, p = si(Vu, r), h = hs(Vu, r), y = ab(Vu, r), C = NT(Vu, r), [v, b] = x.useState(null), w = Fn(
      (N) => {
        var j;
        return (j = h.itemTextRefCallback) == null ? void 0 : j.call(h, N, y.value, y.disabled);
      }
    ), _ = Je(
      o,
      b,
      y.onItemTextChange,
      w
    ), E = v == null ? void 0 : v.textContent, R = x.useMemo(
      () => /* @__PURE__ */ m.jsx("option", { value: y.value, disabled: y.disabled, children: E }, y.value),
      [y.disabled, y.value, E]
    ), { onNativeOptionAdd: O, onNativeOptionRemove: I } = C;
    return rt(() => (O(R), () => I(R)), [O, I, R]), /* @__PURE__ */ m.jsxs(m.Fragment, { children: [
      /* @__PURE__ */ m.jsx(it.span, { id: y.textId, ...d, ref: _ }),
      y.isSelected && p.valueNode && !p.valueNodeHasChildren && !tr(p.value) ? Ga.createPortal(d.children, p.valueNode) : null
    ] });
  }, "SelectItemText")
), n2 = "SelectItemIndicator", l2 = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Xe(function(a, o) {
    const { __scopeSelect: r, ...c } = a;
    return ab(n2, r).isSelected ? /* @__PURE__ */ m.jsx(it.span, { "aria-hidden": !0, ...c, ref: o }) : null;
  }, "SelectItemIndicator")
), i2 = "SelectBubbleInput", a2 = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Xe(function({ __scopeSelect: a, ...o }, r) {
    const c = si(i2, a), { value: f, onValueChange: d, required: p, disabled: h, name: y, autoComplete: C, form: v, userSelection: b } = c, { nativeOptions: w, nativeSelectKey: _ } = c, E = x.useRef(null), R = Je(r, E), O = f ?? "", I = x.useRef(O), N = x.useRef(b), j = x.useRef(!1), A = Array.from(w).some(
      (H) => (H.props.value ?? "") === ""
    );
    return x.useEffect(() => {
      const H = E.current;
      if (!H) return;
      const V = window.HTMLSelectElement.prototype, W = Object.getOwnPropertyDescriptor(
        V,
        "value"
      ).set, te = b !== null && b !== N.current;
      N.current = b;
      const le = I.current !== O;
      I.current = O;
      const se = te && le;
      if (te && !le && b.value !== O && !b.hasConsumerStoppedPropagation && W) {
        j.current = !0;
        try {
          W.call(H, b.value), H.dispatchEvent(new Event("change", { bubbles: !0 }));
        } finally {
          j.current = !1, W.call(H, O);
        }
        return;
      }
      const ge = se && !b.hasConsumerStoppedPropagation;
      if (le && W) {
        const me = new Event("change", { bubbles: ge });
        W.call(H, O), H.dispatchEvent(me);
      }
    }, [O, b]), /* @__PURE__ */ m.jsxs(
      it.select,
      {
        "aria-hidden": !0,
        required: p,
        tabIndex: -1,
        name: y,
        autoComplete: C,
        disabled: h,
        form: v,
        onChange: (H) => {
          j.current || d(H.target.value);
        },
        ...o,
        style: { ...wT, ...o.style },
        ref: R,
        defaultValue: O,
        children: [
          tr(f) && !A ? /* @__PURE__ */ m.jsx("option", { value: "" }) : null,
          Array.from(w)
        ]
      },
      _
    );
  }, "SelectBubbleInput")
);
function ob(n) {
  return typeof n == "function";
}
Xe(ob, "isFunction");
function tr(n) {
  return n === "" || n === void 0;
}
Xe(tr, "shouldShowPlaceholder");
function Dp(n) {
  const a = Fn(n), o = x.useRef(""), r = x.useRef(0), c = x.useCallback(
    (d) => {
      const p = o.current + d;
      a(p);
      function h(y) {
        o.current = y, window.clearTimeout(r.current), y !== "" && (r.current = window.setTimeout(() => h(""), 1e3));
      }
      Xe(h, "updateSearch"), h(p);
    },
    [a]
  ), f = x.useCallback(() => {
    o.current = "", window.clearTimeout(r.current);
  }, []);
  return x.useEffect(() => () => window.clearTimeout(r.current), []), [o, c, f];
}
Xe(Dp, "useTypeaheadSearch");
function Mp(n, a, o) {
  const c = a.length > 1 && Array.from(a).every((y) => y === a[0]) ? a[0] : a, f = o ? n.indexOf(o) : -1;
  let d = rb(n, Math.max(f, 0));
  c.length === 1 && (d = d.filter((y) => y !== o));
  const h = d.find(
    (y) => y.textValue.toLowerCase().startsWith(c.toLowerCase())
  );
  return h !== o ? h : void 0;
}
Xe(Mp, "findNextItem");
function rb(n, a) {
  return n.map((o, r) => n[(a + r) % n.length]);
}
Xe(rb, "wrapArray");
const jp = "__praxis_empty__";
function o2(n) {
  return null;
}
function Sd(n) {
  if (n === void 0) return;
  const a = Array.isArray(n) ? String(n[0] ?? "") : String(n);
  return a === "" ? jp : a;
}
function r2(n) {
  return n === jp ? "" : n;
}
function ub(n, a) {
  if (n && n.length > 0)
    return n.map((r) => ({
      value: String(r.value),
      label: r.label,
      disabled: r.disabled
    }));
  const o = [];
  return Ui.Children.forEach(a, (r) => {
    if (Ui.isValidElement(r)) {
      if (r.type === Ui.Fragment) {
        const c = r.props;
        o.push(...ub(void 0, c.children));
        return;
      }
      if (r.type === "option" || r.type === o2) {
        const c = r.props, f = c.value !== void 0 ? String(c.value) : typeof c.children == "string" || typeof c.children == "number" ? String(c.children) : "";
        o.push({
          value: f,
          label: c.children ?? f,
          disabled: c.disabled
        });
      }
    }
  }), o;
}
const Ie = Ui.forwardRef(
  function({ className: a = "", variant: o = "secondary", ...r }, c) {
    return /* @__PURE__ */ m.jsx("button", { ref: c, className: `pu-button pu-button--${o} ${a}`.trim(), ...r });
  }
);
function vn({
  className: n = "",
  value: a,
  defaultValue: o,
  onChange: r,
  onValueChange: c,
  disabled: f,
  required: d,
  name: p,
  id: h,
  placeholder: y,
  options: C,
  children: v,
  "aria-label": b,
  "aria-labelledby": w,
  "aria-describedby": _,
  "aria-invalid": E,
  title: R,
  tabIndex: O,
  autoFocus: I
}) {
  const N = ub(C, v), j = Sd(a), A = Sd(o);
  function H(V) {
    const G = r2(V);
    c == null || c(G), r && r({
      target: { value: G, name: p ?? "" },
      currentTarget: { value: G, name: p ?? "" }
    });
  }
  return /* @__PURE__ */ m.jsxs(
    zT,
    {
      value: j,
      defaultValue: A,
      onValueChange: H,
      disabled: f,
      required: d,
      name: p,
      children: [
        /* @__PURE__ */ m.jsxs(
          LT,
          {
            id: h,
            className: `pu-select ${n}`.trim(),
            "aria-label": b,
            "aria-labelledby": w,
            "aria-describedby": _,
            "aria-invalid": E,
            title: R,
            tabIndex: O,
            autoFocus: I,
            children: [
              /* @__PURE__ */ m.jsx(IT, { placeholder: y }),
              /* @__PURE__ */ m.jsx(VT, { className: "pu-select-icon", children: /* @__PURE__ */ m.jsx(Cw, { "aria-hidden": "true", size: 15 }) })
            ]
          }
        ),
        /* @__PURE__ */ m.jsx(GT, { children: /* @__PURE__ */ m.jsx(kT, { className: "pu-select-content", position: "popper", sideOffset: 4, children: /* @__PURE__ */ m.jsx(KT, { className: "pu-select-viewport", children: N.map((V, G) => {
          const W = Sd(V.value) ?? jp;
          return /* @__PURE__ */ m.jsxs(
            e2,
            {
              value: W,
              disabled: V.disabled,
              className: "pu-select-item",
              children: [
                /* @__PURE__ */ m.jsx(l2, { className: "pu-select-indicator", children: /* @__PURE__ */ m.jsx(m0, { "aria-hidden": "true", size: 14 }) }),
                /* @__PURE__ */ m.jsx(t2, { children: V.label })
              ]
            },
            `${W}-${G}`
          );
        }) }) }) })
      ]
    }
  );
}
function hl({ className: n = "", ...a }) {
  return /* @__PURE__ */ m.jsx("input", { className: `pu-input ${n}`.trim(), ...a });
}
const u2 = Ui.forwardRef(
  function({
    className: a = "",
    checked: o,
    defaultChecked: r,
    disabled: c,
    required: f,
    name: d,
    value: p,
    id: h,
    "aria-label": y,
    "aria-labelledby": C,
    "aria-describedby": v,
    onCheckedChange: b,
    onChange: w
  }, _) {
    return /* @__PURE__ */ m.jsx(
      R_,
      {
        ref: _,
        id: h,
        name: d,
        value: p,
        checked: o,
        defaultChecked: r,
        disabled: c,
        required: f,
        "aria-label": y,
        "aria-labelledby": C,
        "aria-describedby": v,
        className: `pu-checkbox ${a}`.trim(),
        onCheckedChange: (E) => {
          b == null || b(E), w && w({
            target: { checked: E === !0, value: p ?? "on", name: d ?? "" },
            currentTarget: { checked: E === !0, value: p ?? "on", name: d ?? "" }
          });
        },
        children: /* @__PURE__ */ m.jsx(O_, { className: "pu-checkbox-indicator", children: /* @__PURE__ */ m.jsx(m0, { "aria-hidden": "true", size: 12, strokeWidth: 2.75 }) })
      }
    );
  }
), s2 = rT, c2 = sT;
function f2({
  className: n = "",
  align: a = "end",
  sideOffset: o = 6,
  ...r
}) {
  return /* @__PURE__ */ m.jsx(dT, { children: /* @__PURE__ */ m.jsx(
    pT,
    {
      align: a,
      sideOffset: o,
      className: `pu-popover ${n}`.trim(),
      ...r
    }
  ) });
}
function d2({ className: n = "", ...a }) {
  return /* @__PURE__ */ m.jsx("textarea", { className: `pu-textarea ${n}`.trim(), ...a });
}
function Ko({ tone: n, children: a }) {
  return /* @__PURE__ */ m.jsx("span", { className: `pu-badge pu-badge--${n}`, children: a });
}
const sb = LE;
function cb({ title: n, description: a, closeLabel: o, restoreFocusRef: r, children: c }) {
  return /* @__PURE__ */ m.jsxs(IE, { children: [
    /* @__PURE__ */ m.jsx(VE, { className: "pu-overlay" }),
    /* @__PURE__ */ m.jsxs(qE, { className: "pu-modal", onCloseAutoFocus: (f) => {
      const d = r == null ? void 0 : r.current;
      d != null && d.isConnected && (f.preventDefault(), d.focus());
    }, children: [
      /* @__PURE__ */ m.jsxs("div", { className: "pu-modal-heading", children: [
        /* @__PURE__ */ m.jsxs("div", { children: [
          /* @__PURE__ */ m.jsx(YE, { className: "pu-drawer-title", children: n }),
          /* @__PURE__ */ m.jsx(FE, { className: "pu-drawer-description", children: a })
        ] }),
        /* @__PURE__ */ m.jsx($E, { className: "pu-icon-button", "aria-label": o, children: /* @__PURE__ */ m.jsx(Rw, { "aria-hidden": "true", size: 18 }) })
      ] }),
      /* @__PURE__ */ m.jsx("div", { className: "pu-modal-body", children: c })
    ] })
  ] });
}
let Pu = 0;
const fb = "praxis.console.inspectorWidth";
function Zy() {
  try {
    const n = window.localStorage.getItem(fb);
    if (!n) return;
    const a = Number(n);
    if (Number.isFinite(a)) return Math.min(720, Math.max(340, Math.round(a)));
  } catch {
  }
}
function Ky(n) {
  try {
    window.localStorage.setItem(fb, String(n));
  } catch {
  }
}
function db({ open: n, title: a, description: o, collapseLabel: r, onClose: c, children: f }) {
  const d = x.useRef(null), [p, h] = x.useState(!1);
  x.useEffect(() => {
    if (!n) return;
    Pu += 1, document.documentElement.dataset.praxisInspectorOpen = "true";
    const v = Zy();
    v && document.documentElement.style.setProperty("--praxis-inspector-width", `${v}px`);
    function b(w) {
      w.key === "Escape" && (document.querySelector('[role="dialog"], [role="alertdialog"]') || c());
    }
    return window.addEventListener("keydown", b), () => {
      window.removeEventListener("keydown", b), Pu = Math.max(0, Pu - 1), Pu === 0 && delete document.documentElement.dataset.praxisInspectorOpen;
    };
  }, [n, c]);
  function y(v) {
    var O;
    v.preventDefault();
    const b = v.clientX, w = ((O = d.current) == null ? void 0 : O.getBoundingClientRect().width) || Zy() || 460;
    let _ = w;
    h(!0);
    function E(I) {
      _ = Math.min(720, Math.max(340, Math.round(w + (b - I.clientX)))), document.documentElement.style.setProperty("--praxis-inspector-width", `${_}px`);
    }
    function R() {
      h(!1), Ky(_), window.removeEventListener("mousemove", E), window.removeEventListener("mouseup", R);
    }
    window.addEventListener("mousemove", E), window.addEventListener("mouseup", R);
  }
  function C() {
    document.documentElement.style.setProperty("--praxis-inspector-width", "460px"), Ky(460);
  }
  return !n || typeof document > "u" ? null : Ga.createPortal(
    /* @__PURE__ */ m.jsxs("aside", { ref: d, className: "praxis-inspector-pane pu-inspector", role: "complementary", "aria-label": a, children: [
      /* @__PURE__ */ m.jsx(
        "div",
        {
          className: "praxis-inspector-resizer",
          role: "separator",
          "aria-orientation": "vertical",
          "data-resizing": p ? "true" : void 0,
          onMouseDown: y,
          onDoubleClick: C
        }
      ),
      /* @__PURE__ */ m.jsxs("div", { className: "pu-drawer-heading", children: [
        /* @__PURE__ */ m.jsxs("div", { children: [
          /* @__PURE__ */ m.jsx("h2", { className: "pu-drawer-title", children: a }),
          o ? /* @__PURE__ */ m.jsx("p", { className: "pu-drawer-description", children: o }) : null
        ] }),
        /* @__PURE__ */ m.jsxs("button", { type: "button", className: "pu-collapse-btn", onClick: c, "aria-label": r, children: [
          /* @__PURE__ */ m.jsx(Ew, { "aria-hidden": "true", size: 16 }),
          /* @__PURE__ */ m.jsx("span", { children: r })
        ] })
      ] }),
      /* @__PURE__ */ m.jsx("div", { className: "pu-drawer-body", children: f })
    ] }),
    document.body
  );
}
function Jy({ actions: n, moreLabel: a, maxInline: o = 3 }) {
  const [r, c] = x.useState(!1), [f, d] = x.useState(), p = x.useRef(null), h = x.useRef(null), y = n.slice(0, o), C = n.slice(o);
  x.useEffect(() => {
    if (!r) return;
    function b(E) {
      p.current && !p.current.contains(E.target) && c(!1);
    }
    function w(E) {
      E.key === "Escape" && c(!1);
    }
    function _() {
      c(!1);
    }
    return document.addEventListener("mousedown", b), document.addEventListener("keydown", w), window.addEventListener("scroll", _, !0), () => {
      document.removeEventListener("mousedown", b), document.removeEventListener("keydown", w), window.removeEventListener("scroll", _, !0);
    };
  }, [r]);
  function v(b) {
    var _;
    if (b.stopPropagation(), r) {
      c(!1);
      return;
    }
    const w = (_ = h.current) == null ? void 0 : _.getBoundingClientRect();
    w && (w.width > 0 || w.height > 0) ? d({ position: "fixed", top: w.bottom + 4, right: Math.max(8, window.innerWidth - w.right) }) : d(void 0), c(!0);
  }
  return /* @__PURE__ */ m.jsxs(
    "div",
    {
      ref: p,
      className: "pu-row-actions",
      onClick: (b) => b.stopPropagation(),
      onKeyDown: (b) => {
        (b.key === "Enter" || b.key === " ") && b.stopPropagation();
      },
      children: [
        y.map((b) => /* @__PURE__ */ m.jsx(
          "button",
          {
            type: "button",
            disabled: b.disabled,
            className: `pu-row-action-btn${b.variant && b.variant !== "default" ? ` pu-row-action-btn--${b.variant}` : ""}`,
            onClick: (w) => {
              w.stopPropagation(), b.onClick(w);
            },
            children: b.label
          },
          b.key
        )),
        C.length > 0 && /* @__PURE__ */ m.jsxs("div", { className: "pu-row-actions-more", children: [
          /* @__PURE__ */ m.jsx(
            "button",
            {
              ref: h,
              type: "button",
              className: "pu-row-action-btn pu-row-action-btn--icon",
              "aria-label": a,
              "aria-haspopup": "menu",
              "aria-expanded": r,
              onClick: v,
              children: /* @__PURE__ */ m.jsx(_w, { "aria-hidden": "true", size: 15 })
            }
          ),
          r && /* @__PURE__ */ m.jsx("div", { className: "pu-row-actions-menu", role: "menu", style: f, children: C.map((b) => /* @__PURE__ */ m.jsx(
            "button",
            {
              type: "button",
              role: "menuitem",
              disabled: b.disabled,
              className: `pu-row-actions-item${b.variant === "danger" ? " pu-row-actions-item--danger" : ""}`,
              onClick: (w) => {
                w.stopPropagation(), c(!1), b.onClick(w);
              },
              children: b.label
            },
            b.key
          )) })
        ] })
      ]
    }
  );
}
const p2 = {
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
}, g2 = {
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
}, m2 = {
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
}, h2 = {
  "en-US": p2,
  "zh-CN": m2,
  "ja-JP": g2
};
function v2(n) {
  const a = n.trim().toLowerCase();
  return a === "zh" || a.startsWith("zh-") ? "zh-CN" : a === "ja" || a.startsWith("ja-") ? "ja-JP" : "en-US";
}
function pb(n) {
  const a = v2(n), o = h2[a], r = new Intl.NumberFormat(a, { maximumFractionDigits: 0 }), c = new Intl.NumberFormat(a, { maximumFractionDigits: 0, signDisplay: "always" }), f = new Intl.DateTimeFormat(a, { dateStyle: "medium", timeStyle: "short" });
  return {
    locale: a,
    text(d, p = {}) {
      return Object.entries(p).reduce(
        (h, [y, C]) => h.replaceAll(`{${y}}`, String(C)),
        o[d]
      );
    },
    number(d) {
      return r.format(d);
    },
    signedNumber(d) {
      return c.format(d);
    },
    dateTime(d) {
      return f.format(new Date(d));
    }
  };
}
const gb = [], za = () => ({ pageIndex: 0, cursors: [void 0] });
function y2({ host: n, scope: a }) {
  const o = x.useMemo(() => pb(n.locale), [n.locale]), [r, c] = x.useState(30), [f, d] = x.useState(() => Wy(30)), [p, h] = x.useState("invocations"), [y, C] = x.useState({ loading: !0 }), [v, b] = x.useState({ loading: !0 }), [w, _] = x.useState({ loading: !1 }), [E, R] = x.useState({ loading: !1, items: [] }), [O, I] = x.useState(za), [N, j] = x.useState(za), [A, H] = x.useState(20), [V, G] = x.useState(20), [W, te] = x.useState(1), [le, se] = x.useState(20), [ge, me] = x.useState(0), [ye, Y] = x.useState(0), [ae, K] = x.useState(0), [ce, ne] = x.useState(), [Se, De] = x.useState(), Ne = n.hasCapability(h0[a]);
  if (x.useEffect(() => {
    if (!Ne) return;
    const k = new AbortController();
    return C((ee) => ({ loading: !0, value: ee.value })), Ow(n, a, f, k.signal).then(
      (ee) => C({ loading: !1, value: ee }),
      (ee) => {
        k.signal.aborted || C((Z) => ({ loading: !1, value: Z.value, error: Cd(ee) }));
      }
    ), () => k.abort();
  }, [Ne, n, a, ge, f]), x.useEffect(() => {
    if (!Ne || p !== "invocations") return;
    const k = new AbortController();
    b((Z) => ({ loading: !0, value: Z.value }));
    const ee = O.cursors[O.pageIndex];
    return Aw(n, a, f, ee, k.signal, A).then(
      (Z) => b({ loading: !1, value: Z }),
      (Z) => {
        k.signal.aborted || b((J) => ({ loading: !1, value: J.value, error: Cd(Z) }));
      }
    ), () => k.abort();
  }, [Ne, n, a, ye, O, A, f, p]), x.useEffect(() => {
    if (!Ne || p !== "ledger") return;
    const k = new AbortController();
    _((Z) => ({ loading: !0, value: Z.value }));
    const ee = N.cursors[N.pageIndex];
    return Dw(n, a, f, ee, k.signal, V).then(
      (Z) => _({ loading: !1, value: Z }),
      (Z) => {
        k.signal.aborted || _((J) => ({ loading: !1, value: J.value, error: Cd(Z) }));
      }
    ), () => k.abort();
  }, [Ne, n, a, ae, N, V, f, p]), x.useEffect(() => {
    if (!Ne || p !== "quotas") return;
    const k = new AbortController();
    return R((ee) => ({ ...ee, loading: !0, error: void 0 })), Xw(n, "monthly", k.signal).then(
      (ee) => R({ loading: !1, items: ee }),
      (ee) => {
        k.signal.aborted || R((Z) => ({ ...Z, loading: !1, error: ee instanceof Error ? ee.message : String(ee) }));
      }
    ), () => k.abort();
  }, [Ne, n, p]), !Ne)
    return /* @__PURE__ */ m.jsx("main", { className: "pu-page", children: /* @__PURE__ */ m.jsx(Ku, { kind: "denied", message: o.text("permissionDenied") }) });
  function M(k) {
    const ee = Wy(k);
    c(k), d(ee), I(za()), j(za()), ne(void 0), De(void 0), C({ loading: !0 }), b({ loading: p === "invocations" }), _({ loading: p === "ledger" });
  }
  function $() {
    p === "invocations" ? Y((k) => k + 1) : K((k) => k + 1);
  }
  function ue() {
    var We, qe;
    let k = [], ee = [], Z = `praxis-usage-${p}-${r}d.csv`;
    p === "invocations" ? (k = ["Invocation ID", "Time", "Route", "Model", "Outcome", "Input Tokens", "Output Tokens", "Total Credits"], ee = (((We = v.value) == null ? void 0 : We.items) ?? []).map((pe) => [
      pe.invocationId,
      new Date(pe.occurredAtMs).toISOString(),
      pe.routeKey,
      pe.providerModel,
      pe.outcome,
      pe.tokens.input,
      pe.tokens.output,
      pe.chargedCreditUnits
    ])) : p === "ledger" ? (k = ["Entry ID", "Time", "Type", "Reference", "Delta Credits"], ee = (((qe = w.value) == null ? void 0 : qe.items) ?? []).map((pe) => [
      pe.entryId,
      new Date(pe.createdAtMs).toISOString(),
      pe.entryType,
      pe.referenceId,
      pe.creditDeltaUnits
    ])) : (k = ["User ID", "Display Name", "Policy", "Scope", "Effective Credits", "Used Credits", "Remaining Credits"], ee = E.items.map((pe) => [
      pe.userId,
      pe.displayName || pe.userId,
      pe.matchedPolicyId || "",
      pe.matchedScope || "",
      pe.effectiveCredits,
      pe.usedCredits,
      pe.remainingCredits
    ]));
    const J = (pe) => `"${String(pe).replace(/"/g, '""')}"`, ie = "\uFEFF" + [k.map(J).join(","), ...ee.map((pe) => pe.map(J).join(","))].join(`
`), xe = new Blob([ie], { type: "text/csv;charset=utf-8;" }), Re = URL.createObjectURL(xe), Ce = document.createElement("a");
    Ce.href = Re, Ce.download = Z, document.body.appendChild(Ce), Ce.click(), document.body.removeChild(Ce), URL.revokeObjectURL(Re);
  }
  const re = x.useMemo(() => {
    var Z;
    const k = ((Z = v.value) == null ? void 0 : Z.items) ?? [], ee = /* @__PURE__ */ new Map();
    for (const J of k) {
      const ie = J.providerModel || J.routeKey || "unknown", xe = ee.get(ie) ?? { tokens: 0, count: 0 };
      xe.tokens += J.tokens.input + J.tokens.output, xe.count += 1, ee.set(ie, xe);
    }
    return [...ee.entries()].sort((J, ie) => ie[1].tokens - J[1].tokens).slice(0, 5);
  }, [v.value]);
  return /* @__PURE__ */ m.jsxs("main", { className: "pu-page", children: [
    /* @__PURE__ */ m.jsxs("header", { className: "pu-page-header", children: [
      /* @__PURE__ */ m.jsxs("div", { className: "praxis-title", children: [
        /* @__PURE__ */ m.jsx("h1", { children: o.text(a === "own" ? "ownTitle" : "tenantTitle") }),
        /* @__PURE__ */ m.jsx("praxis-tip", { label: o.text(a === "own" ? "ownTitle" : "tenantTitle"), text: o.text(a === "own" ? "ownDescription" : "tenantDescription") })
      ] }),
      /* @__PURE__ */ m.jsxs("div", { style: { display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }, children: [
        /* @__PURE__ */ m.jsxs("label", { className: "pu-range-control", children: [
          /* @__PURE__ */ m.jsx("span", { children: o.text("rangeLabel") }),
          /* @__PURE__ */ m.jsx(
            vn,
            {
              "aria-label": o.text("rangeLabel"),
              value: r,
              onChange: (k) => M(Number(k.target.value)),
              options: [
                { value: 7, label: o.text("range7") },
                { value: 30, label: o.text("range30") },
                { value: 90, label: o.text("range90") }
              ]
            }
          ),
          /* @__PURE__ */ m.jsxs("small", { className: "pu-authority-range", children: [
            o.dateTime(f.fromMs),
            " – ",
            o.dateTime(f.toMs)
          ] })
        ] }),
        /* @__PURE__ */ m.jsx(Ie, { type: "button", onClick: ue, children: "导出 CSV" })
      ] })
    ] }),
    /* @__PURE__ */ m.jsx(x2, { state: y, scope: a, t: o, onRetry: () => me((k) => k + 1) }),
    re.length > 0 ? /* @__PURE__ */ m.jsxs("section", { style: { background: "#fff", border: "1px solid #e2e8f0", borderRadius: "12px", padding: "14px 16px", marginBottom: "16px" }, "aria-label": "模型消耗分布", children: [
      /* @__PURE__ */ m.jsxs("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }, children: [
        /* @__PURE__ */ m.jsxs("strong", { style: { fontSize: "13.5px", color: "#0f172a" }, children: [
          "当前页模型消耗 Top ",
          re.length
        ] }),
        /* @__PURE__ */ m.jsx("small", { style: { color: "#64748b", fontSize: "12px" }, children: "按输入 + 输出 Token 汇总" })
      ] }),
      /* @__PURE__ */ m.jsx("div", { style: { display: "grid", gap: "8px" }, children: re.map(([k, ee]) => {
        var ie;
        const Z = Math.max(1, ((ie = re[0]) == null ? void 0 : ie[1].tokens) ?? 1), J = Math.max(4, Math.round(ee.tokens / Z * 100));
        return /* @__PURE__ */ m.jsxs("div", { style: { display: "grid", gridTemplateColumns: "minmax(120px, 180px) 1fr auto", alignItems: "center", gap: "10px", fontSize: "12.5px" }, children: [
          /* @__PURE__ */ m.jsx("span", { style: { fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, title: k, children: k }),
          /* @__PURE__ */ m.jsx("div", { style: { height: "8px", borderRadius: "999px", background: "#f1f5f9", overflow: "hidden" }, children: /* @__PURE__ */ m.jsx("div", { style: { width: `${J}%`, height: "100%", borderRadius: "999px", background: "linear-gradient(90deg, #3b82f6, #2563eb)" } }) }),
          /* @__PURE__ */ m.jsxs("span", { style: { color: "#475569", whiteSpace: "nowrap" }, children: [
            o.number(ee.tokens),
            " tokens · ",
            ee.count,
            " 次"
          ] })
        ] }, k);
      }) })
    ] }) : null,
    /* @__PURE__ */ m.jsxs("div", { "data-praxis-tabs": !0, role: "tablist", "aria-label": o.text(a === "own" ? "ownTitle" : "tenantTitle"), children: [
      /* @__PURE__ */ m.jsx(Ie, { variant: "ghost", role: "tab", id: "usage-invocations", "aria-controls": "usage-panel", tabIndex: p === "invocations" ? 0 : -1, "aria-selected": p === "invocations", onClick: () => h("invocations"), children: o.text("invocationsTab") }),
      /* @__PURE__ */ m.jsx(Ie, { variant: "ghost", role: "tab", id: "usage-ledger", "aria-controls": "usage-panel", tabIndex: p === "ledger" ? 0 : -1, "aria-selected": p === "ledger", onClick: () => h("ledger"), children: o.text("ledgerTab") }),
      /* @__PURE__ */ m.jsx(Ie, { variant: "ghost", role: "tab", id: "usage-quotas", "aria-controls": "usage-panel", tabIndex: p === "quotas" ? 0 : -1, "aria-selected": p === "quotas", onClick: () => h("quotas"), children: "账户额度明细" })
    ] }),
    /* @__PURE__ */ m.jsx("section", { className: "pu-workspace", id: "usage-panel", role: "tabpanel", "aria-labelledby": `usage-${p}`, children: p === "invocations" ? /* @__PURE__ */ m.jsx(
      b2,
      {
        state: v,
        navigation: O,
        setNavigation: I,
        pageSize: A,
        onPageSizeChange: (k) => {
          H(k), I(za());
        },
        scope: a,
        t: o,
        onSelect: (k) => ne((ee) => (ee == null ? void 0 : ee.invocationId) === k.invocationId ? void 0 : k),
        onRetry: $
      }
    ) : p === "ledger" ? /* @__PURE__ */ m.jsx(
      S2,
      {
        state: w,
        navigation: N,
        setNavigation: j,
        pageSize: V,
        onPageSizeChange: (k) => {
          G(k), j(za());
        },
        t: o,
        onSelect: (k) => De((ee) => (ee == null ? void 0 : ee.entryId) === k.entryId ? void 0 : k),
        onRetry: $
      }
    ) : /* @__PURE__ */ m.jsxs(m.Fragment, { children: [
      /* @__PURE__ */ m.jsx("div", { className: "pu-table-boundary", "aria-busy": E.loading, children: /* @__PURE__ */ m.jsxs("table", { className: "pu-table", children: [
        /* @__PURE__ */ m.jsx("thead", { children: /* @__PURE__ */ m.jsxs("tr", { children: [
          /* @__PURE__ */ m.jsx("th", { children: "账号" }),
          /* @__PURE__ */ m.jsx("th", { children: "命中规则" }),
          /* @__PURE__ */ m.jsx("th", { children: "生效范围" }),
          /* @__PURE__ */ m.jsx("th", { children: "有效总额" }),
          /* @__PURE__ */ m.jsx("th", { children: "已用" }),
          /* @__PURE__ */ m.jsx("th", { children: "可用余额" })
        ] }) }),
        /* @__PURE__ */ m.jsxs("tbody", { children: [
          E.error ? /* @__PURE__ */ m.jsx("tr", { children: /* @__PURE__ */ m.jsx("td", { colSpan: 6, children: /* @__PURE__ */ m.jsx("div", { className: "pu-state pu-state--error", children: E.error }) }) }) : null,
          !E.loading && !E.error && E.items.length === 0 ? /* @__PURE__ */ m.jsx("tr", { children: /* @__PURE__ */ m.jsx("td", { colSpan: 6, children: /* @__PURE__ */ m.jsx("div", { className: "pu-state pu-state--empty", children: "暂无额度账号数据" }) }) }) : null,
          E.items.slice((Math.min(W, Math.max(1, Math.ceil(E.items.length / le))) - 1) * le, Math.min(W, Math.max(1, Math.ceil(E.items.length / le))) * le).map((k) => /* @__PURE__ */ m.jsxs("tr", { children: [
            /* @__PURE__ */ m.jsxs("td", { children: [
              /* @__PURE__ */ m.jsx("strong", { children: k.displayName || k.userId }),
              " ",
              /* @__PURE__ */ m.jsx("small", { children: k.userId })
            ] }),
            /* @__PURE__ */ m.jsx("td", { children: /* @__PURE__ */ m.jsx("code", { children: k.matchedPolicyId || "未命中策略" }) }),
            /* @__PURE__ */ m.jsx("td", { children: k.matchedScope || "-" }),
            /* @__PURE__ */ m.jsx("td", { children: o.number(k.effectiveCredits) }),
            /* @__PURE__ */ m.jsx("td", { children: o.number(k.usedCredits) }),
            /* @__PURE__ */ m.jsx("td", { children: /* @__PURE__ */ m.jsx("strong", { children: o.number(k.remainingCredits) }) })
          ] }, k.userId))
        ] })
      ] }) }),
      E.items.length > 0 ? /* @__PURE__ */ m.jsxs("footer", { className: "pu-pagination", children: [
        /* @__PURE__ */ m.jsxs("span", { children: [
          "共 ",
          E.items.length,
          " 条 · 第 ",
          Math.min(W, Math.max(1, Math.ceil(E.items.length / le))),
          " / ",
          Math.max(1, Math.ceil(E.items.length / le)),
          " 页"
        ] }),
        /* @__PURE__ */ m.jsxs("div", { className: "pu-pagination__controls", children: [
          /* @__PURE__ */ m.jsxs("label", { children: [
            /* @__PURE__ */ m.jsx("span", { children: o.text("rowsPerPage") }),
            /* @__PURE__ */ m.jsx(vn, { "aria-label": o.text("rowsPerPage"), value: le, onChange: (k) => {
              se(Number(k.target.value)), te(1);
            }, options: [{ value: 10, label: "10" }, { value: 20, label: "20" }, { value: 50, label: "50" }, { value: 100, label: "100" }] })
          ] }),
          /* @__PURE__ */ m.jsx(Ie, { disabled: W <= 1 || E.loading, onClick: () => te((k) => Math.max(1, k - 1)), children: o.text("previous") }),
          /* @__PURE__ */ m.jsx(Ie, { disabled: W >= Math.max(1, Math.ceil(E.items.length / le)) || E.loading, onClick: () => te((k) => k + 1), children: o.text("next") })
        ] })
      ] }) : null
    ] }) }),
    /* @__PURE__ */ m.jsx(C2, { value: ce, onOpenChange: (k) => {
      k || ne(void 0);
    }, t: o, scope: a }),
    /* @__PURE__ */ m.jsx(w2, { value: Se, onOpenChange: (k) => {
      k || De(void 0);
    }, t: o })
  ] });
}
function x2({ state: n, scope: a, t: o, onRetry: r }) {
  if (!n.value && n.loading)
    return /* @__PURE__ */ m.jsx("section", { className: "pu-summary", "data-scope": a, "aria-busy": "true", "aria-label": o.text("loading"), children: Array.from({ length: a === "tenant" ? 5 : 4 }, (h, y) => /* @__PURE__ */ m.jsxs("div", { className: "pu-summary-item", children: [
      /* @__PURE__ */ m.jsx("span", { className: "pu-skeleton pu-skeleton-label" }),
      /* @__PURE__ */ m.jsx("span", { className: "pu-skeleton pu-skeleton-value" })
    ] }, y)) });
  if (!n.value && n.error)
    return /* @__PURE__ */ m.jsx(Ku, { kind: "error", message: Ju(o, n.error), action: o.text("retry"), onAction: r });
  if (!n.value) return null;
  const c = n.value, f = c.usage.inputTokens + c.usage.outputTokens + c.usage.cacheReadTokens + c.usage.cacheWriteTokens, d = c.balance.accountCount > 0, p = [
    { label: o.text("remainingCredits"), value: d ? o.number(c.balance.remainingCreditUnits) : "—", note: d ? o.text("accountCount", { count: o.number(c.balance.accountCount) }) : o.text("noCreditAccount") },
    { label: o.text("consumedCredits"), value: d ? o.number(c.balance.consumedCreditUnits) : "—", note: d ? o.text("creditPeriods") : void 0 },
    { label: o.text("invocationCount"), value: o.number(c.usage.invocationCount), note: o.text("callRange") },
    { label: o.text("totalTokens"), value: o.number(f), note: o.text("callRange") },
    ...a === "tenant" ? [{ label: o.text("providerCostMicros"), value: c.usage.providerCostMicros == null ? "—" : o.number(c.usage.providerCostMicros), note: o.text("costUnit") }] : []
  ];
  return /* @__PURE__ */ m.jsxs("section", { className: "pu-summary", "data-scope": a, "aria-busy": n.loading, children: [
    p.map((h) => /* @__PURE__ */ m.jsxs("div", { className: "pu-summary-item", children: [
      /* @__PURE__ */ m.jsx("span", { children: h.label }),
      /* @__PURE__ */ m.jsx("strong", { children: h.value }),
      h.note ? /* @__PURE__ */ m.jsx("small", { children: h.note }) : null
    ] }, h.label)),
    n.error ? /* @__PURE__ */ m.jsxs("div", { className: "pu-summary-warning", role: "status", children: [
      Ju(o, n.error),
      " ",
      /* @__PURE__ */ m.jsx(Ie, { variant: "ghost", onClick: r, children: o.text("retry") })
    ] }) : null
  ] });
}
function b2({ state: n, navigation: a, setNavigation: o, pageSize: r, onPageSizeChange: c, scope: f, t: d, onSelect: p, onRetry: h }) {
  var w;
  const [y, C] = x.useState({ protocol: !1, route: !1 }), v = x.useMemo(() => [
    { id: "time", enableHiding: !1, header: d.text("time"), cell: ({ row: _ }) => /* @__PURE__ */ m.jsx("time", { dateTime: new Date(_.original.occurredAtMs).toISOString(), children: d.dateTime(_.original.occurredAtMs) }) },
    { id: "outcome", header: d.text("outcome"), cell: ({ row: _ }) => /* @__PURE__ */ m.jsx(Ko, { tone: E2(_.original.outcome), children: vb(_.original.outcome, d) }) },
    { id: "model", header: d.text("model"), cell: ({ row: _ }) => /* @__PURE__ */ m.jsxs("span", { className: "pu-primary-cell", children: [
      /* @__PURE__ */ m.jsx("strong", { children: _.original.providerModel }),
      /* @__PURE__ */ m.jsx("small", { children: _.original.provider })
    ] }) },
    ...f === "tenant" ? [{ id: "user", header: d.text("user"), cell: ({ row: _ }) => /* @__PURE__ */ m.jsx("code", { children: _.original.userId }) }] : [],
    { id: "route", header: d.text("route"), cell: ({ row: _ }) => /* @__PURE__ */ m.jsx("code", { children: _.original.routeKey }) },
    { id: "protocol", header: d.text("protocol"), cell: ({ row: _ }) => _.original.protocol },
    { id: "tokens", header: d.text("tokens"), cell: ({ row: _ }) => d.number(_2(_.original)) },
    { id: "trust", header: d.text("trust"), cell: ({ row: _ }) => /* @__PURE__ */ m.jsx(Ko, { tone: _.original.usageTrusted ? "success" : "warning", children: d.text(_.original.usageTrusted ? "trusted" : "untrusted") }) },
    { id: "charge", header: d.text("charge"), cell: ({ row: _ }) => d.number(_.original.chargedCreditUnits) }
  ], [p, f, d]), b = Kd({ data: ((w = n.value) == null ? void 0 : w.items) ?? gb, columns: v, manualPagination: !0, getCoreRowModel: Zd(), state: { columnVisibility: y }, onColumnVisibilityChange: C });
  return /* @__PURE__ */ m.jsx(
    mb,
    {
      table: b,
      state: n,
      navigation: a,
      setNavigation: o,
      pageSize: r,
      onPageSizeChange: c,
      emptyMessage: d.text("emptyInvocations"),
      t: d,
      onRetry: h,
      rowLabel: (_) => d.text("openDetails", { id: _.invocationId }),
      onSelect: p
    }
  );
}
function S2({ state: n, navigation: a, setNavigation: o, pageSize: r, onPageSizeChange: c, t: f, onSelect: d, onRetry: p }) {
  var b;
  const [h, y] = x.useState({ account: !1, reference: !1 }), C = x.useMemo(() => [
    { id: "time", enableHiding: !1, header: f.text("time"), cell: ({ row: w }) => /* @__PURE__ */ m.jsx("time", { dateTime: new Date(w.original.createdAtMs).toISOString(), children: f.dateTime(w.original.createdAtMs) }) },
    { id: "type", header: f.text("type"), cell: ({ row: w }) => /* @__PURE__ */ m.jsx(Ko, { tone: "neutral", children: yb(w.original.entryType, f) }) },
    { id: "reference", header: f.text("referenceId"), cell: ({ row: w }) => /* @__PURE__ */ m.jsx("code", { children: w.original.referenceId }) },
    { id: "account", header: f.text("accountId"), cell: ({ row: w }) => /* @__PURE__ */ m.jsx("code", { children: w.original.accountId }) },
    { id: "delta", header: f.text("delta"), cell: ({ row: w }) => /* @__PURE__ */ m.jsx("span", { className: w.original.creditDeltaUnits < 0 ? "pu-negative" : "pu-positive", children: f.signedNumber(w.original.creditDeltaUnits) }) },
    { id: "balance", header: f.text("balanceAfter"), cell: ({ row: w }) => f.number(w.original.remainingAfterUnits) }
  ], [d, f]), v = Kd({ data: ((b = n.value) == null ? void 0 : b.items) ?? gb, columns: C, manualPagination: !0, getCoreRowModel: Zd(), state: { columnVisibility: h }, onColumnVisibilityChange: y });
  return /* @__PURE__ */ m.jsx(
    mb,
    {
      table: v,
      state: n,
      navigation: a,
      setNavigation: o,
      pageSize: r,
      onPageSizeChange: c,
      emptyMessage: f.text("emptyLedger"),
      t: f,
      onRetry: p,
      rowLabel: (w) => f.text("openDetails", { id: w.entryId }),
      onSelect: d
    }
  );
}
function mb({ table: n, state: a, navigation: o, setNavigation: r, pageSize: c, onPageSizeChange: f, emptyMessage: d, t: p, onRetry: h, rowLabel: y, onSelect: C }) {
  const v = a.value;
  function b() {
    v != null && v.nextCursor && r((_) => {
      const E = _.pageIndex + 1, R = _.cursors.slice(0, E);
      return R[E] = v.nextCursor, { pageIndex: E, cursors: R };
    });
  }
  function w() {
    r((_) => ({ ..._, pageIndex: Math.max(0, _.pageIndex - 1) }));
  }
  return /* @__PURE__ */ m.jsxs(m.Fragment, { children: [
    /* @__PURE__ */ m.jsxs("div", { className: "pu-table-actions", children: [
      /* @__PURE__ */ m.jsx("span", { children: v && p.text("pageRows", { count: v.items.length }) }),
      /* @__PURE__ */ m.jsx("div", { className: "pu-columns", children: /* @__PURE__ */ m.jsxs(s2, { children: [
        /* @__PURE__ */ m.jsx(c2, { asChild: !0, children: /* @__PURE__ */ m.jsxs(Ie, { type: "button", className: "pu-columns-trigger", children: [
          /* @__PURE__ */ m.jsx(ww, { "aria-hidden": "true", size: 15 }),
          p.text("columns")
        ] }) }),
        /* @__PURE__ */ m.jsx(f2, { className: "pu-columns-menu", align: "end", children: n.getAllLeafColumns().filter((_) => _.getCanHide()).map((_) => /* @__PURE__ */ m.jsxs("label", { children: [
          /* @__PURE__ */ m.jsx(
            u2,
            {
              checked: _.getIsVisible(),
              onCheckedChange: (E) => _.toggleVisibility(!!E)
            }
          ),
          /* @__PURE__ */ m.jsx("span", { children: String(_.columnDef.header) })
        ] }, _.id)) })
      ] }) })
    ] }),
    /* @__PURE__ */ m.jsxs("div", { className: "pu-table-boundary", "data-praxis-records": !0, "aria-busy": a.loading, children: [
      /* @__PURE__ */ m.jsxs("table", { className: "pu-table pu-usage-table", children: [
        /* @__PURE__ */ m.jsx("thead", { children: n.getHeaderGroups().map((_) => /* @__PURE__ */ m.jsx("tr", { children: _.headers.map((E) => /* @__PURE__ */ m.jsx("th", { "data-column": E.column.id, children: E.isPlaceholder ? null : Fu(E.column.columnDef.header, E.getContext()) }, E.id)) }, _.id)) }),
        /* @__PURE__ */ m.jsxs("tbody", { children: [
          a.loading && !v ? Array.from({ length: 6 }, (_, E) => /* @__PURE__ */ m.jsx("tr", { "aria-hidden": "true", children: n.getVisibleLeafColumns().map((R) => /* @__PURE__ */ m.jsx("td", { children: /* @__PURE__ */ m.jsx("span", { className: "pu-skeleton pu-skeleton-row" }) }, R.id)) }, E)) : null,
          !a.loading && a.error && !v ? /* @__PURE__ */ m.jsx("tr", { children: /* @__PURE__ */ m.jsx("td", { colSpan: n.getVisibleLeafColumns().length, children: /* @__PURE__ */ m.jsx(Ku, { kind: "error", message: Ju(p, a.error), action: p.text("retry"), onAction: h }) }) }) : null,
          !a.loading && !a.error && (v == null ? void 0 : v.items.length) === 0 ? /* @__PURE__ */ m.jsx("tr", { children: /* @__PURE__ */ m.jsx("td", { colSpan: n.getVisibleLeafColumns().length, children: /* @__PURE__ */ m.jsx(Ku, { kind: "empty", message: d }) }) }) : null,
          n.getRowModel().rows.map((_) => /* @__PURE__ */ m.jsx(
            "tr",
            {
              tabIndex: 0,
              "aria-label": y(_.original),
              onClick: () => C(_.original),
              onKeyDown: (E) => {
                (E.key === "Enter" || E.key === " ") && (E.preventDefault(), C(_.original));
              },
              children: _.getVisibleCells().map((E) => /* @__PURE__ */ m.jsx("td", { "data-column": E.column.id, "data-label": typeof E.column.columnDef.header == "string" ? E.column.columnDef.header : void 0, children: Fu(E.column.columnDef.cell, E.getContext()) }, E.id))
            },
            _.id
          ))
        ] })
      ] }),
      a.loading && v ? /* @__PURE__ */ m.jsx("div", { className: "pu-table-loading", role: "status", children: p.text("loading") }) : null
    ] }),
    a.error && v ? /* @__PURE__ */ m.jsxs("div", { className: "pu-inline-error", role: "status", children: [
      Ju(p, a.error),
      " ",
      /* @__PURE__ */ m.jsx(Ie, { variant: "ghost", onClick: h, children: p.text("retry") })
    ] }) : null,
    (((v == null ? void 0 : v.items.length) ?? 0) > 0 || o.pageIndex > 0) && /* @__PURE__ */ m.jsxs("footer", { className: "pu-pagination", children: [
      /* @__PURE__ */ m.jsx("span", { children: p.text("pageNumber", { page: o.pageIndex + 1 }) }),
      /* @__PURE__ */ m.jsxs("div", { className: "pu-pagination__controls", children: [
        /* @__PURE__ */ m.jsxs("label", { children: [
          /* @__PURE__ */ m.jsx("span", { children: p.text("rowsPerPage") }),
          /* @__PURE__ */ m.jsx(
            vn,
            {
              "aria-label": p.text("rowsPerPage"),
              value: c,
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
        /* @__PURE__ */ m.jsx(Ie, { onClick: w, disabled: o.pageIndex === 0 || a.loading, children: p.text("previous") }),
        /* @__PURE__ */ m.jsx(Ie, { onClick: b, disabled: !(v != null && v.nextCursor) || a.loading, children: p.text("next") })
      ] })
    ] })
  ] });
}
function C2({ value: n, onOpenChange: a, t: o, scope: r }) {
  return /* @__PURE__ */ m.jsx(db, { open: !!n, title: o.text("invocationDetails"), description: o.text("invocationDetailsDescription"), collapseLabel: o.text("collapse"), onClose: () => a(!1), children: n ? /* @__PURE__ */ m.jsx(hb, { values: [
    [o.text("invocationId"), n.invocationId],
    [o.text("requestId"), n.requestId],
    ...r === "tenant" ? [[o.text("userId"), n.userId ?? ""]] : [],
    [o.text("route"), n.routeKey],
    [o.text("provider"), n.provider],
    [o.text("providerModel"), n.providerModel],
    [o.text("protocol"), n.protocol],
    [o.text("outcome"), vb(n.outcome, o)],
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
function w2({ value: n, onOpenChange: a, t: o }) {
  return /* @__PURE__ */ m.jsx(db, { open: !!n, title: o.text("ledgerDetails"), description: o.text("ledgerDetailsDescription"), collapseLabel: o.text("collapse"), onClose: () => a(!1), children: n ? /* @__PURE__ */ m.jsx(hb, { values: [
    [o.text("entryId"), n.entryId],
    [o.text("accountId"), n.accountId],
    [o.text("referenceId"), n.referenceId],
    [o.text("entryType"), yb(n.entryType, o)],
    [o.text("creditDelta"), o.signedNumber(n.creditDeltaUnits)],
    [o.text("consumedAfter"), o.number(n.consumedAfterUnits)],
    [o.text("remainingAfter"), o.number(n.remainingAfterUnits)],
    [o.text("createdAt"), o.dateTime(n.createdAtMs)]
  ] }) : null });
}
function hb({ values: n }) {
  return /* @__PURE__ */ m.jsx("dl", { className: "pu-detail-list", children: n.map(([a, o]) => /* @__PURE__ */ m.jsxs("div", { children: [
    /* @__PURE__ */ m.jsx("dt", { children: a }),
    /* @__PURE__ */ m.jsx("dd", { children: o })
  ] }, a)) });
}
function Ku({ kind: n, message: a, action: o, onAction: r }) {
  return /* @__PURE__ */ m.jsxs("div", { className: `pu-state pu-state--${n}`, role: n === "error" || n === "denied" ? "alert" : "status", children: [
    /* @__PURE__ */ m.jsx("p", { children: a }),
    o && r ? /* @__PURE__ */ m.jsx(Ie, { onClick: r, children: o }) : null
  ] });
}
function Wy(n) {
  const a = Date.now();
  return { fromMs: a - n * 24 * 60 * 60 * 1e3, toMs: a };
}
function _2(n) {
  return n.tokens.input + n.tokens.output + n.tokens.cacheRead + n.tokens.cacheWrite;
}
function vb(n, a) {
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
function yb(n, a) {
  return n === "usage" ? a.text("ledgerUsage") : n === "adjustment" ? a.text("ledgerAdjustment") : n;
}
function E2(n) {
  const a = n.toLowerCase();
  return a.includes("success") || a.includes("complete") ? "success" : a.includes("fail") || a.includes("error") || a.includes("reject") ? "danger" : a.includes("cancel") || a.includes("limit") ? "warning" : "neutral";
}
function Cd(n) {
  return n instanceof Dt ? n : new Dt(0, "request_failed");
}
function Ju(n, a) {
  return a.status === 401 || a.status === 403 || a.code === "permission_denied" || a.code === "auth.permission_denied" || a.code === "auth.password_change_required" ? n.text("permissionDenied") : a.status === 400 || a.code === "invalid_query" || a.code === "invalid_request" ? n.text("invalidQuery") : a.code === "invalid_response" || a.code === "response_too_large" ? n.text("invalidResponse") : a.status === 0 || a.status >= 500 || a.code === "identity_unavailable" || a.code === "unavailable" ? n.text("unavailable") : n.text("requestFailed");
}
const e0 = /^[A-Za-z0-9][A-Za-z0-9_.:/-]{0,255}$/;
function R2({ host: n }) {
  const a = x.useMemo(() => pb(n.locale), [n.locale]), [o, r] = x.useState({ loading: !0, items: [] }), [c, f] = x.useState(0), [d, p] = x.useState(0), [h, y] = x.useState([void 0]), [C, v] = x.useState(20), [b, w] = x.useState(""), [_, E] = x.useState("all"), [R, O] = x.useState("all"), [I, N] = x.useState(!1), [j, A] = x.useState(), [H, V] = x.useState(), [G, W] = x.useState(), [te, le] = x.useState(), [se, ge] = x.useState(""), [me, ye] = x.useState("policies"), [Y, ae] = x.useState({ loading: !1, items: [], total: 0 }), [K, ce] = x.useState(1), [ne, Se] = x.useState(20), [De, Ne] = x.useState(""), [M, $] = x.useState(0), [ue, re] = x.useState(!1), [k, ee] = x.useState({ scopeType: "user", subjectId: "", targetPeriod: (/* @__PURE__ */ new Date()).toISOString().slice(0, 7), requestedDeltaUnits: "500", reason: "" }), [Z, J] = x.useState(!1), ie = x.useRef(null), xe = x.useRef(null), Re = x.useRef(null), Ce = n.hasCapability(Od.policyManage), We = n.hasCapability(Od.creditAdjust);
  x.useEffect(() => {
    if (!Ce) return;
    const Q = new AbortController();
    return r((he) => ({ ...he, loading: !0, error: void 0 })), Mw(n, h[d], Q.signal, C).then(
      (he) => r({ loading: !1, items: he.items, nextCursor: he.nextCursor }),
      (he) => {
        Q.signal.aborted || r((Ve) => ({ ...Ve, loading: !1, error: Wu(he) }));
      }
    ), () => Q.abort();
  }, [c, Ce, n, h, d, C]), x.useEffect(() => {
    if (!Ce || me !== "topups") return;
    const Q = new AbortController();
    return ae((he) => ({ ...he, loading: !0, error: void 0 })), zw(n, { page: K, pageSize: ne, status: De || void 0, scope: "tenant" }, Q.signal).then(
      (he) => ae({ loading: !1, items: he.items, total: he.total }),
      (he) => {
        Q.signal.aborted || ae((Ve) => ({ ...Ve, loading: !1, error: he instanceof Error ? he.message : String(he) }));
      }
    ), () => Q.abort();
  }, [me, Ce, n, K, ne, De, M]);
  async function qe(Q) {
    Q.preventDefault();
    const he = Number(k.requestedDeltaUnits);
    if (!Number.isFinite(he) || he <= 0 || !k.reason.trim()) {
      le("请填写大于 0 的追加额度和申请原因");
      return;
    }
    J(!0), le(void 0);
    try {
      await Uw(n, {
        scopeType: k.scopeType,
        subjectId: k.subjectId.trim(),
        targetPeriod: k.targetPeriod.trim(),
        requestedDeltaUnits: he,
        reason: k.reason.trim()
      }), re(!1), ee((Ve) => ({ ...Ve, subjectId: "", reason: "" })), ge("追加额度申请已提交"), $((Ve) => Ve + 1);
    } catch (Ve) {
      le(Ve instanceof Error ? Ve.message : String(Ve));
    } finally {
      J(!1);
    }
  }
  async function pe(Q, he) {
    J(!0), le(void 0);
    try {
      await Lw(n, Q.requestId, { decision: he, reviewNote: he === "approved" ? "已审批通过" : "已驳回" }), ge(he === "approved" ? "已批准追加额度申请" : "已驳回追加额度申请"), $((Ve) => Ve + 1);
    } catch (Ve) {
      le(Ve instanceof Error ? Ve.message : String(Ve));
    } finally {
      J(!1);
    }
  }
  const Mt = x.useMemo(() => {
    const Q = b.trim().toLowerCase();
    return o.items.filter(
      (he) => {
        var Ve;
        return (_ === "all" || he.status === _) && (R === "all" || he.scopeType === R) && (Q === "" || he.policyId.toLowerCase().includes(Q) || ((Ve = he.subjectId) == null ? void 0 : Ve.toLowerCase().includes(Q)));
      }
    );
  }, [R, b, o.items, _]);
  async function Jn(Q) {
    W(Q.policyId), le(void 0);
    try {
      const he = Q.status === "active" ? "disabled" : "active";
      await y0(n, { policyId: Q.policyId, expectedRevision: Q.revision, baseCreditUnits: Q.baseCreditUnits, status: he }), Sn(a.text("policySaved"));
    } catch (he) {
      le(bb(a, Wu(he)));
    } finally {
      W(void 0);
    }
  }
  const Lt = x.useMemo(() => [
    { accessorKey: "policyId", header: a.text("policyId"), cell: ({ row: Q }) => /* @__PURE__ */ m.jsx("code", { children: Q.original.policyId }) },
    { id: "scope", header: a.text("scope"), cell: ({ row: Q }) => {
      const he = Q.original.scopeType === "tenant" ? "scopeTenant" : Q.original.scopeType === "organization" ? "scopeOrgUnit" : Q.original.scopeType === "role" ? "scopeRole" : "scopeUser";
      return /* @__PURE__ */ m.jsxs("span", { className: "pu-primary-cell", children: [
        /* @__PURE__ */ m.jsx("strong", { children: a.text(he) }),
        Q.original.subjectId ? /* @__PURE__ */ m.jsx("small", { children: Q.original.subjectId }) : null
      ] });
    } },
    { id: "period", header: a.text("period"), cell: ({ row: Q }) => a.text(Q.original.period === "daily" ? "periodDaily" : "periodMonthly") },
    { accessorKey: "baseCreditUnits", header: a.text("baseCredits"), cell: ({ row: Q }) => a.number(Q.original.baseCreditUnits) },
    { id: "status", header: a.text("status"), cell: ({ row: Q }) => /* @__PURE__ */ m.jsx(Ko, { tone: Q.original.status === "active" ? "success" : "neutral", children: a.text(Q.original.status === "active" ? "statusActive" : "statusDisabled") }) },
    { accessorKey: "revision", header: a.text("revision") },
    {
      id: "actions",
      header: a.text("actions"),
      cell: ({ row: Q }) => {
        const he = Q.original, Ve = G === he.policyId, nr = [
          { key: "edit", label: a.text("editPolicy"), disabled: Ve, onClick: (rn) => {
            xe.current = rn.currentTarget, A(he);
          } },
          ...We && he.status === "active" ? [{ key: "adjust", label: a.text("adjustCredits"), disabled: Ve, onClick: (rn) => {
            Re.current = rn.currentTarget, V(he);
          } }] : [],
          { key: "toggle", label: a.text(he.status === "active" ? "disableAction" : "enableAction"), variant: he.status === "active" ? "danger" : "default", disabled: Ve, onClick: () => {
            Jn(he);
          } }
        ];
        return /* @__PURE__ */ m.jsx(Jy, { moreLabel: a.text("moreActions"), actions: nr });
      }
    }
  ], [We, a, G]), on = !!b.trim() || _ !== "all" || R !== "all", ci = Kd({ data: Mt, columns: Lt, getCoreRowModel: Zd() });
  if (!Ce) return /* @__PURE__ */ m.jsx("main", { className: "pu-page", children: /* @__PURE__ */ m.jsx("div", { className: "pu-state pu-state--denied", role: "alert", children: /* @__PURE__ */ m.jsx("p", { children: a.text("permissionDenied") }) }) });
  function Sn(Q) {
    ge(Q), p(0), y([void 0]), f((he) => he + 1);
  }
  return /* @__PURE__ */ m.jsxs("main", { className: "pu-page", children: [
    /* @__PURE__ */ m.jsxs("header", { className: "pu-page-header", children: [
      /* @__PURE__ */ m.jsxs("div", { className: "praxis-title", children: [
        /* @__PURE__ */ m.jsx("h1", { children: a.text("policyTitle") }),
        /* @__PURE__ */ m.jsx("praxis-tip", { label: a.text("policyTitle"), text: a.text("policyDescription") })
      ] }),
      /* @__PURE__ */ m.jsxs("div", { style: { display: "flex", gap: "8px", alignItems: "center" }, children: [
        /* @__PURE__ */ m.jsx(Ie, { variant: me === "policies" ? "primary" : "ghost", onClick: () => ye("policies"), children: a.text("policyTitle") }),
        /* @__PURE__ */ m.jsx(Ie, { variant: me === "topups" ? "primary" : "ghost", onClick: () => ye("topups"), children: "追加额度审批" }),
        me === "policies" ? /* @__PURE__ */ m.jsxs(Ie, { ref: ie, variant: "primary", onClick: () => N(!0), children: [
          /* @__PURE__ */ m.jsx(vy, { "aria-hidden": "true", size: 16 }),
          a.text("createPolicy")
        ] }) : /* @__PURE__ */ m.jsxs(Ie, { variant: "primary", onClick: () => re((Q) => !Q), children: [
          /* @__PURE__ */ m.jsx(vy, { "aria-hidden": "true", size: 16 }),
          "发起追加申请"
        ] })
      ] })
    ] }),
    se ? /* @__PURE__ */ m.jsx("div", { className: "pu-notice", role: "status", children: se }) : null,
    te ? /* @__PURE__ */ m.jsx("div", { className: "pu-inline-error", role: "alert", children: te }) : null,
    me === "topups" ? /* @__PURE__ */ m.jsxs("section", { className: "pu-workspace", "aria-label": "追加额度审批", children: [
      ue ? /* @__PURE__ */ m.jsxs("form", { className: "pu-form", onSubmit: qe, style: { padding: "12px", marginBottom: "12px", border: "1px solid var(--border, #e2e8f0)", borderRadius: "8px" }, children: [
        /* @__PURE__ */ m.jsxs("div", { className: "pu-form-grid", children: [
          /* @__PURE__ */ m.jsxs("label", { children: [
            a.text("scope"),
            /* @__PURE__ */ m.jsx(vn, { value: k.scopeType, onChange: (Q) => ee({ ...k, scopeType: Q.target.value }), options: [{ value: "user", label: a.text("scopeUser") }, { value: "organization", label: a.text("scopeOrgUnit") }, { value: "role", label: a.text("scopeRole") }, { value: "tenant", label: a.text("scopeTenant") }] })
          ] }),
          /* @__PURE__ */ m.jsxs("label", { children: [
            a.text("subjectId"),
            /* @__PURE__ */ m.jsx(hl, { value: k.subjectId, onChange: (Q) => ee({ ...k, subjectId: Q.target.value }), placeholder: "user / org / role ID" })
          ] }),
          /* @__PURE__ */ m.jsxs("label", { children: [
            "目标周期",
            /* @__PURE__ */ m.jsx(hl, { value: k.targetPeriod, onChange: (Q) => ee({ ...k, targetPeriod: Q.target.value }), placeholder: "2026-12" })
          ] }),
          /* @__PURE__ */ m.jsxs("label", { children: [
            "追加额度",
            /* @__PURE__ */ m.jsx(hl, { inputMode: "numeric", value: k.requestedDeltaUnits, onChange: (Q) => ee({ ...k, requestedDeltaUnits: Q.target.value }) })
          ] })
        ] }),
        /* @__PURE__ */ m.jsxs("label", { children: [
          "申请原因",
          /* @__PURE__ */ m.jsx(hl, { value: k.reason, onChange: (Q) => ee({ ...k, reason: Q.target.value }), placeholder: "请说明业务用途与周期需求" })
        ] }),
        /* @__PURE__ */ m.jsxs("div", { className: "pu-modal-actions", children: [
          /* @__PURE__ */ m.jsx(Ie, { type: "button", onClick: () => re(!1), disabled: Z, children: a.text("cancel") }),
          /* @__PURE__ */ m.jsx(Ie, { variant: "primary", type: "submit", disabled: Z, children: "提交申请" })
        ] })
      ] }) : null,
      /* @__PURE__ */ m.jsxs("div", { className: "pu-policy-toolbar", children: [
        /* @__PURE__ */ m.jsx(vn, { "aria-label": "审批状态", value: De, onChange: (Q) => {
          Ne(Q.target.value), ce(1);
        }, options: [{ value: "", label: "全部状态" }, { value: "pending", label: "待审批" }, { value: "approved", label: "已通过" }, { value: "rejected", label: "已驳回" }] }),
        /* @__PURE__ */ m.jsxs(Ie, { onClick: () => $((Q) => Q + 1), disabled: Y.loading, children: [
          /* @__PURE__ */ m.jsx(yy, { "aria-hidden": "true", size: 15 }),
          a.text("refresh")
        ] })
      ] }),
      /* @__PURE__ */ m.jsx("div", { className: "pu-table-boundary", "aria-busy": Y.loading, children: /* @__PURE__ */ m.jsxs("table", { className: "pu-table", children: [
        /* @__PURE__ */ m.jsx("thead", { children: /* @__PURE__ */ m.jsxs("tr", { children: [
          /* @__PURE__ */ m.jsx("th", { children: "申请 ID" }),
          /* @__PURE__ */ m.jsx("th", { children: "范围 / 对象" }),
          /* @__PURE__ */ m.jsx("th", { children: "周期" }),
          /* @__PURE__ */ m.jsx("th", { children: "追加额度" }),
          /* @__PURE__ */ m.jsx("th", { children: "原因" }),
          /* @__PURE__ */ m.jsx("th", { children: "状态" }),
          /* @__PURE__ */ m.jsx("th", { children: "操作" })
        ] }) }),
        /* @__PURE__ */ m.jsxs("tbody", { children: [
          Y.error ? /* @__PURE__ */ m.jsx("tr", { children: /* @__PURE__ */ m.jsx("td", { colSpan: 7, children: /* @__PURE__ */ m.jsx("div", { className: "pu-state pu-state--error", children: Y.error }) }) }) : null,
          !Y.loading && !Y.error && Y.items.length === 0 ? /* @__PURE__ */ m.jsx("tr", { children: /* @__PURE__ */ m.jsx("td", { colSpan: 7, children: /* @__PURE__ */ m.jsx("div", { className: "pu-state pu-state--empty", children: "暂无追加额度申请" }) }) }) : null,
          Y.items.map((Q) => /* @__PURE__ */ m.jsxs("tr", { children: [
            /* @__PURE__ */ m.jsx("td", { children: /* @__PURE__ */ m.jsx("code", { children: Q.requestId }) }),
            /* @__PURE__ */ m.jsxs("td", { children: [
              /* @__PURE__ */ m.jsx("strong", { children: Q.scopeType }),
              Q.subjectId ? /* @__PURE__ */ m.jsxs("small", { children: [
                " / ",
                Q.subjectId
              ] }) : null
            ] }),
            /* @__PURE__ */ m.jsx("td", { children: Q.targetPeriod }),
            /* @__PURE__ */ m.jsxs("td", { children: [
              "+",
              a.number(Q.requestedDeltaUnits)
            ] }),
            /* @__PURE__ */ m.jsx("td", { children: Q.reason }),
            /* @__PURE__ */ m.jsx("td", { children: /* @__PURE__ */ m.jsx(Ko, { tone: Q.status === "approved" ? "success" : Q.status === "rejected" ? "danger" : "neutral", children: Q.status }) }),
            /* @__PURE__ */ m.jsx("td", { children: Q.status === "pending" && We ? /* @__PURE__ */ m.jsx(Jy, { moreLabel: a.text("moreActions"), actions: [
              { key: "approve", label: "通过", disabled: Z, onClick: () => {
                pe(Q, "approved");
              } },
              { key: "reject", label: "驳回", variant: "danger", disabled: Z, onClick: () => {
                pe(Q, "rejected");
              } }
            ] }) : /* @__PURE__ */ m.jsx("span", { children: Q.reviewerId || "-" }) })
          ] }, Q.requestId))
        ] })
      ] }) }),
      /* @__PURE__ */ m.jsxs("footer", { className: "pu-pagination", children: [
        /* @__PURE__ */ m.jsxs("span", { children: [
          "共 ",
          Y.total,
          " 条 · 第 ",
          K,
          " 页"
        ] }),
        /* @__PURE__ */ m.jsxs("div", { className: "pu-pagination__controls", children: [
          /* @__PURE__ */ m.jsxs("label", { children: [
            /* @__PURE__ */ m.jsx("span", { children: a.text("rowsPerPage") }),
            /* @__PURE__ */ m.jsx(vn, { "aria-label": a.text("rowsPerPage"), value: ne, onChange: (Q) => {
              Se(Number(Q.target.value)), ce(1);
            }, options: [{ value: 10, label: "10" }, { value: 20, label: "20" }, { value: 50, label: "50" }] })
          ] }),
          /* @__PURE__ */ m.jsx(Ie, { disabled: K <= 1 || Y.loading, onClick: () => ce((Q) => Math.max(1, Q - 1)), children: a.text("previous") }),
          /* @__PURE__ */ m.jsx(Ie, { disabled: K * ne >= Y.total || Y.loading, onClick: () => ce((Q) => Q + 1), children: a.text("next") })
        ] })
      ] })
    ] }) : /* @__PURE__ */ m.jsxs("section", { className: "pu-workspace", "aria-label": a.text("policyTitle"), children: [
      /* @__PURE__ */ m.jsxs("div", { className: "pu-policy-toolbar", children: [
        /* @__PURE__ */ m.jsxs("label", { children: [
          /* @__PURE__ */ m.jsx("span", { className: "pu-sr-only", children: a.text("searchPolicies") }),
          /* @__PURE__ */ m.jsx(hl, { value: b, onChange: (Q) => w(Q.target.value), placeholder: a.text("searchThisPage"), type: "search" })
        ] }),
        /* @__PURE__ */ m.jsx(
          vn,
          {
            "aria-label": a.text("status"),
            value: _,
            onChange: (Q) => E(Q.target.value),
            options: [
              { value: "all", label: a.text("allStatuses") },
              { value: "active", label: a.text("statusActive") },
              { value: "disabled", label: a.text("statusDisabled") }
            ]
          }
        ),
        /* @__PURE__ */ m.jsx(
          vn,
          {
            "aria-label": a.text("scope"),
            value: R,
            onChange: (Q) => O(Q.target.value),
            options: [
              { value: "all", label: a.text("allScopes") },
              { value: "tenant", label: a.text("scopeTenant") },
              { value: "organization", label: a.text("scopeOrgUnit") },
              { value: "role", label: a.text("scopeRole") },
              { value: "user", label: a.text("scopeUser") }
            ]
          }
        ),
        on && /* @__PURE__ */ m.jsx(Ie, { variant: "ghost", onClick: () => {
          w(""), E("all"), O("all");
        }, children: a.text("filterReset") }),
        /* @__PURE__ */ m.jsxs(Ie, { onClick: () => f((Q) => Q + 1), disabled: o.loading, children: [
          /* @__PURE__ */ m.jsx(yy, { "aria-hidden": "true", size: 15 }),
          a.text("refresh")
        ] })
      ] }),
      /* @__PURE__ */ m.jsxs("div", { className: "pu-table-boundary", "data-praxis-records": !0, "aria-busy": o.loading, children: [
        /* @__PURE__ */ m.jsxs("table", { className: "pu-table", children: [
          /* @__PURE__ */ m.jsx("thead", { children: ci.getHeaderGroups().map((Q) => /* @__PURE__ */ m.jsx("tr", { children: Q.headers.map((he) => /* @__PURE__ */ m.jsx("th", { children: Fu(he.column.columnDef.header, he.getContext()) }, he.id)) }, Q.id)) }),
          /* @__PURE__ */ m.jsxs("tbody", { children: [
            o.error && o.items.length === 0 ? /* @__PURE__ */ m.jsx("tr", { children: /* @__PURE__ */ m.jsx("td", { colSpan: Lt.length, children: /* @__PURE__ */ m.jsxs("div", { className: "pu-state pu-state--error", role: "alert", children: [
              /* @__PURE__ */ m.jsx("p", { children: a.text("policyLoadFailed") }),
              /* @__PURE__ */ m.jsx(Ie, { onClick: () => f((Q) => Q + 1), children: a.text("retry") })
            ] }) }) }) : null,
            !o.loading && !o.error && Mt.length === 0 ? /* @__PURE__ */ m.jsx("tr", { children: /* @__PURE__ */ m.jsx("td", { colSpan: Lt.length, children: /* @__PURE__ */ m.jsx("div", { className: "pu-state pu-state--empty", children: /* @__PURE__ */ m.jsx("p", { children: a.text(on ? "noMatch" : "emptyPolicies") }) }) }) }) : null,
            ci.getRowModel().rows.map((Q) => /* @__PURE__ */ m.jsx("tr", { children: Q.getVisibleCells().map((he) => /* @__PURE__ */ m.jsx("td", { "data-label": typeof he.column.columnDef.header == "string" ? he.column.columnDef.header : void 0, children: Fu(he.column.columnDef.cell, he.getContext()) }, he.id)) }, Q.id))
          ] })
        ] }),
        o.loading ? /* @__PURE__ */ m.jsx("div", { className: "pu-table-loading", role: "status", children: a.text("loading") }) : null
      ] }),
      (o.items.length > 0 || d > 0) && /* @__PURE__ */ m.jsxs("footer", { className: "pu-pagination", children: [
        /* @__PURE__ */ m.jsx("span", { children: a.text("pageNumber", { page: d + 1 }) }),
        /* @__PURE__ */ m.jsxs("div", { className: "pu-pagination__controls", children: [
          /* @__PURE__ */ m.jsxs("label", { children: [
            /* @__PURE__ */ m.jsx("span", { children: a.text("rowsPerPage") }),
            /* @__PURE__ */ m.jsx(vn, { "aria-label": a.text("rowsPerPage"), value: C, onChange: (Q) => {
              v(Number(Q.target.value)), p(0), y([void 0]);
            }, options: [{ value: 10, label: "10" }, { value: 20, label: "20" }, { value: 50, label: "50" }, { value: 100, label: "100" }] })
          ] }),
          /* @__PURE__ */ m.jsx(Ie, { disabled: d === 0 || o.loading, onClick: () => p((Q) => Math.max(0, Q - 1)), children: a.text("previous") }),
          /* @__PURE__ */ m.jsx(Ie, { disabled: !o.nextCursor || o.loading, onClick: () => {
            if (!o.nextCursor) return;
            const Q = d + 1;
            y((he) => {
              const Ve = he.slice(0, Q);
              return Ve[Q] = o.nextCursor, Ve;
            }), p(Q);
          }, children: a.text("next") })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ m.jsx(t0, { open: I, onOpenChange: N, host: n, t: a, restoreFocusRef: ie, onComplete: () => Sn(a.text("policySaved")) }),
    /* @__PURE__ */ m.jsx(t0, { open: !!j, onOpenChange: (Q) => {
      Q || A(void 0);
    }, host: n, t: a, policy: j, restoreFocusRef: xe, onComplete: () => Sn(a.text("policySaved")) }),
    /* @__PURE__ */ m.jsx(T2, { open: !!H, onOpenChange: (Q) => {
      Q || V(void 0);
    }, host: n, t: a, policy: H, restoreFocusRef: Re, onComplete: () => Sn(a.text("adjustmentSaved")) })
  ] });
}
function t0({ open: n, onOpenChange: a, host: o, t: r, policy: c, restoreFocusRef: f, onComplete: d }) {
  var j;
  const [p, h] = x.useState({ policyId: "", scopeType: "tenant", subjectId: "", period: "monthly", baseCreditUnits: 0 }), [y, C] = x.useState("active"), [v, b] = x.useState({}), [w, _] = x.useState(), [E, R] = x.useState(!1), O = x.useRef(null);
  x.useEffect(() => {
    n && (h(c ? { policyId: c.policyId, scopeType: c.scopeType, subjectId: c.subjectId ?? "", period: c.period, baseCreditUnits: c.baseCreditUnits } : { policyId: "", scopeType: "tenant", subjectId: "", period: "monthly", baseCreditUnits: 0 }), C((c == null ? void 0 : c.status) ?? "active"), b({}), _(void 0), R(!1));
  }, [n, c]);
  async function I(A) {
    A.preventDefault();
    const H = O2(p, r);
    if (b(H), Object.keys(H).length > 0) {
      queueMicrotask(() => {
        var V;
        return (V = O.current) == null ? void 0 : V.focus();
      });
      return;
    }
    R(!0), _(void 0);
    try {
      c ? await y0(o, { policyId: c.policyId, expectedRevision: c.revision, baseCreditUnits: p.baseCreditUnits, status: y }) : await jw(o, p), a(!1), d();
    } catch (V) {
      _(Wu(V));
    } finally {
      R(!1);
    }
  }
  const N = [
    { label: "企业默认月额度 (500万)", policyId: "quota-tenant-monthly", scopeType: "tenant", period: "monthly", baseCreditUnits: 5e6 },
    { label: "研发成员月额度 (50万)", policyId: "quota-dev-monthly", scopeType: "role", period: "monthly", baseCreditUnits: 5e5 },
    { label: "高级工程师月额度 (200万)", policyId: "quota-senior-monthly", scopeType: "role", period: "monthly", baseCreditUnits: 2e6 },
    { label: "每日防刷限额 (10万/天)", policyId: "quota-daily-cap", scopeType: "tenant", period: "daily", baseCreditUnits: 1e5 }
  ];
  return /* @__PURE__ */ m.jsx(sb, { open: n, onOpenChange: (A) => {
    E || a(A);
  }, children: /* @__PURE__ */ m.jsx(cb, { title: r.text(c ? "editPolicy" : "createPolicy"), description: r.text(c ? "policyEditDescription" : "policyCreateDescription"), closeLabel: r.text("close"), restoreFocusRef: f, children: /* @__PURE__ */ m.jsxs("form", { className: "pu-form", noValidate: !0, onSubmit: I, children: [
    c ? null : /* @__PURE__ */ m.jsxs("div", { style: { display: "flex", flexWrap: "wrap", gap: "6px", alignItems: "center", marginBottom: "6px" }, children: [
      /* @__PURE__ */ m.jsx("span", { style: { fontSize: "12px", color: "#64748b" }, children: "快速模板：" }),
      N.map((A) => /* @__PURE__ */ m.jsx(Ie, { type: "button", variant: "ghost", onClick: () => h((H) => ({ ...H, policyId: A.policyId, scopeType: A.scopeType, period: A.period, baseCreditUnits: A.baseCreditUnits })), children: A.label }, A.policyId))
    ] }),
    /* @__PURE__ */ m.jsx(xb, { ref: O, errors: v, failure: w, t: r }),
    /* @__PURE__ */ m.jsxs("label", { children: [
      r.text("policyId"),
      /* @__PURE__ */ m.jsx(hl, { name: "policyId", disabled: !!c, autoFocus: !c, value: p.policyId, onChange: (A) => h({ ...p, policyId: A.target.value }) }),
      v.policyId ? /* @__PURE__ */ m.jsx("small", { className: "pu-field-error", children: v.policyId }) : null
    ] }),
    /* @__PURE__ */ m.jsxs("div", { className: "pu-form-grid", children: [
      /* @__PURE__ */ m.jsxs("label", { children: [
        r.text("scope"),
        /* @__PURE__ */ m.jsx(vn, { disabled: !!c, value: p.scopeType, onChange: (A) => h({ ...p, scopeType: A.target.value, subjectId: "" }), options: [{ value: "tenant", label: r.text("scopeTenant") }, { value: "organization", label: r.text("scopeOrgUnit") }, { value: "role", label: r.text("scopeRole") }, { value: "user", label: r.text("scopeUser") }] })
      ] }),
      /* @__PURE__ */ m.jsxs("label", { children: [
        r.text("period"),
        /* @__PURE__ */ m.jsx(vn, { disabled: !!c, value: p.period, onChange: (A) => h({ ...p, period: A.target.value }), options: [{ value: "daily", label: r.text("periodDaily") }, { value: "monthly", label: r.text("periodMonthly") }] })
      ] })
    ] }),
    p.scopeType !== "tenant" ? /* @__PURE__ */ m.jsxs("label", { children: [
      r.text("subjectId"),
      !c && p.scopeType === "user" && ((j = o.choices) != null && j.members) ? /* @__PURE__ */ m.jsx("praxis-choice", { config: {
        label: r.text("subjectId"),
        value: p.subjectId,
        load: o.choices.members,
        onPick: (A) => h({ ...p, subjectId: A })
      } }) : /* @__PURE__ */ m.jsx(hl, { disabled: !!c, value: p.subjectId, onChange: (A) => h({ ...p, subjectId: A.target.value }) }),
      v.subjectId ? /* @__PURE__ */ m.jsx("small", { className: "pu-field-error", children: v.subjectId }) : null
    ] }) : null,
    /* @__PURE__ */ m.jsxs("label", { children: [
      r.text("baseCredits"),
      /* @__PURE__ */ m.jsx(hl, { inputMode: "numeric", value: p.baseCreditUnits || "", onChange: (A) => h({ ...p, baseCreditUnits: Number(A.target.value) }) }),
      v.baseCreditUnits ? /* @__PURE__ */ m.jsx("small", { className: "pu-field-error", children: v.baseCreditUnits }) : null
    ] }),
    c ? /* @__PURE__ */ m.jsxs("label", { children: [
      r.text("status"),
      /* @__PURE__ */ m.jsx(vn, { value: y, onChange: (A) => C(A.target.value), options: [{ value: "active", label: r.text("statusActive") }, { value: "disabled", label: r.text("statusDisabled") }] })
    ] }) : null,
    /* @__PURE__ */ m.jsxs("div", { className: "pu-modal-actions", children: [
      /* @__PURE__ */ m.jsx(Ie, { type: "button", onClick: () => a(!1), disabled: E, children: r.text("cancel") }),
      /* @__PURE__ */ m.jsx(Ie, { variant: "primary", type: "submit", disabled: E, children: r.text(E ? "submitting" : c ? "save" : "create") })
    ] })
  ] }) }) });
}
function T2({ open: n, onOpenChange: a, host: o, t: r, policy: c, restoreFocusRef: f, onComplete: d }) {
  const [p, h] = x.useState(""), [y, C] = x.useState(1), v = /^\d+$/.test(p) ? Number(p) * y : 0, [b, w] = x.useState(""), [_, E] = x.useState(""), [R, O] = x.useState({}), [I, N] = x.useState(), [j, A] = x.useState(!1), H = x.useRef(null);
  x.useEffect(() => {
    n && (h(""), C(1), w(""), E(A2()), O({}), N(void 0), A(!1));
  }, [n]);
  async function V(G) {
    G.preventDefault();
    const W = {};
    if ((!Number.isSafeInteger(v) || v === 0) && (W.delta = r.text("nonZeroDelta")), (b.trim() !== b || b.length === 0 || b.length > 256 || /[<>\u0000-\u001f\u007f]/.test(b)) && (W.reason = r.text("plainTextReason")), O(W), Object.keys(W).length > 0) {
      queueMicrotask(() => {
        var te;
        return (te = H.current) == null ? void 0 : te.focus();
      });
      return;
    }
    if (c) {
      A(!0), N(void 0);
      try {
        await Nw(o, { adjustmentId: _, policyId: c.policyId, creditDeltaUnits: v, reason: b }), a(!1), d();
      } catch (te) {
        N(Wu(te));
      } finally {
        A(!1);
      }
    }
  }
  return /* @__PURE__ */ m.jsx(sb, { open: n, onOpenChange: (G) => {
    j || a(G);
  }, children: /* @__PURE__ */ m.jsx(cb, { title: r.text("adjustCredits"), description: r.text("adjustDescription"), closeLabel: r.text("close"), restoreFocusRef: f, children: /* @__PURE__ */ m.jsxs("form", { className: "pu-form", noValidate: !0, onSubmit: V, children: [
    /* @__PURE__ */ m.jsx("div", { className: "pu-context-row", children: /* @__PURE__ */ m.jsx("code", { children: c == null ? void 0 : c.policyId }) }),
    /* @__PURE__ */ m.jsx(xb, { ref: H, errors: R, failure: I, t: r }),
    /* @__PURE__ */ m.jsx("div", { role: "group", className: "pu-delta", "aria-label": r.text("creditDirection"), children: [1, -1].map((G) => /* @__PURE__ */ m.jsx(
      Ie,
      {
        type: "button",
        disabled: j,
        "aria-pressed": G === y,
        onClick: () => C(G),
        children: r.text(G === 1 ? "creditIncrease" : "creditDecrease")
      },
      G
    )) }),
    /* @__PURE__ */ m.jsxs("label", { children: [
      /* @__PURE__ */ m.jsxs("span", { className: "praxis-title", children: [
        r.text("creditDelta"),
        /* @__PURE__ */ m.jsx("praxis-tip", { label: r.text("creditDelta"), text: r.text("currentPeriodOnly") })
      ] }),
      /* @__PURE__ */ m.jsx(hl, { autoFocus: !0, inputMode: "numeric", disabled: j, value: p, onChange: (G) => h(G.target.value) }),
      R.delta ? /* @__PURE__ */ m.jsx("small", { className: "pu-field-error", children: R.delta }) : null
    ] }),
    Number.isSafeInteger(v) && v !== 0 && /* @__PURE__ */ m.jsxs("output", { className: "pu-delta-preview", children: [
      r.text("creditChangePreview"),
      " ",
      /* @__PURE__ */ m.jsxs("strong", { children: [
        v > 0 ? "+" : "",
        v
      ] })
    ] }),
    /* @__PURE__ */ m.jsxs("label", { children: [
      r.text("adjustmentReason"),
      /* @__PURE__ */ m.jsx(d2, { rows: 4, value: b, onChange: (G) => w(G.target.value) }),
      R.reason ? /* @__PURE__ */ m.jsx("small", { className: "pu-field-error", children: R.reason }) : null
    ] }),
    /* @__PURE__ */ m.jsxs("div", { className: "pu-modal-actions", children: [
      /* @__PURE__ */ m.jsx(Ie, { type: "button", onClick: () => a(!1), disabled: j, children: r.text("cancel") }),
      /* @__PURE__ */ m.jsx(Ie, { variant: "primary", type: "submit", disabled: j, children: r.text(j ? "submitting" : "applyAdjustment") })
    ] })
  ] }) }) });
}
const xb = Ui.forwardRef(function({ errors: a, failure: o, t: r }, c) {
  const f = Object.values(a);
  return !o && f.length === 0 ? null : /* @__PURE__ */ m.jsxs("div", { className: "pu-form-errors", role: "alert", tabIndex: -1, ref: c, children: [
    /* @__PURE__ */ m.jsx("strong", { children: r.text("formProblem") }),
    /* @__PURE__ */ m.jsxs("ul", { children: [
      o ? /* @__PURE__ */ m.jsx("li", { children: bb(r, o) }) : null,
      f.map((d) => /* @__PURE__ */ m.jsx("li", { children: d }, d))
    ] })
  ] });
});
function O2(n, a) {
  const o = {};
  return e0.test(n.policyId) || (o.policyId = n.policyId ? a.text("identifierInvalid") : a.text("fieldRequired")), n.scopeType !== "tenant" && !e0.test(n.subjectId) && (o.subjectId = n.subjectId ? a.text("identifierInvalid") : a.text("fieldRequired")), (!Number.isSafeInteger(n.baseCreditUnits) || n.baseCreditUnits < 1) && (o.baseCreditUnits = a.text("positiveCredits")), o;
}
function A2() {
  const n = new Uint8Array(16);
  return crypto.getRandomValues(n), `adjustment-${Array.from(n, (a) => a.toString(16).padStart(2, "0")).join("")}`;
}
function Wu(n) {
  return n instanceof Dt ? n : new Dt(0, "request_failed");
}
function bb(n, a) {
  return a.status === 409 ? n.text("conflictMessage") : a.status === 429 ? n.text("rateLimitMessage") : a.status === 401 || a.status === 403 ? n.text("permissionDenied") : a.code === "identity_unavailable" || a.code === "rate_limit_unavailable" ? n.text("identityUnavailable") : n.text("unavailable");
}
const es = "praxis-llm-usage-module-v0.2.11";
let Ia = 0;
function Sb(n, a, o) {
  if (!(n instanceof HTMLElement)) throw new TypeError("Praxis Usage mount container is invalid");
  if (v0(a), !a.hasCapability(h0[o])) throw new TypeError("Praxis Usage capability is missing");
  Cb(), Ia += 1;
  const r = i0.createRoot(n);
  r.render(/* @__PURE__ */ m.jsx(y2, { host: a, scope: o }));
  let c = !0;
  return {
    unmount() {
      var f;
      c && (c = !1, r.unmount(), Ia -= 1, Ia === 0 && ((f = document.querySelector(`style[data-praxis-module="${es}"]`)) == null || f.remove()));
    }
  };
}
function D2(n, a) {
  return Sb(n, a, "own");
}
function M2(n, a) {
  return Sb(n, a, "tenant");
}
function j2(n, a) {
  if (!(n instanceof HTMLElement)) throw new TypeError("Praxis Usage mount container is invalid");
  if (v0(a), !a.hasCapability(Od.policyManage)) throw new TypeError("Praxis Usage policy capability is missing");
  Cb(), Ia += 1;
  const o = i0.createRoot(n);
  o.render(/* @__PURE__ */ m.jsx(R2, { host: a }));
  let r = !0;
  return {
    unmount() {
      var c;
      r && (r = !1, o.unmount(), Ia -= 1, Ia === 0 && ((c = document.querySelector(`style[data-praxis-module="${es}"]`)) == null || c.remove()));
    }
  };
}
function Cb() {
  if (document.querySelector(`style[data-praxis-module="${es}"]`)) return;
  const n = document.createElement("style");
  n.dataset.praxisModule = es, n.textContent = A1, document.head.append(n);
}
var n0;
(n0 = window.__PRAXIS_CONSOLE_SOURCE_MODULE_REGISTRY_V1__) == null || n0.register({
  moduleKey: "praxis-llm-usage",
  ownerService: "praxis-llm-usage",
  version: "0.2.11",
  exports: { mountPraxisUsageOwnModule: D2, mountPraxisUsageTenantModule: M2, mountPraxisUsagePolicyModule: j2 }
});
export {
  D2 as mountPraxisUsageOwnModule,
  j2 as mountPraxisUsagePolicyModule,
  M2 as mountPraxisUsageTenantModule
};
