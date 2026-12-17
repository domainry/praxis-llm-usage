var zy = (n) => {
  throw TypeError(n);
};
var Uy = (n, i, o) => i.has(n) || zy("Cannot " + o);
var Mt = (n, i, o) => (Uy(n, i, "read from private field"), o ? o.call(n) : i.get(n)), Iy = (n, i, o) => i.has(n) ? zy("Cannot add the same private member more than once") : i instanceof WeakSet ? i.add(n) : i.set(n, o), xf = (n, i, o, r) => (Uy(n, i, "write to private field"), r ? r.call(n, o) : i.set(n, o), o);
function yw(n, i) {
  for (var o = 0; o < i.length; o++) {
    const r = i[o];
    if (typeof r != "string" && !Array.isArray(r)) {
      for (const c in r)
        if (c !== "default" && !(c in n)) {
          const d = Object.getOwnPropertyDescriptor(r, c);
          d && Object.defineProperty(n, c, d.get ? d : {
            enumerable: !0,
            get: () => r[c]
          });
        }
    }
  }
  return Object.freeze(Object.defineProperty(n, Symbol.toStringTag, { value: "Module" }));
}
function xw(n) {
  return n && n.__esModule && Object.prototype.hasOwnProperty.call(n, "default") ? n.default : n;
}
var bf = { exports: {} }, lr = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Ly;
function bw() {
  if (Ly) return lr;
  Ly = 1;
  var n = Symbol.for("react.transitional.element"), i = Symbol.for("react.fragment");
  function o(r, c, d) {
    var f = null;
    if (d !== void 0 && (f = "" + d), c.key !== void 0 && (f = "" + c.key), "key" in c) {
      d = {};
      for (var p in c)
        p !== "key" && (d[p] = c[p]);
    } else d = c;
    return c = d.ref, {
      $$typeof: n,
      type: r,
      key: f,
      ref: c !== void 0 ? c : null,
      props: d
    };
  }
  return lr.Fragment = i, lr.jsx = o, lr.jsxs = o, lr;
}
var Hy;
function Sw() {
  return Hy || (Hy = 1, bf.exports = bw()), bf.exports;
}
var g = Sw(), Sf = { exports: {} }, ar = {}, Cf = { exports: {} }, wf = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Py;
function Cw() {
  return Py || (Py = 1, (function(n) {
    function i(F, te) {
      var J = F.length;
      F.push(te);
      e: for (; 0 < J; ) {
        var de = J - 1 >>> 1, ne = F[de];
        if (0 < c(ne, te))
          F[de] = te, F[J] = ne, J = de;
        else break e;
      }
    }
    function o(F) {
      return F.length === 0 ? null : F[0];
    }
    function r(F) {
      if (F.length === 0) return null;
      var te = F[0], J = F.pop();
      if (J !== te) {
        F[0] = J;
        e: for (var de = 0, ne = F.length, _e = ne >>> 1; de < _e; ) {
          var je = 2 * (de + 1) - 1, ke = F[je], j = je + 1, Y = F[j];
          if (0 > c(ke, J))
            j < ne && 0 > c(Y, ke) ? (F[de] = Y, F[j] = J, de = j) : (F[de] = ke, F[je] = J, de = je);
          else if (j < ne && 0 > c(Y, J))
            F[de] = Y, F[j] = J, de = j;
          else break e;
        }
      }
      return te;
    }
    function c(F, te) {
      var J = F.sortIndex - te.sortIndex;
      return J !== 0 ? J : F.id - te.id;
    }
    if (n.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var d = performance;
      n.unstable_now = function() {
        return d.now();
      };
    } else {
      var f = Date, p = f.now();
      n.unstable_now = function() {
        return f.now() - p;
      };
    }
    var h = [], y = [], b = 1, v = null, S = 3, w = !1, _ = !1, E = !1, R = !1, T = typeof setTimeout == "function" ? setTimeout : null, D = typeof clearTimeout == "function" ? clearTimeout : null, O = typeof setImmediate < "u" ? setImmediate : null;
    function z(F) {
      for (var te = o(y); te !== null; ) {
        if (te.callback === null) r(y);
        else if (te.startTime <= F)
          r(y), te.sortIndex = te.expirationTime, i(h, te);
        else break;
        te = o(y);
      }
    }
    function A(F) {
      if (E = !1, z(F), !_)
        if (o(h) !== null)
          _ = !0, U || (U = !0, oe());
        else {
          var te = o(y);
          te !== null && ye(A, te.startTime - F);
        }
    }
    var U = !1, I = -1, G = 5, Z = -1;
    function le() {
      return R ? !0 : !(n.unstable_now() - Z < G);
    }
    function ie() {
      if (R = !1, U) {
        var F = n.unstable_now();
        Z = F;
        var te = !0;
        try {
          e: {
            _ = !1, E && (E = !1, D(I), I = -1), w = !0;
            var J = S;
            try {
              t: {
                for (z(F), v = o(h); v !== null && !(v.expirationTime > F && le()); ) {
                  var de = v.callback;
                  if (typeof de == "function") {
                    v.callback = null, S = v.priorityLevel;
                    var ne = de(
                      v.expirationTime <= F
                    );
                    if (F = n.unstable_now(), typeof ne == "function") {
                      v.callback = ne, z(F), te = !0;
                      break t;
                    }
                    v === o(h) && r(h), z(F);
                  } else r(h);
                  v = o(h);
                }
                if (v !== null) te = !0;
                else {
                  var _e = o(y);
                  _e !== null && ye(
                    A,
                    _e.startTime - F
                  ), te = !1;
                }
              }
              break e;
            } finally {
              v = null, S = J, w = !1;
            }
            te = void 0;
          }
        } finally {
          te ? oe() : U = !1;
        }
      }
    }
    var oe;
    if (typeof O == "function")
      oe = function() {
        O(ie);
      };
    else if (typeof MessageChannel < "u") {
      var fe = new MessageChannel(), me = fe.port2;
      fe.port1.onmessage = ie, oe = function() {
        me.postMessage(null);
      };
    } else
      oe = function() {
        T(ie, 0);
      };
    function ye(F, te) {
      I = T(function() {
        F(n.unstable_now());
      }, te);
    }
    n.unstable_IdlePriority = 5, n.unstable_ImmediatePriority = 1, n.unstable_LowPriority = 4, n.unstable_NormalPriority = 3, n.unstable_Profiling = null, n.unstable_UserBlockingPriority = 2, n.unstable_cancelCallback = function(F) {
      F.callback = null;
    }, n.unstable_forceFrameRate = function(F) {
      0 > F || 125 < F ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : G = 0 < F ? Math.floor(1e3 / F) : 5;
    }, n.unstable_getCurrentPriorityLevel = function() {
      return S;
    }, n.unstable_next = function(F) {
      switch (S) {
        case 1:
        case 2:
        case 3:
          var te = 3;
          break;
        default:
          te = S;
      }
      var J = S;
      S = te;
      try {
        return F();
      } finally {
        S = J;
      }
    }, n.unstable_requestPaint = function() {
      R = !0;
    }, n.unstable_runWithPriority = function(F, te) {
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
      var J = S;
      S = F;
      try {
        return te();
      } finally {
        S = J;
      }
    }, n.unstable_scheduleCallback = function(F, te, J) {
      var de = n.unstable_now();
      switch (typeof J == "object" && J !== null ? (J = J.delay, J = typeof J == "number" && 0 < J ? de + J : de) : J = de, F) {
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
      return ne = J + ne, F = {
        id: b++,
        callback: te,
        priorityLevel: F,
        startTime: J,
        expirationTime: ne,
        sortIndex: -1
      }, J > de ? (F.sortIndex = J, i(y, F), o(h) === null && F === o(y) && (E ? (D(I), I = -1) : E = !0, ye(A, J - de))) : (F.sortIndex = ne, i(h, F), _ || w || (_ = !0, U || (U = !0, oe()))), F;
    }, n.unstable_shouldYield = le, n.unstable_wrapCallback = function(F) {
      var te = S;
      return function() {
        var J = S;
        S = te;
        try {
          return F.apply(this, arguments);
        } finally {
          S = J;
        }
      };
    };
  })(wf)), wf;
}
var Vy;
function ww() {
  return Vy || (Vy = 1, Cf.exports = Cw()), Cf.exports;
}
var _f = { exports: {} }, Me = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var By;
function _w() {
  if (By) return Me;
  By = 1;
  var n = Symbol.for("react.transitional.element"), i = Symbol.for("react.portal"), o = Symbol.for("react.fragment"), r = Symbol.for("react.strict_mode"), c = Symbol.for("react.profiler"), d = Symbol.for("react.consumer"), f = Symbol.for("react.context"), p = Symbol.for("react.forward_ref"), h = Symbol.for("react.suspense"), y = Symbol.for("react.memo"), b = Symbol.for("react.lazy"), v = Symbol.for("react.activity"), S = Symbol.for("react.view_transition"), w = Symbol.iterator;
  function _(j) {
    return j === null || typeof j != "object" ? null : (j = w && j[w] || j["@@iterator"], typeof j == "function" ? j : null);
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
  }, R = Object.assign, T = {};
  function D(j, Y, $) {
    this.props = j, this.context = Y, this.refs = T, this.updater = $ || E;
  }
  D.prototype.isReactComponent = {}, D.prototype.setState = function(j, Y) {
    if (typeof j != "object" && typeof j != "function" && j != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, j, Y, "setState");
  }, D.prototype.forceUpdate = function(j) {
    this.updater.enqueueForceUpdate(this, j, "forceUpdate");
  };
  function O() {
  }
  O.prototype = D.prototype;
  function z(j, Y, $) {
    this.props = j, this.context = Y, this.refs = T, this.updater = $ || E;
  }
  var A = z.prototype = new O();
  A.constructor = z, R(A, D.prototype), A.isPureReactComponent = !0;
  var U = Array.isArray;
  function I() {
  }
  var G = { H: null, A: null, T: null, S: null }, Z = Object.prototype.hasOwnProperty;
  function le(j, Y, $) {
    var ee = $.ref;
    return {
      $$typeof: n,
      type: j,
      key: Y,
      ref: ee !== void 0 ? ee : null,
      props: $
    };
  }
  function ie(j, Y) {
    return le(j.type, Y, j.props);
  }
  function oe(j) {
    return typeof j == "object" && j !== null && j.$$typeof === n;
  }
  function fe(j) {
    var Y = { "=": "=0", ":": "=2" };
    return "$" + j.replace(/[=:]/g, function($) {
      return Y[$];
    });
  }
  var me = /\/+/g;
  function ye(j, Y) {
    return typeof j == "object" && j !== null && j.key != null ? fe("" + j.key) : Y.toString(36);
  }
  function F(j) {
    switch (j.status) {
      case "fulfilled":
        return j.value;
      case "rejected":
        throw j.reason;
      default:
        switch (typeof j.status == "string" ? j.then(I, I) : (j.status = "pending", j.then(
          function(Y) {
            j.status === "pending" && (j.status = "fulfilled", j.value = Y);
          },
          function(Y) {
            j.status === "pending" && (j.status = "rejected", j.reason = Y);
          }
        )), j.status) {
          case "fulfilled":
            return j.value;
          case "rejected":
            throw j.reason;
        }
    }
    throw j;
  }
  function te(j, Y, $, ee, ue) {
    var he = typeof j;
    (he === "undefined" || he === "boolean") && (j = null);
    var W = !1;
    if (j === null) W = !0;
    else
      switch (he) {
        case "bigint":
        case "string":
        case "number":
          W = !0;
          break;
        case "object":
          switch (j.$$typeof) {
            case n:
            case i:
              W = !0;
              break;
            case b:
              return W = j._init, te(
                W(j._payload),
                Y,
                $,
                ee,
                ue
              );
          }
      }
    if (W)
      return ue = ue(j), W = ee === "" ? "." + ye(j, 0) : ee, U(ue) ? ($ = "", W != null && ($ = W.replace(me, "$&/") + "/"), te(ue, Y, $, "", function(Se) {
        return Se;
      })) : ue != null && (oe(ue) && (ue = ie(
        ue,
        $ + (ue.key == null || j && j.key === ue.key ? "" : ("" + ue.key).replace(
          me,
          "$&/"
        ) + "/") + W
      )), Y.push(ue)), 1;
    W = 0;
    var ae = ee === "" ? "." : ee + ":";
    if (U(j))
      for (var se = 0; se < j.length; se++)
        ee = j[se], he = ae + ye(ee, se), W += te(
          ee,
          Y,
          $,
          he,
          ue
        );
    else if (se = _(j), typeof se == "function")
      for (j = se.call(j), se = 0; !(ee = j.next()).done; )
        ee = ee.value, he = ae + ye(ee, se++), W += te(
          ee,
          Y,
          $,
          he,
          ue
        );
    else if (he === "object") {
      if (typeof j.then == "function")
        return te(
          F(j),
          Y,
          $,
          ee,
          ue
        );
      throw Y = String(j), Error(
        "Objects are not valid as a React child (found: " + (Y === "[object Object]" ? "object with keys {" + Object.keys(j).join(", ") + "}" : Y) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return W;
  }
  function J(j, Y, $) {
    if (j == null) return j;
    var ee = [], ue = 0;
    return te(j, ee, "", "", function(he) {
      return Y.call($, he, ue++);
    }), ee;
  }
  function de(j) {
    if (j._status === -1) {
      var Y = j._result, $ = Y();
      $.then(
        function(ee) {
          (j._status === 0 || j._status === -1) && (j._status = 1, j._result = ee, $.status === void 0 && ($.status = "fulfilled", $.value = ee));
        },
        function(ee) {
          (j._status === 0 || j._status === -1) && (j._status = 2, j._result = ee, $.status === void 0 && ($.status = "rejected", $.reason = ee));
        }
      ), j._status === -1 && (j._status = 0, j._result = $);
    }
    if (j._status === 1) return j._result.default;
    throw j._result;
  }
  var ne = typeof reportError == "function" ? reportError : function(j) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var Y = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof j == "object" && j !== null && typeof j.message == "string" ? String(j.message) : String(j),
        error: j
      });
      if (!window.dispatchEvent(Y)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", j);
      return;
    }
    console.error(j);
  };
  function _e(j) {
    var Y = G.T, $ = {};
    $.types = Y !== null ? Y.types : null, G.T = $;
    try {
      var ee = j(), ue = G.S;
      ue !== null && ue($, ee), typeof ee == "object" && ee !== null && typeof ee.then == "function" && ee.then(I, ne);
    } catch (he) {
      ne(he);
    } finally {
      Y !== null && $.types !== null && (Y.types = $.types), G.T = Y;
    }
  }
  function je(j) {
    var Y = G.T;
    if (Y !== null) {
      var $ = Y.types;
      $ === null ? Y.types = [j] : $.indexOf(j) === -1 && $.push(j);
    } else _e(je.bind(null, j));
  }
  var ke = {
    map: J,
    forEach: function(j, Y, $) {
      J(
        j,
        function() {
          Y.apply(this, arguments);
        },
        $
      );
    },
    count: function(j) {
      var Y = 0;
      return J(j, function() {
        Y++;
      }), Y;
    },
    toArray: function(j) {
      return J(j, function(Y) {
        return Y;
      }) || [];
    },
    only: function(j) {
      if (!oe(j))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return j;
    }
  };
  return Me.Activity = v, Me.Children = ke, Me.Component = D, Me.Fragment = o, Me.Profiler = c, Me.PureComponent = z, Me.StrictMode = r, Me.Suspense = h, Me.ViewTransition = S, Me.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = G, Me.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(j) {
      return G.H.useMemoCache(j);
    }
  }, Me.addTransitionType = je, Me.cache = function(j) {
    return function() {
      return j.apply(null, arguments);
    };
  }, Me.cacheSignal = function() {
    return null;
  }, Me.cloneElement = function(j, Y, $) {
    if (j == null)
      throw Error(
        "The argument must be a React element, but you passed " + j + "."
      );
    var ee = R({}, j.props), ue = j.key;
    if (Y != null)
      for (he in Y.key !== void 0 && (ue = "" + Y.key), Y)
        !Z.call(Y, he) || he === "key" || he === "__self" || he === "__source" || he === "ref" && Y.ref === void 0 || (ee[he] = Y[he]);
    var he = arguments.length - 2;
    if (he === 1) ee.children = $;
    else if (1 < he) {
      for (var W = Array(he), ae = 0; ae < he; ae++)
        W[ae] = arguments[ae + 2];
      ee.children = W;
    }
    return le(j.type, ue, ee);
  }, Me.createContext = function(j) {
    return j = {
      $$typeof: f,
      _currentValue: j,
      _currentValue2: j,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, j.Provider = j, j.Consumer = {
      $$typeof: d,
      _context: j
    }, j;
  }, Me.createElement = function(j, Y, $) {
    var ee, ue = {}, he = null;
    if (Y != null)
      for (ee in Y.key !== void 0 && (he = "" + Y.key), Y)
        Z.call(Y, ee) && ee !== "key" && ee !== "__self" && ee !== "__source" && (ue[ee] = Y[ee]);
    var W = arguments.length - 2;
    if (W === 1) ue.children = $;
    else if (1 < W) {
      for (var ae = Array(W), se = 0; se < W; se++)
        ae[se] = arguments[se + 2];
      ue.children = ae;
    }
    if (j && j.defaultProps)
      for (ee in W = j.defaultProps, W)
        ue[ee] === void 0 && (ue[ee] = W[ee]);
    return le(j, he, ue);
  }, Me.createRef = function() {
    return { current: null };
  }, Me.forwardRef = function(j) {
    return { $$typeof: p, render: j };
  }, Me.isValidElement = oe, Me.lazy = function(j) {
    return {
      $$typeof: b,
      _payload: { _status: -1, _result: j },
      _init: de
    };
  }, Me.memo = function(j, Y) {
    return {
      $$typeof: y,
      type: j,
      compare: Y === void 0 ? null : Y
    };
  }, Me.startTransition = _e, Me.unstable_useCacheRefresh = function() {
    return G.H.useCacheRefresh();
  }, Me.use = function(j) {
    return G.H.use(j);
  }, Me.useActionState = function(j, Y, $) {
    return G.H.useActionState(j, Y, $);
  }, Me.useCallback = function(j, Y) {
    return G.H.useCallback(j, Y);
  }, Me.useContext = function(j) {
    return G.H.useContext(j);
  }, Me.useDebugValue = function() {
  }, Me.useDeferredValue = function(j, Y) {
    return G.H.useDeferredValue(j, Y);
  }, Me.useEffect = function(j, Y) {
    return G.H.useEffect(j, Y);
  }, Me.useEffectEvent = function(j) {
    return G.H.useEffectEvent(j);
  }, Me.useId = function() {
    return G.H.useId();
  }, Me.useImperativeHandle = function(j, Y, $) {
    return G.H.useImperativeHandle(j, Y, $);
  }, Me.useInsertionEffect = function(j, Y) {
    return G.H.useInsertionEffect(j, Y);
  }, Me.useLayoutEffect = function(j, Y) {
    return G.H.useLayoutEffect(j, Y);
  }, Me.useMemo = function(j, Y) {
    return G.H.useMemo(j, Y);
  }, Me.useOptimistic = function(j, Y) {
    return G.H.useOptimistic(j, Y);
  }, Me.useReducer = function(j, Y, $) {
    return G.H.useReducer(j, Y, $);
  }, Me.useRef = function(j) {
    return G.H.useRef(j);
  }, Me.useState = function(j) {
    return G.H.useState(j);
  }, Me.useSyncExternalStore = function(j, Y, $) {
    return G.H.useSyncExternalStore(
      j,
      Y,
      $
    );
  }, Me.useTransition = function() {
    return G.H.useTransition();
  }, Me.version = "19.3.1", Me;
}
var qy;
function Sp() {
  return qy || (qy = 1, _f.exports = _w()), _f.exports;
}
var Ef = { exports: {} }, At = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Gy;
function Ew() {
  if (Gy) return At;
  Gy = 1;
  var n = Sp();
  function i(b) {
    var v = "https://react.dev/errors/" + b;
    if (1 < arguments.length) {
      v += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var S = 2; S < arguments.length; S++)
        v += "&args[]=" + encodeURIComponent(arguments[S]);
    }
    return "Minified React error #" + b + "; visit " + v + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function o() {
  }
  var r = {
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
  }, c = Symbol.for("react.portal"), d = Symbol.for("react.recoverable"), f = Symbol.for("react.optimistic_key");
  function p(b, v, S) {
    var w = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: c,
      key: w == null ? null : w === f ? f : "" + w,
      children: b,
      containerInfo: v,
      implementation: S
    };
  }
  var h = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function y(b, v) {
    if (b === "font") return "";
    if (typeof v == "string")
      return v === "use-credentials" ? v : "";
  }
  return At.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = r, At.browser = function(b) {
    return { $$typeof: d, _reason: b };
  }, At.createPortal = function(b, v) {
    var S = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!v || v.nodeType !== 1 && v.nodeType !== 9 && v.nodeType !== 11)
      throw Error(i(299));
    return p(b, v, null, S);
  }, At.flushSync = function(b) {
    var v = h.T, S = r.p;
    try {
      if (h.T = null, r.p = 2, b) return b();
    } finally {
      h.T = v, r.p = S, r.d.f();
    }
  }, At.preconnect = function(b, v) {
    typeof b == "string" && (v ? (v = v.crossOrigin, v = typeof v == "string" ? v === "use-credentials" ? v : "" : void 0) : v = null, r.d.C(b, v));
  }, At.prefetchDNS = function(b) {
    typeof b == "string" && r.d.D(b);
  }, At.preinit = function(b, v) {
    if (typeof b == "string" && v && typeof v.as == "string") {
      var S = v.as, w = y(S, v.crossOrigin), _ = typeof v.integrity == "string" ? v.integrity : void 0, E = typeof v.fetchPriority == "string" ? v.fetchPriority : void 0;
      S === "style" ? r.d.S(
        b,
        typeof v.precedence == "string" ? v.precedence : void 0,
        {
          crossOrigin: w,
          integrity: _,
          fetchPriority: E
        }
      ) : S === "script" && r.d.X(b, {
        crossOrigin: w,
        integrity: _,
        fetchPriority: E,
        nonce: typeof v.nonce == "string" ? v.nonce : void 0
      });
    }
  }, At.preinitModule = function(b, v) {
    if (typeof b == "string")
      if (typeof v == "object" && v !== null) {
        if (v.as == null || v.as === "script") {
          var S = y(
            v.as,
            v.crossOrigin
          );
          r.d.M(b, {
            crossOrigin: S,
            integrity: typeof v.integrity == "string" ? v.integrity : void 0,
            nonce: typeof v.nonce == "string" ? v.nonce : void 0,
            fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0
          });
        }
      } else v == null && r.d.M(b);
  }, At.preload = function(b, v) {
    if (typeof b == "string" && typeof v == "object" && v !== null && typeof v.as == "string") {
      var S = v.as, w = y(S, v.crossOrigin);
      r.d.L(b, S, {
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
  }, At.preloadModule = function(b, v) {
    if (typeof b == "string")
      if (v) {
        var S = y(v.as, v.crossOrigin);
        r.d.m(b, {
          as: typeof v.as == "string" && v.as !== "script" ? v.as : void 0,
          crossOrigin: S,
          integrity: typeof v.integrity == "string" ? v.integrity : void 0,
          nonce: typeof v.nonce == "string" ? v.nonce : void 0,
          fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0
        });
      } else r.d.m(b);
  }, At.requestFormReset = function(b) {
    r.d.r(b);
  }, At.unstable_batchedUpdates = function(b, v) {
    return b(v);
  }, At.useFormState = function(b, v, S) {
    return h.H.useFormState(b, v, S);
  }, At.useFormStatus = function() {
    return h.H.useHostTransitionStatus();
  }, At.version = "19.3.1", At;
}
var ky;
function H0() {
  if (ky) return Ef.exports;
  ky = 1;
  function n() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
      } catch (i) {
        console.error(i);
      }
  }
  return n(), Ef.exports = Ew(), Ef.exports;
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
var Fy;
function Rw() {
  if (Fy) return ar;
  Fy = 1;
  var n = ww(), i = Sp(), o = H0();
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
  function d(e) {
    for (var t = e, l = t; l && !l.alternate; )
      t = l, (t.flags & 4098) !== 0 && (e = t.return), l = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? e : null;
  }
  function f(e) {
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
    if (d(e) !== e)
      throw Error(r(188));
  }
  function y(e) {
    var t = e.alternate;
    if (!t) {
      if (t = d(e), t === null) throw Error(r(188));
      return t !== e ? null : e;
    }
    for (var l = e, a = t; ; ) {
      var u = l.return;
      if (u === null) break;
      var s = u.alternate;
      if (s === null) {
        if (a = u.return, a !== null) {
          l = a;
          continue;
        }
        break;
      }
      if (u.child === s.child) {
        for (s = u.child; s; ) {
          if (s === l) return h(u), e;
          if (s === a) return h(u), t;
          s = s.sibling;
        }
        throw Error(r(188));
      }
      if (l.return !== a.return) l = u, a = s;
      else {
        for (var m = !1, C = u.child; C; ) {
          if (C === l) {
            m = !0, l = u, a = s;
            break;
          }
          if (C === a) {
            m = !0, a = u, l = s;
            break;
          }
          C = C.sibling;
        }
        if (!m) {
          for (C = s.child; C; ) {
            if (C === l) {
              m = !0, l = s, a = u;
              break;
            }
            if (C === a) {
              m = !0, a = s, l = u;
              break;
            }
            C = C.sibling;
          }
          if (!m) throw Error(r(189));
        }
      }
      if (l.alternate !== a) throw Error(r(190));
    }
    if (l.tag !== 3) throw Error(r(188));
    return l.stateNode.current === l ? e : t;
  }
  function b(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = b(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  function v(e, t, l, a, u, s) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && l(e, a, u, s) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && v(
        e.child,
        t,
        l,
        a,
        u,
        s
      ))
        return !0;
      e = e.sibling;
    }
    return !1;
  }
  function S(e) {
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
    var t = [null, null], l = S(e);
    return l === null || E(
      t,
      e,
      l.child,
      { foundSelf: !1 }
    ), t;
  }
  function E(e, t, l, a) {
    for (; l !== null; ) {
      if (l === t) a.foundSelf = !0;
      else if (l.tag === 5 || l.tag === 27 || l.tag === 6) {
        if (a.foundSelf) return e[1] = l, !0;
        e[0] = l;
      } else if ((l.tag !== 22 || l.memoizedState === null) && E(
        e,
        t,
        l.child,
        a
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
  var T = null, D = null;
  function O(e, t, l) {
    return e === l ? !0 : e === t ? (T = e, !0) : !1;
  }
  function z(e, t, l) {
    return e === l ? (D = e, !1) : e === t ? (D !== null && (T = e), !0) : !1;
  }
  function A(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function U(e, t, l) {
    for (var a = 0, u = e; u; u = l(u)) a++;
    u = 0;
    for (var s = t; s; s = l(s)) u++;
    for (; 0 < a - u; ) e = l(e), a--;
    for (; 0 < u - a; ) t = l(t), u--;
    for (; a--; ) {
      if (e === t || t !== null && e === t.alternate)
        return e;
      e = l(e), t = l(t);
    }
    return null;
  }
  var I = Object.assign, G = Symbol.for("react.element"), Z = Symbol.for("react.transitional.element"), le = Symbol.for("react.portal"), ie = Symbol.for("react.fragment"), oe = Symbol.for("react.strict_mode"), fe = Symbol.for("react.profiler"), me = Symbol.for("react.consumer"), ye = Symbol.for("react.context"), F = Symbol.for("react.forward_ref"), te = Symbol.for("react.suspense"), J = Symbol.for("react.suspense_list"), de = Symbol.for("react.memo"), ne = Symbol.for("react.lazy"), _e = Symbol.for("react.activity"), je = Symbol.for("react.legacy_hidden"), ke = Symbol.for("react.memo_cache_sentinel"), j = Symbol.for("react.view_transition"), Y = Symbol.for("react.recoverable"), $ = Symbol.iterator;
  function ee(e) {
    return e === null || typeof e != "object" ? null : (e = $ && e[$] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var ue = Symbol.for("react.client.reference");
  function he(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === ue ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case ie:
        return "Fragment";
      case fe:
        return "Profiler";
      case oe:
        return "StrictMode";
      case te:
        return "Suspense";
      case J:
        return "SuspenseList";
      case _e:
        return "Activity";
      case j:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case le:
          return "Portal";
        case ye:
          return e.displayName || "Context";
        case me:
          return (e._context.displayName || "Context") + ".Consumer";
        case F:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case de:
          return t = e.displayName || null, t !== null ? t : he(e.type) || "Memo";
        case ne:
          t = e._payload, e = e._init;
          try {
            return he(e(t));
          } catch {
          }
      }
    return null;
  }
  var W = Array.isArray, ae = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, se = o.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Se = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Ce = [], K = -1;
  function xe(e) {
    return { current: e };
  }
  function ge(e) {
    0 > K || (e.current = Ce[K], Ce[K] = null, K--);
  }
  function Ae(e, t) {
    K++, Ce[K] = e.current, e.current = t;
  }
  var Nt = xe(null), In = xe(null), pn = xe(null), Qt = xe(null);
  function va(e, t) {
    switch (Ae(pn, t), Ae(In, e), Ae(Nt, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? Gv(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = Gv(t), e = kv(t, e);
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
    ge(Nt), Ae(Nt, e);
  }
  function zt() {
    ge(Nt), ge(In), ge(pn);
  }
  function ya(e) {
    var t = e.memoizedState;
    t !== null && (Vi._currentValue = t.memoizedState, Ae(Qt, e)), t = Nt.current;
    var l = kv(t, e.type);
    t !== l && (Ae(In, e), Ae(Nt, l));
  }
  function xa(e) {
    In.current === e && (ge(Nt), ge(In)), Qt.current === e && (ge(Qt), Vi._currentValue = Se);
  }
  var Za, ba;
  function k(e) {
    if (Za === void 0)
      try {
        throw Error();
      } catch (l) {
        var t = l.stack.trim().match(/\n( *(at )?)/);
        Za = t && t[1] || "", ba = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Za + e + ba;
  }
  var ce = !1;
  function He(e, t) {
    if (!e || ce) return "";
    ce = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var Q = function() {
                throw Error();
              };
              if (Object.defineProperty(Q.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(Q, []);
                } catch (re) {
                  var L = re;
                }
                Reflect.construct(e, [], Q);
              } else {
                try {
                  Q.call();
                } catch (re) {
                  L = re;
                }
                Q = !1;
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
                  }), Q = !0, new e();
                } finally {
                  Q && (B !== void 0 ? Object.defineProperty(e.prototype, "props", B) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (re) {
                L = re;
              }
              (Q = e()) && typeof Q.catch == "function" && Q.catch(function() {
              });
            }
          } catch (re) {
            if (re && L && typeof re.stack == "string")
              return [re.stack, L.stack];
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
      var s = a.DetermineComponentFrameRoot(), m = s[0], C = s[1];
      if (m && C) {
        var M = m.split(`
`), P = C.split(`
`);
        for (u = a = 0; a < M.length && !M[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; u < P.length && !P[u].includes(
          "DetermineComponentFrameRoot"
        ); )
          u++;
        if (a === M.length || u === P.length)
          for (a = M.length - 1, u = P.length - 1; 1 <= a && 0 <= u && M[a] !== P[u]; )
            u--;
        for (; 1 <= a && 0 <= u; a--, u--)
          if (M[a] !== P[u]) {
            if (a !== 1 || u !== 1)
              do
                if (a--, u--, 0 > u || M[a] !== P[u]) {
                  var q = `
` + M[a].replace(" at new ", " at ");
                  return e.displayName && q.includes("<anonymous>") && (q = q.replace("<anonymous>", e.displayName)), q;
                }
              while (1 <= a && 0 <= u);
            break;
          }
      }
    } finally {
      ce = !1, Error.prepareStackTrace = l;
    }
    return (l = e ? e.displayName || e.name : "") ? k(l) : "";
  }
  function nl(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return k(e.type);
      case 16:
        return k("Lazy");
      case 13:
        return e.child !== t && t !== null ? k("Suspense Fallback") : k("Suspense");
      case 19:
        return k("SuspenseList");
      case 0:
      case 15:
        return He(e.type, !1);
      case 11:
        return He(e.type.render, !1);
      case 1:
        return He(e.type, !0);
      case 31:
        return k("Activity");
      case 30:
        return k("ViewTransition");
      default:
        return "";
    }
  }
  function Ol(e) {
    try {
      var t = "", l = null;
      do
        t += nl(e, l), l = e, e = e.return;
      while (e);
      return t;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var uo = Object.prototype.hasOwnProperty, Ja = n.unstable_scheduleCallback, Wa = n.unstable_cancelCallback, wS = n.unstable_shouldYield, _S = n.unstable_requestPaint, Kt = n.unstable_now, ES = n.unstable_getCurrentPriorityLevel, fg = n.unstable_ImmediatePriority, pg = n.unstable_UserBlockingPriority, _r = n.unstable_NormalPriority, RS = n.unstable_LowPriority, gg = n.unstable_IdlePriority, TS = n.log, MS = n.unstable_setDisableYieldValue, so = null, Zt = null;
  function jl(e) {
    if (typeof TS == "function" && MS(e), Zt && typeof Zt.setStrictMode == "function")
      try {
        Zt.setStrictMode(so, e);
      } catch {
      }
  }
  var Jt = Math.clz32 ? Math.clz32 : OS, AS = Math.log, DS = Math.LN2;
  function OS(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (AS(e) / DS | 0) | 0;
  }
  var Er = 256, Rr = 262144, Tr = 4194304;
  function Sa(e) {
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
  function Mr(e, t, l) {
    var a = e.pendingLanes;
    if (a === 0) return 0;
    var u = 0, s = e.suspendedLanes, m = e.pingedLanes;
    e = e.warmLanes;
    var C = a & 134217727;
    return C !== 0 ? (a = C & ~s, a !== 0 ? u = Sa(a) : (m &= C, m !== 0 ? u = Sa(m) : l || (l = C & ~e, l !== 0 && (u = Sa(l))))) : (C = a & ~s, C !== 0 ? u = Sa(C) : m !== 0 ? u = Sa(m) : l || (l = a & ~e, l !== 0 && (u = Sa(l)))), u === 0 ? 0 : t !== 0 && t !== u && (t & s) === 0 && (s = u & -u, l = t & -t, s >= l || s === 32 && (l & 4194048) !== 0) ? t : u;
  }
  function co(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function mg(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var l = e.entangledLanes;
    if (l !== 0)
      for (e = e.entanglements, l &= t; 0 < l; ) {
        var a = 31 - Jt(l), u = 1 << a;
        t |= e[a], l &= ~u;
      }
    return t;
  }
  function jS(e, t) {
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
  function hg() {
    var e = Tr;
    return Tr <<= 1, (Tr & 62914560) === 0 && (Tr = 4194304), e;
  }
  function Fs(e) {
    for (var t = [], l = 0; 31 > l; l++) t.push(e);
    return t;
  }
  function fo(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function NS(e, t, l, a, u, s) {
    var m = e.pendingLanes;
    e.pendingLanes = l, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= l, e.entangledLanes &= l, e.errorRecoveryDisabledLanes &= l, e.shellSuspendCounter = 0;
    var C = e.entanglements, M = e.expirationTimes, P = e.hiddenUpdates;
    for (l = m & ~l; 0 < l; ) {
      var q = 31 - Jt(l), Q = 1 << q;
      C[q] = 0, M[q] = -1;
      var L = P[q];
      if (L !== null)
        for (P[q] = null, q = 0; q < L.length; q++) {
          var B = L[q];
          B !== null && (B.lane &= -536870913);
        }
      l &= ~Q;
    }
    a !== 0 && vg(e, a, 0), s !== 0 && u === 0 && e.tag !== 0 && (e.suspendedLanes |= s & ~(m & ~t));
  }
  function vg(e, t, l) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var a = 31 - Jt(t);
    e.entangledLanes |= t, e.entanglements[a] = e.entanglements[a] | 1073741824 | l & 261930;
  }
  function yg(e, t) {
    var l = e.entangledLanes |= t;
    for (e = e.entanglements; l; ) {
      var a = 31 - Jt(l), u = 1 << a;
      u & t | e[a] & t && (e[a] |= t), l &= ~u;
    }
  }
  function xg(e, t) {
    var l = t & -t;
    return l = (l & 42) !== 0 ? 1 : Ys(l), (l & (e.suspendedLanes | t)) !== 0 ? 0 : l;
  }
  function Ys(e) {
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
  function $s(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function bg() {
    var e = se.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : Ty(e.type));
  }
  function Sg(e, t) {
    var l = se.p;
    try {
      return se.p = e, t();
    } finally {
      se.p = l;
    }
  }
  var ll = Math.random().toString(36).slice(2), Ct = "__reactFiber$" + ll, Vt = "__reactProps$" + ll, ei = "__reactContainer$" + ll, Cg = "__reactEvents$" + ll, zS = "__reactListeners$" + ll, US = "__reactHandles$" + ll, wg = "__reactResources$" + ll, po = "__reactMarker$" + ll, Ar = "__reactLoad$" + ll;
  function Dr(e) {
    delete e[Ct], delete e[Vt], delete e[zS], delete e[US];
  }
  function Ca(e) {
    var t;
    if (t = e[Ct]) return t;
    for (var l = e.parentNode; l; ) {
      if (t = l[ei] || l[Ct]) {
        if (l = t.alternate, t.child !== null || l !== null && l.child !== null)
          for (e = ry(e); e !== null; ) {
            if (l = e[Ct]) return l;
            e = ry(e);
          }
        return t;
      }
      e = l, l = e.parentNode;
    }
    return null;
  }
  function ti(e) {
    if (e = e[Ct] || e[ei]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function go(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(r(33));
  }
  function ni(e) {
    var t = e[wg];
    return t || (t = e[wg] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function vt(e) {
    e[po] = !0;
  }
  function _g(e) {
    e[Ar] = void 0;
  }
  var Eg = /* @__PURE__ */ new Set(), Rg = {};
  function wa(e, t) {
    li(e, t), li(e + "Capture", t);
  }
  function li(e, t) {
    for (Rg[e] = t, e = 0; e < t.length; e++)
      Eg.add(t[e]);
  }
  var IS = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Tg = {}, Mg = {};
  function LS(e) {
    return uo.call(Mg, e) ? !0 : uo.call(Tg, e) ? !1 : IS.test(e) ? Mg[e] = !0 : (Tg[e] = !0, !1);
  }
  var Ve = !1;
  function Ag() {
    var e = Ve;
    return Ve = !1, e;
  }
  function Or(e, t, l) {
    if (LS(t))
      if (l === null) e.removeAttribute(t);
      else {
        switch (typeof l) {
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
        e.setAttribute(t, l);
      }
  }
  function jr(e, t, l) {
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
  function al(e, t, l, a) {
    if (a === null) e.removeAttribute(l);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(l);
          return;
      }
      e.setAttributeNS(t, l, a);
    }
  }
  function Wt(e) {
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
  function Dg(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function HS(e, t, l) {
    var a = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var u = a.get, s = a.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return u.call(this);
        },
        set: function(m) {
          l = "" + m, s.call(this, m);
        }
      }), Object.defineProperty(e, t, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return l;
        },
        setValue: function(m) {
          l = "" + m;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[t];
        }
      };
    }
  }
  function Xs(e) {
    if (!e._valueTracker) {
      var t = Dg(e) ? "checked" : "value";
      e._valueTracker = HS(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function Og(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var l = t.getValue(), a = "";
    return e && (a = Dg(e) ? e.checked ? "true" : "false" : e.value), e = a, e !== l ? (t.setValue(e), !0) : !1;
  }
  var PS = /[\n"\\]/g;
  function gn(e) {
    return e.replace(
      PS,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Qs(e, t, l, a, u, s, m, C) {
    e.name = "", m != null && typeof m != "function" && typeof m != "symbol" && typeof m != "boolean" ? e.type = m : e.removeAttribute("type"), t != null ? m === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Wt(t)) : e.value !== "" + Wt(t) && (e.value = "" + Wt(t)) : m !== "submit" && m !== "reset" || e.removeAttribute("value"), t != null ? m === "number" && e.value == t ? Ks(e, Wt(e.value)) : Ks(e, Wt(t)) : l != null ? Ks(e, Wt(l)) : a != null && e.removeAttribute("value"), u == null && s != null && (e.defaultChecked = !!s), u != null && (e.checked = u && typeof u != "function" && typeof u != "symbol"), C != null && typeof C != "function" && typeof C != "symbol" && typeof C != "boolean" ? e.name = "" + Wt(C) : e.removeAttribute("name");
  }
  function jg(e, t, l, a, u, s, m, C) {
    if (s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" && (e.type = s), t != null || l != null) {
      if (!(s !== "submit" && s !== "reset" || t != null)) {
        Xs(e);
        return;
      }
      l = l != null ? "" + Wt(l) : "", t = t != null ? "" + Wt(t) : l, C || t === e.value || (e.value = t), e.defaultValue = t;
    }
    a = a ?? u, a = typeof a != "function" && typeof a != "symbol" && !!a, e.checked = C ? e.checked : !!a, e.defaultChecked = !!a, m != null && typeof m != "function" && typeof m != "symbol" && typeof m != "boolean" && (e.name = m), Xs(e);
  }
  function Ks(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function ai(e, t, l, a) {
    if (e = e.options, t) {
      t = {};
      for (var u = 0; u < l.length; u++)
        t["$" + l[u]] = !0;
      for (l = 0; l < e.length; l++)
        u = t.hasOwnProperty("$" + e[l].value), e[l].selected !== u && (e[l].selected = u), u && a && (e[l].defaultSelected = !0);
    } else {
      for (l = "" + Wt(l), t = null, u = 0; u < e.length; u++) {
        if (e[u].value === l) {
          e[u].selected = !0, a && (e[u].defaultSelected = !0);
          return;
        }
        t !== null || e[u].disabled || (t = e[u]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Ng(e, t, l) {
    if (t != null && (t = "" + Wt(t), t !== e.value && (e.value = t), l == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = l != null ? "" + Wt(l) : "";
  }
  function zg(e, t, l, a) {
    if (t == null) {
      if (a != null) {
        if (l != null) throw Error(r(92));
        if (W(a)) {
          if (1 < a.length) throw Error(r(93));
          a = a[0];
        }
        l = a;
      }
      l == null && (l = ""), t = l;
    }
    l = Wt(t), e.defaultValue = l, a = e.textContent, a === l && a !== "" && a !== null && (e.value = a), Xs(e);
  }
  function ii(e, t) {
    if (t) {
      var l = e.firstChild;
      if (l && l === e.lastChild && l.nodeType === 3) {
        l.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var VS = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Ug(e, t, l) {
    var a = t.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? a ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : a ? e.setProperty(t, l) : typeof l != "number" || l === 0 || VS.has(t) ? t === "float" ? e.cssFloat = l : e[t] = ("" + l).trim() : e[t] = l + "px";
  }
  function Ig(e, t, l) {
    if (t != null && typeof t != "object")
      throw Error(r(62));
    if (e = e.style, l != null) {
      for (var a in l)
        !l.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? e.setProperty(a, "") : a === "float" ? e.cssFloat = "" : e[a] = "", Ve = !0);
      for (var u in t)
        a = t[u], t.hasOwnProperty(u) && l[u] !== a && (Ug(e, u, a), Ve = !0);
    } else
      for (var s in t)
        t.hasOwnProperty(s) && Ug(e, s, t[s]);
  }
  function Zs(e) {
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
  var BS = /* @__PURE__ */ new Map([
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
  ]), qS = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Nr(e) {
    return qS.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function Ln() {
  }
  var Js = null;
  function Ws(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var oi = null, ri = null;
  function Lg(e) {
    var t = ti(e);
    if (t && (e = t.stateNode)) {
      var l = e[Vt] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (Qs(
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
              'input[name="' + gn(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < l.length; t++) {
              var a = l[t];
              if (a !== e && a.form === e.form) {
                var u = a[Vt] || null;
                if (!u) throw Error(r(90));
                Qs(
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
            for (t = 0; t < l.length; t++)
              a = l[t], a.form === e.form && Og(a);
          }
          break e;
        case "textarea":
          Ng(e, l.value, l.defaultValue);
          break e;
        case "select":
          t = l.value, t != null && ai(e, !!l.multiple, t, !1);
      }
    }
  }
  var ec = !1;
  function Hg(e, t, l) {
    if (ec) return e(t, l);
    ec = !0;
    try {
      var a = e(t);
      return a;
    } finally {
      if (ec = !1, (oi !== null || ri !== null) && (Nu(), oi && (t = oi, e = ri, ri = oi = null, Lg(t), e)))
        for (t = 0; t < e.length; t++) Lg(e[t]);
    }
  }
  function mo(e, t) {
    var l = e.stateNode;
    if (l === null) return null;
    var a = l[Vt] || null;
    if (a === null) return null;
    l = a[t];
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
    if (l && typeof l != "function")
      throw Error(
        r(231, t, typeof l)
      );
    return l;
  }
  var il = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), tc = !1;
  if (il)
    try {
      var ho = {};
      Object.defineProperty(ho, "passive", {
        get: function() {
          tc = !0;
        }
      }), window.addEventListener("test", ho, ho), window.removeEventListener("test", ho, ho);
    } catch {
      tc = !1;
    }
  var Nl = null, nc = null, zr = null;
  function Pg() {
    if (zr) return zr;
    var e, t = nc, l = t.length, a, u = "value" in Nl ? Nl.value : Nl.textContent, s = u.length;
    for (e = 0; e < l && t[e] === u[e]; e++) ;
    var m = l - e;
    for (a = 1; a <= m && t[l - a] === u[s - a]; a++) ;
    return zr = u.slice(e, 1 < a ? 1 - a : void 0);
  }
  function Ur(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Ir() {
    return !0;
  }
  function Vg() {
    return !1;
  }
  function Ut(e) {
    function t(l, a, u, s, m) {
      this._reactName = l, this._targetInst = u, this.type = a, this.nativeEvent = s, this.target = m, this.currentTarget = null;
      for (var C in e)
        e.hasOwnProperty(C) && (l = e[C], this[C] = l ? l(s) : s[C]);
      return this.isDefaultPrevented = (s.defaultPrevented != null ? s.defaultPrevented : s.returnValue === !1) ? Ir : Vg, this.isPropagationStopped = Vg, this;
    }
    return I(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var l = this.nativeEvent;
        l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = Ir);
      },
      stopPropagation: function() {
        var l = this.nativeEvent;
        l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = Ir);
      },
      persist: function() {
      },
      isPersistent: Ir
    }), t;
  }
  var zl = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Lr = Ut(zl), vo = I({}, zl, { view: 0, detail: 0 }), GS = Ut(vo), lc, ac, yo, Hr = I({}, vo, {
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
    getModifierState: oc,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== yo && (yo && e.type === "mousemove" ? (lc = e.screenX - yo.screenX, ac = e.screenY - yo.screenY) : ac = lc = 0, yo = e), lc);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : ac;
    }
  }), Bg = Ut(Hr), kS = I({}, Hr, { dataTransfer: 0 }), FS = Ut(kS), YS = I({}, vo, { relatedTarget: 0 }), ic = Ut(YS), $S = I({}, zl, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), XS = Ut($S), QS = I({}, zl, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), KS = Ut(QS), ZS = I({}, zl, { data: 0 }), qg = Ut(ZS), JS = {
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
  }, WS = {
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
  }, eC = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function tC(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = eC[e]) ? !!t[e] : !1;
  }
  function oc() {
    return tC;
  }
  var nC = I({}, vo, {
    key: function(e) {
      if (e.key) {
        var t = JS[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = Ur(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? WS[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: oc,
    charCode: function(e) {
      return e.type === "keypress" ? Ur(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? Ur(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), lC = Ut(nC), aC = I({}, Hr, {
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
  }), Gg = Ut(aC), iC = I({}, zl, { submitter: 0 }), oC = Ut(iC), rC = I({}, vo, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: oc
  }), uC = Ut(rC), sC = I({}, zl, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), cC = Ut(sC), dC = I({}, Hr, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), fC = Ut(dC), pC = I({}, zl, {
    newState: 0,
    oldState: 0,
    source: 0
  }), gC = Ut(pC), mC = [9, 13, 27, 32], rc = il && "CompositionEvent" in window, xo = null;
  il && "documentMode" in document && (xo = document.documentMode);
  var hC = il && "TextEvent" in window && !xo, kg = il && (!rc || xo && 8 < xo && 11 >= xo), Fg = " ", Yg = !1;
  function $g(e, t) {
    switch (e) {
      case "keyup":
        return mC.indexOf(t.keyCode) !== -1;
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
  function Xg(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var ui = !1;
  function vC(e, t) {
    switch (e) {
      case "compositionend":
        return Xg(t);
      case "keypress":
        return t.which !== 32 ? null : (Yg = !0, Fg);
      case "textInput":
        return e = t.data, e === Fg && Yg ? null : e;
      default:
        return null;
    }
  }
  function yC(e, t) {
    if (ui)
      return e === "compositionend" || !rc && $g(e, t) ? (e = Pg(), zr = nc = Nl = null, ui = !1, e) : null;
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
        return kg && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var xC = {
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
  function Qg(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!xC[e.type] : t === "textarea";
  }
  function Kg(e, t, l, a) {
    oi ? ri ? ri.push(a) : ri = [a] : oi = a, t = Pu(t, "onChange"), 0 < t.length && (l = new Lr(
      "onChange",
      "change",
      null,
      l,
      a
    ), e.push({ event: l, listeners: t }));
  }
  var bo = null, So = null;
  function bC(e) {
    Lv(e, 0);
  }
  function Pr(e) {
    var t = go(e);
    if (Og(t)) return e;
  }
  function Zg(e, t) {
    if (e === "change") return t;
  }
  var Jg = !1;
  if (il) {
    var uc;
    if (il) {
      var sc = "oninput" in document;
      if (!sc) {
        var Wg = document.createElement("div");
        Wg.setAttribute("oninput", "return;"), sc = typeof Wg.oninput == "function";
      }
      uc = sc;
    } else uc = !1;
    Jg = uc && (!document.documentMode || 9 < document.documentMode);
  }
  function em() {
    bo && (bo.detachEvent("onpropertychange", tm), So = bo = null);
  }
  function tm(e) {
    if (e.propertyName === "value" && Pr(So)) {
      var t = [];
      Kg(
        t,
        So,
        e,
        Ws(e)
      ), Hg(bC, t);
    }
  }
  function SC(e, t, l) {
    e === "focusin" ? (em(), bo = t, So = l, bo.attachEvent("onpropertychange", tm)) : e === "focusout" && em();
  }
  function CC(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return Pr(So);
  }
  function wC(e, t) {
    if (e === "click") return Pr(t);
  }
  function _C(e, t) {
    if (e === "input" || e === "change")
      return Pr(t);
  }
  function EC(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var en = typeof Object.is == "function" ? Object.is : EC;
  function Co(e, t) {
    if (en(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var l = Object.keys(e), a = Object.keys(t);
    if (l.length !== a.length) return !1;
    for (a = 0; a < l.length; a++) {
      var u = l[a];
      if (!uo.call(t, u) || !en(e[u], t[u]))
        return !1;
    }
    return !0;
  }
  function cc(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function nm(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function lm(e, t) {
    var l = nm(e);
    e = 0;
    for (var a; l; ) {
      if (l.nodeType === 3) {
        if (a = e + l.textContent.length, e <= t && a >= t)
          return { node: l, offset: t - e };
        e = a;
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
      l = nm(l);
    }
  }
  function am(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? am(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function im(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = cc(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var l = typeof t.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) e = t.contentWindow;
      else break;
      t = cc(e.document);
    }
    return t;
  }
  function dc(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var RC = il && "documentMode" in document && 11 >= document.documentMode, si = null, fc = null, wo = null, pc = !1;
  function om(e, t, l) {
    var a = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    pc || si == null || si !== cc(a) || (a = si, "selectionStart" in a && dc(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), wo && Co(wo, a) || (wo = a, a = Pu(fc, "onSelect"), 0 < a.length && (t = new Lr(
      "onSelect",
      "select",
      null,
      t,
      l
    ), e.push({ event: t, listeners: a }), t.target = si)));
  }
  function _a(e, t) {
    var l = {};
    return l[e.toLowerCase()] = t.toLowerCase(), l["Webkit" + e] = "webkit" + t, l["Moz" + e] = "moz" + t, l;
  }
  var ci = {
    animationend: _a("Animation", "AnimationEnd"),
    animationiteration: _a("Animation", "AnimationIteration"),
    animationstart: _a("Animation", "AnimationStart"),
    transitionrun: _a("Transition", "TransitionRun"),
    transitionstart: _a("Transition", "TransitionStart"),
    transitioncancel: _a("Transition", "TransitionCancel"),
    transitionend: _a("Transition", "TransitionEnd")
  }, gc = {}, rm = {};
  il && (rm = document.createElement("div").style, "AnimationEvent" in window || (delete ci.animationend.animation, delete ci.animationiteration.animation, delete ci.animationstart.animation), "TransitionEvent" in window || delete ci.transitionend.transition);
  function Ea(e) {
    if (gc[e]) return gc[e];
    if (!ci[e]) return e;
    var t = ci[e], l;
    for (l in t)
      if (t.hasOwnProperty(l) && l in rm)
        return gc[e] = t[l];
    return e;
  }
  var um = Ea("animationend"), sm = Ea("animationiteration"), cm = Ea("animationstart"), TC = Ea("transitionrun"), MC = Ea("transitionstart"), AC = Ea("transitioncancel"), dm = Ea("transitionend"), fm = /* @__PURE__ */ new Map(), mc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  mc.push("scrollEnd");
  function Tn(e, t) {
    fm.set(e, t), wa(t, [e]);
  }
  var DC = 0;
  function ol(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = On.identifierPrefix;
    var l = DC++;
    return e = "_" + e + "t_" + l.toString(32) + "_", t.autoName = e;
  }
  function pm(e) {
    if (e == null || typeof e == "string")
      return e;
    var t = null, l = Di;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var u = e[l[a]];
        if (u != null) {
          if (u === "none") return "none";
          t = t == null ? u : t + (" " + u);
        }
      }
    return t ?? e.default;
  }
  function rl(e, t) {
    return e = pm(e), t = pm(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
  }
  var Vr = typeof reportError == "function" ? reportError : function(e) {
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
  }, mn = [], di = 0, hc = 0;
  function Br() {
    for (var e = di, t = hc = di = 0; t < e; ) {
      var l = mn[t];
      mn[t++] = null;
      var a = mn[t];
      mn[t++] = null;
      var u = mn[t];
      mn[t++] = null;
      var s = mn[t];
      if (mn[t++] = null, a !== null && u !== null) {
        var m = a.pending;
        m === null ? u.next = u : (u.next = m.next, m.next = u), a.pending = u;
      }
      s !== 0 && gm(l, u, s);
    }
  }
  function qr(e, t, l, a) {
    mn[di++] = e, mn[di++] = t, mn[di++] = l, mn[di++] = a, hc |= a, e.lanes |= a, e = e.alternate, e !== null && (e.lanes |= a);
  }
  function vc(e, t, l, a) {
    return qr(e, t, l, a), Gr(e);
  }
  function Ra(e, t) {
    return qr(e, null, null, t), Gr(e);
  }
  function gm(e, t, l) {
    e.lanes |= l;
    var a = e.alternate;
    a !== null && (a.lanes |= l);
    for (var u = !1, s = e.return; s !== null; )
      s.childLanes |= l, a = s.alternate, a !== null && (a.childLanes |= l), s.tag === 22 && (e = s.stateNode, e === null || e._visibility & 1 || (u = !0)), e = s, s = s.return;
    return e.tag === 3 ? (s = e.stateNode, u && t !== null && (u = 31 - Jt(l), e = s.hiddenUpdates, a = e[u], a === null ? e[u] = [t] : a.push(t), t.lane = l | 536870912), s) : null;
  }
  function Gr(e) {
    if (50 < Fo)
      throw Fo = 0, ju = null, Error(r(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var fi = {};
  function OC(e, t, l, a) {
    this.tag = e, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Bt(e, t, l, a) {
    return new OC(e, t, l, a);
  }
  function yc(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function ul(e, t) {
    var l = e.alternate;
    return l === null ? (l = Bt(
      e.tag,
      t,
      e.key,
      e.mode
    ), l.elementType = e.elementType, l.type = e.type, l.stateNode = e.stateNode, l.alternate = e, e.alternate = l) : (l.pendingProps = t, l.type = e.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = e.flags & 1206910976, l.childLanes = e.childLanes, l.lanes = e.lanes, l.child = e.child, l.memoizedProps = e.memoizedProps, l.memoizedState = e.memoizedState, l.updateQueue = e.updateQueue, t = e.dependencies, l.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, l.sibling = e.sibling, l.index = e.index, l.ref = e.ref, l.refCleanup = e.refCleanup, l;
  }
  function mm(e, t) {
    e.flags &= 1206910978;
    var l = e.alternate;
    return l === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = l.childLanes, e.lanes = l.lanes, e.child = l.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = l.memoizedProps, e.memoizedState = l.memoizedState, e.updateQueue = l.updateQueue, e.type = l.type, t = l.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function kr(e, t, l, a, u, s) {
    var m = 0;
    if (a = e, typeof a == "function") yc(a) && (m = 1);
    else if (typeof a == "string")
      m = iw(
        e,
        l,
        Nt.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (a) {
        case _e:
          return e = Bt(31, l, t, u), e.elementType = _e, e.lanes = s, e;
        case ie:
          return Ta(l.children, u, s, t);
        case oe:
          m = 8, u |= 24;
          break;
        case fe:
          return e = Bt(12, l, t, u | 2), e.elementType = fe, e.lanes = s, e;
        case te:
          return e = Bt(13, l, t, u), e.elementType = te, e.lanes = s, e;
        case J:
          return e = Bt(19, l, t, u), e.elementType = J, e.lanes = s, e;
        case je:
        case j:
          return e = u | 32, e = Bt(30, l, t, e), e.elementType = j, e.lanes = s, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case ye:
                m = 10;
                break e;
              case me:
                m = 9;
                break e;
              case F:
                m = 11;
                break e;
              case de:
                m = 14;
                break e;
              case ne:
                m = 16, a = null;
                break e;
            }
          m = 29, l = Error(
            r(130, e === null ? "null" : typeof e, "")
          ), a = null;
      }
    return t = Bt(m, l, t, u), t.elementType = e, t.type = a, t.lanes = s, t;
  }
  function Ta(e, t, l, a) {
    return e = Bt(7, e, a, t), e.lanes = l, e;
  }
  function xc(e, t, l) {
    return e = Bt(6, e, null, t), e.lanes = l, e;
  }
  function hm(e) {
    var t = Bt(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function bc(e, t, l) {
    return t = Bt(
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
  var vm = /* @__PURE__ */ new WeakMap();
  function hn(e, t) {
    if (typeof e == "object" && e !== null) {
      var l = vm.get(e);
      return l !== void 0 ? l : (t = {
        value: e,
        source: t,
        stack: Ol(t)
      }, vm.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: Ol(t)
    };
  }
  var pi = [], gi = 0, Fr = null, _o = 0, vn = [], yn = 0, Ul = null, Hn = 1, Pn = "";
  function sl(e, t) {
    pi[gi++] = _o, pi[gi++] = Fr, Fr = e, _o = t;
  }
  function ym(e, t, l) {
    vn[yn++] = Hn, vn[yn++] = Pn, vn[yn++] = Ul, Ul = e;
    var a = Hn;
    e = Pn;
    var u = 32 - Jt(a) - 1;
    a &= ~(1 << u), l += 1;
    var s = 32 - Jt(t) + u;
    if (30 < s) {
      var m = u - u % 5;
      s = (a & (1 << m) - 1).toString(32), a >>= m, u -= m, Hn = 1 << 32 - Jt(t) + u | l << u | a, Pn = s + e;
    } else
      Hn = 1 << s | l << u | a, Pn = e;
  }
  function Yr(e) {
    e.return !== null && (sl(e, 1), ym(e, 1, 0));
  }
  function Sc(e) {
    for (; e === Fr; )
      Fr = pi[--gi], pi[gi] = null, _o = pi[--gi], pi[gi] = null;
    for (; e === Ul; )
      Ul = vn[--yn], vn[yn] = null, Pn = vn[--yn], vn[yn] = null, Hn = vn[--yn], vn[yn] = null;
  }
  function xm(e, t) {
    vn[yn++] = Hn, vn[yn++] = Pn, vn[yn++] = Ul, Hn = t.id, Pn = t.overflow, Ul = e;
  }
  var yt = null, Je = null, Ne = !1, Il = null, xn = !1, Cc = Error(r(519));
  function Ll(e) {
    var t = Error(
      r(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Eo(hn(t, e)), Cc;
  }
  function bm(e) {
    var t = e.stateNode, l = e.type, a = e.memoizedProps;
    switch (t[Ct] = e, t[Vt] = a, l) {
      case "dialog":
        Ue("cancel", t), Ue("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        Ue("load", t);
        break;
      case "video":
      case "audio":
        for (l = 0; l < $o.length; l++)
          Ue($o[l], t);
        break;
      case "source":
        Ue("error", t);
        break;
      case "img":
      case "image":
      case "link":
        Ue("error", t), Ue("load", t);
        break;
      case "details":
        Ue("toggle", t);
        break;
      case "input":
        Ue("invalid", t), jg(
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
        Ue("invalid", t);
        break;
      case "textarea":
        Ue("invalid", t), zg(t, a.value, a.defaultValue, a.children);
    }
    l = a.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || t.textContent === "" + l || a.suppressHydrationWarning === !0 || Bv(t.textContent, l) ? (a.popover != null && (Ue("beforetoggle", t), Ue("toggle", t)), a.onScroll != null && Ue("scroll", t), a.onScrollEnd != null && Ue("scrollend", t), a.onClick != null && (t.onclick = Ln), t = !0) : t = !1, t || Ll(e, !0);
  }
  function $r(e) {
    for (yt = e.return; yt; )
      switch (yt.tag) {
        case 5:
        case 31:
        case 13:
          xn = !1;
          return;
        case 27:
        case 3:
          xn = !0;
          return;
        default:
          yt = yt.return;
      }
  }
  function mi(e) {
    if (e !== yt) return !1;
    if (!Ne) return $r(e), Ne = !0, !1;
    var t = e.tag, l;
    if ((l = t !== 3 && t !== 27) && ((l = t === 5) && (l = e.type, l = !(l !== "form" && l !== "button") || Jd(e.type, e.memoizedProps)), l = !l), l && Je && Ll(e), $r(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(317));
      Je = oy(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(317));
      Je = oy(e);
    } else
      t === 27 ? (t = Je, Wl(e.type) ? (e = uf, uf = null, Je = e) : Je = t) : Je = yt ? Sn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Ma() {
    Je = yt = null, Ne = !1;
  }
  function wc() {
    var e = Il;
    return e !== null && (kt === null ? kt = e : kt.push.apply(
      kt,
      e
    ), Il = null), e;
  }
  function Eo(e) {
    Il === null ? Il = [e] : Il.push(e);
  }
  var _c = xe(null), Aa = null, cl = null;
  function Hl(e, t, l) {
    Ae(_c, t._currentValue), t._currentValue = l;
  }
  function dl(e) {
    e._currentValue = _c.current, ge(_c);
  }
  function Xr(e, t, l) {
    for (; e !== null; ) {
      var a = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), e === l) break;
      e = e.return;
    }
  }
  function Ec(e, t, l, a) {
    var u = e.child;
    for (u !== null && (u.return = e); u !== null; ) {
      var s = u.dependencies;
      if (s !== null) {
        var m = u.child;
        s = s.firstContext;
        e: for (; s !== null; ) {
          var C = s;
          s = u;
          for (var M = 0; M < t.length; M++)
            if (C.context === t[M]) {
              s.lanes |= l, C = s.alternate, C !== null && (C.lanes |= l), Xr(
                s.return,
                l,
                e
              ), a || (m = null);
              break e;
            }
          s = C.next;
        }
      } else if (u.tag === 18) {
        if (m = u.return, m === null) throw Error(r(341));
        m.lanes |= l, s = m.alternate, s !== null && (s.lanes |= l), Xr(m, l, e), m = null;
      } else
        u.tag === 13 && u.memoizedState !== null && u.memoizedState.dehydrated === null ? (u.lanes |= l, m = u.alternate, m !== null && (m.lanes |= l), Xr(
          u.return,
          l,
          e
        ), m = u.child, m = m !== null ? m.sibling : null) : m = u.child;
      if (m !== null) m.return = u;
      else
        for (m = u; m !== null; ) {
          if (m === e) {
            m = null;
            break;
          }
          if (u = m.sibling, u !== null) {
            u.return = m.return, m = u;
            break;
          }
          m = m.return;
        }
      u = m;
    }
  }
  function Da(e, t, l, a) {
    e = null;
    for (var u = t, s = !1; u !== null; ) {
      if (!s) {
        if ((u.flags & 524288) !== 0) s = !0;
        else if ((u.flags & 262144) !== 0) break;
      }
      if (u.tag === 10) {
        var m = u.alternate;
        if (m === null) throw Error(r(387));
        if (m = m.memoizedProps, m !== null) {
          var C = u.type;
          en(u.pendingProps.value, m.value) || (e !== null ? e.push(C) : e = [C]);
        }
      } else if (u === Qt.current) {
        if (m = u.alternate, m === null) throw Error(r(387));
        m.memoizedState.memoizedState !== u.memoizedState.memoizedState && (e !== null ? e.push(Vi) : e = [Vi]);
      }
      u = u.return;
    }
    return e !== null && Ec(
      t,
      e,
      l,
      a
    ), t.flags |= 262144, e !== null;
  }
  function Qr(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!en(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function Oa(e) {
    Aa = e, cl = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function wt(e) {
    return Sm(Aa, e);
  }
  function Kr(e, t) {
    return Aa === null && Oa(e), Sm(e, t);
  }
  function Sm(e, t) {
    var l = t._currentValue;
    if (t = { context: t, memoizedValue: l, next: null }, cl === null) {
      if (e === null) throw Error(r(308));
      cl = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else cl = cl.next = t;
    return l;
  }
  var jC = typeof AbortController < "u" ? AbortController : function() {
    var e = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(l, a) {
        e.push(a);
      }
    };
    this.abort = function() {
      t.aborted = !0, e.forEach(function(l) {
        return l();
      });
    };
  }, NC = n.unstable_scheduleCallback, zC = n.unstable_NormalPriority, st = {
    $$typeof: ye,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Rc() {
    return {
      controller: new jC(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Ro(e) {
    e.refCount--, e.refCount === 0 && NC(zC, function() {
      e.controller.abort();
    });
  }
  function Cm(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var l = e.transitionTypes;
      for (l === null && (l = e.transitionTypes = []), e = 0; e < t.length; e++) {
        var a = t[e];
        l.indexOf(a) === -1 && l.push(a);
      }
    }
  }
  var To = null;
  function UC(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var Mo = null, Tc = 0, ja = 0, hi = null;
  function IC(e, t) {
    if (Mo === null) {
      var l = Mo = [];
      Tc = 0, ja = Gd(), hi = {
        status: "pending",
        value: void 0,
        then: function(a) {
          l.push(a);
        }
      };
    }
    return Tc++, t.then(wm, wm), t;
  }
  function wm() {
    if (--Tc === 0 && (To = null, Mo !== null)) {
      hi !== null && (hi.status = "fulfilled");
      var e = Mo;
      Mo = null, ja = 0, hi = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function LC(e, t) {
    var l = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(u) {
        l.push(u);
      }
    };
    return e.then(
      function() {
        a.status = "fulfilled", a.value = t;
        for (var u = 0; u < l.length; u++) (0, l[u])(t);
      },
      function(u) {
        for (a.status = "rejected", a.reason = u, u = 0; u < l.length; u++)
          (0, l[u])(void 0);
      }
    ), a;
  }
  var _m = ae.S;
  ae.S = function(e, t) {
    if (hv = Kt(), typeof t == "object" && t !== null && typeof t.then == "function" && IC(e, t), To !== null)
      for (var l = zi; l !== null; )
        Cm(l, To), l = l.next;
    if (l = e.types, l !== null) {
      for (var a = zi; a !== null; )
        Cm(a, l), a = a.next;
      if (ja !== 0) {
        a = To, a === null && (a = To = []);
        for (var u = 0; u < l.length; u++) {
          var s = l[u];
          a.indexOf(s) === -1 && a.push(s);
        }
      }
    }
    _m !== null && _m(e, t);
  };
  var Na = xe(null);
  function Mc() {
    var e = Na.current;
    return e !== null ? e : Ze.pooledCache;
  }
  function Zr(e, t) {
    t === null ? Ae(Na, Na.current) : Ae(Na, t.pool);
  }
  function Em() {
    var e = Mc();
    return e === null ? null : { parent: st._currentValue, pool: e };
  }
  var vi = Error(r(460)), Ac = Error(r(474)), Jr = Error(r(542)), Wr = { then: function() {
  } };
  function Rm(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function Tm(e, t, l) {
    switch (l = e[l], l === void 0 ? e.push(t) : l !== t && (t.then(Ln, Ln), t = l), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, Am(e), e === void 0 && !("reason" in t) ? Error(r(600)) : e;
      default:
        if (typeof t.status == "string") t.then(Ln, Ln);
        else {
          if (e = Ze, e !== null && 100 < e.shellSuspendCounter)
            throw Error(r(482));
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
            throw e = t.reason, Am(e), e;
        }
        throw Ua = t, vi;
    }
  }
  function za(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (Ua = l, vi) : l;
    }
  }
  var Ua = null;
  function Mm() {
    if (Ua === null) throw Error(r(459));
    var e = Ua;
    return Ua = null, e;
  }
  function Am(e) {
    if (e === vi || e === Jr)
      throw Error(r(483));
  }
  var yi = null, Ao = 0;
  function eu(e) {
    var t = Ao;
    return Ao += 1, yi === null && (yi = []), Tm(yi, e, t);
  }
  function Pl(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function tu(e, t) {
    throw t.$$typeof === G ? Error(r(525)) : (e = Object.prototype.toString.call(t), Error(
      r(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function Dm(e) {
    function t(H, N) {
      if (e) {
        var V = H.deletions;
        V === null ? (H.deletions = [N], H.flags |= 16) : V.push(N);
      }
    }
    function l(H, N) {
      if (!e) return null;
      for (; N !== null; )
        t(H, N), N = N.sibling;
      return null;
    }
    function a(H) {
      for (var N = /* @__PURE__ */ new Map(); H !== null; )
        H.key === null ? N.set(H.index, H) : N.set(H.key, H), H = H.sibling;
      return N;
    }
    function u(H, N) {
      return H = ul(H, N), H.index = 0, H.sibling = null, H;
    }
    function s(H, N, V) {
      return H.index = V, e ? (V = H.alternate, V !== null ? (V = V.index, V < N ? (H.flags |= 2, N) : V) : (H.flags |= 134217730, N)) : (H.flags |= 1048576, N);
    }
    function m(H) {
      return e && H.alternate === null && (H.flags |= 134217730), H;
    }
    function C(H, N, V, X) {
      return N === null || N.tag !== 6 ? (N = xc(V, H.mode, X), N.return = H, N) : (N = u(N, V), N.return = H, N);
    }
    function M(H, N, V, X) {
      var pe = V.type;
      return pe === ie ? (H = q(
        H,
        N,
        V.props.children,
        X,
        V.key
      ), Pl(H, V), H) : N !== null && (N.elementType === pe || typeof pe == "object" && pe !== null && pe.$$typeof === ne && za(pe) === N.type) ? (N = u(N, V.props), Pl(N, V), N.return = H, N) : (N = kr(
        V.type,
        V.key,
        V.props,
        null,
        H.mode,
        X
      ), Pl(N, V), N.return = H, N);
    }
    function P(H, N, V, X) {
      return N === null || N.tag !== 4 || N.stateNode.containerInfo !== V.containerInfo || N.stateNode.implementation !== V.implementation ? (N = bc(V, H.mode, X), N.return = H, N) : (N = u(N, V.children || []), N.return = H, N);
    }
    function q(H, N, V, X, pe) {
      return N === null || N.tag !== 7 ? (N = Ta(
        V,
        H.mode,
        X,
        pe
      ), N.return = H, N) : (N = u(N, V), N.return = H, N);
    }
    function Q(H, N, V) {
      if (typeof N == "string" && N !== "" || typeof N == "number" || typeof N == "bigint")
        return N = xc(
          "" + N,
          H.mode,
          V
        ), N.return = H, N;
      if (typeof N == "object" && N !== null) {
        switch (N.$$typeof) {
          case Z:
            return V = kr(
              N.type,
              N.key,
              N.props,
              null,
              H.mode,
              V
            ), Pl(V, N), V.return = H, V;
          case le:
            return N = bc(
              N,
              H.mode,
              V
            ), N.return = H, N;
          case ne:
            return N = za(N), Q(H, N, V);
        }
        if (W(N) || ee(N))
          return N = Ta(
            N,
            H.mode,
            V,
            null
          ), N.return = H, N;
        if (typeof N.then == "function")
          return Q(H, eu(N), V);
        if (N.$$typeof === ye)
          return Q(
            H,
            Kr(H, N),
            V
          );
        tu(H, N);
      }
      return null;
    }
    function L(H, N, V, X) {
      var pe = N !== null ? N.key : null;
      if (typeof V == "string" && V !== "" || typeof V == "number" || typeof V == "bigint")
        return pe !== null ? null : C(H, N, "" + V, X);
      if (typeof V == "object" && V !== null) {
        switch (V.$$typeof) {
          case Z:
            return V.key === pe ? M(H, N, V, X) : null;
          case le:
            return V.key === pe ? P(H, N, V, X) : null;
          case ne:
            return V = za(V), L(H, N, V, X);
        }
        if (W(V) || ee(V))
          return pe !== null ? null : q(H, N, V, X, null);
        if (typeof V.then == "function")
          return L(
            H,
            N,
            eu(V),
            X
          );
        if (V.$$typeof === ye)
          return L(
            H,
            N,
            Kr(H, V),
            X
          );
        tu(H, V);
      }
      return null;
    }
    function B(H, N, V, X, pe) {
      if (typeof X == "string" && X !== "" || typeof X == "number" || typeof X == "bigint")
        return H = H.get(V) || null, C(N, H, "" + X, pe);
      if (typeof X == "object" && X !== null) {
        switch (X.$$typeof) {
          case Z:
            return H = H.get(
              X.key === null ? V : X.key
            ) || null, M(N, H, X, pe);
          case le:
            return H = H.get(
              X.key === null ? V : X.key
            ) || null, P(N, H, X, pe);
          case ne:
            return X = za(X), B(
              H,
              N,
              V,
              X,
              pe
            );
        }
        if (W(X) || ee(X))
          return H = H.get(V) || null, q(N, H, X, pe, null);
        if (typeof X.then == "function")
          return B(
            H,
            N,
            V,
            eu(X),
            pe
          );
        if (X.$$typeof === ye)
          return B(
            H,
            N,
            V,
            Kr(N, X),
            pe
          );
        tu(N, X);
      }
      return null;
    }
    function re(H, N, V, X) {
      for (var pe = null, Le = null, be = N, Ee = N = 0, ft = null; be !== null && Ee < V.length; Ee++) {
        be.index > Ee ? (ft = be, be = null) : ft = be.sibling;
        var Pe = L(
          H,
          be,
          V[Ee],
          X
        );
        if (Pe === null) {
          be === null && (be = ft);
          break;
        }
        e && be && Pe.alternate === null && t(H, be), N = s(Pe, N, Ee), Le === null ? pe = Pe : Le.sibling = Pe, Le = Pe, be = ft;
      }
      if (Ee === V.length)
        return l(H, be), Ne && sl(H, Ee), pe;
      if (be === null) {
        for (; Ee < V.length; Ee++)
          be = Q(H, V[Ee], X), be !== null && (N = s(
            be,
            N,
            Ee
          ), Le === null ? pe = be : Le.sibling = be, Le = be);
        return Ne && sl(H, Ee), pe;
      }
      for (be = a(be); Ee < V.length; Ee++)
        ft = B(
          be,
          H,
          Ee,
          V[Ee],
          X
        ), ft !== null && (e && (Pe = ft.alternate, Pe !== null && be.delete(Pe.key === null ? Ee : Pe.key)), N = s(
          ft,
          N,
          Ee
        ), Le === null ? pe = ft : Le.sibling = ft, Le = ft);
      return e && be.forEach(function(aa) {
        return t(H, aa);
      }), Ne && sl(H, Ee), pe;
    }
    function ve(H, N, V, X) {
      if (V == null) throw Error(r(151));
      for (var pe = null, Le = null, be = N, Ee = N = 0, ft = null, Pe = V.next(); be !== null && !Pe.done; Ee++, Pe = V.next()) {
        be.index > Ee ? (ft = be, be = null) : ft = be.sibling;
        var aa = L(H, be, Pe.value, X);
        if (aa === null) {
          be === null && (be = ft);
          break;
        }
        e && be && aa.alternate === null && t(H, be), N = s(aa, N, Ee), Le === null ? pe = aa : Le.sibling = aa, Le = aa, be = ft;
      }
      if (Pe.done)
        return l(H, be), Ne && sl(H, Ee), pe;
      if (be === null) {
        for (; !Pe.done; Ee++, Pe = V.next())
          Pe = Q(H, Pe.value, X), Pe !== null && (N = s(Pe, N, Ee), Le === null ? pe = Pe : Le.sibling = Pe, Le = Pe);
        return Ne && sl(H, Ee), pe;
      }
      for (be = a(be); !Pe.done; Ee++, Pe = V.next())
        Pe = B(be, H, Ee, Pe.value, X), Pe !== null && (e && (ft = Pe.alternate, ft !== null && be.delete(
          ft.key === null ? Ee : ft.key
        )), N = s(Pe, N, Ee), Le === null ? pe = Pe : Le.sibling = Pe, Le = Pe);
      return e && be.forEach(function(vw) {
        return t(H, vw);
      }), Ne && sl(H, Ee), pe;
    }
    function Oe(H, N, V, X) {
      if (typeof V == "object" && V !== null && V.type === ie && V.key === null && V.props.ref === void 0 && (V = V.props.children), typeof V == "object" && V !== null) {
        switch (V.$$typeof) {
          case Z:
            e: {
              for (var pe = V.key; N !== null; ) {
                if (N.key === pe) {
                  if (pe = V.type, pe === ie) {
                    if (N.tag === 7) {
                      l(
                        H,
                        N.sibling
                      ), X = u(
                        N,
                        V.props.children
                      ), Pl(X, V), X.return = H, H = X;
                      break e;
                    }
                  } else if (N.elementType === pe || typeof pe == "object" && pe !== null && pe.$$typeof === ne && za(pe) === N.type) {
                    l(
                      H,
                      N.sibling
                    ), X = u(N, V.props), Pl(X, V), X.return = H, H = X;
                    break e;
                  }
                  l(H, N);
                  break;
                } else t(H, N);
                N = N.sibling;
              }
              V.type === ie ? (X = Ta(
                V.props.children,
                H.mode,
                X,
                V.key
              ), Pl(X, V), X.return = H, H = X) : (X = kr(
                V.type,
                V.key,
                V.props,
                null,
                H.mode,
                X
              ), Pl(X, V), X.return = H, H = X);
            }
            return m(H);
          case le:
            e: {
              for (pe = V.key; N !== null; ) {
                if (N.key === pe)
                  if (N.tag === 4 && N.stateNode.containerInfo === V.containerInfo && N.stateNode.implementation === V.implementation) {
                    l(
                      H,
                      N.sibling
                    ), X = u(N, V.children || []), X.return = H, H = X;
                    break e;
                  } else {
                    l(H, N);
                    break;
                  }
                else t(H, N);
                N = N.sibling;
              }
              X = bc(V, H.mode, X), X.return = H, H = X;
            }
            return m(H);
          case ne:
            return V = za(V), Oe(
              H,
              N,
              V,
              X
            );
        }
        if (W(V))
          return re(
            H,
            N,
            V,
            X
          );
        if (ee(V)) {
          if (pe = ee(V), typeof pe != "function") throw Error(r(150));
          return V = pe.call(V), ve(
            H,
            N,
            V,
            X
          );
        }
        if (typeof V.then == "function")
          return Oe(
            H,
            N,
            eu(V),
            X
          );
        if (V.$$typeof === ye)
          return Oe(
            H,
            N,
            Kr(H, V),
            X
          );
        tu(H, V);
      }
      return typeof V == "string" && V !== "" || typeof V == "number" || typeof V == "bigint" ? (V = "" + V, N !== null && N.tag === 6 ? (l(H, N.sibling), X = u(N, V), X.return = H, H = X) : (l(H, N), X = xc(V, H.mode, X), X.return = H, H = X), m(H)) : l(H, N);
    }
    return function(H, N, V, X) {
      try {
        Ao = 0;
        var pe = Oe(
          H,
          N,
          V,
          X
        );
        return yi = null, pe;
      } catch (be) {
        if (be === vi || be === Jr) throw be;
        var Le = Bt(29, be, null, H.mode);
        return Le.lanes = X, Le.return = H, Le;
      } finally {
      }
    };
  }
  var Ia = Dm(!0), Om = Dm(!1), Vl = !1;
  function Dc(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Oc(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function Bl(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function ql(e, t, l) {
    var a = e.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (Ge & 2) !== 0) {
      var u = a.pending;
      return u === null ? t.next = t : (t.next = u.next, u.next = t), a.pending = t, t = Gr(e), gm(e, null, l), t;
    }
    return qr(e, a, t, l), Gr(e);
  }
  function Do(e, t, l) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (l & 4194048) !== 0)) {
      var a = t.lanes;
      a &= e.pendingLanes, l |= a, t.lanes = l, yg(e, l);
    }
  }
  function jc(e, t) {
    var l = e.updateQueue, a = e.alternate;
    if (a !== null && (a = a.updateQueue, l === a)) {
      var u = null, s = null;
      if (l = l.firstBaseUpdate, l !== null) {
        do {
          var m = {
            lane: l.lane,
            tag: l.tag,
            payload: l.payload,
            callback: null,
            next: null
          };
          s === null ? u = s = m : s = s.next = m, l = l.next;
        } while (l !== null);
        s === null ? u = s = t : s = s.next = t;
      } else u = s = t;
      l = {
        baseState: a.baseState,
        firstBaseUpdate: u,
        lastBaseUpdate: s,
        shared: a.shared,
        callbacks: a.callbacks
      }, e.updateQueue = l;
      return;
    }
    e = l.lastBaseUpdate, e === null ? l.firstBaseUpdate = t : e.next = t, l.lastBaseUpdate = t;
  }
  var Nc = !1;
  function Oo() {
    if (Nc) {
      var e = hi;
      if (e !== null) throw e;
    }
  }
  function jo(e, t, l, a) {
    Nc = !1;
    var u = e.updateQueue;
    Vl = !1;
    var s = u.firstBaseUpdate, m = u.lastBaseUpdate, C = u.shared.pending;
    if (C !== null) {
      u.shared.pending = null;
      var M = C, P = M.next;
      M.next = null, m === null ? s = P : m.next = P, m = M;
      var q = e.alternate;
      q !== null && (q = q.updateQueue, C = q.lastBaseUpdate, C !== m && (C === null ? q.firstBaseUpdate = P : C.next = P, q.lastBaseUpdate = M));
    }
    if (s !== null) {
      var Q = u.baseState;
      m = 0, q = P = M = null, C = s;
      do {
        var L = C.lane & -536870913, B = L !== C.lane;
        if (B ? (Ie & L) === L : (a & L) === L) {
          L !== 0 && L === ja && (Nc = !0), q !== null && (q = q.next = {
            lane: 0,
            tag: C.tag,
            payload: C.payload,
            callback: null,
            next: null
          });
          e: {
            var re = e, ve = C;
            L = t;
            var Oe = l;
            switch (ve.tag) {
              case 1:
                if (re = ve.payload, typeof re == "function") {
                  Q = re.call(Oe, Q, L);
                  break e;
                }
                Q = re;
                break e;
              case 3:
                re.flags = re.flags & -65537 | 128;
              case 0:
                if (re = ve.payload, L = typeof re == "function" ? re.call(Oe, Q, L) : re, L == null) break e;
                Q = I({}, Q, L);
                break e;
              case 2:
                Vl = !0;
            }
          }
          L = C.callback, L !== null && (e.flags |= 64, B && (e.flags |= 8192), B = u.callbacks, B === null ? u.callbacks = [L] : B.push(L));
        } else
          B = {
            lane: L,
            tag: C.tag,
            payload: C.payload,
            callback: C.callback,
            next: null
          }, q === null ? (P = q = B, M = Q) : q = q.next = B, m |= L;
        if (C = C.next, C === null) {
          if (C = u.shared.pending, C === null)
            break;
          B = C, C = B.next, B.next = null, u.lastBaseUpdate = B, u.shared.pending = null;
        }
      } while (!0);
      q === null && (M = Q), u.baseState = M, u.firstBaseUpdate = P, u.lastBaseUpdate = q, s === null && (u.shared.lanes = 0), Ql |= m, e.lanes = m, e.memoizedState = Q;
    }
  }
  function jm(e, t) {
    if (typeof e != "function")
      throw Error(r(191, e));
    e.call(t);
  }
  function Nm(e, t) {
    var l = e.callbacks;
    if (l !== null)
      for (e.callbacks = null, e = 0; e < l.length; e++)
        jm(l[e], t);
  }
  var Gl = xe(null), nu = xe(0);
  function zm(e, t) {
    e = hl, Ae(nu, e), Ae(Gl, t), hl = e | t.baseLanes;
  }
  function zc() {
    Ae(nu, hl), Ae(Gl, Gl.current);
  }
  function Uc() {
    hl = nu.current, ge(Gl), ge(nu);
  }
  var _t = xe(null), Ot = null;
  function kl(e) {
    var t = e.alternate;
    Ae(Et, Et.current & 1), Ae(_t, e), Ot === null && (t === null || Gl.current !== null || t.memoizedState !== null) && (Ot = e);
  }
  function Ic(e) {
    Ae(Et, Et.current), Ae(_t, e), Ot === null && (Ot = e);
  }
  function Um(e) {
    e.tag === 22 ? (Ae(Et, Et.current), Ae(_t, e), Ot === null && (Ot = e)) : Fl();
  }
  function Fl() {
    Ae(Et, Et.current), Ae(_t, _t.current);
  }
  function tn(e) {
    ge(_t), Ot === e && (Ot = null), ge(Et);
  }
  var Et = xe(0);
  function No(e, t) {
    Ae(_t, _t.current), Ae(Et, t);
  }
  function Lc(e) {
    ge(Et), ge(_t), Ot === e && (Ot = null);
  }
  function lu(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var l = t.memoizedState;
        if (l !== null && (l = l.dehydrated, l === null || of(l) || rf(l)))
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
  var fl = 0, De = null, Ke = null, ct = null, au = !1, xi = !1, La = !1, iu = 0, zo = 0, bi = null, HC = 0;
  function at() {
    throw Error(r(321));
  }
  function Hc(e, t) {
    if (t === null) return !1;
    for (var l = 0; l < t.length && l < e.length; l++)
      if (!en(e[l], t[l])) return !1;
    return !0;
  }
  function Pc(e, t, l, a, u, s) {
    return fl = s, De = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, ae.H = e === null || e.memoizedState === null ? yh : xh, La = !1, s = l(a, u), La = !1, xi && (s = Lm(
      t,
      l,
      a,
      u
    )), Im(e), s;
  }
  function Im(e) {
    ae.H = fu;
    var t = Ke !== null && Ke.next !== null;
    if (fl = 0, ct = Ke = De = null, au = !1, zo = 0, bi = null, t) throw Error(r(300));
    e === null || dt || (e = e.dependencies, e !== null && Qr(e) && (dt = !0));
  }
  function Lm(e, t, l, a) {
    De = e;
    var u = 0;
    do {
      if (xi && (bi = null), zo = 0, xi = !1, 25 <= u) throw Error(r(301));
      if (u += 1, ct = Ke = null, e.updateQueue != null) {
        var s = e.updateQueue;
        s.lastEffect = null, s.events = null, s.stores = null, s.memoCache != null && (s.memoCache.index = 0);
      }
      ae.H = YC, s = t(l, a);
    } while (xi);
    return s;
  }
  function PC() {
    var e = ae.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? Uo(t) : t, e = e.useState()[0], (Ke !== null ? Ke.memoizedState : null) !== e && (De.flags |= 1024), t;
  }
  function Vc() {
    var e = iu !== 0;
    return iu = 0, e;
  }
  function Bc(e, t, l) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l;
  }
  function qc(e) {
    if (au) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      au = !1;
    }
    fl = 0, ct = Ke = De = null, xi = !1, zo = iu = 0, bi = null;
  }
  function It() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return ct === null ? De.memoizedState = ct = e : ct = ct.next = e, ct;
  }
  function rt() {
    if (Ke === null) {
      var e = De.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Ke.next;
    var t = ct === null ? De.memoizedState : ct.next;
    if (t !== null)
      ct = t, Ke = e;
    else {
      if (e === null)
        throw De.alternate === null ? Error(r(467)) : Error(r(310));
      Ke = e, e = {
        memoizedState: Ke.memoizedState,
        baseState: Ke.baseState,
        baseQueue: Ke.baseQueue,
        queue: Ke.queue,
        next: null
      }, ct === null ? De.memoizedState = ct = e : ct = ct.next = e;
    }
    return ct;
  }
  function ou() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Uo(e) {
    var t = zo;
    return zo += 1, bi === null && (bi = []), e = Tm(bi, e, t), t = De, (ct === null ? t.memoizedState : ct.next) === null && (t = t.alternate, ae.H = t === null || t.memoizedState === null ? yh : xh), e;
  }
  function ru(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return Uo(e);
      if (e.$$typeof === Y) return;
      if (e.$$typeof === ye) return wt(e);
    }
    throw Error(r(438, String(e)));
  }
  function Gc(e) {
    var t = null, l = De.updateQueue;
    if (l !== null && (t = l.memoCache), t == null) {
      var a = De.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (t = {
        data: a.data.map(function(u) {
          return u.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), l === null && (l = ou(), De.updateQueue = l), l.memoCache = t, l = t.data[t.index], l === void 0)
      for (l = t.data[t.index] = Array(e), a = 0; a < e; a++)
        l[a] = ke;
    return t.index++, l;
  }
  function pl(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function uu(e) {
    var t = rt();
    return kc(t, Ke, e);
  }
  function kc(e, t, l) {
    var a = e.queue;
    if (a === null) throw Error(r(311));
    a.lastRenderedReducer = l;
    var u = e.baseQueue, s = a.pending;
    if (s !== null) {
      if (u !== null) {
        var m = u.next;
        u.next = s.next, s.next = m;
      }
      t.baseQueue = u = s, a.pending = null;
    }
    if (s = e.baseState, u === null) e.memoizedState = s;
    else {
      t = u.next;
      var C = m = null, M = null, P = t, q = !1;
      do {
        var Q = P.lane & -536870913;
        if (Q !== P.lane ? (Ie & Q) === Q : (fl & Q) === Q) {
          var L = P.revertLane;
          if (L === 0)
            M !== null && (M = M.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: P.action,
              hasEagerState: P.hasEagerState,
              eagerState: P.eagerState,
              next: null
            }), Q === ja && (q = !0);
          else if ((fl & L) === L) {
            P = P.next, L === ja && (q = !0);
            continue;
          } else
            Q = {
              lane: 0,
              revertLane: P.revertLane,
              gesture: null,
              action: P.action,
              hasEagerState: P.hasEagerState,
              eagerState: P.eagerState,
              next: null
            }, M === null ? (C = M = Q, m = s) : M = M.next = Q, De.lanes |= L, Ql |= L;
          Q = P.action, La && l(s, Q), s = P.hasEagerState ? P.eagerState : l(s, Q);
        } else
          L = {
            lane: Q,
            revertLane: P.revertLane,
            gesture: P.gesture,
            action: P.action,
            hasEagerState: P.hasEagerState,
            eagerState: P.eagerState,
            next: null
          }, M === null ? (C = M = L, m = s) : M = M.next = L, De.lanes |= Q, Ql |= Q;
        P = P.next;
      } while (P !== null && P !== t);
      if (M === null ? m = s : M.next = C, !en(s, e.memoizedState) && (dt = !0, q && (l = hi, l !== null)))
        throw l;
      e.memoizedState = s, e.baseState = m, e.baseQueue = M, a.lastRenderedState = s;
    }
    return u === null && (a.lanes = 0), [e.memoizedState, a.dispatch];
  }
  function Fc(e) {
    var t = rt(), l = t.queue;
    if (l === null) throw Error(r(311));
    l.lastRenderedReducer = e;
    var a = l.dispatch, u = l.pending, s = t.memoizedState;
    if (u !== null) {
      l.pending = null;
      var m = u = u.next;
      do
        s = e(s, m.action), m = m.next;
      while (m !== u);
      en(s, t.memoizedState) || (dt = !0), t.memoizedState = s, t.baseQueue === null && (t.baseState = s), l.lastRenderedState = s;
    }
    return [s, a];
  }
  function Hm(e, t, l) {
    var a = De, u = rt(), s = Ne;
    if (s) {
      if (l === void 0) throw Error(r(407));
      l = l();
    } else l = t();
    var m = !en(
      (Ke || u).memoizedState,
      l
    );
    if (m && (u.memoizedState = l, dt = !0), u = u.queue, Xc(Bm.bind(null, a, u, e), [
      e
    ]), e = u.getSnapshot !== t || m || ct !== null && (ct.memoizedState.tag & 1) !== 0, Si(
      e ? 9 : 8,
      { destroy: void 0 },
      Vm.bind(null, a, u, l, t),
      null
    ), e) {
      if (a.flags |= 2048, Ze === null) throw Error(r(349));
      s || (fl & 127) !== 0 || Pm(a, t, l);
    }
    return l;
  }
  function Pm(e, t, l) {
    e.flags |= 16384, e = { getSnapshot: t, value: l }, t = De.updateQueue, t === null ? (t = ou(), De.updateQueue = t, t.stores = [e]) : (l = t.stores, l === null ? t.stores = [e] : l.push(e));
  }
  function Vm(e, t, l, a) {
    t.value = l, t.getSnapshot = a, qm(t) && Gm(e);
  }
  function Bm(e, t, l) {
    return l(function() {
      qm(t) && Gm(e);
    });
  }
  function qm(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var l = t();
      return !en(e, l);
    } catch {
      return !0;
    }
  }
  function Gm(e) {
    var t = Ra(e, 2);
    t !== null && Ft(t, e, 2);
  }
  function Yc(e) {
    var t = It();
    if (typeof e == "function") {
      var l = e;
      if (e = l(), La) {
        jl(!0);
        try {
          l();
        } finally {
          jl(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: pl,
      lastRenderedState: e
    }, t;
  }
  function km(e, t, l, a) {
    return e.baseState = l, kc(
      e,
      Ke,
      typeof a == "function" ? a : pl
    );
  }
  function VC(e, t, l, a, u) {
    if (du(e)) throw Error(r(485));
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
        then: function(m) {
          s.listeners.push(m);
        }
      };
      ae.T !== null ? l(!0) : s.isTransition = !1, a(s), l = t.pending, l === null ? (s.next = t.pending = s, Fm(t, s)) : (s.next = l.next, t.pending = l.next = s);
    }
  }
  function Fm(e, t) {
    var l = t.action, a = t.payload, u = e.state;
    if (t.isTransition) {
      var s = ae.T, m = {};
      m.types = s !== null ? s.types : null, ae.T = m;
      try {
        var C = l(u, a), M = ae.S;
        M !== null && M(m, C), Ym(e, t, C);
      } catch (P) {
        $c(e, t, P);
      } finally {
        s !== null && m.types !== null && (s.types = m.types), ae.T = s;
      }
    } else
      try {
        s = l(u, a), Ym(e, t, s);
      } catch (P) {
        $c(e, t, P);
      }
  }
  function Ym(e, t, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(a) {
        $m(e, t, a);
      },
      function(a) {
        return $c(e, t, a);
      }
    ) : $m(e, t, l);
  }
  function $m(e, t, l) {
    t.status = "fulfilled", t.value = l, Xm(t), e.state = l, t = e.pending, t !== null && (l = t.next, l === t ? e.pending = null : (l = l.next, t.next = l, Fm(e, l)));
  }
  function $c(e, t, l) {
    var a = e.pending;
    if (e.pending = null, a !== null) {
      a = a.next;
      do
        t.status = "rejected", t.reason = l, Xm(t), t = t.next;
      while (t !== a);
    }
    e.action = null;
  }
  function Xm(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function Qm(e, t) {
    return t;
  }
  function Km(e, t) {
    if (Ne) {
      var l = Ze.formState;
      if (l !== null) {
        e: {
          var a = De;
          if (Ne) {
            if (Je) {
              t: {
                for (var u = Je, s = xn; u.nodeType !== 8; ) {
                  if (!s) {
                    u = null;
                    break t;
                  }
                  if (u = Sn(
                    u.nextSibling
                  ), u === null) {
                    u = null;
                    break t;
                  }
                }
                s = u.data, u = s === "F!" || s === "F" ? u : null;
              }
              if (u) {
                Je = Sn(
                  u.nextSibling
                ), a = u.data === "F!";
                break e;
              }
            }
            Ll(a);
          }
          a = !1;
        }
        a && (t = l[0]);
      }
    }
    return l = It(), l.memoizedState = l.baseState = t, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Qm,
      lastRenderedState: t
    }, l.queue = a, l = mh.bind(
      null,
      De,
      a
    ), a.dispatch = l, a = Yc(!1), s = Wc.bind(
      null,
      De,
      !1,
      a.queue
    ), a = It(), u = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, a.queue = u, l = VC.bind(
      null,
      De,
      u,
      s,
      l
    ), u.dispatch = l, a.memoizedState = e, [t, l, !1];
  }
  function Zm(e) {
    var t = rt();
    return Jm(t, Ke, e);
  }
  function Jm(e, t, l) {
    if (t = kc(
      e,
      t,
      Qm
    )[0], e = uu(pl)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = Uo(t);
      } catch (m) {
        throw m === vi ? Jr : m;
      }
    else a = t;
    t = rt();
    var u = t.queue, s = u.dispatch;
    return l !== t.memoizedState && (De.flags |= 2048, Si(
      9,
      { destroy: void 0 },
      BC.bind(null, u, l),
      null
    )), [a, s, e];
  }
  function BC(e, t) {
    e.action = t;
  }
  function Wm(e) {
    var t = rt(), l = Ke;
    if (l !== null)
      return Jm(t, l, e);
    rt(), t = t.memoizedState, l = rt();
    var a = l.queue.dispatch;
    return l.memoizedState = e, [t, a, !1];
  }
  function Si(e, t, l, a) {
    return e = { tag: e, create: l, deps: a, inst: t, next: null }, t = De.updateQueue, t === null && (t = ou(), De.updateQueue = t), l = t.lastEffect, l === null ? t.lastEffect = e.next = e : (a = l.next, l.next = e, e.next = a, t.lastEffect = e), e;
  }
  function eh() {
    return rt().memoizedState;
  }
  function su(e, t, l, a) {
    var u = It();
    De.flags |= e, u.memoizedState = Si(
      1 | t,
      { destroy: void 0 },
      l,
      a === void 0 ? null : a
    );
  }
  function cu(e, t, l, a) {
    var u = rt();
    a = a === void 0 ? null : a;
    var s = u.memoizedState.inst;
    Ke !== null && a !== null && Hc(a, Ke.memoizedState.deps) ? u.memoizedState = Si(t, s, l, a) : (De.flags |= e, u.memoizedState = Si(
      1 | t,
      s,
      l,
      a
    ));
  }
  function th(e, t) {
    su(8390656, 8, e, t);
  }
  function Xc(e, t) {
    cu(2048, 8, e, t);
  }
  function qC(e) {
    De.flags |= 4;
    var t = De.updateQueue;
    if (t === null)
      t = ou(), De.updateQueue = t, t.events = [e];
    else {
      var l = t.events;
      l === null ? t.events = [e] : l.push(e);
    }
  }
  function nh(e) {
    var t = rt().memoizedState;
    return qC({ ref: t, nextImpl: e }), function() {
      if ((Ge & 2) !== 0) throw Error(r(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function lh(e, t) {
    return cu(4, 2, e, t);
  }
  function ah(e, t) {
    return cu(4, 4, e, t);
  }
  function ih(e, t) {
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
  function oh(e, t, l) {
    l = l != null ? l.concat([e]) : null, cu(4, 4, ih.bind(null, t, e), l);
  }
  function Qc() {
  }
  function rh(e, t) {
    var l = rt();
    t = t === void 0 ? null : t;
    var a = l.memoizedState;
    return t !== null && Hc(t, a[1]) ? a[0] : (l.memoizedState = [e, t], e);
  }
  function uh(e, t) {
    var l = rt();
    t = t === void 0 ? null : t;
    var a = l.memoizedState;
    if (t !== null && Hc(t, a[1]))
      return a[0];
    if (a = e(), La) {
      jl(!0);
      try {
        e();
      } finally {
        jl(!1);
      }
    }
    return l.memoizedState = [a, t], a;
  }
  function Kc(e, t, l) {
    return l === void 0 || (fl & 1073741824) !== 0 && (Ie & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = l, e = yv(), De.lanes |= e, Ql |= e, l);
  }
  function sh(e, t, l, a) {
    return en(l, t) ? l : Gl.current !== null ? (e = Kc(e, l, a), en(e, t) || (dt = !0), e) : (fl & 106) === 0 || (fl & 1073741824) !== 0 && (Ie & 261930) === 0 ? (dt = !0, e.memoizedState = l) : (e = yv(), De.lanes |= e, Ql |= e, t);
  }
  function ch(e, t, l, a, u) {
    var s = se.p;
    se.p = s !== 0 && 8 > s ? s : 8;
    var m = ae.T, C = {};
    C.types = m !== null ? m.types : null, ae.T = C, Wc(e, !1, t, l);
    try {
      var M = u(), P = ae.S;
      if (P !== null && P(C, M), M !== null && typeof M == "object" && typeof M.then == "function") {
        var q = LC(
          M,
          a
        );
        Io(
          e,
          t,
          q,
          on(e)
        );
      } else
        Io(
          e,
          t,
          a,
          on(e)
        );
    } catch (Q) {
      Io(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: Q },
        on()
      );
    } finally {
      se.p = s, m !== null && C.types !== null && (m.types = C.types), ae.T = m;
    }
  }
  function GC() {
  }
  function Zc(e, t, l, a) {
    if (e.tag !== 5) throw Error(r(476));
    var u = dh(e).queue;
    ch(
      e,
      u,
      t,
      Se,
      l === null ? GC : function() {
        return fh(e), l(a);
      }
    );
  }
  function dh(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: Se,
      baseState: Se,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: pl,
        lastRenderedState: Se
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
        lastRenderedReducer: pl,
        lastRenderedState: l
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function fh(e) {
    var t = dh(e);
    t.next === null && (t = e.alternate.memoizedState), Io(
      e,
      t.next.queue,
      {},
      on()
    );
  }
  function Jc() {
    return wt(Vi);
  }
  function ph() {
    return rt().memoizedState;
  }
  function gh() {
    return rt().memoizedState;
  }
  function kC(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var l = on();
          e = Bl(l);
          var a = ql(t, e, l);
          a !== null && (Ft(a, t, l), Do(a, t, l)), t = { cache: Rc() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function FC(e, t, l) {
    var a = on();
    l = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, du(e) ? hh(t, l) : (l = vc(e, t, l, a), l !== null && (Ft(l, e, a), vh(l, t, a)));
  }
  function mh(e, t, l) {
    var a = on();
    Io(e, t, l, a);
  }
  function Io(e, t, l, a) {
    var u = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (du(e)) hh(t, u);
    else {
      var s = e.alternate;
      if (e.lanes === 0 && (s === null || s.lanes === 0) && (s = t.lastRenderedReducer, s !== null))
        try {
          var m = t.lastRenderedState, C = s(m, l);
          if (u.hasEagerState = !0, u.eagerState = C, en(C, m))
            return qr(e, t, u, 0), Ze === null && Br(), !1;
        } catch {
        } finally {
        }
      if (l = vc(e, t, u, a), l !== null)
        return Ft(l, e, a), vh(l, t, a), !0;
    }
    return !1;
  }
  function Wc(e, t, l, a) {
    if (a = {
      lane: 2,
      revertLane: Gd(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, du(e)) {
      if (t) throw Error(r(479));
    } else
      t = vc(
        e,
        l,
        a,
        2
      ), t !== null && Ft(t, e, 2);
  }
  function du(e) {
    var t = e.alternate;
    return e === De || t !== null && t === De;
  }
  function hh(e, t) {
    xi = au = !0;
    var l = e.pending;
    l === null ? t.next = t : (t.next = l.next, l.next = t), e.pending = t;
  }
  function vh(e, t, l) {
    if ((l & 4194048) !== 0) {
      var a = t.lanes;
      a &= e.pendingLanes, l |= a, t.lanes = l, yg(e, l);
    }
  }
  var fu = {
    readContext: wt,
    use: ru,
    useCallback: at,
    useContext: at,
    useEffect: at,
    useImperativeHandle: at,
    useLayoutEffect: at,
    useInsertionEffect: at,
    useMemo: at,
    useReducer: at,
    useRef: at,
    useState: at,
    useDebugValue: at,
    useDeferredValue: at,
    useTransition: at,
    useSyncExternalStore: at,
    useId: at,
    useHostTransitionStatus: at,
    useFormState: at,
    useActionState: at,
    useOptimistic: at,
    useMemoCache: at,
    useCacheRefresh: at,
    useEffectEvent: at
  }, yh = {
    readContext: wt,
    use: ru,
    useCallback: function(e, t) {
      return It().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: wt,
    useEffect: th,
    useImperativeHandle: function(e, t, l) {
      l = l != null ? l.concat([e]) : null, su(
        4194308,
        4,
        ih.bind(null, t, e),
        l
      );
    },
    useLayoutEffect: function(e, t) {
      return su(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      su(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var l = It();
      t = t === void 0 ? null : t;
      var a = e();
      if (La) {
        jl(!0);
        try {
          e();
        } finally {
          jl(!1);
        }
      }
      return l.memoizedState = [a, t], a;
    },
    useReducer: function(e, t, l) {
      var a = It();
      if (l !== void 0) {
        var u = l(t);
        if (La) {
          jl(!0);
          try {
            l(t);
          } finally {
            jl(!1);
          }
        }
      } else u = t;
      return a.memoizedState = a.baseState = u, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: u
      }, a.queue = e, e = e.dispatch = FC.bind(
        null,
        De,
        e
      ), [a.memoizedState, e];
    },
    useRef: function(e) {
      var t = It();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = Yc(e);
      var t = e.queue, l = mh.bind(null, De, t);
      return t.dispatch = l, [e.memoizedState, l];
    },
    useDebugValue: Qc,
    useDeferredValue: function(e, t) {
      var l = It();
      return Kc(l, e, t);
    },
    useTransition: function() {
      var e = Yc(!1);
      return e = ch.bind(
        null,
        De,
        e.queue,
        !0,
        !1
      ), It().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, l) {
      var a = De, u = It();
      if (Ne) {
        if (l === void 0)
          throw Error(r(407));
        l = l();
      } else {
        if (l = t(), Ze === null)
          throw Error(r(349));
        (Ie & 127) !== 0 || Pm(a, t, l);
      }
      u.memoizedState = l;
      var s = { value: l, getSnapshot: t };
      return u.queue = s, th(Bm.bind(null, a, s, e), [
        e
      ]), a.flags |= 2048, Si(
        9,
        { destroy: void 0 },
        Vm.bind(
          null,
          a,
          s,
          l,
          t
        ),
        null
      ), l;
    },
    useId: function() {
      var e = It(), t = Ze.identifierPrefix;
      if (Ne) {
        var l = Pn, a = Hn;
        l = (a & ~(1 << 32 - Jt(a) - 1)).toString(32) + l, t = "_" + t + "R_" + l, l = iu++, 0 < l && (t += "H" + l.toString(32)), t += "_";
      } else
        l = HC++, t = "_" + t + "r_" + l.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: Jc,
    useFormState: Km,
    useActionState: Km,
    useOptimistic: function(e) {
      var t = It();
      t.memoizedState = t.baseState = e;
      var l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = l, t = Wc.bind(
        null,
        De,
        !0,
        l
      ), l.dispatch = t, [e, t];
    },
    useMemoCache: Gc,
    useCacheRefresh: function() {
      return It().memoizedState = kC.bind(
        null,
        De
      );
    },
    useEffectEvent: function(e) {
      var t = It(), l = { impl: e };
      return t.memoizedState = l, function() {
        if ((Ge & 2) !== 0)
          throw Error(r(440));
        return l.impl.apply(void 0, arguments);
      };
    }
  }, xh = {
    readContext: wt,
    use: ru,
    useCallback: rh,
    useContext: wt,
    useEffect: Xc,
    useImperativeHandle: oh,
    useInsertionEffect: lh,
    useLayoutEffect: ah,
    useMemo: uh,
    useReducer: uu,
    useRef: eh,
    useState: function() {
      return uu(pl);
    },
    useDebugValue: Qc,
    useDeferredValue: function(e, t) {
      var l = rt();
      return sh(
        l,
        Ke.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = uu(pl)[0], t = rt().memoizedState;
      return [
        typeof e == "boolean" ? e : Uo(e),
        t
      ];
    },
    useSyncExternalStore: Hm,
    useId: ph,
    useHostTransitionStatus: Jc,
    useFormState: Zm,
    useActionState: Zm,
    useOptimistic: function(e, t) {
      var l = rt();
      return km(l, Ke, e, t);
    },
    useMemoCache: Gc,
    useCacheRefresh: gh,
    useEffectEvent: nh
  }, YC = {
    readContext: wt,
    use: ru,
    useCallback: rh,
    useContext: wt,
    useEffect: Xc,
    useImperativeHandle: oh,
    useInsertionEffect: lh,
    useLayoutEffect: ah,
    useMemo: uh,
    useReducer: Fc,
    useRef: eh,
    useState: function() {
      return Fc(pl);
    },
    useDebugValue: Qc,
    useDeferredValue: function(e, t) {
      var l = rt();
      return Ke === null ? Kc(l, e, t) : sh(
        l,
        Ke.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Fc(pl)[0], t = rt().memoizedState;
      return [
        typeof e == "boolean" ? e : Uo(e),
        t
      ];
    },
    useSyncExternalStore: Hm,
    useId: ph,
    useHostTransitionStatus: Jc,
    useFormState: Wm,
    useActionState: Wm,
    useOptimistic: function(e, t) {
      var l = rt();
      return Ke !== null ? km(l, Ke, e, t) : (l.baseState = e, [e, l.queue.dispatch]);
    },
    useMemoCache: Gc,
    useCacheRefresh: gh,
    useEffectEvent: nh
  };
  function ed(e, t, l, a) {
    t = e.memoizedState, l = l(a, t), l = l == null ? t : I({}, t, l), e.memoizedState = l, e.lanes === 0 && (e.updateQueue.baseState = l);
  }
  var td = {
    enqueueSetState: function(e, t, l) {
      e = e._reactInternals;
      var a = on(), u = Bl(a);
      u.payload = t, l != null && (u.callback = l), t = ql(e, u, a), t !== null && (Ft(t, e, a), Do(t, e, a));
    },
    enqueueReplaceState: function(e, t, l) {
      e = e._reactInternals;
      var a = on(), u = Bl(a);
      u.tag = 1, u.payload = t, l != null && (u.callback = l), t = ql(e, u, a), t !== null && (Ft(t, e, a), Do(t, e, a));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var l = on(), a = Bl(l);
      a.tag = 2, t != null && (a.callback = t), t = ql(e, a, l), t !== null && (Ft(t, e, l), Do(t, e, l));
    }
  };
  function bh(e, t, l, a, u, s, m) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(a, s, m) : t.prototype && t.prototype.isPureReactComponent ? !Co(l, a) || !Co(u, s) : !0;
  }
  function Sh(e, t, l, a) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(l, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(l, a), t.state !== e && td.enqueueReplaceState(t, t.state, null);
  }
  function Ha(e, t) {
    var l = t;
    if ("ref" in t) {
      l = {};
      for (var a in t)
        a !== "ref" && (l[a] = t[a]);
    }
    if (e = e.defaultProps) {
      l === t && (l = I({}, l));
      for (var u in e)
        l[u] === void 0 && (l[u] = e[u]);
    }
    return l;
  }
  function Ch(e) {
    Vr(e);
  }
  function wh(e) {
    console.error(e);
  }
  function _h(e) {
    Vr(e);
  }
  function pu(e, t) {
    try {
      var l = e.onUncaughtError;
      l(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function Eh(e, t, l) {
    try {
      var a = e.onCaughtError;
      a(l.value, {
        componentStack: l.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (u) {
      setTimeout(function() {
        throw u;
      });
    }
  }
  function nd(e, t, l) {
    return l = Bl(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      pu(e, t);
    }, l;
  }
  function Rh(e) {
    return e = Bl(e), e.tag = 3, e;
  }
  function Th(e, t, l, a) {
    var u = l.type.getDerivedStateFromError;
    if (typeof u == "function") {
      var s = a.value;
      e.payload = function() {
        return u(s);
      }, e.callback = function() {
        Eh(t, l, a);
      };
    }
    var m = l.stateNode;
    m !== null && typeof m.componentDidCatch == "function" && (e.callback = function() {
      Eh(t, l, a), typeof u != "function" && (Kl === null ? Kl = /* @__PURE__ */ new Set([this]) : Kl.add(this));
      var C = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: C !== null ? C : ""
      });
    });
  }
  function $C(e, t, l, a, u) {
    if (l.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (t = l.alternate, t !== null && Da(
        t,
        l,
        u,
        !0
      ), l = _t.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
          case 19:
            return Ot === null ? zu() : l.alternate === null && it === 0 && (it = 3), l.flags &= -257, l.flags |= 65536, l.lanes = u, a === Wr ? l.flags |= 16384 : (t = l.updateQueue, t === null ? l.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), Vd(e, a, u)), !1;
          case 22:
            return l.flags |= 65536, a === Wr ? l.flags |= 16384 : (t = l.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, l.updateQueue = t) : (l = t.retryQueue, l === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : l.add(a)), Vd(e, a, u)), !1;
        }
        throw Error(r(435, l.tag));
      }
      return Vd(e, a, u), zu(), !1;
    }
    if (Ne)
      return t = _t.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = u, a !== Cc && (e = Error(r(422), { cause: a }), Eo(hn(e, l)))) : (a !== Cc && (t = Error(r(423), {
        cause: a
      }), Eo(
        hn(t, l)
      )), e = e.current.alternate, e.flags |= 65536, u &= -u, e.lanes |= u, a = hn(a, l), u = nd(
        e.stateNode,
        a,
        u
      ), jc(e, u), it !== 4 && (it = 2)), !1;
    var s = Error(r(520), { cause: a });
    if (s = hn(s, l), ko === null ? ko = [s] : ko.push(s), it !== 4 && (it = 2), t === null) return !0;
    a = hn(a, l), l = t;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, e = u & -u, l.lanes |= e, e = nd(l.stateNode, a, e), jc(l, e), !1;
        case 1:
          if (t = l.type, s = l.stateNode, (l.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || s !== null && typeof s.componentDidCatch == "function" && (Kl === null || !Kl.has(s))))
            return l.flags |= 65536, u &= -u, l.lanes |= u, u = Rh(u), Th(
              u,
              e,
              l,
              a
            ), jc(l, u), !1;
          break;
        case 22:
          if (l.memoizedState !== null)
            return l.flags |= 65536, !1;
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var ld = Error(r(461)), dt = !1;
  function gt(e, t, l, a) {
    t.child = e === null ? Om(t, null, l, a) : Ia(
      t,
      e.child,
      l,
      a
    );
  }
  function Mh(e, t, l, a, u) {
    l = l.render;
    var s = t.ref;
    if ("ref" in a) {
      var m = {};
      for (var C in a)
        C !== "ref" && (m[C] = a[C]);
    } else m = a;
    return Oa(t), a = Pc(
      e,
      t,
      l,
      m,
      s,
      u
    ), C = Vc(), e !== null && !dt ? (Bc(e, t, u), gl(e, t, u)) : (Ne && C && Yr(t), t.flags |= 1, gt(e, t, a, u), t.child);
  }
  function Ah(e, t, l, a, u) {
    if (e === null) {
      var s = l.type;
      return typeof s == "function" && !yc(s) && s.defaultProps === void 0 && l.compare === null ? (t.tag = 15, t.type = s, Dh(
        e,
        t,
        s,
        a,
        u
      )) : (e = kr(
        l.type,
        null,
        a,
        t,
        t.mode,
        u
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (s = e.child, !dd(e, u)) {
      var m = s.memoizedProps;
      if (l = l.compare, l = l !== null ? l : Co, l(m, a) && e.ref === t.ref)
        return gl(e, t, u);
    }
    return t.flags |= 1, e = ul(s, a), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Dh(e, t, l, a, u) {
    if (e !== null) {
      var s = e.memoizedProps;
      if (Co(s, a) && e.ref === t.ref)
        if (dt = !1, t.pendingProps = a = s, dd(e, u))
          (e.flags & 131072) !== 0 && (dt = !0);
        else
          return t.lanes = e.lanes, gl(e, t, u);
    }
    return ad(
      e,
      t,
      l,
      a,
      u
    );
  }
  function Oh(e, t, l, a) {
    var u = a.children, s = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (s = s !== null ? s.baseLanes | l : l, e !== null) {
          for (a = t.child = e.child, u = 0; a !== null; )
            u = u | a.lanes | a.childLanes, a = a.sibling;
          a = u & ~s;
        } else a = 0, t.child = null;
        return jh(
          e,
          t,
          s,
          l,
          a
        );
      }
      if ((l & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && Zr(
          t,
          s !== null ? s.cachePool : null
        ), s !== null ? zm(t, s) : zc(), Um(t);
      else
        return a = t.lanes = 536870912, jh(
          e,
          t,
          s !== null ? s.baseLanes | l : l,
          l,
          a
        );
    } else
      s !== null ? (Zr(t, s.cachePool), zm(t, s), Fl(), t.memoizedState = null) : (e !== null && Zr(t, null), zc(), Fl());
    return gt(e, t, u, l), t.child;
  }
  function Lo(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function jh(e, t, l, a, u) {
    var s = Mc();
    return s = s === null ? null : { parent: st._currentValue, pool: s }, t.memoizedState = {
      baseLanes: l,
      cachePool: s
    }, e !== null && Zr(t, null), zc(), Um(t), e !== null && Da(e, t, a, !0), t.childLanes = u, null;
  }
  function gu(e, t) {
    return t = mu(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Nh(e, t, l) {
    return Ia(t, e.child, null, l), e = gu(t, t.pendingProps), e.flags |= 2, tn(t), t.memoizedState = null, e;
  }
  function XC(e, t, l) {
    var a = t.pendingProps, u = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (Ne) {
        if (a.mode === "hidden")
          return e = gu(t, a), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, Lo(null, e);
        if (Ic(t), (e = Je) ? (e = iy(
          e,
          xn
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Ul !== null ? { id: Hn, overflow: Pn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = hm(e), l.return = t, t.child = l, yt = t, Je = null)) : e = null, e === null) throw Ll(t);
        return t.lanes = 536870912, null;
      }
      return gu(t, a);
    }
    var s = e.memoizedState;
    if (s !== null) {
      var m = s.dehydrated;
      if (Ic(t), u)
        if (t.flags & 256)
          t.flags &= -257, t = Nh(
            e,
            t,
            l
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(r(558));
      else if (dt || Da(e, t, l, !1), u = (l & e.childLanes) !== 0, dt || u) {
        if (Gl.current === null) {
          if (a = Ze, a !== null && (m = xg(a, l), m !== 0 && m !== s.retryLane))
            throw s.retryLane = m, Ra(e, m), Ft(a, e, m), ld;
          zu();
        }
        t = Nh(
          e,
          t,
          l
        );
      } else
        e = s.treeContext, Je = Sn(m.nextSibling), yt = t, Ne = !0, Il = null, xn = !1, e !== null && xm(t, e), t = gu(t, a), t.flags |= 134221824;
      return t;
    }
    return e = ul(e.child, {
      mode: a.mode,
      children: a.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Ci(e, t) {
    var l = t.ref;
    if (l === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object")
        throw Error(r(284));
      (e === null || e.ref !== l) && (t.flags |= 4194816);
    }
  }
  function ad(e, t, l, a, u) {
    return Oa(t), l = Pc(
      e,
      t,
      l,
      a,
      void 0,
      u
    ), a = Vc(), e !== null && !dt ? (Bc(e, t, u), gl(e, t, u)) : (Ne && a && Yr(t), t.flags |= 1, gt(e, t, l, u), t.child);
  }
  function zh(e, t, l, a, u, s) {
    return Oa(t), t.updateQueue = null, l = Lm(
      t,
      a,
      l,
      u
    ), Im(e), a = Vc(), e !== null && !dt ? (Bc(e, t, s), gl(e, t, s)) : (Ne && a && Yr(t), t.flags |= 1, gt(e, t, l, s), t.child);
  }
  function Uh(e, t, l, a, u) {
    if (Oa(t), t.stateNode === null) {
      var s = fi, m = l.contextType;
      typeof m == "object" && m !== null && (s = wt(m)), s = new l(a, s), t.memoizedState = s.state !== null && s.state !== void 0 ? s.state : null, s.updater = td, t.stateNode = s, s._reactInternals = t, s = t.stateNode, s.props = a, s.state = t.memoizedState, s.refs = {}, Dc(t), m = l.contextType, s.context = typeof m == "object" && m !== null ? wt(m) : fi, s.state = t.memoizedState, m = l.getDerivedStateFromProps, typeof m == "function" && (ed(
        t,
        l,
        m,
        a
      ), s.state = t.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof s.getSnapshotBeforeUpdate == "function" || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (m = s.state, typeof s.componentWillMount == "function" && s.componentWillMount(), typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount(), m !== s.state && td.enqueueReplaceState(s, s.state, null), jo(t, a, s, u), Oo(), s.state = t.memoizedState), typeof s.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (e === null) {
      s = t.stateNode;
      var C = t.memoizedProps, M = Ha(l, C);
      s.props = M;
      var P = s.context, q = l.contextType;
      m = fi, typeof q == "object" && q !== null && (m = wt(q));
      var Q = l.getDerivedStateFromProps;
      q = typeof Q == "function" || typeof s.getSnapshotBeforeUpdate == "function", C = t.pendingProps !== C, q || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (C || P !== m) && Sh(
        t,
        s,
        a,
        m
      ), Vl = !1;
      var L = t.memoizedState;
      s.state = L, jo(t, a, s, u), Oo(), P = t.memoizedState, C || L !== P || Vl ? (typeof Q == "function" && (ed(
        t,
        l,
        Q,
        a
      ), P = t.memoizedState), (M = Vl || bh(
        t,
        l,
        M,
        a,
        L,
        P,
        m
      )) ? (q || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (typeof s.componentWillMount == "function" && s.componentWillMount(), typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount()), typeof s.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = P), s.props = a, s.state = P, s.context = m, a = M) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      s = t.stateNode, Oc(e, t), m = t.memoizedProps, q = Ha(l, m), s.props = q, Q = t.pendingProps, L = s.context, P = l.contextType, M = fi, typeof P == "object" && P !== null && (M = wt(P)), C = l.getDerivedStateFromProps, (P = typeof C == "function" || typeof s.getSnapshotBeforeUpdate == "function") || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (m !== Q || L !== M) && Sh(
        t,
        s,
        a,
        M
      ), Vl = !1, L = t.memoizedState, s.state = L, jo(t, a, s, u), Oo();
      var B = t.memoizedState;
      m !== Q || L !== B || Vl || e !== null && e.dependencies !== null && Qr(e.dependencies) ? (typeof C == "function" && (ed(
        t,
        l,
        C,
        a
      ), B = t.memoizedState), (q = Vl || bh(
        t,
        l,
        q,
        a,
        L,
        B,
        M
      ) || e !== null && e.dependencies !== null && Qr(e.dependencies)) ? (P || typeof s.UNSAFE_componentWillUpdate != "function" && typeof s.componentWillUpdate != "function" || (typeof s.componentWillUpdate == "function" && s.componentWillUpdate(a, B, M), typeof s.UNSAFE_componentWillUpdate == "function" && s.UNSAFE_componentWillUpdate(
        a,
        B,
        M
      )), typeof s.componentDidUpdate == "function" && (t.flags |= 4), typeof s.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof s.componentDidUpdate != "function" || m === e.memoizedProps && L === e.memoizedState || (t.flags |= 4), typeof s.getSnapshotBeforeUpdate != "function" || m === e.memoizedProps && L === e.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = B), s.props = a, s.state = B, s.context = M, a = q) : (typeof s.componentDidUpdate != "function" || m === e.memoizedProps && L === e.memoizedState || (t.flags |= 4), typeof s.getSnapshotBeforeUpdate != "function" || m === e.memoizedProps && L === e.memoizedState || (t.flags |= 1024), a = !1);
    }
    return s = a, Ci(e, t), a = (t.flags & 128) !== 0, s || a ? (s = t.stateNode, l = a && typeof l.getDerivedStateFromError != "function" ? null : s.render(), t.flags |= 1, e !== null && a ? (t.child = Ia(
      t,
      e.child,
      null,
      u
    ), t.child = Ia(
      t,
      null,
      l,
      u
    )) : gt(e, t, l, u), t.memoizedState = s.state, e = t.child) : e = gl(
      e,
      t,
      u
    ), e;
  }
  function Ih(e, t, l, a) {
    return Ma(), t.flags |= 256, gt(e, t, l, a), t.child;
  }
  var id = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function od(e) {
    return { baseLanes: e, cachePool: Em() };
  }
  function rd(e, t, l) {
    return e = e !== null ? e.childLanes & ~l : 0, t && (e |= an), e;
  }
  function Lh(e, t, l) {
    var a = t.pendingProps, u = !1, s = (t.flags & 128) !== 0, m;
    if ((m = s) || (m = e !== null && e.memoizedState === null ? !1 : (Et.current & 2) !== 0), m && (u = !0, t.flags &= -129), m = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (Ne) {
        if (u ? kl(t) : Fl(), (e = Je) ? (e = iy(
          e,
          xn
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Ul !== null ? { id: Hn, overflow: Pn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = hm(e), l.return = t, t.child = l, yt = t, Je = null)) : e = null, e === null) throw Ll(t);
        return rf(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return s = a.children, a = a.fallback, u ? (Fl(), u = t.mode, s = mu(
        { mode: "hidden", children: s },
        u
      ), a = Ta(
        a,
        u,
        l,
        null
      ), s.return = t, a.return = t, s.sibling = a, t.child = s, a = t.child, a.memoizedState = od(l), a.childLanes = rd(
        e,
        m,
        l
      ), t.memoizedState = id, Lo(null, a)) : (kl(t), ud(t, s));
    }
    var C = e.memoizedState;
    if (C !== null) {
      var M = C.dehydrated;
      if (M !== null)
        return QC(
          e,
          t,
          s,
          m,
          a,
          M,
          C,
          l
        );
    }
    return u ? (Fl(), u = a.fallback, s = t.mode, C = e.child, M = C.sibling, a = ul(C, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = C.subtreeFlags & 1206910976, M !== null ? u = ul(M, u) : (u = Ta(
      u,
      s,
      l,
      null
    ), u.flags |= 2), u.return = t, a.return = t, a.sibling = u, t.child = a, Lo(null, a), a = t.child, u = e.child.memoizedState, u === null ? u = od(l) : (s = u.cachePool, s !== null ? (C = st._currentValue, s = s.parent !== C ? { parent: C, pool: C } : s) : s = Em(), u = {
      baseLanes: u.baseLanes | l,
      cachePool: s
    }), a.memoizedState = u, a.childLanes = rd(
      e,
      m,
      l
    ), t.memoizedState = id, Lo(e.child, a)) : (kl(t), l = e.child, e = l.sibling, l = ul(l, {
      mode: "visible",
      children: a.children
    }), l.return = t, l.sibling = null, e !== null && (m = t.deletions, m === null ? (t.deletions = [e], t.flags |= 16) : m.push(e)), t.child = l, t.memoizedState = null, l);
  }
  function ud(e, t) {
    return t = mu(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function mu(e, t) {
    return e = Bt(22, e, null, t), e.lanes = 0, e;
  }
  function hu(e, t, l) {
    return Ia(t, e.child, null, l), e = ud(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function QC(e, t, l, a, u, s, m, C) {
    if (l)
      return t.flags & 256 ? (kl(t), t.flags &= -257, hu(
        e,
        t,
        C
      )) : t.memoizedState !== null ? (Fl(), t.child = e.child, t.flags |= 128, null) : (Fl(), s = u.fallback, m = t.mode, u = mu(
        { mode: "visible", children: u.children },
        m
      ), s = Ta(
        s,
        m,
        C,
        null
      ), s.flags |= 2, u.return = t, s.return = t, u.sibling = s, t.child = u, Ia(t, e.child, null, C), u = t.child, u.memoizedState = od(C), u.childLanes = rd(
        e,
        a,
        C
      ), t.memoizedState = id, Lo(null, u));
    if (kl(t), rf(s)) {
      if (a = s.nextSibling && s.nextSibling.dataset, a) var M = a.dgst;
      return a = M, a !== "" && (u = Error(r(419)), u.stack = "", u.digest = a, Eo({ value: u, source: null, stack: null })), hu(
        e,
        t,
        C
      );
    }
    if (dt || Da(e, t, C, !1), a = (C & e.childLanes) !== 0, dt || a) {
      if (Gl.current !== null)
        return hu(
          e,
          t,
          C
        );
      if (a = Ze, a !== null && (u = xg(
        a,
        C
      ), u !== 0 && u !== m.retryLane))
        throw m.retryLane = u, Ra(e, u), Ft(a, e, u), ld;
      return of(s) || zu(), hu(
        e,
        t,
        C
      );
    }
    return of(s) ? (t.flags |= 192, t.child = e.child, null) : (e = m.treeContext, Je = Sn(s.nextSibling), yt = t, Ne = !0, Il = null, xn = !1, e !== null && xm(t, e), t = ud(
      t,
      u.children
    ), t.flags |= 134221824, t);
  }
  function Hh(e, t, l) {
    e.lanes |= t;
    var a = e.alternate;
    a !== null && (a.lanes |= t), Xr(e.return, t, l);
  }
  function Ph(e) {
    for (var t = null; e !== null; ) {
      var l = e.alternate;
      l !== null && lu(l) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function vu(e, t, l, a, u, s) {
    var m = e.memoizedState;
    m === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: l,
      tailMode: u,
      treeForkCount: s
    } : (m.isBackwards = t, m.rendering = null, m.renderingStartTime = 0, m.last = a, m.tail = l, m.tailMode = u, m.treeForkCount = s);
  }
  function sd(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var l = t.sibling;
      t.sibling = e.child, e.child = t, t = l;
    }
  }
  function cd(e, t, l) {
    var a = t.pendingProps, u = a.revealOrder, s = a.tail;
    a = a.children;
    var m = Et.current;
    if (t.flags & 128)
      return No(t, m), null;
    var C = (m & 2) !== 0;
    if (C ? (m = m & 1 | 2, t.flags |= 128) : m &= 1, No(t, m), u === "backwards" && e !== null ? (sd(e), gt(e, t, a, l), sd(e)) : gt(e, t, a, l), a = Ne ? _o : 0, !C && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && Hh(e, l, t);
        else if (e.tag === 19)
          Hh(e, l, t);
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
        l = Ph(t.child), l === null ? (u = t.child, t.child = null) : (u = l.sibling, l.sibling = null, sd(t)), vu(
          t,
          !0,
          u,
          null,
          s,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (l = null, u = t.child, t.child = null; u !== null; ) {
          if (e = u.alternate, e !== null && lu(e) === null) {
            t.child = u;
            break;
          }
          e = u.sibling, u.sibling = l, l = u, u = e;
        }
        vu(
          t,
          !0,
          l,
          null,
          s,
          a
        );
        break;
      case "together":
        vu(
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
        l = Ph(t.child), l === null ? (u = t.child, t.child = null) : (u = l.sibling, l.sibling = null), vu(
          t,
          !1,
          u,
          l,
          s,
          a
        );
    }
    return t.child;
  }
  function Vh(e, t, l) {
    var a = t.pendingProps;
    return Hl(t, t.type, a.value), gt(e, t, a.children, l), t.child;
  }
  function gl(e, t, l) {
    if (e !== null && (t.dependencies = e.dependencies), Ql |= t.lanes, (l & t.childLanes) === 0)
      if (e !== null) {
        if (Da(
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
      for (e = t.child, l = ul(e, e.pendingProps), t.child = l, l.return = t; e.sibling !== null; )
        e = e.sibling, l = l.sibling = ul(e, e.pendingProps), l.return = t;
      l.sibling = null;
    }
    return t.child;
  }
  function dd(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && Qr(e)));
  }
  function KC(e, t, l) {
    switch (t.tag) {
      case 3:
        va(t, t.stateNode.containerInfo), Hl(t, st, e.memoizedState.cache), Ma();
        break;
      case 27:
      case 5:
        ya(t);
        break;
      case 4:
        va(t, t.stateNode.containerInfo);
        break;
      case 10:
        Hl(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, Ic(t), null;
        break;
      case 13:
        var a = t.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return kl(t), t.flags |= 128, null;
          a = Da(
            e,
            t,
            l,
            !1
          );
          var u = t.child.childLanes;
          return a || (l & u) !== 0 ? Lh(e, t, l) : (kl(t), e = gl(
            e,
            t,
            l
          ), e !== null ? e.sibling : null);
        }
        kl(t);
        break;
      case 19:
        if (t.flags & 128)
          return cd(
            e,
            t,
            l
          );
        if (u = (e.flags & 128) !== 0, a = (l & t.childLanes) !== 0, a || (Da(
          e,
          t,
          l,
          !1
        ), a = (l & t.childLanes) !== 0), u) {
          if (a)
            return cd(
              e,
              t,
              l
            );
          t.flags |= 128;
        }
        if (u = t.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), No(t, Et.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, Oh(
          e,
          t,
          l,
          t.pendingProps
        );
      case 24:
        Hl(t, st, e.memoizedState.cache);
    }
    return gl(e, t, l);
  }
  function Bh(e, t, l) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        dt = !0;
      else {
        if (!dd(e, l) && (t.flags & 128) === 0)
          return dt = !1, KC(
            e,
            t,
            l
          );
        dt = (e.flags & 131072) !== 0;
      }
    else
      dt = !1, Ne && (t.flags & 1048576) !== 0 && ym(t, _o, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var a = t.pendingProps;
          if (e = za(t.elementType), t.type = e, typeof e == "function")
            yc(e) ? (a = Ha(e, a), t.tag = 1, t = Uh(
              null,
              t,
              e,
              a,
              l
            )) : (t.tag = 0, t = ad(
              null,
              t,
              e,
              a,
              l
            ));
          else {
            if (e != null) {
              var u = e.$$typeof;
              if (u === F) {
                t.tag = 11, t = Mh(
                  null,
                  t,
                  e,
                  a,
                  l
                );
                break e;
              } else if (u === de) {
                t.tag = 14, t = Ah(
                  null,
                  t,
                  e,
                  a,
                  l
                );
                break e;
              } else if (u === ye) {
                t.tag = 10, t.type = e, t = Vh(
                  null,
                  t,
                  l
                );
                break e;
              }
            }
            throw t = he(e) || e, Error(r(306, t, ""));
          }
        }
        return t;
      case 0:
        return ad(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 1:
        return a = t.type, u = Ha(
          a,
          t.pendingProps
        ), Uh(
          e,
          t,
          a,
          u,
          l
        );
      case 3:
        e: {
          if (va(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(r(387));
          a = t.pendingProps;
          var s = t.memoizedState;
          u = s.element, Oc(e, t), jo(t, a, null, l);
          var m = t.memoizedState;
          if (a = m.cache, Hl(t, st, a), a !== s.cache && Ec(
            t,
            [st],
            l,
            !0
          ), Oo(), a = m.element, s.isDehydrated)
            if (s = {
              element: a,
              isDehydrated: !1,
              cache: m.cache
            }, t.updateQueue.baseState = s, t.memoizedState = s, t.flags & 256) {
              t = Ih(
                e,
                t,
                a,
                l
              );
              break e;
            } else if (a !== u) {
              u = hn(
                Error(r(424)),
                t
              ), Eo(u), t = Ih(
                e,
                t,
                a,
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
              for (Je = Sn(e.firstChild), yt = t, Ne = !0, Il = null, xn = !0, l = Om(
                t,
                null,
                a,
                l
              ), t.child = l; l; )
                l.flags = l.flags & -3 | 134221824, l = l.sibling;
            }
          else {
            if (Ma(), a === u) {
              t = gl(
                e,
                t,
                l
              );
              break e;
            }
            gt(e, t, a, l);
          }
          t = t.child;
        }
        return t;
      case 26:
        return Ci(e, t), e === null ? (l = fy(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = l : Ne || (t.stateNode = Fv(
          t.type,
          t.pendingProps,
          pn.current,
          t
        )) : t.memoizedState = fy(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return ya(t), e === null && Ne && (a = t.stateNode = uy(
          t.type,
          t.pendingProps,
          pn.current
        ), yt = t, xn = !0, u = Je, Wl(t.type) ? (uf = u, Je = Sn(a.firstChild)) : Je = u), gt(
          e,
          t,
          t.pendingProps.children,
          l
        ), Ci(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && Ne && ((u = a = Je) && (a = k1(
          a,
          t.type,
          t.pendingProps,
          xn
        ), a !== null ? (t.stateNode = a, yt = t, Je = Sn(a.firstChild), xn = !1, u = !0) : u = !1), u || Ll(t)), ya(t), u = t.type, s = t.pendingProps, m = e !== null ? e.memoizedProps : null, a = s.children, Jd(u, s) ? a = null : m !== null && Jd(u, m) && (t.flags |= 32), t.memoizedState !== null && (u = Pc(
          e,
          t,
          PC,
          null,
          null,
          l
        ), Vi._currentValue = u), Ci(e, t), gt(e, t, a, l), t.child;
      case 6:
        return e === null && Ne && ((e = l = Je) && (l = F1(
          l,
          t.pendingProps,
          xn
        ), l !== null ? (t.stateNode = l, yt = t, Je = null, e = !0) : e = !1), e || Ll(t)), null;
      case 13:
        return Lh(e, t, l);
      case 4:
        return va(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, e === null ? t.child = Ia(
          t,
          null,
          a,
          l
        ) : gt(e, t, a, l), t.child;
      case 11:
        return Mh(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 7:
        return a = t.pendingProps, Ci(e, t), gt(e, t, a, l), t.child;
      case 8:
        return gt(
          e,
          t,
          t.pendingProps.children,
          l
        ), t.child;
      case 12:
        return gt(
          e,
          t,
          t.pendingProps.children,
          l
        ), t.child;
      case 10:
        return Vh(e, t, l);
      case 9:
        return u = t.type._context, a = t.pendingProps.children, Oa(t), u = wt(u), a = a(u), t.flags |= 1, gt(e, t, a, l), t.child;
      case 14:
        return Ah(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 15:
        return Dh(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 19:
        return cd(e, t, l);
      case 31:
        return XC(e, t, l);
      case 22:
        return Oh(
          e,
          t,
          l,
          t.pendingProps
        );
      case 24:
        return Oa(t), a = wt(st), e === null ? (u = Mc(), u === null && (u = Ze, s = Rc(), u.pooledCache = s, s.refCount++, s !== null && (u.pooledCacheLanes |= l), u = s), t.memoizedState = { parent: a, cache: u }, Dc(t), Hl(t, st, u)) : ((e.lanes & l) !== 0 && (Oc(e, t), jo(t, null, null, l), Oo()), u = e.memoizedState, s = t.memoizedState, u.parent !== a ? (u = { parent: a, cache: a }, t.memoizedState = u, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = u), Hl(t, st, a)) : (a = s.cache, Hl(t, st, a), a !== u.cache && Ec(
          t,
          [st],
          l,
          !0
        ))), gt(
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
        }), a = t.pendingProps, a.name != null && a.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : Ne && Yr(t), e !== null && e.memoizedProps.name !== a.name ? t.flags |= 4194816 : Ci(e, t), gt(e, t, a.children, l), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(r(156, t.tag));
  }
  function ml(e) {
    e.flags |= 4;
  }
  function fd(e, t, l, a, u) {
    var s;
    if ((s = (e.mode & 32) !== 0) && (s = l === null ? hy(t, a) : hy(t, a) && (a.src !== l.src || a.srcSet !== l.srcSet)), s) {
      if (e.flags |= 16777216, (u & 335544128) === u)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (Cv()) e.flags |= 8192;
        else
          throw Ua = Wr, Ac;
    } else e.flags &= -16777217;
  }
  function qh(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !vy(t))
      if (Cv()) e.flags |= 8192;
      else
        throw Ua = Wr, Ac;
  }
  function yu(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? hg() : 536870912, e.lanes |= t, Ti |= t);
  }
  function Ho(e, t) {
    if (!Ne)
      switch (e.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var l = e.tail, a = null; l !== null; )
            l.alternate !== null && (a = l), l = l.sibling;
          a === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : a.sibling = null;
          break;
        default:
          for (t = e.tail, l = null; t !== null; )
            t.alternate !== null && (l = t), t = t.sibling;
          l === null ? e.tail = null : l.sibling = null;
      }
  }
  function We(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, l = 0, a = 0;
    if (t)
      for (var u = e.child; u !== null; )
        l |= u.lanes | u.childLanes, a |= u.subtreeFlags & 1206910976, a |= u.flags & 1206910976, u.return = e, u = u.sibling;
    else
      for (u = e.child; u !== null; )
        l |= u.lanes | u.childLanes, a |= u.subtreeFlags, a |= u.flags, u.return = e, u = u.sibling;
    return e.subtreeFlags |= a, e.childLanes = l, t;
  }
  function ZC(e, t, l) {
    var a = t.pendingProps;
    switch (Sc(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return We(t), null;
      case 1:
        return We(t), null;
      case 3:
        return l = t.stateNode, a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), dl(st), zt(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (e === null || e.child === null) && (mi(t) ? ml(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, wc())), We(t), null;
      case 26:
        var u = t.type, s = t.memoizedState;
        return e === null ? (ml(t), s !== null ? (We(t), qh(t, s)) : (We(t), fd(
          t,
          u,
          null,
          a,
          l
        ))) : s ? s !== e.memoizedState ? (ml(t), We(t), qh(t, s)) : (We(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== a && ml(t), We(t), fd(
          t,
          u,
          e,
          a,
          l
        )), null;
      case 27:
        if (xa(t), l = pn.current, u = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && ml(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(r(166));
            return We(t), t.subtreeFlags &= -33554433, null;
          }
          e = Nt.current, mi(t) ? bm(t) : (e = uy(u, a, l), t.stateNode = e, ml(t));
        }
        return We(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (xa(t), u = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && ml(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(r(166));
            return We(t), t.subtreeFlags &= -33554433, null;
          }
          if (s = Nt.current, mi(t))
            bm(t);
          else {
            var m = Qo(
              pn.current
            );
            switch (s) {
              case 1:
                s = m.createElementNS(
                  "http://www.w3.org/2000/svg",
                  u
                );
                break;
              case 2:
                s = m.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  u
                );
                break;
              default:
                switch (u) {
                  case "svg":
                    s = m.createElementNS(
                      "http://www.w3.org/2000/svg",
                      u
                    );
                    break;
                  case "math":
                    s = m.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      u
                    );
                    break;
                  case "script":
                    s = m.createElement("div"), s.innerHTML = "<script><\/script>", s = s.removeChild(
                      s.firstChild
                    );
                    break;
                  case "select":
                    s = typeof a.is == "string" ? m.createElement("select", {
                      is: a.is
                    }) : m.createElement("select"), a.multiple ? s.multiple = !0 : a.size && (s.size = a.size);
                    break;
                  default:
                    s = typeof a.is == "string" ? m.createElement(u, { is: a.is }) : m.createElement(u);
                }
            }
            s[Ct] = t, s[Vt] = a;
            e: for (m = t.child; m !== null; ) {
              if (m.tag === 5 || m.tag === 6)
                s.appendChild(m.stateNode);
              else if (m.tag !== 4 && m.tag !== 27 && m.child !== null) {
                m.child.return = m, m = m.child;
                continue;
              }
              if (m === t) break e;
              for (; m.sibling === null; ) {
                if (m.return === null || m.return === t)
                  break e;
                m = m.return;
              }
              m.sibling.return = m.return, m = m.sibling;
            }
            t.stateNode = s;
            e: switch (Tt(s, u, a), u) {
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
            a && ml(t);
          }
        }
        return We(t), t.subtreeFlags &= -33554433, fd(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          l
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== a && ml(t);
        else {
          if (typeof a != "string" && t.stateNode === null)
            throw Error(r(166));
          if (e = pn.current, mi(t)) {
            if (e = t.stateNode, l = t.memoizedProps, a = null, u = yt, u !== null)
              switch (u.tag) {
                case 27:
                case 5:
                  a = u.memoizedProps;
              }
            e[Ct] = t, e = !!(e.nodeValue === l || a !== null && a.suppressHydrationWarning === !0 || Bv(e.nodeValue, l)), e || Ll(t, !0);
          } else
            e = Qo(e).createTextNode(
              a
            ), e[Ct] = t, t.stateNode = e;
        }
        return We(t), null;
      case 31:
        if (l = t.memoizedState, e === null || e.memoizedState !== null) {
          if (a = mi(t), l !== null) {
            if (e === null) {
              if (!a) throw Error(r(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(557));
              e[Ct] = t;
            } else
              Ma(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            We(t), e = !1;
          } else
            l = wc(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = l), e = !0;
          if (!e)
            return t.flags & 256 ? (tn(t), t) : (tn(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(r(558));
        }
        return We(t), null;
      case 13:
        if (a = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (u = mi(t), a !== null && a.dehydrated !== null) {
            if (e === null) {
              if (!u) throw Error(r(318));
              if (u = t.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(r(317));
              u[Ct] = t;
            } else
              Ma(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            We(t), u = !1;
          } else
            u = wc(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = u), u = !0;
          if (!u)
            return t.flags & 256 ? (tn(t), t) : (tn(t), null);
        }
        return tn(t), (t.flags & 128) !== 0 ? (t.lanes = l, t) : (l = a !== null, e = e !== null && e.memoizedState !== null, l && (a = t.child, u = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (u = a.alternate.memoizedState.cachePool.pool), s = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (s = a.memoizedState.cachePool.pool), s !== u && (a.flags |= 2048)), l !== e && l && (t.child.flags |= 8192), yu(t, t.updateQueue), We(t), null);
      case 4:
        return zt(), e === null && $d(t.stateNode.containerInfo), t.flags |= 67108864, We(t), null;
      case 10:
        return dl(t.type), We(t), null;
      case 19:
        if (Lc(t), a = t.memoizedState, a === null) return We(t), null;
        if (u = (t.flags & 128) !== 0, s = a.rendering, s === null)
          if (u) Ho(a, !1);
          else {
            if (it !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (s = lu(e), s !== null) {
                  for (t.flags |= 128, Ho(a, !1), e = s.updateQueue, t.updateQueue = e, yu(t, e), t.subtreeFlags = 0, e = l, l = t.child; l !== null; )
                    mm(l, e), l = l.sibling;
                  return No(
                    t,
                    Et.current & 1 | 2
                  ), Ne && sl(t, a.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            a.tail !== null && Kt() > Du && (t.flags |= 128, u = !0, Ho(a, !1), t.lanes = 4194304);
          }
        else {
          if (!u)
            if (e = lu(s), e !== null) {
              if (t.flags |= 128, u = !0, e = e.updateQueue, t.updateQueue = e, yu(t, e), Ho(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !s.alternate && !Ne)
                return We(t), null;
            } else
              2 * Kt() - a.renderingStartTime > Du && l !== 536870912 && (t.flags |= 128, u = !0, Ho(a, !1), t.lanes = 4194304);
          a.isBackwards ? (s.sibling = t.child, t.child = s) : (e = a.last, e !== null ? e.sibling = s : t.child = s, a.last = s);
        }
        if (a.tail !== null) {
          e = a.tail;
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
          return a.rendering = e, a.tail = e.sibling, a.renderingStartTime = Kt(), e.sibling = null, s = Et.current, s = u ? s & 1 | 2 : s & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !l || Ne ? No(t, s) : (l = s, Ae(_t, t), Ae(Et, l), Ot === null && (Ot = t)), Ne && sl(t, a.treeForkCount), e;
        }
        return We(t), null;
      case 22:
      case 23:
        return tn(t), Uc(), a = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (l & 536870912) !== 0 && (t.flags & 128) === 0 && (We(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : We(t), l = t.updateQueue, l !== null && yu(t, l.retryQueue), l = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== l && (t.flags |= 2048), e !== null && ge(Na), null;
      case 24:
        return l = null, e !== null && (l = e.memoizedState.cache), t.memoizedState.cache !== l && (t.flags |= 2048), dl(st), We(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, We(t), null;
    }
    throw Error(r(156, t.tag));
  }
  function JC(e, t) {
    switch (Sc(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return dl(st), zt(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return xa(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (tn(t), t.alternate === null)
            throw Error(r(340));
          Ma();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (tn(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(r(340));
          Ma();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Lc(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return zt(), null;
      case 10:
        return dl(t.type), null;
      case 22:
      case 23:
        return tn(t), Uc(), e !== null && ge(Na), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return dl(st), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Gh(e, t) {
    switch (Sc(t), t.tag) {
      case 3:
        dl(st), zt();
        break;
      case 26:
      case 27:
      case 5:
        xa(t);
        break;
      case 4:
        zt();
        break;
      case 31:
        t.memoizedState !== null && tn(t);
        break;
      case 13:
        tn(t);
        break;
      case 19:
        Lc(t);
        break;
      case 10:
        dl(t.type);
        break;
      case 22:
      case 23:
        tn(t), Uc(), e !== null && ge(Na);
        break;
      case 24:
        dl(st);
    }
  }
  function Po(e, t) {
    try {
      var l = t.updateQueue, a = l !== null ? l.lastEffect : null;
      if (a !== null) {
        var u = a.next;
        l = u;
        do {
          if ((l.tag & e) === e) {
            a = void 0;
            var s = l.create, m = l.inst;
            a = s(), m.destroy = a;
          }
          l = l.next;
        } while (l !== u);
      }
    } catch (C) {
      $e(t, t.return, C);
    }
  }
  function Yl(e, t, l) {
    try {
      var a = t.updateQueue, u = a !== null ? a.lastEffect : null;
      if (u !== null) {
        var s = u.next;
        a = s;
        do {
          if ((a.tag & e) === e) {
            var m = a.inst, C = m.destroy;
            if (C !== void 0) {
              m.destroy = void 0, u = t;
              var M = l, P = C;
              try {
                P();
              } catch (q) {
                $e(
                  u,
                  M,
                  q
                );
              }
            }
          }
          a = a.next;
        } while (a !== s);
      }
    } catch (q) {
      $e(t, t.return, q);
    }
  }
  function kh(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var l = e.stateNode;
      try {
        Nm(t, l);
      } catch (a) {
        $e(e, e.return, a);
      }
    }
  }
  function Fh(e, t, l) {
    l.props = Ha(
      e.type,
      e.memoizedProps
    ), l.state = e.memoizedState;
    try {
      l.componentWillUnmount();
    } catch (a) {
      $e(e, t, a);
    }
  }
  function Vn(e, t) {
    try {
      var l = e.ref;
      if (l !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var a = e.stateNode;
            break;
          case 30:
            var u = e.stateNode, s = ol(e.memoizedProps, u);
            (u.ref === null || u.ref.name !== s) && (u.ref = Jv(s)), a = u.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var m = new rn(e);
              v(
                e.child,
                !1,
                q1,
                m,
                void 0,
                void 0
              ), e.stateNode = m;
            }
            a = e.stateNode;
            break;
          default:
            a = e.stateNode;
        }
        typeof l == "function" ? e.refCleanup = l(a) : l.current = a;
      }
    } catch (C) {
      $e(e, t, C);
    }
  }
  function Rt(e, t) {
    var l = e.ref, a = e.refCleanup;
    if (l !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (u) {
          $e(e, t, u);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (u) {
          $e(e, t, u);
        }
      else l.current = null;
  }
  function xu(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
      for (var l = 0; l < t.length; l++)
        ay(
          e.stateNode,
          t[l]
        );
  }
  function Yh(e) {
    for (var t = e.return; t !== null && (gd(t) && ay(e.stateNode, t.stateNode), !pd(t)); )
      t = t.return;
  }
  function Vo(e) {
    for (var t = e.return; t !== null && (gd(t) && G1(e.stateNode, t.stateNode), !pd(t)); )
      t = t.return;
  }
  function pd(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function gd(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function md(e) {
    var t = e.type, l = e.memoizedProps, a = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          l.autoFocus && a.focus();
          break e;
        case "img":
          l.src ? a.src = l.src : l.srcSet && (a.srcset = l.srcSet);
      }
    } catch (u) {
      $e(e, e.return, u);
    }
  }
  function hd(e, t, l) {
    try {
      var a = e.stateNode;
      _1(a, e.type, l, t), a[Vt] = t;
    } catch (u) {
      $e(e, e.return, u);
    }
  }
  function $h(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Wl(e.type) || e.tag === 4;
  }
  function vd(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || $h(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && Wl(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function yd(e, t, l, a) {
    var u = e.tag;
    if (u === 5 || u === 6)
      u = e.stateNode, t ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(u, t) : (t = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, t.appendChild(u), l = l._reactRootContainer, l != null || t.onclick !== null || (t.onclick = Ln)), xu(e, a), Ve = !0;
    else if (u !== 4 && (u === 27 && (xu(e, a), a = null, Wl(e.type) && (l = e.stateNode, t = null)), e = e.child, e !== null))
      for (yd(
        e,
        t,
        l,
        a
      ), e = e.sibling; e !== null; )
        yd(
          e,
          t,
          l,
          a
        ), e = e.sibling;
  }
  function bu(e, t, l, a) {
    var u = e.tag;
    if (u === 5 || u === 6)
      u = e.stateNode, t ? l.insertBefore(u, t) : l.appendChild(u), xu(e, a), Ve = !0;
    else if (u !== 4 && (u === 27 && (xu(e, a), a = null, Wl(e.type) && (l = e.stateNode)), e = e.child, e !== null))
      for (bu(
        e,
        t,
        l,
        a
      ), e = e.sibling; e !== null; )
        bu(
          e,
          t,
          l,
          a
        ), e = e.sibling;
  }
  function Xh(e) {
    var t = e.stateNode, l = e.memoizedProps;
    try {
      for (var a = e.type, u = t.attributes; u.length; )
        t.removeAttributeNode(u[0]);
      Tt(t, a, l), t[Ct] = e, t[Vt] = l;
    } catch (s) {
      $e(e, e.return, s);
    }
  }
  var Su = !1, nn = null;
  function Qh(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (Su = !0);
  }
  var Bn = null;
  function Kh() {
    var e = Bn;
    return Bn = null, e;
  }
  var qt = 0;
  function wi(e, t, l, a, u) {
    return qt = 0, Zh(
      e.child,
      t,
      l,
      a,
      u
    );
  }
  function Zh(e, t, l, a, u) {
    for (var s = !1; e !== null; ) {
      if (e.tag === 5) {
        var m = e.stateNode;
        if (a !== null) {
          var C = tf(m);
          a.push(C), C.view && (s = !0);
        } else
          s || tf(m).view && (s = !0);
        Su = !0, Kv(
          m,
          qt === 0 ? t : t + "_" + qt,
          l
        ), qt++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && u || Zh(
        e.child,
        t,
        l,
        a,
        u
      ) && (s = !0));
      e = e.sibling;
    }
    return s;
  }
  function qn(e, t) {
    for (; e !== null; )
      e.tag === 5 ? Zv(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || qn(
        e.child,
        t
      )), e = e.sibling;
  }
  function Cu(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (Cu(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(r(544));
          var l = t.name;
          t = rl(t.default, t.share), t !== "none" && (wi(
            e,
            l,
            t,
            null,
            !1
          ) || qn(e.child, !1));
        }
        e = e.sibling;
      }
  }
  function xd(e, t) {
    if (e.tag === 30) {
      var l = e.stateNode, a = e.memoizedProps, u = ol(a, l), s = rl(
        a.default,
        l.paired ? a.share : a.enter
      );
      s !== "none" ? wi(e, u, s, null, !1) ? (Cu(e), l.paired || t || Oi(e, a.onEnter)) : qn(e.child, !1) : Cu(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        xd(e, t), e = e.sibling;
    else Cu(e);
  }
  function bd(e) {
    if (nn !== null && nn.size !== 0) {
      var t = nn;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var l = e.memoizedProps, a = l.name;
              if (a != null && a !== "auto") {
                var u = t.get(a);
                if (u !== void 0) {
                  var s = rl(
                    l.default,
                    l.share
                  );
                  if (s !== "none" && (wi(
                    e,
                    a,
                    s,
                    null,
                    !1
                  ) ? (s = e.stateNode, u.paired = s, s.paired = u, Oi(e, l.onShare)) : qn(e.child, !1)), t.delete(a), t.size === 0) break;
                }
              }
            }
            bd(e);
          }
          e = e.sibling;
        }
    }
  }
  function Sd(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps, l = ol(t, e.stateNode), a = nn !== null ? nn.get(l) : void 0, u = rl(
        t.default,
        a !== void 0 ? t.share : t.exit
      );
      u !== "none" && (wi(e, l, u, null, !1) ? a !== void 0 ? (u = e.stateNode, a.paired = u, u.paired = a, nn.delete(l), Oi(e, t.onShare)) : Oi(e, t.onExit) : qn(e.child, !1)), nn !== null && bd(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Sd(e), e = e.sibling;
    else
      nn !== null && bd(e);
  }
  function Jh(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, l = ol(t, e.stateNode);
        t = rl(t.default, t.update), e.flags &= -5, t !== "none" && wi(
          e,
          l,
          t,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && Jh(e);
      e = e.sibling;
    }
  }
  function Cd(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && (t.paired = null, qn(e.child, !1));
          }
          Cd(e);
        }
        e = e.sibling;
      }
  }
  function wu(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, qn(e.child, !1), Cd(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        wu(e), e = e.sibling;
    else Cd(e);
  }
  function Wh(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? qn(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && Wh(e), e = e.sibling;
  }
  function wd(e, t, l, a, u, s, m) {
    for (var C = !1; t !== null; ) {
      if (t.tag === 5) {
        var M = t.stateNode;
        if (s !== null && qt < s.length) {
          var P = s[qt], q = tf(M);
          (P.view || q.view) && (C = !0);
          var Q;
          if (Q = (e.flags & 4) === 0)
            if (q.clip) Q = !0;
            else {
              Q = P.rect;
              var L = q.rect;
              Q = Q.y !== L.y || Q.x !== L.x || Q.height !== L.height || Q.width !== L.width;
            }
          Q && (e.flags |= 4), q.abs ? q = !P.abs : (P = P.rect, q = q.rect, q = P.height !== q.height || P.width !== q.width), q && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && Kv(
          M,
          qt === 0 ? l : l + "_" + qt,
          u
        ), C && (e.flags & 4) !== 0 || (Bn === null && (Bn = []), Bn.push(
          M,
          qt === 0 ? a : a + "_" + qt,
          t.memoizedProps
        )), qt++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && m ? e.flags |= t.flags & 32 : wd(
        e,
        t.child,
        l,
        a,
        u,
        s,
        m
      ) && (C = !0));
      t = t.sibling;
    }
    return C;
  }
  function ev(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var l = e.memoizedProps, a = e.stateNode, u = ol(l, a), s = rl(l.default, l.update), m;
        m = e.memoizedState, e.memoizedState = null, a = e;
        var C = e.child;
        qt = 0, u = wd(
          a,
          C,
          u,
          u,
          s,
          m,
          !1
        ), (e.flags & 4) !== 0 && u && Oi(e, l.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && ev(e);
      e = e.sibling;
    }
  }
  var xt = !1, Fe = !1, Gn = !1, _d = !1, tv = typeof WeakSet == "function" ? WeakSet : Set, bt = null, kn = !1, Bo = !1, _u = !1, Ed = !1;
  function WC(e, t, l) {
    if (e = e.containerInfo, Kd = Bi, e = im(e), dc(e)) {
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
            var s = u.anchorOffset, m = u.focusNode;
            u = u.focusOffset;
            try {
              a.nodeType, m.nodeType;
            } catch {
              a = null;
              break e;
            }
            var C = 0, M = -1, P = -1, q = 0, Q = 0, L = e, B = null;
            t: for (; ; ) {
              for (var re; L !== a || s !== 0 && L.nodeType !== 3 || (M = C + s), L !== m || u !== 0 && L.nodeType !== 3 || (P = C + u), L.nodeType === 3 && (C += L.nodeValue.length), (re = L.firstChild) !== null; )
                B = L, L = re;
              for (; ; ) {
                if (L === e) break t;
                if (B === a && ++q === s && (M = C), B === m && ++Q === u && (P = C), (re = L.nextSibling) !== null) break;
                L = B, B = L.parentNode;
              }
              L = re;
            }
            a = M === -1 || P === -1 ? null : { start: M, end: P };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (Zd = { focusedElem: e, selectionRange: a }, Bi = !1, l = (l & 335544064) === l, bt = t, t = l ? 9270 : 1024; bt !== null; ) {
      if (e = bt, l && (a = e.deletions, a !== null))
        for (s = 0; s < a.length; s++)
          l && Sd(a[s]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        l && Qh(e), Eu(l);
      else {
        if (e.tag === 22) {
          if (a = e.alternate, e.memoizedState !== null) {
            a !== null && a.memoizedState === null && l && Sd(a), Eu(l);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            l && Qh(e), Eu(l);
            continue;
          }
        }
        a = e.child, (e.subtreeFlags & t) !== 0 && a !== null ? (a.return = e, bt = a) : (l && Jh(e), Eu(l));
      }
    }
    nn = null;
  }
  function Eu(e) {
    for (; bt !== null; ) {
      var t = bt, l = e, a = t.alternate, u = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((u & 1024) !== 0 && a !== null) {
            l = void 0, u = a.memoizedProps, a = a.memoizedState;
            var s = t.stateNode;
            try {
              var m = Ha(
                t.type,
                u
              );
              l = s.getSnapshotBeforeUpdate(
                m,
                a
              ), s.__reactInternalSnapshotBeforeUpdate = l;
            } catch (C) {
              $e(t, t.return, C);
            }
          }
          break;
        case 3:
          if ((u & 1024) !== 0) {
            if (a = t.stateNode.containerInfo, l = a.nodeType, l === 9)
              af(a);
            else if (l === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  af(a);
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
          l && a !== null && (l = ol(
            a.memoizedProps,
            a.stateNode
          ), u = t.memoizedProps, u = rl(u.default, u.update), u !== "none" && wi(
            a,
            l,
            u,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((u & 1024) !== 0) throw Error(r(163));
      }
      if (a = t.sibling, a !== null) {
        a.return = t.return, bt = a;
        break;
      }
      bt = t.return;
    }
  }
  function nv(e, t, l) {
    var a = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        Fn(e, l), a & 4 && Po(5, l);
        break;
      case 1:
        if (Fn(e, l), a & 4)
          if (e = l.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (m) {
              $e(l, l.return, m);
            }
          else {
            var u = Ha(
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
            } catch (m) {
              $e(
                l,
                l.return,
                m
              );
            }
          }
        a & 64 && kh(l), a & 512 && Vn(l, l.return);
        break;
      case 3:
        if (Fn(e, l), a & 64 && (e = l.updateQueue, e !== null)) {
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
            Nm(e, t);
          } catch (m) {
            $e(l, l.return, m);
          }
        }
        break;
      case 27:
        t === null && a & 4 && Xh(l);
      case 26:
      case 5:
        Fn(e, l), t === null && a & 4 && md(l), a & 512 && Vn(l, l.return);
        break;
      case 12:
        Fn(e, l);
        break;
      case 31:
        Fn(e, l), a & 4 && ov(e, l);
        break;
      case 13:
        Fn(e, l), a & 4 && rv(e, l), a & 64 && (e = l.memoizedState, e !== null && (e = e.dehydrated, e !== null && (l = d1.bind(
          null,
          l
        ), Y1(e, l))));
        break;
      case 22:
        if (a = l.memoizedState !== null || xt, !a) {
          var s = t !== null && t.memoizedState !== null || Fe;
          t = xt, u = Fe, xt = a, (Fe = s) && !u ? (a = 2, (l.subtreeFlags & 8772) !== 0 && (a |= 1), Dn(
            e,
            l,
            a
          )) : Fn(e, l), xt = t, Fe = u;
        }
        break;
      case 30:
        Fn(e, l), a & 512 && Vn(l, l.return);
        break;
      case 7:
        a & 512 && Vn(l, l.return);
      default:
        Fn(e, l);
    }
  }
  function Rd(e, t) {
    for (e = e.child; e !== null; )
      lv(e, t), e = e.sibling;
  }
  function lv(e, t) {
    switch (e.tag) {
      case 5:
      case 26:
        try {
          var l = e.stateNode;
          if (t) {
            var a = l.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var u = e.stateNode, s = e.memoizedProps.style, m = s != null && s.hasOwnProperty("display") ? s.display : null;
            u.style.display = m == null || typeof m == "boolean" ? "" : ("" + m).trim();
          }
        } catch (M) {
          $e(e, e.return, M);
        }
        Td(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, Ve = !0;
        } catch (M) {
          $e(e, e.return, M);
        }
        break;
      case 18:
        try {
          var C = e.stateNode;
          t ? Qv(C, !0) : Qv(e.stateNode, !1);
        } catch (M) {
          $e(e, e.return, M);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && Rd(e, t);
        break;
      default:
        Rd(e, t);
    }
  }
  function Td(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var l = e, a = t;
          switch (l.tag) {
            case 4:
              lv(l, a);
              break e;
            case 22:
              l.memoizedState === null && Td(l, a);
              break e;
            default:
              Td(l, a);
          }
        }
        e = e.sibling;
      }
  }
  function av(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, av(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && Dr(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var nt = null, Gt = !1;
  function Mn(e, t, l) {
    for (l = l.child; l !== null; )
      iv(e, t, l), l = l.sibling;
  }
  function iv(e, t, l) {
    if (Zt && typeof Zt.onCommitFiberUnmount == "function")
      try {
        Zt.onCommitFiberUnmount(so, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        Fe || Rt(l, t), Mn(
          e,
          t,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && !Fe && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        Fe || Rt(l, t), Vo(l);
        var a = nt, u = Gt;
        Wl(l.type) && (nt = l.stateNode, Gt = !1), Mn(
          e,
          t,
          l
        ), sy(
          l.stateNode,
          l.type,
          l.memoizedProps
        ), nt = a, Gt = u;
        break;
      case 5:
        Fe || Rt(l, t), Vo(l);
      case 6:
        if (l.tag === 6 && Vo(l), a = nt, u = Gt, nt = null, Mn(
          e,
          t,
          l
        ), nt = a, Gt = u, nt !== null)
          if (Gt)
            try {
              (nt.nodeType === 9 ? nt.body : nt.nodeName === "HTML" ? nt.ownerDocument.body : nt).removeChild(l.stateNode), Ve = !0;
            } catch (s) {
              $e(
                l,
                t,
                s
              );
            }
          else
            try {
              nt.removeChild(l.stateNode), Ve = !0;
            } catch (s) {
              $e(
                l,
                t,
                s
              );
            }
        break;
      case 18:
        nt !== null && (Gt ? (e = nt, Xv(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          l.stateNode
        ), qi(e)) : Xv(nt, l.stateNode));
        break;
      case 4:
        a = nt, u = Gt, nt = l.stateNode.containerInfo, Gt = !0, Mn(
          e,
          t,
          l
        ), nt = a, Gt = u;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Yl(2, l, t), Fe || Yl(4, l, t), Mn(
          e,
          t,
          l
        );
        break;
      case 1:
        Fe || (Rt(l, t), a = l.stateNode, typeof a.componentWillUnmount == "function" && Fh(
          l,
          t,
          a
        )), Mn(
          e,
          t,
          l
        );
        break;
      case 21:
        Mn(
          e,
          t,
          l
        );
        break;
      case 22:
        Fe = (a = Fe) || l.memoizedState !== null, Mn(
          e,
          t,
          l
        ), Fe = a;
        break;
      case 30:
        Rt(l, t), Mn(
          e,
          t,
          l
        );
        break;
      case 7:
        Fe || Rt(l, t), Mn(
          e,
          t,
          l
        );
        break;
      default:
        Mn(
          e,
          t,
          l
        );
    }
  }
  function ov(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        qi(e);
      } catch (l) {
        $e(t, t.return, l);
      }
    }
  }
  function rv(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        qi(e);
      } catch (l) {
        $e(t, t.return, l);
      }
  }
  function e1(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new tv()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new tv()), t;
      default:
        throw Error(r(435, e.tag));
    }
  }
  function Ru(e, t) {
    var l = e1(e);
    t.forEach(function(a) {
      if (!l.has(a)) {
        l.add(a);
        var u = f1.bind(null, e, a);
        a.then(u, u);
      }
    });
  }
  function Lt(e, t, l) {
    var a = t.deletions;
    if (a !== null)
      for (var u = 0; u < a.length; u++) {
        var s = a[u], m = e, C = t, M = C;
        e: for (; M !== null; ) {
          switch (M.tag) {
            case 27:
              if (Wl(M.type)) {
                nt = M.stateNode, Gt = !1;
                break e;
              }
              break;
            case 5:
              nt = M.stateNode, Gt = !1;
              break e;
            case 3:
            case 4:
              nt = M.stateNode.containerInfo, Gt = !0;
              break e;
          }
          M = M.return;
        }
        if (nt === null) throw Error(r(160));
        iv(m, C, s), nt = null, Gt = !1, m = s.alternate, m !== null && (m.return = null), s.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        uv(t, e, l), t = t.sibling;
  }
  var An = null;
  function uv(e, t, l) {
    var a = e.alternate, u = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (u & 4 && (a = e.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var s = 0; s < a.length; s++) {
            var m = a[s];
            m.ref.impl = m.nextImpl;
          }
        Lt(t, e, l), Ht(e), u & 4 && (Yl(3, e, e.return), Po(3, e), Yl(5, e, e.return));
        break;
      case 1:
        Lt(t, e, l), Ht(e), u & 512 && (Fe || a === null || Rt(a, a.return)), u & 64 && xt && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (l = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = l === null ? t : l.concat(t))));
        break;
      case 26:
        if (s = An, Lt(t, e, l), Ht(e), u & 512 && (Fe || a === null || Rt(a, a.return)), u & 4)
          if (u = a !== null ? a.memoizedState : null, l = e.memoizedState, a === null)
            if (l === null)
              if (e.stateNode === null)
                if (xt)
                  e.stateNode = Fv(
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
                        a = u.getElementsByTagName("title")[0], (!a || a[po] || a[Ct] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = u.createElement(t), u.head.insertBefore(
                          a,
                          u.querySelector("head > title")
                        )), Tt(a, t, l), a[Ct] = e, vt(a), t = a;
                        break e;
                      case "link":
                        if (s = my(
                          "link",
                          "href",
                          u
                        ).get(t + (l.href || ""))) {
                          for (m = 0; m < s.length; m++)
                            if (a = s[m], a.getAttribute("href") === (l.href == null || l.href === "" ? null : l.href) && a.getAttribute("rel") === (l.rel == null ? null : l.rel) && a.getAttribute("title") === (l.title == null ? null : l.title) && a.getAttribute("crossorigin") === (l.crossOrigin == null ? null : l.crossOrigin)) {
                              s.splice(m, 1);
                              break t;
                            }
                        }
                        a = u.createElement(t), Tt(a, t, l), u.head.appendChild(a);
                        break;
                      case "meta":
                        if (s = my(
                          "meta",
                          "content",
                          u
                        ).get(t + (l.content || ""))) {
                          for (m = 0; m < s.length; m++)
                            if (a = s[m], a.getAttribute("content") === (l.content == null ? null : "" + l.content) && a.getAttribute("name") === (l.name == null ? null : l.name) && a.getAttribute("property") === (l.property == null ? null : l.property) && a.getAttribute("http-equiv") === (l.httpEquiv == null ? null : l.httpEquiv) && a.getAttribute("charset") === (l.charSet == null ? null : l.charSet)) {
                              s.splice(m, 1);
                              break t;
                            }
                        }
                        a = u.createElement(t), Tt(a, t, l), u.head.appendChild(a);
                        break;
                      default:
                        throw Error(r(468, t));
                    }
                    a[Ct] = e, vt(a), t = a;
                  }
                  e.stateNode = t;
                }
              else
                xt || ff(s, e.type, e.stateNode);
            else
              e.stateNode = gy(
                s,
                l,
                e.memoizedProps
              );
          else
            u !== l ? (u === null ? (t = a.stateNode, t === null || Fe || t.parentNode.removeChild(t)) : u.count--, l === null ? xt || ff(s, e.type, e.stateNode) : gy(s, l, e.memoizedProps)) : l === null && e.stateNode !== null && hd(
              e,
              e.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        Lt(t, e, l), Ht(e), u & 512 && (Fe || a === null || Rt(a, a.return)), a !== null && u & 4 && hd(
          e,
          e.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (s = Gn, Gn = !1, Lt(t, e, l), Gn = s, Ht(e), u & 512 && (Fe || a === null || Rt(a, a.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            ii(t, ""), Ve = !0;
          } catch (q) {
            $e(e, e.return, q);
          }
        }
        u & 4 && e.stateNode != null && (t = e.memoizedProps, hd(
          e,
          t,
          a !== null ? a.memoizedProps : t
        )), u & 1024 && (_d = !0);
        break;
      case 6:
        if (Lt(t, e, l), Ht(e), u & 4) {
          if (e.stateNode === null)
            throw Error(r(162));
          t = e.memoizedProps, l = e.stateNode;
          try {
            l.nodeValue = t, Ve = !0;
          } catch (q) {
            $e(e, e.return, q);
          }
        }
        break;
      case 3:
        if (Ve = !1, Bu = null, s = An, An = Ko(t.containerInfo), Lt(t, e, l), An = s, Ht(e), u & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            qi(t.containerInfo);
          } catch (q) {
            $e(e, e.return, q);
          }
        _d && (_d = !1, sv(e)), Ve = !1;
        break;
      case 4:
        u = Gn, Gn = xt, a = Ag(), s = An, An = Ko(
          e.stateNode.containerInfo
        ), Lt(t, e, l), Ht(e), An = s, Ve && Bo && (_u = !0), Ve = a, Gn = u;
        break;
      case 12:
        Lt(t, e, l), Ht(e);
        break;
      case 31:
        Lt(t, e, l), Ht(e), u & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Ru(e, t)));
        break;
      case 13:
        Lt(t, e, l), Ht(e), e.child.flags & 8192 && e.memoizedState !== null != (a !== null && a.memoizedState !== null) && (Au = Kt()), u & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Ru(e, t)));
        break;
      case 22:
        s = e.memoizedState !== null, m = a !== null && a.memoizedState !== null;
        var C = xt, M = Fe, P = Gn;
        xt = C || s, Gn = P || s, Fe = M || m, Lt(t, e, l), Fe = M, Gn = P, xt = C, Ht(e), u & 8192 && (t = e.stateNode, t._visibility = s ? t._visibility & -2 : t._visibility | 1, !s || a === null || m || xt || Fe || (t = m || Fe, l = xt, a = Fe, xt = s || xt, Fe = t, $l(e, 2), xt = l, Fe = a), !s && Gn || Rd(e, s)), u & 4 && (t = e.updateQueue, t !== null && (l = t.retryQueue, l !== null && (t.retryQueue = null, Ru(e, l))));
        break;
      case 19:
        Lt(t, e, l), Ht(e), u & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Ru(e, t)));
        break;
      case 30:
        u & 512 && (Fe || a === null || Rt(a, a.return)), u = Ag(), s = Bo, m = (l & 335544064) === l, C = e.memoizedProps, Bo = m && rl(
          C.default,
          C.update
        ) !== "none", Lt(t, e, l), Ht(e), m && a !== null && Ve && (e.flags |= 4), Bo = s, Ve = u;
        break;
      case 21:
        break;
      case 7:
        u & 512 && (Fe || a === null || Rt(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = e);
      default:
        Lt(t, e, l), Ht(e);
    }
  }
  function Ht(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var l, a = e.return; a !== null; ) {
          if ($h(a)) {
            l = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var u = e.return; u !== null; ) {
          if (gd(u)) {
            var s = u.stateNode;
            a === null ? a = [s] : a.push(s);
          }
          if (pd(u)) break;
          u = u.return;
        }
        var m = a;
        if (l == null) throw Error(r(160));
        switch (l.tag) {
          case 27:
            var C = l.stateNode, M = vd(e);
            bu(
              e,
              M,
              C,
              m
            );
            break;
          case 5:
            var P = l.stateNode;
            l.flags & 32 && (ii(P, ""), l.flags &= -33);
            var q = vd(e);
            bu(
              e,
              q,
              P,
              m
            );
            break;
          case 3:
          case 4:
            var Q = l.stateNode.containerInfo, L = vd(e);
            yd(
              e,
              L,
              Q,
              m
            );
            break;
          default:
            throw Error(r(161));
        }
      } catch (B) {
        $e(e, e.return, B);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function sv(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        sv(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, Bi = !0, t.reset(), Bi = !1), e = e.sibling;
      }
  }
  function _i(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        cv(t, e), t = t.sibling;
    else ev(t);
  }
  function cv(e, t) {
    var l = e.alternate;
    if (l === null) xd(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (Ed = kn = !1, Kh(), _i(t, e), !kn && !_u) {
            if (e = Bn, e !== null)
              for (var a = 0; a < e.length; a += 3) {
                l = e[a];
                var u = e[a + 1];
                Zv(l, e[a + 2]), l = l.ownerDocument.documentElement, l !== null && l.animate(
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
            )), Ed = !0;
          }
          Bn = null;
          break;
        case 5:
          _i(t, e);
          break;
        case 4:
          a = kn, kn = !1, _i(t, e), kn && (_u = !0), kn = a;
          break;
        case 22:
          e.memoizedState === null && (l.memoizedState !== null ? xd(e, !1) : _i(t, e));
          break;
        case 30:
          a = kn, u = Kh(), kn = !1, _i(t, e), kn && (e.flags |= 4);
          var s = e.memoizedProps, m = e.stateNode;
          t = ol(s, m), m = ol(l.memoizedProps, m);
          var C = rl(s.default, s.update);
          C === "none" ? t = !1 : (s = l.memoizedState, l.memoizedState = null, l = e.child, qt = 0, t = wd(
            e,
            l,
            t,
            m,
            C,
            s,
            !0
          ), qt !== (s === null ? 0 : s.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (Oi(
            e,
            e.memoizedProps.onUpdate
          ), Bn = u) : u !== null && (u.push.apply(u, Bn), Bn = u), kn = (e.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          _i(t, e);
      }
  }
  function Fn(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        nv(e, t.alternate, t), t = t.sibling;
  }
  function $l(e, t) {
    for (e = e.child; e !== null; ) {
      var l = e, a = t;
      switch (l.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Yl(4, l, l.return), $l(
            l,
            a
          );
          break;
        case 1:
          Rt(l, l.return);
          var u = l.stateNode;
          typeof u.componentWillUnmount == "function" && Fh(
            l,
            l.return,
            u
          ), $l(
            l,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && sy(
            l.stateNode,
            l.type,
            l.memoizedProps
          );
        case 5:
          Rt(l, l.return), l.tag !== 5 && l.tag !== 27 || Vo(l), $l(
            l,
            a
          );
          break;
        case 6:
          Vo(l);
          break;
        case 26:
          Rt(l, l.return), u = l.stateNode, l.memoizedState !== null || u === null || Fe || u.parentNode.removeChild(u), $l(
            l,
            a
          );
          break;
        case 22:
          l.memoizedState === null && $l(
            l,
            a
          );
          break;
        case 30:
          Rt(l, l.return), $l(
            l,
            a
          );
          break;
        case 7:
          Rt(l, l.return);
        default:
          $l(
            l,
            a
          );
      }
      e = e.sibling;
    }
  }
  function Dn(e, t, l) {
    for (l = (t.subtreeFlags & 8772) !== 0 ? l : l & -2, t = t.child; t !== null; ) {
      var a = t.alternate, u = e, s = t, m = s.flags, C = (l & 1) !== 0;
      switch (s.tag) {
        case 0:
        case 11:
        case 15:
          Dn(
            u,
            s,
            l
          ), Po(4, s);
          break;
        case 1:
          if (Dn(
            u,
            s,
            l
          ), a = s, u = a.stateNode, typeof u.componentDidMount == "function")
            try {
              u.componentDidMount();
            } catch (q) {
              $e(a, a.return, q);
            }
          if (a = s, u = a.updateQueue, u !== null) {
            var M = a.stateNode;
            try {
              var P = u.shared.hiddenCallbacks;
              if (P !== null)
                for (u.shared.hiddenCallbacks = null, u = 0; u < P.length; u++)
                  jm(P[u], M);
            } catch (q) {
              $e(a, a.return, q);
            }
          }
          C && m & 64 && kh(s), Vn(s, s.return);
          break;
        case 27:
          (l & 2) !== 0 && Xh(s);
        case 5:
          s.tag !== 5 && s.tag !== 27 || Yh(s), Dn(
            u,
            s,
            l
          ), C && a === null && m & 4 && md(s), Vn(s, s.return);
          break;
        case 6:
          Yh(s);
          break;
        case 26:
          M = s.stateNode, s.memoizedState !== null || M === null || xt || ff(
            Ko(M.ownerDocument),
            s.type,
            M
          ), Dn(
            u,
            s,
            l
          ), C && a === null && m & 4 && md(s), Vn(s, s.return);
          break;
        case 12:
          Dn(
            u,
            s,
            l
          );
          break;
        case 31:
          Dn(
            u,
            s,
            l
          ), C && m & 4 && ov(u, s);
          break;
        case 13:
          Dn(
            u,
            s,
            l
          ), C && m & 4 && rv(u, s);
          break;
        case 22:
          s.memoizedState === null && Dn(
            u,
            s,
            l
          ), Vn(s, s.return);
          break;
        case 30:
          Dn(
            u,
            s,
            l
          ), Vn(s, s.return);
          break;
        case 7:
          Vn(s, s.return);
        default:
          Dn(
            u,
            s,
            l
          );
      }
      t = t.sibling;
    }
  }
  function Md(e, t) {
    var l = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== l && (e != null && e.refCount++, l != null && Ro(l));
  }
  function Ad(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Ro(e));
  }
  function bn(e, t, l, a) {
    var u = (l & 335544064) === l;
    if (t.subtreeFlags & (u ? 10262 : 10256))
      for (t = t.child; t !== null; )
        dv(
          e,
          t,
          l,
          a
        ), t = t.sibling;
    else u && Wh(t);
  }
  function dv(e, t, l, a) {
    var u = (l & 335544064) === l;
    u && t.alternate === null && t.return !== null && t.return.alternate !== null && wu(t);
    var s = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        bn(
          e,
          t,
          l,
          a
        ), s & 2048 && Po(9, t);
        break;
      case 1:
        bn(
          e,
          t,
          l,
          a
        );
        break;
      case 3:
        bn(
          e,
          t,
          l,
          a
        ), u && Ed && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), s & 2048 && (s = null, t.alternate !== null && (s = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== s && (t.refCount++, s != null && Ro(s)));
        break;
      case 12:
        if (s & 2048) {
          bn(
            e,
            t,
            l,
            a
          ), s = t.stateNode;
          try {
            var m = t.memoizedProps, C = m.id, M = m.onPostCommit;
            typeof M == "function" && M(
              C,
              t.alternate === null ? "mount" : "update",
              s.passiveEffectDuration,
              -0
            );
          } catch (P) {
            $e(t, t.return, P);
          }
        } else
          bn(
            e,
            t,
            l,
            a
          );
        break;
      case 31:
        bn(
          e,
          t,
          l,
          a
        );
        break;
      case 13:
        bn(
          e,
          t,
          l,
          a
        );
        break;
      case 23:
        break;
      case 22:
        m = t.stateNode, C = t.alternate, t.memoizedState !== null ? (u && C !== null && C.memoizedState === null && wu(C), m._visibility & 2 ? bn(
          e,
          t,
          l,
          a
        ) : qo(
          e,
          t
        )) : (u && C !== null && C.memoizedState !== null && wu(t), m._visibility & 2 ? bn(
          e,
          t,
          l,
          a
        ) : (m._visibility |= 2, Ei(
          e,
          t,
          l,
          a,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), s & 2048 && Md(C, t);
        break;
      case 24:
        bn(
          e,
          t,
          l,
          a
        ), s & 2048 && Ad(t.alternate, t);
        break;
      case 30:
        u && (s = t.alternate, s !== null && (qn(s.child, !0), qn(t.child, !0))), bn(
          e,
          t,
          l,
          a
        );
        break;
      default:
        bn(
          e,
          t,
          l,
          a
        );
    }
  }
  function Ei(e, t, l, a, u) {
    for (u = u && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var s = e, m = t, C = l, M = a, P = m.flags;
      switch (m.tag) {
        case 0:
        case 11:
        case 15:
          Ei(
            s,
            m,
            C,
            M,
            u
          ), Po(8, m);
          break;
        case 23:
          break;
        case 22:
          var q = m.stateNode;
          m.memoizedState !== null ? q._visibility & 2 ? Ei(
            s,
            m,
            C,
            M,
            u
          ) : qo(
            s,
            m
          ) : (q._visibility |= 2, Ei(
            s,
            m,
            C,
            M,
            u
          )), u && P & 2048 && Md(
            m.alternate,
            m
          );
          break;
        case 24:
          Ei(
            s,
            m,
            C,
            M,
            u
          ), u && P & 2048 && Ad(m.alternate, m);
          break;
        default:
          Ei(
            s,
            m,
            C,
            M,
            u
          );
      }
      t = t.sibling;
    }
  }
  function qo(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var l = e, a = t, u = a.flags;
        switch (a.tag) {
          case 22:
            qo(l, a), u & 2048 && Md(
              a.alternate,
              a
            );
            break;
          case 24:
            qo(l, a), u & 2048 && Ad(a.alternate, a);
            break;
          default:
            qo(l, a);
        }
        t = t.sibling;
      }
  }
  var Pa = 8192;
  function Va(e, t, l) {
    if (e.subtreeFlags & Pa)
      for (e = e.child; e !== null; )
        fv(
          e,
          t,
          l
        ), e = e.sibling;
  }
  function fv(e, t, l) {
    switch (e.tag) {
      case 26:
        Va(
          e,
          t,
          l
        ), e.flags & Pa && (e.memoizedState !== null ? ow(
          l,
          An,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (t & 335544128) === t && xy(l, e)));
        break;
      case 5:
        Va(
          e,
          t,
          l
        ), e.flags & Pa && (e = e.stateNode, (t & 335544128) === t && xy(l, e));
        break;
      case 3:
      case 4:
        var a = An;
        An = Ko(e.stateNode.containerInfo), Va(
          e,
          t,
          l
        ), An = a;
        break;
      case 22:
        e.memoizedState === null && (a = e.alternate, a !== null && a.memoizedState !== null ? (a = Pa, Pa = 16777216, Va(
          e,
          t,
          l
        ), Pa = a) : Va(
          e,
          t,
          l
        ));
        break;
      case 30:
        if ((e.flags & Pa) !== 0 && (a = e.memoizedProps.name, a != null && a !== "auto")) {
          var u = e.stateNode;
          u.paired = null, nn === null && (nn = /* @__PURE__ */ new Map()), nn.set(a, u);
        }
        Va(
          e,
          t,
          l
        );
        break;
      default:
        Va(
          e,
          t,
          l
        );
    }
  }
  function pv(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function Go(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var a = t[l];
          bt = a, mv(
            a,
            e
          );
        }
      pv(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        gv(e), e = e.sibling;
  }
  function gv(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Go(e), e.flags & 2048 && Yl(9, e, e.return);
        break;
      case 3:
        Go(e);
        break;
      case 12:
        Go(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Tu(e)) : Go(e);
        break;
      default:
        Go(e);
    }
  }
  function Tu(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var a = t[l];
          bt = a, mv(
            a,
            e
          );
        }
      pv(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          Yl(8, t, t.return), Tu(t);
          break;
        case 22:
          l = t.stateNode, l._visibility & 2 && (l._visibility &= -3, Tu(t));
          break;
        default:
          Tu(t);
      }
      e = e.sibling;
    }
  }
  function mv(e, t) {
    for (; bt !== null; ) {
      var l = bt;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          Yl(8, l, t);
          break;
        case 23:
        case 22:
          if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
            var a = l.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          Ro(l.memoizedState.cache);
      }
      if (a = l.child, a !== null) a.return = l, bt = a;
      else
        e: for (l = e; bt !== null; ) {
          a = bt;
          var u = a.sibling, s = a.return;
          if (av(a), a === l) {
            bt = null;
            break e;
          }
          if (u !== null) {
            u.return = s, bt = u;
            break e;
          }
          bt = s;
        }
    }
  }
  var t1 = {
    getCacheForType: function(e) {
      var t = wt(st), l = t.data.get(e);
      return l === void 0 && (l = e(), t.data.set(e, l)), l;
    },
    cacheSignal: function() {
      return wt(st).controller.signal;
    }
  }, n1 = typeof WeakMap == "function" ? WeakMap : Map, Ge = 0, Ze = null, ze = null, Ie = 0, Ye = 0, ln = null, Xl = !1, Ri = !1, Dd = !1, hl = 0, it = 0, Ql = 0, Ba = 0, Mu = 0, an = 0, Ti = 0, ko = null, kt = null, Od = !1, Au = 0, hv = 0, Du = 1 / 0, Ou = null, Kl = null, lt = 0, On = null, qa = null, Yn = 0, jd = 0, Nd = null, vv = null, Mi = null, Ai = null, Di = null, Fo = 0, ju = null;
  function on() {
    return (Ge & 2) !== 0 && Ie !== 0 ? Ie & -Ie : ae.T !== null ? Gd() : bg();
  }
  function yv() {
    if (an === 0)
      if ((Ie & 536870912) === 0 || Ne) {
        var e = Rr;
        Rr <<= 1, (Rr & 3932160) === 0 && (Rr = 262144), an = e;
      } else an = 536870912;
    return e = _t.current, e !== null && (e.flags |= 32), an;
  }
  function Oi(e, t) {
    if (t != null) {
      var l = e.stateNode, a = l.ref;
      a === null && (a = l.ref = Jv(
        ol(e.memoizedProps, l)
      )), Ai === null && (Ai = []), Ai.push(t.bind(null, a));
    }
  }
  function Ft(e, t, l) {
    (e === Ze && (Ye === 2 || Ye === 9) || e.cancelPendingCommit !== null) && (ji(e, 0), Zl(
      e,
      Ie,
      an,
      !1
    )), fo(e, l), ((Ge & 2) === 0 || e !== Ze) && (e === Ze && ((Ge & 2) === 0 && (Ba |= l), it === 4 && Zl(
      e,
      Ie,
      an,
      !1
    )), $n(e));
  }
  function xv(e, t, l) {
    if ((Ge & 6) !== 0) throw Error(r(327));
    var a = !l && (t & 127) === 0 && (t & e.expiredLanes) === 0 || co(e, t), u = a ? i1(e, t) : Ud(e, t, !0), s = a;
    do {
      if (u === 0) {
        Ri && !a && Zl(e, t, 0, !1);
        break;
      } else {
        if (l = e.current.alternate, s && !l1(l)) {
          u = Ud(e, t, !1), s = !1;
          continue;
        }
        if (u === 2) {
          if (s = t, e.errorRecoveryDisabledLanes & s)
            var m = 0;
          else
            m = e.pendingLanes & -536870913, m = m !== 0 ? m : m & 536870912 ? 536870912 : 0;
          if (m !== 0) {
            t = m;
            e: {
              var C = e;
              u = ko;
              var M = C.current.memoizedState.isDehydrated;
              if (M && (ji(C, m).flags |= 256), m = Ud(
                C,
                m,
                !1
              ), m !== 2 && m !== 6) {
                if (Dd && !M) {
                  C.errorRecoveryDisabledLanes |= s, Ba |= s, u = 4;
                  break e;
                }
                s = kt, kt = u, s !== null && (kt === null ? kt = s : kt.push.apply(
                  kt,
                  s
                ));
              }
              u = m;
            }
            if (s = !1, u !== 2) continue;
          }
        }
        if (u === 1) {
          ji(e, 0), Zl(e, t, 0, !0);
          break;
        }
        e: {
          switch (a = e, s = u, s) {
            case 0:
            case 1:
              throw Error(r(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              Zl(
                a,
                t,
                an,
                !Xl
              );
              break e;
            case 2:
              kt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(r(329));
          }
          if ((t & 62914560) === t && (u = Au + 300 - Kt(), 10 < u)) {
            if (Zl(
              a,
              t,
              an,
              !Xl
            ), Mr(a, 0, !0) !== 0) break e;
            Yn = t, a.timeoutHandle = ef(
              bv.bind(
                null,
                a,
                l,
                kt,
                Ou,
                Od,
                t,
                an,
                Ba,
                Ti,
                Xl,
                s,
                "Throttled",
                -0,
                0
              ),
              u
            );
            break e;
          }
          bv(
            a,
            l,
            kt,
            Ou,
            Od,
            t,
            an,
            Ba,
            Ti,
            Xl,
            s,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    $n(e);
  }
  function bv(e, t, l, a, u, s, m, C, M, P, q, Q, L, B) {
    e.timeoutHandle = -1;
    var re = t.subtreeFlags, ve = (s & 335544064) === s;
    if (Q = null, (ve || re & 8192 || (re & 16785408) === 16785408) && (Q = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Ln
    }, nn = null, fv(
      t,
      s,
      Q
    ), ve && (re = Q, ve = e.containerInfo, ve = (ve.nodeType === 9 ? ve : ve.ownerDocument).__reactViewTransition, ve != null && (re.count++, re.waitingForViewTransition = !0, re = Wo.bind(re), ve.finished.then(re, re))), re = (s & 62914560) === s ? Au - Kt() : (s & 4194048) === s ? hv - Kt() : 0, re = rw(
      Q,
      re
    ), re !== null)) {
      Yn = s, e.cancelPendingCommit = re(
        Mv.bind(
          null,
          e,
          t,
          s,
          l,
          a,
          u,
          m,
          C,
          M,
          P,
          q,
          Q,
          null,
          L,
          B
        )
      ), Zl(e, s, m, !P);
      return;
    }
    Mv(
      e,
      t,
      s,
      l,
      a,
      u,
      m,
      C,
      M,
      P,
      q,
      Q
    );
  }
  function l1(e) {
    for (var t = e; ; ) {
      var l = t.tag;
      if ((l === 0 || l === 11 || l === 15) && t.flags & 16384 && (l = t.updateQueue, l !== null && (l = l.stores, l !== null)))
        for (var a = 0; a < l.length; a++) {
          var u = l[a], s = u.getSnapshot;
          u = u.value;
          try {
            if (!en(s(), u)) return !1;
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
  function Zl(e, t, l, a) {
    t = mg(e, t), t &= ~Mu, t &= ~Ba, e.suspendedLanes |= t, e.pingedLanes &= ~t, a && (e.warmLanes |= t), a = e.expirationTimes;
    for (var u = t; 0 < u; ) {
      var s = 31 - Jt(u), m = 1 << s;
      a[s] = -1, u &= ~m;
    }
    l !== 0 && vg(e, l, t);
  }
  function Nu() {
    return (Ge & 6) === 0 ? (Yo(0), !1) : !0;
  }
  function zd() {
    if (ze !== null) {
      if (Ye === 0)
        var e = ze.return;
      else
        e = ze, cl = Aa = null, qc(e), yi = null, Ao = 0, e = ze;
      for (; e !== null; )
        Gh(e.alternate, e), e = e.return;
      ze = null;
    }
  }
  function ji(e, t) {
    var l = e.timeoutHandle;
    return l !== -1 && (e.timeoutHandle = -1, T1(l)), l = e.cancelPendingCommit, l !== null && (e.cancelPendingCommit = null, l()), Yn = 0, zd(), Ze = e, ze = l = ul(e.current, null), Ie = t, Ye = 0, ln = null, Xl = !1, Ri = co(e, t), Dd = !1, Ti = an = Mu = Ba = Ql = it = 0, kt = ko = null, Od = !1, hl = mg(e, t), Br(), l;
  }
  function Sv(e, t) {
    De = null, ae.H = fu, t === vi || t === Jr ? (t = Mm(), Ye = 3) : t === Ac ? (t = Mm(), Ye = 4) : Ye = t === ld ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, ln = t, ze === null && (it = 1, pu(
      e,
      hn(t, e.current)
    ));
  }
  function Cv() {
    var e = _t.current;
    return e === null ? !0 : (Ie & 4194048) === Ie ? Ot === null : (Ie & 62914560) === Ie || (Ie & 536870912) !== 0 ? e === Ot : !1;
  }
  function wv() {
    var e = ae.H;
    return ae.H = fu, e === null ? fu : e;
  }
  function _v() {
    var e = ae.A;
    return ae.A = t1, e;
  }
  function zu() {
    it = 4, Xl || (Ie & 4194048) !== Ie && _t.current !== null || (Ri = !0), (Ql & 134217727) === 0 && (Ba & 134217727) === 0 || Ze === null || Zl(
      Ze,
      Ie,
      an,
      !1
    );
  }
  function Ud(e, t, l) {
    var a = Ge;
    Ge |= 2;
    var u = wv(), s = _v();
    (Ze !== e || Ie !== t) && (Ou = null, ji(e, t)), t = !1;
    var m = it;
    e: do
      try {
        if (Ye !== 0 && ze !== null) {
          var C = ze, M = ln;
          switch (Ye) {
            case 8:
              zd(), m = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              _t.current === null && (t = !0);
              var P = Ye;
              if (Ye = 0, ln = null, Ni(e, C, M, P), l && Ri) {
                m = 0;
                break e;
              }
              break;
            default:
              P = Ye, Ye = 0, ln = null, Ni(e, C, M, P);
          }
        }
        a1(), m = it;
        break;
      } catch (q) {
        Sv(e, q);
      }
    while (!0);
    return t && e.shellSuspendCounter++, cl = Aa = null, Ge = a, ae.H = u, ae.A = s, ze === null && (Ze = null, Ie = 0, Br()), m;
  }
  function a1() {
    for (; ze !== null; ) Ev(ze);
  }
  function i1(e, t) {
    var l = Ge;
    Ge |= 2;
    var a = wv(), u = _v();
    Ze !== e || Ie !== t ? (Ou = null, Du = Kt() + 500, ji(e, t)) : Ri = co(
      e,
      t
    );
    e: do
      try {
        if (Ye !== 0 && ze !== null) {
          t = ze;
          var s = ln;
          t: switch (Ye) {
            case 1:
              Ye = 0, ln = null, Ni(e, t, s, 1);
              break;
            case 2:
            case 9:
              if (Rm(s)) {
                Ye = 0, ln = null, Rv(t);
                break;
              }
              t = function() {
                Ye !== 2 && Ye !== 9 || Ze !== e || (Ye = 7), $n(e);
              }, s.then(t, t);
              break e;
            case 3:
              Ye = 7;
              break e;
            case 4:
              Ye = 5;
              break e;
            case 7:
              Rm(s) ? (Ye = 0, ln = null, Rv(t)) : (Ye = 0, ln = null, Ni(e, t, s, 7));
              break;
            case 5:
              var m = null;
              switch (ze.tag) {
                case 26:
                  m = ze.memoizedState;
                case 5:
                case 27:
                  var C = ze;
                  if (m ? vy(m) : C.stateNode.complete) {
                    Ye = 0, ln = null;
                    var M = C.sibling;
                    if (M !== null) ze = M;
                    else {
                      var P = C.return;
                      P !== null ? (ze = P, Uu(P)) : ze = null;
                    }
                    break t;
                  }
              }
              Ye = 0, ln = null, Ni(e, t, s, 5);
              break;
            case 6:
              Ye = 0, ln = null, Ni(e, t, s, 6);
              break;
            case 8:
              zd(), it = 6;
              break e;
            default:
              throw Error(r(462));
          }
        }
        o1();
        break;
      } catch (q) {
        Sv(e, q);
      }
    while (!0);
    return cl = Aa = null, ae.H = a, ae.A = u, Ge = l, ze !== null ? 0 : (Ze = null, Ie = 0, Br(), it);
  }
  function o1() {
    for (; ze !== null && !wS(); )
      Ev(ze);
  }
  function Ev(e) {
    var t = Bh(e.alternate, e, hl);
    e.memoizedProps = e.pendingProps, t === null ? Uu(e) : ze = t;
  }
  function Rv(e) {
    var t = e, l = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = zh(
          l,
          t,
          t.pendingProps,
          t.type,
          void 0,
          Ie
        );
        break;
      case 11:
        t = zh(
          l,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          Ie
        );
        break;
      case 5:
        qc(t);
        var a = t;
        a === yt && (Ne ? ($r(a), a.tag === 5 && a.stateNode != null && (Je = a.stateNode)) : ($r(a), Ne = !0));
      default:
        Gh(l, t), t = ze = mm(t, hl), t = Bh(l, t, hl);
    }
    e.memoizedProps = e.pendingProps, t === null ? Uu(e) : ze = t;
  }
  function Ni(e, t, l, a) {
    cl = Aa = null, qc(t), yi = null, Ao = 0;
    var u = t.return;
    try {
      if ($C(
        e,
        u,
        t,
        l,
        Ie
      )) {
        it = 1, pu(
          e,
          hn(l, e.current)
        ), ze = null;
        return;
      }
    } catch (s) {
      if (u !== null) throw ze = u, s;
      it = 1, pu(
        e,
        hn(l, e.current)
      ), ze = null;
      return;
    }
    t.flags & 32768 ? (Ne || a === 1 ? e = !0 : Ri || (Ie & 536870912) !== 0 ? e = !1 : (Xl = e = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = _t.current, a !== null && a.tag === 13 && (a.flags |= 16384))), Tv(t, e)) : Uu(t);
  }
  function Uu(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        Tv(
          t,
          Xl
        );
        return;
      }
      e = t.return;
      var l = ZC(
        t.alternate,
        t,
        hl
      );
      if (l !== null) {
        ze = l;
        return;
      }
      if (t = t.sibling, t !== null) {
        ze = t;
        return;
      }
      ze = t = e;
    } while (t !== null);
    it === 0 && (it = 5);
  }
  function Tv(e, t) {
    do {
      var l = JC(e.alternate, e);
      if (l !== null) {
        l.flags &= 32767, ze = l;
        return;
      }
      if (l = e.return, l !== null && (l.flags |= 32768, l.subtreeFlags = 0, l.deletions = null), !t && (e = e.sibling, e !== null)) {
        ze = e;
        return;
      }
      ze = e = l;
    } while (e !== null);
    it = 6, ze = null;
  }
  function Mv(e, t, l, a, u, s, m, C, M, P, q, Q) {
    e.cancelPendingCommit = null;
    do
      Iu();
    while (lt !== 0);
    if ((Ge & 6) !== 0) throw Error(r(327));
    if (t !== null) {
      if (t === e.current) throw Error(r(177));
      e === Ze && (ze = Ze = null, Ie = 0), qa = t, On = e, Yn = l, Nd = u, vv = a, r1(
        e,
        t,
        l,
        m,
        C,
        M,
        Q
      );
    }
  }
  function r1(e, t, l, a, u, s, m) {
    var C = t.lanes | t.childLanes;
    if (jd = C, C |= hc, NS(
      e,
      l,
      C,
      a,
      u,
      s
    ), Ai = null, (l & 335544064) === l ? (Di = UC(e), a = 10262) : (Di = null, a = 10256), (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, p1(_r, function() {
      return Pd(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), Su = !1, a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
      a = ae.T, ae.T = null, u = se.p, se.p = 2, s = Ge, Ge |= 4;
      try {
        WC(e, t, l);
      } finally {
        Ge = s, se.p = u, ae.T = a;
      }
    }
    lt = 1, Su ? Mi = N1(
      m,
      e.containerInfo,
      Di,
      Id,
      Ld,
      s1,
      Hd,
      Pd,
      u1
    ) : (Id(), Ld(), Hd());
  }
  function u1(e) {
    if (lt !== 0) {
      var t = On.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function s1() {
    lt === 3 && (lt = 0, cv(qa, On), lt = 4);
  }
  function Id() {
    if (lt === 1) {
      lt = 0;
      var e = On, t = qa, l = Yn, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = ae.T, ae.T = null;
        var u = se.p;
        se.p = 2;
        var s = Ge;
        Ge |= 4;
        try {
          Bo = _u = !1, uv(t, e, l), l = Zd;
          var m = im(e.containerInfo), C = l.focusedElem, M = l.selectionRange;
          if (m !== C && C && C.ownerDocument && am(
            C.ownerDocument.documentElement,
            C
          )) {
            if (M !== null && dc(C)) {
              var P = M.start, q = M.end;
              if (q === void 0 && (q = P), "selectionStart" in C)
                C.selectionStart = P, C.selectionEnd = Math.min(
                  q,
                  C.value.length
                );
              else {
                var Q = C.ownerDocument || document, L = Q && Q.defaultView || window;
                if (L.getSelection) {
                  var B = L.getSelection(), re = C.textContent.length, ve = Math.min(M.start, re), Oe = M.end === void 0 ? ve : Math.min(M.end, re);
                  !B.extend && ve > Oe && (m = Oe, Oe = ve, ve = m);
                  var H = lm(
                    C,
                    ve
                  ), N = lm(
                    C,
                    Oe
                  );
                  if (H && N && (B.rangeCount !== 1 || B.anchorNode !== H.node || B.anchorOffset !== H.offset || B.focusNode !== N.node || B.focusOffset !== N.offset)) {
                    var V = Q.createRange();
                    V.setStart(H.node, H.offset), B.removeAllRanges(), ve > Oe ? (B.addRange(V), B.extend(N.node, N.offset)) : (V.setEnd(N.node, N.offset), B.addRange(V));
                  }
                }
              }
            }
            for (Q = [], B = C; B = B.parentNode; )
              B.nodeType === 1 && Q.push({
                element: B,
                left: B.scrollLeft,
                top: B.scrollTop
              });
            for (typeof C.focus == "function" && C.focus(), C = 0; C < Q.length; C++) {
              var X = Q[C];
              X.element.scrollLeft = X.left, X.element.scrollTop = X.top;
            }
          }
          Bi = !!Kd, Zd = Kd = null;
        } finally {
          Ge = s, se.p = u, ae.T = a;
        }
      }
      e.current = t, lt = 2;
    }
  }
  function Ld() {
    if (lt === 2) {
      lt = 0;
      var e = On, t = qa, l = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || l) {
        l = ae.T, ae.T = null;
        var a = se.p;
        se.p = 2;
        var u = Ge;
        Ge |= 4;
        try {
          nv(e, t.alternate, t);
        } finally {
          Ge = u, se.p = a, ae.T = l;
        }
      }
      lt = 3;
    }
  }
  function Hd() {
    if (lt === 4 || lt === 3) {
      lt = 0;
      var e = Mi;
      Mi = null, _S();
      var t = On, l = qa, a = Yn, u = vv, s = (a & 335544064) === a ? 10262 : 10256;
      if ((l.subtreeFlags & s) !== 0 || (l.flags & s) !== 0 ? lt = 5 : (lt = 0, qa = On = null, Av(t, t.pendingLanes)), s = t.pendingLanes, s === 0 && (Kl = null), $s(a), l = l.stateNode, Zt && typeof Zt.onCommitFiberRoot == "function")
        try {
          Zt.onCommitFiberRoot(
            so,
            l,
            void 0,
            (l.current.flags & 128) === 128
          );
        } catch {
        }
      if (u !== null) {
        l = ae.T, s = se.p, se.p = 2, ae.T = null;
        try {
          for (var m = t.onRecoverableError, C = 0; C < u.length; C++) {
            var M = u[C];
            m(M.value, {
              componentStack: M.stack
            });
          }
        } finally {
          ae.T = l, se.p = s;
        }
      }
      if (u = Ai, m = Di, Di = null, u !== null && (Ai = null, m === null && (m = []), e !== null))
        for (M = 0; M < u.length; M++)
          l = (0, u[M])(
            m
          ), l !== void 0 && e.finished.finally(l);
      (Yn & 3) !== 0 && Iu(), $n(t), s = t.pendingLanes, (a & 261930) !== 0 && (s & 42) !== 0 ? t === ju ? Fo++ : (Fo = 0, ju = t) : (Fo = 0, ju = null), Yo(0);
    }
  }
  function Av(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Ro(t)));
  }
  function Iu() {
    return Mi !== null && (Mi.skipTransition(), Mi = null), Id(), Ld(), Hd(), Pd();
  }
  function Pd() {
    if (lt !== 5) return !1;
    var e = On, t = jd;
    jd = 0;
    var l = $s(Yn), a = ae.T, u = se.p;
    try {
      se.p = 32 > l ? 32 : l, ae.T = null, l = Nd, Nd = null;
      var s = On, m = Yn;
      if (lt = 0, qa = On = null, Yn = 0, (Ge & 6) !== 0) throw Error(r(331));
      var C = Ge;
      if (Ge |= 4, gv(s.current), dv(
        s,
        s.current,
        m,
        l
      ), Ge = C, Yo(0, !1), Zt && typeof Zt.onPostCommitFiberRoot == "function")
        try {
          Zt.onPostCommitFiberRoot(so, s);
        } catch {
        }
      return !0;
    } finally {
      se.p = u, ae.T = a, Av(e, t);
    }
  }
  function Dv(e, t, l) {
    t = hn(l, t), t = nd(e.stateNode, t, 2), e = ql(e, t, 2), e !== null && (fo(e, 2), $n(e));
  }
  function $e(e, t, l) {
    if (e.tag === 3)
      Dv(e, e, l);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Dv(
            t,
            e,
            l
          );
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Kl === null || !Kl.has(a))) {
            e = hn(l, e), l = Rh(2), a = ql(t, l, 2), a !== null && (Th(
              l,
              a,
              t,
              e
            ), fo(a, 2), $n(a));
            break;
          }
        }
        t = t.return;
      }
  }
  function Vd(e, t, l) {
    var a = e.pingCache;
    if (a === null) {
      a = e.pingCache = new n1();
      var u = /* @__PURE__ */ new Set();
      a.set(t, u);
    } else
      u = a.get(t), u === void 0 && (u = /* @__PURE__ */ new Set(), a.set(t, u));
    u.has(l) || (Dd = !0, u.add(l), e = c1.bind(null, e, t, l), t.then(e, e));
  }
  function c1(e, t, l) {
    var a = e.pingCache;
    a !== null && a.delete(t), e.pingedLanes |= e.suspendedLanes & l, e.warmLanes &= ~l, Ze === e && (Ie & l) === l && ((it === 4 || it === 3 && (Ie & 62914560) === Ie && 300 > Kt() - Au) && (Ge & 2) === 0 ? ji(e, 0) : Mu |= l, Ti === Ie && (Ti = 0)), $n(e);
  }
  function Ov(e, t) {
    t === 0 && (t = hg()), e = Ra(e, t), e !== null && (fo(e, t), $n(e));
  }
  function d1(e) {
    var t = e.memoizedState, l = 0;
    t !== null && (l = t.retryLane), Ov(e, l);
  }
  function f1(e, t) {
    var l = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var a = e.stateNode, u = e.memoizedState;
        u !== null && (l = u.retryLane);
        break;
      case 19:
        a = e.stateNode;
        break;
      case 22:
        a = e.stateNode._retryCache;
        break;
      default:
        throw Error(r(314));
    }
    a !== null && a.delete(t), Ov(e, l);
  }
  function p1(e, t) {
    return Ja(e, t);
  }
  var zi = null, Ui = null, Bd = !1, Lu = !1, qd = !1, Jl = 0;
  function $n(e) {
    e !== Ui && e.next === null && (Ui === null ? zi = Ui = e : Ui = Ui.next = e), Lu = !0, Bd || (Bd = !0, m1());
  }
  function Yo(e, t) {
    if (!qd && Lu) {
      qd = !0;
      do
        for (var l = !1, a = zi; a !== null; ) {
          if (e !== 0) {
            var u = a.pendingLanes;
            if (u === 0) var s = 0;
            else {
              var m = a.suspendedLanes, C = a.pingedLanes;
              s = (1 << 31 - Jt(42 | e) + 1) - 1, s &= u & ~(m & ~C), s = s & 201326741 ? s & 201326741 | 1 : s ? s | 2 : 0;
            }
            s !== 0 && (l = !0, Uv(a, s));
          } else
            s = Ie, s = Mr(
              a,
              a === Ze ? s : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (s & 3) === 0 || co(a, s) || (l = !0, Uv(a, s));
          a = a.next;
        }
      while (l);
      qd = !1;
    }
  }
  function g1() {
    jv();
  }
  function jv() {
    Lu = Bd = !1;
    var e = 0;
    Jl !== 0 && R1() && (e = Jl);
    for (var t = Kt(), l = null, a = zi; a !== null; ) {
      var u = a.next, s = Nv(a, t);
      s === 0 ? (a.next = null, l === null ? zi = u : l.next = u, u === null && (Ui = l)) : (l = a, (e !== 0 || (s & 3) !== 0) && (Lu = !0)), a = u;
    }
    lt !== 0 && lt !== 5 || Yo(e), Jl !== 0 && (Jl = 0);
  }
  function Nv(e, t) {
    for (var l = e.suspendedLanes, a = e.pingedLanes, u = e.expirationTimes, s = e.pendingLanes & -62914561; 0 < s; ) {
      var m = 31 - Jt(s), C = 1 << m, M = u[m];
      M === -1 ? ((C & l) === 0 || (C & a) !== 0) && (u[m] = jS(C, t)) : M <= t && (e.expiredLanes |= C), s &= ~C;
    }
    if (t = Ze, l = Ie, l = Mr(
      e,
      e === t ? l : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a = e.callbackNode, l === 0 || e === t && (Ye === 2 || Ye === 9) || e.cancelPendingCommit !== null)
      return a !== null && a !== null && Wa(a), e.callbackNode = null, e.callbackPriority = 0;
    if ((l & 3) === 0 || co(e, l)) {
      if (t = l & -l, t === e.callbackPriority) return t;
      switch (a !== null && Wa(a), $s(l)) {
        case 2:
        case 8:
          l = pg;
          break;
        case 32:
          l = _r;
          break;
        case 268435456:
          l = gg;
          break;
        default:
          l = _r;
      }
      return a = zv.bind(null, e), l = Ja(l, a), e.callbackPriority = t, e.callbackNode = l, t;
    }
    return a !== null && a !== null && Wa(a), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function zv(e, t) {
    if (lt !== 0 && lt !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var l = e.callbackNode;
    if (Iu() && e.callbackNode !== l)
      return null;
    var a = Ie;
    return a = Mr(
      e,
      e === Ze ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a === 0 ? null : (xv(e, a, t), Nv(e, Kt()), e.callbackNode != null && e.callbackNode === l ? zv.bind(null, e) : null);
  }
  function Uv(e, t) {
    if (Iu()) return null;
    xv(e, t, !0);
  }
  function m1() {
    M1(function() {
      (Ge & 6) !== 0 ? Ja(
        fg,
        g1
      ) : jv();
    });
  }
  function Gd() {
    if (Jl === 0) {
      var e = ja;
      e === 0 && (e = Er, Er <<= 1, (Er & 261888) === 0 && (Er = 256)), Jl = e;
    }
    return Jl;
  }
  function Iv(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Nr(e);
  }
  function h1(e, t, l, a, u) {
    if (t === "submit" && l && l.stateNode === u) {
      var s = Iv(
        (u[Vt] || null).action
      ), m = a.submitter;
      m && (t = (t = m[Vt] || null) ? Iv(t.formAction) : m.getAttribute("formAction"), t !== null && (s = t, m = null));
      var C = new Lr(
        "action",
        "action",
        null,
        a,
        u
      );
      e.push({
        event: C,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (Jl !== 0) {
                  var M = new FormData(u, m);
                  Zc(
                    l,
                    {
                      pending: !0,
                      data: M,
                      method: u.method,
                      action: s
                    },
                    null,
                    M
                  );
                }
              } else
                typeof s == "function" && (C.preventDefault(), M = new FormData(u, m), Zc(
                  l,
                  {
                    pending: !0,
                    data: M,
                    method: u.method,
                    action: s
                  },
                  s,
                  M
                ));
            },
            currentTarget: u
          }
        ]
      });
    }
  }
  for (var kd = 0; kd < mc.length; kd++) {
    var Fd = mc[kd], v1 = Fd.toLowerCase(), y1 = Fd[0].toUpperCase() + Fd.slice(1);
    Tn(
      v1,
      "on" + y1
    );
  }
  Tn(um, "onAnimationEnd"), Tn(sm, "onAnimationIteration"), Tn(cm, "onAnimationStart"), Tn("dblclick", "onDoubleClick"), Tn("focusin", "onFocus"), Tn("focusout", "onBlur"), Tn(TC, "onTransitionRun"), Tn(MC, "onTransitionStart"), Tn(AC, "onTransitionCancel"), Tn(dm, "onTransitionEnd"), li("onMouseEnter", ["mouseout", "mouseover"]), li("onMouseLeave", ["mouseout", "mouseover"]), li("onPointerEnter", ["pointerout", "pointerover"]), li("onPointerLeave", ["pointerout", "pointerover"]), wa(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), wa(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), wa("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), wa(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), wa(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), wa(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var $o = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), x1 = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat($o)
  );
  function Lv(e, t) {
    t = (t & 4) !== 0;
    for (var l = 0; l < e.length; l++) {
      var a = e[l], u = a.event;
      a = a.listeners;
      e: {
        var s = void 0;
        if (t)
          for (var m = a.length - 1; 0 <= m; m--) {
            var C = a[m], M = C.instance, P = C.currentTarget;
            if (C = C.listener, M !== s && u.isPropagationStopped())
              break e;
            s = C, u.currentTarget = P;
            try {
              s(u);
            } catch (q) {
              Vr(q);
            }
            u.currentTarget = null, s = M;
          }
        else
          for (m = 0; m < a.length; m++) {
            if (C = a[m], M = C.instance, P = C.currentTarget, C = C.listener, M !== s && u.isPropagationStopped())
              break e;
            s = C, u.currentTarget = P;
            try {
              s(u);
            } catch (q) {
              Vr(q);
            }
            u.currentTarget = null, s = M;
          }
      }
    }
  }
  function Ue(e, t) {
    var l = t[Cg];
    l === void 0 && (l = t[Cg] = /* @__PURE__ */ new Set());
    var a = e + "__bubble";
    l.has(a) || (Hv(t, e, 2, !1), l.add(a));
  }
  function Yd(e, t, l) {
    var a = 0;
    t && (a |= 4), Hv(
      l,
      e,
      a,
      t
    );
  }
  var Hu = "_reactListening" + Math.random().toString(36).slice(2);
  function $d(e) {
    if (!e[Hu]) {
      e[Hu] = !0, Eg.forEach(function(l) {
        l !== "selectionchange" && (x1.has(l) || Yd(l, !1, e), Yd(l, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Hu] || (t[Hu] = !0, Yd("selectionchange", !1, t));
    }
  }
  function Hv(e, t, l, a) {
    switch (Ty(t)) {
      case 2:
        var u = dw;
        break;
      case 8:
        u = fw;
        break;
      default:
        u = gf;
    }
    l = u.bind(
      null,
      t,
      l,
      e
    ), u = void 0, !tc || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (u = !0), a ? u !== void 0 ? e.addEventListener(t, l, {
      capture: !0,
      passive: u
    }) : e.addEventListener(t, l, !0) : u !== void 0 ? e.addEventListener(t, l, {
      passive: u
    }) : e.addEventListener(t, l, !1);
  }
  function Xd(e, t, l, a, u) {
    var s = a;
    if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
      e: for (; ; ) {
        if (a === null) return;
        var m = a.tag;
        if (m === 3 || m === 4) {
          var C = a.stateNode.containerInfo;
          if (C === u) break;
          if (m === 4)
            for (m = a.return; m !== null; ) {
              var M = m.tag;
              if ((M === 3 || M === 4) && m.stateNode.containerInfo === u)
                return;
              m = m.return;
            }
          for (; C !== null; ) {
            if (m = Ca(C), m === null) return;
            if (M = m.tag, M === 5 || M === 6 || M === 26 || M === 27) {
              a = s = m;
              continue e;
            }
            C = C.parentNode;
          }
        }
        a = a.return;
      }
    Hg(function() {
      var P = s, q = Ws(l), Q = [];
      e: {
        var L = fm.get(e);
        if (L !== void 0) {
          var B = Lr, re = e;
          switch (e) {
            case "keypress":
              if (Ur(l) === 0) break e;
            case "keydown":
            case "keyup":
              B = lC;
              break;
            case "focusin":
              re = "focus", B = ic;
              break;
            case "focusout":
              re = "blur", B = ic;
              break;
            case "beforeblur":
            case "afterblur":
              B = ic;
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
              B = Bg;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              B = FS;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              B = uC;
              break;
            case um:
            case sm:
            case cm:
              B = XS;
              break;
            case dm:
              B = cC;
              break;
            case "scroll":
            case "scrollend":
              B = GS;
              break;
            case "wheel":
              B = fC;
              break;
            case "copy":
            case "cut":
            case "paste":
              B = KS;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              B = Gg;
              break;
            case "submit":
              B = oC;
              break;
            case "toggle":
            case "beforetoggle":
              B = gC;
          }
          var ve = (t & 4) !== 0, Oe = !ve && (e === "scroll" || e === "scrollend"), H = ve ? L !== null ? L + "Capture" : null : L;
          ve = [];
          for (var N = P, V; N !== null; ) {
            var X = N;
            if (V = X.stateNode, X = X.tag, X !== 5 && X !== 26 && X !== 27 || V === null || H === null || (X = mo(N, H), X != null && ve.push(
              Xo(N, X, V)
            )), Oe) break;
            N = N.return;
          }
          0 < ve.length && (L = new B(
            L,
            re,
            null,
            l,
            q
          ), Q.push({ event: L, listeners: ve }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (B = e === "mouseover" || e === "pointerover", L = e === "mouseout" || e === "pointerout", B && l !== Js && (re = l.relatedTarget || l.fromElement) && (Ca(re) || re[ei]))
            break e;
          (L || B) && (re = q.window === q ? q : (B = q.ownerDocument) ? B.defaultView || B.parentWindow : window, L ? (B = l.relatedTarget || l.toElement, L = P, B = B ? Ca(B) : null, B !== null && (Oe = d(B), ve = B.tag, B !== Oe || ve !== 5 && ve !== 27 && ve !== 6) && (B = null)) : (L = null, B = P), L !== B && (ve = Bg, X = "onMouseLeave", H = "onMouseEnter", N = "mouse", (e === "pointerout" || e === "pointerover") && (ve = Gg, X = "onPointerLeave", H = "onPointerEnter", N = "pointer"), Oe = L == null ? re : go(L), V = B == null ? re : go(B), re = new ve(
            X,
            N + "leave",
            L,
            l,
            q
          ), re.target = Oe, re.relatedTarget = V, X = null, Ca(q) === P && (ve = new ve(
            H,
            N + "enter",
            B,
            l,
            q
          ), ve.target = V, ve.relatedTarget = Oe, X = ve), Oe = X, ve = L && B ? U(
            L,
            B,
            b1
          ) : null, L !== null && Pv(
            Q,
            re,
            L,
            ve,
            !1
          ), B !== null && Oe !== null && Pv(
            Q,
            Oe,
            B,
            ve,
            !0
          )));
        }
        e: {
          if (L = P ? go(P) : window, B = L.nodeName && L.nodeName.toLowerCase(), B === "select" || B === "input" && L.type === "file")
            var pe = Zg;
          else if (Qg(L))
            if (Jg)
              pe = _C;
            else {
              pe = CC;
              var Le = SC;
            }
          else
            B = L.nodeName, !B || B.toLowerCase() !== "input" || L.type !== "checkbox" && L.type !== "radio" ? P && Zs(P.elementType) && (pe = Zg) : pe = wC;
          if (pe && (pe = pe(e, P))) {
            Kg(
              Q,
              pe,
              l,
              q
            );
            break e;
          }
          Le && Le(e, L, P);
        }
        switch (Le = P ? go(P) : window, e) {
          case "focusin":
            (Qg(Le) || Le.contentEditable === "true") && (si = Le, fc = P, wo = null);
            break;
          case "focusout":
            wo = fc = si = null;
            break;
          case "mousedown":
            pc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            pc = !1, om(Q, l, q);
            break;
          case "selectionchange":
            if (RC) break;
          case "keydown":
          case "keyup":
            om(Q, l, q);
        }
        var be;
        if (rc)
          e: {
            switch (e) {
              case "compositionstart":
                var Ee = "onCompositionStart";
                break e;
              case "compositionend":
                Ee = "onCompositionEnd";
                break e;
              case "compositionupdate":
                Ee = "onCompositionUpdate";
                break e;
            }
            Ee = void 0;
          }
        else
          ui ? $g(e, l) && (Ee = "onCompositionEnd") : e === "keydown" && l.keyCode === 229 && (Ee = "onCompositionStart");
        Ee && (kg && l.locale !== "ko" && (ui || Ee !== "onCompositionStart" ? Ee === "onCompositionEnd" && ui && (be = Pg()) : (Nl = q, nc = "value" in Nl ? Nl.value : Nl.textContent, ui = !0)), Le = Pu(P, Ee), 0 < Le.length && (Ee = new qg(
          Ee,
          e,
          null,
          l,
          q
        ), Q.push({ event: Ee, listeners: Le }), be ? Ee.data = be : (be = Xg(l), be !== null && (Ee.data = be)))), (be = hC ? vC(e, l) : yC(e, l)) && (Ee = Pu(P, "onBeforeInput"), 0 < Ee.length && (Le = new qg(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          q
        ), Q.push({
          event: Le,
          listeners: Ee
        }), Le.data = be)), h1(
          Q,
          e,
          P,
          l,
          q
        );
      }
      Lv(Q, t);
    });
  }
  function Xo(e, t, l) {
    return {
      instance: e,
      listener: t,
      currentTarget: l
    };
  }
  function Pu(e, t) {
    for (var l = t + "Capture", a = []; e !== null; ) {
      var u = e, s = u.stateNode;
      if (u = u.tag, u !== 5 && u !== 26 && u !== 27 || s === null || (u = mo(e, l), u != null && a.unshift(
        Xo(e, u, s)
      ), u = mo(e, t), u != null && a.push(
        Xo(e, u, s)
      )), e.tag === 3) return a;
      e = e.return;
    }
    return [];
  }
  function b1(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function Pv(e, t, l, a, u) {
    for (var s = t._reactName, m = []; l !== null && l !== a; ) {
      var C = l, M = C.alternate, P = C.stateNode;
      if (C = C.tag, M !== null && M === a) break;
      C !== 5 && C !== 26 && C !== 27 || P === null || (M = P, u ? (P = mo(l, s), P != null && m.unshift(
        Xo(l, P, M)
      )) : u || (P = mo(l, s), P != null && m.push(
        Xo(l, P, M)
      ))), l = l.return;
    }
    m.length !== 0 && e.push({ event: t, listeners: m });
  }
  var S1 = /\r\n?/g, C1 = /\u0000|\uFFFD/g;
  function Vv(e) {
    return (typeof e == "string" ? e : "" + e).replace(S1, `
`).replace(C1, "");
  }
  function Bv(e, t) {
    return t = Vv(t), Vv(e) === t;
  }
  function Xe(e, t, l, a, u, s) {
    switch (l) {
      case "children":
        if (typeof a == "string")
          t === "body" || t === "textarea" && a === "" || ii(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          t !== "body" && ii(e, "" + a);
        else return;
        break;
      case "className":
        jr(e, "class", a);
        break;
      case "tabIndex":
        jr(e, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        jr(e, l, a);
        break;
      case "style":
        Ig(e, a, s);
        return;
      case "data":
        if (t !== "object") {
          jr(e, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (t !== "a" || l !== "href")) {
          e.removeAttribute(l);
          break;
        }
        if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(l);
          break;
        }
        a = Nr(a), e.setAttribute(l, a);
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          e.setAttribute(
            l,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof s == "function" && (l === "formAction" ? (t !== "input" && Xe(e, t, "name", u.name, u, null), Xe(
            e,
            t,
            "formEncType",
            u.formEncType,
            u,
            null
          ), Xe(
            e,
            t,
            "formMethod",
            u.formMethod,
            u,
            null
          ), Xe(
            e,
            t,
            "formTarget",
            u.formTarget,
            u,
            null
          )) : (Xe(e, t, "encType", u.encType, u, null), Xe(e, t, "method", u.method, u, null), Xe(e, t, "target", u.target, u, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(l);
          break;
        }
        a = Nr(a), e.setAttribute(l, a);
        break;
      case "onClick":
        a != null && (e.onclick = Ln);
        return;
      case "onScroll":
        a != null && Ue("scroll", e);
        return;
      case "onScrollEnd":
        a != null && Ue("scrollend", e);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(r(61));
          if (l = a.__html, l != null) {
            if (u.children != null) throw Error(r(60));
            (s != null ? s.__html : void 0) !== l && (e.innerHTML = l);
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
        l = Nr(a), e.setAttributeNS(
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
        a != null && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(l, a) : e.removeAttribute(l);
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
        a && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(l, "") : e.removeAttribute(l);
        break;
      case "capture":
      case "download":
        a === !0 ? e.setAttribute(l, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(l, a) : e.removeAttribute(l);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? e.setAttribute(l, a) : e.removeAttribute(l);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? e.removeAttribute(l) : e.setAttribute(l, a);
        break;
      case "popover":
        Ue("beforetoggle", e), Ue("toggle", e), Or(e, "popover", a);
        break;
      case "xlinkActuate":
        al(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        al(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        al(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        al(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        al(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        al(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        al(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        al(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        al(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        Or(e, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N")
          l = BS.get(l) || l, Or(e, l, a);
        else return;
    }
    Ve = !0;
  }
  function Qd(e, t, l, a, u, s) {
    switch (l) {
      case "style":
        Ig(e, a, s);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(r(61));
          if (l = a.__html, l != null) {
            if (u.children != null) throw Error(r(60));
            (s != null ? s.__html : void 0) !== l && (e.innerHTML = l);
          }
        }
        break;
      case "children":
        if (typeof a == "string") ii(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          ii(e, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && Ue("scroll", e);
        return;
      case "onScrollEnd":
        a != null && Ue("scrollend", e);
        return;
      case "onClick":
        a != null && (e.onclick = Ln);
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
        if (!Rg.hasOwnProperty(l))
          e: {
            if (l[0] === "o" && l[1] === "n" && (u = l.endsWith("Capture"), s = l.slice(2, u ? l.length - 7 : void 0), t = e[Vt] || null, t = t != null ? t[l] : null, typeof t == "function" && e.removeEventListener(s, t, u), typeof a == "function")) {
              typeof t != "function" && t !== null && (l in e ? e[l] = null : e.hasAttribute(l) && e.removeAttribute(l)), e.addEventListener(s, a, u);
              break e;
            }
            Ve = !0, l in e ? e[l] = a : a === !0 ? e.setAttribute(l, "") : Or(e, l, a);
          }
        return;
    }
    Ve = !0;
  }
  function Tt(e, t, l) {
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
        Ue("error", e), Ue("load", e);
        var a = !1, u = !1, s;
        for (s in l)
          if (l.hasOwnProperty(s)) {
            var m = l[s];
            if (m != null)
              switch (s) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  u = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(r(137, t));
                default:
                  Xe(e, t, s, m, l, null);
              }
          }
        u && Xe(e, t, "srcSet", l.srcSet, l, null), a && Xe(e, t, "src", l.src, l, null);
        return;
      case "input":
        Ue("invalid", e);
        var C = s = m = u = null, M = null, P = null;
        for (a in l)
          if (l.hasOwnProperty(a)) {
            var q = l[a];
            if (q != null)
              switch (a) {
                case "name":
                  u = q;
                  break;
                case "type":
                  m = q;
                  break;
                case "checked":
                  M = q;
                  break;
                case "defaultChecked":
                  P = q;
                  break;
                case "value":
                  s = q;
                  break;
                case "defaultValue":
                  C = q;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (q != null)
                    throw Error(r(137, t));
                  break;
                default:
                  Xe(e, t, a, q, l, null);
              }
          }
        jg(
          e,
          s,
          C,
          M,
          P,
          m,
          u,
          !1
        );
        return;
      case "select":
        Ue("invalid", e), a = m = s = null;
        for (u in l)
          if (l.hasOwnProperty(u) && (C = l[u], C != null))
            switch (u) {
              case "value":
                s = C;
                break;
              case "defaultValue":
                m = C;
                break;
              case "multiple":
                a = C;
              default:
                Xe(e, t, u, C, l, null);
            }
        t = s, l = m, e.multiple = !!a, t != null ? ai(e, !!a, t, !1) : l != null && ai(e, !!a, l, !0);
        return;
      case "textarea":
        Ue("invalid", e), s = u = a = null;
        for (m in l)
          if (l.hasOwnProperty(m) && (C = l[m], C != null))
            switch (m) {
              case "value":
                a = C;
                break;
              case "defaultValue":
                u = C;
                break;
              case "children":
                s = C;
                break;
              case "dangerouslySetInnerHTML":
                if (C != null) throw Error(r(91));
                break;
              default:
                Xe(e, t, m, C, l, null);
            }
        zg(e, a, u, s);
        return;
      case "option":
        for (M in l)
          if (l.hasOwnProperty(M) && (a = l[M], a != null))
            switch (M) {
              case "selected":
                e.selected = a && typeof a != "function" && typeof a != "symbol";
                break;
              default:
                Xe(e, t, M, a, l, null);
            }
        return;
      case "dialog":
        Ue("beforetoggle", e), Ue("toggle", e), Ue("cancel", e), Ue("close", e);
        break;
      case "iframe":
      case "object":
        Ue("load", e);
        break;
      case "video":
      case "audio":
        for (a = 0; a < $o.length; a++)
          Ue($o[a], e);
        break;
      case "image":
        Ue("error", e), Ue("load", e);
        break;
      case "details":
        Ue("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        Ue("error", e), Ue("load", e);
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
        for (P in l)
          if (l.hasOwnProperty(P) && (a = l[P], a != null))
            switch (P) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(r(137, t));
              default:
                Xe(e, t, P, a, l, null);
            }
        return;
      default:
        if (Zs(t)) {
          for (q in l)
            l.hasOwnProperty(q) && (a = l[q], a !== void 0 && Qd(
              e,
              t,
              q,
              a,
              l,
              void 0
            ));
          return;
        }
    }
    for (C in l)
      l.hasOwnProperty(C) && (a = l[C], a != null && Xe(e, t, C, a, l, null));
  }
  var w1 = {};
  function _1(e, t, l, a) {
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
        var u = null, s = null, m = null, C = null, M = null, P = null, q = null;
        for (B in l) {
          var Q = l[B];
          if (l.hasOwnProperty(B) && Q != null)
            switch (B) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                M = Q;
              default:
                a.hasOwnProperty(B) || Xe(e, t, B, null, a, Q);
            }
        }
        for (var L in a) {
          var B = a[L];
          if (Q = l[L], a.hasOwnProperty(L) && (B != null || Q != null))
            switch (L) {
              case "type":
                B !== Q && (Ve = !0), s = B;
                break;
              case "name":
                B !== Q && (Ve = !0), u = B;
                break;
              case "checked":
                B !== Q && (Ve = !0), P = B;
                break;
              case "defaultChecked":
                B !== Q && (Ve = !0), q = B;
                break;
              case "value":
                B !== Q && (Ve = !0), m = B;
                break;
              case "defaultValue":
                B !== Q && (Ve = !0), C = B;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (B != null)
                  throw Error(r(137, t));
                break;
              default:
                B !== Q && Xe(
                  e,
                  t,
                  L,
                  B,
                  a,
                  Q
                );
            }
        }
        Qs(
          e,
          m,
          C,
          M,
          P,
          q,
          s,
          u
        );
        return;
      case "select":
        B = m = C = L = null;
        for (s in l)
          if (M = l[s], l.hasOwnProperty(s) && M != null)
            switch (s) {
              case "value":
                break;
              case "multiple":
                B = M;
              default:
                a.hasOwnProperty(s) || Xe(
                  e,
                  t,
                  s,
                  null,
                  a,
                  M
                );
            }
        for (u in a)
          if (s = a[u], M = l[u], a.hasOwnProperty(u) && (s != null || M != null))
            switch (u) {
              case "value":
                s !== M && (Ve = !0), L = s;
                break;
              case "defaultValue":
                s !== M && (Ve = !0), C = s;
                break;
              case "multiple":
                s !== M && (Ve = !0), m = s;
              default:
                s !== M && Xe(
                  e,
                  t,
                  u,
                  s,
                  a,
                  M
                );
            }
        t = C, l = m, a = B, L != null ? ai(e, !!l, L, !1) : !!a != !!l && (t != null ? ai(e, !!l, t, !0) : ai(e, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        B = L = null;
        for (C in l)
          if (u = l[C], l.hasOwnProperty(C) && u != null && !a.hasOwnProperty(C))
            switch (C) {
              case "value":
                break;
              case "children":
                break;
              default:
                Xe(e, t, C, null, a, u);
            }
        for (m in a)
          if (u = a[m], s = l[m], a.hasOwnProperty(m) && (u != null || s != null))
            switch (m) {
              case "value":
                u !== s && (Ve = !0), L = u;
                break;
              case "defaultValue":
                u !== s && (Ve = !0), B = u;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (u != null) throw Error(r(91));
                break;
              default:
                u !== s && Xe(e, t, m, u, a, s);
            }
        Ng(e, L, B);
        return;
      case "option":
        for (var re in l)
          if (L = l[re], l.hasOwnProperty(re) && L != null && !a.hasOwnProperty(re))
            switch (re) {
              case "selected":
                e.selected = !1;
                break;
              default:
                Xe(
                  e,
                  t,
                  re,
                  null,
                  a,
                  L
                );
            }
        for (M in a)
          if (L = a[M], B = l[M], a.hasOwnProperty(M) && L !== B && (L != null || B != null))
            switch (M) {
              case "selected":
                L !== B && (Ve = !0), e.selected = L && typeof L != "function" && typeof L != "symbol";
                break;
              default:
                Xe(
                  e,
                  t,
                  M,
                  L,
                  a,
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
        for (var ve in l)
          L = l[ve], l.hasOwnProperty(ve) && L != null && !a.hasOwnProperty(ve) && Xe(e, t, ve, null, a, L);
        for (P in a)
          if (L = a[P], B = l[P], a.hasOwnProperty(P) && L !== B && (L != null || B != null))
            switch (P) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (L != null)
                  throw Error(r(137, t));
                break;
              default:
                Xe(
                  e,
                  t,
                  P,
                  L,
                  a,
                  B
                );
            }
        return;
      default:
        if (Zs(t)) {
          for (var Oe in l)
            L = l[Oe], l.hasOwnProperty(Oe) && L !== void 0 && !a.hasOwnProperty(Oe) && Qd(
              e,
              t,
              Oe,
              void 0,
              a,
              L
            );
          for (q in a)
            L = a[q], B = l[q], !a.hasOwnProperty(q) || L === B || L === void 0 && B === void 0 || Qd(
              e,
              t,
              q,
              L,
              a,
              B
            );
          return;
        }
    }
    for (var H in l)
      L = l[H], l.hasOwnProperty(H) && L != null && !a.hasOwnProperty(H) && Xe(e, t, H, null, a, L);
    for (Q in a)
      L = a[Q], B = l[Q], !a.hasOwnProperty(Q) || L === B || L == null && B == null || Xe(e, t, Q, L, a, B);
  }
  function qv(e) {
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
  function E1() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, l = performance.getEntriesByType("resource"), a = 0; a < l.length; a++) {
        var u = l[a], s = u.transferSize, m = u.initiatorType, C = u.duration;
        if (s && C && qv(m)) {
          for (m = 0, C = u.responseEnd, a += 1; a < l.length; a++) {
            var M = l[a], P = M.startTime;
            if (P > C) break;
            var q = M.transferSize, Q = M.initiatorType;
            q && qv(Q) && (M = M.responseEnd, m += q * (M < C ? 1 : (C - P) / (M - P)));
          }
          if (--a, t += 8 * (s + m) / (u.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var Kd = null, Zd = null;
  function Qo(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function Gv(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function kv(e, t) {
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
  function Fv(e, t, l, a) {
    return l = Qo(
      l
    ).createElement(e), l[Ct] = a, l[Vt] = t, Tt(l, e, t), vt(l), l;
  }
  function Jd(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Wd = null;
  function R1() {
    var e = window.event;
    return e && e.type === "popstate" ? e === Wd ? !1 : (Wd = e, !0) : (Wd = null, !1);
  }
  var ef = typeof setTimeout == "function" ? setTimeout : void 0, T1 = typeof clearTimeout == "function" ? clearTimeout : void 0, Yv = typeof Promise == "function" ? Promise : void 0, $v = typeof requestAnimationFrame == "function" ? requestAnimationFrame : ef, M1 = typeof queueMicrotask == "function" ? queueMicrotask : typeof Yv < "u" ? function(e) {
    return Yv.resolve(null).then(e).catch(A1);
  } : ef;
  function A1(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Wl(e) {
    return e === "head";
  }
  function Xv(e, t) {
    var l = t, a = 0;
    do {
      var u = l.nextSibling;
      if (e.removeChild(l), u && u.nodeType === 8)
        if (l = u.data, l === "/$" || l === "/&") {
          if (a === 0) {
            e.removeChild(u), qi(t);
            return;
          }
          a--;
        } else if (l === "$" || l === "$?" || l === "$~" || l === "$!" || l === "&")
          a++;
        else if (l === "html")
          sf(
            e.ownerDocument.documentElement
          );
        else if (l === "head") {
          l = e.ownerDocument.head, sf(l);
          for (var s = l.firstChild; s; ) {
            var m = s.nextSibling, C = s.nodeName;
            s[po] || C === "SCRIPT" || C === "STYLE" || C === "LINK" && s.rel.toLowerCase() === "stylesheet" || l.removeChild(s), s = m;
          }
        } else
          l === "body" && sf(e.ownerDocument.body);
      l = u;
    } while (l);
    qi(t);
  }
  function Qv(e, t) {
    var l = e;
    e = 0;
    do {
      var a = l.nextSibling;
      if (l.nodeType === 1 ? t ? (l._stashedDisplay = l.style.display, l.style.display = "none") : (l.style.display = l._stashedDisplay || "", l.getAttribute("style") === "" && l.removeAttribute("style")) : l.nodeType === 3 && (t ? (l._stashedText = l.nodeValue, l.nodeValue = "") : l.nodeValue = l._stashedText || ""), a && a.nodeType === 8)
        if (l = a.data, l === "/$") {
          if (e === 0) break;
          e--;
        } else
          l !== "$" && l !== "$?" && l !== "$~" && l !== "$!" || e++;
      l = a;
    } while (l);
  }
  function Kv(e, t, l) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, e.style.viewTransitionName = t, l != null && (e.style.viewTransitionClass = l), l = getComputedStyle(e), l.display === "inline") {
      if (t = e.getClientRects(), t.length === 1) var a = 1;
      else
        for (var u = a = 0; u < t.length; u++) {
          var s = t[u];
          0 < s.width && 0 < s.height && a++;
        }
      a === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + l.paddingTop, e.marginBottom = "-" + l.paddingBottom);
    }
  }
  function Zv(e, t) {
    e = e.style, t = t.style;
    var l = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    e.viewTransitionName = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), l = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, e.viewTransitionClass = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (l = t.display, e.display = l == null || typeof l == "boolean" ? "" : l, l = t.margin, l != null ? e.margin = l : (l = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = l == null || typeof l == "boolean" ? "" : l, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function D1(e, t, l) {
    return l = l.ownerDocument.defaultView, {
      rect: e,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= l.innerHeight && e.left <= l.innerWidth
    };
  }
  function tf(e) {
    var t = e.getBoundingClientRect(), l = getComputedStyle(e);
    return D1(t, l, e);
  }
  function O1(e) {
    return e.documentElement.clientHeight;
  }
  function j1(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function N1(e, t, l, a, u, s, m, C, M) {
    var P = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var q = P.startViewTransition({
        update: function() {
          var L = P.defaultView, B = L.navigation && L.navigation.transition, re = P.fonts.status;
          a();
          var ve = [];
          if (re === "loaded" && (O1(P), P.fonts.status === "loading" && ve.push(P.fonts.ready)), re = ve.length, e !== null)
            for (var Oe = e.suspenseyImages, H = 0, N = 0; N < Oe.length; N++) {
              var V = Oe[N];
              if (!V.complete) {
                var X = V.getBoundingClientRect();
                if (0 < X.bottom && 0 < X.right && X.top < L.innerHeight && X.left < L.innerWidth) {
                  if (H += yy(V), H > qu) {
                    ve.length = re;
                    break;
                  }
                  V = new Promise(
                    j1.bind(V)
                  ), ve.push(V);
                }
              }
            }
          if (0 < ve.length)
            return L = Promise.race([
              Promise.all(ve),
              new Promise(function(pe) {
                return setTimeout(pe, 500);
              })
            ]).then(u, u), (B ? Promise.allSettled([B.finished, L]) : L).then(s, s);
          if (u(), B)
            return B.finished.then(
              s,
              s
            );
          s();
        },
        types: l
      });
      P.__reactViewTransition = q;
      var Q = [];
      return q.ready.then(
        function() {
          for (var L = P.documentElement.getAnimations({
            subtree: !0
          }), B = 0; B < L.length; B++) {
            var re = L[B], ve = re.effect, Oe = ve.pseudoElement;
            if (Oe != null && Oe.startsWith("::view-transition")) {
              Q.push(re), re = ve.getKeyframes();
              for (var H = Oe = void 0, N = !0, V = 0; V < re.length; V++) {
                var X = re[V], pe = X.width;
                if (Oe === void 0) Oe = pe;
                else if (Oe !== pe) {
                  N = !1;
                  break;
                }
                if (pe = X.height, H === void 0) H = pe;
                else if (H !== pe) {
                  N = !1;
                  break;
                }
                delete X.width, delete X.height, X.transform === "none" && delete X.transform;
              }
              N && Oe !== void 0 && H !== void 0 && (ve.setKeyframes(re), N = getComputedStyle(
                ve.target,
                ve.pseudoElement
              ), N.width !== Oe || N.height !== H) && (N = re[0], N.width = Oe, N.height = H, N = re[re.length - 1], N.width = Oe, N.height = H, ve.setKeyframes(re));
            }
          }
          m();
        },
        function(L) {
          P.__reactViewTransition === q && (P.__reactViewTransition = null);
          try {
            if (typeof L == "object" && L !== null)
              switch (L.name) {
                case "InvalidStateError":
                  (L.message === "View transition was skipped because document visibility state is hidden." || L.message === "Skipping view transition because document visibility state has become hidden." || L.message === "Skipping view transition because viewport size changed." || L.message === "Transition was aborted because of invalid state") && (L = null);
              }
            L !== null && M(L);
          } finally {
            a(), u(), m();
          }
        }
      ), q.finished.finally(function() {
        for (var L = 0; L < Q.length; L++)
          Q[L].cancel();
        P.__reactViewTransition === q && (P.__reactViewTransition = null), C();
      }), q;
    } catch {
      return a(), u(), m(), null;
    }
  }
  function Ga(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  Ga.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : I({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
  }, Ga.prototype.getAnimations = function() {
    for (var e = this._scope, t = this._selector, l = e.getAnimations({ subtree: !0 }), a = [], u = 0; u < l.length; u++) {
      var s = l[u].effect;
      s !== null && s.target === e && s.pseudoElement === t && a.push(l[u]);
    }
    return a;
  }, Ga.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function Jv(e) {
    return {
      name: e,
      group: new Ga("group", e),
      imagePair: new Ga("image-pair", e),
      old: new Ga("old", e),
      new: new Ga("new", e)
    };
  }
  function rn(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  rn.prototype.addEventListener = function(e, t, l) {
    var a = null, u = null;
    if (!(l != null && typeof l != "boolean" && (a = l.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var s = this._eventListeners;
      if (ey(s, e, t, l) === -1) {
        var m = this, C = t;
        l != null && typeof l != "boolean" && l.once === !0 && (C = function(M) {
          m.removeEventListener(
            e,
            t,
            l
          ), typeof t == "function" ? t.call(this, M) : t.handleEvent(M);
        }), a !== null && (u = m.removeEventListener.bind(
          m,
          e,
          t,
          l
        ), a.addEventListener("abort", u, { once: !0 }), u = a.removeEventListener.bind(a, "abort", u)), a = Ii(l), s.push({
          type: e,
          listener: t,
          optionsOrUseCapture: l,
          attachedListener: C,
          cleanup: u
        }), v(
          this._fragmentFiber.child,
          !1,
          z1,
          e,
          C,
          a
        );
      }
      this._eventListeners = s;
    }
  };
  function z1(e, t, l, a) {
    return R(e).addEventListener(
      t,
      l,
      a
    ), !1;
  }
  rn.prototype.removeEventListener = function(e, t, l) {
    var a = this._eventListeners;
    if (a !== null && (t = ey(
      a,
      e,
      t,
      l
    ), t !== -1)) {
      var u = a[t];
      l = u.attachedListener;
      var s = u.cleanup;
      u = Ii(u.optionsOrUseCapture), v(
        this._fragmentFiber.child,
        !1,
        U1,
        e,
        l,
        u
      ), a.splice(t, 1), s !== null && s();
    }
  };
  function U1(e, t, l, a) {
    return R(e).removeEventListener(
      t,
      l,
      a
    ), !1;
  }
  function Ii(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function Wv(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function ey(e, t, l, a) {
    if (e.length === 0) return -1;
    a = Wv(a);
    for (var u = 0; u < e.length; u++) {
      var s = e[u];
      if (s.type === t && s.listener === l && Wv(s.optionsOrUseCapture) === a)
        return u;
    }
    return -1;
  }
  rn.prototype.dispatchEvent = function(e) {
    var t = S(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = R(t);
    var l = this._eventListeners;
    if (l !== null && 0 < l.length || !e.bubbles) {
      var a = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (l)
        for (var u = 0; u < l.length; u++) {
          var s = l[u];
          a.addEventListener(
            s.type,
            s.attachedListener,
            Ii(s.optionsOrUseCapture)
          );
        }
      if (t.appendChild(a), e = a.dispatchEvent(e), l)
        for (u = 0; u < l.length; u++)
          s = l[u], a.removeEventListener(
            s.type,
            s.attachedListener,
            Ii(s.optionsOrUseCapture)
          );
      return t.removeChild(a), e;
    }
    return t.dispatchEvent(e);
  }, rn.prototype.focus = function(e) {
    v(
      this._fragmentFiber.child,
      !0,
      ty,
      e,
      void 0,
      void 0
    );
  };
  function ty(e, t) {
    return e.tag === 6 ? !1 : (e = R(e), $1(e, t));
  }
  rn.prototype.focusLast = function(e) {
    var t = [];
    v(
      this._fragmentFiber.child,
      !0,
      nf,
      t,
      void 0,
      void 0
    );
    for (var l = t.length - 1; 0 <= l && !ty(t[l], e); l--) ;
  };
  function nf(e, t) {
    return t.push(e), !1;
  }
  rn.prototype.blur = function() {
    var e = S(
      this._fragmentFiber
    );
    e !== null && (e = R(e), e = Qo(e).activeElement, e !== null && v(
      this._fragmentFiber.child,
      !1,
      I1,
      e,
      void 0,
      void 0
    ));
  };
  function I1(e, t) {
    return e.tag === 6 ? !1 : (e = R(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  rn.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), v(
      this._fragmentFiber.child,
      !1,
      L1,
      e,
      void 0,
      void 0
    );
  };
  function L1(e, t) {
    return e.tag === 6 || (e = R(e), t.observe(e)), !1;
  }
  rn.prototype.unobserveUsing = function(e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      t.delete(e), v(
        this._fragmentFiber.child,
        !1,
        H1,
        e,
        void 0,
        void 0
      );
      for (var l = t = 0; l < jn.length; l++) {
        var a = jn[l];
        a.fragmentInstance === this && a.observer === e ? e.unobserve(a.instance) : jn[t++] = a;
      }
      jn.length = t;
    }
  };
  function H1(e, t) {
    return e.tag === 6 || (e = R(e), t.unobserve(e)), !1;
  }
  var jn = [], lf = !1;
  function P1(e, t, l) {
    jn.push({
      fragmentInstance: e,
      observer: t,
      instance: l
    }), lf || (lf = !0, X1(function() {
      lf = !1;
      var a = jn;
      jn = [];
      for (var u = 0; u < a.length; u++) {
        var s = a[u];
        s.observer.unobserve(s.instance);
      }
    }));
  }
  rn.prototype.getClientRects = function() {
    var e = [];
    return v(
      this._fragmentFiber.child,
      !1,
      V1,
      e,
      void 0,
      void 0
    ), e;
  };
  function V1(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var l = e.ownerDocument.createRange();
      l.selectNodeContents(e), t.push.apply(t, l.getClientRects());
    } else
      e = R(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  rn.prototype.getRootNode = function(e) {
    var t = S(
      this._fragmentFiber
    );
    return t === null ? this : R(t).getRootNode(e);
  }, rn.prototype.compareDocumentPosition = function(e) {
    var t = S(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var l = [];
    v(
      this._fragmentFiber.child,
      !1,
      nf,
      l,
      void 0,
      void 0
    );
    var a = R(t);
    if (l.length === 0) {
      if (l = a, w(this._fragmentFiber)) {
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
      var u = a = l.compareDocumentPosition(e);
      return l === e ? u = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (l = _(t)[1], l === null ? u = Node.DOCUMENT_POSITION_PRECEDING : (e = R(l).compareDocumentPosition(
        e
      ), u = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), u |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = R(l[0]), u = R(l[l.length - 1]);
    var s = w(this._fragmentFiber) ? t.parentElement : a;
    if (s == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = s.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, s = s.compareDocumentPosition(u) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var m = t.compareDocumentPosition(e), C = u.compareDocumentPosition(e), M = m & Node.DOCUMENT_POSITION_CONTAINED_BY || C & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return C = a && s && m & Node.DOCUMENT_POSITION_FOLLOWING && C & Node.DOCUMENT_POSITION_PRECEDING, t = a && t === e || s && u === e || M || C ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && t === e || !s && u === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : m, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || B1(
      t,
      this._fragmentFiber,
      l[0],
      l[l.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function B1(e, t, l, a, u) {
    var s = Ca(u);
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
        for (s = t, t = S(t); s !== null; ) {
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
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!s) && !(t = s === l) && (t = U(
      l,
      s,
      A
    ), t === null ? t = !1 : (v(
      t,
      !0,
      O,
      s,
      l
    ), s = T, T = null, t = s !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!s) && !(t = s === a) && (t = U(
      a,
      s,
      A
    ), t === null ? t = !1 : (v(
      t,
      !0,
      z,
      s,
      a
    ), s = T, D = T = null, t = s !== null)), t) : !1;
  }
  function ny(e, t) {
    var l = e.ownerDocument.createRange();
    l.selectNodeContents(e), e = l.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  rn.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(r(566));
    var t = [];
    v(
      this._fragmentFiber.child,
      !1,
      nf,
      t,
      void 0,
      void 0
    );
    var l = e !== !1;
    if (t.length === 0) {
      var a = _(
        this._fragmentFiber
      );
      if (a = l ? a[1] || a[0] || S(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        e = R(a), ny(e, l);
        return;
      }
      if (a = R(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          l = "host" in a ? a.host : null, l !== null && l.scrollIntoView(e);
          return;
        }
        a.scrollIntoView(e);
      }
    }
    for (a = l ? t.length - 1 : 0; a !== (l ? -1 : t.length); ) {
      var u = t[a];
      u.tag === 6 ? (u = R(u), ny(u, l)) : R(u).scrollIntoView(e), a += l ? -1 : 1;
    }
  };
  function q1(e, t) {
    return e = R(e), ly(e, t), !1;
  }
  function ly(e, t) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(t);
  }
  function ay(e, t) {
    var l = t._eventListeners;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var u = l[a];
        e.addEventListener(
          u.type,
          u.attachedListener,
          Ii(u.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (l = t._observers, l !== null && l.forEach(function(s) {
      for (var m = 0, C = 0; C < jn.length; C++) {
        var M = jn[C];
        (M.fragmentInstance !== t || M.observer !== s || M.instance !== e) && (jn[m++] = M);
      }
      jn.length = m, s.observe(e);
    }), ly(e, t));
  }
  function G1(e, t) {
    var l = t._eventListeners;
    if (l !== null)
      for (var a = 0; a < l.length; a++) {
        var u = l[a];
        e.removeEventListener(
          u.type,
          u.attachedListener,
          Ii(u.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (l = t._observers, l !== null && l.forEach(function(s) {
      typeof s.rootMargin == "string" ? P1(
        t,
        s,
        e
      ) : s.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(t));
  }
  function af(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var l = t;
      switch (t = t.nextSibling, l.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          af(l), Dr(l);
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
  function k1(e, t, l, a) {
    for (; e.nodeType === 1; ) {
      var u = l;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!a && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (a) {
        if (!e[po])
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
      if (e = Sn(e.nextSibling), e === null) break;
    }
    return null;
  }
  function F1(e, t, l) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !l || (e = Sn(e.nextSibling), e === null)) return null;
    return e;
  }
  function iy(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = Sn(e.nextSibling), e === null)) return null;
    return e;
  }
  function of(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function rf(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function Y1(e, t) {
    var l = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || l.readyState !== "loading")
      t();
    else {
      var a = function() {
        t(), l.removeEventListener("DOMContentLoaded", a);
      };
      l.addEventListener("DOMContentLoaded", a), e._reactRetry = a;
    }
  }
  function Sn(e) {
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
  var uf = null;
  function oy(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var l = e.data;
        if (l === "/$" || l === "/&") {
          if (t === 0)
            return Sn(e.nextSibling);
          t--;
        } else
          l !== "$" && l !== "$!" && l !== "$?" && l !== "$~" && l !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function ry(e) {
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
  function $1(e, t) {
    function l() {
      a = !0;
    }
    if (e.ownerDocument.activeElement === e) return !0;
    var a = !1;
    try {
      e.ownerDocument.addEventListener("focus", l, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
    } finally {
      e.ownerDocument.removeEventListener("focus", l, !0);
    }
    return a;
  }
  function X1(e) {
    $v(function() {
      $v(function(t) {
        return e(t);
      });
    });
  }
  function uy(e, t, l) {
    switch (t = Qo(l), e) {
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
  function sy(e, t, l) {
    for (var a in l) {
      var u = l[a];
      l.hasOwnProperty(a) && u != null && Xe(e, t, a, null, w1, u);
    }
    l.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === Ln && (e.onclick = null), Dr(e);
  }
  function sf(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    Dr(e);
  }
  var Cn = /* @__PURE__ */ new Map(), cy = /* @__PURE__ */ new Set();
  function Ko(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var vl = se.d;
  se.d = {
    f: Q1,
    r: K1,
    D: Z1,
    C: J1,
    L: W1,
    m: ew,
    X: nw,
    S: tw,
    M: lw
  };
  function Q1() {
    var e = vl.f(), t = Nu();
    return e || t;
  }
  function K1(e) {
    var t = ti(e);
    t !== null && t.tag === 5 && t.type === "form" ? fh(t) : vl.r(e);
  }
  var Li = typeof document > "u" ? null : document;
  function dy(e, t, l) {
    var a = Li;
    if (a && typeof t == "string" && t) {
      var u = gn(t);
      u = 'link[rel="' + e + '"][href="' + u + '"]', typeof l == "string" && (u += '[crossorigin="' + l + '"]'), cy.has(u) || (cy.add(u), e = { rel: e, crossOrigin: l, href: t }, a.querySelector(u) === null && (t = a.createElement("link"), Tt(t, "link", e), vt(t), a.head.appendChild(t)));
    }
  }
  function Z1(e) {
    vl.D(e), dy("dns-prefetch", e, null);
  }
  function J1(e, t) {
    vl.C(e, t), dy("preconnect", e, t);
  }
  function W1(e, t, l) {
    vl.L(e, t, l);
    var a = Li;
    if (a && e && t) {
      var u = 'link[rel="preload"][as="' + gn(t) + '"]';
      t === "image" && l && l.imageSrcSet ? (u += '[imagesrcset="' + gn(
        l.imageSrcSet
      ) + '"]', typeof l.imageSizes == "string" && (u += '[imagesizes="' + gn(
        l.imageSizes
      ) + '"]')) : u += '[href="' + gn(e) + '"]';
      var s = u;
      switch (t) {
        case "style":
          s = Hi(e);
          break;
        case "script":
          s = Pi(e);
      }
      if (!(Cn.has(s) || (e = I(
        {
          rel: "preload",
          href: t === "image" && l && l.imageSrcSet ? void 0 : e,
          as: t
        },
        l
      ), Cn.set(s, e), a.querySelector(u) !== null || t === "style" && a.querySelector(Zo(s)) || t === "script" && a.querySelector(Jo(s))))) {
        var m = a.createElement("link");
        Tt(m, "link", e), t === "style" && (m[Ar] = !0, m.onload = m.onerror = function() {
          _g(m);
        }), vt(m), a.head.appendChild(m);
      }
    }
  }
  function ew(e, t) {
    vl.m(e, t);
    var l = Li;
    if (l && e) {
      var a = t && typeof t.as == "string" ? t.as : "script", u = 'link[rel="modulepreload"][as="' + gn(a) + '"][href="' + gn(e) + '"]', s = u;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          s = Pi(e);
      }
      if (!Cn.has(s) && (e = I({ rel: "modulepreload", href: e }, t), Cn.set(s, e), l.querySelector(u) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(Jo(s)))
              return;
        }
        a = l.createElement("link"), Tt(a, "link", e), vt(a), l.head.appendChild(a);
      }
    }
  }
  function tw(e, t, l) {
    vl.S(e, t, l);
    var a = Li;
    if (a && e) {
      var u = ni(a).hoistableStyles, s = Hi(e);
      t = t || "default";
      var m = u.get(s);
      if (!m) {
        var C = { loading: 0, preload: null };
        if (m = a.querySelector(
          Zo(s)
        ))
          C.loading = 5;
        else {
          e = I(
            { rel: "stylesheet", href: e, "data-precedence": t },
            l
          ), (l = Cn.get(s)) && cf(e, l);
          var M = m = a.createElement("link");
          vt(M), Tt(M, "link", e), M._p = new Promise(function(P, q) {
            M.onload = P, M.onerror = q;
          }), M.addEventListener("load", function() {
            C.loading |= 1;
          }), M.addEventListener("error", function() {
            C.loading |= 2;
          }), C.loading |= 4, Vu(m, t, a);
        }
        m = {
          type: "stylesheet",
          instance: m,
          count: 1,
          state: C
        }, u.set(s, m);
      }
    }
  }
  function nw(e, t) {
    vl.X(e, t);
    var l = Li;
    if (l && e) {
      var a = ni(l).hoistableScripts, u = Pi(e), s = a.get(u);
      s || (s = l.querySelector(Jo(u)), s || (e = I({ src: e, async: !0 }, t), (t = Cn.get(u)) && df(e, t), s = l.createElement("script"), vt(s), Tt(s, "link", e), l.head.appendChild(s)), s = {
        type: "script",
        instance: s,
        count: 1,
        state: null
      }, a.set(u, s));
    }
  }
  function lw(e, t) {
    vl.M(e, t);
    var l = Li;
    if (l && e) {
      var a = ni(l).hoistableScripts, u = Pi(e), s = a.get(u);
      s || (s = l.querySelector(Jo(u)), s || (e = I({ src: e, async: !0, type: "module" }, t), (t = Cn.get(u)) && df(e, t), s = l.createElement("script"), vt(s), Tt(s, "link", e), l.head.appendChild(s)), s = {
        type: "script",
        instance: s,
        count: 1,
        state: null
      }, a.set(u, s));
    }
  }
  function fy(e, t, l, a) {
    var u = (u = pn.current) ? Ko(u) : null;
    if (!u) throw Error(r(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string" ? (l = Hi(l.href), t = ni(
          u
        ).hoistableStyles, a = t.get(l), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(l, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (l.rel === "stylesheet" && typeof l.href == "string" && typeof l.precedence == "string") {
          e = Hi(l.href);
          var s = ni(
            u
          ).hoistableStyles, m = s.get(e);
          if (m || (u = u.ownerDocument || u, m = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, s.set(e, m), (s = u.querySelector(
            Zo(e)
          )) ? s._p || (m.instance = s, m.state.loading = 5) : (s = Cn.get(e), s || (s = {
            rel: "preload",
            as: "style",
            href: l.href,
            crossOrigin: l.crossOrigin,
            integrity: l.integrity,
            media: l.media,
            hrefLang: l.hrefLang,
            referrerPolicy: l.referrerPolicy
          }, Cn.set(e, s)), aw(
            u,
            e,
            s,
            m.state
          ))), t && a === null)
            throw Error(r(528, ""));
          return m;
        }
        if (t && a !== null)
          throw Error(r(529, ""));
        return null;
      case "script":
        return t = l.async, l = l.src, typeof l == "string" && t && typeof t != "function" && typeof t != "symbol" ? (l = Pi(l), t = ni(
          u
        ).hoistableScripts, a = t.get(l), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(l, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(r(444, e));
    }
  }
  function Hi(e) {
    return 'href="' + gn(e) + '"';
  }
  function Zo(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function py(e) {
    return I({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function aw(e, t, l, a) {
    if (t = e.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[Ar] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[Ar] = !0, t.onload = t.onerror = _g.bind(null, t), Tt(t, "link", l), vt(t), e.head.appendChild(t);
    a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function Pi(e) {
    return '[src="' + gn(e) + '"]';
  }
  function Jo(e) {
    return "script[async]" + e;
  }
  function gy(e, t, l) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var a = e.querySelector(
            'style[data-href~="' + gn(l.href) + '"]'
          );
          if (a)
            return t.instance = a, vt(a), a;
          var u = I({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return a = (e.ownerDocument || e).createElement(
            "style"
          ), vt(a), Tt(a, "style", u), Vu(a, l.precedence, e), t.instance = a;
        case "stylesheet":
          u = Hi(l.href);
          var s = e.querySelector(
            Zo(u)
          );
          if (s)
            return t.state.loading |= 4, t.instance = s, vt(s), s;
          a = py(l), (u = Cn.get(u)) && cf(a, u), s = (e.ownerDocument || e).createElement("link"), vt(s);
          var m = s;
          return m._p = new Promise(function(C, M) {
            m.onload = C, m.onerror = M;
          }), Tt(s, "link", a), t.state.loading |= 4, Vu(s, l.precedence, e), t.instance = s;
        case "script":
          return s = Pi(l.src), (u = e.querySelector(
            Jo(s)
          )) ? (t.instance = u, vt(u), u) : (a = l, (u = Cn.get(s)) && (a = I({}, l), df(a, u)), e = e.ownerDocument || e, u = e.createElement("script"), vt(u), Tt(u, "link", a), e.head.appendChild(u), t.instance = u);
        case "void":
          return null;
        default:
          throw Error(r(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (a = t.instance, t.state.loading |= 4, Vu(a, l.precedence, e));
    return t.instance;
  }
  function Vu(e, t, l) {
    for (var a = l.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), u = a.length ? a[a.length - 1] : null, s = u, m = 0; m < a.length; m++) {
      var C = a[m];
      if (C.dataset.precedence === t) s = C;
      else if (s !== u) break;
    }
    s ? s.parentNode.insertBefore(e, s.nextSibling) : (t = l.nodeType === 9 ? l.head : l, t.insertBefore(e, t.firstChild));
  }
  function cf(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function df(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var Bu = null;
  function my(e, t, l) {
    if (Bu === null) {
      var a = /* @__PURE__ */ new Map(), u = Bu = /* @__PURE__ */ new Map();
      u.set(l, a);
    } else
      u = Bu, a = u.get(l), a || (a = /* @__PURE__ */ new Map(), u.set(l, a));
    if (a.has(e)) return a;
    for (a.set(e, null), l = l.getElementsByTagName(e), u = 0; u < l.length; u++) {
      var s = l[u];
      if (!(s[po] || s[Ct] || e === "link" && s.getAttribute("rel") === "stylesheet") && s.namespaceURI !== "http://www.w3.org/2000/svg") {
        var m = s.getAttribute(t) || "";
        m = e + m;
        var C = a.get(m);
        C ? C.push(s) : a.set(m, [s]);
      }
    }
    return a;
  }
  function ff(e, t, l) {
    e = e.ownerDocument || e, e.head.insertBefore(
      l,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function iw(e, t, l) {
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
  function hy(e, t) {
    return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function vy(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function yy(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function xy(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += yy(t), e.suspenseyImages.push(t)), e = uw.bind(e), t.decode().then(e, e));
  }
  function ow(e, t, l, a) {
    if (l.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var u = Hi(a.href), s = t.querySelector(
          Zo(u)
        );
        if (s) {
          t = s._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = Wo.bind(e), t.then(e, e)), l.state.loading |= 4, l.instance = s, vt(s);
          return;
        }
        s = t.ownerDocument || t, a = py(a), (u = Cn.get(u)) && cf(a, u), s = s.createElement("link"), vt(s);
        var m = s;
        m._p = new Promise(function(C, M) {
          m.onload = C, m.onerror = M;
        }), Tt(s, "link", a), l.instance = s;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(l, t), (t = l.state.preload) && (l.state.loading & 3) === 0 && (e.count++, l = Wo.bind(e), t.addEventListener("load", l), t.addEventListener("error", l));
    }
  }
  var qu = 0;
  function rw(e, t) {
    return e.stylesheets && e.count === 0 && ku(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(l) {
      var a = setTimeout(function() {
        if (e.stylesheets && ku(e, e.stylesheets), e.unsuspend) {
          var s = e.unsuspend;
          e.unsuspend = null, s();
        }
      }, 6e4 + t);
      0 < e.imgBytes && qu === 0 && (qu = 62500 * E1());
      var u = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && ku(e, e.stylesheets), e.unsuspend)) {
            var s = e.unsuspend;
            e.unsuspend = null, s();
          }
        },
        (e.imgBytes > qu ? 50 : 800) + t
      );
      return e.unsuspend = l, function() {
        e.unsuspend = null, clearTimeout(a), clearTimeout(u);
      };
    } : null;
  }
  function by(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) ku(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function Wo() {
    this.count--, by(this);
  }
  function uw() {
    this.imgCount--, by(this);
  }
  var Gu = null;
  function ku(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, Gu = /* @__PURE__ */ new Map(), t.forEach(sw, e), Gu = null, Wo.call(e));
  }
  function sw(e, t) {
    if (!(t.state.loading & 4)) {
      var l = Gu.get(e);
      if (l) var a = l.get(null);
      else {
        l = /* @__PURE__ */ new Map(), Gu.set(e, l);
        for (var u = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), s = 0; s < u.length; s++) {
          var m = u[s];
          (m.nodeName === "LINK" || m.getAttribute("media") !== "not all") && (l.set(m.dataset.precedence, m), a = m);
        }
        a && l.set(null, a);
      }
      u = t.instance, m = u.getAttribute("data-precedence"), s = l.get(m) || a, s === a && l.set(null, u), l.set(m, u), this.count++, a = Wo.bind(this), u.addEventListener("load", a), u.addEventListener("error", a), s ? s.parentNode.insertBefore(u, s.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(u, e.firstChild)), t.state.loading |= 4;
    }
  }
  var Vi = {
    $$typeof: ye,
    Provider: null,
    Consumer: null,
    _currentValue: Se,
    _currentValue2: Se,
    _threadCount: 0
  };
  function cw(e, t, l, a, u, s, m, C, M) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Fs(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Fs(0), this.hiddenUpdates = Fs(null), this.identifierPrefix = a, this.onUncaughtError = u, this.onCaughtError = s, this.onRecoverableError = m, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = M, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Sy(e, t, l, a, u, s, m, C, M, P, q, Q) {
    return e = new cw(
      e,
      t,
      l,
      m,
      M,
      P,
      q,
      Q,
      C
    ), t = 1, s === !0 && (t |= 24), s = Bt(3, null, null, t), e.current = s, s.stateNode = e, t = Rc(), t.refCount++, e.pooledCache = t, t.refCount++, s.memoizedState = {
      element: a,
      isDehydrated: l,
      cache: t
    }, Dc(s), e;
  }
  function Cy(e) {
    return e ? (e = fi, e) : fi;
  }
  function wy(e, t, l, a, u, s) {
    u = Cy(u), a.context === null ? a.context = u : a.pendingContext = u, a = Bl(t), a.payload = { element: l }, s = s === void 0 ? null : s, s !== null && (a.callback = s), l = ql(e, a, t), l !== null && (Ft(l, e, t), Do(l, e, t));
  }
  function _y(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var l = e.retryLane;
      e.retryLane = l !== 0 && l < t ? l : t;
    }
  }
  function pf(e, t) {
    _y(e, t), (e = e.alternate) && _y(e, t);
  }
  function Ey(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Ra(e, 67108864);
      t !== null && Ft(t, e, 67108864), pf(e, 67108864);
    }
  }
  function Ry(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = on();
      t = Ys(t);
      var l = Ra(e, t);
      l !== null && Ft(l, e, t), pf(e, t);
    }
  }
  var Bi = !0;
  function dw(e, t, l, a) {
    var u = ae.T;
    ae.T = null;
    var s = se.p;
    try {
      se.p = 2, gf(e, t, l, a);
    } finally {
      se.p = s, ae.T = u;
    }
  }
  function fw(e, t, l, a) {
    var u = ae.T;
    ae.T = null;
    var s = se.p;
    try {
      se.p = 8, gf(e, t, l, a);
    } finally {
      se.p = s, ae.T = u;
    }
  }
  function gf(e, t, l, a) {
    if (Bi) {
      var u = mf(a);
      if (u === null)
        Xd(
          e,
          t,
          a,
          Fu,
          l
        ), My(e, a);
      else if (gw(
        u,
        e,
        t,
        l,
        a
      ))
        a.stopPropagation();
      else if (My(e, a), t & 4 && -1 < pw.indexOf(e)) {
        for (; u !== null; ) {
          var s = ti(u);
          if (s !== null)
            switch (s.tag) {
              case 3:
                if (s = s.stateNode, s.current.memoizedState.isDehydrated) {
                  var m = Sa(s.pendingLanes);
                  if (m !== 0) {
                    var C = s;
                    for (C.pendingLanes |= 2, C.entangledLanes |= 2; m; ) {
                      var M = 1 << 31 - Jt(m);
                      C.entanglements[1] |= M, m &= ~M;
                    }
                    $n(s), (Ge & 6) === 0 && (Du = Kt() + 500, Yo(0));
                  }
                }
                break;
              case 31:
              case 13:
                C = Ra(s, 2), C !== null && Ft(C, s, 2), Nu(), pf(s, 2);
            }
          if (s = mf(a), s === null && Xd(
            e,
            t,
            a,
            Fu,
            l
          ), s === u) break;
          u = s;
        }
        u !== null && a.stopPropagation();
      } else
        Xd(
          e,
          t,
          a,
          null,
          l
        );
    }
  }
  function mf(e) {
    return e = Ws(e), hf(e);
  }
  var Fu = null;
  function hf(e) {
    if (Fu = null, e = Ca(e), e !== null) {
      var t = d(e);
      if (t === null) e = null;
      else {
        var l = t.tag;
        if (l === 13) {
          if (e = f(t), e !== null) return e;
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
    return Fu = e, null;
  }
  function Ty(e) {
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
        switch (ES()) {
          case fg:
            return 2;
          case pg:
            return 8;
          case _r:
          case RS:
            return 32;
          case gg:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var vf = !1, ea = null, ta = null, na = null, er = /* @__PURE__ */ new Map(), tr = /* @__PURE__ */ new Map(), la = [], pw = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function My(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        ea = null;
        break;
      case "dragenter":
      case "dragleave":
        ta = null;
        break;
      case "mouseover":
      case "mouseout":
        na = null;
        break;
      case "pointerover":
      case "pointerout":
        er.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        tr.delete(t.pointerId);
    }
  }
  function nr(e, t, l, a, u, s) {
    return e === null || e.nativeEvent !== s ? (e = {
      blockedOn: t,
      domEventName: l,
      eventSystemFlags: a,
      nativeEvent: s,
      targetContainers: [u]
    }, t !== null && (t = ti(t), t !== null && Ey(t)), e) : (e.eventSystemFlags |= a, t = e.targetContainers, u !== null && t.indexOf(u) === -1 && t.push(u), e);
  }
  function gw(e, t, l, a, u) {
    switch (t) {
      case "focusin":
        return ea = nr(
          ea,
          e,
          t,
          l,
          a,
          u
        ), !0;
      case "dragenter":
        return ta = nr(
          ta,
          e,
          t,
          l,
          a,
          u
        ), !0;
      case "mouseover":
        return na = nr(
          na,
          e,
          t,
          l,
          a,
          u
        ), !0;
      case "pointerover":
        var s = u.pointerId;
        return er.set(
          s,
          nr(
            er.get(s) || null,
            e,
            t,
            l,
            a,
            u
          )
        ), !0;
      case "gotpointercapture":
        return s = u.pointerId, tr.set(
          s,
          nr(
            tr.get(s) || null,
            e,
            t,
            l,
            a,
            u
          )
        ), !0;
    }
    return !1;
  }
  function Ay(e) {
    var t = Ca(e.target);
    if (t !== null) {
      var l = d(t);
      if (l !== null) {
        if (t = l.tag, t === 13) {
          if (t = f(l), t !== null) {
            e.blockedOn = t, Sg(e.priority, function() {
              Ry(l);
            });
            return;
          }
        } else if (t === 31) {
          if (t = p(l), t !== null) {
            e.blockedOn = t, Sg(e.priority, function() {
              Ry(l);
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
  function Yu(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var l = mf(e.nativeEvent);
      if (l === null) {
        l = e.nativeEvent;
        var a = new l.constructor(
          l.type,
          l
        );
        Js = a, l.target.dispatchEvent(a), Js = null;
      } else
        return t = ti(l), t !== null && Ey(t), e.blockedOn = l, !1;
      t.shift();
    }
    return !0;
  }
  function Dy(e, t, l) {
    Yu(e) && l.delete(t);
  }
  function mw() {
    vf = !1, ea !== null && Yu(ea) && (ea = null), ta !== null && Yu(ta) && (ta = null), na !== null && Yu(na) && (na = null), er.forEach(Dy), tr.forEach(Dy);
  }
  function $u(e, t) {
    e.blockedOn === t && (e.blockedOn = null, vf || (vf = !0, n.unstable_scheduleCallback(
      n.unstable_NormalPriority,
      mw
    )));
  }
  var Xu = null;
  function Oy(e) {
    Xu !== e && (Xu = e, n.unstable_scheduleCallback(
      n.unstable_NormalPriority,
      function() {
        Xu === e && (Xu = null);
        for (var t = 0; t < e.length; t += 3) {
          var l = e[t], a = e[t + 1], u = e[t + 2];
          if (typeof a != "function") {
            if (hf(a || l) === null)
              continue;
            break;
          }
          var s = ti(l);
          s !== null && (e.splice(t, 3), t -= 3, Zc(
            s,
            {
              pending: !0,
              data: u,
              method: l.method,
              action: a
            },
            a,
            u
          ));
        }
      }
    ));
  }
  function qi(e) {
    function t(M) {
      return $u(M, e);
    }
    ea !== null && $u(ea, e), ta !== null && $u(ta, e), na !== null && $u(na, e), er.forEach(t), tr.forEach(t);
    for (var l = 0; l < la.length; l++) {
      var a = la[l];
      a.blockedOn === e && (a.blockedOn = null);
    }
    for (; 0 < la.length && (l = la[0], l.blockedOn === null); )
      Ay(l), l.blockedOn === null && la.shift();
    if (l = (e.ownerDocument || e).$$reactFormReplay, l != null)
      for (a = 0; a < l.length; a += 3) {
        var u = l[a], s = l[a + 1], m = u[Vt] || null;
        if (typeof s == "function")
          m || Oy(l);
        else if (m) {
          var C = null;
          if (s && s.hasAttribute("formAction")) {
            if (u = s, m = s[Vt] || null)
              C = m.formAction;
            else if (hf(u) !== null) continue;
          } else C = m.action;
          typeof C == "function" ? l[a + 1] = C : (l.splice(a, 3), a -= 3), Oy(l);
        }
      }
  }
  function jy() {
    function e(s) {
      s.canIntercept && s.info === "react-transition" && s.intercept({
        handler: function() {
          return new Promise(function(m) {
            return u = m;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      u !== null && (u(), u = null), a || setTimeout(l, 20);
    }
    function l() {
      if (!a && !navigation.transition) {
        var s = navigation.currentEntry;
        s && s.url != null && navigation.navigate(s.url, {
          state: s.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var a = !1, u = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(l, 100), function() {
        a = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), u !== null && (u(), u = null);
      };
    }
  }
  function yf(e) {
    this._internalRoot = e;
  }
  Qu.prototype.render = yf.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(r(409));
    var l = t.current, a = on();
    wy(l, a, e, t, null, null);
  }, Qu.prototype.unmount = yf.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      wy(e.current, 2, null, e, null, null), Nu(), t[ei] = null;
    }
  };
  function Qu(e) {
    this._internalRoot = e;
  }
  Qu.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = bg();
      e = { blockedOn: null, target: e, priority: t };
      for (var l = 0; l < la.length && t !== 0 && t < la[l].priority; l++) ;
      la.splice(l, 0, e), l === 0 && Ay(e);
    }
  };
  var Ny = i.version;
  if (Ny !== "19.3.1")
    throw Error(
      r(
        527,
        Ny,
        "19.3.1"
      )
    );
  se.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(r(188)) : (e = Object.keys(e).join(","), Error(r(268, e)));
    return e = y(t), e = e !== null ? b(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var hw = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: ae,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Ku = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Ku.isDisabled && Ku.supportsFiber)
      try {
        so = Ku.inject(
          hw
        ), Zt = Ku;
      } catch {
      }
  }
  return ar.createRoot = function(e, t) {
    if (!c(e)) throw Error(r(299));
    var l = !1, a = "", u = Ch, s = wh, m = _h;
    return t != null && (t.unstable_strictMode === !0 && (l = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (u = t.onUncaughtError), t.onCaughtError !== void 0 && (s = t.onCaughtError), t.onRecoverableError !== void 0 && (m = t.onRecoverableError)), t = Sy(
      e,
      1,
      !1,
      null,
      null,
      l,
      a,
      null,
      u,
      s,
      m,
      jy
    ), e[ei] = t.current, $d(e), new yf(t);
  }, ar.hydrateRoot = function(e, t, l) {
    if (!c(e)) throw Error(r(299));
    var a = !1, u = "", s = Ch, m = wh, C = _h, M = null;
    return l != null && (l.unstable_strictMode === !0 && (a = !0), l.identifierPrefix !== void 0 && (u = l.identifierPrefix), l.onUncaughtError !== void 0 && (s = l.onUncaughtError), l.onCaughtError !== void 0 && (m = l.onCaughtError), l.onRecoverableError !== void 0 && (C = l.onRecoverableError), l.formState !== void 0 && (M = l.formState)), t = Sy(
      e,
      1,
      !0,
      t,
      l ?? null,
      a,
      u,
      M,
      s,
      m,
      C,
      jy
    ), t.context = Cy(null), l = t.current, a = on(), a = Ys(a), u = Bl(a), u.callback = null, ql(l, u, a), l = a, t.current.lanes = l, fo(t, l), $n(t), e[ei] = t.current, $d(e), new Qu(t);
  }, ar.version = "19.3.1", ar;
}
var Yy;
function Tw() {
  if (Yy) return Sf.exports;
  Yy = 1;
  function n() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
      } catch (i) {
        console.error(i);
      }
  }
  return n(), Sf.exports = Rw(), Sf.exports;
}
var P0 = Tw();
const Mw = '/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */@layer utilities;:where(.pu-page,.pu-drawer,.pu-inspector,.pu-modal,.pu-select-content,.pu-popover,.pu-row-actions-menu),:where(.pu-page,.pu-drawer,.pu-inspector,.pu-modal,.pu-select-content,.pu-popover,.pu-row-actions-menu) *{box-sizing:border-box}:where(.pu-page,.pu-drawer,.pu-inspector,.pu-modal,.pu-select-content,.pu-popover,.pu-row-actions-menu){--pu-canvas:var(--praxis-canvas,#f4f6fa);--pu-surface:#fff;--pu-subtle:var(--praxis-subtle,#f7f9fc);--pu-muted:#f1f3f7;--pu-text:var(--praxis-ink,#17243b);--pu-secondary:var(--praxis-secondary,#50617a);--pu-tertiary:var(--praxis-meta,#607089);--pu-border:var(--praxis-line,#dce3ed);--pu-border-strong:var(--praxis-input,#b9c5d6);--pu-action:var(--praxis-action,#2554ce);--pu-action-hover:var(--praxis-hover,#1b40a6);--pu-action-soft:var(--praxis-selection,#e9efff);--pu-focus:var(--praxis-focus,#3565df);--pu-success:var(--praxis-success,#087451);--pu-success-bg:#137a5014;--pu-warning:var(--praxis-warning,#935407);--pu-warning-bg:#f59e0b1a;--pu-danger:var(--praxis-danger,#b52c36);--pu-danger-bg:#b6362e14;color:var(--pu-text);font-family:var(--praxis-font,-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans", "Microsoft YaHei", system-ui, sans-serif);font-feature-settings:"kern" 1,"tnum" 1;font-size:14px;line-height:1.55}.pu-page{background:var(--pu-canvas);width:min(100%,1440px);min-height:100%;margin:0 auto;padding:28px 32px}.pu-page-header{justify-content:space-between;align-items:flex-start;gap:28px;margin-bottom:20px;display:flex}.pu-eyebrow{color:var(--pu-action);letter-spacing:.16em;text-transform:uppercase;margin:0 0 4px;font-size:12px;font-weight:700}.pu-page-header h1{letter-spacing:-.012em;margin:0 0 4px;font-size:24px;font-weight:650;line-height:32px}.pu-page-description{max-width:720px;color:var(--pu-secondary);margin:5px 0 0;font-size:14px;line-height:22px}.pu-usage-header,.pu-usage-actions{flex-wrap:wrap;align-items:center;gap:10px;display:flex}.pu-usage-header h1{margin:0}.pu-usage-actions{justify-content:flex-end}.pu-usage-actions>.pu-export{order:1}.pu-usage-actions>.pu-select{width:140px}.pu-select{border:1px solid var(--pu-border-strong);width:100%;height:40px;color:var(--pu-text);background:var(--pu-surface);font:inherit;text-align:left;cursor:pointer;border-radius:10px;outline:none;justify-content:space-between;align-items:center;gap:8px;padding:0 12px;font-weight:500;display:inline-flex;box-shadow:0 1px 2px #17191c0a}.pu-select[data-disabled],.pu-select:disabled{color:var(--pu-secondary);background:var(--pu-subtle);cursor:not-allowed;opacity:.72}.pu-select-icon{color:var(--pu-secondary);flex:none;align-items:center;display:inline-flex}.pu-select-content{z-index:950;min-width:var(--radix-select-trigger-width);max-height:min(320px,var(--radix-select-content-available-height,320px));color:var(--pu-text);background:var(--pu-surface);border:1px solid #17191c1f;border-radius:12px;overflow:hidden;box-shadow:0 14px 36px #17191c29}.pu-select-viewport{padding:4px}.pu-select-item{min-height:32px;color:var(--pu-text);-webkit-user-select:none;-moz-user-select:none;user-select:none;cursor:pointer;border-radius:5px;outline:none;align-items:center;padding:6px 10px 6px 28px;font-size:13px;line-height:1.35;display:flex;position:relative}.pu-select-item[data-highlighted]{color:var(--pu-action);background:var(--pu-action-soft)}.pu-select-item[data-disabled]{color:var(--pu-tertiary);pointer-events:none}.pu-select-indicator{color:var(--pu-action);justify-content:center;align-items:center;display:inline-flex;position:absolute;left:8px}.pu-checkbox{border:1px solid var(--pu-border-strong);color:#fff;background:var(--pu-surface);cursor:pointer;border-radius:4px;flex:0 0 16px;place-items:center;width:16px;height:16px;padding:0;transition:background-color .12s,border-color .12s;display:inline-grid}.pu-checkbox[data-state=checked],.pu-checkbox[data-state=indeterminate]{border-color:var(--pu-action);background:var(--pu-action)}.pu-checkbox[data-disabled]{opacity:.45;cursor:not-allowed}.pu-checkbox-indicator{color:currentColor;justify-content:center;align-items:center;display:inline-flex}.pu-select:focus-visible,.pu-checkbox:focus-visible,.pu-button:focus-visible,.pu-table tbody tr:focus-visible,.pu-icon-button:focus-visible{outline:3px solid var(--pu-focus)}@supports (color:color-mix(in lab,red,red)){.pu-select:focus-visible,.pu-checkbox:focus-visible,.pu-button:focus-visible,.pu-table tbody tr:focus-visible,.pu-icon-button:focus-visible{outline:3px solid color-mix(in srgb,var(--pu-focus) 45%,transparent)}}.pu-select:focus-visible,.pu-checkbox:focus-visible,.pu-button:focus-visible,.pu-table tbody tr:focus-visible,.pu-icon-button:focus-visible{outline-offset:1px}.pu-summary{border:1px solid var(--praxis-line,#dce3ed);border-radius:var(--praxis-panel-radius,12px);background:var(--pu-surface);box-shadow:var(--praxis-panel-shadow,0 2px 4px #17243b08);grid-template-columns:repeat(5,minmax(0,1fr));margin-bottom:14px;display:grid;position:relative;overflow:hidden}.pu-summary[data-scope=own]{grid-template-columns:repeat(4,minmax(0,1fr))}.pu-summary-item{border-right:1px solid var(--pu-border);align-content:center;min-width:0;min-height:88px;padding:16px 18px;display:grid}.pu-summary-item:last-of-type{border-right:0}.pu-summary-item>span{color:var(--pu-secondary);font-size:12px}.pu-summary-item strong{overflow-wrap:anywhere;letter-spacing:-.025em;text-overflow:ellipsis;font-variant-numeric:tabular-nums;margin-top:4px;font-size:clamp(18px,1.65vw,25px);font-weight:670;line-height:1.15}.pu-summary-item small{color:var(--pu-tertiary);margin-top:4px;font-size:12px}.pu-summary-warning{color:var(--pu-warning);background:var(--pu-warning-bg);border-radius:5px;padding:4px 7px;font-size:12px;position:absolute;bottom:7px;right:10px}.pu-summary-warning button,.pu-inline-error button{color:inherit;font:inherit;cursor:pointer;background:0 0;border:0;padding:0;font-weight:700;text-decoration:underline}.pu-workspace{border:1px solid var(--praxis-line,#dce3ed);border-radius:var(--praxis-panel-radius,12px);background:var(--pu-surface);box-shadow:var(--praxis-panel-shadow,0 2px 4px #17243b08);overflow:visible}.pu-table-actions{border-bottom:1px solid var(--pu-border);min-height:46px;color:var(--pu-tertiary);justify-content:space-between;align-items:center;padding:6px 14px;font-size:12px;display:flex}.pu-columns{color:var(--pu-secondary);position:relative}.pu-columns-trigger{align-items:center;gap:6px;min-height:32px;padding:0 10px;font-weight:550;display:inline-flex}.pu-popover{z-index:950;border:1px solid var(--pu-border);color:var(--pu-text);background:var(--pu-surface);border-radius:8px;outline:none;box-shadow:0 10px 28px #151d2824}.pu-columns-menu{max-height:var(--radix-popover-content-available-height);gap:8px;min-width:192px;padding:10px;display:grid;overflow-y:auto}.pu-columns-menu label{color:var(--pu-text);-webkit-user-select:none;-moz-user-select:none;user-select:none;cursor:pointer;align-items:center;gap:8px;font-size:12px;display:flex}.pu-table-boundary{position:relative;overflow-x:auto}.pu-table{border-collapse:collapse;table-layout:auto;width:100%}.pu-table th{border-bottom:1px solid var(--pu-border);height:38px;color:var(--pu-secondary);background:var(--praxis-subtle,#f7f9fc);letter-spacing:normal;text-align:left;white-space:nowrap;padding:0 12px;font-size:13px;font-weight:600}.pu-table td{border-bottom:1px solid var(--pu-border);height:51px;color:var(--praxis-ink,#17243b);vertical-align:middle;font-variant-numeric:tabular-nums;padding:7px 12px;font-size:13px;line-height:20px}.pu-table tbody tr[tabindex]{cursor:pointer;outline:none}.pu-table tbody tr[tabindex]:hover,.pu-table tbody tr[tabindex]:focus-visible{background:#f7f9fc}.pu-table tbody tr:last-child td{border-bottom:0}.pu-table code{color:#51555b;text-overflow:ellipsis;vertical-align:middle;max-width:210px;font-family:SFMono-Regular,Cascadia Code,ui-monospace,monospace;font-size:12px;display:inline-block;overflow:hidden}.pu-primary-cell{max-width:260px;display:grid}.pu-primary-cell strong,.pu-primary-cell small{text-overflow:ellipsis;overflow:hidden}.pu-primary-cell strong{color:var(--pu-text);font-weight:630}.pu-primary-cell small{color:var(--pu-tertiary);font-size:12px}.pu-badge{border:1px solid #17191c1a;border-radius:9999px;align-items:center;gap:6px;min-height:24px;padding:2px 10px;font-size:12px;font-weight:600;line-height:1.2;display:inline-flex}.pu-badge:before{content:"";opacity:.7;background:currentColor;border-radius:9999px;width:6px;height:6px}.pu-badge--success{color:var(--pu-success);background:var(--pu-success-bg);border-color:#137a5033}.pu-badge--warning{color:var(--pu-warning);background:var(--pu-warning-bg);border-color:#a15c0838}.pu-badge--danger{color:var(--pu-danger);background:var(--pu-danger-bg);border-color:#b6362e38}.pu-badge--neutral{color:var(--pu-secondary);background:var(--pu-subtle);border-color:#17191c1a}.pu-positive{color:var(--pu-success)}.pu-negative{color:var(--pu-danger)}.pu-table-loading{color:var(--pu-secondary);-webkit-backdrop-filter:blur(1px);backdrop-filter:blur(1px);background:#ffffffb8;place-items:center;display:grid;position:absolute;top:0;right:0;bottom:0;left:0}.pu-pagination{border-top:1px solid var(--pu-border);min-height:55px;color:var(--pu-tertiary);flex-wrap:wrap;justify-content:space-between;align-items:center;gap:16px;padding:8px 14px;font-size:12px;display:flex}.pu-pagination__controls{flex-wrap:wrap;align-items:center;gap:8px;display:flex}.pu-pagination label{align-items:center;gap:7px;display:flex}.pu-pagination .pu-select{width:74px;height:34px}.pu-button,.pu-quota-slot .quota-actions>button{border:1px solid var(--pu-border);border-radius:var(--praxis-control-radius,8px);min-height:40px;color:var(--pu-text);background:var(--pu-surface);font:inherit;cursor:pointer;justify-content:center;align-items:center;gap:7px;padding:0 16px;font-size:14px;font-weight:600;transition:background-color .15s,border-color .15s,color .15s,box-shadow .15s;display:inline-flex;box-shadow:0 1px 2px #17191c0d}.pu-button--primary,.pu-quota-slot .quota-actions>button{border-color:var(--pu-action);color:#fff;background:var(--pu-action);box-shadow:0 1px 1px #1c3d9126,0 2px 4px #2554ce24}.pu-button--ghost{box-shadow:none;background:0 0;border-color:#0000}.pu-button:hover:not(:disabled){color:var(--pu-action);background:#fff;border-color:#2457d659}.pu-button--primary:hover:not(:disabled),.pu-quota-slot .quota-actions>button:hover:not(:disabled){border-color:var(--pu-action-hover);background:var(--pu-action-hover);color:#fff}.pu-button:disabled{opacity:.45;cursor:not-allowed}.pu-state{min-height:180px;color:var(--pu-secondary);text-align:center;align-content:center;place-items:center;gap:10px;padding:24px;display:grid}.pu-state p{margin:0}.pu-state--error,.pu-state--denied{color:var(--pu-danger)}.pu-inline-error{color:var(--pu-danger);background:var(--pu-danger-bg);border-top:1px solid #f1d6d2;padding:7px 14px;font-size:12px}.pu-skeleton{background:linear-gradient(90deg,#eceef0 25%,#f6f7f8,#eceef0 75%) 0 0/200% 100%;border-radius:4px;animation:1.3s linear infinite pu-shimmer;display:block}.pu-skeleton-label{width:68%;height:11px}.pu-skeleton-value{width:52%;height:27px;margin-top:9px}.pu-skeleton-row{width:min(100%,140px);height:13px}@keyframes pu-shimmer{to{background-position:-200% 0}}.pu-overlay{z-index:900;-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);background:#17191c73;position:fixed;top:0;right:0;bottom:0;left:0}.pu-drawer{z-index:901;border-left:1px solid var(--pu-border);background:var(--pu-surface);outline:none;grid-template-rows:auto minmax(0,1fr);width:min(520px,100vw - 24px);height:100dvh;display:grid;position:fixed;top:0;right:0;box-shadow:-12px 0 36px #14192029}.pu-drawer-heading{border-bottom:1px solid var(--pu-border);justify-content:space-between;align-items:flex-start;gap:20px;min-height:78px;padding:18px 20px 15px;display:flex}.pu-drawer-title{margin:0;font-size:17px;font-weight:680}.pu-drawer-description{color:var(--pu-secondary);margin:3px 0 0;font-size:12px}.pu-icon-button{border:1px solid var(--pu-border);border-radius:var(--praxis-control-radius,8px);width:34px;height:34px;color:var(--pu-secondary);background:var(--pu-surface);cursor:pointer;flex:0 0 34px;place-items:center;display:grid}.pu-drawer-body{padding:16px 20px 28px;overflow-y:auto}.pu-modal{z-index:901;background:var(--pu-surface);border:1px solid #17191c1f;border-radius:18px;outline:none;flex-direction:column;width:min(560px,100vw - 28px);max-height:min(760px,100dvh - 28px);display:flex;position:fixed;top:50%;left:50%;overflow:hidden;transform:translate(-50%,-50%);box-shadow:0 28px 90px #17191c3d}.pu-modal-heading{border-bottom:1px solid var(--pu-border);background:#f8f9fbb8;flex:none;justify-content:space-between;align-items:flex-start;gap:20px;padding:20px 22px 16px;display:flex}.pu-modal-body{overscroll-behavior:contain;flex:auto;min-height:0;scroll-padding-bottom:84px;overflow-y:auto}.pu-form{gap:16px;padding:20px 22px 0;display:grid}.pu-form label{color:var(--pu-text);gap:6px;font-size:12px;font-weight:620;display:grid}.pu-form input,.pu-form textarea,.pu-policy-toolbar input{box-sizing:border-box;border:1px solid var(--pu-border-strong);min-height:38px;color:var(--pu-text);background:var(--pu-surface);font:inherit;border-radius:6px;padding:8px 10px;font-weight:450}.pu-form textarea{resize:vertical}.pu-form input:focus,.pu-form textarea:focus,.pu-policy-toolbar input:focus{border-color:var(--pu-action);outline:2px solid var(--pu-focus)}@supports (color:color-mix(in lab,red,red)){.pu-form input:focus,.pu-form textarea:focus,.pu-policy-toolbar input:focus{outline:2px solid color-mix(in srgb,var(--pu-focus) 35%,transparent)}}.pu-form input:focus,.pu-form textarea:focus,.pu-policy-toolbar input:focus{outline-offset:1px}.pu-form input:disabled,.pu-form .pu-select:disabled{color:var(--pu-secondary);background:var(--pu-subtle)}.pu-form-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;display:grid}.pu-form-errors{border-left:3px solid var(--pu-danger);color:var(--pu-danger);background:var(--pu-danger);padding:9px 12px}@supports (color:color-mix(in lab,red,red)){.pu-form-errors{background:color-mix(in srgb,var(--pu-danger) 7%,var(--pu-surface))}}.pu-form-errors{font-size:12px}.pu-form-errors:focus{outline:2px solid var(--pu-danger);outline-offset:2px}.pu-form-errors ul{margin:5px 0 0;padding-left:18px}.pu-field-error{color:var(--pu-danger);font-weight:520}.praxis-llm-usage-root [aria-invalid=true],[aria-invalid=true].pu-input,input[aria-invalid=true],textarea[aria-invalid=true]{box-shadow:0 0 0 1px var(--pu-danger);border-color:var(--pu-danger)!important}.pu-modal-actions{z-index:2;border-top:1px solid var(--pu-border);background:var(--pu-surface);flex-wrap:wrap;justify-content:flex-end;gap:8px;margin:12px -22px 0;padding:14px 22px;display:flex;position:sticky;bottom:0}.pu-policy-toolbar{border-bottom:1px solid var(--pu-border);flex-wrap:wrap;align-items:center;gap:8px;padding:12px;display:flex}.pu-policy-toolbar label{flex:280px}.pu-policy-toolbar input{width:100%}.pu-policy-toolbar .pu-select{flex:none;width:auto;min-width:148px}.pu-table th:last-child,.pu-table td:last-child{text-align:right;white-space:nowrap}.pu-row-actions{white-space:nowrap;justify-content:flex-end;align-items:center;gap:6px;display:inline-flex;position:relative}.pu-row-action-btn{border:1px solid var(--pu-border);min-width:0;min-height:28px;color:var(--pu-text);background:var(--pu-surface);font:inherit;white-space:nowrap;cursor:pointer;border-radius:6px;justify-content:center;align-items:center;gap:4px;padding:0 9px;font-size:12px;font-weight:500;line-height:1;transition:background-color .15s,border-color .15s,color .15s;display:inline-flex}.pu-row-action-btn:hover:not(:disabled){background:var(--pu-subtle);color:var(--pu-action);border-color:#2457d659}.pu-row-action-btn:focus-visible{outline:2px solid var(--pu-focus);outline-offset:2px}.pu-row-action-btn:disabled{opacity:.45;cursor:not-allowed}.pu-row-action-btn--primary{color:var(--pu-action);background:var(--pu-action-soft);border-color:#2554ce4d}.pu-row-action-btn--danger{color:var(--pu-danger);background:var(--pu-danger-bg);border-color:#b6362e3d}.pu-row-action-btn--danger:hover:not(:disabled){color:var(--pu-danger);background:#b6362e24;border-color:#b6362e73}.pu-row-action-btn--icon{min-width:28px;padding:0 6px}.pu-row-actions-menu{max-height:var(--radix-dropdown-menu-content-available-height);z-index:160;background:var(--pu-surface);border:1px solid #17191c1f;border-radius:8px;gap:2px;min-width:132px;padding:4px;display:grid;overflow-y:auto;box-shadow:0 10px 28px #17191c24}.pu-row-actions-item{width:100%;min-width:0;min-height:30px;color:var(--pu-text);font:inherit;text-align:left;white-space:nowrap;cursor:pointer;background:0 0;border:0;border-radius:6px;align-items:center;padding:0 10px;font-size:12px;font-weight:500;display:flex}.pu-row-actions-item[data-highlighted]{background:var(--pu-subtle);color:var(--pu-action);outline:none}.pu-row-actions-item[data-disabled]{opacity:.45;cursor:not-allowed}.pu-row-actions-item--danger{color:var(--pu-danger)}.pu-row-actions-item--danger[data-highlighted]{background:var(--pu-danger-bg);color:var(--pu-danger)}.pu-notice{border:1px solid var(--pu-success);margin-bottom:14px}@supports (color:color-mix(in lab,red,red)){.pu-notice{border:1px solid color-mix(in srgb,var(--pu-success) 35%,var(--pu-border))}}.pu-notice{color:var(--pu-success);background:var(--pu-success);border-radius:7px;padding:10px 12px}@supports (color:color-mix(in lab,red,red)){.pu-notice{background:color-mix(in srgb,var(--pu-success) 6%,var(--pu-surface))}}.pu-notice{font-size:12px}.pu-context-row{border:1px solid var(--pu-border);color:var(--pu-secondary);background:var(--pu-subtle);border-radius:7px;gap:5px;padding:10px 12px;font-size:12px;display:grid}.pu-context-row code{color:var(--pu-text)}.pu-sr-only{clip:rect(0,0,0,0);white-space:nowrap;clip-path:inset(50%);width:1px;height:1px;position:absolute;overflow:hidden}.pu-detail-list{border:1px solid var(--pu-border);border-radius:8px;margin:0;display:grid;overflow:hidden}.pu-detail-list>div{border-bottom:1px solid var(--pu-border);grid-template-columns:minmax(128px,.42fr) minmax(0,1fr);gap:14px;padding:10px 12px;display:grid}.pu-detail-list>div:last-child{border-bottom:0}.pu-detail-list dt{color:var(--pu-secondary);font-size:12px}.pu-detail-list dd{overflow-wrap:anywhere;min-width:0;color:var(--pu-text);font-variant-numeric:tabular-nums;margin:0;font-family:SFMono-Regular,Cascadia Code,ui-monospace,monospace;font-size:12px}.pu-table th{white-space:normal;letter-spacing:normal;background:var(--praxis-subtle,#f7f9fc);font-size:13px;font-weight:600}.pu-modal,.pu-drawer{overflow-wrap:anywhere;overscroll-behavior:contain}.pu-modal-actions{flex-wrap:wrap}.pu-summary-warning{grid-column:1/-1}.pu-summary-item strong{min-width:0}@media(max-width:1120px){.pu-page{padding:20px 18px}.pu-summary-item{padding:12px}.pu-summary-item strong{font-size:18px}}@media(max-width:899px){.pu-page{padding:18px 14px}.pu-page-header{flex-wrap:wrap;gap:12px;margin-bottom:16px}.pu-page-header h1{letter-spacing:-.012em;margin:0 0 4px;font-size:22px;font-weight:650;line-height:32px}.pu-page-header>div{flex:220px}.pu-page-description{font-size:14px;line-height:22px}.pu-usage-header>.pu-usage-actions{flex-basis:100%;justify-content:flex-start}.pu-button,.pu-select{min-height:44px}.pu-summary,.pu-summary[data-scope=own]{grid-template-columns:repeat(2,minmax(0,1fr))}.pu-summary-item{min-height:74px;padding:10px 12px}.pu-summary-item:nth-child(2n),.pu-summary-item:last-of-type{border-right:0}.pu-summary-item:nth-child(n+3){border-top:1px solid var(--pu-border)}.pu-summary-item:nth-child(5){grid-column:1/-1;justify-content:space-between;align-items:center;gap:12px;min-height:52px;display:flex}.pu-detail-list>div{grid-template-columns:minmax(0,36%) minmax(0,1fr)}.pu-drawer{width:calc(100vw - 12px)}.pu-policy-toolbar{grid-template-columns:repeat(2,minmax(0,1fr));display:grid}.pu-policy-toolbar label{grid-column:1/-1;min-width:0}.pu-policy-toolbar .pu-select{width:100%;min-width:0}.pu-policy-toolbar .pu-button:only-of-type{grid-column:1/-1}.pu-form,.pu-drawer-heading,.pu-modal-heading{padding:16px}.pu-form-grid{grid-template-columns:1fr}}@media(prefers-reduced-motion:reduce){.pu-skeleton{animation:none}}@container not (min-width:640px){.pu-usage-table .pu-primary-cell :is(strong,small){white-space:normal;overflow-wrap:anywhere}}.pu-summary-item{align-content:start;gap:3px}.pu-summary-item>span{font-size:13px;font-weight:500}.pu-summary-item strong{letter-spacing:-.012em;font-weight:650;line-height:1.25}.pu-summary-item:first-child strong{color:var(--pu-action)}.pu-summary-item small{color:var(--pu-secondary);text-wrap:pretty;font-size:12px;line-height:18px}.pu-table tbody tr:focus-visible{outline-offset:-2px}@container (min-width:640px){.pu-usage-table :is([data-column=tokens],[data-column=charge],[data-column=delta],[data-column=balance]){text-align:right}.pu-usage-table td:is([data-column=charge],[data-column=balance]){font-weight:600}}@media(max-width:700px){.pu-summary-item:nth-child(5){grid-template-columns:1fr auto;display:grid}.pu-summary-item:nth-child(5) small{grid-column:1/-1}}.pu-delta{border:0;min-width:0;margin:0;padding:0}.pu-delta legend{margin-bottom:6px;font-size:13px;font-weight:550}.pu-delta>div{background:var(--praxis-subtle,#f1f4f8);border-radius:9px;grid-template-columns:1fr 1fr;gap:3px;padding:3px;display:grid}.pu-form .pu-delta label{cursor:pointer;border-radius:6px;place-items:center;min-height:36px;font-size:14px;display:grid;position:relative}.pu-form .pu-delta input{opacity:0;width:100%;height:100%;cursor:inherit;margin:0;position:absolute;top:0;right:0;bottom:0;left:0}.pu-delta label:has(:checked){color:var(--praxis-action);background:#fff;box-shadow:0 1px 4px #14274820}.pu-delta label:has(:focus-visible){outline:2px solid var(--praxis-action)}.pu-delta:disabled{opacity:.6}.pu-delta-preview{overflow-wrap:anywhere;justify-content:space-between;gap:8px;font-size:14px;display:flex}.pu-results{gap:16px;display:flex}.pu-results>.pu-workspace{flex:1;min-width:0}.pu-inspector{width:min(45%,var(--praxis-inspector-width,460px));contain:size;overflow-wrap:anywhere;border:1px solid var(--pu-border);border-radius:var(--praxis-panel-radius,12px);background:var(--pu-surface);min-height:0;box-shadow:var(--praxis-panel-shadow);flex-direction:column;flex:none;display:flex;position:relative;overflow:hidden}.pu-inspector .pu-drawer-heading{flex:none;align-items:center;min-height:52px;padding:10px 16px}@media(max-width:1023px){.pu-inspector{z-index:65;border-radius:0;width:min(100vw,480px);position:fixed;inset:0 0 0 auto;box-shadow:-8px 0 28px #17191c1a}.pu-inspector .praxis-inspector-resizer{display:none}}.pu-inspector .praxis-inspector-resizer{z-index:2;cursor:col-resize;background:0 0;width:6px;transition:background-color .15s;position:absolute;top:0;bottom:0;left:0}.pu-inspector .praxis-inspector-resizer:hover,.pu-inspector .praxis-inspector-resizer[data-resizing=true]{background:#2554ce40}.pu-collapse-btn{border:1px solid var(--pu-border);min-height:30px;color:var(--pu-secondary);background:var(--pu-surface);font:inherit;white-space:nowrap;cursor:pointer;border-radius:6px;flex:none;align-items:center;gap:5px;padding:0 10px;font-size:12px;font-weight:500;transition:background-color .15s,border-color .15s,color .15s;display:inline-flex}.pu-collapse-btn:hover{background:var(--pu-subtle);color:var(--pu-action);border-color:#2457d659}.pu-collapse-btn:focus-visible{outline:2px solid var(--pu-focus);outline-offset:2px}.pu-analysis{background:var(--praxis-surface,#fff);border:1px solid #dce3ed;border-radius:12px;margin-bottom:16px;padding:16px;font-size:13px}.pu-analysis input{width:100%}.pu-analysis p,.pu-chart small{color:#52647b}.pu-plot-grid{grid-template-columns:repeat(auto-fit,minmax(min(100%,235px),1fr));gap:20px;display:grid}.pu-chart{gap:4px;display:grid}.pu-chart svg{cursor:crosshair;width:100%}.pu-analysis details{border-bottom:1px solid #e7edf4;padding:6px 0}.pu-analysis summary{cursor:pointer;justify-content:space-between;gap:8px;display:flex}.pu-analysis summary span{white-space:nowrap;text-overflow:ellipsis;overflow:hidden}.pu-export{background:var(--pu-surface,#fff);border:1px solid #d5dee9;border-radius:8px;flex-basis:100%;padding:12px}.pu-export fieldset{border:none;flex-wrap:wrap;align-items:end;gap:10px;padding:0;display:flex}.pu-export legend{margin-bottom:10px;font-size:13px}.pu-export label{gap:4px;font-size:12px;display:grid}.pu-export input{width:150px;color:inherit;background:0 0;border:1px solid #bdc8d4;border-radius:5px;padding:6px}.pu-page .pu-budget-note{color:var(--praxis-secondary);margin:0 0 16px;font-size:13px;line-height:1.7}.pu-page [data-praxis-tabs]{overflow-x:auto}.pu-page [data-praxis-tabs] button[role=tab]{white-space:nowrap;flex-shrink:0}.pu-share{overflow-wrap:anywhere;align-items:center;gap:10px;margin:12px 0;font-size:13px;display:flex}.pu-share progress{min-width:32px;accent-color:var(--praxis-action);flex:1}';
var x = Sp();
const bl = /* @__PURE__ */ xw(x), pa = /* @__PURE__ */ yw({
  __proto__: null,
  default: bl
}, [x]);
var V0 = !!(typeof window < "u" && window.document && window.document.createElement), Aw = Object.defineProperty, Wi = (n, i) => Aw(n, "name", { value: i, configurable: !0 });
function we(n, i, { checkForDefaultPrevented: o = !0 } = {}) {
  return /* @__PURE__ */ Wi(function(c) {
    if (n == null || n(c), o === !1 || !c || !c.defaultPrevented)
      return i == null ? void 0 : i(c);
  }, "handleEvent");
}
Wi(we, "composeEventHandlers");
function Dw(n) {
  var i;
  if (!V0)
    throw new Error("Cannot access window outside of the DOM");
  return ((i = n == null ? void 0 : n.ownerDocument) == null ? void 0 : i.defaultView) ?? window;
}
Wi(Dw, "getOwnerWindow");
function Xf(n) {
  if (!V0)
    throw new Error("Cannot access document outside of the DOM");
  return (n == null ? void 0 : n.ownerDocument) ?? document;
}
Wi(Xf, "getOwnerDocument");
function B0(n, i = !1) {
  const { activeElement: o } = Xf(n);
  if (!(o != null && o.nodeName))
    return null;
  if (q0(o) && o.contentDocument)
    return B0(o.contentDocument.body, i);
  if (i) {
    const r = o.getAttribute("aria-activedescendant");
    if (r) {
      const c = Xf(o).getElementById(r);
      if (c)
        return c;
    }
  }
  return o;
}
Wi(B0, "getActiveElement");
function q0(n) {
  return n.tagName === "IFRAME";
}
Wi(q0, "isFrame");
var Ow = Object.defineProperty, Cp = (n, i) => Ow(n, "name", { value: i, configurable: !0 });
function Qf(n, i) {
  if (typeof n == "function")
    return n(i);
  n != null && (n.current = i);
}
Cp(Qf, "setRef");
function G0(...n) {
  return (i) => {
    let o = !1;
    const r = n.map((c) => {
      const d = Qf(c, i);
      return !o && typeof d == "function" && (o = !0), d;
    });
    if (o)
      return () => {
        for (let c = 0; c < r.length; c++) {
          const d = r[c];
          typeof d == "function" ? d() : Qf(n[c], null);
        }
      };
  };
}
Cp(G0, "composeRefs");
function qe(...n) {
  return x.useCallback(G0(...n), n);
}
Cp(qe, "useComposedRefs");
var jw = Object.defineProperty, wn = (n, i) => jw(n, "name", { value: i, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function Nw(n, i) {
  const o = x.createContext(i);
  o.displayName = n + "Context";
  const r = /* @__PURE__ */ wn((d) => {
    const { children: f, ...p } = d, h = x.useMemo(() => p, Object.values(p));
    return /* @__PURE__ */ g.jsx(o.Provider, { value: h, children: f });
  }, "Provider");
  r.displayName = n + "Provider";
  function c(d, f = {}) {
    const { optional: p = !1 } = f, h = x.useContext(o);
    if (h) return h;
    if (i !== void 0) return i;
    if (!p)
      throw new Error(`\`${d}\` must be used within \`${n}\``);
  }
  return wn(c, "useContext"), [r, c];
}
wn(Nw, "createContext");
// @__NO_SIDE_EFFECTS__
function Un(n, i = []) {
  let o = [];
  function r(d, f) {
    const p = x.createContext(f);
    p.displayName = d + "Context";
    const h = o.length;
    o = [...o, f];
    const y = /* @__PURE__ */ wn((v) => {
      var T;
      const { scope: S, children: w, ..._ } = v, E = ((T = S == null ? void 0 : S[n]) == null ? void 0 : T[h]) || p, R = x.useMemo(() => _, Object.values(_));
      return /* @__PURE__ */ g.jsx(E.Provider, { value: R, children: w });
    }, "Provider");
    y.displayName = d + "Provider";
    function b(v, S, w = {}) {
      var T;
      const { optional: _ = !1 } = w, E = ((T = S == null ? void 0 : S[n]) == null ? void 0 : T[h]) || p, R = x.useContext(E);
      if (R) return R;
      if (f !== void 0) return f;
      if (!_)
        throw new Error(`\`${v}\` must be used within \`${d}\``);
    }
    return wn(b, "useContext"), [y, b];
  }
  wn(r, "createContext");
  const c = /* @__PURE__ */ wn(() => {
    const d = o.map((f) => x.createContext(f));
    return /* @__PURE__ */ wn(function(p) {
      const h = (p == null ? void 0 : p[n]) || d;
      return x.useMemo(
        () => ({ [`__scope${n}`]: { ...p, [n]: h } }),
        [p, h]
      );
    }, "useScope");
  }, "createScope");
  return c.scopeName = n, [r, k0(c, ...i)];
}
wn(Un, "createContextScope");
function k0(...n) {
  const i = n[0];
  if (n.length === 1) return i;
  const o = /* @__PURE__ */ wn(() => {
    const r = n.map((c) => ({
      useScope: c(),
      scopeName: c.scopeName
    }));
    return /* @__PURE__ */ wn(function(d) {
      const f = r.reduce((p, { useScope: h, scopeName: y }) => {
        const v = h(d)[`__scope${y}`];
        return { ...p, ...v };
      }, {});
      return x.useMemo(() => ({ [`__scope${i.scopeName}`]: f }), [f]);
    }, "useComposedScopes");
  }, "createScope");
  return o.scopeName = i.scopeName, o;
}
wn(k0, "composeContextScopes");
var ot = globalThis != null && globalThis.document ? x.useLayoutEffect : () => {
}, zw = Object.defineProperty, Uw = (n, i) => zw(n, "name", { value: i, configurable: !0 }), $y = pa[" useEffectEvent ".trim().toString()], Xy = pa[" useInsertionEffect ".trim().toString()];
function F0(n) {
  if (typeof $y == "function")
    return $y(n);
  const i = x.useRef(() => {
    throw new Error("Cannot call an event handler while rendering.");
  });
  return typeof Xy == "function" ? Xy(() => {
    i.current = n;
  }) : ot(() => {
    i.current = n;
  }), x.useMemo(() => ((...o) => {
    var r;
    return (r = i.current) == null ? void 0 : r.call(i, ...o);
  }), []);
}
Uw(F0, "useEffectEvent");
var Iw = Object.defineProperty, vr = (n, i) => Iw(n, "name", { value: i, configurable: !0 }), Lw = pa[" useInsertionEffect ".trim().toString()] || ot;
function sa({
  prop: n,
  defaultProp: i,
  onChange: o = /* @__PURE__ */ vr(() => {
  }, "onChange"),
  caller: r
}) {
  const [c, d, f] = Y0({
    defaultProp: i,
    onChange: o
  }), p = n !== void 0, h = p ? n : c, y = x.useCallback(
    (b) => {
      var v;
      if (p) {
        const S = $0(b) ? b(n) : b;
        S !== n && ((v = f.current) == null || v.call(f, S));
      } else
        d(b);
    },
    [p, n, d, f]
  );
  return [h, y];
}
vr(sa, "useControllableState");
function Y0({
  defaultProp: n,
  onChange: i
}) {
  const [o, r] = x.useState(n), c = x.useRef(o), d = x.useRef(i);
  return Lw(() => {
    d.current = i;
  }, [i]), x.useEffect(() => {
    var f;
    c.current !== o && ((f = d.current) == null || f.call(d, o), c.current = o);
  }, [o, c]), [o, r, d];
}
vr(Y0, "useUncontrolledState");
function $0(n) {
  return typeof n == "function";
}
vr($0, "isFunction");
var Qy = Symbol("RADIX:SYNC_STATE");
function Hw(n, i, o, r) {
  const { prop: c, defaultProp: d, onChange: f, caller: p } = i, h = c !== void 0, y = F0(f), b = [{ ...o, state: d }];
  r && b.push(r);
  const [v, S] = x.useReducer(
    (R, T) => {
      if (T.type === Qy)
        return { ...R, state: T.state };
      const D = n(R, T);
      return h && !Object.is(D.state, R.state) && y(D.state), D;
    },
    ...b
  ), w = v.state, _ = x.useRef(w);
  x.useEffect(() => {
    _.current !== w && (_.current = w, h || y(w));
  }, [w, _, h]);
  const E = x.useMemo(() => c !== void 0 ? { ...v, state: c } : v, [v, c]);
  return x.useEffect(() => {
    h && !Object.is(c, v.state) && S({ type: Qy, state: c });
  }, [c, v.state, h]), [E, S];
}
vr(Hw, "useControllableStateReducer");
var yr = H0(), Pw = Object.defineProperty, X0 = (n, i) => Pw(n, "name", { value: i, configurable: !0 });
function Vw(n) {
  return !(!n || {}.toString.call(n) !== "[object Function]");
}
X0(Vw, "isFunction");
function Q0(n) {
  return typeof n == "object" && n !== null && "then" in n;
}
X0(Q0, "isPromiseLike");
var Bw = Object.defineProperty, K0 = (n, i) => Bw(n, "name", { value: i, configurable: !0 }), Ky = pa[" use ".trim().toString()], qw = Symbol.for("react.lazy");
function wp(n) {
  return n != null && typeof n == "object" && "$$typeof" in n && n.$$typeof === qw && "_payload" in n && Q0(n._payload);
}
K0(wp, "isLazyComponent");
function Z0(n) {
  let i = n;
  for (; wp(i) && typeof Ky == "function"; )
    i = Ky(i._payload);
  return i;
}
K0(Z0, "useUnwrappedLazy");
var Gw = Object.defineProperty, el = (n, i) => Gw(n, "name", { value: i, configurable: !0 }), Zy = pa[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function Zn(n) {
  const i = x.forwardRef((o, r) => {
    let { children: c, ...d } = o, f = null, p = !1;
    const h = [];
    c = Z0(c), x.Children.forEach(c, (S) => {
      var w;
      if (tx(S)) {
        p = !0;
        const _ = S;
        let E = "child" in _.props ? _.props.child : _.props.children;
        for (; wp(E) && typeof Zy == "function"; )
          E = Zy(E._payload);
        f = Fw(_, E), h.push((w = f == null ? void 0 : f.props) == null ? void 0 : w.children);
      } else
        h.push(S);
    }), f ? f = x.cloneElement(f, void 0, h) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && x.Children.count(c) === 1 && x.isValidElement(c) && (f = c)
    );
    const y = f ? ex(f) : void 0, b = qe(r, y);
    if (!f) {
      if (c || c === 0)
        throw new Error(
          p ? $w(n) : Yw(n)
        );
      return c;
    }
    const v = W0(d, f.props ?? {});
    return f.type !== x.Fragment && (v.ref = r ? b : y), x.cloneElement(f, v);
  });
  return i.displayName = `${n}.Slot`, i;
}
el(Zn, "createSlot");
var J0 = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function kw(n) {
  const i = /* @__PURE__ */ el((o) => "child" in o ? o.children(o.child) : o.children, "Slottable");
  return i.displayName = `${n}.Slottable`, i.__radixId = J0, i;
}
el(kw, "createSlottable");
var Fw = /* @__PURE__ */ el((n, i) => "child" in n.props ? x.isValidElement(i) ? x.cloneElement(i, void 0, n.props.children(i.props.children)) : null : x.isValidElement(i) ? i : null, "getSlottableElementFromSlottable");
function W0(n, i) {
  const o = { ...i };
  for (const r in i) {
    const c = n[r], d = i[r];
    /^on[A-Z]/.test(r) ? c && d ? o[r] = (...p) => {
      const h = d(...p);
      return c(...p), h;
    } : c && (o[r] = c) : r === "style" ? o[r] = { ...c, ...d } : r === "className" ? o[r] = [c, d].filter(Boolean).join(" ") : r === "aria-describedby" && (o[r] = nx(d, c));
  }
  return { ...n, ...o };
}
el(W0, "mergeProps");
function ex(n) {
  var r, c;
  let i = (r = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : r.get, o = i && "isReactWarning" in i && i.isReactWarning;
  return o ? n.ref : (i = (c = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : c.get, o = i && "isReactWarning" in i && i.isReactWarning, o ? n.props.ref : n.props.ref || n.ref);
}
el(ex, "getElementRef");
function tx(n) {
  return x.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === J0;
}
el(tx, "isSlottable");
function nx(...n) {
  const i = /* @__PURE__ */ new Set();
  for (const o of n)
    if (typeof o == "string")
      for (const r of String(o).trim().split(/\s+/))
        r && i.add(r);
  return i.size > 0 ? Array.from(i).join(" ") : void 0;
}
el(nx, "concatAriaDescribedby");
var Yw = /* @__PURE__ */ el((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), $w = /* @__PURE__ */ el((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), Xw = Object.defineProperty, Qw = (n, i) => Xw(n, "name", { value: i, configurable: !0 }), Kw = [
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
], et = Kw.reduce((n, i) => {
  const o = /* @__PURE__ */ Zn(`Primitive.${i}`), r = x.forwardRef((c, d) => {
    const { asChild: f, ...p } = c, h = f ? o : i;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ g.jsx(h, { ...p, ref: d });
  });
  return r.displayName = `Primitive.${i}`, { ...n, [i]: r };
}, {});
function _p(n, i) {
  n && yr.flushSync(() => n.dispatchEvent(i));
}
Qw(_p, "dispatchDiscreteCustomEvent");
var Zw = Object.defineProperty, ht = (n, i) => Zw(n, "name", { value: i, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function Cs(n) {
  const i = n + "CollectionProvider", [o, r] = /* @__PURE__ */ Un(i), [c, d] = o(
    i,
    { collectionRef: { current: null }, itemMap: /* @__PURE__ */ new Map() }
  ), f = /* @__PURE__ */ ht((E) => {
    const { scope: R, children: T } = E, D = x.useRef(null), O = x.useRef(/* @__PURE__ */ new Map()).current;
    return /* @__PURE__ */ g.jsx(c, { scope: R, itemMap: O, collectionRef: D, children: T });
  }, "CollectionProvider");
  f.displayName = i;
  const p = n + "CollectionSlot", h = /* @__PURE__ */ Zn(p), y = x.forwardRef(
    (E, R) => {
      const { scope: T, children: D } = E, O = d(p, T), z = qe(R, O.collectionRef);
      return /* @__PURE__ */ g.jsx(h, { ref: z, children: D });
    }
  );
  y.displayName = p;
  const b = n + "CollectionItemSlot", v = "data-radix-collection-item", S = /* @__PURE__ */ Zn(b), w = x.forwardRef(
    (E, R) => {
      const { scope: T, children: D, ...O } = E, z = x.useRef(null), A = qe(R, z), U = d(b, T);
      return x.useEffect(() => (U.itemMap.set(z, { ref: z, ...O }), () => void U.itemMap.delete(z))), /* @__PURE__ */ g.jsx(S, { [v]: "", ref: A, children: D });
    }
  );
  w.displayName = b;
  function _(E) {
    const R = d(n + "CollectionConsumer", E);
    return x.useCallback(() => {
      const D = R.collectionRef.current;
      if (!D) return [];
      const O = Array.from(D.querySelectorAll(`[${v}]`));
      return Array.from(R.itemMap.values()).sort(
        (U, I) => O.indexOf(U.ref.current) - O.indexOf(I.ref.current)
      );
    }, [R.collectionRef, R.itemMap]);
  }
  return ht(_, "useCollection"), [
    { Provider: f, Slot: y, ItemSlot: w },
    _,
    r
  ];
}
ht(Cs, "createCollection");
var Jy = /* @__PURE__ */ new WeakMap(), ut, un, Zu = (un = class extends Map {
  constructor(o) {
    super(o);
    Iy(this, ut);
    xf(this, ut, [...super.keys()]), Jy.set(this, !0);
  }
  set(o, r) {
    return Jy.get(this) && !this.has(o) && Mt(this, ut).push(o), super.set(o, r), this;
  }
  /**
   * Sets a key-value pair so that it ends up at the given index.
   * - Existing keys are moved
   * - Negative indices count from the end of the resulting dictionary, so
   *   inserting at -1 makes the item the last one, -2 the second to last, etc.
   * - Out-of-range indices are clamped
   */
  insert(o, r, c) {
    const d = this.has(r), f = d ? this.size : this.size + 1, p = Ep(o), h = p >= 0 ? Math.min(p, f - 1) : Math.max(f + p, 0);
    if (d ? Mt(this, ut).indexOf(r) === h : h === this.size)
      return this.set(r, c), this;
    const y = Mt(this, ut).filter((v) => v !== r);
    y.splice(h, 0, r);
    const b = y.map((v) => [
      v,
      v === r ? c : this.get(v)
    ]);
    this.clear();
    for (const [v, S] of b)
      this.set(v, S);
    return this;
  }
  with(o, r, c) {
    const d = new un(this);
    return d.insert(o, r, c), d;
  }
  before(o) {
    const r = Mt(this, ut).indexOf(o) - 1;
    if (!(r < 0))
      return this.entryAt(r);
  }
  /**
   * Sets a new key-value pair at the position before the given key.
   */
  setBefore(o, r, c) {
    const d = Mt(this, ut).indexOf(o);
    if (d === -1)
      return this;
    const f = Mt(this, ut).indexOf(r), p = f !== -1 && f < d ? d - 1 : d;
    return this.insert(p, r, c);
  }
  after(o) {
    let r = Mt(this, ut).indexOf(o);
    if (r = r === -1 || r === this.size - 1 ? -1 : r + 1, r !== -1)
      return this.entryAt(r);
  }
  /**
   * Sets a new key-value pair at the position after the given key.
   */
  setAfter(o, r, c) {
    const d = Mt(this, ut).indexOf(o);
    if (d === -1)
      return this;
    const f = Mt(this, ut).indexOf(r), p = f !== -1 && f <= d ? d : d + 1;
    return this.insert(p, r, c);
  }
  first() {
    return this.entryAt(0);
  }
  last() {
    return this.entryAt(-1);
  }
  clear() {
    return xf(this, ut, []), super.clear();
  }
  delete(o) {
    const r = super.delete(o);
    return r && Mt(this, ut).splice(Mt(this, ut).indexOf(o), 1), r;
  }
  deleteAt(o) {
    const r = this.keyAt(o);
    return r !== void 0 ? this.delete(r) : !1;
  }
  at(o) {
    const r = rs(Mt(this, ut), o);
    if (r !== void 0)
      return this.get(r);
  }
  entryAt(o) {
    const r = rs(Mt(this, ut), o);
    if (r !== void 0)
      return [r, this.get(r)];
  }
  indexOf(o) {
    return Mt(this, ut).indexOf(o);
  }
  keyAt(o) {
    return rs(Mt(this, ut), o);
  }
  from(o, r) {
    const c = this.indexOf(o);
    if (c === -1)
      return;
    let d = c + r;
    return d < 0 && (d = 0), d >= this.size && (d = this.size - 1), this.at(d);
  }
  keyFrom(o, r) {
    const c = this.indexOf(o);
    if (c === -1)
      return;
    let d = c + r;
    return d < 0 && (d = 0), d >= this.size && (d = this.size - 1), this.keyAt(d);
  }
  find(o, r) {
    let c = 0;
    for (const d of this) {
      if (Reflect.apply(o, r, [d, c, this]))
        return d;
      c++;
    }
  }
  findIndex(o, r) {
    let c = 0;
    for (const d of this) {
      if (Reflect.apply(o, r, [d, c, this]))
        return c;
      c++;
    }
    return -1;
  }
  filter(o, r) {
    const c = [];
    let d = 0;
    for (const f of this)
      Reflect.apply(o, r, [f, d, this]) && c.push(f), d++;
    return new un(c);
  }
  map(o, r) {
    const c = [];
    let d = 0;
    for (const f of this)
      c.push([f[0], Reflect.apply(o, r, [f, d, this])]), d++;
    return new un(c);
  }
  reduce(...o) {
    const [r, c] = o, d = o.length > 1;
    if (!d && this.size === 0)
      throw new TypeError("Reduce of empty OrderedDict with no initial value");
    let f = 0, p = c;
    for (const h of this)
      f === 0 && !d ? p = h : p = Reflect.apply(r, this, [p, h, f, this]), f++;
    return p;
  }
  reduceRight(...o) {
    const [r, c] = o, d = o.length > 1;
    if (!d && this.size === 0)
      throw new TypeError("Reduce of empty OrderedDict with no initial value");
    let f = c;
    for (let p = this.size - 1; p >= 0; p--) {
      const h = this.entryAt(p);
      p === this.size - 1 && !d ? f = h : f = Reflect.apply(r, this, [f, h, p, this]);
    }
    return f;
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
    for (const [c, d] of r)
      this.set(c, d);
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
    return new un(r);
  }
  toReversed() {
    const o = new un();
    for (let r = this.size - 1; r >= 0; r--) {
      const c = this.keyAt(r), d = this.get(c);
      o.set(c, d);
    }
    return o;
  }
  toSpliced(...o) {
    const r = [...this.entries()];
    return r.splice(...o), new un(r);
  }
  slice(o, r) {
    const c = new un();
    for (const d of Mt(this, ut).slice(o, r))
      c.set(d, this.get(d));
    return c;
  }
  every(o, r) {
    let c = 0;
    for (const d of this) {
      if (!Reflect.apply(o, r, [d, c, this]))
        return !1;
      c++;
    }
    return !0;
  }
  some(o, r) {
    let c = 0;
    for (const d of this) {
      if (Reflect.apply(o, r, [d, c, this]))
        return !0;
      c++;
    }
    return !1;
  }
}, ut = new WeakMap(), ht(un, "OrderedDict"), un);
function rs(n, i) {
  if ("at" in Array.prototype)
    return Array.prototype.at.call(n, i);
  const o = lx(n, i);
  return o === -1 ? void 0 : n[o];
}
ht(rs, "at");
function lx(n, i) {
  const o = n.length, r = Ep(i), c = r >= 0 ? r : o + r;
  return c < 0 || c >= o ? -1 : c;
}
ht(lx, "toSafeIndex");
function Ep(n) {
  return n !== n || n === 0 ? 0 : Math.trunc(n);
}
ht(Ep, "toSafeInteger");
// @__NO_SIDE_EFFECTS__
function Jw(n) {
  const i = n + "CollectionProvider", [o, r] = /* @__PURE__ */ Un(i), [c, d] = o(i);
  c.displayName = n + "CollectionStableContextProvider";
  const [f, p] = o(i);
  f.displayName = n + "CollectionStatefulContextProvider";
  const h = /* @__PURE__ */ ht(({ state: U, ...I }) => U ? /* @__PURE__ */ g.jsx(b, { ...I, state: U }) : /* @__PURE__ */ g.jsx(y, { ...I }), "CollectionProvider");
  h.displayName = i;
  const y = /* @__PURE__ */ ht((U) => {
    const I = D();
    return /* @__PURE__ */ g.jsx(b, { ...U, state: I });
  }, "CollectionInit");
  y.displayName = n + "CollectionInit";
  const b = /* @__PURE__ */ ht((U) => {
    const { scope: I, children: G, state: Z } = U, le = x.useRef(null), [ie, oe] = x.useState(
      null
    ), fe = qe(le, oe), [me, ye] = Z, F = x.useRef(
      new Zu()
    ), te = x.useCallback(() => {
      const J = F.current;
      return ox(J) || J.sort(us), J;
    }, []);
    return x.useEffect(() => {
      if (!ie)
        return;
      const J = rx(() => {
        ye((de) => {
          const ne = de.toSorted(us);
          return ne.some(([je], ke) => de.keyAt(ke) !== je) ? ne : de;
        });
      });
      return J.observe(ie, {
        childList: !0,
        subtree: !0
      }), () => {
        J.disconnect();
      };
    }, [ie, ye]), /* @__PURE__ */ g.jsx(
      c,
      {
        scope: I,
        collectionElementRef: fe,
        collectionElementRefObject: le,
        getCollection: te,
        setCollection: ye,
        registryRef: F,
        children: /* @__PURE__ */ g.jsx(
          f,
          {
            scope: I,
            collectionElement: ie,
            collection: me,
            children: G
          }
        )
      }
    );
  }, "CollectionProviderImpl");
  b.displayName = n + "CollectionProviderImpl";
  const v = n + "CollectionSlot", S = /* @__PURE__ */ Zn(v), w = x.forwardRef(
    (U, I) => {
      const { scope: G, children: Z } = U, le = d(v, G), ie = qe(I, le.collectionElementRef);
      return /* @__PURE__ */ g.jsx(S, { ref: ie, children: Z });
    }
  );
  w.displayName = v;
  const _ = n + "CollectionItemSlot", E = "data-radix-collection-item", R = /* @__PURE__ */ Zn(_), T = x.forwardRef(
    (U, I) => {
      const { scope: G, children: Z, ...le } = U, ie = x.useRef(null), oe = d(_, G), { setCollection: fe, registryRef: me } = oe, ye = x.useRef(le);
      ax(ye.current, le) || (ye.current = le);
      const F = ye.current, te = x.useCallback(
        (ne) => {
          const _e = me.current;
          ne ? _e.set(ne, {
            ...ye.current,
            element: ne
          }) : ie.current && _e.delete(ie.current);
        },
        [me]
      ), J = qe(I, te, ie);
      ot(() => {
        const ne = ie.current, _e = me.current;
        ne && _e.has(ne) && _e.set(ne, { ...F, element: ne });
      }, [F, me]);
      const de = x.useRef(null);
      return x.useEffect(() => {
        const ne = ie.current, _e = de.current;
        ((_e == null ? void 0 : _e.element) ?? null) === ne && (!ne || (_e == null ? void 0 : _e.itemData) === F) || (de.current = ne ? { element: ne, itemData: F } : null, fe((je) => {
          const ke = new Zu(je);
          return _e && _e.element !== ne && ke.delete(_e.element), ne && ke.set(ne, { ...F, element: ne }), ke.sort(us);
        }));
      }), x.useEffect(() => () => {
        const ne = de.current;
        de.current = null, ne && fe((_e) => {
          if (!_e.has(ne.element))
            return _e;
          const je = new Zu(_e);
          return je.delete(ne.element), je;
        });
      }, [fe]), /* @__PURE__ */ g.jsx(R, { [E]: "", ref: J, children: Z });
    }
  );
  T.displayName = _;
  function D() {
    return x.useState(new Zu());
  }
  ht(D, "useInitCollection");
  function O(U) {
    const { collection: I } = p(n + "CollectionConsumer", U);
    return I;
  }
  ht(O, "useCollection");
  function z(U) {
    const { getCollection: I } = d(n + "CollectionConsumer", U);
    return I;
  }
  return ht(z, "useGetCollection"), [
    { Provider: h, Slot: w, ItemSlot: T },
    {
      createCollectionScope: r,
      useCollection: O,
      useGetCollection: z,
      useInitCollection: D
    }
  ];
}
ht(Jw, "createCollection");
function ax(n, i) {
  if (n === i) return !0;
  if (typeof n != "object" || typeof i != "object" || n == null || i == null) return !1;
  const o = Object.keys(n), r = Object.keys(i);
  if (o.length !== r.length) return !1;
  for (const c of o)
    if (!Object.prototype.hasOwnProperty.call(i, c) || n[c] !== i[c]) return !1;
  return !0;
}
ht(ax, "shallowEqual");
function ix(n, i) {
  return !!(i.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_PRECEDING);
}
ht(ix, "isElementPreceding");
function ox(n) {
  let i;
  for (const o of n.keys()) {
    if (i) {
      const r = i.compareDocumentPosition(o);
      if (!(r & Node.DOCUMENT_POSITION_DISCONNECTED) && r & Node.DOCUMENT_POSITION_PRECEDING)
        return !1;
    }
    i = o;
  }
  return !0;
}
ht(ox, "isInDocumentOrder");
function us(n, i) {
  return !n[1].element || !i[1].element ? 0 : ix(n[1].element, i[1].element) ? -1 : 1;
}
ht(us, "sortByDocumentPosition");
function rx(n) {
  return new MutationObserver((o) => {
    for (const r of o)
      if (r.type === "childList") {
        n();
        return;
      }
  });
}
ht(rx, "getChildListObserver");
var Ww = Object.defineProperty, e_ = (n, i) => Ww(n, "name", { value: i, configurable: !0 }), t_ = {
  LTR: "ltr"
}, n_ = x.createContext(void 0);
function ws(n) {
  const i = x.useContext(n_);
  return n || i || t_.LTR;
}
e_(ws, "useDirection");
var l_ = Object.defineProperty, a_ = (n, i) => l_(n, "name", { value: i, configurable: !0 }), Wy = pa[" useInsertionEffect ".trim().toString()];
function Rn(n) {
  const i = x.useRef(n);
  return typeof Wy == "function" ? Wy(() => {
    i.current = n;
  }) : ot(() => {
    i.current = n;
  }), x.useMemo(() => ((...o) => {
    var r;
    return (r = i.current) == null ? void 0 : r.call(i, ...o);
  }), []);
}
a_(Rn, "useCallbackRef");
var i_ = Object.defineProperty, mt = (n, i) => i_(n, "name", { value: i, configurable: !0 }), Kf = "dismissableLayer.update", o_ = "dismissableLayer.pointerDownOutside", r_ = "dismissableLayer.focusOutside", e0, ux = x.createContext({
  layers: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set(),
  // Outside elements that belong to a layer's own dismiss affordance (eg, a
  // dialog overlay). Pressing them should dismiss the layer regardless of
  // whether or not they stop propagation.
  //
  // See https://github.com/radix-ui/primitives/issues/3346
  dismissableSurfaces: /* @__PURE__ */ new Set()
}), _s = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ mt(function(i, o) {
    const {
      disableOutsidePointerEvents: r = !1,
      deferPointerDownOutside: c = !1,
      onEscapeKeyDown: d,
      onPointerDownOutside: f,
      onFocusOutside: p,
      onInteractOutside: h,
      onDismiss: y,
      ...b
    } = i, v = x.useContext(ux), [S, w] = x.useState(null), _ = (S == null ? void 0 : S.ownerDocument) ?? (globalThis == null ? void 0 : globalThis.document), [, E] = x.useState({}), R = qe(o, w), T = Array.from(v.layers), [D] = [
      ...v.layersWithOutsidePointerEventsDisabled
    ].slice(-1), O = D ? T.indexOf(D) : -1, z = S ? T.indexOf(S) : -1, A = v.layersWithOutsidePointerEventsDisabled.size > 0 || r, U = z >= O, I = x.useRef(!1), G = cx(
      (oe) => {
        f == null || f(oe), h == null || h(oe), oe.defaultPrevented || y == null || y();
      },
      {
        ownerDocument: _,
        deferPointerDownOutside: c,
        isDeferredPointerDownOutsideRef: I,
        dismissableSurfaces: v.dismissableSurfaces,
        shouldHandlePointerDownOutside: x.useCallback(
          (oe) => {
            if (!(oe instanceof Node))
              return !1;
            const fe = [...v.branches].some(
              (me) => me.contains(oe)
            );
            return U && !fe;
          },
          [v.branches, U]
        )
      }
    ), Z = dx((oe) => {
      if (c && I.current)
        return;
      const fe = oe.target;
      [...v.branches].some((ye) => ye.contains(fe)) || (p == null || p(oe), h == null || h(oe), oe.defaultPrevented || y == null || y());
    }, _), le = S ? z === T.length - 1 : !1, ie = Rn((oe) => {
      oe.key === "Escape" && (oe.isComposing || oe.keyCode === 229 || (d == null || d(oe), !oe.defaultPrevented && y && (oe.preventDefault(), y())));
    });
    return x.useEffect(() => {
      if (le)
        return _.addEventListener("keydown", ie, { capture: !0 }), () => _.removeEventListener("keydown", ie, { capture: !0 });
    }, [_, le, ie]), x.useEffect(() => {
      if (S)
        return r && (v.layersWithOutsidePointerEventsDisabled.size === 0 && (e0 = _.body.style.pointerEvents, _.body.style.pointerEvents = "none"), v.layersWithOutsidePointerEventsDisabled.add(S)), v.layers.add(S), Zf(), () => {
          r && (v.layersWithOutsidePointerEventsDisabled.delete(S), v.layersWithOutsidePointerEventsDisabled.size === 0 && (_.body.style.pointerEvents = e0));
        };
    }, [S, _, r, v]), x.useEffect(() => () => {
      S && (v.layers.delete(S), v.layersWithOutsidePointerEventsDisabled.delete(S), Zf());
    }, [S, v]), x.useEffect(() => {
      const oe = /* @__PURE__ */ mt(() => E({}), "handleUpdate");
      return document.addEventListener(Kf, oe), () => document.removeEventListener(Kf, oe);
    }, []), /* @__PURE__ */ g.jsx(
      et.div,
      {
        ...b,
        ref: R,
        style: {
          pointerEvents: A ? U ? "auto" : "none" : void 0,
          ...i.style
        },
        onFocusCapture: we(i.onFocusCapture, Z.onFocusCapture),
        onBlurCapture: we(i.onBlurCapture, Z.onBlurCapture),
        onPointerDownCapture: we(
          i.onPointerDownCapture,
          G.onPointerDownCapture
        )
      }
    );
  }, "DismissableLayer")
), t0 = /* @__PURE__ */ mt(() => {
}, "NOOP_CLICK_LISTENER_FOR_IOS_SAFARI_TAPS");
function sx() {
  const n = x.useContext(ux), [i, o] = x.useState(null);
  return x.useEffect(() => {
    if (i)
      return n.dismissableSurfaces.add(i), i.addEventListener("click", t0), () => {
        n.dismissableSurfaces.delete(i), i.removeEventListener("click", t0);
      };
  }, [i, n.dismissableSurfaces]), o;
}
mt(sx, "useDismissableLayerSurface");
var u_ = /* @__PURE__ */ mt(() => !0, "IS_TRUE");
function cx(n, i) {
  const {
    ownerDocument: o = globalThis == null ? void 0 : globalThis.document,
    deferPointerDownOutside: r = !1,
    isDeferredPointerDownOutsideRef: c,
    dismissableSurfaces: d,
    shouldHandlePointerDownOutside: f = u_
  } = i, p = Rn(n), h = x.useRef(!1), y = x.useRef(!1), b = x.useRef(/* @__PURE__ */ new Map()), v = x.useRef((S) => {
  });
  return x.useEffect(() => {
    let S = !0;
    const w = /* @__PURE__ */ new Set();
    function _() {
      y.current = !1, c.current = !1, b.current.clear();
    }
    mt(_, "resetOutsideInteraction");
    function E() {
      return Array.from(b.current.values()).some(Boolean);
    }
    mt(E, "isOutsideInteractionIntercepted");
    function R(A) {
      if (!y.current)
        return;
      const U = A.target;
      if (U instanceof Node && [...d].some((G) => G.contains(U)) || b.current.set(A.type, !0), A.type === "click") {
        const G = window.setTimeout(() => {
          w.delete(G), y.current && v.current(A);
        }, 0);
        w.add(G);
      }
    }
    mt(R, "handleInteractionCapture");
    function T(A) {
      y.current && b.current.set(A.type, !1);
    }
    mt(T, "handleInteractionBubble");
    const D = /* @__PURE__ */ mt((A) => {
      if (A.target && !h.current) {
        let U = function() {
          o.removeEventListener("click", v.current);
          const G = E();
          _(), G || Rp(
            o_,
            p,
            I,
            { discrete: !0 }
          );
        };
        if (mt(U, "handleAndDispatchPointerDownOutsideEvent"), !f(A.target)) {
          o.removeEventListener("click", v.current), _(), h.current = !1;
          return;
        }
        const I = { originalEvent: A };
        y.current = !0, c.current = r && A.button === 0, b.current.clear(), !r || A.button !== 0 ? U() : (o.removeEventListener("click", v.current), v.current = (G) => {
          if (G.isTrusted) {
            U();
            return;
          }
          queueMicrotask(() => {
            S && y.current && U();
          });
        }, o.addEventListener("click", v.current, { once: !0 }));
      } else
        o.removeEventListener("click", v.current), _();
      h.current = !1;
    }, "handlePointerDown"), O = [
      "pointerup",
      "mousedown",
      "mouseup",
      "touchstart",
      "touchend",
      "click"
    ];
    for (const A of O)
      o.addEventListener(A, R, !0), o.addEventListener(A, T);
    const z = window.setTimeout(() => {
      w.delete(z), o.addEventListener("pointerdown", D);
    }, 0);
    return w.add(z), () => {
      S = !1, _();
      for (const A of w)
        window.clearTimeout(A);
      o.removeEventListener("pointerdown", D), o.removeEventListener("click", v.current);
      for (const A of O)
        o.removeEventListener(A, R, !0), o.removeEventListener(A, T);
    };
  }, [
    o,
    p,
    r,
    c,
    d,
    f
  ]), {
    // ensures we check React component tree (not just DOM tree)
    onPointerDownCapture: /* @__PURE__ */ mt(() => h.current = !0, "onPointerDownCapture")
  };
}
mt(cx, "usePointerDownOutside");
function dx(n, i = globalThis == null ? void 0 : globalThis.document) {
  const o = Rn(n), r = x.useRef(!1);
  return x.useEffect(() => {
    const c = /* @__PURE__ */ mt((d) => {
      d.target && !r.current && Rp(r_, o, { originalEvent: d }, {
        discrete: !1
      });
    }, "handleFocus");
    return i.addEventListener("focusin", c), () => i.removeEventListener("focusin", c);
  }, [i, o]), {
    onFocusCapture: /* @__PURE__ */ mt(() => r.current = !0, "onFocusCapture"),
    onBlurCapture: /* @__PURE__ */ mt(() => r.current = !1, "onBlurCapture")
  };
}
mt(dx, "useFocusOutside");
function Zf() {
  const n = new CustomEvent(Kf);
  document.dispatchEvent(n);
}
mt(Zf, "dispatchUpdate");
function Rp(n, i, o, { discrete: r }) {
  const c = o.originalEvent.target, d = new CustomEvent(n, { bubbles: !1, cancelable: !0, detail: o });
  i && c.addEventListener(n, i, { once: !0 }), r ? _p(c, d) : c.dispatchEvent(d);
}
mt(Rp, "handleAndDispatchCustomEvent");
var s_ = Object.defineProperty, Tp = (n, i) => s_(n, "name", { value: i, configurable: !0 }), Ju = 0, Xn = null;
function c_(n) {
  return eo(), n.children;
}
Tp(c_, "FocusGuards");
function eo() {
  x.useEffect(() => {
    Xn || (Xn = { start: Jf(), end: Jf() });
    const { start: n, end: i } = Xn;
    return document.body.firstElementChild !== n && document.body.insertAdjacentElement("afterbegin", n), document.body.lastElementChild !== i && document.body.insertAdjacentElement("beforeend", i), Ju++, () => {
      Ju === 1 && (Xn == null || Xn.start.remove(), Xn == null || Xn.end.remove(), Xn = null), Ju = Math.max(0, Ju - 1);
    };
  }, []);
}
Tp(eo, "useFocusGuards");
function Jf() {
  const n = document.createElement("span");
  return n.setAttribute("data-radix-focus-guard", ""), n.tabIndex = 0, n.style.outline = "none", n.style.opacity = "0", n.style.position = "fixed", n.style.pointerEvents = "none", n;
}
Tp(Jf, "createFocusGuard");
var d_ = Object.defineProperty, pt = (n, i) => d_(n, "name", { value: i, configurable: !0 }), Rf = "focusScope.autoFocusOnMount", Tf = "focusScope.autoFocusOnUnmount", n0 = { bubbles: !1, cancelable: !0 }, Es = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ pt(function(i, o) {
    const {
      loop: r = !1,
      trapped: c = !1,
      branches: d,
      onMountAutoFocus: f,
      onUnmountAutoFocus: p,
      ...h
    } = i, [y, b] = x.useState(null), v = Rn(f), S = Rn(p), w = x.useRef(null), _ = qe(o, b), E = x.useRef(d);
    x.useEffect(() => {
      E.current = d;
    });
    const R = x.useCallback(
      (O) => {
        if (!O)
          return !1;
        if (y != null && y.contains(O))
          return !0;
        const z = E.current;
        return z ? z.some((A) => A.contains(O)) : !1;
      },
      [y]
    ), T = x.useRef({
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
      function O(I) {
        if (T.paused || !y)
          return;
        const G = I.target;
        R(G) ? w.current = G : yl(w.current, { select: !0 });
      }
      pt(O, "handleFocusIn");
      function z(I) {
        if (T.paused || !y)
          return;
        const G = I.relatedTarget;
        G !== null && (R(G) || yl(w.current, { select: !0 }));
      }
      pt(z, "handleFocusOut");
      function A(I) {
        if (document.activeElement === document.body && !R(w.current)) {
          for (const Z of I)
            if (Z.removedNodes.length > 0) {
              yl(y);
              return;
            }
        }
      }
      pt(A, "handleMutations"), document.addEventListener("focusin", O), document.addEventListener("focusout", z);
      const U = new MutationObserver(A);
      return y && U.observe(y, { childList: !0, subtree: !0 }), () => {
        document.removeEventListener("focusin", O), document.removeEventListener("focusout", z), U.disconnect();
      };
    }, [c, y, T.paused, R]), x.useEffect(() => {
      if (y) {
        l0.add(T);
        const O = document.activeElement;
        if (!y.contains(O)) {
          const A = new CustomEvent(Rf, n0);
          y.addEventListener(Rf, v), y.dispatchEvent(A), A.defaultPrevented || (px(yx(Ap(y)), { select: !0 }), document.activeElement === O && yl(y));
        }
        return () => {
          y.removeEventListener(Rf, v);
          const A = y.ownerDocument, U = CustomEvent;
          setTimeout(() => {
            const I = new U(Tf, n0);
            y.addEventListener(Tf, S), y.dispatchEvent(I), I.defaultPrevented || yl(O ?? A.body, { select: !0 }), y.removeEventListener(Tf, S), l0.remove(T);
          }, 0);
        };
      }
    }, [y, v, S, T]);
    const D = x.useCallback(
      (O) => {
        if (!r && !c || T.paused || O.nativeEvent.isComposing || O.keyCode === 229)
          return;
        const z = O.key === "Tab" && !O.altKey && !O.ctrlKey && !O.metaKey, A = document.activeElement;
        if (z && A) {
          const U = O.currentTarget, [I, G] = gx(U);
          I && G ? !O.shiftKey && A === G ? (O.preventDefault(), r && yl(I, { select: !0 })) : O.shiftKey && A === I && (O.preventDefault(), r && yl(G, { select: !0 })) : A === U && O.preventDefault();
        }
      },
      [r, c, T.paused]
    );
    return /* @__PURE__ */ g.jsx(et.div, { tabIndex: -1, ...h, ref: _, onKeyDown: D });
  }, "FocusScope")
), fx = x.createContext(null);
function Rs({ registry: n, children: i }) {
  return n ? /* @__PURE__ */ g.jsx(fx.Provider, { value: n, children: i }) : i;
}
pt(Rs, "FocusScopeBranchProvider");
function Ts() {
  const [n, i] = x.useState([]), o = x.useMemo(
    () => ({
      add: /* @__PURE__ */ pt((r) => i((c) => c.includes(r) ? c : [...c, r]), "add"),
      remove: /* @__PURE__ */ pt((r) => i((c) => c.filter((d) => d !== r)), "remove")
    }),
    []
  );
  return { nodes: n, registry: o };
}
pt(Ts, "useFocusScopeBranchRegistry");
function Mp(n) {
  const i = x.useContext(fx);
  x.useEffect(() => {
    if (!(!n || !i))
      return i.add(n), () => i.remove(n);
  }, [n, i]);
}
pt(Mp, "useFocusScopeBranch");
function px(n, { select: i = !1 } = {}) {
  const o = document.activeElement;
  for (const r of n)
    if (yl(r, { select: i }), document.activeElement !== o) return;
}
pt(px, "focusFirst");
function gx(n) {
  const i = Ap(n), o = Wf(i, n), r = Wf(i.reverse(), n);
  return [o, r];
}
pt(gx, "getTabbableEdges");
function Ap(n) {
  const i = [], r = n.ownerDocument.createTreeWalker(n, NodeFilter.SHOW_ELEMENT, {
    acceptNode: /* @__PURE__ */ pt((c) => {
      const d = c.tagName === "INPUT" && c.type === "hidden";
      return c.disabled || c.hidden || d ? NodeFilter.FILTER_SKIP : c.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
    }, "acceptNode")
  });
  for (; r.nextNode(); )
    i.push(r.currentNode);
  return i;
}
pt(Ap, "getTabbableCandidates");
function Wf(n, i) {
  const o = typeof i.checkVisibility == "function" && i.checkVisibility({ checkVisibilityCSS: !0 });
  for (const r of n)
    if (!(o ? !r.checkVisibility({ checkVisibilityCSS: !0 }) : mx(r, { upTo: i })))
      return r;
}
pt(Wf, "findVisible");
function mx(n, { upTo: i }) {
  if (getComputedStyle(n).visibility === "hidden") return !0;
  for (; n; ) {
    if (i !== void 0 && n === i) return !1;
    if (getComputedStyle(n).display === "none") return !0;
    n = n.parentElement;
  }
  return !1;
}
pt(mx, "isHidden");
function hx(n) {
  return n.tagName === "INPUT" && typeof n.select == "function";
}
pt(hx, "isSelectableInput");
function yl(n, { select: i = !1 } = {}) {
  if (n && n.focus) {
    const r = (n.ownerDocument ?? document).activeElement;
    n.focus({ preventScroll: !0 }), n !== r && hx(n) && i && n.select();
  }
}
pt(yl, "focus");
var l0 = vx();
function vx() {
  let n = [];
  return {
    add(i) {
      const o = n[0];
      i !== o && (o == null || o.pause()), n = ep(n, i), n.unshift(i);
    },
    remove(i) {
      var o;
      n = ep(n, i), (o = n[0]) == null || o.resume();
    }
  };
}
pt(vx, "createFocusScopesStack");
function ep(n, i) {
  const o = [...n], r = o.indexOf(i);
  return r !== -1 && o.splice(r, 1), o;
}
pt(ep, "arrayRemove");
function yx(n) {
  return n.filter((i) => i.tagName !== "A");
}
pt(yx, "removeLinks");
var f_ = Object.defineProperty, p_ = (n, i) => f_(n, "name", { value: i, configurable: !0 }), g_ = pa[" useId ".trim().toString()] || (() => {
}), m_ = 0;
function En(n) {
  const [i, o] = x.useState(g_());
  return ot(() => {
    n || o((r) => r ?? String(m_++));
  }, [n]), n || (i ? `radix-${i}` : "");
}
p_(En, "useId");
const h_ = ["top", "right", "bottom", "left"], ca = Math.min, Sl = Math.max, fs = Math.round, Wu = Math.floor, Cl = (n) => ({
  x: n,
  y: n
}), v_ = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function xx(n, i, o) {
  return Sl(n, ca(i, o));
}
function wl(n, i) {
  return typeof n == "function" ? n(i) : n;
}
function da(n) {
  return n.split("-")[0];
}
function to(n) {
  return n.split("-")[1];
}
function Dp(n) {
  return n === "x" ? "y" : "x";
}
function Op(n) {
  return n === "y" ? "height" : "width";
}
function Kn(n) {
  const i = n[0];
  return i === "t" || i === "b" ? "y" : "x";
}
function jp(n) {
  return Dp(Kn(n));
}
function y_(n, i, o) {
  o === void 0 && (o = !1);
  const r = to(n), c = jp(n), d = Op(c);
  let f = c === "x" ? r === (o ? "end" : "start") ? "right" : "left" : r === "start" ? "bottom" : "top";
  return i.reference[d] > i.floating[d] && (f = ps(f)), [f, ps(f)];
}
function x_(n) {
  const i = ps(n);
  return [tp(n), i, tp(i)];
}
function tp(n) {
  return n.includes("start") ? n.replace("start", "end") : n.replace("end", "start");
}
const a0 = ["left", "right"], i0 = ["right", "left"], b_ = ["top", "bottom"], S_ = ["bottom", "top"];
function C_(n, i, o) {
  switch (n) {
    case "top":
    case "bottom":
      return o ? i ? i0 : a0 : i ? a0 : i0;
    case "left":
    case "right":
      return i ? b_ : S_;
    default:
      return [];
  }
}
function w_(n, i, o, r) {
  const c = to(n);
  let d = C_(da(n), o === "start", r);
  return c && (d = d.map((f) => f + "-" + c), i && (d = d.concat(d.map(tp)))), d;
}
function ps(n) {
  const i = da(n);
  return v_[i] + n.slice(i.length);
}
function __(n) {
  var i, o, r, c;
  return {
    top: (i = n.top) != null ? i : 0,
    right: (o = n.right) != null ? o : 0,
    bottom: (r = n.bottom) != null ? r : 0,
    left: (c = n.left) != null ? c : 0
  };
}
function bx(n) {
  return typeof n != "number" ? __(n) : {
    top: n,
    right: n,
    bottom: n,
    left: n
  };
}
function gs(n) {
  const {
    x: i,
    y: o,
    width: r,
    height: c
  } = n;
  return {
    width: r,
    height: c,
    top: o,
    left: i,
    right: i + r,
    bottom: o + c,
    x: i,
    y: o
  };
}
function o0(n, i, o) {
  let {
    reference: r,
    floating: c
  } = n;
  const d = Kn(i), f = jp(i), p = Op(f), h = da(i), y = d === "y", b = r.x + r.width / 2 - c.width / 2, v = r.y + r.height / 2 - c.height / 2, S = r[p] / 2 - c[p] / 2;
  let w;
  switch (h) {
    case "top":
      w = {
        x: b,
        y: r.y - c.height
      };
      break;
    case "bottom":
      w = {
        x: b,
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
  const _ = to(i);
  return _ && (w[f] += S * (_ === "end" ? 1 : -1) * (o && y ? -1 : 1)), w;
}
async function E_(n, i) {
  var o;
  i === void 0 && (i = {});
  const {
    x: r,
    y: c,
    platform: d,
    rects: f,
    elements: p,
    strategy: h
  } = n, {
    boundary: y = "clippingAncestors",
    rootBoundary: b = "viewport",
    elementContext: v = "floating",
    altBoundary: S = !1,
    padding: w = 0
  } = wl(i, n), _ = bx(w), R = p[S ? v === "floating" ? "reference" : "floating" : v], T = gs(await d.getClippingRect({
    element: (o = await (d.isElement == null ? void 0 : d.isElement(R))) == null || o ? R : R.contextElement || await (d.getDocumentElement == null ? void 0 : d.getDocumentElement(p.floating)),
    boundary: y,
    rootBoundary: b,
    strategy: h
  })), D = v === "floating" ? {
    x: r,
    y: c,
    width: f.floating.width,
    height: f.floating.height
  } : f.reference, O = await (d.getOffsetParent == null ? void 0 : d.getOffsetParent(p.floating)), z = await (d.isElement == null ? void 0 : d.isElement(O)) && await (d.getScale == null ? void 0 : d.getScale(O)) || {
    x: 1,
    y: 1
  }, A = gs(d.convertOffsetParentRelativeRectToViewportRelativeRect ? await d.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: p,
    rect: D,
    offsetParent: O,
    strategy: h
  }) : D);
  return {
    top: (T.top - A.top + _.top) / z.y,
    bottom: (A.bottom - T.bottom + _.bottom) / z.y,
    left: (T.left - A.left + _.left) / z.x,
    right: (A.right - T.right + _.right) / z.x
  };
}
const R_ = 50, T_ = async (n, i, o) => {
  const {
    placement: r = "bottom",
    strategy: c = "absolute",
    middleware: d = [],
    platform: f
  } = o, p = f.detectOverflow ? f : {
    ...f,
    detectOverflow: E_
  }, h = await (f.isRTL == null ? void 0 : f.isRTL(i));
  let y = await f.getElementRects({
    reference: n,
    floating: i,
    strategy: c
  }), {
    x: b,
    y: v
  } = o0(y, r, h), S = r, w = 0;
  const _ = {};
  for (let E = 0; E < d.length; E++) {
    const R = d[E];
    if (!R)
      continue;
    const {
      name: T,
      fn: D
    } = R, {
      x: O,
      y: z,
      data: A,
      reset: U
    } = await D({
      x: b,
      y: v,
      initialPlacement: r,
      placement: S,
      strategy: c,
      middlewareData: _,
      rects: y,
      platform: p,
      elements: {
        reference: n,
        floating: i
      }
    });
    b = O ?? b, v = z ?? v, _[T] = {
      ..._[T],
      ...A
    }, U && w < R_ && (w++, typeof U == "object" && (U.placement && (S = U.placement), U.rects && (y = U.rects === !0 ? await f.getElementRects({
      reference: n,
      floating: i,
      strategy: c
    }) : U.rects), {
      x: b,
      y: v
    } = o0(y, S, h)), E = -1);
  }
  return {
    x: b,
    y: v,
    placement: S,
    strategy: c,
    middlewareData: _
  };
}, M_ = (n) => ({
  name: "arrow",
  options: n,
  async fn(i) {
    const {
      x: o,
      y: r,
      placement: c,
      rects: d,
      platform: f,
      elements: p,
      middlewareData: h
    } = i, {
      element: y,
      padding: b = 0
    } = wl(n, i) || {};
    if (y == null)
      return {};
    const v = bx(b), S = {
      x: o,
      y: r
    }, w = jp(c), _ = Op(w), E = await f.getDimensions(y), R = w === "y", T = R ? "top" : "left", D = R ? "bottom" : "right", O = R ? "clientHeight" : "clientWidth", z = d.reference[_] + d.reference[w] - S[w] - d.floating[_], A = S[w] - d.reference[w], U = await (f.getOffsetParent == null ? void 0 : f.getOffsetParent(y));
    let I = U ? U[O] : 0;
    (!I || !await (f.isElement == null ? void 0 : f.isElement(U))) && (I = p.floating[O] || d.floating[_]);
    const G = z / 2 - A / 2, Z = I / 2 - E[_] / 2 - 1, le = ca(v[T], Z), ie = ca(v[D], Z), oe = I - E[_] - ie, fe = I / 2 - E[_] / 2 + G, me = xx(le, fe, oe), ye = !h.arrow && to(c) != null && fe !== me && d.reference[_] / 2 - (fe < le ? le : ie) - E[_] / 2 < 0, F = ye ? fe < le ? fe - le : fe - oe : 0;
    return {
      [w]: S[w] + F,
      data: {
        [w]: me,
        centerOffset: fe - me - F,
        ...ye && {
          alignmentOffset: F
        }
      },
      reset: ye
    };
  }
}), A_ = function(n) {
  return n === void 0 && (n = {}), {
    name: "flip",
    options: n,
    async fn(i) {
      var o, r;
      const {
        placement: c,
        middlewareData: d,
        rects: f,
        initialPlacement: p,
        platform: h,
        elements: y
      } = i, {
        mainAxis: b = !0,
        crossAxis: v = !0,
        fallbackPlacements: S,
        fallbackStrategy: w = "bestFit",
        fallbackAxisSideDirection: _ = "none",
        flipAlignment: E = !0,
        ...R
      } = wl(n, i);
      if ((o = d.arrow) != null && o.alignmentOffset)
        return {};
      const T = da(c), D = Kn(p), O = da(p) === p, z = await (h.isRTL == null ? void 0 : h.isRTL(y.floating)), A = S || (O || !E ? [ps(p)] : x_(p)), U = _ !== "none";
      !S && U && A.push(...w_(p, E, _, z));
      const I = [p, ...A], G = await h.detectOverflow(i, R), Z = [];
      let le = ((r = d.flip) == null ? void 0 : r.overflows) || [];
      if (b && Z.push(G[T]), v) {
        const me = y_(c, f, z);
        Z.push(G[me[0]], G[me[1]]);
      }
      if (le = [...le, {
        placement: c,
        overflows: Z
      }], !Z.every((me) => me <= 0)) {
        var ie, oe;
        const me = (((ie = d.flip) == null ? void 0 : ie.index) || 0) + 1, ye = I[me];
        if (ye && (!(v === "alignment" ? D !== Kn(ye) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        le.every((J) => Kn(J.placement) === D ? J.overflows[0] > 0 : !0)))
          return {
            data: {
              index: me,
              overflows: le
            },
            reset: {
              placement: ye
            }
          };
        let F = (oe = le.filter((te) => te.overflows[0] <= 0).sort((te, J) => te.overflows[1] - J.overflows[1])[0]) == null ? void 0 : oe.placement;
        if (!F)
          switch (w) {
            case "bestFit": {
              var fe;
              const te = (fe = le.filter((J) => {
                if (U) {
                  const de = Kn(J.placement);
                  return de === D || // Create a bias to the `y` side axis due to horizontal
                  // reading directions favoring greater width.
                  de === "y";
                }
                return !0;
              }).map((J) => [J.placement, J.overflows.filter((de) => de > 0).reduce((de, ne) => de + ne, 0)]).sort((J, de) => J[1] - de[1])[0]) == null ? void 0 : fe[0];
              te && (F = te);
              break;
            }
            case "initialPlacement":
              F = p;
              break;
          }
        if (c !== F)
          return {
            reset: {
              placement: F
            }
          };
      }
      return {};
    }
  };
};
function r0(n, i) {
  return {
    top: n.top - i.height,
    right: n.right - i.width,
    bottom: n.bottom - i.height,
    left: n.left - i.width
  };
}
function u0(n) {
  return h_.some((i) => n[i] >= 0);
}
const D_ = function(n) {
  return n === void 0 && (n = {}), {
    name: "hide",
    options: n,
    async fn(i) {
      const {
        rects: o,
        platform: r
      } = i, {
        strategy: c = "referenceHidden",
        ...d
      } = wl(n, i);
      switch (c) {
        case "referenceHidden": {
          const f = await r.detectOverflow(i, {
            ...d,
            elementContext: "reference"
          }), p = r0(f, o.reference);
          return {
            data: {
              referenceHiddenOffsets: p,
              referenceHidden: u0(p)
            }
          };
        }
        case "escaped": {
          const f = await r.detectOverflow(i, {
            ...d,
            altBoundary: !0
          }), p = r0(f, o.floating);
          return {
            data: {
              escapedOffsets: p,
              escaped: u0(p)
            }
          };
        }
        default:
          return {};
      }
    }
  };
}, Sx = /* @__PURE__ */ new Set(["left", "top"]);
async function O_(n, i) {
  const {
    placement: o,
    platform: r,
    elements: c
  } = n, d = await (r.isRTL == null ? void 0 : r.isRTL(c.floating)), f = da(o), p = to(o), h = Kn(o) === "y", y = Sx.has(f) ? -1 : 1, b = d && h ? -1 : 1, v = wl(i, n);
  let {
    mainAxis: S,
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
    x: w * b,
    y: S * y
  } : {
    x: S * y,
    y: w * b
  };
}
const j_ = function(n) {
  return n === void 0 && (n = 0), {
    name: "offset",
    options: n,
    async fn(i) {
      var o, r;
      const {
        x: c,
        y: d,
        placement: f,
        middlewareData: p
      } = i, h = await O_(i, n);
      return f === ((o = p.offset) == null ? void 0 : o.placement) && (r = p.arrow) != null && r.alignmentOffset ? {} : {
        x: c + h.x,
        y: d + h.y,
        data: {
          ...h,
          placement: f
        }
      };
    }
  };
}, N_ = function(n) {
  return n === void 0 && (n = {}), {
    name: "shift",
    options: n,
    async fn(i) {
      const {
        x: o,
        y: r,
        placement: c,
        platform: d
      } = i, {
        mainAxis: f = !0,
        crossAxis: p = !1,
        limiter: h = {
          fn: (D) => {
            let {
              x: O,
              y: z
            } = D;
            return {
              x: O,
              y: z
            };
          }
        },
        ...y
      } = wl(n, i), b = {
        x: o,
        y: r
      }, v = await d.detectOverflow(i, y), S = Kn(c), w = Dp(S);
      let _ = b[w], E = b[S];
      const R = (D, O) => xx(O + v[D === "y" ? "top" : "left"], O, O - v[D === "y" ? "bottom" : "right"]);
      f && (_ = R(w, _)), p && (E = R(S, E));
      const T = h.fn({
        ...i,
        [w]: _,
        [S]: E
      });
      return {
        ...T,
        data: {
          x: T.x - o,
          y: T.y - r,
          enabled: {
            [w]: f,
            [S]: p
          }
        }
      };
    }
  };
}, z_ = function(n) {
  return n === void 0 && (n = {}), {
    options: n,
    fn(i) {
      var o, r;
      const {
        x: c,
        y: d,
        placement: f,
        rects: p,
        middlewareData: h
      } = i, {
        offset: y = 0,
        mainAxis: b = !0,
        crossAxis: v = !0
      } = wl(n, i), S = {
        x: c,
        y: d
      }, w = Kn(f), _ = Dp(w);
      let E = S[_], R = S[w];
      const T = wl(y, i), D = typeof T == "number" ? {
        mainAxis: T,
        crossAxis: 0
      } : {
        mainAxis: (o = T.mainAxis) != null ? o : 0,
        crossAxis: (r = T.crossAxis) != null ? r : 0
      };
      if (b) {
        const A = _ === "y" ? "height" : "width", U = p.reference[_] - p.floating[A] + D.mainAxis, I = p.reference[_] + p.reference[A] - D.mainAxis;
        E < U ? E = U : E > I && (E = I);
      }
      if (v) {
        var O, z;
        const A = _ === "y" ? "width" : "height", U = Sx.has(da(f)), I = p.reference[w] - p.floating[A] + (U && ((O = h.offset) == null ? void 0 : O[w]) || 0) + (U ? 0 : D.crossAxis), G = p.reference[w] + p.reference[A] + (U ? 0 : ((z = h.offset) == null ? void 0 : z[w]) || 0) - (U ? D.crossAxis : 0);
        R < I ? R = I : R > G && (R = G);
      }
      return {
        [_]: E,
        [w]: R
      };
    }
  };
}, U_ = function(n) {
  return n === void 0 && (n = {}), {
    name: "size",
    options: n,
    async fn(i) {
      const {
        placement: o,
        rects: r,
        platform: c,
        elements: d
      } = i, {
        apply: f = () => {
        },
        ...p
      } = wl(n, i), h = await c.detectOverflow(i, p), y = da(o), b = to(o), v = Kn(o) === "y", {
        width: S,
        height: w
      } = r.floating;
      let _, E;
      y === "top" || y === "bottom" ? (_ = y, E = b === (await (c.isRTL == null ? void 0 : c.isRTL(d.floating)) ? "start" : "end") ? "left" : "right") : (E = y, _ = b === "end" ? "top" : "bottom");
      const R = w - h.top - h.bottom, T = S - h.left - h.right, D = ca(w - h[_], R), O = ca(S - h[E], T), z = i.middlewareData.shift, A = !z;
      let U = D, I = O;
      z != null && z.enabled.x && (I = T), z != null && z.enabled.y && (U = R), A && !b && (v ? I = S - 2 * Sl(h.left, h.right) : U = w - 2 * Sl(h.top, h.bottom)), await f({
        ...i,
        availableWidth: I,
        availableHeight: U
      });
      const G = await c.getDimensions(d.floating);
      return S !== G.width || w !== G.height ? {
        reset: {
          rects: !0
        }
      } : {};
    }
  };
};
function Ms() {
  return typeof window < "u";
}
function no(n) {
  return Cx(n) ? (n.nodeName || "").toLowerCase() : "#document";
}
function Yt(n) {
  var i;
  return (n == null || (i = n.ownerDocument) == null ? void 0 : i.defaultView) || window;
}
function Rl(n) {
  var i;
  return (i = (Cx(n) ? n.ownerDocument : n.document) || window.document) == null ? void 0 : i.documentElement;
}
function Cx(n) {
  return Ms() ? n instanceof Node || n instanceof Yt(n).Node : !1;
}
function Jn(n) {
  return Ms() ? n instanceof Element || n instanceof Yt(n).Element : !1;
}
function ga(n) {
  return Ms() ? n instanceof HTMLElement || n instanceof Yt(n).HTMLElement : !1;
}
function s0(n) {
  return !Ms() || typeof ShadowRoot > "u" ? !1 : n instanceof ShadowRoot || n instanceof Yt(n).ShadowRoot;
}
function As(n) {
  const {
    overflow: i,
    overflowX: o,
    overflowY: r,
    display: c
  } = Wn(n);
  return /auto|scroll|overlay|hidden|clip/.test(i + r + o) && c !== "inline" && c !== "contents";
}
function I_(n) {
  return /^(table|td|th)$/.test(no(n));
}
function Ds(n) {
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
const L_ = /transform|translate|scale|rotate|perspective|filter/, H_ = /paint|layout|strict|content/, ka = (n) => !!n && n !== "none";
let Mf;
function Np(n) {
  const i = Jn(n) ? Wn(n) : n;
  return ka(i.transform) || ka(i.translate) || ka(i.scale) || ka(i.rotate) || ka(i.perspective) || !zp() && (ka(i.backdropFilter) || ka(i.filter)) || L_.test(i.willChange || "") || H_.test(i.contain || "");
}
function P_(n) {
  let i = Fa(n);
  for (; ga(i) && !dr(i); ) {
    if (Np(i))
      return i;
    if (Ds(i))
      return null;
    i = Fa(i);
  }
  return null;
}
function zp() {
  return Mf == null && (Mf = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), Mf;
}
function dr(n) {
  return /^(html|body|#document)$/.test(no(n));
}
function Wn(n) {
  return Yt(n).getComputedStyle(n);
}
function Os(n) {
  return Jn(n) ? {
    scrollLeft: n.scrollLeft,
    scrollTop: n.scrollTop
  } : {
    scrollLeft: n.scrollX,
    scrollTop: n.scrollY
  };
}
function Fa(n) {
  if (no(n) === "html")
    return n;
  const i = (
    // Step into the shadow DOM of the parent of a slotted node.
    n.assignedSlot || // DOM Element detected.
    n.parentNode || // ShadowRoot detected.
    s0(n) && n.host || // Fallback.
    Rl(n)
  );
  return s0(i) ? i.host : i;
}
function wx(n) {
  const i = Fa(n);
  return dr(i) ? (n.ownerDocument || n).body : ga(i) && As(i) ? i : wx(i);
}
function fr(n, i, o) {
  var r;
  i === void 0 && (i = []), o === void 0 && (o = !0);
  const c = wx(n), d = c === ((r = n.ownerDocument) == null ? void 0 : r.body), f = Yt(c);
  if (d) {
    const p = np(f);
    return i.concat(f, f.visualViewport || [], As(c) ? c : [], p && o ? fr(p) : []);
  } else
    return i.concat(c, fr(c, [], o));
}
function np(n) {
  return n.parent && Object.getPrototypeOf(n.parent) ? n.frameElement : null;
}
function _x(n) {
  const i = Wn(n);
  let o = parseFloat(i.width) || 0, r = parseFloat(i.height) || 0;
  const c = ga(n), d = c ? n.offsetWidth : o, f = c ? n.offsetHeight : r, p = fs(o) !== d || fs(r) !== f;
  return p && (o = d, r = f), {
    width: o,
    height: r,
    $: p
  };
}
function Up(n) {
  return Jn(n) ? n : n.contextElement;
}
function $i(n) {
  const i = Up(n);
  if (!ga(i))
    return Cl(1);
  const o = i.getBoundingClientRect(), {
    width: r,
    height: c,
    $: d
  } = _x(i);
  let f = (d ? fs(o.width) : o.width) / r, p = (d ? fs(o.height) : o.height) / c;
  return (!f || !Number.isFinite(f)) && (f = 1), (!p || !Number.isFinite(p)) && (p = 1), {
    x: f,
    y: p
  };
}
const V_ = /* @__PURE__ */ Cl(0);
function Ex(n) {
  const i = Yt(n);
  return !zp() || !i.visualViewport ? V_ : {
    x: i.visualViewport.offsetLeft,
    y: i.visualViewport.offsetTop
  };
}
function B_(n, i, o) {
  return i === void 0 && (i = !1), !!o && i && o === Yt(n);
}
function Ya(n, i, o, r) {
  i === void 0 && (i = !1), o === void 0 && (o = !1);
  const c = n.getBoundingClientRect(), d = Up(n);
  let f = Cl(1);
  i && (r ? Jn(r) && (f = $i(r)) : f = $i(n));
  const p = B_(d, o, r) ? Ex(d) : Cl(0);
  let h = (c.left + p.x) / f.x, y = (c.top + p.y) / f.y, b = c.width / f.x, v = c.height / f.y;
  if (d && r) {
    const S = Yt(d), w = Jn(r) ? Yt(r) : r;
    let _ = S, E = np(_);
    for (; E && w !== _; ) {
      const R = $i(E), T = E.getBoundingClientRect(), D = Wn(E), O = T.left + (E.clientLeft + parseFloat(D.paddingLeft)) * R.x, z = T.top + (E.clientTop + parseFloat(D.paddingTop)) * R.y;
      h *= R.x, y *= R.y, b *= R.x, v *= R.y, h += O, y += z, _ = Yt(E), E = np(_);
    }
  }
  return gs({
    width: b,
    height: v,
    x: h,
    y
  });
}
function js(n, i) {
  const o = Os(n).scrollLeft;
  return i ? i.left + o : Ya(Rl(n)).left + o;
}
function Rx(n, i) {
  const o = n.getBoundingClientRect(), r = o.left + i.scrollLeft - js(n, o), c = o.top + i.scrollTop;
  return {
    x: r,
    y: c
  };
}
function q_(n) {
  let {
    elements: i,
    rect: o,
    offsetParent: r,
    strategy: c
  } = n;
  const d = c === "fixed", f = Rl(r), p = i ? Ds(i.floating) : !1;
  if (r === f || p && d)
    return o;
  let h = {
    scrollLeft: 0,
    scrollTop: 0
  }, y = Cl(1);
  const b = Cl(0), v = ga(r);
  if ((v || !d) && ((no(r) !== "body" || As(f)) && (h = Os(r)), v)) {
    const w = Ya(r);
    y = $i(r), b.x = w.x + r.clientLeft, b.y = w.y + r.clientTop;
  }
  const S = f && !v && !d ? Rx(f, h) : Cl(0);
  return {
    width: o.width * y.x,
    height: o.height * y.y,
    x: o.x * y.x - h.scrollLeft * y.x + b.x + S.x,
    y: o.y * y.y - h.scrollTop * y.y + b.y + S.y
  };
}
function G_(n) {
  return n.getClientRects ? Array.from(n.getClientRects()) : [];
}
function k_(n) {
  const i = Os(n), o = n.ownerDocument.body, r = Sl(n.scrollWidth, n.clientWidth, o.scrollWidth, o.clientWidth), c = Sl(n.scrollHeight, n.clientHeight, o.scrollHeight, o.clientHeight);
  let d = -i.scrollLeft + js(n);
  const f = -i.scrollTop;
  return Wn(o).direction === "rtl" && (d += Sl(n.clientWidth, o.clientWidth) - r), {
    width: r,
    height: c,
    x: d,
    y: f
  };
}
const F_ = 25;
function Y_(n, i, o) {
  o === void 0 && (o = "viewport");
  const r = o === "layoutViewport", c = Yt(n), d = Rl(n), f = c.visualViewport;
  let p = d.clientWidth, h = d.clientHeight, y = 0, b = 0;
  if (f) {
    const S = !zp() || i === "fixed";
    r ? S || (y = -f.offsetLeft, b = -f.offsetTop) : (p = f.width, h = f.height, S && (y = f.offsetLeft, b = f.offsetTop));
  }
  if (js(d) <= 0) {
    const S = d.ownerDocument, w = S.body, _ = getComputedStyle(w), E = S.compatMode === "CSS1Compat" && parseFloat(_.marginLeft) + parseFloat(_.marginRight) || 0, R = Math.abs(d.clientWidth - w.clientWidth - E), T = getComputedStyle(d).scrollbarGutter === "stable both-edges" ? R / 2 : R;
    T <= F_ && (p -= T);
  }
  return {
    width: p,
    height: h,
    x: y,
    y: b
  };
}
function $_(n, i) {
  const o = Ya(n, !0, i === "fixed"), r = o.top + n.clientTop, c = o.left + n.clientLeft, d = $i(n), f = n.clientWidth * d.x, p = n.clientHeight * d.y, h = c * d.x, y = r * d.y;
  return {
    width: f,
    height: p,
    x: h,
    y
  };
}
function c0(n, i, o) {
  let r;
  if (i === "viewport" || i === "layoutViewport")
    r = Y_(n, o, i);
  else if (i === "document")
    r = k_(Rl(n));
  else if (Jn(i))
    r = $_(i, o);
  else {
    const c = Ex(n);
    r = {
      x: i.x - c.x,
      y: i.y - c.y,
      width: i.width,
      height: i.height
    };
  }
  return gs(r);
}
function X_(n, i) {
  const o = i.get(n);
  if (o)
    return o;
  let r = fr(n, [], !1).filter((p) => Jn(p) && no(p) !== "body"), c = null;
  const d = Wn(n).position === "fixed";
  let f = d ? Fa(n) : n;
  for (; Jn(f) && !dr(f); ) {
    const p = Wn(f), h = Np(f), y = c ? c.position : d ? "fixed" : "";
    !h && (y === "fixed" || y === "absolute" && p.position === "static") ? r = r.filter((v) => v !== f) : c = p, f = Fa(f);
  }
  return i.set(n, r), r;
}
function Q_(n) {
  let {
    element: i,
    boundary: o,
    rootBoundary: r,
    strategy: c
  } = n;
  const f = [...o === "clippingAncestors" ? Ds(i) ? [] : X_(i, this._c) : [].concat(o), r], p = c0(i, f[0], c);
  let h = p.top, y = p.right, b = p.bottom, v = p.left;
  for (let S = 1; S < f.length; S++) {
    const w = c0(i, f[S], c);
    h = Sl(w.top, h), y = ca(w.right, y), b = ca(w.bottom, b), v = Sl(w.left, v);
  }
  return {
    width: y - v,
    height: b - h,
    x: v,
    y: h
  };
}
function K_(n) {
  const {
    width: i,
    height: o
  } = _x(n);
  return {
    width: i,
    height: o
  };
}
function Z_(n, i, o) {
  const r = ga(i), c = Rl(i), d = o === "fixed", f = Ya(n, !0, d, i);
  let p = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const h = Cl(0);
  if ((r || !d) && ((no(i) !== "body" || As(c)) && (p = Os(i)), r)) {
    const S = Ya(i, !0, d, i);
    h.x = S.x + i.clientLeft, h.y = S.y + i.clientTop;
  }
  !r && c && (h.x = js(c));
  const y = c && !r && !d ? Rx(c, p) : Cl(0), b = f.left + p.scrollLeft - h.x - y.x, v = f.top + p.scrollTop - h.y - y.y;
  return {
    x: b,
    y: v,
    width: f.width,
    height: f.height
  };
}
function Af(n) {
  return Wn(n).position === "static";
}
function d0(n, i) {
  if (!ga(n) || Wn(n).position === "fixed")
    return null;
  if (i)
    return i(n);
  let o = n.offsetParent;
  return Rl(n) === o && (o = o.ownerDocument.body), o;
}
function Tx(n, i) {
  const o = Yt(n);
  if (Ds(n))
    return o;
  if (!ga(n)) {
    let c = Fa(n);
    for (; c && !dr(c); ) {
      if (Jn(c) && !Af(c))
        return c;
      c = Fa(c);
    }
    return o;
  }
  let r = d0(n, i);
  for (; r && I_(r) && Af(r); )
    r = d0(r, i);
  return r && dr(r) && Af(r) && !Np(r) ? o : r || P_(n) || o;
}
const J_ = async function(n) {
  const i = this.getOffsetParent || Tx, o = this.getDimensions, r = await o(n.floating);
  return {
    reference: Z_(n.reference, await i(n.floating), n.strategy),
    floating: {
      x: 0,
      y: 0,
      width: r.width,
      height: r.height
    }
  };
};
function W_(n) {
  return Wn(n).direction === "rtl";
}
const eE = {
  convertOffsetParentRelativeRectToViewportRelativeRect: q_,
  getDocumentElement: Rl,
  getClippingRect: Q_,
  getOffsetParent: Tx,
  getElementRects: J_,
  getClientRects: G_,
  getDimensions: K_,
  getScale: $i,
  isElement: Jn,
  isRTL: W_
};
function Mx(n, i) {
  return n.x === i.x && n.y === i.y && n.width === i.width && n.height === i.height;
}
function tE(n, i, o) {
  let r = null, c;
  const d = Rl(n);
  function f() {
    var b;
    clearTimeout(c), (b = r) == null || b.disconnect(), r = null;
  }
  function p(b, v) {
    b === void 0 && (b = !1), v === void 0 && (v = 1), f();
    const S = n.getBoundingClientRect(), {
      left: w,
      top: _,
      width: E,
      height: R
    } = S;
    if (b || i(), !E || !R)
      return;
    const T = Wu(_), D = Wu(d.clientWidth - (w + E)), O = Wu(d.clientHeight - (_ + R)), z = Wu(w), U = {
      rootMargin: -T + "px " + -D + "px " + -O + "px " + -z + "px",
      threshold: Sl(0, ca(1, v)) || 1
    };
    let I = !0;
    function G(Z) {
      const le = Z[0].intersectionRatio;
      if (!Mx(S, n.getBoundingClientRect()))
        return p();
      if (le !== v) {
        if (!I)
          return p();
        le ? p(!1, le) : c = setTimeout(() => {
          p(!1, 1e-7);
        }, 1e3);
      }
      I = !1;
    }
    try {
      r = new IntersectionObserver(G, {
        ...U,
        // Handle <iframe>s
        root: d.ownerDocument
      });
    } catch {
      r = new IntersectionObserver(G, U);
    }
    r.observe(n);
  }
  const h = Yt(n), y = () => p(o);
  return h.addEventListener("resize", y), p(!0), () => {
    h.removeEventListener("resize", y), f();
  };
}
function nE(n, i, o, r) {
  r === void 0 && (r = {});
  const {
    ancestorScroll: c = !0,
    ancestorResize: d = !0,
    elementResize: f = typeof ResizeObserver == "function",
    layoutShift: p = typeof IntersectionObserver == "function",
    animationFrame: h = !1
  } = r, y = Up(n), b = c || d ? [...y ? fr(y) : [], ...i ? fr(i) : []] : [];
  b.forEach((T) => {
    c && T.addEventListener("scroll", o), d && T.addEventListener("resize", o);
  });
  const v = y && p ? tE(y, o, d) : null;
  let S = -1, w = null;
  f && (w = new ResizeObserver((T) => {
    let [D] = T;
    D && D.target === y && w && i && (w.unobserve(i), cancelAnimationFrame(S), S = requestAnimationFrame(() => {
      var O;
      (O = w) == null || O.observe(i);
    })), o();
  }), y && !h && w.observe(y), i && w.observe(i));
  let _, E = h ? Ya(n) : null;
  h && R();
  function R() {
    const T = Ya(n);
    E && !Mx(E, T) && o(), E = T, _ = requestAnimationFrame(R);
  }
  return o(), () => {
    var T;
    b.forEach((D) => {
      c && D.removeEventListener("scroll", o), d && D.removeEventListener("resize", o);
    }), v == null || v(), (T = w) == null || T.disconnect(), w = null, h && cancelAnimationFrame(_);
  };
}
const lE = j_, aE = N_, iE = A_, oE = U_, rE = D_, f0 = M_, uE = z_, sE = (n, i, o) => {
  const r = /* @__PURE__ */ new Map(), c = o ?? {}, d = {
    ...eE,
    ...c.platform,
    _c: r
  };
  return T_(n, i, {
    ...c,
    platform: d
  });
};
var cE = typeof document < "u", dE = function() {
}, ss = cE ? x.useLayoutEffect : dE;
function ms(n, i) {
  if (n === i)
    return !0;
  if (typeof n != typeof i)
    return !1;
  if (typeof n == "function" && n.toString() === i.toString())
    return !0;
  let o, r, c;
  if (n && i && typeof n == "object") {
    if (Array.isArray(n)) {
      if (o = n.length, o !== i.length) return !1;
      for (r = o; r-- !== 0; )
        if (!ms(n[r], i[r]))
          return !1;
      return !0;
    }
    if (c = Object.keys(n), o = c.length, o !== Object.keys(i).length)
      return !1;
    for (r = o; r-- !== 0; )
      if (!{}.hasOwnProperty.call(i, c[r]))
        return !1;
    for (r = o; r-- !== 0; ) {
      const d = c[r];
      if (!(d === "_owner" && n.$$typeof) && !ms(n[d], i[d]))
        return !1;
    }
    return !0;
  }
  return n !== n && i !== i;
}
function Ax(n) {
  return typeof window > "u" ? 1 : (n.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function p0(n, i) {
  const o = Ax(n);
  return Math.round(i * o) / o;
}
function Df(n) {
  const i = x.useRef(n);
  return ss(() => {
    i.current = n;
  }), i;
}
function fE(n) {
  n === void 0 && (n = {});
  const {
    placement: i = "bottom",
    strategy: o = "absolute",
    middleware: r = [],
    platform: c,
    elements: {
      reference: d,
      floating: f
    } = {},
    transform: p = !0,
    whileElementsMounted: h,
    open: y
  } = n, [b, v] = x.useState({
    x: 0,
    y: 0,
    strategy: o,
    placement: i,
    middlewareData: {},
    isPositioned: !1
  }), [S, w] = x.useState(r);
  ms(S, r) || w(r);
  const [_, E] = x.useState(null), [R, T] = x.useState(null), D = x.useCallback((J) => {
    J !== U.current && (U.current = J, E(J));
  }, []), O = x.useCallback((J) => {
    J !== I.current && (I.current = J, T(J));
  }, []), z = d || _, A = f || R, U = x.useRef(null), I = x.useRef(null), G = x.useRef(b), Z = h != null, le = Df(h), ie = Df(c), oe = Df(y), fe = x.useCallback(() => {
    if (!U.current || !I.current)
      return;
    const J = {
      placement: i,
      strategy: o,
      middleware: S
    };
    ie.current && (J.platform = ie.current), sE(U.current, I.current, J).then((de) => {
      const ne = {
        ...de,
        // The floating element's position may be recomputed while it's closed
        // but still mounted (such as when transitioning out). To ensure
        // `isPositioned` will be `false` initially on the next open, avoid
        // setting it to `true` when `open === false` (must be specified).
        isPositioned: oe.current !== !1
      };
      me.current && !ms(G.current, ne) && (G.current = ne, yr.flushSync(() => {
        v(ne);
      }));
    });
  }, [S, i, o, ie, oe]);
  ss(() => {
    y === !1 && G.current.isPositioned && (G.current.isPositioned = !1, v((J) => ({
      ...J,
      isPositioned: !1
    })));
  }, [y]);
  const me = x.useRef(!1);
  ss(() => (me.current = !0, () => {
    me.current = !1;
  }), []), ss(() => {
    if (z && (U.current = z), A && (I.current = A), z && A) {
      if (le.current)
        return le.current(z, A, fe);
      fe();
    }
  }, [z, A, fe, le, Z]);
  const ye = x.useMemo(() => ({
    reference: U,
    floating: I,
    setReference: D,
    setFloating: O
  }), [D, O]), F = x.useMemo(() => ({
    reference: z,
    floating: A
  }), [z, A]), te = x.useMemo(() => {
    const J = {
      position: o,
      left: 0,
      top: 0
    };
    if (!F.floating)
      return J;
    const de = p0(F.floating, b.x), ne = p0(F.floating, b.y);
    return p ? {
      ...J,
      transform: "translate(" + de + "px, " + ne + "px)",
      ...Ax(F.floating) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: o,
      left: de,
      top: ne
    };
  }, [o, p, F.floating, b.x, b.y]);
  return x.useMemo(() => ({
    ...b,
    update: fe,
    refs: ye,
    elements: F,
    floatingStyles: te
  }), [b, fe, ye, F, te]);
}
const pE = (n) => {
  function i(o) {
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
      return r && i(r) ? r.current != null ? f0({
        element: r.current,
        padding: c
      }).fn(o) : {} : r ? f0({
        element: r,
        padding: c
      }).fn(o) : {};
    }
  };
}, gE = (n, i) => {
  const o = lE(n);
  return {
    name: o.name,
    fn: o.fn,
    options: [n, i]
  };
}, mE = (n, i) => {
  const o = aE(n);
  return {
    name: o.name,
    fn: o.fn,
    options: [n, i]
  };
}, hE = (n, i) => ({
  fn: uE(n).fn,
  options: [n, i]
}), vE = (n, i) => {
  const o = iE(n);
  return {
    name: o.name,
    fn: o.fn,
    options: [n, i]
  };
}, yE = (n, i) => {
  const o = oE(n);
  return {
    name: o.name,
    fn: o.fn,
    options: [n, i]
  };
}, xE = (n, i) => {
  const o = rE(n);
  return {
    name: o.name,
    fn: o.fn,
    options: [n, i]
  };
}, bE = (n, i) => {
  const o = pE(n);
  return {
    name: o.name,
    fn: o.fn,
    options: [n, i]
  };
};
var SE = Object.defineProperty, CE = (n, i) => SE(n, "name", { value: i, configurable: !0 });
function Ip(n) {
  const [i, o] = x.useState(void 0);
  return ot(() => {
    if (n) {
      o({ width: n.offsetWidth, height: n.offsetHeight });
      let r = 0;
      const c = new ResizeObserver((d) => {
        if (!Array.isArray(d) || !d.length)
          return;
        const f = d[0];
        window.cancelAnimationFrame(r), r = window.requestAnimationFrame(() => {
          let p, h;
          if ("borderBoxSize" in f) {
            const y = f.borderBoxSize, b = Array.isArray(y) ? y[0] : y;
            p = b.inlineSize, h = b.blockSize;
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
  }, [n]), i;
}
CE(Ip, "useSize");
var wE = Object.defineProperty, oa = (n, i) => wE(n, "name", { value: i, configurable: !0 }), g0 = {
  Partial: "partial"
}, m0 = {
  Optimized: "optimized",
  Always: "always"
}, Dx = "Popper", [Ox, lo] = /* @__PURE__ */ Un(Dx), [_E, jx] = Ox(Dx), Lp = /* @__PURE__ */ oa((n) => {
  const { __scopePopper: i, children: o } = n, [r, c] = x.useState(null), [d, f] = x.useState(void 0);
  return /* @__PURE__ */ g.jsx(
    _E,
    {
      scope: i,
      anchor: r,
      onAnchorChange: c,
      placementState: d,
      setPlacementState: f,
      children: o
    }
  );
}, "Popper"), EE = "PopperAnchor", Hp = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ oa(function(i, o) {
    const { __scopePopper: r, virtualRef: c, ...d } = i, f = jx(EE, r), p = x.useRef(null), h = f.onAnchorChange, y = x.useCallback(
      (E) => {
        p.current = E, E && h(E);
      },
      [h]
    ), b = qe(o, y), v = x.useRef(null);
    x.useEffect(() => {
      if (!c)
        return;
      const E = v.current;
      v.current = c.current, E !== v.current && h(v.current);
    });
    const S = f.placementState && Ns(f.placementState), w = S == null ? void 0 : S[0], _ = S == null ? void 0 : S[1];
    return c ? null : /* @__PURE__ */ g.jsx(
      et.div,
      {
        "data-radix-popper-side": w,
        "data-radix-popper-align": _,
        ...d,
        ref: b
      }
    );
  }, "PopperAnchor")
), Nx = "PopperContent", [RE, R2] = Ox(Nx), Pp = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ oa(function(i, o) {
    var he, W, ae, se, Se, Ce, K;
    const {
      __scopePopper: r,
      side: c = "bottom",
      sideOffset: d = 0,
      align: f = "center",
      alignOffset: p = 0,
      arrowPadding: h = 0,
      avoidCollisions: y = !0,
      collisionBoundary: b = [],
      collisionPadding: v = 0,
      sticky: S = g0.Partial,
      hideWhenDetached: w = !1,
      updatePositionStrategy: _ = m0.Optimized,
      onPlaced: E,
      ...R
    } = i, T = jx(Nx, r), [D, O] = x.useState(null), z = qe(o, O), [A, U] = x.useState(null), I = Ip(A), G = (I == null ? void 0 : I.width) ?? 0, Z = (I == null ? void 0 : I.height) ?? 0, le = c + (f !== "center" ? "-" + f : ""), ie = typeof v == "number" ? v : { top: 0, right: 0, bottom: 0, left: 0, ...v }, oe = Array.isArray(b) ? b : [b], fe = oe.length > 0, me = {
      padding: ie,
      boundary: oe.filter(zx),
      // with `strategy: 'fixed'`, this is the only way to get it to respect boundaries
      altBoundary: fe
    }, { refs: ye, floatingStyles: F, placement: te, isPositioned: J, middlewareData: de } = fE({
      // default to `fixed` strategy so users don't have to pick and we also avoid focus scroll issues
      strategy: "fixed",
      placement: le,
      whileElementsMounted: /* @__PURE__ */ oa((...xe) => nE(...xe, {
        animationFrame: _ === m0.Always
      }), "whileElementsMounted"),
      elements: {
        reference: T.anchor
      },
      middleware: [
        gE({ mainAxis: d + Z, alignmentAxis: p }),
        y && mE({
          mainAxis: !0,
          crossAxis: !1,
          // Spread rather than passing `limiter: undefined`, which
          // `exactOptionalPropertyTypes` rejects for Floating UI's optional option.
          ...S === g0.Partial ? { limiter: hE() } : {},
          ...me
        }),
        y && vE({ ...me }),
        yE({
          ...me,
          apply: /* @__PURE__ */ oa(({ elements: xe, rects: ge, availableWidth: Ae, availableHeight: Nt }) => {
            const { width: In, height: pn } = ge.reference, Qt = xe.floating.style;
            Qt.setProperty("--radix-popper-available-width", `${Ae}px`), Qt.setProperty("--radix-popper-available-height", `${Nt}px`), Qt.setProperty("--radix-popper-anchor-width", `${In}px`), Qt.setProperty("--radix-popper-anchor-height", `${pn}px`);
          }, "apply")
        }),
        A && bE({ element: A, padding: h }),
        TE({ arrowWidth: G, arrowHeight: Z }),
        w && // `hide` detects whether the anchor (reference) is clipped, so when
        // no explicit `collisionBoundary` is set we omit `boundary` entirely
        // and fall back to Floating UI's default clipping ancestors (e.g. a
        // scrollable menu). This lets an occluded submenu hide once its anchor
        // scrolls out of view (#3237). The collision/size middlewares
        // deliberately keep the viewport-based default to avoid clamping
        // content rendered inside transformed or overflow-clipping portal
        // containers. The key is omitted rather than set to `undefined`
        // because `exactOptionalPropertyTypes` rejects the explicit value.
        xE(
          fe ? { strategy: "referenceHidden", ...me } : {
            strategy: "referenceHidden",
            padding: me.padding,
            altBoundary: me.altBoundary
          }
        )
      ]
    }), ne = T.setPlacementState;
    ot(() => (ne(te), () => {
      ne(void 0);
    }), [te, ne]);
    const [_e, je] = Ns(te), ke = Rn(E);
    ot(() => {
      J && (ke == null || ke());
    }, [J, ke]);
    const j = (he = de.arrow) == null ? void 0 : he.x, Y = (W = de.arrow) == null ? void 0 : W.y, $ = ((ae = de.arrow) == null ? void 0 : ae.centerOffset) !== 0, [ee, ue] = x.useState();
    return ot(() => {
      D && ue(window.getComputedStyle(D).zIndex);
    }, [D]), /* @__PURE__ */ g.jsx(
      "div",
      {
        ref: ye.setFloating,
        "data-radix-popper-content-wrapper": "",
        style: {
          ...F,
          transform: J ? F.transform : "translate(0, -200%)",
          // keep off the page when measuring
          minWidth: "max-content",
          zIndex: ee,
          "--radix-popper-transform-origin": [
            (se = de.transformOrigin) == null ? void 0 : se.x,
            (Se = de.transformOrigin) == null ? void 0 : Se.y
          ].join(" "),
          // hide the content if using the hide middleware and should be hidden
          // set visibility to hidden and disable pointer events so the UI behaves
          // as if the PopperContent isn't there at all
          ...((Ce = de.hide) == null ? void 0 : Ce.referenceHidden) && {
            visibility: "hidden",
            pointerEvents: "none"
          }
        },
        dir: i.dir,
        children: /* @__PURE__ */ g.jsx(
          RE,
          {
            scope: r,
            placedSide: _e,
            placedAlign: je,
            onArrowChange: U,
            arrowX: j,
            arrowY: Y,
            shouldHideArrow: $,
            children: /* @__PURE__ */ g.jsx(
              et.div,
              {
                "data-side": _e,
                "data-align": je,
                ...R,
                ref: z,
                style: {
                  ...R.style,
                  // if the PopperContent hasn't been placed yet (not all
                  // measurements done) we prevent animations so that users'
                  // animations don't kick in too early from the wrong sides.
                  animation: J ? (K = R.style) == null ? void 0 : K.animation : "none"
                }
              }
            )
          }
        )
      }
    );
  }, "PopperContent")
);
function zx(n) {
  return n !== null;
}
oa(zx, "isNotNull");
var TE = /* @__PURE__ */ oa((n) => ({
  name: "transformOrigin",
  options: n,
  fn(i) {
    var R, T, D;
    const { placement: o, rects: r, middlewareData: c } = i, f = ((R = c.arrow) == null ? void 0 : R.centerOffset) !== 0, p = f ? 0 : n.arrowWidth, h = f ? 0 : n.arrowHeight, [y, b] = Ns(o), v = { start: "0%", center: "50%", end: "100%" }[b], S = (((T = c.arrow) == null ? void 0 : T.x) ?? 0) + p / 2, w = (((D = c.arrow) == null ? void 0 : D.y) ?? 0) + h / 2;
    let _ = "", E = "";
    return y === "bottom" ? (_ = f ? v : `${S}px`, E = `${-h}px`) : y === "top" ? (_ = f ? v : `${S}px`, E = `${r.floating.height + h}px`) : y === "right" ? (_ = `${-h}px`, E = f ? v : `${w}px`) : y === "left" && (_ = `${r.floating.width + h}px`, E = f ? v : `${w}px`), { data: { x: _, y: E } };
  }
}), "transformOrigin");
function Ns(n) {
  const [i, o = "center"] = n.split("-");
  return [i, o];
}
oa(Ns, "getSideAndAlignFromPlacement");
var ME = Object.defineProperty, AE = (n, i) => ME(n, "name", { value: i, configurable: !0 }), zs = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ AE(function(i, o) {
    var h;
    const { container: r, ...c } = i, [d, f] = x.useState(!1);
    ot(() => f(!0), []);
    const p = r || d && ((h = globalThis == null ? void 0 : globalThis.document) == null ? void 0 : h.body);
    return p ? yr.createPortal(/* @__PURE__ */ g.jsx(et.div, { ...c, ref: o }), p) : null;
  }, "Portal")
), DE = Object.defineProperty, _l = (n, i) => DE(n, "name", { value: i, configurable: !0 });
function Ux(n, i) {
  return x.useReducer((o, r) => i[o][r] ?? o, n);
}
_l(Ux, "useStateMachine");
var Tl = /* @__PURE__ */ _l((n) => {
  const { present: i, children: o } = n, r = Ix(i), c = typeof o == "function" ? o({ present: r.isPresent }) : x.Children.only(o), d = Lx(r.ref, Hx(c));
  return typeof o == "function" || r.isPresent ? x.cloneElement(c, { ref: d }) : null;
}, "Presence");
function Ix(n) {
  const [i, o] = x.useState(), r = x.useRef(null), c = x.useRef(n), d = x.useRef("none"), f = x.useRef(void 0), p = n ? "mounted" : "unmounted", [h, y] = Ux(p, {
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
    h === "mounted" ? (d.current = f.current ?? Yi(r.current), f.current = void 0) : d.current = "none";
  }, [h]), ot(() => {
    const b = r.current, v = c.current;
    if (v !== n) {
      const w = d.current, _ = Yi(b);
      n ? (f.current = _, y("MOUNT")) : _ === "none" || (b == null ? void 0 : b.display) === "none" ? y("UNMOUNT") : y(v && w !== _ ? "ANIMATION_OUT" : "UNMOUNT"), c.current = n;
    }
  }, [n, y]), ot(() => {
    if (i) {
      let b;
      const v = i.ownerDocument.defaultView ?? window, S = /* @__PURE__ */ _l((_) => {
        const R = Yi(r.current).includes(CSS.escape(_.animationName));
        if (_.target === i && R && (y("ANIMATION_END"), !c.current)) {
          const T = i.style.animationFillMode;
          i.style.animationFillMode = "forwards", b = v.setTimeout(() => {
            i.style.animationFillMode === "forwards" && (i.style.animationFillMode = T);
          });
        }
      }, "handleAnimationEnd"), w = /* @__PURE__ */ _l((_) => {
        _.target === i && (d.current = Yi(r.current));
      }, "handleAnimationStart");
      return i.addEventListener("animationstart", w), i.addEventListener("animationcancel", S), i.addEventListener("animationend", S), () => {
        v.clearTimeout(b), i.removeEventListener("animationstart", w), i.removeEventListener("animationcancel", S), i.removeEventListener("animationend", S);
      };
    } else
      y("ANIMATION_END");
  }, [i, y]), {
    isPresent: ["mounted", "unmountSuspended"].includes(h),
    ref: x.useCallback((b) => {
      if (b) {
        const v = getComputedStyle(b);
        r.current = v, f.current = Yi(v);
      } else
        r.current = null;
      o(b);
    }, [])
  };
}
_l(Ix, "usePresence");
function lp(n, i) {
  if (typeof n == "function")
    return n(i);
  n != null && (n.current = i);
}
_l(lp, "setRef");
function Lx(...n) {
  const i = x.useRef(n);
  return i.current = n, x.useCallback((o) => {
    const r = i.current;
    let c = !1;
    const d = r.map((f) => {
      const p = lp(f, o);
      return !c && typeof p == "function" && (c = !0), p;
    });
    if (c)
      return () => {
        for (let f = 0; f < d.length; f++) {
          const p = d[f];
          typeof p == "function" ? p() : lp(r[f], null);
        }
      };
  }, []);
}
_l(Lx, "useStableComposedRefs");
function Yi(n) {
  return (n == null ? void 0 : n.animationName) || "none";
}
_l(Yi, "getAnimationName");
function Hx(n) {
  var r, c;
  let i = (r = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : r.get, o = i && "isReactWarning" in i && i.isReactWarning;
  return o ? n.ref : (i = (c = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : c.get, o = i && "isReactWarning" in i && i.isReactWarning, o ? n.props.ref : n.props.ref || n.ref);
}
_l(Hx, "getElementRef");
var OE = Object.defineProperty, Vp = (n, i) => OE(n, "name", { value: i, configurable: !0 }), Of = !1;
function Px() {
  const [n, i] = x.useState(Of);
  return x.useEffect(() => {
    Of || (Of = !0, i(!0));
  }, []), n;
}
Vp(Px, "useIsHydrated");
var Vx = pa[" useSyncExternalStore ".trim().toString()];
function Bx() {
  return () => {
  };
}
Vp(Bx, "subscribe");
function qx() {
  return Vx(
    Bx,
    () => !0,
    () => !1
  );
}
Vp(qx, "useIsHydratedModern");
var Gx = typeof Vx == "function" ? qx : Px, jE = Object.defineProperty, Xa = (n, i) => jE(n, "name", { value: i, configurable: !0 }), jf = "rovingFocusGroup.onEntryFocus", NE = { bubbles: !1, cancelable: !0 }, Us = "RovingFocusGroup", [ap, kx, zE] = /* @__PURE__ */ Cs(Us), [UE, Fx] = /* @__PURE__ */ Un(
  Us,
  [zE]
), h0 = {
  Vertical: "vertical",
  Horizontal: "horizontal"
}, IE = {
  RTL: "rtl"
}, [LE, HE] = UE(Us), PE = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Xa(function(i, o) {
    return /* @__PURE__ */ g.jsx(ap.Provider, { scope: i.__scopeRovingFocusGroup, children: /* @__PURE__ */ g.jsx(ap.Slot, { scope: i.__scopeRovingFocusGroup, children: /* @__PURE__ */ g.jsx(VE, { ...i, ref: o }) }) });
  }, "RovingFocusGroup")
), VE = /* @__PURE__ */ x.forwardRef(/* @__PURE__ */ Xa(function(i, o) {
  const {
    __scopeRovingFocusGroup: r,
    orientation: c,
    loop: d = !1,
    dir: f,
    currentTabStopId: p,
    defaultCurrentTabStopId: h,
    onCurrentTabStopIdChange: y,
    onEntryFocus: b,
    preventScrollOnEntryFocus: v = !1,
    ...S
  } = i, w = x.useRef(null), _ = qe(o, w), E = ws(f), [R, T] = sa({
    prop: p,
    defaultProp: h ?? null,
    onChange: y,
    caller: Us
  }), [D, O] = x.useState(!1), z = Rn(b), A = kx(r), U = x.useRef(!1), [I, G] = x.useState(0);
  return x.useEffect(() => {
    const Z = w.current;
    if (Z)
      return Z.addEventListener(jf, z), () => Z.removeEventListener(jf, z);
  }, [z]), /* @__PURE__ */ g.jsx(
    LE,
    {
      scope: r,
      orientation: c,
      dir: E,
      loop: d,
      currentTabStopId: R,
      onItemFocus: x.useCallback(
        (Z) => T(Z),
        [T]
      ),
      onItemShiftTab: x.useCallback(() => O(!0), []),
      onFocusableItemAdd: x.useCallback(
        () => G((Z) => Z + 1),
        []
      ),
      onFocusableItemRemove: x.useCallback(
        () => G((Z) => Z - 1),
        []
      ),
      children: /* @__PURE__ */ g.jsx(
        et.div,
        {
          tabIndex: D || I === 0 ? -1 : 0,
          "data-orientation": c,
          ...S,
          ref: _,
          style: { outline: "none", ...i.style },
          onMouseDown: we(i.onMouseDown, () => {
            U.current = !0;
          }),
          onFocus: we(i.onFocus, (Z) => {
            const le = !U.current;
            if (Z.target === Z.currentTarget && le && !D) {
              const ie = new CustomEvent(jf, NE);
              if (Z.currentTarget.dispatchEvent(ie), !ie.defaultPrevented) {
                const oe = A().filter((te) => te.focusable), fe = oe.find((te) => te.active), me = oe.find((te) => te.id === R), F = [fe, me, ...oe].filter(
                  Boolean
                ).map((te) => te.ref.current);
                Bp(F, v);
              }
            }
            U.current = !1;
          }),
          onBlur: we(i.onBlur, () => O(!1))
        }
      )
    }
  );
}, "RovingFocusGroupImpl")), BE = "RovingFocusGroupItem", qE = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Xa(function(i, o) {
    const {
      __scopeRovingFocusGroup: r,
      focusable: c = !0,
      active: d = !1,
      tabStopId: f,
      children: p,
      ...h
    } = i, y = En(), b = f || y, v = HE(BE, r), S = v.currentTabStopId === b, w = kx(r), { onFocusableItemAdd: _, onFocusableItemRemove: E, currentTabStopId: R } = v, T = Gx();
    return ot(() => {
      if (!(!T || !c))
        return _(), () => E();
    }, [T, c, _, E]), x.useEffect(() => {
      if (!(T || !c))
        return _(), () => E();
    }, [T, c, _, E]), /* @__PURE__ */ g.jsx(
      ap.ItemSlot,
      {
        scope: r,
        id: b,
        focusable: c,
        active: d,
        children: /* @__PURE__ */ g.jsx(
          et.span,
          {
            tabIndex: S ? 0 : -1,
            "data-orientation": v.orientation,
            ...h,
            ref: o,
            onMouseDown: we(i.onMouseDown, (D) => {
              c ? v.onItemFocus(b) : D.preventDefault();
            }),
            onFocus: we(i.onFocus, () => v.onItemFocus(b)),
            onKeyDown: we(i.onKeyDown, (D) => {
              if (D.key === "Tab" && D.shiftKey) {
                v.onItemShiftTab();
                return;
              }
              if (D.target !== D.currentTarget) return;
              const O = $x(D, v.orientation, v.dir);
              if (O !== void 0) {
                if (D.metaKey || D.ctrlKey || D.altKey || D.shiftKey) return;
                D.preventDefault();
                let A = w().filter((U) => U.focusable).map((U) => U.ref.current);
                if (O === "last") A.reverse();
                else if (O === "prev" || O === "next") {
                  O === "prev" && A.reverse();
                  const U = A.indexOf(D.currentTarget);
                  A = v.loop ? Xx(A, U + 1) : A.slice(U + 1);
                }
                setTimeout(() => Bp(A));
              }
            }),
            children: typeof p == "function" ? p({ isCurrentTabStop: S, hasTabStop: R != null }) : p
          }
        )
      }
    );
  }, "RovingFocusGroupItem")
), GE = {
  ArrowLeft: "prev",
  ArrowUp: "prev",
  ArrowRight: "next",
  ArrowDown: "next",
  PageUp: "first",
  Home: "first",
  PageDown: "last",
  End: "last"
};
function Yx(n, i) {
  return i !== IE.RTL ? n : n === "ArrowLeft" ? "ArrowRight" : n === "ArrowRight" ? "ArrowLeft" : n;
}
Xa(Yx, "getDirectionAwareKey");
function $x(n, i, o) {
  const r = Yx(n.key, o);
  if (!(i === h0.Vertical && ["ArrowLeft", "ArrowRight"].includes(r)) && !(i === h0.Horizontal && ["ArrowUp", "ArrowDown"].includes(r)))
    return GE[r];
}
Xa($x, "getFocusIntent");
function Bp(n, i = !1) {
  const o = document.activeElement;
  for (const r of n)
    if (r === o || (r.focus({ preventScroll: i }), document.activeElement !== o)) return;
}
Xa(Bp, "focusFirst");
function Xx(n, i) {
  return n.map((o, r) => n[(i + r) % n.length]);
}
Xa(Xx, "wrapArray");
var kE = Object.defineProperty, Ml = (n, i) => kE(n, "name", { value: i, configurable: !0 }), ir = /* @__PURE__ */ new WeakMap(), es = /* @__PURE__ */ new WeakMap(), Nf = 0, zf = /* @__PURE__ */ new Map(), FE = /* @__PURE__ */ new Set([
  //
  "link",
  "meta",
  "noscript",
  "script",
  "style",
  "template"
]), YE = "[aria-live], [data-radix-aria-hidden-exclude]", ip = "radix-aria-hidden-exclude-mount", op = "radix-aria-hidden-exclude-unmount";
function $E(n) {
  n.dispatchEvent(new Event(ip, { bubbles: !0, composed: !0 }));
}
Ml($E, "notifyExcludedElementMounted");
function XE(n) {
  n.dispatchEvent(
    new Event(op, { bubbles: !0, composed: !0 })
  );
}
Ml(XE, "notifyExcludedElementUnmounting");
function qp(n) {
  return n && (n.host || qp(n.parentNode));
}
Ml(qp, "unwrapHost");
function Qx(n, i) {
  const o = /* @__PURE__ */ new Set();
  for (const r of i)
    if (n.contains(r))
      o.add(r);
    else {
      const c = qp(r);
      c && n.contains(c) && o.add(c);
    }
  return o;
}
Ml(Qx, "correctTargets");
function Gp(n, i, o, r) {
  const c = Qx(i, n), d = zf.get(o) ?? /* @__PURE__ */ new WeakMap();
  zf.set(o, d);
  const f = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new WeakSet(), h = new Set(c);
  for (const A of i.querySelectorAll(YE))
    h.add(A);
  let y = /* @__PURE__ */ new Set(), b = /* @__PURE__ */ new Set(), v = !1;
  return S(i, h), Nf++, i.addEventListener(ip, T), i.addEventListener(op, D), () => {
    v = !0, i.removeEventListener(ip, T), i.removeEventListener(op, D);
    for (const A of f)
      _(A);
    Nf--, Nf || (ir = /* @__PURE__ */ new WeakMap(), es = /* @__PURE__ */ new WeakMap(), zf.clear());
  };
  function S(A, U) {
    y = /* @__PURE__ */ new Set(), b = new Set(h);
    for (const I of U)
      O(I);
    z(A), y.clear(), b.clear();
  }
  function w(A) {
    const U = A.getAttribute(r), I = r === "inert" ? U !== null : U !== null && U !== "false", G = (ir.get(A) || 0) + 1, Z = (d.get(A) || 0) + 1;
    ir.set(A, G), d.set(A, Z), f.add(A), G === 1 && I && es.set(A, !0), Z === 1 && A.setAttribute(o, "true"), I || A.setAttribute(r, "true");
  }
  function _(A) {
    const U = ir.get(A) - 1, I = d.get(A) - 1;
    ir.set(A, U), d.set(A, I), f.delete(A), U || (es.has(A) || A.removeAttribute(r), es.delete(A)), I || A.removeAttribute(o);
  }
  function E(A) {
    for (const U of h)
      if (A.contains(U))
        return !0;
    return !1;
  }
  function R(A) {
    for (const U of h)
      if (U.contains(A))
        return !0;
    return !1;
  }
  function T(A) {
    const U = A.target;
    let I = null, G = !1, Z = U;
    for (; Z && Z !== i; ) {
      if (f.has(Z)) {
        I = Z;
        break;
      }
      p.has(Z) && (G = !0), Z = Z.parentElement;
    }
    I ? (h.add(U), _(I), S(I, [U])) : G && h.add(U);
  }
  function D(A) {
    const U = A.target;
    if (!h.has(U))
      return;
    const I = [];
    let G = U.parentElement;
    for (; G && G !== i; )
      I.push(G), G = G.parentElement;
    queueMicrotask(() => {
      if (v || U.isConnected)
        return;
      h.delete(U);
      let Z = null;
      for (const le of I)
        if (le.isConnected) {
          if (E(le) || R(le))
            break;
          p.has(le) && (Z = le);
        }
      if (Z) {
        for (const le of f)
          Z.contains(le) && _(le);
        w(Z);
      }
    });
  }
  function O(A) {
    !A || y.has(A) || (y.add(A), O(A.parentNode));
  }
  function z(A) {
    if (!(!A || b.has(A))) {
      p.add(A);
      for (const U of A.children)
        if (!FE.has(U.localName))
          if (y.has(U))
            z(U);
          else
            try {
              w(U);
            } catch {
            }
    }
  }
}
Ml(Gp, "applyAttributeToOthers");
function ao(n, i, o = "data-aria-hidden") {
  return Gp(n, i, o, "aria-hidden");
}
Ml(ao, "hideOthers");
function Kx(n, i, o = "data-inert-ed") {
  return Gp(n, i, o, "inert");
}
Ml(Kx, "inertOthers");
function Zx() {
  return typeof HTMLElement < "u" && HTMLElement.prototype.hasOwnProperty("inert");
}
Ml(Zx, "supportsInert");
function QE(n, i, o = "data-suppressed") {
  return (Zx() ? Kx : ao)(n, i, o);
}
Ml(QE, "suppressOthers");
var Qn = function() {
  return Qn = Object.assign || function(i) {
    for (var o, r = 1, c = arguments.length; r < c; r++) {
      o = arguments[r];
      for (var d in o) Object.prototype.hasOwnProperty.call(o, d) && (i[d] = o[d]);
    }
    return i;
  }, Qn.apply(this, arguments);
};
function Jx(n, i) {
  var o = {};
  for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && i.indexOf(r) < 0 && (o[r] = n[r]);
  if (n != null && typeof Object.getOwnPropertySymbols == "function")
    for (var c = 0, r = Object.getOwnPropertySymbols(n); c < r.length; c++)
      i.indexOf(r[c]) < 0 && Object.prototype.propertyIsEnumerable.call(n, r[c]) && (o[r[c]] = n[r[c]]);
  return o;
}
function KE(n, i, o) {
  if (o || arguments.length === 2) for (var r = 0, c = i.length, d; r < c; r++)
    (d || !(r in i)) && (d || (d = Array.prototype.slice.call(i, 0, r)), d[r] = i[r]);
  return n.concat(d || Array.prototype.slice.call(i));
}
var cs = "right-scroll-bar-position", ds = "width-before-scroll-bar", ZE = "with-scroll-bars-hidden", JE = "--removed-body-scroll-bar-size";
function Uf(n, i) {
  return typeof n == "function" ? n(i) : n && (n.current = i), n;
}
function WE(n, i) {
  var o = x.useState(function() {
    return {
      // value
      value: n,
      // last callback
      callback: i,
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
  return o.callback = i, o.facade;
}
var eR = typeof window < "u" ? x.useLayoutEffect : x.useEffect, v0 = /* @__PURE__ */ new WeakMap();
function tR(n, i) {
  var o = WE(null, function(r) {
    return n.forEach(function(c) {
      return Uf(c, r);
    });
  });
  return eR(function() {
    var r = v0.get(o);
    if (r) {
      var c = new Set(r), d = new Set(n), f = o.current;
      c.forEach(function(p) {
        d.has(p) || Uf(p, null);
      }), d.forEach(function(p) {
        c.has(p) || Uf(p, f);
      });
    }
    v0.set(o, n);
  }, [n]), o;
}
function nR(n) {
  return n;
}
function lR(n, i) {
  i === void 0 && (i = nR);
  var o = [], r = !1, c = {
    read: function() {
      if (r)
        throw new Error("Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`.");
      return o.length ? o[o.length - 1] : n;
    },
    useMedium: function(d) {
      var f = i(d, r);
      return o.push(f), function() {
        o = o.filter(function(p) {
          return p !== f;
        });
      };
    },
    assignSyncMedium: function(d) {
      for (r = !0; o.length; ) {
        var f = o;
        o = [], f.forEach(d);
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
      r = !0;
      var f = [];
      if (o.length) {
        var p = o;
        o = [], p.forEach(d), f = o;
      }
      var h = function() {
        var b = f;
        f = [], b.forEach(d);
      }, y = function() {
        return Promise.resolve().then(h);
      };
      y(), o = {
        push: function(b) {
          f.push(b), y();
        },
        filter: function(b) {
          return f = f.filter(b), o;
        }
      };
    }
  };
  return c;
}
function aR(n) {
  n === void 0 && (n = {});
  var i = lR(null);
  return i.options = Qn({ async: !0, ssr: !1 }, n), i;
}
var Wx = function(n) {
  var i = n.sideCar, o = Jx(n, ["sideCar"]);
  if (!i)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var r = i.read();
  if (!r)
    throw new Error("Sidecar medium not found");
  return x.createElement(r, Qn({}, o));
};
Wx.isSideCarExport = !0;
function iR(n, i) {
  return n.useMedium(i), Wx;
}
var eb = aR(), If = function() {
}, Is = x.forwardRef(function(n, i) {
  var o = x.useRef(null), r = x.useState({
    onScrollCapture: If,
    onWheelCapture: If,
    onTouchMoveCapture: If
  }), c = r[0], d = r[1], f = n.forwardProps, p = n.children, h = n.className, y = n.removeScrollBar, b = n.enabled, v = n.shards, S = n.sideCar, w = n.noRelative, _ = n.noIsolation, E = n.inert, R = n.allowPinchZoom, T = n.as, D = T === void 0 ? "div" : T, O = n.gapMode, z = Jx(n, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), A = S, U = tR([o, i]), I = Qn(Qn({}, z), c);
  return x.createElement(
    x.Fragment,
    null,
    b && x.createElement(A, { sideCar: eb, removeScrollBar: y, shards: v, noRelative: w, noIsolation: _, inert: E, setCallbacks: d, allowPinchZoom: !!R, lockRef: o, gapMode: O }),
    f ? x.cloneElement(x.Children.only(p), Qn(Qn({}, I), { ref: U })) : x.createElement(D, Qn({}, I, { className: h, ref: U }), p)
  );
});
Is.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
Is.classNames = {
  fullWidth: ds,
  zeroRight: cs
};
var oR = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function rR() {
  if (!document)
    return null;
  var n = document.createElement("style");
  n.type = "text/css";
  var i = oR();
  return i && n.setAttribute("nonce", i), n;
}
function uR(n, i) {
  n.styleSheet ? n.styleSheet.cssText = i : n.appendChild(document.createTextNode(i));
}
function sR(n) {
  var i = document.head || document.getElementsByTagName("head")[0];
  i.appendChild(n);
}
var cR = function() {
  var n = 0, i = null;
  return {
    add: function(o) {
      n == 0 && (i = rR()) && (uR(i, o), sR(i)), n++;
    },
    remove: function() {
      n--, !n && i && (i.parentNode && i.parentNode.removeChild(i), i = null);
    }
  };
}, dR = function() {
  var n = cR();
  return function(i, o) {
    x.useEffect(function() {
      return n.add(i), function() {
        n.remove();
      };
    }, [i && o]);
  };
}, tb = function() {
  var n = dR(), i = function(o) {
    var r = o.styles, c = o.dynamic;
    return n(r, c), null;
  };
  return i;
}, fR = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, Lf = function(n) {
  return parseInt(n || "", 10) || 0;
}, pR = function(n) {
  var i = window.getComputedStyle(document.body), o = i[n === "padding" ? "paddingLeft" : "marginLeft"], r = i[n === "padding" ? "paddingTop" : "marginTop"], c = i[n === "padding" ? "paddingRight" : "marginRight"];
  return [Lf(o), Lf(r), Lf(c)];
}, gR = function(n) {
  if (n === void 0 && (n = "margin"), typeof window > "u")
    return fR;
  var i = pR(n), o = document.documentElement.clientWidth, r = window.innerWidth;
  return {
    left: i[0],
    top: i[1],
    right: i[2],
    gap: Math.max(0, r - o + i[2] - i[0])
  };
}, mR = tb(), Xi = "data-scroll-locked", hR = function(n, i, o, r) {
  var c = n.left, d = n.top, f = n.right, p = n.gap;
  return o === void 0 && (o = "margin"), `
  .`.concat(ZE, ` {
   overflow: hidden `).concat(r, `;
   padding-right: `).concat(p, "px ").concat(r, `;
  }
  body[`).concat(Xi, `] {
    overflow: hidden `).concat(r, `;
    overscroll-behavior: contain;
    `).concat([
    i && "position: relative ".concat(r, ";"),
    o === "margin" && `
    padding-left: `.concat(c, `px;
    padding-top: `).concat(d, `px;
    padding-right: `).concat(f, `px;
    margin-left:0;
    margin-top:0;
    margin-right: `).concat(p, "px ").concat(r, `;
    `),
    o === "padding" && "padding-right: ".concat(p, "px ").concat(r, ";")
  ].filter(Boolean).join(""), `
  }
  
  .`).concat(cs, ` {
    right: `).concat(p, "px ").concat(r, `;
  }
  
  .`).concat(ds, ` {
    margin-right: `).concat(p, "px ").concat(r, `;
  }
  
  .`).concat(cs, " .").concat(cs, ` {
    right: 0 `).concat(r, `;
  }
  
  .`).concat(ds, " .").concat(ds, ` {
    margin-right: 0 `).concat(r, `;
  }
  
  body[`).concat(Xi, `] {
    `).concat(JE, ": ").concat(p, `px;
  }
`);
}, y0 = function() {
  var n = parseInt(document.body.getAttribute(Xi) || "0", 10);
  return isFinite(n) ? n : 0;
}, vR = function() {
  x.useEffect(function() {
    return document.body.setAttribute(Xi, (y0() + 1).toString()), function() {
      var n = y0() - 1;
      n <= 0 ? document.body.removeAttribute(Xi) : document.body.setAttribute(Xi, n.toString());
    };
  }, []);
}, yR = function(n) {
  var i = n.noRelative, o = n.noImportant, r = n.gapMode, c = r === void 0 ? "margin" : r;
  vR();
  var d = x.useMemo(function() {
    return gR(c);
  }, [c]);
  return x.createElement(mR, { styles: hR(d, !i, c, o ? "" : "!important") });
}, rp = !1;
if (typeof window < "u")
  try {
    var ts = Object.defineProperty({}, "passive", {
      get: function() {
        return rp = !0, !0;
      }
    });
    window.addEventListener("test", ts, ts), window.removeEventListener("test", ts, ts);
  } catch {
    rp = !1;
  }
var Gi = rp ? { passive: !1 } : !1, xR = function(n) {
  return n.tagName === "TEXTAREA";
}, nb = function(n, i) {
  if (!(n instanceof Element))
    return !1;
  var o = window.getComputedStyle(n);
  return (
    // not-not-scrollable
    o[i] !== "hidden" && // contains scroll inside self
    !(o.overflowY === o.overflowX && !xR(n) && o[i] === "visible")
  );
}, bR = function(n) {
  return nb(n, "overflowY");
}, SR = function(n) {
  return nb(n, "overflowX");
}, x0 = function(n, i) {
  var o = i.ownerDocument, r = i;
  do {
    typeof ShadowRoot < "u" && r instanceof ShadowRoot && (r = r.host);
    var c = lb(n, r);
    if (c) {
      var d = ab(n, r), f = d[1], p = d[2];
      if (f > p)
        return !0;
    }
    r = r.parentNode;
  } while (r && r !== o.body);
  return !1;
}, CR = function(n) {
  var i = n.scrollTop, o = n.scrollHeight, r = n.clientHeight;
  return [
    i,
    o,
    r
  ];
}, wR = function(n) {
  var i = n.scrollLeft, o = n.scrollWidth, r = n.clientWidth;
  return [
    i,
    o,
    r
  ];
}, lb = function(n, i) {
  return n === "v" ? bR(i) : SR(i);
}, ab = function(n, i) {
  return n === "v" ? CR(i) : wR(i);
}, _R = function(n, i) {
  return n === "h" && i === "rtl" ? -1 : 1;
}, ER = function(n, i, o, r, c) {
  var d = _R(n, window.getComputedStyle(i).direction), f = d * r, p = o.target, h = i.contains(p), y = !1, b = f > 0, v = 0, S = 0;
  do {
    if (!p)
      break;
    var w = ab(n, p), _ = w[0], E = w[1], R = w[2], T = E - R - d * _;
    (_ || T) && lb(n, p) && (v += T, S += _);
    var D = p.parentNode;
    p = D && D.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? D.host : D;
  } while (
    // portaled content
    !h && p !== document.body || // self content
    h && (i.contains(p) || i === p)
  );
  return (b && Math.abs(v) < 1 || !b && Math.abs(S) < 1) && (y = !0), y;
}, ns = function(n) {
  return "changedTouches" in n ? [n.changedTouches[0].clientX, n.changedTouches[0].clientY] : [0, 0];
}, b0 = function(n) {
  return [n.deltaX, n.deltaY];
}, S0 = function(n) {
  return n && "current" in n ? n.current : n;
}, RR = function(n, i) {
  return n[0] === i[0] && n[1] === i[1];
}, TR = function(n) {
  return `
  .block-interactivity-`.concat(n, ` {pointer-events: none;}
  .allow-interactivity-`).concat(n, ` {pointer-events: all;}
`);
}, MR = 0, ki = [];
function AR(n) {
  var i = x.useRef([]), o = x.useRef([0, 0]), r = x.useRef(), c = x.useState(MR++)[0], d = x.useState(tb)[0], f = x.useRef(n);
  x.useEffect(function() {
    f.current = n;
  }, [n]), x.useEffect(function() {
    if (n.inert) {
      document.body.classList.add("block-interactivity-".concat(c));
      var E = KE([n.lockRef.current], (n.shards || []).map(S0), !0).filter(Boolean);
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
      return !f.current.allowPinchZoom;
    var T = ns(E), D = o.current, O = "deltaX" in E ? E.deltaX : D[0] - T[0], z = "deltaY" in E ? E.deltaY : D[1] - T[1], A, U = E.target, I = Math.abs(O) > Math.abs(z) ? "h" : "v";
    if ("touches" in E && I === "h" && U.type === "range")
      return !1;
    var G = window.getSelection(), Z = G && G.anchorNode, le = Z ? Z === U || Z.contains(U) : !1;
    if (le)
      return !1;
    var ie = x0(I, U);
    if (!ie)
      return !0;
    if (ie ? A = I : (A = I === "v" ? "h" : "v", ie = x0(I, U)), !ie)
      return !1;
    if (!r.current && "changedTouches" in E && (O || z) && (r.current = A), !A)
      return !0;
    var oe = r.current || A;
    return ER(oe, R, E, oe === "h" ? O : z);
  }, []), h = x.useCallback(function(E) {
    var R = E;
    if (!(!ki.length || ki[ki.length - 1] !== d)) {
      var T = "deltaY" in R ? b0(R) : ns(R), D = i.current.filter(function(A) {
        return A.name === R.type && (A.target === R.target || R.target === A.shadowParent) && RR(A.delta, T);
      })[0];
      if (D && D.should) {
        R.cancelable && R.preventDefault();
        return;
      }
      if (!D) {
        var O = (f.current.shards || []).map(S0).filter(Boolean).filter(function(A) {
          return A.contains(R.target);
        }), z = O.length > 0 ? p(R, O[0]) : !f.current.noIsolation;
        z && R.cancelable && R.preventDefault();
      }
    }
  }, []), y = x.useCallback(function(E, R, T, D) {
    var O = { name: E, delta: R, target: T, should: D, shadowParent: DR(T) };
    i.current.push(O), setTimeout(function() {
      i.current = i.current.filter(function(z) {
        return z !== O;
      });
    }, 1);
  }, []), b = x.useCallback(function(E) {
    o.current = ns(E), r.current = void 0;
  }, []), v = x.useCallback(function(E) {
    y(E.type, b0(E), E.target, p(E, n.lockRef.current));
  }, []), S = x.useCallback(function(E) {
    y(E.type, ns(E), E.target, p(E, n.lockRef.current));
  }, []);
  x.useEffect(function() {
    return ki.push(d), n.setCallbacks({
      onScrollCapture: v,
      onWheelCapture: v,
      onTouchMoveCapture: S
    }), document.addEventListener("wheel", h, Gi), document.addEventListener("touchmove", h, Gi), document.addEventListener("touchstart", b, Gi), function() {
      ki = ki.filter(function(E) {
        return E !== d;
      }), document.removeEventListener("wheel", h, Gi), document.removeEventListener("touchmove", h, Gi), document.removeEventListener("touchstart", b, Gi);
    };
  }, []);
  var w = n.removeScrollBar, _ = n.inert;
  return x.createElement(
    x.Fragment,
    null,
    _ ? x.createElement(d, { styles: TR(c) }) : null,
    w ? x.createElement(yR, { noRelative: n.noRelative, gapMode: n.gapMode }) : null
  );
}
function DR(n) {
  for (var i = null; n !== null; )
    n instanceof ShadowRoot && (i = n.host, n = n.host), n = n.parentNode;
  return i;
}
const OR = iR(eb, AR);
var xr = x.forwardRef(function(n, i) {
  return x.createElement(Is, Qn({}, n, { ref: i, sideCar: OR }));
});
xr.classNames = Is.classNames;
var jR = Object.defineProperty, tt = (n, i) => jR(n, "name", { value: i, configurable: !0 }), NR = ["Enter", " "], zR = ["ArrowDown", "PageUp", "Home"], ib = ["ArrowUp", "PageDown", "End"], UR = [...zR, ...ib], Ls = "Menu", [up, IR, LR] = /* @__PURE__ */ Cs(Ls), [Qa, ob] = /* @__PURE__ */ Un(Ls, [
  LR,
  lo,
  Fx
]), kp = lo(), rb = Fx(), [HR, br] = Qa(Ls), [PR, Fp] = Qa(Ls), VR = /* @__PURE__ */ tt((n) => {
  const { __scopeMenu: i, open: o = !1, children: r, dir: c, onOpenChange: d, modal: f = !0 } = n, p = kp(i), [h, y] = x.useState(null), b = x.useRef(!1), v = Rn(d), S = ws(c);
  return x.useEffect(() => {
    const w = /* @__PURE__ */ tt(() => {
      b.current = !0, document.addEventListener("pointerdown", _, { capture: !0, once: !0 }), document.addEventListener("pointermove", _, { capture: !0, once: !0 });
    }, "handleKeyDown"), _ = /* @__PURE__ */ tt(() => b.current = !1, "handlePointer");
    return document.addEventListener("keydown", w, { capture: !0 }), () => {
      document.removeEventListener("keydown", w, { capture: !0 }), document.removeEventListener("pointerdown", _, { capture: !0 }), document.removeEventListener("pointermove", _, { capture: !0 });
    };
  }, []), x.useEffect(() => {
    if (!o)
      return;
    const w = /* @__PURE__ */ tt(() => v(!1), "handleBlur");
    return window.addEventListener("blur", w), () => window.removeEventListener("blur", w);
  }, [o, v]), /* @__PURE__ */ g.jsx(Lp, { ...p, children: /* @__PURE__ */ g.jsx(
    HR,
    {
      scope: i,
      open: o,
      onOpenChange: v,
      content: h,
      onContentChange: y,
      children: /* @__PURE__ */ g.jsx(
        PR,
        {
          scope: i,
          onClose: x.useCallback(() => v(!1), [v]),
          isUsingKeyboardRef: b,
          dir: S,
          modal: f,
          children: r
        }
      )
    }
  ) });
}, "Menu"), BR = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ tt(function(i, o) {
    const { __scopeMenu: r, ...c } = i, d = kp(r);
    return /* @__PURE__ */ g.jsx(Hp, { ...d, ...c, ref: o });
  }, "MenuAnchor")
), ub = "MenuPortal", [qR, GR] = Qa(ub, {
  forceMount: void 0
}), kR = /* @__PURE__ */ tt((n) => {
  const { __scopeMenu: i, forceMount: o, children: r, container: c } = n, d = br(ub, i);
  return /* @__PURE__ */ g.jsx(qR, { scope: i, forceMount: o, children: /* @__PURE__ */ g.jsx(Tl, { present: o || d.open, children: /* @__PURE__ */ g.jsx(zs, { asChild: !0, container: c, children: r }) }) });
}, "MenuPortal"), ra = "MenuContent", [FR, sb] = Qa(ra), YR = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ tt(function(i, o) {
    const r = GR(ra, i.__scopeMenu), { forceMount: c = r.forceMount, ...d } = i, f = br(ra, i.__scopeMenu), p = Fp(ra, i.__scopeMenu);
    return /* @__PURE__ */ g.jsx(up.Provider, { scope: i.__scopeMenu, children: /* @__PURE__ */ g.jsx(Tl, { present: c || f.open, children: /* @__PURE__ */ g.jsx(up.Slot, { scope: i.__scopeMenu, children: p.modal ? /* @__PURE__ */ g.jsx($R, { ...d, ref: o }) : /* @__PURE__ */ g.jsx(XR, { ...d, ref: o }) }) }) });
  }, "MenuContent")
), $R = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ tt(function(i, o) {
    const r = br(ra, i.__scopeMenu), c = x.useRef(null), d = qe(o, c);
    return x.useEffect(() => {
      const f = c.current;
      if (f) {
        const p = f.ownerDocument;
        return ao(/* @__PURE__ */ new Set([f]), p.body);
      }
    }, []), /* @__PURE__ */ g.jsx(
      cb,
      {
        ...i,
        ref: d,
        trapFocus: r.open,
        disableOutsidePointerEvents: r.open,
        disableOutsideScroll: !0,
        onFocusOutside: we(
          i.onFocusOutside,
          (f) => f.preventDefault(),
          { checkForDefaultPrevented: !1 }
        ),
        onDismiss: () => r.onOpenChange(!1)
      }
    );
  }, "MenuRootContentModal")
), XR = /* @__PURE__ */ x.forwardRef(/* @__PURE__ */ tt(function(i, o) {
  const r = br(ra, i.__scopeMenu);
  return /* @__PURE__ */ g.jsx(
    cb,
    {
      ...i,
      ref: o,
      trapFocus: !1,
      disableOutsidePointerEvents: !1,
      disableOutsideScroll: !1,
      onDismiss: () => r.onOpenChange(!1)
    }
  );
}, "MenuRootContentNonModal")), QR = /* @__PURE__ */ Zn("MenuContent.ScrollLock"), cb = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ tt(function(i, o) {
    const {
      __scopeMenu: r,
      loop: c = !1,
      trapFocus: d,
      onOpenAutoFocus: f,
      onCloseAutoFocus: p,
      disableOutsidePointerEvents: h,
      onEntryFocus: y,
      onEscapeKeyDown: b,
      onPointerDownOutside: v,
      onFocusOutside: S,
      onInteractOutside: w,
      onDismiss: _,
      disableOutsideScroll: E,
      ...R
    } = i, T = br(ra, r), D = Fp(ra, r), O = kp(r), z = rb(r), A = IR(r), [U, I] = x.useState(null), G = x.useRef(null), [Z, le] = x.useState(null);
    Mp(Z);
    const { nodes: ie, registry: oe } = Ts(), fe = !!(d || E), me = qe(
      o,
      G,
      T.onContentChange,
      le
    ), ye = x.useRef(0), F = x.useRef(""), te = x.useRef(0), J = x.useRef(null), de = x.useRef("right"), ne = x.useRef(0), _e = x.useMemo(
      () => E ? [G, ...ie.map(($) => ({ current: $ }))] : [],
      [G, ie, E]
    ), je = E ? xr : x.Fragment, ke = E ? {
      as: QR,
      allowPinchZoom: !0,
      shards: _e
    } : void 0, j = /* @__PURE__ */ tt(($) => {
      var K, xe;
      const ee = F.current + $, ue = A().filter((ge) => !ge.disabled), he = document.activeElement, W = (K = ue.find((ge) => ge.ref.current === he)) == null ? void 0 : K.textValue, ae = ue.map((ge) => ge.textValue), se = mb(ae, ee, W), Se = (xe = ue.find((ge) => ge.textValue === se)) == null ? void 0 : xe.ref.current;
      function Ce(ge) {
        F.current = ge, window.clearTimeout(ye.current), ge !== "" && (ye.current = window.setTimeout(() => Ce(""), 1e3));
      }
      tt(Ce, "updateSearch"), Ce(ee), Se && setTimeout(() => Se.focus());
    }, "handleTypeaheadSearch");
    x.useEffect(() => () => window.clearTimeout(ye.current), []), eo();
    const Y = x.useCallback(($) => {
      var he, W;
      let ee = de.current;
      return $.type === "pointerleave" && $.clientX !== ne.current && (ee = $.clientX > ne.current ? "right" : "left"), ee === ((he = J.current) == null ? void 0 : he.side) && vb($, (W = J.current) == null ? void 0 : W.area);
    }, []);
    return /* @__PURE__ */ g.jsx(
      FR,
      {
        scope: r,
        searchRef: F,
        onItemEnter: x.useCallback(
          ($) => {
            (!T.open || Y($)) && $.preventDefault();
          },
          [T.open, Y]
        ),
        onItemLeave: x.useCallback(
          ($) => {
            var ee;
            !T.open || Y($) || ((ee = G.current) == null || ee.focus(), I(null));
          },
          [T.open, Y]
        ),
        onTriggerLeave: x.useCallback(
          ($) => {
            Y($) && $.preventDefault();
          },
          [Y]
        ),
        pointerGraceTimerRef: te,
        onPointerGraceIntentChange: x.useCallback(($) => {
          J.current = $;
        }, []),
        children: /* @__PURE__ */ g.jsx(Rs, { registry: fe ? oe : null, children: /* @__PURE__ */ g.jsx(je, { ...ke, children: /* @__PURE__ */ g.jsx(
          Es,
          {
            asChild: !0,
            trapped: d,
            branches: ie,
            onMountAutoFocus: we(f, ($) => {
              var ee;
              $.preventDefault(), (ee = G.current) == null || ee.focus({ preventScroll: !0 });
            }),
            onUnmountAutoFocus: p,
            children: /* @__PURE__ */ g.jsx(
              _s,
              {
                asChild: !0,
                disableOutsidePointerEvents: h,
                onEscapeKeyDown: b,
                onPointerDownOutside: v,
                onFocusOutside: S,
                onInteractOutside: w,
                onDismiss: _,
                children: /* @__PURE__ */ g.jsx(
                  PE,
                  {
                    asChild: !0,
                    ...z,
                    dir: D.dir,
                    orientation: "vertical",
                    loop: c,
                    currentTabStopId: U,
                    onCurrentTabStopIdChange: I,
                    onEntryFocus: we(y, ($) => {
                      D.isUsingKeyboardRef.current || $.preventDefault();
                    }),
                    preventScrollOnEntryFocus: !0,
                    children: /* @__PURE__ */ g.jsx(
                      Pp,
                      {
                        role: "menu",
                        "aria-orientation": "vertical",
                        "data-state": db(T.open),
                        "data-radix-menu-content": "",
                        dir: D.dir,
                        ...O,
                        ...R,
                        ref: me,
                        style: { outline: "none", ...R.style },
                        onKeyDown: we(R.onKeyDown, ($) => {
                          const ue = $.target.closest("[data-radix-menu-content]") === $.currentTarget, he = $.ctrlKey || $.altKey || $.metaKey, W = $.key.length === 1;
                          ue && ($.key === "Tab" && $.preventDefault(), !he && W && j($.key));
                          const ae = G.current;
                          if ($.target !== ae || !UR.includes($.key)) return;
                          $.preventDefault();
                          const Se = A().filter((Ce) => !Ce.disabled).map((Ce) => Ce.ref.current);
                          ib.includes($.key) && Se.reverse(), pb(Se);
                        }),
                        onBlur: we(i.onBlur, ($) => {
                          $.currentTarget.contains($.target) || (window.clearTimeout(ye.current), F.current = "");
                        }),
                        onPointerMove: we(
                          i.onPointerMove,
                          hs(($) => {
                            const ee = $.target, ue = ne.current !== $.clientX;
                            if ($.currentTarget.contains(ee) && ue) {
                              const he = $.clientX > ne.current ? "right" : "left";
                              de.current = he, ne.current = $.clientX;
                            }
                          })
                        )
                      }
                    )
                  }
                )
              }
            )
          }
        ) }) })
      }
    );
  }, "MenuContentImpl")
), sp = "MenuItem", C0 = "menu.itemSelect", KR = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ tt(function(i, o) {
    const { disabled: r = !1, onSelect: c, ...d } = i, f = x.useRef(null), p = Fp(sp, i.__scopeMenu), h = sb(sp, i.__scopeMenu), y = qe(o, f), b = x.useRef(!1), v = /* @__PURE__ */ tt(() => {
      const S = f.current;
      if (!r && S) {
        const w = new CustomEvent(C0, { bubbles: !0, cancelable: !0 });
        S.addEventListener(C0, (_) => c == null ? void 0 : c(_), { once: !0 }), _p(S, w), w.defaultPrevented ? b.current = !1 : p.onClose();
      }
    }, "handleSelect");
    return /* @__PURE__ */ g.jsx(
      ZR,
      {
        ...d,
        ref: y,
        disabled: r,
        onClick: we(i.onClick, v),
        onPointerDown: (S) => {
          var w;
          (w = i.onPointerDown) == null || w.call(i, S), b.current = !0;
        },
        onPointerUp: we(i.onPointerUp, (S) => {
          var w;
          b.current || (w = S.currentTarget) == null || w.click();
        }),
        onKeyDown: we(i.onKeyDown, (S) => {
          r || S.target !== S.currentTarget || h.searchRef.current !== "" && S.key === " " || NR.includes(S.key) && (S.currentTarget.click(), S.preventDefault());
        })
      }
    );
  }, "MenuItem")
), ZR = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ tt(function(i, o) {
    const { __scopeMenu: r, disabled: c = !1, textValue: d, ...f } = i, p = sb(sp, r), h = rb(r), y = x.useRef(null), b = qe(o, y), [v, S] = x.useState(!1), [w, _] = x.useState("");
    return x.useEffect(() => {
      const E = y.current;
      E && _((E.textContent ?? "").trim());
    }, [f.children]), /* @__PURE__ */ g.jsx(
      up.ItemSlot,
      {
        scope: r,
        disabled: c,
        textValue: d ?? w,
        children: /* @__PURE__ */ g.jsx(qE, { asChild: !0, ...h, focusable: !c, children: /* @__PURE__ */ g.jsx(
          et.div,
          {
            role: "menuitem",
            "data-highlighted": v ? "" : void 0,
            "aria-disabled": c || void 0,
            "data-disabled": c ? "" : void 0,
            ...f,
            ref: b,
            onPointerMove: we(
              i.onPointerMove,
              hs((E) => {
                c ? p.onItemLeave(E) : (p.onItemEnter(E), E.defaultPrevented || E.currentTarget.focus({ preventScroll: !0 }));
              })
            ),
            onPointerLeave: we(
              i.onPointerLeave,
              hs((E) => p.onItemLeave(E))
            ),
            onFocus: we(i.onFocus, () => S(!0)),
            onBlur: we(i.onBlur, () => S(!1))
          }
        ) })
      }
    );
  }, "MenuItemImpl")
), JR = "MenuRadioGroup", [T2, M2] = Qa(
  JR,
  { value: void 0, onValueChange: /* @__PURE__ */ tt(() => {
  }, "onValueChange") }
), WR = "MenuItemIndicator", [A2, D2] = Qa(
  WR,
  { checked: !1 }
), eT = "MenuSub", [O2, j2] = Qa(eT);
function db(n) {
  return n ? "open" : "closed";
}
tt(db, "getOpenState");
function fb(n) {
  return n === "indeterminate";
}
tt(fb, "isIndeterminate");
function tT(n) {
  return fb(n) ? "indeterminate" : n ? "checked" : "unchecked";
}
tt(tT, "getCheckedState");
function pb(n) {
  const i = document.activeElement;
  for (const o of n)
    if (o === i || (o.focus(), document.activeElement !== i)) return;
}
tt(pb, "focusFirst");
function gb(n, i) {
  return n.map((o, r) => n[(i + r) % n.length]);
}
tt(gb, "wrapArray");
function mb(n, i, o) {
  const c = i.length > 1 && Array.from(i).every((y) => y === i[0]) ? i[0] : i, d = o ? n.indexOf(o) : -1;
  let f = gb(n, Math.max(d, 0));
  c.length === 1 && (f = f.filter((y) => y !== o));
  const h = f.find(
    (y) => y.toLowerCase().startsWith(c.toLowerCase())
  );
  return h !== o ? h : void 0;
}
tt(mb, "getNextMatch");
function hb(n, i) {
  const { x: o, y: r } = n;
  let c = !1;
  for (let d = 0, f = i.length - 1; d < i.length; f = d++) {
    const p = i[d], h = i[f], y = p.x, b = p.y, v = h.x, S = h.y;
    b > r != S > r && o < (v - y) * (r - b) / (S - b) + y && (c = !c);
  }
  return c;
}
tt(hb, "isPointInPolygon");
function vb(n, i) {
  if (!i) return !1;
  const o = { x: n.clientX, y: n.clientY };
  return hb(o, i);
}
tt(vb, "isPointerInGraceArea");
function hs(n) {
  return (i) => i.pointerType === "mouse" ? n(i) : void 0;
}
tt(hs, "whenMouse");
var nT = Object.defineProperty, Sr = (n, i) => nT(n, "name", { value: i, configurable: !0 }), Yp = "DropdownMenu", [lT, N2] = /* @__PURE__ */ Un(
  Yp,
  [ob]
), Cr = ob(), [aT, yb] = lT(Yp), iT = /* @__PURE__ */ Sr((n) => {
  const {
    __scopeDropdownMenu: i,
    children: o,
    dir: r,
    open: c,
    defaultOpen: d,
    onOpenChange: f,
    modal: p = !0
  } = n, h = Cr(i), y = x.useRef(null), [b, v] = sa({
    prop: c,
    defaultProp: d ?? !1,
    onChange: f,
    caller: Yp
  });
  return /* @__PURE__ */ g.jsx(
    aT,
    {
      scope: i,
      triggerId: En(),
      triggerRef: y,
      contentId: En(),
      open: b,
      onOpenChange: v,
      onOpenToggle: x.useCallback(() => v((S) => !S), [v]),
      modal: p,
      children: /* @__PURE__ */ g.jsx(VR, { ...h, open: b, onOpenChange: v, dir: r, modal: p, children: o })
    }
  );
}, "DropdownMenu"), oT = "DropdownMenuTrigger", rT = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Sr(function(i, o) {
    const { __scopeDropdownMenu: r, disabled: c = !1, ...d } = i, f = yb(oT, r), p = Cr(r), h = qe(o, f.triggerRef);
    return /* @__PURE__ */ g.jsx(BR, { asChild: !0, ...p, children: /* @__PURE__ */ g.jsx(
      et.button,
      {
        type: "button",
        id: f.triggerId,
        "aria-haspopup": "menu",
        "aria-expanded": f.open,
        "aria-controls": f.open ? f.contentId : void 0,
        "data-state": f.open ? "open" : "closed",
        "data-disabled": c ? "" : void 0,
        disabled: c,
        ...d,
        ref: h,
        onPointerDown: we(i.onPointerDown, (y) => {
          !c && y.button === 0 && y.ctrlKey === !1 && (f.onOpenToggle(), f.open || y.preventDefault());
        }),
        onKeyDown: we(i.onKeyDown, (y) => {
          c || (["Enter", " "].includes(y.key) && f.onOpenToggle(), y.key === "ArrowDown" && f.onOpenChange(!0), ["Enter", " ", "ArrowDown"].includes(y.key) && y.preventDefault());
        })
      }
    ) });
  }, "DropdownMenuTrigger")
), uT = /* @__PURE__ */ Sr((n) => {
  const { __scopeDropdownMenu: i, ...o } = n, r = Cr(i);
  return /* @__PURE__ */ g.jsx(kR, { ...r, ...o });
}, "DropdownMenuPortal"), sT = "DropdownMenuContent", cT = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Sr(function(i, o) {
    const { __scopeDropdownMenu: r, ...c } = i, d = yb(sT, r), f = Cr(r), p = x.useRef(!1);
    return /* @__PURE__ */ g.jsx(
      YR,
      {
        id: d.contentId,
        "aria-labelledby": d.triggerId,
        ...f,
        ...c,
        ref: o,
        onCloseAutoFocus: we(i.onCloseAutoFocus, (h) => {
          var y;
          p.current || (y = d.triggerRef.current) == null || y.focus(), p.current = !1, h.preventDefault();
        }),
        onInteractOutside: we(i.onInteractOutside, (h) => {
          const y = h.detail.originalEvent, b = y.button === 0 && y.ctrlKey === !0, v = y.button === 2 || b;
          (!d.modal || v) && (p.current = !0);
        }),
        style: {
          ...i.style,
          "--radix-dropdown-menu-content-transform-origin": "var(--radix-popper-transform-origin)",
          "--radix-dropdown-menu-content-available-width": "var(--radix-popper-available-width)",
          "--radix-dropdown-menu-content-available-height": "var(--radix-popper-available-height)",
          "--radix-dropdown-menu-trigger-width": "var(--radix-popper-anchor-width)",
          "--radix-dropdown-menu-trigger-height": "var(--radix-popper-anchor-height)"
        }
      }
    );
  }, "DropdownMenuContent")
), dT = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Sr(function(i, o) {
    const { __scopeDropdownMenu: r, ...c } = i, d = Cr(r);
    return /* @__PURE__ */ g.jsx(KR, { ...d, ...c, ref: o });
  }, "DropdownMenuItem")
), fT = Object.defineProperty, El = (n, i) => fT(n, "name", { value: i, configurable: !0 }), $p = "Checkbox", [pT, z2] = /* @__PURE__ */ Un($p), [gT, Xp] = pT($p);
function xb(n) {
  const {
    __scopeCheckbox: i,
    checked: o,
    children: r,
    defaultChecked: c,
    disabled: d,
    form: f,
    name: p,
    onCheckedChange: h,
    required: y,
    value: b = "on",
    // @ts-expect-error
    internal_do_not_use_render: v
  } = n, [S, w] = sa({
    prop: o,
    defaultProp: c ?? !1,
    onChange: h,
    caller: $p
  }), [_, E] = x.useState(null), [R, T] = x.useState(null), [D, O] = x.useState(null), z = Gx(), A = _ ? !!f || !!_.closest("form") : (
    // We set this to true by default so that events bubble to forms without JS (SSR)
    !z
  ), U = {
    checked: S,
    disabled: d,
    setChecked: w,
    control: _,
    setControl: E,
    name: p,
    form: f,
    value: b,
    userClick: D,
    onUserClick: O,
    required: y,
    defaultChecked: _n(c) ? !1 : c,
    isFormControl: A,
    bubbleInput: R,
    setBubbleInput: T
  };
  return /* @__PURE__ */ g.jsx(
    gT,
    {
      scope: i,
      ...U,
      children: bb(v) ? v(U) : r
    }
  );
}
El(xb, "CheckboxProvider");
var mT = "CheckboxTrigger", hT = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ El(function({ __scopeCheckbox: i, onKeyDown: o, onClick: r, ...c }, d) {
    const {
      control: f,
      value: p,
      disabled: h,
      checked: y,
      required: b,
      setControl: v,
      setChecked: S,
      onUserClick: w,
      isFormControl: _,
      bubbleInput: E
    } = Xp(mT, i), R = qe(d, v), T = x.useRef(y);
    return x.useEffect(() => {
      const D = f == null ? void 0 : f.form;
      if (D) {
        const O = /* @__PURE__ */ El(() => S(T.current), "reset");
        return D.addEventListener("reset", O), () => D.removeEventListener("reset", O);
      }
    }, [f, S]), /* @__PURE__ */ g.jsx(
      et.button,
      {
        type: "button",
        role: "checkbox",
        "aria-checked": _n(y) ? "mixed" : y,
        "aria-required": b,
        "data-state": Qp(y),
        "data-disabled": h ? "" : void 0,
        disabled: h,
        value: p,
        ...c,
        ref: R,
        onKeyDown: we(o, (D) => {
          D.key === "Enter" && D.preventDefault();
        }),
        onClick: we(r, (D) => {
          const O = D.isPropagationStopped();
          w({
            requestedChecked: _n(y) ? !0 : !y,
            hasConsumerStoppedPropagation: O
          }), S((z) => _n(z) ? !0 : !z), E && _ && (O || D.stopPropagation());
        })
      }
    );
  }, "CheckboxTrigger")
), vT = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ El(function(i, o) {
    const {
      __scopeCheckbox: r,
      name: c,
      checked: d,
      defaultChecked: f,
      required: p,
      disabled: h,
      value: y,
      onCheckedChange: b,
      form: v,
      ...S
    } = i;
    return /* @__PURE__ */ g.jsx(
      xb,
      {
        __scopeCheckbox: r,
        checked: d,
        defaultChecked: f,
        disabled: h,
        required: p,
        onCheckedChange: b,
        name: c,
        form: v,
        value: y,
        internal_do_not_use_render: ({ isFormControl: w }) => /* @__PURE__ */ g.jsxs(g.Fragment, { children: [
          /* @__PURE__ */ g.jsx(
            hT,
            {
              ...S,
              ref: o,
              __scopeCheckbox: r
            }
          ),
          w && /* @__PURE__ */ g.jsx(
            ST,
            {
              __scopeCheckbox: r
            }
          )
        ] })
      }
    );
  }, "Checkbox")
), yT = "CheckboxIndicator", xT = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ El(function(i, o) {
    const { __scopeCheckbox: r, forceMount: c, ...d } = i, f = Xp(yT, r);
    return /* @__PURE__ */ g.jsx(
      Tl,
      {
        present: c || _n(f.checked) || f.checked === !0,
        children: /* @__PURE__ */ g.jsx(
          et.span,
          {
            "data-state": Qp(f.checked),
            "data-disabled": f.disabled ? "" : void 0,
            ...d,
            ref: o,
            style: { pointerEvents: "none", ...i.style }
          }
        )
      }
    );
  }, "CheckboxIndicator")
), bT = "CheckboxBubbleInput", ST = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ El(function({ __scopeCheckbox: i, onClick: o, ...r }, c) {
    const {
      control: d,
      userClick: f,
      checked: p,
      defaultChecked: h,
      required: y,
      disabled: b,
      name: v,
      value: S,
      form: w,
      bubbleInput: _,
      setBubbleInput: E
    } = Xp(bT, i), R = qe(c, E), T = Ip(d), D = x.useRef(!1), O = x.useRef(p), z = x.useRef(f), A = x.useRef(null);
    x.useEffect(() => {
      const I = _;
      if (!I) return;
      const G = window.HTMLInputElement.prototype, le = Object.getOwnPropertyDescriptor(
        G,
        "checked"
      ).set;
      if (!le) return;
      const ie = O.current !== p;
      O.current = p;
      const oe = f !== null && f !== z.current;
      if (z.current = f, oe)
        A.current = ie ? null : f, ie && (I.indeterminate = _n(p), le.call(I, _n(p) ? !1 : p)), I.dispatchEvent(
          new Event("click", { bubbles: !f.hasConsumerStoppedPropagation })
        );
      else if (ie) {
        const fe = A.current;
        A.current = null;
        const me = (fe == null ? void 0 : fe.requestedChecked) === p;
        D.current = !0, I.indeterminate = _n(p), le.call(I, _n(p) ? !1 : p), I.dispatchEvent(
          new Event("click", {
            bubbles: !(me && fe.hasConsumerStoppedPropagation)
          })
        ), D.current = !1;
      }
    }, [_, p, f]);
    const U = x.useRef(_n(p) ? !1 : p);
    return /* @__PURE__ */ g.jsx(
      et.input,
      {
        type: "checkbox",
        "aria-hidden": !0,
        defaultChecked: h ?? U.current,
        required: y,
        disabled: b,
        name: v,
        value: S,
        form: w,
        ...r,
        tabIndex: -1,
        ref: R,
        onClick: we(o, (I) => {
          D.current && I.stopPropagation();
        }),
        style: {
          ...r.style,
          ...T,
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
function bb(n) {
  return typeof n == "function";
}
El(bb, "isFunction");
function _n(n) {
  return n === "indeterminate";
}
El(_n, "isIndeterminate");
function Qp(n) {
  return _n(n) ? "indeterminate" : n ? "checked" : "unchecked";
}
El(Qp, "getState");
var CT = Object.defineProperty, Xt = (n, i) => CT(n, "name", { value: i, configurable: !0 }), Kp = "Dialog", [Sb, U2] = /* @__PURE__ */ Un(Kp), [wT, tl] = Sb(Kp), _T = /* @__PURE__ */ Xt((n) => {
  const {
    __scopeDialog: i,
    children: o,
    open: r,
    defaultOpen: c,
    onOpenChange: d,
    modal: f = !0
  } = n, p = x.useRef(null), h = x.useRef(null), { nodes: y, registry: b } = Ts(), [v, S] = sa({
    prop: r,
    defaultProp: c ?? !1,
    onChange: d,
    caller: Kp
  }), w = En(), _ = En(), [E, R] = x.useState(w), [T, D] = x.useState(_), [O, z] = x.useState(() => /* @__PURE__ */ new Set()), [A, U] = x.useState(0);
  return /* @__PURE__ */ g.jsx(
    wT,
    {
      scope: i,
      triggerRef: p,
      contentRef: h,
      contentId: T || _,
      setContentId: D,
      titleId: E || w,
      setTitleId: R,
      descriptionIds: O,
      setDescriptionIds: z,
      titlePresent: A > 0,
      descriptionPresent: O.size > 0,
      setTitleCount: U,
      open: v,
      onOpenChange: S,
      onOpenToggle: x.useCallback(() => S((I) => !I), [S]),
      modal: f,
      branchNodes: y,
      branchRegistry: b,
      children: o
    }
  );
}, "Dialog"), Cb = "DialogPortal", [ET, wb] = Sb(Cb, {
  forceMount: void 0
}), RT = /* @__PURE__ */ Xt((n) => {
  const { __scopeDialog: i, forceMount: o, children: r, container: c } = n, d = tl(Cb, i);
  return /* @__PURE__ */ g.jsx(ET, { scope: i, forceMount: o, children: x.Children.map(r, (f) => /* @__PURE__ */ g.jsx(Tl, { present: o || d.open, children: /* @__PURE__ */ g.jsx(zs, { asChild: !0, container: c, children: f }) })) });
}, "DialogPortal"), cp = "DialogOverlay", TT = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ Xt(function(i, o) {
    const r = wb(cp, i.__scopeDialog), { forceMount: c = r.forceMount, ...d } = i, f = tl(cp, i.__scopeDialog);
    return f.modal ? /* @__PURE__ */ g.jsx(Tl, { present: c || f.open, children: /* @__PURE__ */ g.jsx(AT, { ...d, ref: o }) }) : null;
  }, "DialogOverlay")
), MT = /* @__PURE__ */ Zn("DialogOverlay.RemoveScroll"), AT = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Xt(function(i, o) {
    const { __scopeDialog: r, ...c } = i, d = tl(cp, r), f = sx(), p = qe(o, f);
    return (
      // Make sure `Content` is scrollable even when it doesn't live inside
      // `RemoveScroll` (eg. when `Overlay` and `Content` are siblings). Nested
      // layers are registered as branches and added as shards so they remain
      // scrollable too. See https://github.com/radix-ui/primitives/issues/3423
      /* @__PURE__ */ g.jsx(
        xr,
        {
          as: MT,
          allowPinchZoom: !0,
          shards: x.useMemo(
            () => [d.contentRef, ...d.branchNodes.map((h) => ({ current: h }))],
            [d.contentRef, d.branchNodes]
          ),
          children: /* @__PURE__ */ g.jsx(
            et.div,
            {
              "data-state": Zp(d.open),
              ...c,
              ref: p,
              style: { pointerEvents: "auto", ...c.style }
            }
          )
        }
      )
    );
  }, "DialogOverlayImpl")
), pr = "DialogContent", DT = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ Xt(function(i, o) {
    const r = wb(pr, i.__scopeDialog), { forceMount: c = r.forceMount, ...d } = i, f = tl(pr, i.__scopeDialog);
    return /* @__PURE__ */ g.jsx(Tl, { present: c || f.open, children: f.modal ? /* @__PURE__ */ g.jsx(OT, { ...d, ref: o }) : /* @__PURE__ */ g.jsx(jT, { ...d, ref: o }) });
  }, "DialogContent")
), OT = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Xt(function(i, o) {
    const r = tl(pr, i.__scopeDialog), c = x.useRef(null), d = qe(o, r.contentRef, c);
    return x.useEffect(() => {
      const f = c.current;
      if (f) {
        const p = f.ownerDocument;
        return ao(/* @__PURE__ */ new Set([f]), p.body);
      }
    }, []), /* @__PURE__ */ g.jsx(
      _b,
      {
        ...i,
        ref: d,
        trapFocus: r.open,
        disableOutsidePointerEvents: r.open,
        onCloseAutoFocus: we(i.onCloseAutoFocus, (f) => {
          var p;
          f.preventDefault(), (p = r.triggerRef.current) == null || p.focus();
        }),
        onPointerDownOutside: we(i.onPointerDownOutside, (f) => {
          const p = f.detail.originalEvent, h = p.button === 0 && p.ctrlKey === !0;
          (p.button === 2 || h) && f.preventDefault();
        }),
        onFocusOutside: we(
          i.onFocusOutside,
          (f) => f.preventDefault()
        )
      }
    );
  }, "DialogContentModal")
), jT = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Xt(function(i, o) {
    const r = tl(pr, i.__scopeDialog), c = x.useRef(!1), d = x.useRef(!1);
    return /* @__PURE__ */ g.jsx(
      _b,
      {
        ...i,
        ref: o,
        trapFocus: !1,
        disableOutsidePointerEvents: !1,
        onCloseAutoFocus: (f) => {
          var p, h;
          (p = i.onCloseAutoFocus) == null || p.call(i, f), f.defaultPrevented || (c.current || (h = r.triggerRef.current) == null || h.focus(), f.preventDefault()), c.current = !1, d.current = !1;
        },
        onInteractOutside: (f) => {
          var y, b;
          (y = i.onInteractOutside) == null || y.call(i, f), f.defaultPrevented || (c.current = !0, f.detail.originalEvent.type === "pointerdown" && (d.current = !0));
          const p = f.target;
          ((b = r.triggerRef.current) == null ? void 0 : b.contains(p)) && f.preventDefault(), f.detail.originalEvent.type === "focusin" && d.current && f.preventDefault();
        }
      }
    );
  }, "DialogContentNonModal")
), _b = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Xt(function(i, o) {
    const {
      __scopeDialog: r,
      trapFocus: c,
      onOpenAutoFocus: d,
      onCloseAutoFocus: f,
      "aria-describedby": p,
      children: h,
      id: y,
      ...b
    } = i, v = tl(pr, r);
    eo();
    const { setContentId: S } = v;
    return ot(() => (S(Hs(y) || void 0), () => S(void 0)), [y, S]), /* @__PURE__ */ g.jsx(Rs, { registry: v.branchRegistry, children: /* @__PURE__ */ g.jsx(
      Es,
      {
        asChild: !0,
        loop: !0,
        trapped: c,
        branches: v.branchNodes,
        onMountAutoFocus: d,
        onUnmountAutoFocus: f,
        children: /* @__PURE__ */ g.jsx(
          _s,
          {
            role: "dialog",
            id: v.contentId,
            "aria-labelledby": v.titlePresent ? v.titleId : void 0,
            "aria-describedby": v.descriptionPresent ? Eb(p, ...v.descriptionIds) : p,
            "data-state": Zp(v.open),
            ...b,
            ref: o,
            deferPointerDownOutside: !0,
            onDismiss: () => v.onOpenChange(!1),
            children: h
          }
        )
      }
    ) });
  }, "DialogContentImpl")
), NT = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ Xt(function(i, o) {
    const { __scopeDialog: r, id: c, ...d } = i, f = tl("DialogTitle", r), { setTitleCount: p, setTitleId: h } = f;
    return ot(() => (p((y) => y + 1), () => p((y) => y - 1)), [p]), ot(() => (h(Hs(c) || void 0), () => h(void 0)), [c, h]), /* @__PURE__ */ g.jsx(et.h2, { id: f.titleId, ...d, ref: o });
  }, "DialogTitle")
), zT = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Xt(function(i, o) {
    const { __scopeDialog: r, id: c, ...d } = i, f = tl("DialogDescription", r), { setDescriptionIds: p } = f, h = En(), y = Hs(c) || h;
    return ot(() => (p((b) => {
      if (b.has(y))
        return b;
      const v = new Set(b);
      return v.add(y), v;
    }), () => {
      p((b) => {
        const v = new Set(b);
        return v.delete(y), v.size === b.size ? b : v;
      });
    }), [p, y]), /* @__PURE__ */ g.jsx(et.p, { id: y, ...d, ref: o });
  }, "DialogDescription")
), UT = "DialogClose", IT = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ Xt(function(i, o) {
    const { __scopeDialog: r, ...c } = i, d = tl(UT, r);
    return /* @__PURE__ */ g.jsx(
      et.button,
      {
        type: "button",
        ...c,
        ref: o,
        onClick: we(i.onClick, () => d.onOpenChange(!1))
      }
    );
  }, "DialogClose")
);
function Eb(...n) {
  const i = /* @__PURE__ */ new Set();
  for (const o of n)
    if (typeof o == "string")
      for (const r of o.trim().split(/\s+/))
        r && i.add(r);
  return i.size > 0 ? Array.from(i).join(" ") : void 0;
}
Xt(Eb, "concatAriaDescribedby");
function Zp(n) {
  return n ? "open" : "closed";
}
Xt(Zp, "getState");
function Hs(n) {
  return typeof n == "number" ? String(n) : n;
}
Xt(Hs, "toValidId");
var LT = Object.defineProperty, Al = (n, i) => LT(n, "name", { value: i, configurable: !0 }), Jp = "Popover", [Rb, I2] = /* @__PURE__ */ Un(Jp, [
  lo
]), Wp = lo(), [HT, io] = Rb(Jp), PT = /* @__PURE__ */ Al((n) => {
  const {
    __scopePopover: i,
    children: o,
    open: r,
    defaultOpen: c,
    onOpenChange: d,
    modal: f = !1
  } = n, p = Wp(i), h = x.useRef(null), [y, b] = x.useState(!1), [v, S] = x.useState(0), [w, _] = x.useState(0), [E, R] = sa({
    prop: r,
    defaultProp: c ?? !1,
    onChange: d,
    caller: Jp
  });
  return /* @__PURE__ */ g.jsx(Lp, { ...p, children: /* @__PURE__ */ g.jsx(
    HT,
    {
      scope: i,
      contentId: En(),
      titleId: En(),
      descriptionId: En(),
      titlePresent: v > 0,
      descriptionPresent: w > 0,
      setTitleCount: S,
      setDescriptionCount: _,
      triggerRef: h,
      open: E,
      onOpenChange: R,
      onOpenToggle: x.useCallback(() => R((T) => !T), [R]),
      hasCustomAnchor: y,
      onCustomAnchorAdd: x.useCallback(() => b(!0), []),
      onCustomAnchorRemove: x.useCallback(() => b(!1), []),
      modal: f,
      children: o
    }
  ) });
}, "Popover"), VT = "PopoverTrigger", BT = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ Al(function(i, o) {
    const { __scopePopover: r, ...c } = i, d = io(VT, r), f = Wp(r), p = qe(o, d.triggerRef), h = /* @__PURE__ */ g.jsx(
      et.button,
      {
        type: "button",
        "aria-haspopup": "dialog",
        "aria-expanded": d.open,
        "aria-controls": d.open ? d.contentId : void 0,
        "data-state": eg(d.open),
        ...c,
        ref: p,
        onClick: we(i.onClick, d.onOpenToggle)
      }
    );
    return d.hasCustomAnchor ? h : /* @__PURE__ */ g.jsx(Hp, { asChild: !0, ...f, children: h });
  }, "PopoverTrigger")
), Tb = "PopoverPortal", [qT, GT] = Rb(Tb, {
  forceMount: void 0
}), kT = /* @__PURE__ */ Al((n) => {
  const { __scopePopover: i, forceMount: o, children: r, container: c } = n, d = io(Tb, i);
  return /* @__PURE__ */ g.jsx(qT, { scope: i, forceMount: o, children: /* @__PURE__ */ g.jsx(Tl, { present: o || d.open, children: /* @__PURE__ */ g.jsx(zs, { asChild: !0, container: c, children: r }) }) });
}, "PopoverPortal"), gr = "PopoverContent", FT = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Al(function(i, o) {
    const r = GT(gr, i.__scopePopover), { forceMount: c = r.forceMount, ...d } = i, f = io(gr, i.__scopePopover);
    return /* @__PURE__ */ g.jsx(Tl, { present: c || f.open, children: f.modal ? /* @__PURE__ */ g.jsx($T, { ...d, ref: o }) : /* @__PURE__ */ g.jsx(XT, { ...d, ref: o }) });
  }, "PopoverContent")
), YT = /* @__PURE__ */ Zn("PopoverContent.RemoveScroll"), $T = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Al(function(i, o) {
    const r = io(gr, i.__scopePopover), c = x.useRef(null), d = qe(o, c), f = x.useRef(!1), { nodes: p, registry: h } = Ts();
    return x.useEffect(() => {
      const y = c.current;
      if (y) {
        const b = y.ownerDocument;
        return ao(/* @__PURE__ */ new Set([y]), b.body);
      }
    }, []), /* @__PURE__ */ g.jsx(
      xr,
      {
        as: YT,
        allowPinchZoom: !0,
        shards: x.useMemo(
          () => [c, ...p.map((y) => ({ current: y }))],
          [c, p]
        ),
        children: /* @__PURE__ */ g.jsx(
          Mb,
          {
            ...i,
            ref: d,
            branchNodes: p,
            branchRegistry: h,
            trapFocus: r.open,
            disableOutsidePointerEvents: !0,
            onCloseAutoFocus: we(i.onCloseAutoFocus, (y) => {
              var b;
              y.preventDefault(), f.current || (b = r.triggerRef.current) == null || b.focus();
            }),
            onPointerDownOutside: we(
              i.onPointerDownOutside,
              (y) => {
                const b = y.detail.originalEvent, v = b.button === 0 && b.ctrlKey === !0, S = b.button === 2 || v;
                f.current = S;
              },
              { checkForDefaultPrevented: !1 }
            ),
            onFocusOutside: we(
              i.onFocusOutside,
              (y) => y.preventDefault(),
              { checkForDefaultPrevented: !1 }
            )
          }
        )
      }
    );
  }, "PopoverContentModal")
), XT = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Al(function(i, o) {
    const r = io(gr, i.__scopePopover), c = x.useRef(!1), d = x.useRef(!1);
    return /* @__PURE__ */ g.jsx(
      Mb,
      {
        ...i,
        ref: o,
        trapFocus: !1,
        disableOutsidePointerEvents: !1,
        onCloseAutoFocus: (f) => {
          var p, h;
          (p = i.onCloseAutoFocus) == null || p.call(i, f), f.defaultPrevented || (c.current || (h = r.triggerRef.current) == null || h.focus(), f.preventDefault()), c.current = !1, d.current = !1;
        },
        onInteractOutside: (f) => {
          var y, b;
          (y = i.onInteractOutside) == null || y.call(i, f), f.defaultPrevented || (c.current = !0, f.detail.originalEvent.type === "pointerdown" && (d.current = !0));
          const p = f.target;
          ((b = r.triggerRef.current) == null ? void 0 : b.contains(p)) && f.preventDefault(), f.detail.originalEvent.type === "focusin" && d.current && f.preventDefault();
        }
      }
    );
  }, "PopoverContentNonModal")
), Mb = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Al(function(i, o) {
    const {
      __scopePopover: r,
      trapFocus: c,
      onOpenAutoFocus: d,
      onCloseAutoFocus: f,
      disableOutsidePointerEvents: p,
      onEscapeKeyDown: h,
      onPointerDownOutside: y,
      onFocusOutside: b,
      onInteractOutside: v,
      "aria-describedby": S,
      branchNodes: w,
      branchRegistry: _,
      ...E
    } = i, R = io(gr, r), T = Wp(r), [D, O] = x.useState(null), z = qe(o, O);
    return Mp(D), eo(), /* @__PURE__ */ g.jsx(Rs, { registry: _, children: /* @__PURE__ */ g.jsx(
      Es,
      {
        asChild: !0,
        loop: !0,
        trapped: c,
        branches: w,
        onMountAutoFocus: d,
        onUnmountAutoFocus: f,
        children: /* @__PURE__ */ g.jsx(
          _s,
          {
            asChild: !0,
            disableOutsidePointerEvents: p,
            onInteractOutside: v,
            onEscapeKeyDown: h,
            onPointerDownOutside: y,
            onFocusOutside: b,
            onDismiss: () => R.onOpenChange(!1),
            deferPointerDownOutside: !0,
            children: /* @__PURE__ */ g.jsx(
              Pp,
              {
                "data-state": eg(R.open),
                role: "dialog",
                id: R.contentId,
                "aria-labelledby": R.titlePresent ? R.titleId : void 0,
                "aria-describedby": R.descriptionPresent ? Ab(S, R.descriptionId) : S,
                ...T,
                ...E,
                ref: z,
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
function eg(n) {
  return n ? "open" : "closed";
}
Al(eg, "getState");
function Ab(...n) {
  const i = /* @__PURE__ */ new Set();
  for (const o of n)
    if (typeof o == "string")
      for (const r of String(o).trim().split(/\s+/))
        r && i.add(r);
  return i.size > 0 ? Array.from(i).join(" ") : void 0;
}
Al(Ab, "concatAriaDescribedby");
var QT = Object.freeze({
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
}), KT = Object.defineProperty, Db = (n, i) => KT(n, "name", { value: i, configurable: !0 });
function ZT(n, i) {
  return n.width === i.width && n.height === i.height && n.top === i.top && n.right === i.right && n.bottom === i.bottom && n.left === i.left;
}
Db(ZT, "rectEquals");
function dp(n, [i, o]) {
  return Math.min(o, Math.max(i, n));
}
Db(dp, "clamp");
var JT = Object.defineProperty, Qe = (n, i) => JT(n, "name", { value: i, configurable: !0 }), w0 = {
  ItemAligned: "item-aligned",
  Popper: "popper"
}, WT = {
  RTL: "rtl"
}, eM = [" ", "Enter", "ArrowUp", "ArrowDown"], tM = [" ", "Enter"], Ji = "Select", [Ps, tg, nM] = /* @__PURE__ */ Cs(Ji), [Ka, L2] = /* @__PURE__ */ Un(Ji, [
  nM,
  lo
]), ng = lo(), [lM, ma] = Ka(Ji), [aM, iM] = Ka(Ji);
function Ob(n) {
  const {
    __scopeSelect: i,
    children: o,
    open: r,
    defaultOpen: c,
    onOpenChange: d,
    value: f,
    defaultValue: p,
    onValueChange: h,
    dir: y,
    name: b,
    autoComplete: v,
    disabled: S,
    required: w,
    form: _,
    // @ts-expect-error internal render prop used by `Select` to compose its default parts
    internal_do_not_use_render: E
  } = n, R = ng(i), [T, D] = x.useState(null), [O, z] = x.useState(null), [A, U] = x.useState(!1), I = ws(y), [G, Z] = sa({
    prop: r,
    defaultProp: c ?? !1,
    onChange: d,
    caller: Ji
  }), [le, ie] = sa({
    prop: f,
    defaultProp: p,
    onChange: h,
    caller: Ji
  }), oe = x.useRef(null), fe = x.useRef(!1), [me, ye] = x.useState(null), F = /* @__PURE__ */ Qe(($) => {
    ye({
      value: $,
      hasConsumerStoppedPropagation: fe.current
    }), ie($);
  }, "handleUserSelect"), te = x.useRef(le);
  x.useEffect(() => {
    const $ = _ ? T == null ? void 0 : T.ownerDocument.getElementById(_) : T == null ? void 0 : T.form;
    if ($ instanceof HTMLFormElement) {
      const ee = /* @__PURE__ */ Qe(() => ie(te.current), "reset");
      return $.addEventListener("reset", ee), () => $.removeEventListener("reset", ee);
    }
  }, [_, T, ie]);
  const J = T ? !!_ || !!T.closest("form") : !0, [de, ne] = x.useState(/* @__PURE__ */ new Set()), _e = En(), je = Array.from(de).map(($) => $.props.value).join(";"), ke = x.useCallback(($) => {
    ne((ee) => new Set(ee).add($));
  }, []), j = x.useCallback(($) => {
    ne((ee) => {
      const ue = new Set(ee);
      return ue.delete($), ue;
    });
  }, []), Y = {
    required: w,
    trigger: T,
    onTriggerChange: D,
    valueNode: O,
    onValueNodeChange: z,
    valueNodeHasChildren: A,
    onValueNodeHasChildrenChange: U,
    contentId: _e,
    value: le,
    onValueChange: ie,
    hasConsumerStoppedPropagationRef: fe,
    userSelection: me,
    onUserSelect: F,
    open: G,
    onOpenChange: Z,
    dir: I,
    triggerPointerDownPosRef: oe,
    disabled: S,
    name: b,
    autoComplete: v,
    form: _,
    nativeOptions: de,
    nativeSelectKey: je,
    isFormControl: J
  };
  return /* @__PURE__ */ g.jsx(Lp, { ...R, children: /* @__PURE__ */ g.jsx(lM, { scope: i, ...Y, children: /* @__PURE__ */ g.jsx(Ps.Provider, { scope: i, children: /* @__PURE__ */ g.jsx(
    aM,
    {
      scope: i,
      onNativeOptionAdd: ke,
      onNativeOptionRemove: j,
      children: zb(E) ? E(Y) : o
    }
  ) }) }) });
}
Qe(Ob, "SelectProvider");
var oM = /* @__PURE__ */ Qe((n) => {
  const { __scopeSelect: i, children: o, ...r } = n;
  return /* @__PURE__ */ g.jsx(
    Ob,
    {
      __scopeSelect: i,
      ...r,
      internal_do_not_use_render: ({ isFormControl: c }) => /* @__PURE__ */ g.jsxs(g.Fragment, { children: [
        o,
        c ? /* @__PURE__ */ g.jsx(
          OM,
          {
            __scopeSelect: i
          }
        ) : null
      ] })
    }
  );
}, "Select"), rM = "SelectTrigger", uM = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ Qe(function(i, o) {
    const { __scopeSelect: r, disabled: c = !1, ...d } = i, f = ng(r), p = ma(rM, r), h = p.disabled || c, y = qe(o, p.onTriggerChange), b = tg(r), v = x.useRef("touch"), [S, w, _] = lg((R) => {
      const T = b().filter((z) => !z.disabled), D = T.find((z) => z.value === p.value), O = ag(T, R, D);
      O !== void 0 && p.onUserSelect(O.value);
    }), E = /* @__PURE__ */ Qe((R) => {
      h || (p.onOpenChange(!0), _()), R && (p.triggerPointerDownPosRef.current = {
        x: Math.round(R.pageX),
        y: Math.round(R.pageY)
      });
    }, "handleOpen");
    return /* @__PURE__ */ g.jsx(Hp, { asChild: !0, ...f, children: /* @__PURE__ */ g.jsx(
      et.button,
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
        "data-placeholder": wr(p.value) ? "" : void 0,
        ...d,
        ref: y,
        onClick: we(d.onClick, (R) => {
          R.currentTarget.focus(), v.current !== "mouse" && E(R);
        }),
        onPointerDown: we(d.onPointerDown, (R) => {
          v.current = R.pointerType;
          const T = R.target;
          T.hasPointerCapture(R.pointerId) && T.releasePointerCapture(R.pointerId), R.button === 0 && R.ctrlKey === !1 && R.pointerType === "mouse" && (E(R), R.preventDefault());
        }),
        onKeyDown: we(d.onKeyDown, (R) => {
          const T = S.current !== "";
          !(R.ctrlKey || R.altKey || R.metaKey) && R.key.length === 1 && (p.hasConsumerStoppedPropagationRef.current = R.isPropagationStopped(), w(R.key)), !(T && R.key === " ") && eM.includes(R.key) && (E(), R.preventDefault());
        })
      }
    ) });
  }, "SelectTrigger")
), sM = "SelectValue", cM = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ Qe(function(i, o) {
    const { __scopeSelect: r, className: c, style: d, children: f, placeholder: p = "", ...h } = i, y = ma(sM, r), { onValueNodeHasChildrenChange: b } = y, v = f !== void 0, S = qe(o, y.onValueNodeChange);
    ot(() => {
      b(v);
    }, [b, v]);
    const w = wr(y.value);
    return /* @__PURE__ */ g.jsx(
      et.span,
      {
        ...h,
        asChild: w ? !1 : h.asChild,
        ref: S,
        style: { pointerEvents: "none" },
        children: /* @__PURE__ */ g.jsx(x.Fragment, { children: w ? p : f }, w ? "placeholder" : "value")
      }
    );
  }, "SelectValue")
), dM = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ Qe(function(i, o) {
    const { __scopeSelect: r, children: c, ...d } = i;
    return /* @__PURE__ */ g.jsx(et.span, { "aria-hidden": !0, ...d, ref: o, children: c || "▼" });
  }, "SelectIcon")
), fM = "SelectPortal", [pM, gM] = Ka(fM, {
  forceMount: void 0
}), mM = /* @__PURE__ */ Qe((n) => {
  const { __scopeSelect: i, forceMount: o, ...r } = n;
  return /* @__PURE__ */ g.jsx(pM, { scope: n.__scopeSelect, forceMount: o, children: /* @__PURE__ */ g.jsx(zs, { asChild: !0, ...r }) });
}, "SelectPortal"), $a = "SelectContent", hM = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ Qe(function(i, o) {
    const r = gM($a, i.__scopeSelect), { forceMount: c = r.forceMount, ...d } = i, f = ma($a, i.__scopeSelect), [p, h] = x.useState();
    return ot(() => {
      h(new DocumentFragment());
    }, []), /* @__PURE__ */ g.jsx(Tl, { present: c || f.open, children: ({ present: y }) => y ? /* @__PURE__ */ g.jsx(xM, { ...d, ref: o }) : /* @__PURE__ */ g.jsx(vM, { ...d, fragment: p }) });
  }, "SelectContent")
), vM = /* @__PURE__ */ x.forwardRef(/* @__PURE__ */ Qe(function(i, o) {
  const { __scopeSelect: r, children: c, fragment: d } = i;
  return d ? yr.createPortal(
    /* @__PURE__ */ g.jsx(jb, { scope: r, children: /* @__PURE__ */ g.jsx(Ps.Slot, { scope: r, children: /* @__PURE__ */ g.jsx("div", { ref: o, children: c }) }) }),
    d
  ) : null;
}, "SelectContentFragment")), Nn = 10, [jb, Vs] = Ka($a), yM = /* @__PURE__ */ Zn("SelectContent.RemoveScroll"), xM = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Qe(function(i, o) {
    const { __scopeSelect: r } = i, {
      position: c = w0.ItemAligned,
      onCloseAutoFocus: d,
      onEscapeKeyDown: f,
      onPointerDownOutside: p,
      //
      // PopperContent props
      side: h,
      sideOffset: y,
      align: b,
      alignOffset: v,
      arrowPadding: S,
      collisionBoundary: w,
      collisionPadding: _,
      sticky: E,
      hideWhenDetached: R,
      avoidCollisions: T,
      //
      ...D
    } = i, O = ma($a, r), [z, A] = x.useState(null), [U, I] = x.useState(null), G = qe(o, A), [Z, le] = x.useState(null), [ie, oe] = x.useState(
      null
    ), fe = tg(r), [me, ye] = x.useState(!1), F = x.useRef(!1), te = x.useRef(!1), J = x.useRef(!1);
    x.useEffect(() => {
      if (z) {
        const W = z.ownerDocument;
        return ao(/* @__PURE__ */ new Set([z]), W.body);
      }
    }, [z]), eo();
    const de = x.useCallback(
      (W) => {
        const [ae, ...se] = fe().map((K) => K.ref.current), [Se] = se.slice(-1), Ce = document.activeElement;
        for (const K of W)
          if (K === Ce || (K == null || K.scrollIntoView({ block: "nearest" }), K === ae && U && (U.scrollTop = 0), K === Se && U && (U.scrollTop = U.scrollHeight), K == null || K.focus(), document.activeElement !== Ce)) return;
      },
      [fe, U]
    ), ne = x.useCallback(
      () => de([Z, z]),
      [de, Z, z]
    );
    x.useEffect(() => {
      me && ne();
    }, [me, ne]);
    const { onOpenChange: _e, triggerPointerDownPosRef: je } = O;
    x.useEffect(() => {
      if (z) {
        let W = { x: 0, y: 0 };
        const ae = /* @__PURE__ */ Qe((Se) => {
          var Ce, K;
          W = {
            x: Math.abs(Math.round(Se.pageX) - (((Ce = je.current) == null ? void 0 : Ce.x) ?? 0)),
            y: Math.abs(Math.round(Se.pageY) - (((K = je.current) == null ? void 0 : K.y) ?? 0))
          };
        }, "handlePointerMove"), se = /* @__PURE__ */ Qe((Se) => {
          W.x <= 10 && W.y <= 10 ? Se.preventDefault() : Se.composedPath().includes(z) || _e(!1), document.removeEventListener("pointermove", ae), je.current = null;
        }, "handlePointerUp");
        return je.current !== null && (document.addEventListener("pointermove", ae), document.addEventListener("pointerup", se, { capture: !0, once: !0 })), () => {
          document.removeEventListener("pointermove", ae), document.removeEventListener("pointerup", se, { capture: !0 });
        };
      }
    }, [z, _e, je]), x.useEffect(() => {
      const W = /* @__PURE__ */ Qe(() => _e(!1), "close");
      return window.addEventListener("blur", W), window.addEventListener("resize", W), () => {
        window.removeEventListener("blur", W), window.removeEventListener("resize", W);
      };
    }, [_e]);
    const [ke, j] = lg((W) => {
      const ae = fe().filter((Ce) => !Ce.disabled), se = ae.find((Ce) => Ce.ref.current === document.activeElement), Se = ag(ae, W, se);
      Se && setTimeout(() => {
        var Ce;
        return (Ce = Se.ref.current) == null ? void 0 : Ce.focus();
      });
    }), Y = x.useCallback(
      (W, ae, se) => {
        const Se = !te.current;
        Se && (te.current = !0);
        const Ce = !F.current && !se;
        O.value !== void 0 && O.value === ae || Ce ? (le(W), Ce && (F.current = !0)) : Se && le(W);
      },
      [O.value]
    ), $ = x.useCallback(() => z == null ? void 0 : z.focus(), [z]), ee = x.useCallback(
      (W, ae, se) => {
        if (!W) return;
        const Se = !J.current;
        Se && (J.current = !0);
        const Ce = !F.current && !se;
        (O.value !== void 0 && O.value === ae || Ce || Se) && oe(W);
      },
      [O.value]
    ), ue = c === w0.Popper ? _0 : bM, he = ue === _0 ? {
      side: h,
      sideOffset: y,
      align: b,
      alignOffset: v,
      arrowPadding: S,
      collisionBoundary: w,
      collisionPadding: _,
      sticky: E,
      hideWhenDetached: R,
      avoidCollisions: T
    } : {};
    return /* @__PURE__ */ g.jsx(
      jb,
      {
        scope: r,
        content: z,
        viewport: U,
        onViewportChange: I,
        itemRefCallback: Y,
        selectedItem: Z,
        onItemLeave: $,
        itemTextRefCallback: ee,
        focusSelectedItem: ne,
        selectedItemText: ie,
        position: c,
        isPositioned: me,
        searchRef: ke,
        children: /* @__PURE__ */ g.jsx(xr, { as: yM, allowPinchZoom: !0, children: /* @__PURE__ */ g.jsx(
          Es,
          {
            asChild: !0,
            trapped: O.open,
            onMountAutoFocus: (W) => {
              W.preventDefault();
            },
            onUnmountAutoFocus: we(d, (W) => {
              var ae;
              (ae = O.trigger) == null || ae.focus({ preventScroll: !0 }), W.preventDefault();
            }),
            children: /* @__PURE__ */ g.jsx(
              _s,
              {
                asChild: !0,
                disableOutsidePointerEvents: !0,
                onEscapeKeyDown: f,
                onPointerDownOutside: p,
                onFocusOutside: (W) => W.preventDefault(),
                onDismiss: () => O.onOpenChange(!1),
                children: /* @__PURE__ */ g.jsx(
                  ue,
                  {
                    role: "listbox",
                    id: O.contentId,
                    "data-state": O.open ? "open" : "closed",
                    dir: O.dir,
                    onContextMenu: (W) => W.preventDefault(),
                    ...D,
                    ...he,
                    onPlaced: () => ye(!0),
                    ref: G,
                    style: {
                      // flex layout so we can place the scroll buttons properly
                      display: "flex",
                      flexDirection: "column",
                      // reset the outline by default as the content MAY get focused
                      outline: "none",
                      ...D.style
                    },
                    onKeyDown: we(D.onKeyDown, (W) => {
                      const ae = W.ctrlKey || W.altKey || W.metaKey;
                      if (W.key === "Tab" && W.preventDefault(), !ae && W.key.length === 1 && j(W.key), ["ArrowUp", "ArrowDown", "Home", "End"].includes(W.key)) {
                        let Se = fe().filter((Ce) => !Ce.disabled).map((Ce) => Ce.ref.current);
                        if (["ArrowUp", "End"].includes(W.key) && (Se = Se.slice().reverse()), ["ArrowUp", "ArrowDown"].includes(W.key)) {
                          const Ce = W.target, K = Se.indexOf(Ce);
                          Se = Se.slice(K + 1);
                        }
                        setTimeout(() => de(Se)), W.preventDefault();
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
), bM = /* @__PURE__ */ x.forwardRef(/* @__PURE__ */ Qe(function(i, o) {
  const { __scopeSelect: r, onPlaced: c, ...d } = i, f = ma($a, r), p = Vs($a, r), [h, y] = x.useState(null), [b, v] = x.useState(null), S = qe(o, v), w = tg(r), _ = x.useRef(!1), E = x.useRef(!0), { viewport: R, selectedItem: T, selectedItemText: D, focusSelectedItem: O } = p, z = x.useCallback(() => {
    if (f.trigger && f.valueNode && h && b && R && T && D) {
      const G = f.trigger.getBoundingClientRect(), Z = b.getBoundingClientRect(), le = f.valueNode.getBoundingClientRect(), ie = D.getBoundingClientRect();
      if (f.dir !== WT.RTL) {
        const se = ie.left - Z.left, Se = le.left - se, Ce = G.left - Se, K = G.width + Ce, xe = Math.max(K, Z.width), ge = window.innerWidth - Nn, Ae = dp(Se, [
          Nn,
          // Prevents the content from going off the starting edge of the
          // viewport. It may still go off the ending edge, but this can be
          // controlled by the user since they may want to manage overflow in a
          // specific way.
          // https://github.com/radix-ui/primitives/issues/2049
          Math.max(Nn, ge - xe)
        ]);
        h.style.minWidth = K + "px", h.style.left = Ae + "px";
      } else {
        const se = Z.right - ie.right, Se = window.innerWidth - le.right - se, Ce = window.innerWidth - G.right - Se, K = G.width + Ce, xe = Math.max(K, Z.width), ge = window.innerWidth - Nn, Ae = dp(Se, [
          Nn,
          Math.max(Nn, ge - xe)
        ]);
        h.style.minWidth = K + "px", h.style.right = Ae + "px";
      }
      const oe = w(), fe = window.innerHeight - Nn * 2, me = R.scrollHeight, ye = window.getComputedStyle(b), F = parseInt(ye.borderTopWidth, 10), te = parseInt(ye.paddingTop, 10), J = parseInt(ye.borderBottomWidth, 10), de = parseInt(ye.paddingBottom, 10), ne = F + te + me + de + J, _e = Math.min(T.offsetHeight * 5, ne), je = window.getComputedStyle(R), ke = parseInt(je.paddingTop, 10), j = parseInt(je.paddingBottom, 10), Y = G.top + G.height / 2 - Nn, $ = fe - Y, ee = T.offsetHeight / 2, ue = T.offsetTop + ee, he = F + te + ue, W = ne - he;
      if (he <= Y) {
        const se = oe.length > 0 && T === oe[oe.length - 1].ref.current;
        h.style.bottom = "0px";
        const Se = b.clientHeight - R.offsetTop - R.offsetHeight, Ce = Math.max(
          $,
          ee + // viewport might have padding bottom, include it to avoid a scrollable viewport
          (se ? j : 0) + Se + J
        ), K = he + Ce;
        h.style.height = K + "px";
      } else {
        const se = oe.length > 0 && T === oe[0].ref.current;
        h.style.top = "0px";
        const Ce = Math.max(
          Y,
          F + R.offsetTop + // viewport might have padding top, include it to avoid a scrollable viewport
          (se ? ke : 0) + ee
        ) + W;
        h.style.height = Ce + "px", R.scrollTop = he - Y + R.offsetTop;
      }
      h.style.margin = `${Nn}px 0`, h.style.minHeight = _e + "px", h.style.maxHeight = fe + "px", c == null || c(), requestAnimationFrame(() => _.current = !0);
    }
  }, [
    w,
    f.trigger,
    f.valueNode,
    h,
    b,
    R,
    T,
    D,
    f.dir,
    c
  ]);
  ot(() => z(), [z]);
  const [A, U] = x.useState();
  ot(() => {
    b && U(window.getComputedStyle(b).zIndex);
  }, [b]);
  const I = x.useCallback(
    (G) => {
      G && E.current === !0 && (z(), O == null || O(), E.current = !1);
    },
    [z, O]
  );
  return /* @__PURE__ */ g.jsx(
    SM,
    {
      scope: r,
      contentWrapper: h,
      shouldExpandOnScrollRef: _,
      onScrollButtonChange: I,
      children: /* @__PURE__ */ g.jsx(
        "div",
        {
          ref: y,
          style: {
            display: "flex",
            flexDirection: "column",
            position: "fixed",
            zIndex: A
          },
          children: /* @__PURE__ */ g.jsx(
            et.div,
            {
              ...d,
              ref: S,
              style: {
                // When we get the height of the content, it includes borders. If we were to set
                // the height without having `boxSizing: 'border-box'` it would be too big.
                boxSizing: "border-box",
                // We need to ensure the content doesn't get taller than the wrapper
                maxHeight: "100%",
                ...d.style
              }
            }
          )
        }
      )
    }
  );
}, "SelectItemAlignedPosition")), _0 = /* @__PURE__ */ x.forwardRef(/* @__PURE__ */ Qe(function(i, o) {
  const {
    __scopeSelect: r,
    align: c = "start",
    collisionPadding: d = Nn,
    ...f
  } = i, p = ng(r);
  return /* @__PURE__ */ g.jsx(
    Pp,
    {
      ...p,
      ...f,
      ref: o,
      align: c,
      collisionPadding: d,
      style: {
        // Ensure border-box for floating-ui calculations
        boxSizing: "border-box",
        ...f.style,
        "--radix-select-content-transform-origin": "var(--radix-popper-transform-origin)",
        "--radix-select-content-available-width": "var(--radix-popper-available-width)",
        "--radix-select-content-available-height": "var(--radix-popper-available-height)",
        "--radix-select-trigger-width": "var(--radix-popper-anchor-width)",
        "--radix-select-trigger-height": "var(--radix-popper-anchor-height)"
      }
    }
  );
}, "SelectPopperPosition")), [SM, CM] = Ka($a, {}), E0 = "SelectViewport", wM = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ Qe(function(i, o) {
    const { __scopeSelect: r, nonce: c, ...d } = i, f = Vs(E0, r), p = CM(E0, r), h = qe(o, f.onViewportChange), y = x.useRef(0);
    return /* @__PURE__ */ g.jsxs(g.Fragment, { children: [
      /* @__PURE__ */ g.jsx(
        "style",
        {
          dangerouslySetInnerHTML: {
            __html: "[data-radix-select-viewport]{scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;}[data-radix-select-viewport]::-webkit-scrollbar{display:none}"
          },
          nonce: c
        }
      ),
      /* @__PURE__ */ g.jsx(Ps.Slot, { scope: r, children: /* @__PURE__ */ g.jsx(
        et.div,
        {
          "data-radix-select-viewport": "",
          role: "presentation",
          ...d,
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
            ...d.style
          },
          onScroll: we(d.onScroll, (b) => {
            const v = b.currentTarget, { contentWrapper: S, shouldExpandOnScrollRef: w } = p;
            if (w != null && w.current && S) {
              const _ = Math.abs(y.current - v.scrollTop);
              if (_ > 0) {
                const E = window.innerHeight - Nn * 2, R = parseFloat(S.style.minHeight), T = parseFloat(S.style.height), D = Math.max(R, T);
                if (D < E) {
                  const O = D + _, z = Math.min(E, O), A = O - z;
                  S.style.height = z + "px", S.style.bottom === "0px" && (v.scrollTop = A > 0 ? A : 0, S.style.justifyContent = "flex-end");
                }
              }
            }
            y.current = v.scrollTop;
          })
        }
      ) })
    ] });
  }, "SelectViewport")
), _M = "SelectGroup", [H2, P2] = Ka(_M), fp = "SelectItem", [EM, Nb] = Ka(fp), RM = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ Qe(function(i, o) {
    const {
      __scopeSelect: r,
      value: c,
      disabled: d = !1,
      textValue: f,
      ...p
    } = i, h = ma(fp, r), y = Vs(fp, r), b = h.value === c, [v, S] = x.useState(f ?? ""), [w, _] = x.useState(!1), E = Rn(
      (z) => {
        var A;
        return (A = y.itemRefCallback) == null ? void 0 : A.call(y, z, c, d);
      }
    ), R = qe(o, E), T = En(), D = x.useRef("touch");
    function O(z) {
      h.hasConsumerStoppedPropagationRef.current = z.isPropagationStopped(), h.onUserSelect(c), h.onOpenChange(!1);
    }
    return Qe(O, "handleSelect"), /* @__PURE__ */ g.jsx(
      EM,
      {
        scope: r,
        value: c,
        disabled: d,
        textId: T,
        isSelected: b,
        onItemTextChange: x.useCallback((z) => {
          S((A) => A || ((z == null ? void 0 : z.textContent) ?? "").trim());
        }, []),
        children: /* @__PURE__ */ g.jsx(
          Ps.ItemSlot,
          {
            scope: r,
            value: c,
            disabled: d,
            textValue: v,
            children: /* @__PURE__ */ g.jsx(
              et.div,
              {
                role: "option",
                "aria-labelledby": T,
                "data-highlighted": w ? "" : void 0,
                "aria-selected": b && w,
                "data-state": b ? "checked" : "unchecked",
                "aria-disabled": d || void 0,
                "data-disabled": d ? "" : void 0,
                tabIndex: d ? void 0 : -1,
                ...p,
                ref: R,
                onFocus: we(p.onFocus, () => _(!0)),
                onBlur: we(p.onBlur, () => _(!1)),
                onClick: we(p.onClick, (z) => {
                  d || D.current !== "mouse" && O(z);
                }),
                onPointerUp: we(p.onPointerUp, (z) => {
                  d || D.current === "mouse" && O(z);
                }),
                onPointerDown: we(p.onPointerDown, (z) => {
                  D.current = z.pointerType;
                }),
                onPointerMove: we(p.onPointerMove, (z) => {
                  var A;
                  D.current = z.pointerType, d ? (A = y.onItemLeave) == null || A.call(y) : D.current === "mouse" && z.currentTarget.focus({ preventScroll: !0 });
                }),
                onPointerLeave: we(p.onPointerLeave, (z) => {
                  var A;
                  z.currentTarget === document.activeElement && ((A = y.onItemLeave) == null || A.call(y));
                }),
                onKeyDown: we(p.onKeyDown, (z) => {
                  var U;
                  d || z.target !== z.currentTarget || ((U = y.searchRef) == null ? void 0 : U.current) !== "" && z.key === " " || (tM.includes(z.key) && O(z), z.key === " " && z.preventDefault());
                })
              }
            )
          }
        )
      }
    );
  }, "SelectItem")
), ls = "SelectItemText", TM = /* @__PURE__ */ x.forwardRef(
  /* @__PURE__ */ Qe(function(i, o) {
    const { __scopeSelect: r, className: c, style: d, ...f } = i, p = ma(ls, r), h = Vs(ls, r), y = Nb(ls, r), b = iM(ls, r), [v, S] = x.useState(null), w = Rn(
      (O) => {
        var z;
        return (z = h.itemTextRefCallback) == null ? void 0 : z.call(h, O, y.value, y.disabled);
      }
    ), _ = qe(
      o,
      S,
      y.onItemTextChange,
      w
    ), E = v == null ? void 0 : v.textContent, R = x.useMemo(
      () => /* @__PURE__ */ g.jsx("option", { value: y.value, disabled: y.disabled, children: E }, y.value),
      [y.disabled, y.value, E]
    ), { onNativeOptionAdd: T, onNativeOptionRemove: D } = b;
    return ot(() => (T(R), () => D(R)), [T, D, R]), /* @__PURE__ */ g.jsxs(g.Fragment, { children: [
      /* @__PURE__ */ g.jsx(et.span, { id: y.textId, ...f, ref: _ }),
      y.isSelected && p.valueNode && !p.valueNodeHasChildren && !wr(p.value) ? yr.createPortal(f.children, p.valueNode) : null
    ] });
  }, "SelectItemText")
), MM = "SelectItemIndicator", AM = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Qe(function(i, o) {
    const { __scopeSelect: r, ...c } = i;
    return Nb(MM, r).isSelected ? /* @__PURE__ */ g.jsx(et.span, { "aria-hidden": !0, ...c, ref: o }) : null;
  }, "SelectItemIndicator")
), DM = "SelectBubbleInput", OM = /* @__PURE__ */ x.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Qe(function({ __scopeSelect: i, ...o }, r) {
    const c = ma(DM, i), { value: d, onValueChange: f, required: p, disabled: h, name: y, autoComplete: b, form: v, userSelection: S } = c, { nativeOptions: w, nativeSelectKey: _ } = c, E = x.useRef(null), R = qe(r, E), T = d ?? "", D = x.useRef(T), O = x.useRef(S), z = x.useRef(!1), A = Array.from(w).some(
      (U) => (U.props.value ?? "") === ""
    );
    return x.useEffect(() => {
      const U = E.current;
      if (!U) return;
      const I = window.HTMLSelectElement.prototype, Z = Object.getOwnPropertyDescriptor(
        I,
        "value"
      ).set, le = S !== null && S !== O.current;
      O.current = S;
      const ie = D.current !== T;
      D.current = T;
      const oe = le && ie;
      if (le && !ie && S.value !== T && !S.hasConsumerStoppedPropagation && Z) {
        z.current = !0;
        try {
          Z.call(U, S.value), U.dispatchEvent(new Event("change", { bubbles: !0 }));
        } finally {
          z.current = !1, Z.call(U, T);
        }
        return;
      }
      const fe = oe && !S.hasConsumerStoppedPropagation;
      if (ie && Z) {
        const me = new Event("change", { bubbles: fe });
        Z.call(U, T), U.dispatchEvent(me);
      }
    }, [T, S]), /* @__PURE__ */ g.jsxs(
      et.select,
      {
        "aria-hidden": !0,
        required: p,
        tabIndex: -1,
        name: y,
        autoComplete: b,
        disabled: h,
        form: v,
        onChange: (U) => {
          z.current || f(U.target.value);
        },
        ...o,
        style: { ...QT, ...o.style },
        ref: R,
        defaultValue: T,
        children: [
          wr(d) && !A ? /* @__PURE__ */ g.jsx("option", { value: "" }) : null,
          Array.from(w)
        ]
      },
      _
    );
  }, "SelectBubbleInput")
);
function zb(n) {
  return typeof n == "function";
}
Qe(zb, "isFunction");
function wr(n) {
  return n === "" || n === void 0;
}
Qe(wr, "shouldShowPlaceholder");
function lg(n) {
  const i = Rn(n), o = x.useRef(""), r = x.useRef(0), c = x.useCallback(
    (f) => {
      const p = o.current + f;
      i(p);
      function h(y) {
        o.current = y, window.clearTimeout(r.current), y !== "" && (r.current = window.setTimeout(() => h(""), 1e3));
      }
      Qe(h, "updateSearch"), h(p);
    },
    [i]
  ), d = x.useCallback(() => {
    o.current = "", window.clearTimeout(r.current);
  }, []);
  return x.useEffect(() => () => window.clearTimeout(r.current), []), [o, c, d];
}
Qe(lg, "useTypeaheadSearch");
function ag(n, i, o) {
  const c = i.length > 1 && Array.from(i).every((y) => y === i[0]) ? i[0] : i, d = o ? n.indexOf(o) : -1;
  let f = Ub(n, Math.max(d, 0));
  c.length === 1 && (f = f.filter((y) => y !== o));
  const h = f.find(
    (y) => y.textValue.toLowerCase().startsWith(c.toLowerCase())
  );
  return h !== o ? h : void 0;
}
Qe(ag, "findNextItem");
function Ub(n, i) {
  return n.map((o, r) => n[(i + r) % n.length]);
}
Qe(Ub, "wrapArray");
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const jM = (n) => n.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), Ib = (...n) => n.filter((i, o, r) => !!i && i.trim() !== "" && r.indexOf(i) === o).join(" ").trim();
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var NM = {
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
const zM = x.forwardRef(
  ({
    color: n = "currentColor",
    size: i = 24,
    strokeWidth: o = 2,
    absoluteStrokeWidth: r,
    className: c = "",
    children: d,
    iconNode: f,
    ...p
  }, h) => x.createElement(
    "svg",
    {
      ref: h,
      ...NM,
      width: i,
      height: i,
      stroke: n,
      strokeWidth: r ? Number(o) * 24 / Number(i) : o,
      className: Ib("lucide", c),
      ...p
    },
    [
      ...f.map(([y, b]) => x.createElement(y, b)),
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
const ha = (n, i) => {
  const o = x.forwardRef(
    ({ className: r, ...c }, d) => x.createElement(zM, {
      ref: d,
      iconNode: i,
      className: Ib(`lucide-${jM(n)}`, r),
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
const Lb = ha("Check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const UM = ha("ChevronDown", [
  ["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const IM = ha("Columns3", [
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
const LM = ha("Ellipsis", [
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
const HM = ha("PanelRightClose", [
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
const R0 = ha("Plus", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const T0 = ha("RefreshCw", [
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
const PM = ha("X", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]), ig = "__praxis_empty__";
function VM(n) {
  return null;
}
function Hf(n) {
  if (n === void 0) return;
  const i = Array.isArray(n) ? String(n[0] ?? "") : String(n);
  return i === "" ? ig : i;
}
function BM(n) {
  return n === ig ? "" : n;
}
function Hb(n, i) {
  if (n && n.length > 0)
    return n.map((r) => ({
      value: String(r.value),
      label: r.label,
      disabled: r.disabled
    }));
  const o = [];
  return bl.Children.forEach(i, (r) => {
    if (bl.isValidElement(r)) {
      if (r.type === bl.Fragment) {
        const c = r.props;
        o.push(...Hb(void 0, c.children));
        return;
      }
      if (r.type === "option" || r.type === VM) {
        const c = r.props, d = c.value !== void 0 ? String(c.value) : typeof c.children == "string" || typeof c.children == "number" ? String(c.children) : "";
        o.push({
          value: d,
          label: c.children ?? d,
          disabled: c.disabled
        });
      }
    }
  }), o;
}
const Be = bl.forwardRef(
  function({ className: i = "", variant: o = "secondary", ...r }, c) {
    return /* @__PURE__ */ g.jsx("button", { ref: c, className: `pu-button pu-button--${o} ${i}`.trim(), ...r });
  }
);
function sn({
  className: n = "",
  value: i,
  defaultValue: o,
  onChange: r,
  onValueChange: c,
  disabled: d,
  required: f,
  name: p,
  id: h,
  placeholder: y,
  options: b,
  children: v,
  "aria-label": S,
  "aria-labelledby": w,
  "aria-describedby": _,
  "aria-invalid": E,
  title: R,
  tabIndex: T,
  autoFocus: D
}) {
  const O = Hb(b, v), z = Hf(i), A = Hf(o);
  function U(I) {
    const G = BM(I);
    c == null || c(G), r && r({
      target: { value: G, name: p ?? "" },
      currentTarget: { value: G, name: p ?? "" }
    });
  }
  return /* @__PURE__ */ g.jsxs(
    oM,
    {
      value: z,
      defaultValue: A,
      onValueChange: U,
      disabled: d,
      required: f,
      name: p,
      children: [
        /* @__PURE__ */ g.jsxs(
          uM,
          {
            id: h,
            className: `pu-select ${n}`.trim(),
            "aria-label": S,
            "aria-labelledby": w,
            "aria-describedby": _,
            "aria-invalid": E,
            title: R,
            tabIndex: T,
            autoFocus: D,
            children: [
              /* @__PURE__ */ g.jsx(cM, { placeholder: y }),
              /* @__PURE__ */ g.jsx(dM, { className: "pu-select-icon", children: /* @__PURE__ */ g.jsx(UM, { "aria-hidden": "true", size: 15 }) })
            ]
          }
        ),
        /* @__PURE__ */ g.jsx(mM, { children: /* @__PURE__ */ g.jsx(hM, { className: "pu-select-content", position: "popper", sideOffset: 4, children: /* @__PURE__ */ g.jsx(wM, { className: "pu-select-viewport", children: O.map((I, G) => {
          const Z = Hf(I.value) ?? ig;
          return /* @__PURE__ */ g.jsxs(
            RM,
            {
              value: Z,
              disabled: I.disabled,
              className: "pu-select-item",
              children: [
                /* @__PURE__ */ g.jsx(AM, { className: "pu-select-indicator", children: /* @__PURE__ */ g.jsx(Lb, { "aria-hidden": "true", size: 14 }) }),
                /* @__PURE__ */ g.jsx(TM, { children: I.label })
              ]
            },
            `${Z}-${G}`
          );
        }) }) }) })
      ]
    }
  );
}
function Pt({ className: n = "", ...i }) {
  return i.type === "range" ? /* @__PURE__ */ g.jsx("input", { ...i, className: "praxis-range" }) : /* @__PURE__ */ g.jsx("input", { className: `pu-input ${n}`.trim(), ...i });
}
const qM = bl.forwardRef(
  function({
    className: i = "",
    checked: o,
    defaultChecked: r,
    disabled: c,
    required: d,
    name: f,
    value: p,
    id: h,
    "aria-label": y,
    "aria-labelledby": b,
    "aria-describedby": v,
    onCheckedChange: S,
    onChange: w
  }, _) {
    return /* @__PURE__ */ g.jsx(
      vT,
      {
        ref: _,
        id: h,
        name: f,
        value: p,
        checked: o,
        defaultChecked: r,
        disabled: c,
        required: d,
        "aria-label": y,
        "aria-labelledby": b,
        "aria-describedby": v,
        className: `pu-checkbox ${i}`.trim(),
        onCheckedChange: (E) => {
          S == null || S(E), w && w({
            target: { checked: E === !0, value: p ?? "on", name: f ?? "" },
            currentTarget: { checked: E === !0, value: p ?? "on", name: f ?? "" }
          });
        },
        children: /* @__PURE__ */ g.jsx(xT, { className: "pu-checkbox-indicator", children: /* @__PURE__ */ g.jsx(Lb, { "aria-hidden": "true", size: 12, strokeWidth: 2.75 }) })
      }
    );
  }
), GM = PT, kM = BT;
function FM({
  className: n = "",
  align: i = "end",
  sideOffset: o = 6,
  ...r
}) {
  return /* @__PURE__ */ g.jsx(kT, { children: /* @__PURE__ */ g.jsx(
    FT,
    {
      align: i,
      sideOffset: o,
      className: `pu-popover ${n}`.trim(),
      ...r
    }
  ) });
}
function YM({ className: n = "", ...i }) {
  return /* @__PURE__ */ g.jsx("textarea", { className: `pu-textarea ${n}`.trim(), ...i });
}
function mr({ tone: n, children: i }) {
  return /* @__PURE__ */ g.jsx("span", { className: `pu-badge pu-badge--${n}`, children: i });
}
const Pb = _T;
function Vb({ title: n, description: i, closeLabel: o, restoreFocusRef: r, children: c }) {
  return /* @__PURE__ */ g.jsxs(RT, { children: [
    /* @__PURE__ */ g.jsx(TT, { className: "pu-overlay" }),
    /* @__PURE__ */ g.jsxs(DT, { className: "pu-modal", onCloseAutoFocus: (d) => {
      const f = r == null ? void 0 : r.current;
      f != null && f.isConnected && (d.preventDefault(), f.focus());
    }, children: [
      /* @__PURE__ */ g.jsxs("div", { className: "pu-modal-heading", children: [
        /* @__PURE__ */ g.jsxs("div", { children: [
          /* @__PURE__ */ g.jsx(NT, { className: "pu-drawer-title", children: n }),
          /* @__PURE__ */ g.jsx(zT, { className: "pu-drawer-description", children: i })
        ] }),
        /* @__PURE__ */ g.jsx(IT, { className: "pu-icon-button", "aria-label": o, children: /* @__PURE__ */ g.jsx(PM, { "aria-hidden": "true", size: 18 }) })
      ] }),
      /* @__PURE__ */ g.jsx("div", { className: "pu-modal-body", children: c })
    ] })
  ] });
}
const Bb = "praxis.console.inspectorWidth";
function M0() {
  try {
    const n = window.localStorage.getItem(Bb);
    if (!n) return;
    const i = Number(n);
    if (Number.isFinite(i)) return Math.min(720, Math.max(340, Math.round(i)));
  } catch {
  }
}
function A0(n) {
  try {
    window.localStorage.setItem(Bb, String(n));
  } catch {
  }
}
function qb({ open: n, title: i, description: o, collapseLabel: r, onClose: c, children: d }) {
  const f = x.useRef(null), [p, h] = x.useState(!1);
  x.useEffect(() => {
    if (!n) return;
    const v = M0();
    v && document.documentElement.style.setProperty("--praxis-inspector-width", `${v}px`);
    function S(w) {
      w.key === "Escape" && (document.querySelector('[role="dialog"], [role="alertdialog"]') || c());
    }
    return window.addEventListener("keydown", S), () => {
      window.removeEventListener("keydown", S);
    };
  }, [n, c]);
  function y(v) {
    var T;
    v.preventDefault();
    const S = v.clientX, w = ((T = f.current) == null ? void 0 : T.getBoundingClientRect().width) || M0() || 460;
    let _ = w;
    h(!0);
    function E(D) {
      _ = Math.min(720, Math.max(340, Math.round(w + (S - D.clientX)))), document.documentElement.style.setProperty("--praxis-inspector-width", `${_}px`);
    }
    function R() {
      h(!1), A0(_), window.removeEventListener("mousemove", E), window.removeEventListener("mouseup", R);
    }
    window.addEventListener("mousemove", E), window.addEventListener("mouseup", R);
  }
  function b() {
    document.documentElement.style.setProperty("--praxis-inspector-width", "460px"), A0(460);
  }
  return !n || typeof document > "u" ? null : /* @__PURE__ */ g.jsxs("aside", { ref: f, className: "pu-inspector", role: "complementary", "aria-label": i, children: [
    /* @__PURE__ */ g.jsx(
      "div",
      {
        className: "praxis-inspector-resizer",
        role: "separator",
        "aria-orientation": "vertical",
        "data-resizing": p ? "true" : void 0,
        onMouseDown: y,
        onDoubleClick: b
      }
    ),
    /* @__PURE__ */ g.jsxs("div", { className: "pu-drawer-heading", children: [
      /* @__PURE__ */ g.jsxs("div", { className: "praxis-title", children: [
        /* @__PURE__ */ g.jsx("h2", { className: "pu-drawer-title", children: i }),
        o && /* @__PURE__ */ g.jsx("praxis-tip", { label: i, text: o })
      ] }),
      /* @__PURE__ */ g.jsxs("button", { type: "button", className: "pu-collapse-btn", onClick: c, "aria-label": r, children: [
        /* @__PURE__ */ g.jsx(HM, { "aria-hidden": "true", size: 16 }),
        /* @__PURE__ */ g.jsx("span", { children: r })
      ] })
    ] }),
    /* @__PURE__ */ g.jsx("div", { className: "pu-drawer-body", children: d })
  ] });
}
function $M({ actions: n, moreLabel: i, maxInline: o = 3 }) {
  const [r, c] = x.useState(!1), d = n.slice(0, o), f = n.slice(o);
  return x.useEffect(() => {
    if (!r) return;
    function p(h) {
      h.target instanceof Element && h.target.closest(".pu-row-actions-menu") || c(!1);
    }
    return window.addEventListener("scroll", p, !0), () => window.removeEventListener("scroll", p, !0);
  }, [r]), /* @__PURE__ */ g.jsxs(
    "div",
    {
      className: "pu-row-actions",
      onClick: (p) => p.stopPropagation(),
      onKeyDown: (p) => {
        (p.key === "Enter" || p.key === " ") && p.stopPropagation();
      },
      children: [
        d.map((p) => /* @__PURE__ */ g.jsx(
          "button",
          {
            type: "button",
            disabled: p.disabled,
            className: `pu-row-action-btn${p.variant && p.variant !== "default" ? ` pu-row-action-btn--${p.variant}` : ""}`,
            onClick: (h) => {
              h.stopPropagation(), p.onClick(h);
            },
            children: p.label
          },
          p.key
        )),
        f.length > 0 && /* @__PURE__ */ g.jsxs(iT, { modal: !1, open: r, onOpenChange: c, children: [
          /* @__PURE__ */ g.jsx(rT, { asChild: !0, children: /* @__PURE__ */ g.jsx("button", { type: "button", className: "pu-row-action-btn pu-row-action-btn--icon", "aria-label": i, children: /* @__PURE__ */ g.jsx(LM, { "aria-hidden": "true", size: 15 }) }) }),
          /* @__PURE__ */ g.jsx(uT, { children: /* @__PURE__ */ g.jsx(cT, { className: "pu-row-actions-menu", align: "end", sideOffset: 4, collisionPadding: 8, children: f.map((p) => /* @__PURE__ */ g.jsx(dT, { disabled: p.disabled, asChild: !0, children: /* @__PURE__ */ g.jsx(
            "button",
            {
              type: "button",
              disabled: p.disabled,
              className: `pu-row-actions-item${p.variant === "danger" ? " pu-row-actions-item--danger" : ""}`,
              onClick: (h) => p.onClick(h),
              children: p.label
            }
          ) }, p.key)) }) })
        ] })
      ]
    }
  );
}
const D0 = {
  overview: ["用量概览", "Overview", "利用概要"],
  invocations: ["调用记录", "Calls", "呼び出し履歴"],
  ledger: ["额度流水", "Credit activity", "クレジット履歴"],
  quotas: ["本月账户余额", "Monthly balances", "今月のアカウント残高"],
  policies: ["预算策略", "Budget policies", "予算ポリシー"],
  topups: ["追加审批", "Top-up requests", "追加承認"]
};
function rr(n) {
  return n.locale === "zh-CN" ? "用量与预算" : n.locale === "ja-JP" ? "利用量と予算" : "Usage & budgets";
}
function Gb({ host: n, current: i, select: o }) {
  const r = n.locale === "zh-CN" ? 0 : n.locale === "ja-JP" ? 2 : 1;
  return /* @__PURE__ */ g.jsx("div", { "data-praxis-tabs": !0, role: "tablist", "aria-label": rr(n), children: Object.keys(D0).map((c) => {
    const d = c === "policies" || c === "topups", f = d ? "/usage/policies" : "/usage/tenant";
    return !n.hasCapability(d ? "usage.policy.manage" : "usage.tenant.read") || n.availablePages && !n.availablePages.includes(f) ? null : /* @__PURE__ */ g.jsx(
      Be,
      {
        variant: "ghost",
        role: "tab",
        id: "usage-" + c,
        "aria-selected": i === c,
        tabIndex: i === c ? 0 : -1,
        onClick: () => o(c),
        children: D0[c][r]
      },
      c
    );
  }) });
}
const oo = "praxis-llm-usage", kb = {
  own: "usage.own.read",
  tenant: "usage.tenant.read"
}, pp = {
  policyManage: "usage.policy.manage",
  creditAdjust: "usage.credit.adjust"
};
function Fb(n) {
  if (!n || typeof n.locale != "string" || typeof n.hasCapability != "function" || typeof n.request != "function")
    throw new TypeError("Praxis Usage host contract is invalid");
}
class Dt extends Error {
  constructor(i, o) {
    super(o), this.status = i, this.code = o, this.name = "ApiFailure";
  }
}
const ro = "/api/usage-management/v1", XM = /^[A-Za-z0-9][A-Za-z0-9_.:/-]{0,255}$/, Bs = /^[A-Za-z0-9_-]{1,2048}$/, qs = 200;
async function Yb(n, i, o, r) {
  const c = await og(n, i, "overview", o, void 0, r);
  return nA(await Dl(c), i, o);
}
async function $b(n, i, o, r, c, d = 20) {
  const f = await og(n, i, "invocations", o, r, c, d);
  return lA(await Dl(f), i);
}
async function Xb(n, i, o, r, c, d = 20) {
  const f = await og(n, i, "ledger", o, r, c, d);
  return aA(await Dl(f), i);
}
async function QM(n, i, o, r = 20) {
  if (i !== void 0 && !Bs.test(i)) throw new Dt(400, "invalid_query");
  if (!Gs(r) || r > qs) throw new Dt(400, "invalid_query");
  const c = new URLSearchParams({ limit: String(r) });
  i && c.set("cursor", i);
  const d = await n.request({
    audience: oo,
    path: `${ro}/tenant/policies?${c.toString()}`,
    init: { method: "GET", headers: { Accept: "application/json" }, signal: o }
  });
  return tA(await Dl(d));
}
function KM(n, i, o) {
  return Kb(n, "/tenant/policies/create", i.policyId, {
    policy_id: i.policyId,
    scope_type: i.scopeType,
    subject_id: i.scopeType === "tenant" ? "" : i.subjectId,
    period: i.period,
    base_credit_units: i.baseCreditUnits,
    ...i.alertThresholds ? { alert_thresholds: i.alertThresholds } : {}
  }, o);
}
function Qb(n, i, o) {
  return Kb(n, "/tenant/policies/update", `${i.policyId}:revision:${i.expectedRevision}`, {
    policy_id: i.policyId,
    base_credit_units: i.baseCreditUnits,
    ...i.alertThresholds ? { alert_thresholds: i.alertThresholds } : {},
    status: i.status
  }, o, i.expectedRevision);
}
async function ZM(n, i, o) {
  const r = await Zb(n, "/tenant/credit-adjustments", i.adjustmentId, {
    adjustment_id: i.adjustmentId,
    policy_id: i.policyId,
    credit_delta_units: i.creditDeltaUnits,
    reason: i.reason
  }, o);
  await Dl(r);
}
async function JM(n, i = {}, o) {
  const r = new URLSearchParams();
  r.set("page", String(i.page ?? 1)), r.set("page_size", String(i.pageSize ?? 20)), i.status && r.set("status", i.status), i.scope && r.set("scope", i.scope);
  const c = await n.request({
    audience: oo,
    path: `${ro}/topup-requests?${r.toString()}`,
    init: { method: "GET", headers: { Accept: "application/json" }, signal: o }
  }), d = await Dl(c);
  return {
    items: (Array.isArray(d.items) ? d.items : []).map((p) => {
      const h = p;
      return {
        policyId: String(h.policy_id ?? ""),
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
    total: Number(d.total ?? 0),
    page: Number(d.page ?? 1),
    pageSize: Number(d.page_size ?? 20)
  };
}
async function WM(n, i, o) {
  const r = await n.request({
    audience: oo,
    path: `${ro}/topup-requests`,
    init: {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: JSON.stringify({
        scope_type: i.scopeType,
        subject_id: i.subjectId,
        target_period: i.targetPeriod,
        requested_delta_units: i.requestedDeltaUnits,
        reason: i.reason
      }),
      signal: o
    }
  });
  await Dl(r);
}
function og(n, i, o, r, c, d, f = 20) {
  if (uA(r), c !== void 0 && !Bs.test(c)) throw new Dt(400, "invalid_query");
  const p = new URLSearchParams({ from_ms: String(r.fromMs), to_ms: String(r.toMs) });
  if (o !== "overview") {
    if (!Gs(f) || f > qs) throw new Dt(400, "invalid_query");
    p.set("limit", String(f)), c && p.set("cursor", c);
  }
  const h = i === "own" ? "me" : "tenant";
  return n.request({
    audience: oo,
    path: `${ro}/${h}/${o}?${p.toString()}`,
    init: { method: "GET", headers: { Accept: "application/json" }, signal: d }
  });
}
async function Kb(n, i, o, r, c, d) {
  const f = await Zb(n, i, o, r, c, d), p = await Dl(f), h = eA(f), y = Wb(p, !0);
  return y.revision !== h && St(), y;
}
function Zb(n, i, o, r, c, d) {
  if (!ua(o) || d !== void 0 && !Gs(d)) throw new Dt(400, "invalid_request");
  return n.request({
    audience: oo,
    path: `${ro}${i}`,
    init: {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        "Idempotency-Key": o,
        ...d === void 0 ? {} : { "If-Match": `"${d}"` }
      },
      body: JSON.stringify(r),
      signal: c
    }
  });
}
function eA(n) {
  const i = n.headers.get("ETag");
  (i === null || !/^"[1-9][0-9]*"$/.test(i)) && St();
  const o = i.slice(1, -1), r = Number(o);
  return (!Gs(r) || String(r) !== o) && St(), r;
}
function tA(n) {
  return (!cn(n) || !($t(n, ["items"]) || $t(n, ["items", "next_cursor"])) || !Array.isArray(n.items) || n.items.length > qs || "next_cursor" in n && (typeof n.next_cursor != "string" || !Bs.test(n.next_cursor))) && St(), {
    items: n.items.map((i) => Wb(i, !1)),
    ...typeof n.next_cursor == "string" ? { nextCursor: n.next_cursor } : {}
  };
}
function Jb(n) {
  if (!n) return !0;
  const i = n.split(",");
  return i.length <= 8 && i.every((o, r) => /^([1-9][0-9]?|100)$/.test(o) && (r === 0 || Number(o) > Number(i[r - 1])));
}
function Wb(n, i) {
  cn(n) || St();
  const o = n.scope_type === "user" || n.scope_type === "organization" || n.scope_type === "role", r = ["policy_id", "scope_type", ...o ? ["subject_id"] : [], "period", "base_credit_units", "status", "revision", ..."alert_thresholds" in n ? ["alert_thresholds"] : [], ...i ? ["replayed"] : []];
  return (!$t(n, r) || !ua(n.policy_id) || "alert_thresholds" in n && (typeof n.alert_thresholds != "string" || !Jb(n.alert_thresholds)) || n.scope_type !== "tenant" && n.scope_type !== "organization" && n.scope_type !== "role" && n.scope_type !== "user" || o && !ua(n.subject_id) || n.period !== "daily" && n.period !== "monthly" || !dn(n.base_credit_units) || n.base_credit_units < 1 || n.status !== "active" && n.status !== "disabled" || !dn(n.revision) || n.revision < 1 || i && typeof n.replayed != "boolean") && St(), {
    policyId: n.policy_id,
    scopeType: n.scope_type,
    ...o ? { subjectId: n.subject_id } : {},
    period: n.period,
    baseCreditUnits: n.base_credit_units,
    ...n.alert_thresholds ? { alertThresholds: n.alert_thresholds } : {},
    status: n.status,
    revision: n.revision
  };
}
function nA(n, i, o) {
  const r = i === "tenant" && cn(n) && "analysis" in n;
  (!cn(n) || !$t(n, ["scope", "from_ms", "to_ms", "balance", "usage", ...r ? ["analysis"] : []]) || n.scope !== i || n.from_ms !== o.fromMs || n.to_ms !== o.toMs || !cn(n.balance) || !cn(n.usage) || !$t(n.balance, ["account_count", "base_credit_units", "adjusted_credit_units", "available_credit_units", "consumed_credit_units", "remaining_credit_units"])) && St();
  const c = i === "tenant" && !r ? ["invocation_count", "input_tokens", "output_tokens", "cache_read_tokens", "cache_write_tokens", "charged_credit_units", "provider_cost_micros"] : ["invocation_count", "input_tokens", "output_tokens", "cache_read_tokens", "cache_write_tokens", "charged_credit_units"];
  $t(n.usage, c) || St();
  const d = [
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
  return (!d.every(dn) || !f.every(dn) || !Number.isSafeInteger(f.map(Number).reduce((p, h) => p + h, 0)) || i === "tenant" && !r && !dn(n.usage.provider_cost_micros)) && St(), {
    scope: i,
    range: o,
    ...r ? { analysis: cA(n.analysis, o, f.slice(1, 5).reduce((p, h) => p + Number(h), 0)) } : {},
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
      ...i === "tenant" && !r ? { providerCostMicros: n.usage.provider_cost_micros } : {}
    }
  };
}
function lA(n, i) {
  const o = eS(n, i);
  return { items: o.items.map((r) => iA(r, i)), ...o.nextCursor ? { nextCursor: o.nextCursor } : {} };
}
function aA(n, i) {
  const o = eS(n, i);
  return { items: o.items.map(oA), ...o.nextCursor ? { nextCursor: o.nextCursor } : {} };
}
function iA(n, i) {
  cn(n) || St();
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
    ...i === "tenant" ? ["provider_cost_micros", "currency", "organization_id"] : [],
    "occurred_at_ms",
    "recorded_at_ms"
  ];
  return (!$t(n, o) || !cn(n.tokens) || !$t(n.tokens, ["input", "output", "cache_read", "cache_write"]) || ![n.invocation_id, n.request_id, n.route_key, n.protocol, n.provider, n.provider_model, n.outcome, n.usage_source].every(ua) || i === "tenant" && (!ua(n.user_id) || n.currency !== "USD" && n.currency !== "CNY" || n.organization_id !== "" && !ua(n.organization_id)) || typeof n.reached_provider != "boolean" || typeof n.usage_trusted != "boolean" || ![n.tokens.input, n.tokens.output, n.tokens.cache_read, n.tokens.cache_write, n.charged_credit_units].every(dn) || !Number.isSafeInteger([n.tokens.input, n.tokens.output, n.tokens.cache_read, n.tokens.cache_write].map(Number).reduce((r, c) => r + c, 0)) || i === "tenant" && !dn(n.provider_cost_micros) || !hr(n.occurred_at_ms) || !hr(n.recorded_at_ms)) && St(), {
    invocationId: n.invocation_id,
    requestId: n.request_id,
    ...i === "tenant" ? { userId: n.user_id, currency: n.currency, organizationId: n.organization_id } : {},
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
    ...i === "tenant" ? { providerCostMicros: n.provider_cost_micros } : {},
    occurredAtMs: n.occurred_at_ms,
    recordedAtMs: n.recorded_at_ms
  };
}
function oA(n) {
  return (!cn(n) || !$t(n, [
    "entry_id",
    "account_id",
    "reference_id",
    "entry_type",
    "credit_delta_units",
    "consumed_after_units",
    "remaining_after_units",
    "created_at_ms"
  ]) || ![n.entry_id, n.account_id, n.reference_id, n.entry_type].every(ua) || !gp(n.credit_delta_units) || !dn(n.consumed_after_units) || !gp(n.remaining_after_units) || !hr(n.created_at_ms)) && St(), {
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
function eS(n, i) {
  return (!cn(n) || !($t(n, ["scope", "items"]) || $t(n, ["scope", "items", "next_cursor"])) || n.scope !== i || !Array.isArray(n.items) || n.items.length > qs || "next_cursor" in n && (typeof n.next_cursor != "string" || !Bs.test(n.next_cursor))) && St(), { items: n.items, ...typeof n.next_cursor == "string" ? { nextCursor: n.next_cursor } : {} };
}
async function Dl(n) {
  if (!n.ok) throw await rA(n);
  if (nS(n) !== "application/json") throw new Dt(502, "invalid_response");
  const i = await tS(n, 256 * 1024);
  try {
    return JSON.parse(i);
  } catch {
    throw new Dt(502, "invalid_response");
  }
}
async function rA(n) {
  let i = "request_failed";
  try {
    if (nS(n) === "application/json") {
      const o = JSON.parse(await tS(n, 8192));
      cn(o) && $t(o, ["code"]) && sA(o.code) && (i = o.code);
    }
  } catch {
  }
  return new Dt(n.status, i);
}
async function tS(n, i) {
  const o = Number(n.headers.get("Content-Length"));
  if (Number.isFinite(o) && o > i) throw new Dt(502, "response_too_large");
  if (!n.body) return "";
  const r = n.body.getReader(), c = new TextDecoder();
  let d = 0, f = "";
  for (; ; ) {
    const { done: p, value: h } = await r.read();
    if (p) break;
    if (d += h.byteLength, d > i)
      throw await r.cancel(), new Dt(502, "response_too_large");
    f += c.decode(h, { stream: !0 });
  }
  return f + c.decode();
}
function nS(n) {
  var i, o;
  return ((o = (i = n.headers.get("Content-Type")) == null ? void 0 : i.split(";", 1)[0]) == null ? void 0 : o.trim().toLowerCase()) ?? "";
}
function uA(n) {
  if (!hr(n.fromMs) || !hr(n.toMs) || n.toMs <= n.fromMs || n.toMs - n.fromMs > 316224e5)
    throw new Dt(400, "invalid_query");
}
function $t(n, i) {
  return Object.keys(n).length === i.length && i.every((r) => Object.prototype.hasOwnProperty.call(n, r));
}
function ua(n) {
  return typeof n == "string" && XM.test(n);
}
function sA(n) {
  return typeof n == "string" && /^[a-z][a-z0-9_.:-]{0,127}$/.test(n);
}
function gp(n) {
  return typeof n == "number" && Number.isSafeInteger(n);
}
function dn(n) {
  return gp(n) && n >= 0;
}
function Gs(n) {
  return dn(n) && n > 0;
}
function hr(n) {
  return dn(n) && n > 0;
}
function cn(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function St() {
  throw new Dt(502, "invalid_response");
}
async function mp(n, i = "monthly", o, r = "own") {
  const c = await n.request({
    audience: oo,
    path: `${ro}/zero-usage-accounts?period=${encodeURIComponent(i)}&scope=${r}`,
    init: { method: "GET", headers: { Accept: "application/json" }, signal: o }
  }), d = await Dl(c);
  return (Array.isArray(d.items) ? d.items : []).map((p) => {
    const h = p;
    return {
      userId: String(h.user_id ?? ""),
      displayName: h.display_name ? String(h.display_name) : void 0,
      matchedScope: String(h.matched_scope ?? ""),
      matchedPolicyId: String(h.matched_policy_id ?? ""),
      effectiveCredits: Number(h.effective_credits ?? 0),
      adjustedCredits: Number(h.adjusted_credits ?? 0),
      usedCredits: Number(h.used_credits ?? 0),
      remainingCredits: Number(h.remaining_credits ?? 0),
      invocationCount: Number(h.invocation_count ?? 0)
    };
  });
}
function cA(n, i, o) {
  (!cn(n) || !$t(n, ["days", "models", "members", "departments", "providers"])) && St();
  const r = Math.floor(i.fromMs / 864e5), c = Math.ceil(i.toMs / 864e5) - r;
  function d(f, p) {
    (!Array.isArray(f) || (p === "days" ? f.length !== c : p !== "providers" && f.length > 10)) && St();
    const h = /* @__PURE__ */ new Set();
    let y = Number.MAX_SAFE_INTEGER;
    const b = f.map((v, S) => ((!cn(v) || !$t(v, ["key", "tokens", "usd_micros", "cny_micros"]) || !(ua(v.key) || p === "departments" && v.key === "") || h.has(v.key) || !dn(v.tokens) || !dn(v.usd_micros) || !dn(v.cny_micros)) && St(), (p === "days" ? v.key !== new Date((r + S) * 864e5).toISOString().slice(0, 10) : p !== "providers" && v.tokens > y) && St(), y = v.tokens, h.add(v.key), { key: v.key, tokens: v.tokens, usd_micros: v.usd_micros, cny_micros: v.cny_micros }));
    for (const v of ["tokens", "usd_micros", "cny_micros"]) {
      const S = b.reduce((w, _) => w + _[v], 0);
      (!Number.isSafeInteger(S) || v === "tokens" && (p === "days" ? S !== o : S > o)) && St();
    }
    return b;
  }
  return { providers: d(n.providers, "providers"), days: d(n.days, "days"), models: d(n.models, "models"), members: d(n.members, "members"), departments: d(n.departments, "departments") };
}
const Qi = (n) => new Date(n).toISOString();
function dA(n, i = Date.now()) {
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(n)) throw Error("month");
  const o = Date.parse(n + "-01T00:00:00Z");
  if (o < 1 || o >= i) throw Error("month");
  const r = new Date(o);
  return r.setUTCMonth(r.getUTCMonth() + 1), { fromMs: o, toMs: Math.min(i, r.getTime()) };
}
function ur(n) {
  return n.map((i) => '"' + (typeof i == "string" && /^(?:[\r\t\n]|\s*[=+@-])/.test(i) ? "'" + i : String(i)).replaceAll('"', '""') + '"').join(",") + `\r
`;
}
function lS(n, i) {
  const o = URL.createObjectURL(n), r = document.createElement("a");
  r.href = o, r.download = i, document.body.appendChild(r);
  try {
    r.click();
  } finally {
    r.remove(), setTimeout(() => URL.revokeObjectURL(o), 3e4);
  }
}
async function fA({ host: n, scope: i, range: o, surface: r }, c, d, f) {
  const p = n;
  n = {
    ...p,
    async request(R) {
      var T;
      for (let D = 0; ; D++) {
        d.throwIfAborted();
        const O = await p.request(R);
        if (O.status !== 429 || D >= 3) return O;
        await ((T = O.body) == null ? void 0 : T.cancel());
        const z = Math.min(60, Math.max(1, Number(O.headers.get("Retry-After")) || 60));
        d.throwIfAborted(), await new Promise((A, U) => {
          const I = () => {
            clearTimeout(G), U(d.reason);
          }, G = setTimeout(() => {
            d.removeEventListener("abort", I), A();
          }, z * 1e3);
          d.addEventListener("abort", I, { once: !0 });
        });
      }
    }
  };
  const h = i === "tenant", y = ["\uFEFF"], b = /* @__PURE__ */ new Set();
  let v, S = 0, w = 0;
  const _ = { input: 0, output: 0, read: 0, write: 0, credits: 0, USD: 0n, CNY: 0n }, E = r === "invocations" ? await Yb(n, i, o, d) : void 0;
  y.push(
    ur(
      E ? [
        "invocation_id",
        "recorded_at_UTC",
        "occurred_at_UTC",
        "request_id",
        "route",
        "provider",
        "model",
        "outcome",
        "input_tokens",
        "output_tokens",
        "cache_read_tokens",
        "cache_write_tokens",
        "charged_credit_units",
        ...h ? ["member_id", "department_id", "currency", "provider_cost_micros"] : []
      ] : [
        "entry_id",
        "created_at_UTC",
        "account_id",
        "type",
        "reference",
        "delta_credit_units",
        "consumed_after_credit_units",
        "remaining_after_credit_units"
      ]
    )
  );
  do {
    d.throwIfAborted();
    let R = "";
    if (r === "invocations") {
      const T = await $b(n, i, o, v, d, 100);
      for (const D of T.items) {
        const O = D.tokens;
        S++, _.input += O.input, _.output += O.output, _.read += O.cacheRead, _.write += O.cacheWrite, _.credits += D.chargedCreditUnits, D.currency && (_[D.currency] += BigInt(D.providerCostMicros)), !(c.member && D.userId !== c.member || c.model && D.providerModel !== c.model || c.outcome && D.outcome !== c.outcome) && (R += ur([
          D.invocationId,
          Qi(D.recordedAtMs),
          Qi(D.occurredAtMs),
          D.requestId,
          D.routeKey,
          D.provider,
          D.providerModel,
          D.outcome,
          O.input,
          O.output,
          O.cacheRead,
          O.cacheWrite,
          D.chargedCreditUnits,
          ...h ? [D.userId, D.organizationId, D.currency, D.providerCostMicros] : []
        ]), w++);
      }
      v = T.nextCursor;
    } else {
      const T = await Xb(n, i, o, v, d, 100);
      for (const D of T.items)
        S++, !(c.entryType && D.entryType !== c.entryType) && (R += ur([
          D.entryId,
          Qi(D.createdAtMs),
          D.accountId,
          D.entryType,
          D.referenceId,
          D.creditDeltaUnits,
          D.consumedAfterUnits,
          D.remainingAfterUnits
        ]), w++);
      v = T.nextCursor;
    }
    if (v) {
      if (b.has(v)) throw Error("cursor");
      b.add(v);
    }
    R && y.push(new Blob([R])), f(S);
  } while (v);
  if (d.throwIfAborted(), E) {
    const R = E.usage, T = (D) => {
      var O;
      return (O = E.analysis) == null ? void 0 : O.days.reduce((z, A) => z + BigInt(A[D]), 0n);
    };
    if (S !== R.invocationCount || _.input !== R.inputTokens || _.output !== R.outputTokens || _.read !== R.cacheReadTokens || _.write !== R.cacheWriteTokens || _.credits !== R.chargedCreditUnits || h && (T("usd_micros") !== _.USD || T("cny_micros") !== _.CNY))
      throw Error("mismatch");
  }
  return { count: w, file: new Blob(y, { type: "text/csv;charset=utf-8" }) };
}
function pA(n) {
  var S;
  const i = n.host.locale === "zh-CN", [o, r] = x.useState(!1), [c, d] = x.useState(!1), [f, p] = x.useState(""), [h, y] = x.useState(""), b = x.useRef(null);
  x.useEffect(() => () => {
    var w;
    return (w = b.current) == null ? void 0 : w.abort();
  }, []);
  async function v(w) {
    if (b.current) return;
    const _ = new AbortController();
    b.current = _, d(!0), p("");
    try {
      const E = new FormData(w), R = (z) => String(E.get(z) ?? "").trim(), T = R("month"), D = T ? dA(T) : n.range, O = await fA(
        { ...n, range: D },
        {
          model: R("model"),
          member: h || R("member"),
          outcome: R("outcome"),
          entryType: R("entryType")
        },
        _.signal,
        (z) => p((i ? "已读取 " : "Read ") + z)
      );
      _.signal.throwIfAborted(), lS(
        O.file,
        "praxis-" + n.scope + "-" + n.surface + "-" + (T || Qi(D.fromMs).slice(0, 10) + "_" + Qi(D.toMs).slice(0, 10)) + "-UTC.csv"
      ), p((i ? "已导出行数 " : "Rows exported ") + O.count);
    } catch (E) {
      _.signal.aborted || p(
        E instanceof Error && E.message === "mismatch" ? i ? "明细与汇总不一致，已取消下载，请重试" : "Totals differ. Download cancelled. Retry." : i ? "导出失败，请检查月份或重试" : "Export failed. Check month or retry."
      );
    } finally {
      b.current = null, _.signal.aborted || d(!1);
    }
  }
  return /* @__PURE__ */ g.jsxs(g.Fragment, { children: [
    /* @__PURE__ */ g.jsx(
      Be,
      {
        type: "button",
        "aria-expanded": o,
        onClick: () => {
          var w;
          (w = b.current) == null || w.abort(), d(!1), p(""), y(""), r(!o);
        },
        children: c ? i ? "取消导出" : "Cancel export" : i ? "导出 CSV" : "Export CSV"
      }
    ),
    o && /* @__PURE__ */ g.jsxs(
      "form",
      {
        className: "pu-export",
        onSubmit: (w) => {
          w.preventDefault(), v(w.currentTarget);
        },
        children: [
          /* @__PURE__ */ g.jsxs("fieldset", { disabled: c, children: [
            /* @__PURE__ */ g.jsx("legend", { children: i ? "按 UTC 入账时间导出全部匹配记录。月份留空使用当前时间范围，其余留空不限，精确匹配。" : "All matching records by UTC posting date. Blank month uses current range. Optional filters match exactly." }),
            /* @__PURE__ */ g.jsxs("label", { children: [
              i ? "自然月" : "Month",
              /* @__PURE__ */ g.jsx("praxis-date", { config: { mode: "month", name: "month", label: i ? "自然月" : "Month", max: Qi(Date.now()).slice(0, 7) } })
            ] }),
            n.surface === "ledger" ? /* @__PURE__ */ g.jsxs("label", { children: [
              i ? "流水类型" : "Entry type",
              /* @__PURE__ */ g.jsx(Pt, { name: "entryType" })
            ] }) : /* @__PURE__ */ g.jsxs(g.Fragment, { children: [
              /* @__PURE__ */ g.jsxs("label", { children: [
                i ? "模型" : "Model",
                /* @__PURE__ */ g.jsx(Pt, { name: "model" })
              ] }),
              /* @__PURE__ */ g.jsxs("label", { children: [
                i ? "调用结果" : "Outcome",
                /* @__PURE__ */ g.jsx(Pt, { name: "outcome" })
              ] }),
              n.scope === "tenant" && /* @__PURE__ */ g.jsxs("label", { children: [
                i ? "成员 ID" : "Member ID",
                (S = n.host.choices) != null && S.members ? /* @__PURE__ */ g.jsx(
                  "praxis-choice",
                  {
                    config: {
                      value: h,
                      label: i ? "成员" : "Member",
                      load: n.host.choices.members,
                      onPick: y,
                      disabled: c
                    }
                  }
                ) : /* @__PURE__ */ g.jsx(Pt, { name: "member" })
              ] })
            ] }),
            /* @__PURE__ */ g.jsx(Be, { type: "submit", children: i ? "下载全部匹配行" : "Download all matches" })
          ] }),
          /* @__PURE__ */ g.jsx("output", { children: f })
        ]
      }
    )
  ] });
}
function gA(n) {
  return [
    "USD " + Ki(n.reduce((i, o) => i + o.usd_micros, 0)),
    "CNY " + Ki(n.reduce((i, o) => i + o.cny_micros, 0))
  ].join(" · ");
}
function Ki(n) {
  return (n / 1e6).toLocaleString(void 0, { maximumFractionDigits: 6 });
}
function Pf({
  data: n,
  metric: i,
  label: o,
  index: r,
  setIndex: c
}) {
  var b, v;
  const d = Math.max(1, ...n.map((S) => S[i])), f = (S) => i === "tokens" ? S.toLocaleString() : Ki(S), p = (S) => 4 + 392 * S / Math.max(1, n.length - 1), h = (S) => 92 - S[i] * 84 / d, y = n[r];
  return /* @__PURE__ */ g.jsxs("div", { className: "pu-chart", children: [
    /* @__PURE__ */ g.jsxs("strong", { children: [
      o,
      " · ",
      f(y[i])
    ] }),
    /* @__PURE__ */ g.jsxs("small", { children: [
      y.key,
      " UTC"
    ] }),
    /* @__PURE__ */ g.jsxs(
      "svg",
      {
        role: "img",
        "aria-label": o,
        viewBox: "0 0 400 100",
        onPointerMove: (S) => {
          const w = S.currentTarget.getBoundingClientRect();
          w.width && c(
            Math.max(
              0,
              Math.min(n.length - 1, Math.round((S.clientX - w.left) / w.width * (n.length - 1)))
            )
          );
        },
        children: [
          [8, 50, 92].map((S) => /* @__PURE__ */ g.jsx("path", { stroke: "#dce3ed", d: "M4 " + S + " H396" }, S)),
          /* @__PURE__ */ g.jsx(
            "polyline",
            {
              fill: "none",
              stroke: i === "tokens" ? "#2663cd" : "#00796b",
              strokeWidth: "2",
              points: n.map((S, w) => p(w) + "," + h(S)).join(" ")
            }
          ),
          /* @__PURE__ */ g.jsx("circle", { fill: "currentColor", cx: p(r), cy: h(y), r: "3" })
        ]
      }
    ),
    /* @__PURE__ */ g.jsxs("small", { children: [
      (b = n[0]) == null ? void 0 : b.key,
      " — ",
      (v = n.at(-1)) == null ? void 0 : v.key,
      " · max ",
      f(d)
    ] })
  ] });
}
function mA({ data: n, host: i }) {
  const o = i.locale === "zh-CN", [r, c] = x.useState(n.days.length - 1), [d, f] = x.useState({});
  x.useEffect(() => {
    var y, b;
    const h = new AbortController();
    for (const [v, S] of [
      ["members", (y = i.choices) == null ? void 0 : y.members],
      ["departments", (b = i.choices) == null ? void 0 : b.organizations]
    ])
      S && n[v].length && S(h.signal).then((w) => {
        h.signal.aborted || f((_) => ({ ..._, [v]: new Map(w.map((E) => [E.value, E.label])) }));
      }).catch(() => {
      });
    return () => h.abort();
  }, [n, i]);
  const p = { index: r, setIndex: c, data: n.days };
  return /* @__PURE__ */ g.jsxs("section", { className: "pu-analysis", children: [
    /* @__PURE__ */ g.jsxs("div", { className: "pu-plot-grid", children: [
      /* @__PURE__ */ g.jsx(Pf, { ...p, label: "Token", metric: "tokens" }),
      /* @__PURE__ */ g.jsx(Pf, { ...p, label: "USD", metric: "usd_micros" }),
      /* @__PURE__ */ g.jsx(Pf, { ...p, label: "CNY", metric: "cny_micros" })
    ] }),
    /* @__PURE__ */ g.jsx(
      Pt,
      {
        type: "range",
        min: 0,
        max: n.days.length - 1,
        value: r,
        onChange: (h) => c(Number(h.target.value)),
        "aria-label": o ? "选择入账日期" : "Recorded day"
      }
    ),
    /* @__PURE__ */ g.jsx("p", { children: o ? "按 UTC 入账日汇总，Token 含输入、输出和缓存读写。部门采用请求发起时的直属组织。" : "UTC posting date. Tokens include input, output and cache reads and writes. Department at admission." }),
    /* @__PURE__ */ g.jsx("div", { className: "pu-plot-grid", children: ["usd_micros", "cny_micros"].map((h) => {
      const y = n.providers.reduce((b, v) => b + v[h], 0);
      return y ? /* @__PURE__ */ g.jsxs("div", { className: "pu-chart", children: [
        /* @__PURE__ */ g.jsxs("strong", { children: [
          o ? "供应商成本占比" : "Cost by provider",
          " · ",
          h === "usd_micros" ? "USD" : "CNY"
        ] }),
        n.providers.filter((b) => b[h] > 0).sort((b, v) => v[h] - b[h]).map((b) => /* @__PURE__ */ g.jsxs("div", { className: "pu-share", children: [
          /* @__PURE__ */ g.jsx("span", { children: b.key }),
          /* @__PURE__ */ g.jsx("progress", { max: y, value: b[h] }),
          /* @__PURE__ */ g.jsxs("span", { children: [
            Ki(b[h]),
            " · ",
            (b[h] * 100 / y).toFixed(1),
            "%"
          ] })
        ] }, b.key))
      ] }, h) : null;
    }) }),
    /* @__PURE__ */ g.jsx("div", { className: "pu-plot-grid", children: ["departments", "members", "models"].map((h, y) => /* @__PURE__ */ g.jsxs("div", { children: [
      /* @__PURE__ */ g.jsxs("strong", { children: [
        (o ? ["部门", "成员", "模型"] : ["Departments", "Members", "Models"])[y],
        " · Token Top 10"
      ] }),
      !n[h].length && /* @__PURE__ */ g.jsx("p", { children: "—" }),
      n[h].map((b, v) => {
        var S;
        return /* @__PURE__ */ g.jsxs("details", { children: [
          /* @__PURE__ */ g.jsxs("summary", { title: b.key, children: [
            /* @__PURE__ */ g.jsxs("span", { children: [
              v + 1,
              ". ",
              ((S = d[h]) == null ? void 0 : S.get(b.key)) || b.key || (o ? "未分配" : "Unassigned")
            ] }),
            /* @__PURE__ */ g.jsx("b", { children: b.tokens.toLocaleString() })
          ] }),
          /* @__PURE__ */ g.jsxs("div", { children: [
            "USD ",
            Ki(b.usd_micros),
            " · CNY ",
            Ki(b.cny_micros)
          ] })
        ] }, b.key);
      })
    ] }, h)) })
  ] });
}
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
function ia(n, i) {
  return typeof n == "function" ? n(i) : n;
}
function fn(n, i) {
  return (o) => {
    i.setState((r) => ({
      ...r,
      [n]: ia(o, r[n])
    }));
  };
}
function ks(n) {
  return n instanceof Function;
}
function hA(n) {
  return Array.isArray(n) && n.every((i) => typeof i == "number");
}
function vA(n, i) {
  const o = [], r = (c) => {
    c.forEach((d) => {
      o.push(d);
      const f = i(d);
      f != null && f.length && r(f);
    });
  };
  return r(n), o;
}
function Re(n, i, o) {
  let r = [], c;
  return (d) => {
    let f;
    o.key && o.debug && (f = Date.now());
    const p = n(d);
    if (!(p.length !== r.length || p.some((b, v) => r[v] !== b)))
      return c;
    r = p;
    let y;
    if (o.key && o.debug && (y = Date.now()), c = i(...p), o == null || o.onChange == null || o.onChange(c), o.key && o.debug && o != null && o.debug()) {
      const b = Math.round((Date.now() - f) * 100) / 100, v = Math.round((Date.now() - y) * 100) / 100, S = v / 16, w = (_, E) => {
        for (_ = String(_); _.length < E; )
          _ = " " + _;
        return _;
      };
      console.info(`%c⏱ ${w(v, 5)} /${w(b, 5)} ms`, `
            font-size: .6rem;
            font-weight: bold;
            color: hsl(${Math.max(0, Math.min(120 - 120 * S, 120))}deg 100% 31%);`, o == null ? void 0 : o.key);
    }
    return c;
  };
}
function Te(n, i, o, r) {
  return {
    debug: () => {
      var c;
      return (c = n == null ? void 0 : n.debugAll) != null ? c : n[i];
    },
    key: !1,
    onChange: r
  };
}
function yA(n, i, o, r) {
  const c = () => {
    var f;
    return (f = d.getValue()) != null ? f : n.options.renderFallbackValue;
  }, d = {
    id: `${i.id}_${o.id}`,
    row: i,
    column: o,
    getValue: () => i.getValue(r),
    renderValue: c,
    getContext: Re(() => [n, o, i, d], (f, p, h, y) => ({
      table: f,
      column: p,
      row: h,
      cell: y,
      getValue: y.getValue,
      renderValue: y.renderValue
    }), Te(n.options, "debugCells"))
  };
  return n._features.forEach((f) => {
    f.createCell == null || f.createCell(d, o, i, n);
  }, {}), d;
}
function xA(n, i, o, r) {
  var c, d;
  const p = {
    ...n._getDefaultColumnDef(),
    ...i
  }, h = p.accessorKey;
  let y = (c = (d = p.id) != null ? d : h ? typeof String.prototype.replaceAll == "function" ? h.replaceAll(".", "_") : h.replace(/\./g, "_") : void 0) != null ? c : typeof p.header == "string" ? p.header : void 0, b;
  if (p.accessorFn ? b = p.accessorFn : h && (h.includes(".") ? b = (S) => {
    let w = S;
    for (const E of h.split(".")) {
      var _;
      w = (_ = w) == null ? void 0 : _[E];
    }
    return w;
  } : b = (S) => S[p.accessorKey]), !y)
    throw new Error();
  let v = {
    id: `${String(y)}`,
    accessorFn: b,
    parent: r,
    depth: o,
    columnDef: p,
    columns: [],
    getFlatColumns: Re(() => [!0], () => {
      var S;
      return [v, ...(S = v.columns) == null ? void 0 : S.flatMap((w) => w.getFlatColumns())];
    }, Te(n.options, "debugColumns")),
    getLeafColumns: Re(() => [n._getOrderColumnsFn()], (S) => {
      var w;
      if ((w = v.columns) != null && w.length) {
        let _ = v.columns.flatMap((E) => E.getLeafColumns());
        return S(_);
      }
      return [v];
    }, Te(n.options, "debugColumns"))
  };
  for (const S of n._features)
    S.createColumn == null || S.createColumn(v, n);
  return v;
}
const jt = "debugHeaders";
function O0(n, i, o) {
  var r;
  let d = {
    id: (r = o.id) != null ? r : i.id,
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
      const f = [], p = (h) => {
        h.subHeaders && h.subHeaders.length && h.subHeaders.map(p), f.push(h);
      };
      return p(d), f;
    },
    getContext: () => ({
      table: n,
      header: d,
      column: i
    })
  };
  return n._features.forEach((f) => {
    f.createHeader == null || f.createHeader(d, n);
  }), d;
}
const bA = {
  createTable: (n) => {
    n.getHeaderGroups = Re(() => [n.getAllColumns(), n.getVisibleLeafColumns(), n.getState().columnPinning.left, n.getState().columnPinning.right], (i, o, r, c) => {
      var d, f;
      const p = (d = r == null ? void 0 : r.map((v) => o.find((S) => S.id === v)).filter(Boolean)) != null ? d : [], h = (f = c == null ? void 0 : c.map((v) => o.find((S) => S.id === v)).filter(Boolean)) != null ? f : [], y = o.filter((v) => !(r != null && r.includes(v.id)) && !(c != null && c.includes(v.id)));
      return as(i, [...p, ...y, ...h], n);
    }, Te(n.options, jt)), n.getCenterHeaderGroups = Re(() => [n.getAllColumns(), n.getVisibleLeafColumns(), n.getState().columnPinning.left, n.getState().columnPinning.right], (i, o, r, c) => (o = o.filter((d) => !(r != null && r.includes(d.id)) && !(c != null && c.includes(d.id))), as(i, o, n, "center")), Te(n.options, jt)), n.getLeftHeaderGroups = Re(() => [n.getAllColumns(), n.getVisibleLeafColumns(), n.getState().columnPinning.left], (i, o, r) => {
      var c;
      const d = (c = r == null ? void 0 : r.map((f) => o.find((p) => p.id === f)).filter(Boolean)) != null ? c : [];
      return as(i, d, n, "left");
    }, Te(n.options, jt)), n.getRightHeaderGroups = Re(() => [n.getAllColumns(), n.getVisibleLeafColumns(), n.getState().columnPinning.right], (i, o, r) => {
      var c;
      const d = (c = r == null ? void 0 : r.map((f) => o.find((p) => p.id === f)).filter(Boolean)) != null ? c : [];
      return as(i, d, n, "right");
    }, Te(n.options, jt)), n.getFooterGroups = Re(() => [n.getHeaderGroups()], (i) => [...i].reverse(), Te(n.options, jt)), n.getLeftFooterGroups = Re(() => [n.getLeftHeaderGroups()], (i) => [...i].reverse(), Te(n.options, jt)), n.getCenterFooterGroups = Re(() => [n.getCenterHeaderGroups()], (i) => [...i].reverse(), Te(n.options, jt)), n.getRightFooterGroups = Re(() => [n.getRightHeaderGroups()], (i) => [...i].reverse(), Te(n.options, jt)), n.getFlatHeaders = Re(() => [n.getHeaderGroups()], (i) => i.map((o) => o.headers).flat(), Te(n.options, jt)), n.getLeftFlatHeaders = Re(() => [n.getLeftHeaderGroups()], (i) => i.map((o) => o.headers).flat(), Te(n.options, jt)), n.getCenterFlatHeaders = Re(() => [n.getCenterHeaderGroups()], (i) => i.map((o) => o.headers).flat(), Te(n.options, jt)), n.getRightFlatHeaders = Re(() => [n.getRightHeaderGroups()], (i) => i.map((o) => o.headers).flat(), Te(n.options, jt)), n.getCenterLeafHeaders = Re(() => [n.getCenterFlatHeaders()], (i) => i.filter((o) => {
      var r;
      return !((r = o.subHeaders) != null && r.length);
    }), Te(n.options, jt)), n.getLeftLeafHeaders = Re(() => [n.getLeftFlatHeaders()], (i) => i.filter((o) => {
      var r;
      return !((r = o.subHeaders) != null && r.length);
    }), Te(n.options, jt)), n.getRightLeafHeaders = Re(() => [n.getRightFlatHeaders()], (i) => i.filter((o) => {
      var r;
      return !((r = o.subHeaders) != null && r.length);
    }), Te(n.options, jt)), n.getLeafHeaders = Re(() => [n.getLeftHeaderGroups(), n.getCenterHeaderGroups(), n.getRightHeaderGroups()], (i, o, r) => {
      var c, d, f, p, h, y;
      return [...(c = (d = i[0]) == null ? void 0 : d.headers) != null ? c : [], ...(f = (p = o[0]) == null ? void 0 : p.headers) != null ? f : [], ...(h = (y = r[0]) == null ? void 0 : y.headers) != null ? h : []].map((b) => b.getLeafHeaders()).flat();
    }, Te(n.options, jt));
  }
};
function as(n, i, o, r) {
  var c, d;
  let f = 0;
  const p = function(S, w) {
    w === void 0 && (w = 1), f = Math.max(f, w), S.filter((_) => _.getIsVisible()).forEach((_) => {
      var E;
      (E = _.columns) != null && E.length && p(_.columns, w + 1);
    }, 0);
  };
  p(n);
  let h = [];
  const y = (S, w) => {
    const _ = {
      depth: w,
      id: [r, `${w}`].filter(Boolean).join("_"),
      headers: []
    }, E = [];
    S.forEach((R) => {
      const T = [...E].reverse()[0], D = R.column.depth === _.depth;
      let O, z = !1;
      if (D && R.column.parent ? O = R.column.parent : (O = R.column, z = !0), T && (T == null ? void 0 : T.column) === O)
        T.subHeaders.push(R);
      else {
        const A = O0(o, O, {
          id: [r, w, O.id, R == null ? void 0 : R.id].filter(Boolean).join("_"),
          isPlaceholder: z,
          placeholderId: z ? `${E.filter((U) => U.column === O).length}` : void 0,
          depth: w,
          index: E.length
        });
        A.subHeaders.push(R), E.push(A);
      }
      _.headers.push(R), R.headerGroup = _;
    }), h.push(_), w > 0 && y(E, w - 1);
  }, b = i.map((S, w) => O0(o, S, {
    depth: f,
    index: w
  }));
  y(b, f - 1), h.reverse();
  const v = (S) => S.filter((_) => _.column.getIsVisible()).map((_) => {
    let E = 0, R = 0, T = [0];
    _.subHeaders && _.subHeaders.length ? (T = [], v(_.subHeaders).forEach((O) => {
      let {
        colSpan: z,
        rowSpan: A
      } = O;
      E += z, T.push(A);
    })) : E = 1;
    const D = Math.min(...T);
    return R = R + D, _.colSpan = E, _.rowSpan = R, {
      colSpan: E,
      rowSpan: R
    };
  });
  return v((c = (d = h[0]) == null ? void 0 : d.headers) != null ? c : []), h;
}
const SA = (n, i, o, r, c, d, f) => {
  let p = {
    id: i,
    index: r,
    original: o,
    depth: c,
    parentId: f,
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
    getLeafRows: () => vA(p.subRows, (h) => h.subRows),
    getParentRow: () => p.parentId ? n.getRow(p.parentId, !0) : void 0,
    getParentRows: () => {
      let h = [], y = p;
      for (; ; ) {
        const b = y.getParentRow();
        if (!b) break;
        h.push(b), y = b;
      }
      return h.reverse();
    },
    getAllCells: Re(() => [n.getAllLeafColumns()], (h) => h.map((y) => yA(n, p, y, y.id)), Te(n.options, "debugRows")),
    _getAllCellsByColumnId: Re(() => [p.getAllCells()], (h) => h.reduce((y, b) => (y[b.column.id] = b, y), {}), Te(n.options, "debugRows"))
  };
  for (let h = 0; h < n._features.length; h++) {
    const y = n._features[h];
    y == null || y.createRow == null || y.createRow(p, n);
  }
  return p;
}, CA = {
  createColumn: (n, i) => {
    n._getFacetedRowModel = i.options.getFacetedRowModel && i.options.getFacetedRowModel(i, n.id), n.getFacetedRowModel = () => n._getFacetedRowModel ? n._getFacetedRowModel() : i.getPreFilteredRowModel(), n._getFacetedUniqueValues = i.options.getFacetedUniqueValues && i.options.getFacetedUniqueValues(i, n.id), n.getFacetedUniqueValues = () => n._getFacetedUniqueValues ? n._getFacetedUniqueValues() : /* @__PURE__ */ new Map(), n._getFacetedMinMaxValues = i.options.getFacetedMinMaxValues && i.options.getFacetedMinMaxValues(i, n.id), n.getFacetedMinMaxValues = () => {
      if (n._getFacetedMinMaxValues)
        return n._getFacetedMinMaxValues();
    };
  }
}, aS = (n, i, o) => {
  var r, c;
  const d = o == null || (r = o.toString()) == null ? void 0 : r.toLowerCase();
  return !!(!((c = n.getValue(i)) == null || (c = c.toString()) == null || (c = c.toLowerCase()) == null) && c.includes(d));
};
aS.autoRemove = (n) => zn(n);
const iS = (n, i, o) => {
  var r;
  return !!(!((r = n.getValue(i)) == null || (r = r.toString()) == null) && r.includes(o));
};
iS.autoRemove = (n) => zn(n);
const oS = (n, i, o) => {
  var r;
  return ((r = n.getValue(i)) == null || (r = r.toString()) == null ? void 0 : r.toLowerCase()) === (o == null ? void 0 : o.toLowerCase());
};
oS.autoRemove = (n) => zn(n);
const rS = (n, i, o) => {
  var r;
  return (r = n.getValue(i)) == null ? void 0 : r.includes(o);
};
rS.autoRemove = (n) => zn(n);
const uS = (n, i, o) => !o.some((r) => {
  var c;
  return !((c = n.getValue(i)) != null && c.includes(r));
});
uS.autoRemove = (n) => zn(n) || !(n != null && n.length);
const sS = (n, i, o) => o.some((r) => {
  var c;
  return (c = n.getValue(i)) == null ? void 0 : c.includes(r);
});
sS.autoRemove = (n) => zn(n) || !(n != null && n.length);
const cS = (n, i, o) => n.getValue(i) === o;
cS.autoRemove = (n) => zn(n);
const dS = (n, i, o) => n.getValue(i) == o;
dS.autoRemove = (n) => zn(n);
const rg = (n, i, o) => {
  let [r, c] = o;
  const d = n.getValue(i);
  return d >= r && d <= c;
};
rg.resolveFilterValue = (n) => {
  let [i, o] = n, r = typeof i != "number" ? parseFloat(i) : i, c = typeof o != "number" ? parseFloat(o) : o, d = i === null || Number.isNaN(r) ? -1 / 0 : r, f = o === null || Number.isNaN(c) ? 1 / 0 : c;
  if (d > f) {
    const p = d;
    d = f, f = p;
  }
  return [d, f];
};
rg.autoRemove = (n) => zn(n) || zn(n[0]) && zn(n[1]);
const xl = {
  includesString: aS,
  includesStringSensitive: iS,
  equalsString: oS,
  arrIncludes: rS,
  arrIncludesAll: uS,
  arrIncludesSome: sS,
  equals: cS,
  weakEquals: dS,
  inNumberRange: rg
};
function zn(n) {
  return n == null || n === "";
}
const wA = {
  getDefaultColumnDef: () => ({
    filterFn: "auto"
  }),
  getInitialState: (n) => ({
    columnFilters: [],
    ...n
  }),
  getDefaultOptions: (n) => ({
    onColumnFiltersChange: fn("columnFilters", n),
    filterFromLeafRows: !1,
    maxLeafRowFilterDepth: 100
  }),
  createColumn: (n, i) => {
    n.getAutoFilterFn = () => {
      const o = i.getCoreRowModel().flatRows[0], r = o == null ? void 0 : o.getValue(n.id);
      return typeof r == "string" ? xl.includesString : typeof r == "number" ? xl.inNumberRange : typeof r == "boolean" || r !== null && typeof r == "object" ? xl.equals : Array.isArray(r) ? xl.arrIncludes : xl.weakEquals;
    }, n.getFilterFn = () => {
      var o, r;
      return ks(n.columnDef.filterFn) ? n.columnDef.filterFn : n.columnDef.filterFn === "auto" ? n.getAutoFilterFn() : (
        // @ts-ignore
        (o = (r = i.options.filterFns) == null ? void 0 : r[n.columnDef.filterFn]) != null ? o : xl[n.columnDef.filterFn]
      );
    }, n.getCanFilter = () => {
      var o, r, c;
      return ((o = n.columnDef.enableColumnFilter) != null ? o : !0) && ((r = i.options.enableColumnFilters) != null ? r : !0) && ((c = i.options.enableFilters) != null ? c : !0) && !!n.accessorFn;
    }, n.getIsFiltered = () => n.getFilterIndex() > -1, n.getFilterValue = () => {
      var o;
      return (o = i.getState().columnFilters) == null || (o = o.find((r) => r.id === n.id)) == null ? void 0 : o.value;
    }, n.getFilterIndex = () => {
      var o, r;
      return (o = (r = i.getState().columnFilters) == null ? void 0 : r.findIndex((c) => c.id === n.id)) != null ? o : -1;
    }, n.setFilterValue = (o) => {
      i.setColumnFilters((r) => {
        const c = n.getFilterFn(), d = r == null ? void 0 : r.find((b) => b.id === n.id), f = ia(o, d ? d.value : void 0);
        if (j0(c, f, n)) {
          var p;
          return (p = r == null ? void 0 : r.filter((b) => b.id !== n.id)) != null ? p : [];
        }
        const h = {
          id: n.id,
          value: f
        };
        if (d) {
          var y;
          return (y = r == null ? void 0 : r.map((b) => b.id === n.id ? h : b)) != null ? y : [];
        }
        return r != null && r.length ? [...r, h] : [h];
      });
    };
  },
  createRow: (n, i) => {
    n.columnFilters = {}, n.columnFiltersMeta = {};
  },
  createTable: (n) => {
    n.setColumnFilters = (i) => {
      const o = n.getAllLeafColumns(), r = (c) => {
        var d;
        return (d = ia(i, c)) == null ? void 0 : d.filter((f) => {
          const p = o.find((h) => h.id === f.id);
          if (p) {
            const h = p.getFilterFn();
            if (j0(h, f.value, p))
              return !1;
          }
          return !0;
        });
      };
      n.options.onColumnFiltersChange == null || n.options.onColumnFiltersChange(r);
    }, n.resetColumnFilters = (i) => {
      var o, r;
      n.setColumnFilters(i ? [] : (o = (r = n.initialState) == null ? void 0 : r.columnFilters) != null ? o : []);
    }, n.getPreFilteredRowModel = () => n.getCoreRowModel(), n.getFilteredRowModel = () => (!n._getFilteredRowModel && n.options.getFilteredRowModel && (n._getFilteredRowModel = n.options.getFilteredRowModel(n)), n.options.manualFiltering || !n._getFilteredRowModel ? n.getPreFilteredRowModel() : n._getFilteredRowModel());
  }
};
function j0(n, i, o) {
  return (n && n.autoRemove ? n.autoRemove(i, o) : !1) || typeof i > "u" || typeof i == "string" && !i;
}
const _A = (n, i, o) => o.reduce((r, c) => {
  const d = c.getValue(n);
  return r + (typeof d == "number" ? d : 0);
}, 0), EA = (n, i, o) => {
  let r;
  return o.forEach((c) => {
    const d = c.getValue(n);
    d != null && (r > d || r === void 0 && d >= d) && (r = d);
  }), r;
}, RA = (n, i, o) => {
  let r;
  return o.forEach((c) => {
    const d = c.getValue(n);
    d != null && (r < d || r === void 0 && d >= d) && (r = d);
  }), r;
}, TA = (n, i, o) => {
  let r, c;
  return o.forEach((d) => {
    const f = d.getValue(n);
    f != null && (r === void 0 ? f >= f && (r = c = f) : (r > f && (r = f), c < f && (c = f)));
  }), [r, c];
}, MA = (n, i) => {
  let o = 0, r = 0;
  if (i.forEach((c) => {
    let d = c.getValue(n);
    d != null && (d = +d) >= d && (++o, r += d);
  }), o) return r / o;
}, AA = (n, i) => {
  if (!i.length)
    return;
  const o = i.map((d) => d.getValue(n));
  if (!hA(o))
    return;
  if (o.length === 1)
    return o[0];
  const r = Math.floor(o.length / 2), c = o.sort((d, f) => d - f);
  return o.length % 2 !== 0 ? c[r] : (c[r - 1] + c[r]) / 2;
}, DA = (n, i) => Array.from(new Set(i.map((o) => o.getValue(n))).values()), OA = (n, i) => new Set(i.map((o) => o.getValue(n))).size, jA = (n, i) => i.length, Vf = {
  sum: _A,
  min: EA,
  max: RA,
  extent: TA,
  mean: MA,
  median: AA,
  unique: DA,
  uniqueCount: OA,
  count: jA
}, NA = {
  getDefaultColumnDef: () => ({
    aggregatedCell: (n) => {
      var i, o;
      return (i = (o = n.getValue()) == null || o.toString == null ? void 0 : o.toString()) != null ? i : null;
    },
    aggregationFn: "auto"
  }),
  getInitialState: (n) => ({
    grouping: [],
    ...n
  }),
  getDefaultOptions: (n) => ({
    onGroupingChange: fn("grouping", n),
    groupedColumnMode: "reorder"
  }),
  createColumn: (n, i) => {
    n.toggleGrouping = () => {
      i.setGrouping((o) => o != null && o.includes(n.id) ? o.filter((r) => r !== n.id) : [...o ?? [], n.id]);
    }, n.getCanGroup = () => {
      var o, r;
      return ((o = n.columnDef.enableGrouping) != null ? o : !0) && ((r = i.options.enableGrouping) != null ? r : !0) && (!!n.accessorFn || !!n.columnDef.getGroupingValue);
    }, n.getIsGrouped = () => {
      var o;
      return (o = i.getState().grouping) == null ? void 0 : o.includes(n.id);
    }, n.getGroupedIndex = () => {
      var o;
      return (o = i.getState().grouping) == null ? void 0 : o.indexOf(n.id);
    }, n.getToggleGroupingHandler = () => {
      const o = n.getCanGroup();
      return () => {
        o && n.toggleGrouping();
      };
    }, n.getAutoAggregationFn = () => {
      const o = i.getCoreRowModel().flatRows[0], r = o == null ? void 0 : o.getValue(n.id);
      if (typeof r == "number")
        return Vf.sum;
      if (Object.prototype.toString.call(r) === "[object Date]")
        return Vf.extent;
    }, n.getAggregationFn = () => {
      var o, r;
      if (!n)
        throw new Error();
      return ks(n.columnDef.aggregationFn) ? n.columnDef.aggregationFn : n.columnDef.aggregationFn === "auto" ? n.getAutoAggregationFn() : (o = (r = i.options.aggregationFns) == null ? void 0 : r[n.columnDef.aggregationFn]) != null ? o : Vf[n.columnDef.aggregationFn];
    };
  },
  createTable: (n) => {
    n.setGrouping = (i) => n.options.onGroupingChange == null ? void 0 : n.options.onGroupingChange(i), n.resetGrouping = (i) => {
      var o, r;
      n.setGrouping(i ? [] : (o = (r = n.initialState) == null ? void 0 : r.grouping) != null ? o : []);
    }, n.getPreGroupedRowModel = () => n.getFilteredRowModel(), n.getGroupedRowModel = () => (!n._getGroupedRowModel && n.options.getGroupedRowModel && (n._getGroupedRowModel = n.options.getGroupedRowModel(n)), n.options.manualGrouping || !n._getGroupedRowModel ? n.getPreGroupedRowModel() : n._getGroupedRowModel());
  },
  createRow: (n, i) => {
    n.getIsGrouped = () => !!n.groupingColumnId, n.getGroupingValue = (o) => {
      if (n._groupingValuesCache.hasOwnProperty(o))
        return n._groupingValuesCache[o];
      const r = i.getColumn(o);
      return r != null && r.columnDef.getGroupingValue ? (n._groupingValuesCache[o] = r.columnDef.getGroupingValue(n.original), n._groupingValuesCache[o]) : n.getValue(o);
    }, n._groupingValuesCache = {};
  },
  createCell: (n, i, o, r) => {
    n.getIsGrouped = () => i.getIsGrouped() && i.id === o.groupingColumnId, n.getIsPlaceholder = () => !n.getIsGrouped() && i.getIsGrouped(), n.getIsAggregated = () => {
      var c;
      return !n.getIsGrouped() && !n.getIsPlaceholder() && !!((c = o.subRows) != null && c.length);
    };
  }
};
function zA(n, i, o) {
  if (!(i != null && i.length) || !o)
    return n;
  const r = n.filter((d) => !i.includes(d.id));
  return o === "remove" ? r : [...i.map((d) => n.find((f) => f.id === d)).filter(Boolean), ...r];
}
const UA = {
  getInitialState: (n) => ({
    columnOrder: [],
    ...n
  }),
  getDefaultOptions: (n) => ({
    onColumnOrderChange: fn("columnOrder", n)
  }),
  createColumn: (n, i) => {
    n.getIndex = Re((o) => [sr(i, o)], (o) => o.findIndex((r) => r.id === n.id), Te(i.options, "debugColumns")), n.getIsFirstColumn = (o) => {
      var r;
      return ((r = sr(i, o)[0]) == null ? void 0 : r.id) === n.id;
    }, n.getIsLastColumn = (o) => {
      var r;
      const c = sr(i, o);
      return ((r = c[c.length - 1]) == null ? void 0 : r.id) === n.id;
    };
  },
  createTable: (n) => {
    n.setColumnOrder = (i) => n.options.onColumnOrderChange == null ? void 0 : n.options.onColumnOrderChange(i), n.resetColumnOrder = (i) => {
      var o;
      n.setColumnOrder(i ? [] : (o = n.initialState.columnOrder) != null ? o : []);
    }, n._getOrderColumnsFn = Re(() => [n.getState().columnOrder, n.getState().grouping, n.options.groupedColumnMode], (i, o, r) => (c) => {
      let d = [];
      if (!(i != null && i.length))
        d = c;
      else {
        const f = [...i], p = [...c];
        for (; p.length && f.length; ) {
          const h = f.shift(), y = p.findIndex((b) => b.id === h);
          y > -1 && d.push(p.splice(y, 1)[0]);
        }
        d = [...d, ...p];
      }
      return zA(d, o, r);
    }, Te(n.options, "debugTable"));
  }
}, Bf = () => ({
  left: [],
  right: []
}), IA = {
  getInitialState: (n) => ({
    columnPinning: Bf(),
    ...n
  }),
  getDefaultOptions: (n) => ({
    onColumnPinningChange: fn("columnPinning", n)
  }),
  createColumn: (n, i) => {
    n.pin = (o) => {
      const r = n.getLeafColumns().map((c) => c.id).filter(Boolean);
      i.setColumnPinning((c) => {
        var d, f;
        if (o === "right") {
          var p, h;
          return {
            left: ((p = c == null ? void 0 : c.left) != null ? p : []).filter((v) => !(r != null && r.includes(v))),
            right: [...((h = c == null ? void 0 : c.right) != null ? h : []).filter((v) => !(r != null && r.includes(v))), ...r]
          };
        }
        if (o === "left") {
          var y, b;
          return {
            left: [...((y = c == null ? void 0 : c.left) != null ? y : []).filter((v) => !(r != null && r.includes(v))), ...r],
            right: ((b = c == null ? void 0 : c.right) != null ? b : []).filter((v) => !(r != null && r.includes(v)))
          };
        }
        return {
          left: ((d = c == null ? void 0 : c.left) != null ? d : []).filter((v) => !(r != null && r.includes(v))),
          right: ((f = c == null ? void 0 : c.right) != null ? f : []).filter((v) => !(r != null && r.includes(v)))
        };
      });
    }, n.getCanPin = () => n.getLeafColumns().some((r) => {
      var c, d, f;
      return ((c = r.columnDef.enablePinning) != null ? c : !0) && ((d = (f = i.options.enableColumnPinning) != null ? f : i.options.enablePinning) != null ? d : !0);
    }), n.getIsPinned = () => {
      const o = n.getLeafColumns().map((p) => p.id), {
        left: r,
        right: c
      } = i.getState().columnPinning, d = o.some((p) => r == null ? void 0 : r.includes(p)), f = o.some((p) => c == null ? void 0 : c.includes(p));
      return d ? "left" : f ? "right" : !1;
    }, n.getPinnedIndex = () => {
      var o, r;
      const c = n.getIsPinned();
      return c ? (o = (r = i.getState().columnPinning) == null || (r = r[c]) == null ? void 0 : r.indexOf(n.id)) != null ? o : -1 : 0;
    };
  },
  createRow: (n, i) => {
    n.getCenterVisibleCells = Re(() => [n._getAllVisibleCells(), i.getState().columnPinning.left, i.getState().columnPinning.right], (o, r, c) => {
      const d = [...r ?? [], ...c ?? []];
      return o.filter((f) => !d.includes(f.column.id));
    }, Te(i.options, "debugRows")), n.getLeftVisibleCells = Re(() => [n._getAllVisibleCells(), i.getState().columnPinning.left], (o, r) => (r ?? []).map((d) => o.find((f) => f.column.id === d)).filter(Boolean).map((d) => ({
      ...d,
      position: "left"
    })), Te(i.options, "debugRows")), n.getRightVisibleCells = Re(() => [n._getAllVisibleCells(), i.getState().columnPinning.right], (o, r) => (r ?? []).map((d) => o.find((f) => f.column.id === d)).filter(Boolean).map((d) => ({
      ...d,
      position: "right"
    })), Te(i.options, "debugRows"));
  },
  createTable: (n) => {
    n.setColumnPinning = (i) => n.options.onColumnPinningChange == null ? void 0 : n.options.onColumnPinningChange(i), n.resetColumnPinning = (i) => {
      var o, r;
      return n.setColumnPinning(i ? Bf() : (o = (r = n.initialState) == null ? void 0 : r.columnPinning) != null ? o : Bf());
    }, n.getIsSomeColumnsPinned = (i) => {
      var o;
      const r = n.getState().columnPinning;
      if (!i) {
        var c, d;
        return !!((c = r.left) != null && c.length || (d = r.right) != null && d.length);
      }
      return !!((o = r[i]) != null && o.length);
    }, n.getLeftLeafColumns = Re(() => [n.getAllLeafColumns(), n.getState().columnPinning.left], (i, o) => (o ?? []).map((r) => i.find((c) => c.id === r)).filter(Boolean), Te(n.options, "debugColumns")), n.getRightLeafColumns = Re(() => [n.getAllLeafColumns(), n.getState().columnPinning.right], (i, o) => (o ?? []).map((r) => i.find((c) => c.id === r)).filter(Boolean), Te(n.options, "debugColumns")), n.getCenterLeafColumns = Re(() => [n.getAllLeafColumns(), n.getState().columnPinning.left, n.getState().columnPinning.right], (i, o, r) => {
      const c = [...o ?? [], ...r ?? []];
      return i.filter((d) => !c.includes(d.id));
    }, Te(n.options, "debugColumns"));
  }
};
function LA(n) {
  return n || (typeof document < "u" ? document : null);
}
const is = {
  size: 150,
  minSize: 20,
  maxSize: Number.MAX_SAFE_INTEGER
}, qf = () => ({
  startOffset: null,
  startSize: null,
  deltaOffset: null,
  deltaPercentage: null,
  isResizingColumn: !1,
  columnSizingStart: []
}), HA = {
  getDefaultColumnDef: () => is,
  getInitialState: (n) => ({
    columnSizing: {},
    columnSizingInfo: qf(),
    ...n
  }),
  getDefaultOptions: (n) => ({
    columnResizeMode: "onEnd",
    columnResizeDirection: "ltr",
    onColumnSizingChange: fn("columnSizing", n),
    onColumnSizingInfoChange: fn("columnSizingInfo", n)
  }),
  createColumn: (n, i) => {
    n.getSize = () => {
      var o, r, c;
      const d = i.getState().columnSizing[n.id];
      return Math.min(Math.max((o = n.columnDef.minSize) != null ? o : is.minSize, (r = d ?? n.columnDef.size) != null ? r : is.size), (c = n.columnDef.maxSize) != null ? c : is.maxSize);
    }, n.getStart = Re((o) => [o, sr(i, o), i.getState().columnSizing], (o, r) => r.slice(0, n.getIndex(o)).reduce((c, d) => c + d.getSize(), 0), Te(i.options, "debugColumns")), n.getAfter = Re((o) => [o, sr(i, o), i.getState().columnSizing], (o, r) => r.slice(n.getIndex(o) + 1).reduce((c, d) => c + d.getSize(), 0), Te(i.options, "debugColumns")), n.resetSize = () => {
      i.setColumnSizing((o) => {
        let {
          [n.id]: r,
          ...c
        } = o;
        return c;
      });
    }, n.getCanResize = () => {
      var o, r;
      return ((o = n.columnDef.enableResizing) != null ? o : !0) && ((r = i.options.enableColumnResizing) != null ? r : !0);
    }, n.getIsResizing = () => i.getState().columnSizingInfo.isResizingColumn === n.id;
  },
  createHeader: (n, i) => {
    n.getSize = () => {
      let o = 0;
      const r = (c) => {
        if (c.subHeaders.length)
          c.subHeaders.forEach(r);
        else {
          var d;
          o += (d = c.column.getSize()) != null ? d : 0;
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
      const r = i.getColumn(n.column.id), c = r == null ? void 0 : r.getCanResize();
      return (d) => {
        if (!r || !c || (d.persist == null || d.persist(), Gf(d) && d.touches && d.touches.length > 1))
          return;
        const f = n.getSize(), p = n ? n.getLeafHeaders().map((T) => [T.column.id, T.column.getSize()]) : [[r.id, r.getSize()]], h = Gf(d) ? Math.round(d.touches[0].clientX) : d.clientX, y = {}, b = (T, D) => {
          typeof D == "number" && (i.setColumnSizingInfo((O) => {
            var z, A;
            const U = i.options.columnResizeDirection === "rtl" ? -1 : 1, I = (D - ((z = O == null ? void 0 : O.startOffset) != null ? z : 0)) * U, G = Math.max(I / ((A = O == null ? void 0 : O.startSize) != null ? A : 0), -0.999999);
            return O.columnSizingStart.forEach((Z) => {
              let [le, ie] = Z;
              y[le] = Math.round(Math.max(ie + ie * G, 0) * 100) / 100;
            }), {
              ...O,
              deltaOffset: I,
              deltaPercentage: G
            };
          }), (i.options.columnResizeMode === "onChange" || T === "end") && i.setColumnSizing((O) => ({
            ...O,
            ...y
          })));
        }, v = (T) => b("move", T), S = (T) => {
          b("end", T), i.setColumnSizingInfo((D) => ({
            ...D,
            isResizingColumn: !1,
            startOffset: null,
            startSize: null,
            deltaOffset: null,
            deltaPercentage: null,
            columnSizingStart: []
          }));
        }, w = LA(o), _ = {
          moveHandler: (T) => v(T.clientX),
          upHandler: (T) => {
            w == null || w.removeEventListener("mousemove", _.moveHandler), w == null || w.removeEventListener("mouseup", _.upHandler), S(T.clientX);
          }
        }, E = {
          moveHandler: (T) => (T.cancelable && (T.preventDefault(), T.stopPropagation()), v(T.touches[0].clientX), !1),
          upHandler: (T) => {
            var D;
            w == null || w.removeEventListener("touchmove", E.moveHandler), w == null || w.removeEventListener("touchend", E.upHandler), T.cancelable && (T.preventDefault(), T.stopPropagation()), S((D = T.touches[0]) == null ? void 0 : D.clientX);
          }
        }, R = PA() ? {
          passive: !1
        } : !1;
        Gf(d) ? (w == null || w.addEventListener("touchmove", E.moveHandler, R), w == null || w.addEventListener("touchend", E.upHandler, R)) : (w == null || w.addEventListener("mousemove", _.moveHandler, R), w == null || w.addEventListener("mouseup", _.upHandler, R)), i.setColumnSizingInfo((T) => ({
          ...T,
          startOffset: h,
          startSize: f,
          deltaOffset: 0,
          deltaPercentage: 0,
          columnSizingStart: p,
          isResizingColumn: r.id
        }));
      };
    };
  },
  createTable: (n) => {
    n.setColumnSizing = (i) => n.options.onColumnSizingChange == null ? void 0 : n.options.onColumnSizingChange(i), n.setColumnSizingInfo = (i) => n.options.onColumnSizingInfoChange == null ? void 0 : n.options.onColumnSizingInfoChange(i), n.resetColumnSizing = (i) => {
      var o;
      n.setColumnSizing(i ? {} : (o = n.initialState.columnSizing) != null ? o : {});
    }, n.resetHeaderSizeInfo = (i) => {
      var o;
      n.setColumnSizingInfo(i ? qf() : (o = n.initialState.columnSizingInfo) != null ? o : qf());
    }, n.getTotalSize = () => {
      var i, o;
      return (i = (o = n.getHeaderGroups()[0]) == null ? void 0 : o.headers.reduce((r, c) => r + c.getSize(), 0)) != null ? i : 0;
    }, n.getLeftTotalSize = () => {
      var i, o;
      return (i = (o = n.getLeftHeaderGroups()[0]) == null ? void 0 : o.headers.reduce((r, c) => r + c.getSize(), 0)) != null ? i : 0;
    }, n.getCenterTotalSize = () => {
      var i, o;
      return (i = (o = n.getCenterHeaderGroups()[0]) == null ? void 0 : o.headers.reduce((r, c) => r + c.getSize(), 0)) != null ? i : 0;
    }, n.getRightTotalSize = () => {
      var i, o;
      return (i = (o = n.getRightHeaderGroups()[0]) == null ? void 0 : o.headers.reduce((r, c) => r + c.getSize(), 0)) != null ? i : 0;
    };
  }
};
let os = null;
function PA() {
  if (typeof os == "boolean") return os;
  let n = !1;
  try {
    const i = {
      get passive() {
        return n = !0, !1;
      }
    }, o = () => {
    };
    window.addEventListener("test", o, i), window.removeEventListener("test", o);
  } catch {
    n = !1;
  }
  return os = n, os;
}
function Gf(n) {
  return n.type === "touchstart";
}
const VA = {
  getInitialState: (n) => ({
    columnVisibility: {},
    ...n
  }),
  getDefaultOptions: (n) => ({
    onColumnVisibilityChange: fn("columnVisibility", n)
  }),
  createColumn: (n, i) => {
    n.toggleVisibility = (o) => {
      n.getCanHide() && i.setColumnVisibility((r) => ({
        ...r,
        [n.id]: o ?? !n.getIsVisible()
      }));
    }, n.getIsVisible = () => {
      var o, r;
      const c = n.columns;
      return (o = c.length ? c.some((d) => d.getIsVisible()) : (r = i.getState().columnVisibility) == null ? void 0 : r[n.id]) != null ? o : !0;
    }, n.getCanHide = () => {
      var o, r;
      return ((o = n.columnDef.enableHiding) != null ? o : !0) && ((r = i.options.enableHiding) != null ? r : !0);
    }, n.getToggleVisibilityHandler = () => (o) => {
      n.toggleVisibility == null || n.toggleVisibility(o.target.checked);
    };
  },
  createRow: (n, i) => {
    n._getAllVisibleCells = Re(() => [n.getAllCells(), i.getState().columnVisibility], (o) => o.filter((r) => r.column.getIsVisible()), Te(i.options, "debugRows")), n.getVisibleCells = Re(() => [n.getLeftVisibleCells(), n.getCenterVisibleCells(), n.getRightVisibleCells()], (o, r, c) => [...o, ...r, ...c], Te(i.options, "debugRows"));
  },
  createTable: (n) => {
    const i = (o, r) => Re(() => [r(), r().filter((c) => c.getIsVisible()).map((c) => c.id).join("_")], (c) => c.filter((d) => d.getIsVisible == null ? void 0 : d.getIsVisible()), Te(n.options, "debugColumns"));
    n.getVisibleFlatColumns = i("getVisibleFlatColumns", () => n.getAllFlatColumns()), n.getVisibleLeafColumns = i("getVisibleLeafColumns", () => n.getAllLeafColumns()), n.getLeftVisibleLeafColumns = i("getLeftVisibleLeafColumns", () => n.getLeftLeafColumns()), n.getRightVisibleLeafColumns = i("getRightVisibleLeafColumns", () => n.getRightLeafColumns()), n.getCenterVisibleLeafColumns = i("getCenterVisibleLeafColumns", () => n.getCenterLeafColumns()), n.setColumnVisibility = (o) => n.options.onColumnVisibilityChange == null ? void 0 : n.options.onColumnVisibilityChange(o), n.resetColumnVisibility = (o) => {
      var r;
      n.setColumnVisibility(o ? {} : (r = n.initialState.columnVisibility) != null ? r : {});
    }, n.toggleAllColumnsVisible = (o) => {
      var r;
      o = (r = o) != null ? r : !n.getIsAllColumnsVisible(), n.setColumnVisibility(n.getAllLeafColumns().reduce((c, d) => ({
        ...c,
        [d.id]: o || !(d.getCanHide != null && d.getCanHide())
      }), {}));
    }, n.getIsAllColumnsVisible = () => !n.getAllLeafColumns().some((o) => !(o.getIsVisible != null && o.getIsVisible())), n.getIsSomeColumnsVisible = () => n.getAllLeafColumns().some((o) => o.getIsVisible == null ? void 0 : o.getIsVisible()), n.getToggleAllColumnsVisibilityHandler = () => (o) => {
      var r;
      n.toggleAllColumnsVisible((r = o.target) == null ? void 0 : r.checked);
    };
  }
};
function sr(n, i) {
  return i ? i === "center" ? n.getCenterVisibleLeafColumns() : i === "left" ? n.getLeftVisibleLeafColumns() : n.getRightVisibleLeafColumns() : n.getVisibleLeafColumns();
}
const BA = {
  createTable: (n) => {
    n._getGlobalFacetedRowModel = n.options.getFacetedRowModel && n.options.getFacetedRowModel(n, "__global__"), n.getGlobalFacetedRowModel = () => n.options.manualFiltering || !n._getGlobalFacetedRowModel ? n.getPreFilteredRowModel() : n._getGlobalFacetedRowModel(), n._getGlobalFacetedUniqueValues = n.options.getFacetedUniqueValues && n.options.getFacetedUniqueValues(n, "__global__"), n.getGlobalFacetedUniqueValues = () => n._getGlobalFacetedUniqueValues ? n._getGlobalFacetedUniqueValues() : /* @__PURE__ */ new Map(), n._getGlobalFacetedMinMaxValues = n.options.getFacetedMinMaxValues && n.options.getFacetedMinMaxValues(n, "__global__"), n.getGlobalFacetedMinMaxValues = () => {
      if (n._getGlobalFacetedMinMaxValues)
        return n._getGlobalFacetedMinMaxValues();
    };
  }
}, qA = {
  getInitialState: (n) => ({
    globalFilter: void 0,
    ...n
  }),
  getDefaultOptions: (n) => ({
    onGlobalFilterChange: fn("globalFilter", n),
    globalFilterFn: "auto",
    getColumnCanGlobalFilter: (i) => {
      var o;
      const r = (o = n.getCoreRowModel().flatRows[0]) == null || (o = o._getAllCellsByColumnId()[i.id]) == null ? void 0 : o.getValue();
      return typeof r == "string" || typeof r == "number";
    }
  }),
  createColumn: (n, i) => {
    n.getCanGlobalFilter = () => {
      var o, r, c, d;
      return ((o = n.columnDef.enableGlobalFilter) != null ? o : !0) && ((r = i.options.enableGlobalFilter) != null ? r : !0) && ((c = i.options.enableFilters) != null ? c : !0) && ((d = i.options.getColumnCanGlobalFilter == null ? void 0 : i.options.getColumnCanGlobalFilter(n)) != null ? d : !0) && !!n.accessorFn;
    };
  },
  createTable: (n) => {
    n.getGlobalAutoFilterFn = () => xl.includesString, n.getGlobalFilterFn = () => {
      var i, o;
      const {
        globalFilterFn: r
      } = n.options;
      return ks(r) ? r : r === "auto" ? n.getGlobalAutoFilterFn() : (i = (o = n.options.filterFns) == null ? void 0 : o[r]) != null ? i : xl[r];
    }, n.setGlobalFilter = (i) => {
      n.options.onGlobalFilterChange == null || n.options.onGlobalFilterChange(i);
    }, n.resetGlobalFilter = (i) => {
      n.setGlobalFilter(i ? void 0 : n.initialState.globalFilter);
    };
  }
}, GA = {
  getInitialState: (n) => ({
    expanded: {},
    ...n
  }),
  getDefaultOptions: (n) => ({
    onExpandedChange: fn("expanded", n),
    paginateExpandedRows: !0
  }),
  createTable: (n) => {
    let i = !1, o = !1;
    n._autoResetExpanded = () => {
      var r, c;
      if (!i) {
        n._queue(() => {
          i = !0;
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
      var c, d;
      n.setExpanded(r ? {} : (c = (d = n.initialState) == null ? void 0 : d.expanded) != null ? c : {});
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
      return (n.getState().expanded === !0 ? Object.keys(n.getRowModel().rowsById) : Object.keys(n.getState().expanded)).forEach((d) => {
        const f = d.split(".");
        r = Math.max(r, f.length);
      }), r;
    }, n.getPreExpandedRowModel = () => n.getSortedRowModel(), n.getExpandedRowModel = () => (!n._getExpandedRowModel && n.options.getExpandedRowModel && (n._getExpandedRowModel = n.options.getExpandedRowModel(n)), n.options.manualExpanding || !n._getExpandedRowModel ? n.getPreExpandedRowModel() : n._getExpandedRowModel());
  },
  createRow: (n, i) => {
    n.toggleExpanded = (o) => {
      i.setExpanded((r) => {
        var c;
        const d = r === !0 ? !0 : !!(r != null && r[n.id]);
        let f = {};
        if (r === !0 ? Object.keys(i.getRowModel().rowsById).forEach((p) => {
          f[p] = !0;
        }) : f = r, o = (c = o) != null ? c : !d, !d && o)
          return {
            ...f,
            [n.id]: !0
          };
        if (d && !o) {
          const {
            [n.id]: p,
            ...h
          } = f;
          return h;
        }
        return r;
      });
    }, n.getIsExpanded = () => {
      var o;
      const r = i.getState().expanded;
      return !!((o = i.options.getIsRowExpanded == null ? void 0 : i.options.getIsRowExpanded(n)) != null ? o : r === !0 || r != null && r[n.id]);
    }, n.getCanExpand = () => {
      var o, r, c;
      return (o = i.options.getRowCanExpand == null ? void 0 : i.options.getRowCanExpand(n)) != null ? o : ((r = i.options.enableExpanding) != null ? r : !0) && !!((c = n.subRows) != null && c.length);
    }, n.getIsAllParentsExpanded = () => {
      let o = !0, r = n;
      for (; o && r.parentId; )
        r = i.getRow(r.parentId, !0), o = r.getIsExpanded();
      return o;
    }, n.getToggleExpandedHandler = () => {
      const o = n.getCanExpand();
      return () => {
        o && n.toggleExpanded();
      };
    };
  }
}, hp = 0, vp = 10, kf = () => ({
  pageIndex: hp,
  pageSize: vp
}), kA = {
  getInitialState: (n) => ({
    ...n,
    pagination: {
      ...kf(),
      ...n == null ? void 0 : n.pagination
    }
  }),
  getDefaultOptions: (n) => ({
    onPaginationChange: fn("pagination", n)
  }),
  createTable: (n) => {
    let i = !1, o = !1;
    n._autoResetPageIndex = () => {
      var r, c;
      if (!i) {
        n._queue(() => {
          i = !0;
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
      const c = (d) => ia(r, d);
      return n.options.onPaginationChange == null ? void 0 : n.options.onPaginationChange(c);
    }, n.resetPagination = (r) => {
      var c;
      n.setPagination(r ? kf() : (c = n.initialState.pagination) != null ? c : kf());
    }, n.setPageIndex = (r) => {
      n.setPagination((c) => {
        let d = ia(r, c.pageIndex);
        const f = typeof n.options.pageCount > "u" || n.options.pageCount === -1 ? Number.MAX_SAFE_INTEGER : n.options.pageCount - 1;
        return d = Math.max(0, Math.min(d, f)), {
          ...c,
          pageIndex: d
        };
      });
    }, n.resetPageIndex = (r) => {
      var c, d;
      n.setPageIndex(r ? hp : (c = (d = n.initialState) == null || (d = d.pagination) == null ? void 0 : d.pageIndex) != null ? c : hp);
    }, n.resetPageSize = (r) => {
      var c, d;
      n.setPageSize(r ? vp : (c = (d = n.initialState) == null || (d = d.pagination) == null ? void 0 : d.pageSize) != null ? c : vp);
    }, n.setPageSize = (r) => {
      n.setPagination((c) => {
        const d = Math.max(1, ia(r, c.pageSize)), f = c.pageSize * c.pageIndex, p = Math.floor(f / d);
        return {
          ...c,
          pageIndex: p,
          pageSize: d
        };
      });
    }, n.setPageCount = (r) => n.setPagination((c) => {
      var d;
      let f = ia(r, (d = n.options.pageCount) != null ? d : -1);
      return typeof f == "number" && (f = Math.max(-1, f)), {
        ...c,
        pageCount: f
      };
    }), n.getPageOptions = Re(() => [n.getPageCount()], (r) => {
      let c = [];
      return r && r > 0 && (c = [...new Array(r)].fill(null).map((d, f) => f)), c;
    }, Te(n.options, "debugTable")), n.getCanPreviousPage = () => n.getState().pagination.pageIndex > 0, n.getCanNextPage = () => {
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
}, Ff = () => ({
  top: [],
  bottom: []
}), FA = {
  getInitialState: (n) => ({
    rowPinning: Ff(),
    ...n
  }),
  getDefaultOptions: (n) => ({
    onRowPinningChange: fn("rowPinning", n)
  }),
  createRow: (n, i) => {
    n.pin = (o, r, c) => {
      const d = r ? n.getLeafRows().map((h) => {
        let {
          id: y
        } = h;
        return y;
      }) : [], f = c ? n.getParentRows().map((h) => {
        let {
          id: y
        } = h;
        return y;
      }) : [], p = /* @__PURE__ */ new Set([...f, n.id, ...d]);
      i.setRowPinning((h) => {
        var y, b;
        if (o === "bottom") {
          var v, S;
          return {
            top: ((v = h == null ? void 0 : h.top) != null ? v : []).filter((E) => !(p != null && p.has(E))),
            bottom: [...((S = h == null ? void 0 : h.bottom) != null ? S : []).filter((E) => !(p != null && p.has(E))), ...Array.from(p)]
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
          bottom: ((b = h == null ? void 0 : h.bottom) != null ? b : []).filter((E) => !(p != null && p.has(E)))
        };
      });
    }, n.getCanPin = () => {
      var o;
      const {
        enableRowPinning: r,
        enablePinning: c
      } = i.options;
      return typeof r == "function" ? r(n) : (o = r ?? c) != null ? o : !0;
    }, n.getIsPinned = () => {
      const o = [n.id], {
        top: r,
        bottom: c
      } = i.getState().rowPinning, d = o.some((p) => r == null ? void 0 : r.includes(p)), f = o.some((p) => c == null ? void 0 : c.includes(p));
      return d ? "top" : f ? "bottom" : !1;
    }, n.getPinnedIndex = () => {
      var o, r;
      const c = n.getIsPinned();
      if (!c) return -1;
      const d = (o = c === "top" ? i.getTopRows() : i.getBottomRows()) == null ? void 0 : o.map((f) => {
        let {
          id: p
        } = f;
        return p;
      });
      return (r = d == null ? void 0 : d.indexOf(n.id)) != null ? r : -1;
    };
  },
  createTable: (n) => {
    n.setRowPinning = (i) => n.options.onRowPinningChange == null ? void 0 : n.options.onRowPinningChange(i), n.resetRowPinning = (i) => {
      var o, r;
      return n.setRowPinning(i ? Ff() : (o = (r = n.initialState) == null ? void 0 : r.rowPinning) != null ? o : Ff());
    }, n.getIsSomeRowsPinned = (i) => {
      var o;
      const r = n.getState().rowPinning;
      if (!i) {
        var c, d;
        return !!((c = r.top) != null && c.length || (d = r.bottom) != null && d.length);
      }
      return !!((o = r[i]) != null && o.length);
    }, n._getPinnedRows = (i, o, r) => {
      var c;
      return ((c = n.options.keepPinnedRows) == null || c ? (
        //get all rows that are pinned even if they would not be otherwise visible
        //account for expanded parent rows, but not pagination or filtering
        (o ?? []).map((f) => {
          const p = n.getRow(f, !0);
          return p.getIsAllParentsExpanded() ? p : null;
        })
      ) : (
        //else get only visible rows that are pinned
        (o ?? []).map((f) => i.find((p) => p.id === f))
      )).filter(Boolean).map((f) => ({
        ...f,
        position: r
      }));
    }, n.getTopRows = Re(() => [n.getRowModel().rows, n.getState().rowPinning.top], (i, o) => n._getPinnedRows(i, o, "top"), Te(n.options, "debugRows")), n.getBottomRows = Re(() => [n.getRowModel().rows, n.getState().rowPinning.bottom], (i, o) => n._getPinnedRows(i, o, "bottom"), Te(n.options, "debugRows")), n.getCenterRows = Re(() => [n.getRowModel().rows, n.getState().rowPinning.top, n.getState().rowPinning.bottom], (i, o, r) => {
      const c = /* @__PURE__ */ new Set([...o ?? [], ...r ?? []]);
      return i.filter((d) => !c.has(d.id));
    }, Te(n.options, "debugRows"));
  }
}, YA = {
  getInitialState: (n) => ({
    rowSelection: {},
    ...n
  }),
  getDefaultOptions: (n) => ({
    onRowSelectionChange: fn("rowSelection", n),
    enableRowSelection: !0,
    enableMultiRowSelection: !0,
    enableSubRowSelection: !0
    // enableGroupingRowSelection: false,
    // isAdditiveSelectEvent: (e: unknown) => !!e.metaKey,
    // isInclusiveSelectEvent: (e: unknown) => !!e.shiftKey,
  }),
  createTable: (n) => {
    n.setRowSelection = (i) => n.options.onRowSelectionChange == null ? void 0 : n.options.onRowSelectionChange(i), n.resetRowSelection = (i) => {
      var o;
      return n.setRowSelection(i ? {} : (o = n.initialState.rowSelection) != null ? o : {});
    }, n.toggleAllRowsSelected = (i) => {
      n.setRowSelection((o) => {
        i = typeof i < "u" ? i : !n.getIsAllRowsSelected();
        const r = {
          ...o
        }, c = n.getPreGroupedRowModel().flatRows;
        return i ? c.forEach((d) => {
          d.getCanSelect() && (r[d.id] = !0);
        }) : c.forEach((d) => {
          delete r[d.id];
        }), r;
      });
    }, n.toggleAllPageRowsSelected = (i) => n.setRowSelection((o) => {
      const r = typeof i < "u" ? i : !n.getIsAllPageRowsSelected(), c = {
        ...o
      };
      return n.getRowModel().rows.forEach((d) => {
        yp(c, d.id, r, !0, n);
      }), c;
    }), n.getPreSelectedRowModel = () => n.getCoreRowModel(), n.getSelectedRowModel = Re(() => [n.getState().rowSelection, n.getCoreRowModel()], (i, o) => Object.keys(i).length ? Yf(n, o) : {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, Te(n.options, "debugTable")), n.getFilteredSelectedRowModel = Re(() => [n.getState().rowSelection, n.getFilteredRowModel()], (i, o) => Object.keys(i).length ? Yf(n, o) : {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, Te(n.options, "debugTable")), n.getGroupedSelectedRowModel = Re(() => [n.getState().rowSelection, n.getSortedRowModel()], (i, o) => Object.keys(i).length ? Yf(n, o) : {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, Te(n.options, "debugTable")), n.getIsAllRowsSelected = () => {
      const i = n.getFilteredRowModel().flatRows, {
        rowSelection: o
      } = n.getState();
      let r = !!(i.length && Object.keys(o).length);
      return r && i.some((c) => c.getCanSelect() && !o[c.id]) && (r = !1), r;
    }, n.getIsAllPageRowsSelected = () => {
      const i = n.getPaginationRowModel().flatRows.filter((c) => c.getCanSelect()), {
        rowSelection: o
      } = n.getState();
      let r = !!i.length;
      return r && i.some((c) => !o[c.id]) && (r = !1), r;
    }, n.getIsSomeRowsSelected = () => {
      var i;
      const o = Object.keys((i = n.getState().rowSelection) != null ? i : {}).length;
      return o > 0 && o < n.getFilteredRowModel().flatRows.length;
    }, n.getIsSomePageRowsSelected = () => {
      const i = n.getPaginationRowModel().flatRows;
      return n.getIsAllPageRowsSelected() ? !1 : i.filter((o) => o.getCanSelect()).some((o) => o.getIsSelected() || o.getIsSomeSelected());
    }, n.getToggleAllRowsSelectedHandler = () => (i) => {
      n.toggleAllRowsSelected(i.target.checked);
    }, n.getToggleAllPageRowsSelectedHandler = () => (i) => {
      n.toggleAllPageRowsSelected(i.target.checked);
    };
  },
  createRow: (n, i) => {
    n.toggleSelected = (o, r) => {
      const c = n.getIsSelected();
      i.setRowSelection((d) => {
        var f;
        if (o = typeof o < "u" ? o : !c, n.getCanSelect() && c === o)
          return d;
        const p = {
          ...d
        };
        return yp(p, n.id, o, (f = r == null ? void 0 : r.selectChildren) != null ? f : !0, i), p;
      });
    }, n.getIsSelected = () => {
      const {
        rowSelection: o
      } = i.getState();
      return ug(n, o);
    }, n.getIsSomeSelected = () => {
      const {
        rowSelection: o
      } = i.getState();
      return xp(n, o) === "some";
    }, n.getIsAllSubRowsSelected = () => {
      const {
        rowSelection: o
      } = i.getState();
      return xp(n, o) === "all";
    }, n.getCanSelect = () => {
      var o;
      return typeof i.options.enableRowSelection == "function" ? i.options.enableRowSelection(n) : (o = i.options.enableRowSelection) != null ? o : !0;
    }, n.getCanSelectSubRows = () => {
      var o;
      return typeof i.options.enableSubRowSelection == "function" ? i.options.enableSubRowSelection(n) : (o = i.options.enableSubRowSelection) != null ? o : !0;
    }, n.getCanMultiSelect = () => {
      var o;
      return typeof i.options.enableMultiRowSelection == "function" ? i.options.enableMultiRowSelection(n) : (o = i.options.enableMultiRowSelection) != null ? o : !0;
    }, n.getToggleSelectedHandler = () => {
      const o = n.getCanSelect();
      return (r) => {
        var c;
        o && n.toggleSelected((c = r.target) == null ? void 0 : c.checked);
      };
    };
  }
}, yp = (n, i, o, r, c) => {
  var d;
  const f = c.getRow(i, !0);
  o ? (f.getCanMultiSelect() || Object.keys(n).forEach((p) => delete n[p]), f.getCanSelect() && (n[i] = !0)) : delete n[i], r && (d = f.subRows) != null && d.length && f.getCanSelectSubRows() && f.subRows.forEach((p) => yp(n, p.id, o, r, c));
};
function Yf(n, i) {
  const o = n.getState().rowSelection, r = [], c = {}, d = function(f, p) {
    return f.map((h) => {
      var y;
      const b = ug(h, o);
      if (b && (r.push(h), c[h.id] = h), (y = h.subRows) != null && y.length && (h = {
        ...h,
        subRows: d(h.subRows)
      }), b)
        return h;
    }).filter(Boolean);
  };
  return {
    rows: d(i.rows),
    flatRows: r,
    rowsById: c
  };
}
function ug(n, i) {
  var o;
  return (o = i[n.id]) != null ? o : !1;
}
function xp(n, i, o) {
  var r;
  if (!((r = n.subRows) != null && r.length)) return !1;
  let c = !0, d = !1;
  return n.subRows.forEach((f) => {
    if (!(d && !c) && (f.getCanSelect() && (ug(f, i) ? d = !0 : c = !1), f.subRows && f.subRows.length)) {
      const p = xp(f, i);
      p === "all" ? d = !0 : (p === "some" && (d = !0), c = !1);
    }
  }), c ? "all" : d ? "some" : !1;
}
const bp = /([0-9]+)/gm, $A = (n, i, o) => fS(fa(n.getValue(o)).toLowerCase(), fa(i.getValue(o)).toLowerCase()), XA = (n, i, o) => fS(fa(n.getValue(o)), fa(i.getValue(o))), QA = (n, i, o) => sg(fa(n.getValue(o)).toLowerCase(), fa(i.getValue(o)).toLowerCase()), KA = (n, i, o) => sg(fa(n.getValue(o)), fa(i.getValue(o))), ZA = (n, i, o) => {
  const r = n.getValue(o), c = i.getValue(o);
  return r > c ? 1 : r < c ? -1 : 0;
}, JA = (n, i, o) => sg(n.getValue(o), i.getValue(o));
function sg(n, i) {
  return n === i ? 0 : n > i ? 1 : -1;
}
function fa(n) {
  return typeof n == "number" ? isNaN(n) || n === 1 / 0 || n === -1 / 0 ? "" : String(n) : typeof n == "string" ? n : "";
}
function fS(n, i) {
  const o = n.split(bp).filter(Boolean), r = i.split(bp).filter(Boolean);
  for (; o.length && r.length; ) {
    const c = o.shift(), d = r.shift(), f = parseInt(c, 10), p = parseInt(d, 10), h = [f, p].sort();
    if (isNaN(h[0])) {
      if (c > d)
        return 1;
      if (d > c)
        return -1;
      continue;
    }
    if (isNaN(h[1]))
      return isNaN(f) ? -1 : 1;
    if (f > p)
      return 1;
    if (p > f)
      return -1;
  }
  return o.length - r.length;
}
const or = {
  alphanumeric: $A,
  alphanumericCaseSensitive: XA,
  text: QA,
  textCaseSensitive: KA,
  datetime: ZA,
  basic: JA
}, WA = {
  getInitialState: (n) => ({
    sorting: [],
    ...n
  }),
  getDefaultColumnDef: () => ({
    sortingFn: "auto",
    sortUndefined: 1
  }),
  getDefaultOptions: (n) => ({
    onSortingChange: fn("sorting", n),
    isMultiSortEvent: (i) => i.shiftKey
  }),
  createColumn: (n, i) => {
    n.getAutoSortingFn = () => {
      const o = i.getFilteredRowModel().flatRows.slice(10);
      let r = !1;
      for (const c of o) {
        const d = c == null ? void 0 : c.getValue(n.id);
        if (Object.prototype.toString.call(d) === "[object Date]")
          return or.datetime;
        if (typeof d == "string" && (r = !0, d.split(bp).length > 1))
          return or.alphanumeric;
      }
      return r ? or.text : or.basic;
    }, n.getAutoSortDir = () => {
      const o = i.getFilteredRowModel().flatRows[0];
      return typeof (o == null ? void 0 : o.getValue(n.id)) == "string" ? "asc" : "desc";
    }, n.getSortingFn = () => {
      var o, r;
      if (!n)
        throw new Error();
      return ks(n.columnDef.sortingFn) ? n.columnDef.sortingFn : n.columnDef.sortingFn === "auto" ? n.getAutoSortingFn() : (o = (r = i.options.sortingFns) == null ? void 0 : r[n.columnDef.sortingFn]) != null ? o : or[n.columnDef.sortingFn];
    }, n.toggleSorting = (o, r) => {
      const c = n.getNextSortingOrder(), d = typeof o < "u" && o !== null;
      i.setSorting((f) => {
        const p = f == null ? void 0 : f.find((w) => w.id === n.id), h = f == null ? void 0 : f.findIndex((w) => w.id === n.id);
        let y = [], b, v = d ? o : c === "desc";
        if (f != null && f.length && n.getCanMultiSort() && r ? p ? b = "toggle" : b = "add" : f != null && f.length && h !== f.length - 1 ? b = "replace" : p ? b = "toggle" : b = "replace", b === "toggle" && (d || c || (b = "remove")), b === "add") {
          var S;
          y = [...f, {
            id: n.id,
            desc: v
          }], y.splice(0, y.length - ((S = i.options.maxMultiSortColCount) != null ? S : Number.MAX_SAFE_INTEGER));
        } else b === "toggle" ? y = f.map((w) => w.id === n.id ? {
          ...w,
          desc: v
        } : w) : b === "remove" ? y = f.filter((w) => w.id !== n.id) : y = [{
          id: n.id,
          desc: v
        }];
        return y;
      });
    }, n.getFirstSortDir = () => {
      var o, r;
      return ((o = (r = n.columnDef.sortDescFirst) != null ? r : i.options.sortDescFirst) != null ? o : n.getAutoSortDir() === "desc") ? "desc" : "asc";
    }, n.getNextSortingOrder = (o) => {
      var r, c;
      const d = n.getFirstSortDir(), f = n.getIsSorted();
      return f ? f !== d && ((r = i.options.enableSortingRemoval) == null || r) && // If enableSortRemove, enable in general
      (!(o && (c = i.options.enableMultiRemove) != null) || c) ? !1 : f === "desc" ? "asc" : "desc" : d;
    }, n.getCanSort = () => {
      var o, r;
      return ((o = n.columnDef.enableSorting) != null ? o : !0) && ((r = i.options.enableSorting) != null ? r : !0) && !!n.accessorFn;
    }, n.getCanMultiSort = () => {
      var o, r;
      return (o = (r = n.columnDef.enableMultiSort) != null ? r : i.options.enableMultiSort) != null ? o : !!n.accessorFn;
    }, n.getIsSorted = () => {
      var o;
      const r = (o = i.getState().sorting) == null ? void 0 : o.find((c) => c.id === n.id);
      return r ? r.desc ? "desc" : "asc" : !1;
    }, n.getSortIndex = () => {
      var o, r;
      return (o = (r = i.getState().sorting) == null ? void 0 : r.findIndex((c) => c.id === n.id)) != null ? o : -1;
    }, n.clearSorting = () => {
      i.setSorting((o) => o != null && o.length ? o.filter((r) => r.id !== n.id) : []);
    }, n.getToggleSortingHandler = () => {
      const o = n.getCanSort();
      return (r) => {
        o && (r.persist == null || r.persist(), n.toggleSorting == null || n.toggleSorting(void 0, n.getCanMultiSort() ? i.options.isMultiSortEvent == null ? void 0 : i.options.isMultiSortEvent(r) : !1));
      };
    };
  },
  createTable: (n) => {
    n.setSorting = (i) => n.options.onSortingChange == null ? void 0 : n.options.onSortingChange(i), n.resetSorting = (i) => {
      var o, r;
      n.setSorting(i ? [] : (o = (r = n.initialState) == null ? void 0 : r.sorting) != null ? o : []);
    }, n.getPreSortedRowModel = () => n.getGroupedRowModel(), n.getSortedRowModel = () => (!n._getSortedRowModel && n.options.getSortedRowModel && (n._getSortedRowModel = n.options.getSortedRowModel(n)), n.options.manualSorting || !n._getSortedRowModel ? n.getPreSortedRowModel() : n._getSortedRowModel());
  }
}, e2 = [
  bA,
  VA,
  UA,
  IA,
  CA,
  wA,
  BA,
  //depends on ColumnFaceting
  qA,
  //depends on ColumnFiltering
  WA,
  NA,
  //depends on RowSorting
  GA,
  kA,
  FA,
  YA,
  HA
];
function t2(n) {
  var i, o;
  const r = [...e2, ...(i = n._features) != null ? i : []];
  let c = {
    _features: r
  };
  const d = c._features.reduce((S, w) => Object.assign(S, w.getDefaultOptions == null ? void 0 : w.getDefaultOptions(c)), {}), f = (S) => c.options.mergeOptions ? c.options.mergeOptions(d, S) : {
    ...d,
    ...S
  };
  let h = {
    ...{},
    ...(o = n.initialState) != null ? o : {}
  };
  c._features.forEach((S) => {
    var w;
    h = (w = S.getInitialState == null ? void 0 : S.getInitialState(h)) != null ? w : h;
  });
  const y = [];
  let b = !1;
  const v = {
    _features: r,
    options: {
      ...d,
      ...n
    },
    initialState: h,
    _queue: (S) => {
      y.push(S), b || (b = !0, Promise.resolve().then(() => {
        for (; y.length; )
          y.shift()();
        b = !1;
      }).catch((w) => setTimeout(() => {
        throw w;
      })));
    },
    reset: () => {
      c.setState(c.initialState);
    },
    setOptions: (S) => {
      const w = ia(S, c.options);
      c.options = f(w);
    },
    getState: () => c.options.state,
    setState: (S) => {
      c.options.onStateChange == null || c.options.onStateChange(S);
    },
    _getRowId: (S, w, _) => {
      var E;
      return (E = c.options.getRowId == null ? void 0 : c.options.getRowId(S, w, _)) != null ? E : `${_ ? [_.id, w].join(".") : w}`;
    },
    getCoreRowModel: () => (c._getCoreRowModel || (c._getCoreRowModel = c.options.getCoreRowModel(c)), c._getCoreRowModel()),
    // The final calls start at the bottom of the model,
    // expanded rows, which then work their way up
    getRowModel: () => c.getPaginationRowModel(),
    //in next version, we should just pass in the row model as the optional 2nd arg
    getRow: (S, w) => {
      let _ = (w ? c.getPrePaginationRowModel() : c.getRowModel()).rowsById[S];
      if (!_ && (_ = c.getCoreRowModel().rowsById[S], !_))
        throw new Error();
      return _;
    },
    _getDefaultColumnDef: Re(() => [c.options.defaultColumn], (S) => {
      var w;
      return S = (w = S) != null ? w : {}, {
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
        ...S
      };
    }, Te(n, "debugColumns")),
    _getColumnDefs: () => c.options.columns,
    getAllColumns: Re(() => [c._getColumnDefs()], (S) => {
      const w = function(_, E, R) {
        return R === void 0 && (R = 0), _.map((T) => {
          const D = xA(c, T, R, E), O = T;
          return D.columns = O.columns ? w(O.columns, D, R + 1) : [], D;
        });
      };
      return w(S);
    }, Te(n, "debugColumns")),
    getAllFlatColumns: Re(() => [c.getAllColumns()], (S) => S.flatMap((w) => w.getFlatColumns()), Te(n, "debugColumns")),
    _getAllFlatColumnsById: Re(() => [c.getAllFlatColumns()], (S) => S.reduce((w, _) => (w[_.id] = _, w), {}), Te(n, "debugColumns")),
    getAllLeafColumns: Re(() => [c.getAllColumns(), c._getOrderColumnsFn()], (S, w) => {
      let _ = S.flatMap((E) => E.getLeafColumns());
      return w(_);
    }, Te(n, "debugColumns")),
    getColumn: (S) => c._getAllFlatColumnsById()[S]
  };
  Object.assign(c, v);
  for (let S = 0; S < c._features.length; S++) {
    const w = c._features[S];
    w == null || w.createTable == null || w.createTable(c);
  }
  return c;
}
function cg() {
  return (n) => Re(() => [n.options.data], (i) => {
    const o = {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, r = function(c, d, f) {
      d === void 0 && (d = 0);
      const p = [];
      for (let y = 0; y < c.length; y++) {
        const b = SA(n, n._getRowId(c[y], y, f), c[y], y, d, void 0, f == null ? void 0 : f.id);
        if (o.flatRows.push(b), o.rowsById[b.id] = b, p.push(b), n.options.getSubRows) {
          var h;
          b.originalSubRows = n.options.getSubRows(c[y], y), (h = b.originalSubRows) != null && h.length && (b.subRows = r(b.originalSubRows, d + 1, b));
        }
      }
      return p;
    };
    return o.rows = r(i), o;
  }, Te(n.options, "debugTable", "getRowModel", () => n._autoResetPageIndex()));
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
function vs(n, i) {
  return n ? n2(n) ? /* @__PURE__ */ x.createElement(n, i) : n : null;
}
function n2(n) {
  return l2(n) || typeof n == "function" || a2(n);
}
function l2(n) {
  return typeof n == "function" && (() => {
    const i = Object.getPrototypeOf(n);
    return i.prototype && i.prototype.isReactComponent;
  })();
}
function a2(n) {
  return typeof n == "object" && typeof n.$$typeof == "symbol" && ["react.memo", "react.forward_ref"].includes(n.$$typeof.description);
}
function dg(n) {
  const i = {
    state: {},
    // Dummy state
    onStateChange: () => {
    },
    // noop
    renderFallbackValue: null,
    ...n
  }, [o] = x.useState(() => ({
    current: t2(i)
  })), [r, c] = x.useState(() => o.current.initialState);
  return o.current.setOptions((d) => ({
    ...d,
    ...n,
    state: {
      ...r,
      ...n.state
    },
    // Similarly, we'll maintain both our internal state and any user-provided
    // state.
    onStateChange: (f) => {
      c(f), n.onStateChange == null || n.onStateChange(f);
    }
  })), o.current;
}
const i2 = {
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
  creditsTooLarge: "The base allowance cannot exceed 1,000,000,000,000. Check the value.",
  invalidPolicyRequest: "Some fields are invalid. Check the marked fields and try again.",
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
}, o2 = {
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
  creditsTooLarge: "基本クォータは 1,000,000,000,000 を超えることはできません。値を確認してください。",
  invalidPolicyRequest: "一部の項目が正しくありません。表示された項目を確認して再試行してください。",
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
}, r2 = {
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
  searchThisPage: "搜索本页策略或成员",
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
  policyId: "策略名称（英文、数字或短横线）",
  scope: "范围",
  scopeTenant: "组织",
  scopeOrgUnit: "部门",
  scopeRole: "角色",
  scopeUser: "用户",
  subjectId: "适用对象",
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
  creditsTooLarge: "基础额度不能超过 1,000,000,000,000，请确认数值是否输入正确。",
  invalidPolicyRequest: "提交内容格式不正确，请检查标出的字段后重试。",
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
}, u2 = {
  "en-US": i2,
  "zh-CN": r2,
  "ja-JP": o2
};
function s2(n) {
  const i = n.trim().toLowerCase();
  return i === "zh" || i.startsWith("zh-") ? "zh-CN" : i === "ja" || i.startsWith("ja-") ? "ja-JP" : "en-US";
}
function pS(n) {
  const i = s2(n), o = u2[i], r = new Intl.NumberFormat(i, { maximumFractionDigits: 0 }), c = new Intl.NumberFormat(i, { maximumFractionDigits: 0, signDisplay: "always" }), d = new Intl.DateTimeFormat(i, { dateStyle: "medium", timeStyle: "short" });
  return {
    locale: i,
    text(f, p = {}) {
      return Object.entries(p).reduce(
        (h, [y, b]) => h.replaceAll(`{${y}}`, String(b)),
        o[f]
      );
    },
    number(f) {
      return r.format(f);
    },
    signedNumber(f) {
      return c.format(f);
    },
    dateTime(f) {
      return d.format(new Date(f));
    }
  };
}
const gS = [], Fi = () => ({ pageIndex: 0, cursors: [void 0] });
function c2({ host: n, scope: i }) {
  var Ce;
  const o = x.useMemo(() => pS(n.locale), [n.locale]), [r, c] = x.useState(30), [d, f] = x.useState(() => z0(30)), [p, h] = x.useState(i === "own" ? "invocations" : n.initialTab === "invocations" || n.initialTab === "ledger" || n.initialTab === "quotas" ? n.initialTab : "overview"), [y, b] = x.useState({ loading: !0 }), [v, S] = x.useState({ loading: !0 }), [w, _] = x.useState({ loading: !1 }), [E, R] = x.useState(), [T, D] = x.useState({ loading: !1, items: [] }), [O, z] = x.useState(Fi), [A, U] = x.useState(Fi), [I, G] = x.useState(20), [Z, le] = x.useState(20), [ie, oe] = x.useState(1), [fe, me] = x.useState(20), [ye, F] = x.useState(0), [te, J] = x.useState(0), [de, ne] = x.useState(0), [_e, je] = x.useState(), [ke, j] = x.useState(), Y = n.hasCapability(kb[i]);
  x.useEffect(() => {
    if (!Y || i !== "tenant" || p !== "overview") return;
    const K = new AbortController();
    return mp(n, "monthly", K.signal, "tenant").then((xe) => {
      K.signal.aborted || R(xe.find((ge) => ge.matchedScope === "tenant"));
    }).catch(() => {
      K.signal.aborted || R(void 0);
    }), () => K.abort();
  }, [Y, i, n, p, ye]);
  function $(K) {
    je(void 0), j(void 0), h(K);
  }
  const ee = bl.useRef(null), ue = bl.useRef(null), he = i === "own" ? n.quotaActionsRef : void 0, W = p === "requests";
  if (x.useEffect(() => {
    if (!(!Y || !he || !ee.current))
      return he({ actions: ee.current, history: ue.current, openHistory: () => $("requests") }), () => he(null);
  }, [Y, he, W]), x.useEffect(() => {
    if (!Y) return;
    const K = new AbortController();
    return b((xe) => ({ loading: !0, value: xe.value })), Yb(n, i, d, K.signal).then(
      (xe) => b({ loading: !1, value: xe }),
      (xe) => {
        K.signal.aborted || b((ge) => ({ loading: !1, value: ge.value, error: $f(xe) }));
      }
    ), () => K.abort();
  }, [Y, n, i, ye, d]), x.useEffect(() => {
    if (!Y || p !== "invocations") return;
    const K = new AbortController();
    S((ge) => ({ loading: !0, value: ge.value }));
    const xe = O.cursors[O.pageIndex];
    return $b(n, i, d, xe, K.signal, I).then(
      (ge) => S({ loading: !1, value: ge }),
      (ge) => {
        K.signal.aborted || S((Ae) => ({ loading: !1, value: Ae.value, error: $f(ge) }));
      }
    ), () => K.abort();
  }, [Y, n, i, te, O, I, d, p]), x.useEffect(() => {
    if (!Y || p !== "ledger") return;
    const K = new AbortController();
    _((ge) => ({ loading: !0, value: ge.value }));
    const xe = A.cursors[A.pageIndex];
    return Xb(n, i, d, xe, K.signal, Z).then(
      (ge) => _({ loading: !1, value: ge }),
      (ge) => {
        K.signal.aborted || _((Ae) => ({ loading: !1, value: Ae.value, error: $f(ge) }));
      }
    ), () => K.abort();
  }, [Y, n, i, de, A, Z, d, p]), x.useEffect(() => {
    if (!Y || p !== "quotas") return;
    const K = new AbortController();
    return D((xe) => ({ ...xe, loading: !0, error: void 0 })), mp(n, "monthly", K.signal, i).then(
      (xe) => D({ loading: !1, items: xe }),
      (xe) => {
        K.signal.aborted || D((ge) => ({ ...ge, loading: !1, error: xe instanceof Error ? xe.message : String(xe) }));
      }
    ), () => K.abort();
  }, [Y, n, p]), !Y)
    return /* @__PURE__ */ g.jsx("main", { className: "pu-page", children: /* @__PURE__ */ g.jsx(ys, { kind: "denied", message: o.text("permissionDenied") }) });
  function ae(K) {
    const xe = z0(K);
    c(K), f(xe), z(Fi()), U(Fi()), je(void 0), j(void 0), b({ loading: !0 }), S({ loading: p === "invocations" }), _({ loading: p === "ledger" });
  }
  function se() {
    p === "invocations" ? J((K) => K + 1) : ne((K) => K + 1);
  }
  function Se() {
    const K = ["user_id", "display_name", "policy", "scope", "effective_credits", "used_credits", "remaining_credits"], xe = T.items.map((ge) => ur([
      ge.userId,
      ge.displayName || ge.userId,
      ge.matchedPolicyId || "",
      ge.matchedScope || "",
      ge.effectiveCredits,
      ge.usedCredits,
      ge.remainingCredits
    ]));
    lS(new Blob(["\uFEFF", ur(K), ...xe], { type: "text/csv;charset=utf-8" }), "praxis-quota-current-month.csv");
  }
  return /* @__PURE__ */ g.jsxs("main", { className: "pu-page", children: [
    /* @__PURE__ */ g.jsxs("header", { className: "pu-page-header pu-usage-header", children: [
      /* @__PURE__ */ g.jsxs("div", { className: "praxis-title", children: [
        /* @__PURE__ */ g.jsx("h1", { children: i === "own" ? o.text("ownTitle") : rr(n) }),
        /* @__PURE__ */ g.jsx("praxis-tip", { label: i === "own" ? o.text("ownTitle") : rr(n), text: o.text(i === "own" ? "ownDescription" : "tenantDescription") })
      ] }),
      /* @__PURE__ */ g.jsxs("div", { className: "pu-usage-actions", children: [
        p !== "quotas" && /* @__PURE__ */ g.jsx(
          sn,
          {
            "aria-label": o.text("rangeLabel"),
            value: r,
            onChange: (K) => ae(Number(K.target.value)),
            options: [
              { value: 7, label: o.text("range7") },
              { value: 30, label: o.text("range30") },
              { value: 90, label: o.text("range90") }
            ]
          }
        ),
        p === "overview" || p === "requests" ? null : p === "quotas" ? /* @__PURE__ */ g.jsx(Be, { type: "button", disabled: T.loading || !!T.error, onClick: Se, children: "导出本月额度快照 CSV" }) : /* @__PURE__ */ g.jsx(pA, { host: n, scope: i, range: d, surface: p }, i + p + d.fromMs),
        he && /* @__PURE__ */ g.jsx("div", { className: "pu-quota-slot", ref: ee })
      ] })
    ] }),
    i === "tenant" ? /* @__PURE__ */ g.jsx(Gb, { host: n, current: p === "requests" ? "overview" : p, select: (K) => {
      var xe, ge;
      K === "policies" || K === "topups" ? (xe = n.openModelPage) == null || xe.call(n, "/usage/policies", K) : ($(K), (ge = n.openModelPage) == null || ge.call(n, "/usage/tenant", K));
    } }) : /* @__PURE__ */ g.jsxs(g.Fragment, { children: [
      /* @__PURE__ */ g.jsx(N0, { monthlyBudget: E, state: y, scope: i, t: o, onRetry: () => F((K) => K + 1) }),
      /* @__PURE__ */ g.jsxs("div", { "data-praxis-tabs": !0, role: "tablist", "aria-label": i === "own" ? o.text("ownTitle") : rr(n), children: [
        /* @__PURE__ */ g.jsx(Be, { variant: "ghost", role: "tab", id: "usage-invocations", "aria-controls": "usage-panel", tabIndex: p === "invocations" ? 0 : -1, "aria-selected": p === "invocations", onClick: () => $("invocations"), children: o.text("invocationsTab") }),
        /* @__PURE__ */ g.jsx(Be, { variant: "ghost", role: "tab", id: "usage-ledger", "aria-controls": "usage-panel", tabIndex: p === "ledger" ? 0 : -1, "aria-selected": p === "ledger", onClick: () => $("ledger"), children: o.text("ledgerTab") }),
        /* @__PURE__ */ g.jsx(Be, { variant: "ghost", role: "tab", id: "usage-quotas", "aria-controls": "usage-panel", tabIndex: p === "quotas" ? 0 : -1, "aria-selected": p === "quotas", onClick: () => $("quotas"), children: "账户额度明细" }),
        he && /* @__PURE__ */ g.jsx(Be, { variant: "ghost", role: "tab", id: "usage-requests", "aria-controls": "usage-panel", tabIndex: W ? 0 : -1, "aria-selected": W, onClick: () => $("requests"), children: "申请记录" })
      ] })
    ] }),
    p === "overview" ? /* @__PURE__ */ g.jsxs("section", { role: "tabpanel", "aria-labelledby": "usage-overview", children: [
      /* @__PURE__ */ g.jsx(N0, { monthlyBudget: E, state: y, scope: i, t: o, onRetry: () => F((K) => K + 1) }),
      i === "tenant" && ((Ce = y.value) == null ? void 0 : Ce.analysis) && !y.loading && !y.error && /* @__PURE__ */ g.jsx(mA, { host: n, data: y.value.analysis }, d.fromMs)
    ] }) : /* @__PURE__ */ g.jsxs("div", { className: "pu-results", children: [
      /* @__PURE__ */ g.jsx("section", { className: "pu-workspace", id: "usage-panel", role: "tabpanel", "aria-labelledby": `usage-${p}`, children: W ? /* @__PURE__ */ g.jsx("div", { ref: ue }) : p === "invocations" ? /* @__PURE__ */ g.jsx(
        d2,
        {
          state: v,
          navigation: O,
          setNavigation: z,
          pageSize: I,
          onPageSizeChange: (K) => {
            G(K), z(Fi());
          },
          scope: i,
          t: o,
          onSelect: (K) => je((xe) => (xe == null ? void 0 : xe.invocationId) === K.invocationId ? void 0 : K),
          onRetry: se
        }
      ) : p === "ledger" ? /* @__PURE__ */ g.jsx(
        f2,
        {
          state: w,
          navigation: A,
          setNavigation: U,
          pageSize: Z,
          onPageSizeChange: (K) => {
            le(K), U(Fi());
          },
          t: o,
          onSelect: (K) => j((xe) => (xe == null ? void 0 : xe.entryId) === K.entryId ? void 0 : K),
          onRetry: se
        }
      ) : /* @__PURE__ */ g.jsxs(g.Fragment, { children: [
        /* @__PURE__ */ g.jsx("div", { className: "pu-table-boundary", "aria-busy": T.loading, children: /* @__PURE__ */ g.jsxs("table", { className: "pu-table", children: [
          /* @__PURE__ */ g.jsx("thead", { children: /* @__PURE__ */ g.jsxs("tr", { children: [
            /* @__PURE__ */ g.jsx("th", { children: "账号" }),
            /* @__PURE__ */ g.jsx("th", { children: "命中规则" }),
            /* @__PURE__ */ g.jsx("th", { children: "生效范围" }),
            /* @__PURE__ */ g.jsx("th", { children: "有效总额" }),
            /* @__PURE__ */ g.jsx("th", { children: "已用" }),
            /* @__PURE__ */ g.jsx("th", { children: "可用余额" })
          ] }) }),
          /* @__PURE__ */ g.jsxs("tbody", { children: [
            T.error ? /* @__PURE__ */ g.jsx("tr", { children: /* @__PURE__ */ g.jsx("td", { colSpan: 6, children: /* @__PURE__ */ g.jsx("div", { className: "pu-state pu-state--error", children: T.error }) }) }) : null,
            !T.loading && !T.error && T.items.length === 0 ? /* @__PURE__ */ g.jsx("tr", { children: /* @__PURE__ */ g.jsx("td", { colSpan: 6, children: /* @__PURE__ */ g.jsx("div", { className: "pu-state pu-state--empty", children: "暂无额度账号数据" }) }) }) : null,
            T.items.slice((Math.min(ie, Math.max(1, Math.ceil(T.items.length / fe))) - 1) * fe, Math.min(ie, Math.max(1, Math.ceil(T.items.length / fe))) * fe).map((K) => /* @__PURE__ */ g.jsxs("tr", { children: [
              /* @__PURE__ */ g.jsx("td", { children: /* @__PURE__ */ g.jsx("strong", { children: K.matchedScope === "tenant" ? "当前企业" : K.displayName || K.userId }) }),
              /* @__PURE__ */ g.jsx("td", { children: /* @__PURE__ */ g.jsx("code", { children: K.matchedPolicyId || "未命中策略" }) }),
              /* @__PURE__ */ g.jsx("td", { children: { tenant: "企业共享", organization: "部门共享", role: "角色共享", user: "个人" }[K.matchedScope] || K.matchedScope }),
              /* @__PURE__ */ g.jsx("td", { children: o.number(K.effectiveCredits) }),
              /* @__PURE__ */ g.jsx("td", { children: o.number(K.usedCredits) }),
              /* @__PURE__ */ g.jsx("td", { children: /* @__PURE__ */ g.jsx("strong", { children: o.number(K.remainingCredits) }) })
            ] }, K.matchedPolicyId))
          ] })
        ] }) }),
        T.items.length > 0 ? /* @__PURE__ */ g.jsxs("footer", { className: "pu-pagination", children: [
          /* @__PURE__ */ g.jsxs("span", { children: [
            "共 ",
            T.items.length,
            " 条 · 第 ",
            Math.min(ie, Math.max(1, Math.ceil(T.items.length / fe))),
            " / ",
            Math.max(1, Math.ceil(T.items.length / fe)),
            " 页"
          ] }),
          /* @__PURE__ */ g.jsxs("div", { className: "pu-pagination__controls", children: [
            /* @__PURE__ */ g.jsxs("label", { children: [
              /* @__PURE__ */ g.jsx("span", { children: o.text("rowsPerPage") }),
              /* @__PURE__ */ g.jsx(sn, { "aria-label": o.text("rowsPerPage"), value: fe, onChange: (K) => {
                me(Number(K.target.value)), oe(1);
              }, options: [{ value: 10, label: "10" }, { value: 20, label: "20" }, { value: 50, label: "50" }, { value: 100, label: "100" }] })
            ] }),
            /* @__PURE__ */ g.jsx(Be, { disabled: ie <= 1 || T.loading, onClick: () => oe((K) => Math.max(1, K - 1)), children: o.text("previous") }),
            /* @__PURE__ */ g.jsx(Be, { disabled: ie >= Math.max(1, Math.ceil(T.items.length / fe)) || T.loading, onClick: () => oe((K) => K + 1), children: o.text("next") })
          ] })
        ] }) : null
      ] }) }),
      /* @__PURE__ */ g.jsx(p2, { value: _e, onOpenChange: (K) => {
        K || je(void 0);
      }, t: o, scope: i }),
      /* @__PURE__ */ g.jsx(g2, { value: ke, onOpenChange: (K) => {
        K || j(void 0);
      }, t: o })
    ] })
  ] });
}
function N0({ state: n, scope: i, t: o, onRetry: r, monthlyBudget: c }) {
  if (!n.value && n.loading)
    return /* @__PURE__ */ g.jsx("section", { className: "pu-summary", "data-scope": i, "aria-busy": "true", "aria-label": o.text("loading"), children: Array.from({ length: i === "tenant" ? 5 : 4 }, (y, b) => /* @__PURE__ */ g.jsxs("div", { className: "pu-summary-item", children: [
      /* @__PURE__ */ g.jsx("span", { className: "pu-skeleton pu-skeleton-label" }),
      /* @__PURE__ */ g.jsx("span", { className: "pu-skeleton pu-skeleton-value" })
    ] }, b)) });
  if (!n.value && n.error)
    return /* @__PURE__ */ g.jsx(ys, { kind: "error", message: xs(o, n.error), action: o.text("retry"), onAction: r });
  if (!n.value) return null;
  const d = n.value, f = d.usage.inputTokens + d.usage.outputTokens + d.usage.cacheReadTokens + d.usage.cacheWriteTokens, p = d.balance.accountCount > 0, h = [
    i === "tenant" ? { label: o.locale === "zh-CN" ? "企业月预算余额" : "Monthly organization balance", value: c ? o.number(c.remainingCredits) : "—", note: o.locale === "zh-CN" ? "仅企业共享月预算" : "Shared monthly budget only" } : { label: o.text("remainingCredits"), value: p ? o.number(d.balance.remainingCreditUnits) : "—", note: p ? o.text("accountCount", { count: o.number(d.balance.accountCount) }) : o.text("noCreditAccount") },
    { label: o.text("consumedCredits"), value: o.number(d.usage.chargedCreditUnits), note: o.text("callRange") },
    { label: o.text("invocationCount"), value: o.number(d.usage.invocationCount), note: o.text("callRange") },
    { label: o.text("totalTokens"), value: o.number(f), note: o.text("callRange") },
    ...i === "tenant" ? [{ label: d.analysis ? o.locale === "zh-CN" ? "供应商成本" : "Provider cost" : o.text("providerCostMicros"), value: d.analysis ? gA(d.analysis.days) : d.usage.providerCostMicros == null ? "—" : o.number(d.usage.providerCostMicros), note: d.analysis ? o.text("callRange") : o.text("costUnit") }] : []
  ];
  return /* @__PURE__ */ g.jsxs("section", { className: "pu-summary", "data-scope": i, "aria-busy": n.loading, children: [
    h.map((y) => /* @__PURE__ */ g.jsxs("div", { className: "pu-summary-item", children: [
      /* @__PURE__ */ g.jsx("span", { children: y.label }),
      /* @__PURE__ */ g.jsx("strong", { children: y.value }),
      y.note ? /* @__PURE__ */ g.jsx("small", { children: y.note }) : null
    ] }, y.label)),
    n.error ? /* @__PURE__ */ g.jsxs("div", { className: "pu-summary-warning", role: "status", children: [
      xs(o, n.error),
      " ",
      /* @__PURE__ */ g.jsx(Be, { variant: "ghost", onClick: r, children: o.text("retry") })
    ] }) : null
  ] });
}
function d2({ state: n, navigation: i, setNavigation: o, pageSize: r, onPageSizeChange: c, scope: d, t: f, onSelect: p, onRetry: h }) {
  var w;
  const [y, b] = x.useState({ protocol: !1, route: !1 }), v = x.useMemo(() => [
    { id: "time", enableHiding: !1, header: f.text("time"), cell: ({ row: _ }) => /* @__PURE__ */ g.jsx("time", { dateTime: new Date(_.original.occurredAtMs).toISOString(), children: f.dateTime(_.original.occurredAtMs) }) },
    { id: "outcome", header: f.text("outcome"), cell: ({ row: _ }) => /* @__PURE__ */ g.jsx(mr, { tone: h2(_.original.outcome), children: vS(_.original.outcome, f) }) },
    { id: "model", header: f.text("model"), cell: ({ row: _ }) => /* @__PURE__ */ g.jsxs("span", { className: "pu-primary-cell", children: [
      /* @__PURE__ */ g.jsx("strong", { children: _.original.providerModel }),
      /* @__PURE__ */ g.jsx("small", { children: _.original.provider })
    ] }) },
    ...d === "tenant" ? [{ id: "user", header: f.text("user"), cell: ({ row: _ }) => /* @__PURE__ */ g.jsx("code", { children: _.original.userId }) }] : [],
    { id: "route", header: f.text("route"), cell: ({ row: _ }) => /* @__PURE__ */ g.jsx("code", { children: _.original.routeKey }) },
    { id: "protocol", header: f.text("protocol"), cell: ({ row: _ }) => _.original.protocol },
    { id: "tokens", header: f.text("tokens"), cell: ({ row: _ }) => f.number(m2(_.original)) },
    { id: "trust", header: f.text("trust"), cell: ({ row: _ }) => /* @__PURE__ */ g.jsx(mr, { tone: _.original.usageTrusted ? "success" : "warning", children: f.text(_.original.usageTrusted ? "trusted" : "untrusted") }) },
    { id: "charge", header: f.text("charge"), cell: ({ row: _ }) => f.number(_.original.chargedCreditUnits) }
  ], [p, d, f]), S = dg({ data: ((w = n.value) == null ? void 0 : w.items) ?? gS, columns: v, manualPagination: !0, getCoreRowModel: cg(), state: { columnVisibility: y }, onColumnVisibilityChange: b });
  return /* @__PURE__ */ g.jsx(
    mS,
    {
      table: S,
      state: n,
      navigation: i,
      setNavigation: o,
      pageSize: r,
      onPageSizeChange: c,
      emptyMessage: f.text("emptyInvocations"),
      t: f,
      onRetry: h,
      rowLabel: (_) => f.text("openDetails", { id: _.invocationId }),
      onSelect: p
    }
  );
}
function f2({ state: n, navigation: i, setNavigation: o, pageSize: r, onPageSizeChange: c, t: d, onSelect: f, onRetry: p }) {
  var S;
  const [h, y] = x.useState({ account: !1, reference: !1 }), b = x.useMemo(() => [
    { id: "time", enableHiding: !1, header: d.text("time"), cell: ({ row: w }) => /* @__PURE__ */ g.jsx("time", { dateTime: new Date(w.original.createdAtMs).toISOString(), children: d.dateTime(w.original.createdAtMs) }) },
    { id: "type", header: d.text("type"), cell: ({ row: w }) => /* @__PURE__ */ g.jsx(mr, { tone: "neutral", children: yS(w.original.entryType, d) }) },
    { id: "reference", header: d.text("referenceId"), cell: ({ row: w }) => /* @__PURE__ */ g.jsx("code", { children: w.original.referenceId }) },
    { id: "account", header: d.text("accountId"), cell: ({ row: w }) => /* @__PURE__ */ g.jsx("code", { children: w.original.accountId }) },
    { id: "delta", header: d.text("delta"), cell: ({ row: w }) => /* @__PURE__ */ g.jsx("span", { className: w.original.creditDeltaUnits < 0 ? "pu-negative" : "pu-positive", children: d.signedNumber(w.original.creditDeltaUnits) }) },
    { id: "balance", header: d.text("balanceAfter"), cell: ({ row: w }) => d.number(w.original.remainingAfterUnits) }
  ], [f, d]), v = dg({ data: ((S = n.value) == null ? void 0 : S.items) ?? gS, columns: b, manualPagination: !0, getCoreRowModel: cg(), state: { columnVisibility: h }, onColumnVisibilityChange: y });
  return /* @__PURE__ */ g.jsx(
    mS,
    {
      table: v,
      state: n,
      navigation: i,
      setNavigation: o,
      pageSize: r,
      onPageSizeChange: c,
      emptyMessage: d.text("emptyLedger"),
      t: d,
      onRetry: p,
      rowLabel: (w) => d.text("openDetails", { id: w.entryId }),
      onSelect: f
    }
  );
}
function mS({ table: n, state: i, navigation: o, setNavigation: r, pageSize: c, onPageSizeChange: d, emptyMessage: f, t: p, onRetry: h, rowLabel: y, onSelect: b }) {
  const v = i.value;
  function S() {
    v != null && v.nextCursor && r((_) => {
      const E = _.pageIndex + 1, R = _.cursors.slice(0, E);
      return R[E] = v.nextCursor, { pageIndex: E, cursors: R };
    });
  }
  function w() {
    r((_) => ({ ..._, pageIndex: Math.max(0, _.pageIndex - 1) }));
  }
  return /* @__PURE__ */ g.jsxs(g.Fragment, { children: [
    /* @__PURE__ */ g.jsxs("div", { className: "pu-table-actions", children: [
      /* @__PURE__ */ g.jsx("span", { children: v && p.text("pageRows", { count: v.items.length }) }),
      /* @__PURE__ */ g.jsx("div", { className: "pu-columns", children: /* @__PURE__ */ g.jsxs(GM, { children: [
        /* @__PURE__ */ g.jsx(kM, { asChild: !0, children: /* @__PURE__ */ g.jsxs(Be, { type: "button", className: "pu-columns-trigger", children: [
          /* @__PURE__ */ g.jsx(IM, { "aria-hidden": "true", size: 15 }),
          p.text("columns")
        ] }) }),
        /* @__PURE__ */ g.jsx(FM, { className: "pu-columns-menu", align: "end", children: n.getAllLeafColumns().filter((_) => _.getCanHide()).map((_) => /* @__PURE__ */ g.jsxs("label", { children: [
          /* @__PURE__ */ g.jsx(
            qM,
            {
              checked: _.getIsVisible(),
              onCheckedChange: (E) => _.toggleVisibility(!!E)
            }
          ),
          /* @__PURE__ */ g.jsx("span", { children: String(_.columnDef.header) })
        ] }, _.id)) })
      ] }) })
    ] }),
    /* @__PURE__ */ g.jsxs("div", { className: "pu-table-boundary", "data-praxis-records": !0, "aria-busy": i.loading, children: [
      /* @__PURE__ */ g.jsxs("table", { className: "pu-table pu-usage-table", children: [
        /* @__PURE__ */ g.jsx("thead", { children: n.getHeaderGroups().map((_) => /* @__PURE__ */ g.jsx("tr", { children: _.headers.map((E) => /* @__PURE__ */ g.jsx("th", { "data-column": E.column.id, children: E.isPlaceholder ? null : vs(E.column.columnDef.header, E.getContext()) }, E.id)) }, _.id)) }),
        /* @__PURE__ */ g.jsxs("tbody", { children: [
          i.loading && !v ? Array.from({ length: 6 }, (_, E) => /* @__PURE__ */ g.jsx("tr", { "aria-hidden": "true", children: n.getVisibleLeafColumns().map((R) => /* @__PURE__ */ g.jsx("td", { children: /* @__PURE__ */ g.jsx("span", { className: "pu-skeleton pu-skeleton-row" }) }, R.id)) }, E)) : null,
          !i.loading && i.error && !v ? /* @__PURE__ */ g.jsx("tr", { children: /* @__PURE__ */ g.jsx("td", { colSpan: n.getVisibleLeafColumns().length, children: /* @__PURE__ */ g.jsx(ys, { kind: "error", message: xs(p, i.error), action: p.text("retry"), onAction: h }) }) }) : null,
          !i.loading && !i.error && (v == null ? void 0 : v.items.length) === 0 ? /* @__PURE__ */ g.jsx("tr", { children: /* @__PURE__ */ g.jsx("td", { colSpan: n.getVisibleLeafColumns().length, children: /* @__PURE__ */ g.jsx(ys, { kind: "empty", message: f }) }) }) : null,
          n.getRowModel().rows.map((_) => /* @__PURE__ */ g.jsx(
            "tr",
            {
              tabIndex: 0,
              "aria-label": y(_.original),
              onClick: () => b(_.original),
              onKeyDown: (E) => {
                (E.key === "Enter" || E.key === " ") && (E.preventDefault(), b(_.original));
              },
              children: _.getVisibleCells().map((E) => /* @__PURE__ */ g.jsx("td", { "data-column": E.column.id, "data-label": typeof E.column.columnDef.header == "string" ? E.column.columnDef.header : void 0, children: vs(E.column.columnDef.cell, E.getContext()) }, E.id))
            },
            _.id
          ))
        ] })
      ] }),
      i.loading && v ? /* @__PURE__ */ g.jsx("div", { className: "pu-table-loading", role: "status", children: p.text("loading") }) : null
    ] }),
    i.error && v ? /* @__PURE__ */ g.jsxs("div", { className: "pu-inline-error", role: "status", children: [
      xs(p, i.error),
      " ",
      /* @__PURE__ */ g.jsx(Be, { variant: "ghost", onClick: h, children: p.text("retry") })
    ] }) : null,
    (((v == null ? void 0 : v.items.length) ?? 0) > 0 || o.pageIndex > 0) && /* @__PURE__ */ g.jsxs("footer", { className: "pu-pagination", children: [
      /* @__PURE__ */ g.jsx("span", { children: p.text("pageNumber", { page: o.pageIndex + 1 }) }),
      /* @__PURE__ */ g.jsxs("div", { className: "pu-pagination__controls", children: [
        /* @__PURE__ */ g.jsxs("label", { children: [
          /* @__PURE__ */ g.jsx("span", { children: p.text("rowsPerPage") }),
          /* @__PURE__ */ g.jsx(
            sn,
            {
              "aria-label": p.text("rowsPerPage"),
              value: c,
              onChange: (_) => d(Number(_.target.value)),
              options: [
                { value: 10, label: "10" },
                { value: 20, label: "20" },
                { value: 50, label: "50" },
                { value: 100, label: "100" }
              ]
            }
          )
        ] }),
        /* @__PURE__ */ g.jsx(Be, { onClick: w, disabled: o.pageIndex === 0 || i.loading, children: p.text("previous") }),
        /* @__PURE__ */ g.jsx(Be, { onClick: S, disabled: !(v != null && v.nextCursor) || i.loading, children: p.text("next") })
      ] })
    ] })
  ] });
}
function p2({ value: n, onOpenChange: i, t: o, scope: r }) {
  return /* @__PURE__ */ g.jsx(qb, { open: !!n, title: o.text("invocationDetails"), description: o.text("invocationDetailsDescription"), collapseLabel: o.text("collapse"), onClose: () => i(!1), children: n ? /* @__PURE__ */ g.jsx(hS, { values: [
    [o.text("invocationId"), n.invocationId],
    [o.text("requestId"), n.requestId],
    ...r === "tenant" ? [[o.text("userId"), n.userId ?? ""]] : [],
    [o.text("route"), n.routeKey],
    [o.text("provider"), n.provider],
    [o.text("providerModel"), n.providerModel],
    [o.text("protocol"), n.protocol],
    [o.text("outcome"), vS(n.outcome, o)],
    [o.text("reachedProvider"), o.text(n.reachedProvider ? "yes" : "no")],
    [o.text("usageSource"), n.usageSource],
    [o.text("usageTrusted"), o.text(n.usageTrusted ? "trusted" : "untrusted")],
    [o.text("inputTokens"), o.number(n.tokens.input)],
    [o.text("outputTokens"), o.number(n.tokens.output)],
    [o.text("cacheReadTokens"), o.number(n.tokens.cacheRead)],
    [o.text("cacheWriteTokens"), o.number(n.tokens.cacheWrite)],
    [o.text("chargedCredits"), o.number(n.chargedCreditUnits)],
    ...r === "tenant" ? [[o.text("providerCostMicros"), n.providerCostMicros == null ? "—" : n.currency + " " + o.number(n.providerCostMicros)]] : [],
    [o.text("occurredAt"), o.dateTime(n.occurredAtMs)],
    [o.text("recordedAt"), o.dateTime(n.recordedAtMs)]
  ] }) : null });
}
function g2({ value: n, onOpenChange: i, t: o }) {
  return /* @__PURE__ */ g.jsx(qb, { open: !!n, title: o.text("ledgerDetails"), description: o.text("ledgerDetailsDescription"), collapseLabel: o.text("collapse"), onClose: () => i(!1), children: n ? /* @__PURE__ */ g.jsx(hS, { values: [
    [o.text("entryId"), n.entryId],
    [o.text("accountId"), n.accountId],
    [o.text("referenceId"), n.referenceId],
    [o.text("entryType"), yS(n.entryType, o)],
    [o.text("creditDelta"), o.signedNumber(n.creditDeltaUnits)],
    [o.text("consumedAfter"), o.number(n.consumedAfterUnits)],
    [o.text("remainingAfter"), o.number(n.remainingAfterUnits)],
    [o.text("createdAt"), o.dateTime(n.createdAtMs)]
  ] }) : null });
}
function hS({ values: n }) {
  return /* @__PURE__ */ g.jsx("dl", { className: "pu-detail-list", children: n.map(([i, o]) => /* @__PURE__ */ g.jsxs("div", { children: [
    /* @__PURE__ */ g.jsx("dt", { children: i }),
    /* @__PURE__ */ g.jsx("dd", { children: o })
  ] }, i)) });
}
function ys({ kind: n, message: i, action: o, onAction: r }) {
  return /* @__PURE__ */ g.jsxs("div", { className: `pu-state pu-state--${n}`, role: n === "error" || n === "denied" ? "alert" : "status", children: [
    /* @__PURE__ */ g.jsx("p", { children: i }),
    o && r ? /* @__PURE__ */ g.jsx(Be, { onClick: r, children: o }) : null
  ] });
}
function z0(n) {
  const i = Date.now();
  return { fromMs: i - n * 24 * 60 * 60 * 1e3, toMs: i };
}
function m2(n) {
  return n.tokens.input + n.tokens.output + n.tokens.cacheRead + n.tokens.cacheWrite;
}
function vS(n, i) {
  switch (n.toLowerCase()) {
    case "success":
    case "completed":
      return i.text("completedLabel");
    case "failed":
    case "error":
      return i.text("failedLabel");
    case "cancelled":
    case "canceled":
      return i.text("cancelledLabel");
    case "rejected":
      return i.text("rejectedLabel");
    default:
      return n;
  }
}
function yS(n, i) {
  return n === "usage" ? i.text("ledgerUsage") : n === "adjustment" ? i.text("ledgerAdjustment") : n;
}
function h2(n) {
  const i = n.toLowerCase();
  return i.includes("success") || i.includes("complete") ? "success" : i.includes("fail") || i.includes("error") || i.includes("reject") ? "danger" : i.includes("cancel") || i.includes("limit") ? "warning" : "neutral";
}
function $f(n) {
  return n instanceof Dt ? n : new Dt(0, "request_failed");
}
function xs(n, i) {
  return i.status === 401 || i.status === 403 || i.code === "permission_denied" || i.code === "auth.permission_denied" || i.code === "auth.password_change_required" ? n.text("permissionDenied") : i.status === 400 || i.code === "invalid_query" || i.code === "invalid_request" ? n.text("invalidQuery") : i.code === "invalid_response" || i.code === "response_too_large" ? n.text("invalidResponse") : i.status === 0 || i.status >= 500 || i.code === "identity_unavailable" || i.code === "unavailable" ? n.text("unavailable") : n.text("requestFailed");
}
const U0 = /^[A-Za-z0-9][A-Za-z0-9_.:/-]{0,255}$/;
function cr(n, i) {
  var o;
  if (i !== "tenant")
    return (o = n.choices) == null ? void 0 : o[i === "role" ? "roles" : i === "organization" ? "organizations" : "members"];
}
function v2({ host: n }) {
  const i = x.useMemo(() => pS(n.locale), [n.locale]), [o, r] = x.useState({ loading: !0, items: [] }), [c, d] = x.useState(0), [f, p] = x.useState(0), [h, y] = x.useState([void 0]), [b, v] = x.useState(20), [S, w] = x.useState(""), [_, E] = x.useState("all"), [R, T] = x.useState("all"), [D, O] = x.useState(!1), [z, A] = x.useState(), [U, I] = x.useState(), [G, Z] = x.useState(), [le, ie] = x.useState(), [oe, fe] = x.useState(""), [me, ye] = x.useState(n.openTopups || n.initialTab === "topups" ? "topups" : "policies"), [F, te] = x.useState({ loading: !1, items: [], total: 0 }), [J, de] = x.useState(1), [ne, _e] = x.useState(20), [je, ke] = x.useState(""), [j, Y] = x.useState(0), [$, ee] = x.useState(!1), [ue, he] = x.useState({ scopeType: "user", subjectId: "", targetPeriod: (/* @__PURE__ */ new Date()).toISOString().slice(0, 7), requestedDeltaUnits: "500", reason: "" }), [W, ae] = x.useState(!1), se = x.useRef(null), Se = x.useRef(null), Ce = x.useRef(null), K = n.hasCapability(pp.policyManage), xe = n.hasCapability(pp.creditAdjust);
  x.useEffect(() => {
    if (!K) return;
    const k = new AbortController();
    return r((ce) => ({ ...ce, loading: !0, error: void 0 })), QM(n, h[f], k.signal, b).then(
      (ce) => r({ loading: !1, items: ce.items, nextCursor: ce.nextCursor }),
      (ce) => {
        k.signal.aborted || r((He) => ({ ...He, loading: !1, error: bs(ce) }));
      }
    ), () => k.abort();
  }, [c, K, n, h, f, b]), x.useEffect(() => {
    if (!K || me !== "topups") return;
    const k = new AbortController();
    return te((ce) => ({ ...ce, loading: !0, error: void 0 })), JM(n, { page: J, pageSize: ne, status: je || void 0, scope: "tenant" }, k.signal).then(
      (ce) => te({ loading: !1, items: ce.items, total: ce.total }),
      (ce) => {
        k.signal.aborted || te((He) => ({ ...He, loading: !1, error: ce instanceof Error ? ce.message : String(ce) }));
      }
    ), () => k.abort();
  }, [me, K, n, J, ne, je, j]);
  async function ge(k) {
    k.preventDefault();
    const ce = Number(ue.requestedDeltaUnits);
    if (!Number.isSafeInteger(ce) || ce <= 0 || !ue.reason.trim()) {
      ie("请填写大于 0 的追加额度和申请原因");
      return;
    }
    ae(!0), ie(void 0);
    try {
      await WM(n, {
        scopeType: ue.scopeType,
        subjectId: ue.subjectId.trim(),
        targetPeriod: ue.targetPeriod.trim(),
        requestedDeltaUnits: ce,
        reason: ue.reason.trim()
      }), ee(!1), he((He) => ({ ...He, subjectId: "", reason: "" })), fe("追加额度申请已提交"), Y((He) => He + 1);
    } catch (He) {
      ie(He instanceof Dt && He.status === 422 ? "该对象没有启用的月度预算策略，请先在预算策略中设置。" : "提交失败，请检查申请对象、周期和额度。");
    } finally {
      ae(!1);
    }
  }
  const [Ae, Nt] = x.useState(/* @__PURE__ */ new Map());
  x.useEffect(() => {
    const k = new AbortController();
    Nt(/* @__PURE__ */ new Map());
    const ce = new Set([...o.items, ...F.items].map((He) => He.scopeType));
    for (const He of ce) {
      const nl = cr(n, He);
      nl && nl(k.signal).then((Ol) => {
        k.signal.aborted || Nt((uo) => {
          const Ja = new Map(uo);
          for (const Wa of Ol) Ja.set(He + ":" + Wa.value, Wa.label);
          return Ja;
        });
      }).catch(() => {
      });
    }
    return () => k.abort();
  }, [n, o.items, F.items]);
  const In = x.useMemo(() => {
    const k = S.trim().toLowerCase();
    return o.items.filter(
      (ce) => {
        var He, nl;
        return (_ === "all" || ce.status === _) && (R === "all" || ce.scopeType === R) && (k === "" || ((He = Ae.get(ce.scopeType + ":" + ce.subjectId)) == null ? void 0 : He.toLowerCase().includes(k)) || ce.policyId.toLowerCase().includes(k) || ((nl = ce.subjectId) == null ? void 0 : nl.toLowerCase().includes(k)));
      }
    );
  }, [R, S, o.items, _, Ae]);
  async function pn(k) {
    Z(k.policyId), ie(void 0);
    try {
      const ce = k.status === "active" ? "disabled" : "active";
      await Qb(n, { policyId: k.policyId, expectedRevision: k.revision, alertThresholds: k.alertThresholds, baseCreditUnits: k.baseCreditUnits, status: ce }), ba(i.text("policySaved"));
    } catch (ce) {
      ie(bS(i, bs(ce)));
    } finally {
      Z(void 0);
    }
  }
  const [Qt, va] = x.useState(/* @__PURE__ */ new Map()), zt = n.hasCapability("usage.tenant.read");
  x.useEffect(() => {
    if (!zt || !K) return;
    const k = new AbortController();
    return va(/* @__PURE__ */ new Map()), Promise.all(["daily", "monthly"].map((ce) => mp(n, ce, k.signal, "tenant"))).then((ce) => {
      k.signal.aborted || va(new Map(ce.flat().map((He) => [He.matchedPolicyId, He])));
    }).catch(() => {
      k.signal.aborted || ie("本期余额读取失败，请刷新重试。");
    }), () => k.abort();
  }, [n, zt, K, me, c, j]);
  const ya = x.useMemo(() => [
    { accessorKey: "policyId", header: i.locale === "zh-CN" ? "策略名称" : i.text("policyId"), cell: ({ row: k }) => /* @__PURE__ */ g.jsx("code", { children: k.original.policyId }) },
    { id: "scope", header: i.text("scope"), cell: ({ row: k }) => {
      const ce = k.original.scopeType === "tenant" ? "scopeTenant" : k.original.scopeType === "organization" ? "scopeOrgUnit" : k.original.scopeType === "role" ? "scopeRole" : "scopeUser";
      return /* @__PURE__ */ g.jsxs("span", { className: "pu-primary-cell", children: [
        /* @__PURE__ */ g.jsx("strong", { children: i.text(ce) }),
        k.original.subjectId ? /* @__PURE__ */ g.jsx("small", { children: Ae.get(k.original.scopeType + ":" + k.original.subjectId) ?? k.original.subjectId }) : null
      ] });
    } },
    { id: "period", header: i.text("period"), cell: ({ row: k }) => i.text(k.original.period === "daily" ? "periodDaily" : "periodMonthly") },
    { accessorKey: "baseCreditUnits", header: i.text("baseCredits"), cell: ({ row: k }) => /* @__PURE__ */ g.jsxs(g.Fragment, { children: [
      i.number(k.original.baseCreditUnits),
      k.original.alertThresholds && /* @__PURE__ */ g.jsxs("small", { children: [
        " · Webhook ",
        k.original.alertThresholds.split(",").join("% / "),
        "%"
      ] })
    ] }) },
    ...zt ? [{ id: "balance", header: "本期已用 / 剩余（使用率）", cell: ({ row: k }) => {
      const ce = Qt.get(k.original.policyId);
      if (!ce) return "—";
      const He = ce.effectiveCredits > 0 ? Math.round(ce.usedCredits * 100 / ce.effectiveCredits) + "%" : "—";
      return /* @__PURE__ */ g.jsxs("span", { children: [
        i.number(ce.usedCredits),
        " / ",
        i.number(ce.remainingCredits),
        " · ",
        He
      ] });
    } }] : [],
    { id: "status", header: i.text("status"), cell: ({ row: k }) => /* @__PURE__ */ g.jsx(mr, { tone: k.original.status === "active" ? "success" : "neutral", children: i.text(k.original.status === "active" ? "statusActive" : "statusDisabled") }) },
    {
      id: "actions",
      header: i.text("actions"),
      cell: ({ row: k }) => {
        const ce = k.original, He = G === ce.policyId, nl = [
          { key: "edit", label: i.text("editPolicy"), disabled: He, onClick: (Ol) => {
            Se.current = Ol.currentTarget, A(ce);
          } },
          ...xe && ce.status === "active" ? [{ key: "adjust", label: i.text("adjustCredits"), disabled: He, onClick: (Ol) => {
            Ce.current = Ol.currentTarget, I(ce);
          } }] : [],
          { key: "toggle", label: i.text(ce.status === "active" ? "disableAction" : "enableAction"), variant: ce.status === "active" ? "danger" : "default", disabled: He, onClick: () => {
            pn(ce);
          } }
        ];
        return /* @__PURE__ */ g.jsx($M, { moreLabel: i.text("moreActions"), actions: nl });
      }
    }
  ], [xe, i, G, Ae, zt, Qt]), xa = !!S.trim() || _ !== "all" || R !== "all", Za = dg({ data: In, columns: ya, getCoreRowModel: cg() });
  if (!K) return /* @__PURE__ */ g.jsx("main", { className: "pu-page", children: /* @__PURE__ */ g.jsx("div", { className: "pu-state pu-state--denied", role: "alert", children: /* @__PURE__ */ g.jsx("p", { children: i.text("permissionDenied") }) }) });
  function ba(k) {
    fe(k), p(0), y([void 0]), d((ce) => ce + 1);
  }
  return /* @__PURE__ */ g.jsxs("main", { className: "pu-page", children: [
    /* @__PURE__ */ g.jsxs("header", { className: "pu-page-header", children: [
      /* @__PURE__ */ g.jsxs("div", { className: "praxis-title", children: [
        /* @__PURE__ */ g.jsx("h1", { children: rr(n) }),
        /* @__PURE__ */ g.jsx("praxis-tip", { label: i.text("policyTitle"), text: i.text("policyDescription") })
      ] }),
      /* @__PURE__ */ g.jsx("div", { style: { display: "flex", gap: "8px", alignItems: "center" }, children: me === "policies" ? /* @__PURE__ */ g.jsxs(Be, { ref: se, variant: "primary", onClick: () => O(!0), children: [
        /* @__PURE__ */ g.jsx(R0, { "aria-hidden": "true", size: 16 }),
        i.text("createPolicy")
      ] }) : /* @__PURE__ */ g.jsxs(Be, { variant: "primary", onClick: () => ee((k) => !k), children: [
        /* @__PURE__ */ g.jsx(R0, { "aria-hidden": "true", size: 16 }),
        "发起追加申请"
      ] }) })
    ] }),
    /* @__PURE__ */ g.jsx(Gb, { host: n, current: me, select: (k) => {
      var ce;
      k === "policies" || k === "topups" ? (ye(k), fe(""), ie(void 0)) : (ce = n.openModelPage) == null || ce.call(n, "/usage/tenant", k);
    } }),
    me === "policies" && /* @__PURE__ */ g.jsx("p", { className: "pu-budget-note", children: "每日和每月额度分别校验。个人策略优先，多角色取基础额度最高的一项。企业和部门共享预算同时生效，任一适用账户耗尽即暂停调用。" }),
    oe ? /* @__PURE__ */ g.jsx("div", { className: "pu-notice", role: "status", children: oe }) : null,
    le ? /* @__PURE__ */ g.jsx("div", { className: "pu-inline-error", role: "alert", children: le }) : null,
    me === "topups" ? /* @__PURE__ */ g.jsxs("section", { className: "pu-workspace", "aria-label": "追加额度审批", children: [
      $ ? /* @__PURE__ */ g.jsxs("form", { className: "pu-form", onSubmit: ge, style: { padding: "12px", marginBottom: "12px", border: "1px solid var(--border, #e2e8f0)", borderRadius: "8px" }, children: [
        /* @__PURE__ */ g.jsxs("div", { className: "pu-form-grid", children: [
          /* @__PURE__ */ g.jsxs("label", { children: [
            i.text("scope"),
            /* @__PURE__ */ g.jsx(sn, { value: ue.scopeType, onChange: (k) => he({ ...ue, scopeType: k.target.value, subjectId: "" }), options: [{ value: "user", label: i.text("scopeUser") }, { value: "organization", label: i.text("scopeOrgUnit") }, { value: "role", label: i.text("scopeRole") }, { value: "tenant", label: i.text("scopeTenant") }] })
          ] }),
          ue.scopeType !== "tenant" && /* @__PURE__ */ g.jsxs("label", { children: [
            i.text("subjectId"),
            cr(n, ue.scopeType) ? /* @__PURE__ */ g.jsx("praxis-choice", { config: { label: i.text("subjectId"), value: ue.subjectId, load: cr(n, ue.scopeType), onPick: (k) => he({ ...ue, subjectId: k }) } }) : /* @__PURE__ */ g.jsx(Pt, { value: ue.subjectId, onChange: (k) => he({ ...ue, subjectId: k.target.value }) })
          ] }, ue.scopeType),
          /* @__PURE__ */ g.jsxs("label", { children: [
            "目标周期",
            /* @__PURE__ */ g.jsx(Pt, { type: "month", required: !0, value: ue.targetPeriod, onChange: (k) => he({ ...ue, targetPeriod: k.target.value }), placeholder: "2026-12" })
          ] }),
          /* @__PURE__ */ g.jsxs("label", { children: [
            "追加额度",
            /* @__PURE__ */ g.jsx(Pt, { inputMode: "numeric", value: ue.requestedDeltaUnits, onChange: (k) => he({ ...ue, requestedDeltaUnits: k.target.value }) })
          ] })
        ] }),
        /* @__PURE__ */ g.jsxs("label", { children: [
          "申请原因",
          /* @__PURE__ */ g.jsx(Pt, { value: ue.reason, onChange: (k) => he({ ...ue, reason: k.target.value }), placeholder: "请说明业务用途与周期需求" })
        ] }),
        /* @__PURE__ */ g.jsxs("div", { className: "pu-modal-actions", children: [
          /* @__PURE__ */ g.jsx(Be, { type: "button", onClick: () => ee(!1), disabled: W, children: i.text("cancel") }),
          /* @__PURE__ */ g.jsx(Be, { variant: "primary", type: "submit", disabled: W, children: "提交申请" })
        ] })
      ] }) : null,
      /* @__PURE__ */ g.jsxs("div", { className: "pu-policy-toolbar", children: [
        /* @__PURE__ */ g.jsx(sn, { "aria-label": "审批状态", value: je, onChange: (k) => {
          ke(k.target.value), de(1);
        }, options: [{ value: "", label: "全部状态" }, { value: "pending", label: "待审批" }, { value: "approved", label: "已通过" }, { value: "rejected", label: "已驳回" }] }),
        /* @__PURE__ */ g.jsxs(Be, { onClick: () => Y((k) => k + 1), disabled: F.loading, children: [
          /* @__PURE__ */ g.jsx(T0, { "aria-hidden": "true", size: 15 }),
          i.text("refresh")
        ] })
      ] }),
      /* @__PURE__ */ g.jsx("div", { className: "pu-table-boundary", "aria-busy": F.loading, children: /* @__PURE__ */ g.jsxs("table", { className: "pu-table", children: [
        /* @__PURE__ */ g.jsx("thead", { children: /* @__PURE__ */ g.jsxs("tr", { children: [
          /* @__PURE__ */ g.jsx("th", { children: "申请 ID" }),
          /* @__PURE__ */ g.jsx("th", { children: "范围 / 对象" }),
          /* @__PURE__ */ g.jsx("th", { children: "周期" }),
          /* @__PURE__ */ g.jsx("th", { children: "追加额度" }),
          zt && /* @__PURE__ */ g.jsx("th", { children: "本期已用 / 剩余" }),
          /* @__PURE__ */ g.jsx("th", { children: "原因" }),
          /* @__PURE__ */ g.jsx("th", { children: "状态" }),
          /* @__PURE__ */ g.jsx("th", { children: "操作" })
        ] }) }),
        /* @__PURE__ */ g.jsxs("tbody", { children: [
          F.error ? /* @__PURE__ */ g.jsx("tr", { children: /* @__PURE__ */ g.jsx("td", { colSpan: zt ? 8 : 7, children: /* @__PURE__ */ g.jsx("div", { className: "pu-state pu-state--error", children: F.error }) }) }) : null,
          !F.loading && !F.error && F.items.length === 0 ? /* @__PURE__ */ g.jsx("tr", { children: /* @__PURE__ */ g.jsx("td", { colSpan: zt ? 8 : 7, children: /* @__PURE__ */ g.jsx("div", { className: "pu-state pu-state--empty", children: "暂无追加额度申请" }) }) }) : null,
          F.items.map((k) => /* @__PURE__ */ g.jsxs("tr", { children: [
            /* @__PURE__ */ g.jsx("td", { children: /* @__PURE__ */ g.jsx("code", { children: k.requestId }) }),
            /* @__PURE__ */ g.jsxs("td", { children: [
              /* @__PURE__ */ g.jsx("strong", { children: i.text(k.scopeType === "tenant" ? "scopeTenant" : k.scopeType === "role" ? "scopeRole" : k.scopeType === "organization" ? "scopeOrgUnit" : "scopeUser") }),
              k.subjectId ? /* @__PURE__ */ g.jsxs("small", { children: [
                " / ",
                Ae.get(k.scopeType + ":" + k.subjectId) ?? k.subjectId
              ] }) : null
            ] }),
            /* @__PURE__ */ g.jsx("td", { children: k.targetPeriod }),
            /* @__PURE__ */ g.jsxs("td", { children: [
              "+",
              i.number(k.requestedDeltaUnits)
            ] }),
            zt && /* @__PURE__ */ g.jsx("td", { children: (() => {
              const ce = Qt.get(k.policyId ?? "");
              return ce ? i.number(ce.usedCredits) + " / " + i.number(ce.remainingCredits) : "—";
            })() }),
            /* @__PURE__ */ g.jsx("td", { children: k.reason }),
            /* @__PURE__ */ g.jsx("td", { children: /* @__PURE__ */ g.jsx(mr, { tone: k.status === "approved" ? "success" : k.status === "rejected" ? "danger" : "neutral", children: { approved: "已通过", pending: "待审批", rejected: "已拒绝" }[k.status] ?? k.status }) }),
            /* @__PURE__ */ g.jsx("td", { children: k.status === "pending" ? /* @__PURE__ */ g.jsx("a", { href: "#company/approvals", children: "前往审批中心" }) : /* @__PURE__ */ g.jsx("span", { children: k.reviewerId || "-" }) })
          ] }, k.requestId))
        ] })
      ] }) }),
      /* @__PURE__ */ g.jsxs("footer", { className: "pu-pagination", children: [
        /* @__PURE__ */ g.jsxs("span", { children: [
          "共 ",
          F.total,
          " 条 · 第 ",
          J,
          " 页"
        ] }),
        /* @__PURE__ */ g.jsxs("div", { className: "pu-pagination__controls", children: [
          /* @__PURE__ */ g.jsxs("label", { children: [
            /* @__PURE__ */ g.jsx("span", { children: i.text("rowsPerPage") }),
            /* @__PURE__ */ g.jsx(sn, { "aria-label": i.text("rowsPerPage"), value: ne, onChange: (k) => {
              _e(Number(k.target.value)), de(1);
            }, options: [{ value: 10, label: "10" }, { value: 20, label: "20" }, { value: 50, label: "50" }] })
          ] }),
          /* @__PURE__ */ g.jsx(Be, { disabled: J <= 1 || F.loading, onClick: () => de((k) => Math.max(1, k - 1)), children: i.text("previous") }),
          /* @__PURE__ */ g.jsx(Be, { disabled: J * ne >= F.total || F.loading, onClick: () => de((k) => k + 1), children: i.text("next") })
        ] })
      ] })
    ] }) : /* @__PURE__ */ g.jsxs("section", { className: "pu-workspace", "aria-label": i.text("policyTitle"), children: [
      /* @__PURE__ */ g.jsxs("div", { className: "pu-policy-toolbar", children: [
        /* @__PURE__ */ g.jsxs("label", { children: [
          /* @__PURE__ */ g.jsx("span", { className: "pu-sr-only", children: i.text("searchPolicies") }),
          /* @__PURE__ */ g.jsx(Pt, { value: S, onChange: (k) => w(k.target.value), placeholder: i.text("searchThisPage"), type: "search" })
        ] }),
        /* @__PURE__ */ g.jsx(
          sn,
          {
            "aria-label": i.text("status"),
            value: _,
            onChange: (k) => E(k.target.value),
            options: [
              { value: "all", label: i.text("allStatuses") },
              { value: "active", label: i.text("statusActive") },
              { value: "disabled", label: i.text("statusDisabled") }
            ]
          }
        ),
        /* @__PURE__ */ g.jsx(
          sn,
          {
            "aria-label": i.text("scope"),
            value: R,
            onChange: (k) => T(k.target.value),
            options: [
              { value: "all", label: i.text("allScopes") },
              { value: "tenant", label: i.text("scopeTenant") },
              { value: "organization", label: i.text("scopeOrgUnit") },
              { value: "role", label: i.text("scopeRole") },
              { value: "user", label: i.text("scopeUser") }
            ]
          }
        ),
        xa && /* @__PURE__ */ g.jsx(Be, { variant: "ghost", onClick: () => {
          w(""), E("all"), T("all");
        }, children: i.text("filterReset") }),
        /* @__PURE__ */ g.jsxs(Be, { onClick: () => d((k) => k + 1), disabled: o.loading, children: [
          /* @__PURE__ */ g.jsx(T0, { "aria-hidden": "true", size: 15 }),
          i.text("refresh")
        ] })
      ] }),
      /* @__PURE__ */ g.jsxs("div", { className: "pu-table-boundary", "data-praxis-records": !0, "aria-busy": o.loading, children: [
        /* @__PURE__ */ g.jsxs("table", { className: "pu-table", children: [
          /* @__PURE__ */ g.jsx("thead", { children: Za.getHeaderGroups().map((k) => /* @__PURE__ */ g.jsx("tr", { children: k.headers.map((ce) => /* @__PURE__ */ g.jsx("th", { children: vs(ce.column.columnDef.header, ce.getContext()) }, ce.id)) }, k.id)) }),
          /* @__PURE__ */ g.jsxs("tbody", { children: [
            o.error && o.items.length === 0 ? /* @__PURE__ */ g.jsx("tr", { children: /* @__PURE__ */ g.jsx("td", { colSpan: ya.length, children: /* @__PURE__ */ g.jsxs("div", { className: "pu-state pu-state--error", role: "alert", children: [
              /* @__PURE__ */ g.jsx("p", { children: i.text("policyLoadFailed") }),
              /* @__PURE__ */ g.jsx(Be, { onClick: () => d((k) => k + 1), children: i.text("retry") })
            ] }) }) }) : null,
            !o.loading && !o.error && In.length === 0 ? /* @__PURE__ */ g.jsx("tr", { children: /* @__PURE__ */ g.jsx("td", { colSpan: ya.length, children: /* @__PURE__ */ g.jsx("div", { className: "pu-state pu-state--empty", children: /* @__PURE__ */ g.jsx("p", { children: i.text(xa ? "noMatch" : "emptyPolicies") }) }) }) }) : null,
            Za.getRowModel().rows.map((k) => /* @__PURE__ */ g.jsx("tr", { children: k.getVisibleCells().map((ce) => /* @__PURE__ */ g.jsx("td", { "data-label": typeof ce.column.columnDef.header == "string" ? ce.column.columnDef.header : void 0, children: vs(ce.column.columnDef.cell, ce.getContext()) }, ce.id)) }, k.id))
          ] })
        ] }),
        o.loading ? /* @__PURE__ */ g.jsx("div", { className: "pu-table-loading", role: "status", children: i.text("loading") }) : null
      ] }),
      (o.items.length > 0 || f > 0) && /* @__PURE__ */ g.jsxs("footer", { className: "pu-pagination", children: [
        /* @__PURE__ */ g.jsx("span", { children: i.text("pageNumber", { page: f + 1 }) }),
        /* @__PURE__ */ g.jsxs("div", { className: "pu-pagination__controls", children: [
          /* @__PURE__ */ g.jsxs("label", { children: [
            /* @__PURE__ */ g.jsx("span", { children: i.text("rowsPerPage") }),
            /* @__PURE__ */ g.jsx(sn, { "aria-label": i.text("rowsPerPage"), value: b, onChange: (k) => {
              v(Number(k.target.value)), p(0), y([void 0]);
            }, options: [{ value: 10, label: "10" }, { value: 20, label: "20" }, { value: 50, label: "50" }, { value: 100, label: "100" }] })
          ] }),
          /* @__PURE__ */ g.jsx(Be, { disabled: f === 0 || o.loading, onClick: () => p((k) => Math.max(0, k - 1)), children: i.text("previous") }),
          /* @__PURE__ */ g.jsx(Be, { disabled: !o.nextCursor || o.loading, onClick: () => {
            if (!o.nextCursor) return;
            const k = f + 1;
            y((ce) => {
              const He = ce.slice(0, k);
              return He[k] = o.nextCursor, He;
            }), p(k);
          }, children: i.text("next") })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ g.jsx(I0, { open: D, onOpenChange: O, host: n, t: i, restoreFocusRef: se, onComplete: () => ba(i.text("policySaved")) }),
    /* @__PURE__ */ g.jsx(I0, { open: !!z, onOpenChange: (k) => {
      k || A(void 0);
    }, host: n, t: i, policy: z, restoreFocusRef: Se, onComplete: () => ba(i.text("policySaved")) }),
    /* @__PURE__ */ g.jsx(y2, { open: !!U, onOpenChange: (k) => {
      k || I(void 0);
    }, host: n, t: i, policy: U, restoreFocusRef: Ce, onComplete: () => ba(i.text("adjustmentSaved")) })
  ] });
}
function I0({ open: n, onOpenChange: i, host: o, t: r, policy: c, restoreFocusRef: d, onComplete: f }) {
  var z;
  const [p, h] = x.useState({ policyId: "", scopeType: "tenant", subjectId: "", period: "monthly", baseCreditUnits: 0 }), [y, b] = x.useState("active"), [v, S] = x.useState({}), [w, _] = x.useState(), [E, R] = x.useState(!1), T = x.useRef(null);
  x.useEffect(() => {
    n && (h(c ? { policyId: c.policyId, scopeType: c.scopeType, subjectId: c.subjectId ?? "", period: c.period, alertThresholds: c.alertThresholds, baseCreditUnits: c.baseCreditUnits } : { policyId: "", scopeType: "tenant", subjectId: "", period: "monthly", baseCreditUnits: 0 }), b((c == null ? void 0 : c.status) ?? "active"), S({}), _(void 0), R(!1));
  }, [n, c]);
  async function D(A) {
    A.preventDefault();
    const U = b2(p, r);
    if (S(U), Object.keys(U).length > 0) {
      queueMicrotask(() => {
        var I;
        return (I = T.current) == null ? void 0 : I.focus();
      });
      return;
    }
    R(!0), _(void 0);
    try {
      c ? await Qb(o, { policyId: c.policyId, expectedRevision: c.revision, alertThresholds: p.alertThresholds, baseCreditUnits: p.baseCreditUnits, status: y }) : await KM(o, p), i(!1), f();
    } catch (I) {
      _(bs(I));
    } finally {
      R(!1);
    }
  }
  const O = [
    { label: "企业默认月额度 (500万)", policyId: "quota-tenant-monthly", scopeType: "tenant", period: "monthly", baseCreditUnits: 5e6 },
    { label: "研发成员月额度 (50万)", policyId: "quota-dev-monthly", scopeType: "role", period: "monthly", baseCreditUnits: 5e5 },
    { label: "高级工程师月额度 (200万)", policyId: "quota-senior-monthly", scopeType: "role", period: "monthly", baseCreditUnits: 2e6 },
    { label: "每日防刷限额 (10万/天)", policyId: "quota-daily-cap", scopeType: "tenant", period: "daily", baseCreditUnits: 1e5 }
  ];
  return /* @__PURE__ */ g.jsx(Pb, { open: n, onOpenChange: (A) => {
    E || i(A);
  }, children: /* @__PURE__ */ g.jsx(Vb, { title: r.text(c ? "editPolicy" : "createPolicy"), description: r.text(c ? "policyEditDescription" : "policyCreateDescription"), closeLabel: r.text("close"), restoreFocusRef: d, children: /* @__PURE__ */ g.jsxs("form", { className: "pu-form", noValidate: !0, onSubmit: D, children: [
    c ? null : /* @__PURE__ */ g.jsxs("label", { children: [
      "额度模板",
      /* @__PURE__ */ g.jsx(
        sn,
        {
          "aria-label": "额度模板",
          disabled: E,
          placeholder: "选择模板或手动填写",
          value: ((z = O.find((A) => A.policyId === p.policyId && A.scopeType === p.scopeType && A.period === p.period && A.baseCreditUnits === p.baseCreditUnits)) == null ? void 0 : z.policyId) ?? "",
          options: O.map((A) => ({ value: A.policyId, label: A.label })),
          onValueChange: (A) => {
            const U = O.find((I) => I.policyId === A);
            U && h((I) => ({
              ...I,
              policyId: A,
              scopeType: U.scopeType,
              period: U.period,
              subjectId: I.scopeType === U.scopeType ? I.subjectId : "",
              baseCreditUnits: U.baseCreditUnits
            }));
          }
        }
      )
    ] }),
    /* @__PURE__ */ g.jsx(xS, { ref: T, errors: v, failure: w, t: r }),
    /* @__PURE__ */ g.jsxs("label", { children: [
      r.text("policyId"),
      /* @__PURE__ */ g.jsx(Pt, { name: "policyId", "aria-invalid": v.policyId ? !0 : void 0, disabled: !!c, autoFocus: !c, value: p.policyId, onChange: (A) => h({ ...p, policyId: A.target.value }) }),
      v.policyId ? /* @__PURE__ */ g.jsx("small", { className: "pu-field-error", children: v.policyId }) : null
    ] }),
    /* @__PURE__ */ g.jsxs("div", { className: "pu-form-grid", children: [
      /* @__PURE__ */ g.jsxs("label", { children: [
        r.text("scope"),
        /* @__PURE__ */ g.jsx(sn, { disabled: !!c, value: p.scopeType, onChange: (A) => h({ ...p, scopeType: A.target.value, subjectId: "" }), options: [{ value: "tenant", label: r.text("scopeTenant") }, { value: "organization", label: r.text("scopeOrgUnit") }, { value: "role", label: r.text("scopeRole") }, { value: "user", label: r.text("scopeUser") }] })
      ] }),
      /* @__PURE__ */ g.jsxs("label", { children: [
        r.text("period"),
        /* @__PURE__ */ g.jsx(sn, { disabled: !!c, value: p.period, onChange: (A) => h({ ...p, period: A.target.value }), options: [{ value: "daily", label: r.text("periodDaily") }, { value: "monthly", label: r.text("periodMonthly") }] })
      ] })
    ] }),
    p.scopeType !== "tenant" ? /* @__PURE__ */ g.jsxs("label", { children: [
      r.text("subjectId"),
      !c && cr(o, p.scopeType) ? /* @__PURE__ */ g.jsx("praxis-choice", { config: {
        label: r.text("subjectId"),
        value: p.subjectId,
        load: cr(o, p.scopeType),
        onPick: (A) => h({ ...p, subjectId: A })
      } }) : /* @__PURE__ */ g.jsx(Pt, { "aria-invalid": v.subjectId ? !0 : void 0, disabled: !!c, value: p.subjectId, onChange: (A) => h({ ...p, subjectId: A.target.value }) }),
      v.subjectId ? /* @__PURE__ */ g.jsx("small", { className: "pu-field-error", children: v.subjectId }) : null
    ] }, p.scopeType) : null,
    /* @__PURE__ */ g.jsxs("label", { children: [
      r.text("baseCredits"),
      /* @__PURE__ */ g.jsx(Pt, { inputMode: "numeric", "aria-invalid": v.baseCreditUnits ? !0 : void 0, value: p.baseCreditUnits || "", onChange: (A) => h({ ...p, baseCreditUnits: Number(A.target.value) }) }),
      v.baseCreditUnits ? /* @__PURE__ */ g.jsx("small", { className: "pu-field-error", children: v.baseCreditUnits }) : null
    ] }),
    /* @__PURE__ */ g.jsxs("label", { children: [
      r.locale === "zh-CN" ? "额度用到多少时提醒（%）" : "Webhook thresholds (%)",
      /* @__PURE__ */ g.jsx(Pt, { placeholder: "80,100", value: p.alertThresholds ?? "", onChange: (A) => h({ ...p, alertThresholds: A.target.value.replace(/，/g, ",").replace(/ /g, "") }) })
    ] }),
    /* @__PURE__ */ g.jsx("small", { children: r.locale === "zh-CN" ? "例如填写 80,100，额度用到 80% 和 100% 时各提醒一次。每个周期最多设置 8 档，留空关闭。接收地址由运维人员配置。" : "Leave blank to disable. Up to 8 increasing percentages, comma separated. Each fires once per billing period on settlement. The operator configures the destination." }),
    c ? /* @__PURE__ */ g.jsxs("label", { children: [
      r.text("status"),
      /* @__PURE__ */ g.jsx(sn, { value: y, onChange: (A) => b(A.target.value), options: [{ value: "active", label: r.text("statusActive") }, { value: "disabled", label: r.text("statusDisabled") }] })
    ] }) : null,
    /* @__PURE__ */ g.jsxs("div", { className: "pu-modal-actions", children: [
      /* @__PURE__ */ g.jsx(Be, { type: "button", onClick: () => i(!1), disabled: E, children: r.text("cancel") }),
      /* @__PURE__ */ g.jsx(Be, { variant: "primary", type: "submit", disabled: E, children: r.text(E ? "submitting" : c ? "save" : "create") })
    ] })
  ] }) }) });
}
function y2({ open: n, onOpenChange: i, host: o, t: r, policy: c, restoreFocusRef: d, onComplete: f }) {
  const [p, h] = x.useState(""), [y, b] = x.useState(1), v = /^\d+$/.test(p) ? Number(p) * y : 0, [S, w] = x.useState(""), [_, E] = x.useState(""), [R, T] = x.useState({}), [D, O] = x.useState(), [z, A] = x.useState(!1), U = x.useRef(null);
  x.useEffect(() => {
    n && (h(""), b(1), w(""), E(S2()), T({}), O(void 0), A(!1));
  }, [n]);
  async function I(G) {
    G.preventDefault();
    const Z = {};
    if ((!Number.isSafeInteger(v) || v === 0) && (Z.delta = r.text("nonZeroDelta")), (S.trim() !== S || S.length === 0 || S.length > 256 || /[<>\u0000-\u001f\u007f]/.test(S)) && (Z.reason = r.text("plainTextReason")), T(Z), Object.keys(Z).length > 0) {
      queueMicrotask(() => {
        var le;
        return (le = U.current) == null ? void 0 : le.focus();
      });
      return;
    }
    if (c) {
      A(!0), O(void 0);
      try {
        await ZM(o, { adjustmentId: _, policyId: c.policyId, creditDeltaUnits: v, reason: S }), i(!1), f();
      } catch (le) {
        O(bs(le));
      } finally {
        A(!1);
      }
    }
  }
  return /* @__PURE__ */ g.jsx(Pb, { open: n, onOpenChange: (G) => {
    z || i(G);
  }, children: /* @__PURE__ */ g.jsx(Vb, { title: r.text("adjustCredits"), description: r.text("adjustDescription"), closeLabel: r.text("close"), restoreFocusRef: d, children: /* @__PURE__ */ g.jsxs("form", { className: "pu-form", noValidate: !0, onSubmit: I, children: [
    /* @__PURE__ */ g.jsx("div", { className: "pu-context-row", children: /* @__PURE__ */ g.jsx("code", { children: c == null ? void 0 : c.policyId }) }),
    /* @__PURE__ */ g.jsx(xS, { ref: U, errors: R, failure: D, t: r }),
    /* @__PURE__ */ g.jsxs("fieldset", { className: "pu-delta", disabled: z, children: [
      /* @__PURE__ */ g.jsx("legend", { children: r.text("creditDirection") }),
      /* @__PURE__ */ g.jsx("div", { children: [1, -1].map((G) => /* @__PURE__ */ g.jsxs("label", { children: [
        /* @__PURE__ */ g.jsx("input", { type: "radio", name: "direction", value: G, checked: G === y, onChange: () => b(G) }),
        r.text(G === 1 ? "creditIncrease" : "creditDecrease")
      ] }, G)) })
    ] }),
    /* @__PURE__ */ g.jsxs("label", { children: [
      /* @__PURE__ */ g.jsxs("span", { className: "praxis-title", children: [
        r.text("creditDelta"),
        /* @__PURE__ */ g.jsx("praxis-tip", { label: r.text("creditDelta"), text: r.text("currentPeriodOnly") })
      ] }),
      /* @__PURE__ */ g.jsx(Pt, { autoFocus: !0, inputMode: "numeric", disabled: z, value: p, onChange: (G) => h(G.target.value) }),
      R.delta ? /* @__PURE__ */ g.jsx("small", { className: "pu-field-error", children: R.delta }) : null
    ] }),
    Number.isSafeInteger(v) && v !== 0 && /* @__PURE__ */ g.jsxs("output", { className: "pu-delta-preview", children: [
      r.text("creditChangePreview"),
      " ",
      /* @__PURE__ */ g.jsxs("strong", { children: [
        v > 0 ? "+" : "",
        v
      ] })
    ] }),
    /* @__PURE__ */ g.jsxs("label", { children: [
      r.text("adjustmentReason"),
      /* @__PURE__ */ g.jsx(YM, { rows: 4, "aria-invalid": R.reason ? !0 : void 0, value: S, onChange: (G) => w(G.target.value) }),
      R.reason ? /* @__PURE__ */ g.jsx("small", { className: "pu-field-error", children: R.reason }) : null
    ] }),
    /* @__PURE__ */ g.jsxs("div", { className: "pu-modal-actions", children: [
      /* @__PURE__ */ g.jsx(Be, { type: "button", onClick: () => i(!1), disabled: z, children: r.text("cancel") }),
      /* @__PURE__ */ g.jsx(Be, { variant: "primary", type: "submit", disabled: z, children: r.text(z ? "submitting" : "applyAdjustment") })
    ] })
  ] }) }) });
}
const xS = bl.forwardRef(function({ errors: i, failure: o, t: r }, c) {
  const d = Object.values(i);
  return !o && d.length === 0 ? null : /* @__PURE__ */ g.jsxs("div", { className: "pu-form-errors", role: "alert", tabIndex: -1, ref: c, children: [
    /* @__PURE__ */ g.jsx("strong", { children: r.text("formProblem") }),
    /* @__PURE__ */ g.jsxs("ul", { children: [
      o ? /* @__PURE__ */ g.jsx("li", { children: bS(r, o) }) : null,
      d.map((f) => /* @__PURE__ */ g.jsx("li", { children: f }, f))
    ] })
  ] });
}), x2 = 1e12;
function b2(n, i) {
  const o = {};
  return Jb(n.alertThresholds ?? "") || (o.thresholds = i.locale === "zh-CN" ? "请检查阈值，例如 80,100" : "Check thresholds, e.g. 80,100"), U0.test(n.policyId) || (o.policyId = n.policyId ? i.text("identifierInvalid") : i.text("fieldRequired")), n.scopeType !== "tenant" && !U0.test(n.subjectId) && (o.subjectId = n.subjectId ? i.text("identifierInvalid") : i.text("fieldRequired")), !Number.isSafeInteger(n.baseCreditUnits) || n.baseCreditUnits < 1 ? o.baseCreditUnits = i.text("positiveCredits") : n.baseCreditUnits > x2 && (o.baseCreditUnits = i.text("creditsTooLarge")), o;
}
function S2() {
  const n = new Uint8Array(16);
  return crypto.getRandomValues(n), `adjustment-${Array.from(n, (i) => i.toString(16).padStart(2, "0")).join("")}`;
}
function bs(n) {
  return n instanceof Dt ? n : new Dt(0, "request_failed");
}
function bS(n, i) {
  return i.code === "base_credit_units_too_large" ? n.text("creditsTooLarge") : i.status === 400 ? n.text("invalidPolicyRequest") : i.status === 422 ? n.locale === "zh-CN" ? "组织尚未配置 Webhook 接收地址，请联系部署管理员。" : "Ask the operator to configure the organization webhook." : i.status === 409 ? n.text("conflictMessage") : i.status === 429 ? n.text("rateLimitMessage") : i.status === 401 || i.status === 403 ? n.text("permissionDenied") : i.code === "identity_unavailable" || i.code === "rate_limit_unavailable" ? n.text("identityUnavailable") : n.text("unavailable");
}
const Ss = "praxis-llm-usage-module-v0.2.15";
let Zi = 0;
function SS(n, i, o) {
  if (!(n instanceof HTMLElement)) throw new TypeError("Praxis Usage mount container is invalid");
  if (Fb(i), !i.hasCapability(kb[o])) throw new TypeError("Praxis Usage capability is missing");
  CS(), Zi += 1;
  const r = P0.createRoot(n);
  r.render(/* @__PURE__ */ g.jsx(c2, { host: i, scope: o }));
  let c = !0;
  return {
    unmount() {
      var d;
      c && (c = !1, r.unmount(), Zi -= 1, Zi === 0 && ((d = document.querySelector(`style[data-praxis-module="${Ss}"]`)) == null || d.remove()));
    }
  };
}
function C2(n, i) {
  return SS(n, i, "own");
}
function w2(n, i) {
  return SS(n, i, "tenant");
}
function _2(n, i) {
  if (!(n instanceof HTMLElement)) throw new TypeError("Praxis Usage mount container is invalid");
  if (Fb(i), !i.hasCapability(pp.policyManage)) throw new TypeError("Praxis Usage policy capability is missing");
  CS(), Zi += 1;
  const o = P0.createRoot(n);
  o.render(/* @__PURE__ */ g.jsx(v2, { host: i }));
  let r = !0;
  return {
    unmount() {
      var c;
      r && (r = !1, o.unmount(), Zi -= 1, Zi === 0 && ((c = document.querySelector(`style[data-praxis-module="${Ss}"]`)) == null || c.remove()));
    }
  };
}
function CS() {
  if (document.querySelector(`style[data-praxis-module="${Ss}"]`)) return;
  const n = document.createElement("style");
  n.dataset.praxisModule = Ss, n.textContent = Mw, document.head.append(n);
}
var L0;
(L0 = window.__PRAXIS_CONSOLE_SOURCE_MODULE_REGISTRY_V1__) == null || L0.register({
  moduleKey: "praxis-llm-usage",
  ownerService: "praxis-llm-usage",
  version: "0.2.15",
  exports: { mountPraxisUsageOwnModule: C2, mountPraxisUsageTenantModule: w2, mountPraxisUsagePolicyModule: _2 }
});
export {
  C2 as mountPraxisUsageOwnModule,
  _2 as mountPraxisUsagePolicyModule,
  w2 as mountPraxisUsageTenantModule
};
