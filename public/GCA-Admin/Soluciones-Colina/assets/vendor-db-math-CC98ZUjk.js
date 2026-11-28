import { c as commonjsGlobal, g as getDefaultExportFromCjs } from './vendor-react-core-B6tdP6qn.js';

var dexie$1 = {exports: {}};

/*
 * Dexie.js - a minimalistic wrapper for IndexedDB
 * ===============================================
 *
 * By David Fahlander, david.fahlander@gmail.com
 *
 * Version 4.4.7, Mon Oct 19 2026
 *
 * https://dexie.org
 *
 * Apache License Version 2.0, January 2004, http://www.apache.org/licenses/
 */
var dexie = dexie$1.exports;

var hasRequiredDexie;

function requireDexie () {
	if (hasRequiredDexie) return dexie$1.exports;
	hasRequiredDexie = 1;
	(function (module, exports) {
		(function (global, factory) {
		  module.exports = factory() ;
		})(dexie, (function () {
		  var extendStatics = function(d, b) {
		    extendStatics = Object.setPrototypeOf ||
		        ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
		        function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
		    return extendStatics(d, b);
		  };
		  function __extends(d, b) {
		    if (typeof b !== "function" && b !== null)
		        throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
		    extendStatics(d, b);
		    function __() { this.constructor = d; }
		    d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
		  }
		  var __assign = function() {
		    __assign = Object.assign || function __assign(t) {
		        for (var s, i = 1, n = arguments.length; i < n; i++) {
		            s = arguments[i];
		            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p)) t[p] = s[p];
		        }
		        return t;
		    };
		    return __assign.apply(this, arguments);
		  };
		  function __spreadArray(to, from, pack) {
		    for (var i = 0, l = from.length, ar; i < l; i++) {
		        if (ar || !(i in from)) {
		            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
		            ar[i] = from[i];
		        }
		    }
		    return to.concat(ar || Array.prototype.slice.call(from));
		  }
		  typeof SuppressedError === "function" ? SuppressedError : function (error, suppressed, message) {
		    var e = new Error(message);
		    return e.name = "SuppressedError", e.error = error, e.suppressed = suppressed, e;
		  };

		  var _global = typeof globalThis !== 'undefined'
		      ? globalThis
		      : typeof self !== 'undefined'
		          ? self
		          : typeof window !== 'undefined'
		              ? window
		              : commonjsGlobal;

		  var keys = Object.keys;
		  var isArray = Array.isArray;
		  if (typeof Promise !== 'undefined' && !_global.Promise) {
		      _global.Promise = Promise;
		  }
		  function extend(obj, extension) {
		      if (typeof extension !== 'object')
		          return obj;
		      keys(extension).forEach(function (key) {
		          obj[key] = extension[key];
		      });
		      return obj;
		  }
		  var getProto = Object.getPrototypeOf;
		  var _hasOwn = {}.hasOwnProperty;
		  function hasOwn(obj, prop) {
		      return _hasOwn.call(obj, prop);
		  }
		  function props(proto, extension) {
		      if (typeof extension === 'function')
		          extension = extension(getProto(proto));
		      (typeof Reflect === 'undefined' ? keys : Reflect.ownKeys)(extension).forEach(function (key) {
		          setProp(proto, key, extension[key]);
		      });
		  }
		  var defineProperty = Object.defineProperty;
		  function setProp(obj, prop, functionOrGetSet, options) {
		      defineProperty(obj, prop, extend(functionOrGetSet &&
		          hasOwn(functionOrGetSet, 'get') &&
		          typeof functionOrGetSet.get === 'function'
		          ? {
		              get: functionOrGetSet.get,
		              set: functionOrGetSet.set,
		              configurable: true,
		          }
		          : { value: functionOrGetSet, configurable: true, writable: true }, options));
		  }
		  function derive(Child) {
		      return {
		          from: function (Parent) {
		              Child.prototype = Object.create(Parent.prototype);
		              setProp(Child.prototype, 'constructor', Child);
		              return {
		                  extend: props.bind(null, Child.prototype),
		              };
		          },
		      };
		  }
		  var getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;
		  function getPropertyDescriptor(obj, prop) {
		      var pd = getOwnPropertyDescriptor(obj, prop);
		      var proto;
		      return pd || ((proto = getProto(obj)) && getPropertyDescriptor(proto, prop));
		  }
		  var _slice = [].slice;
		  function slice(args, start, end) {
		      return _slice.call(args, start, end);
		  }
		  function override(origFunc, overridedFactory) {
		      return overridedFactory(origFunc);
		  }
		  function assert(b) {
		      if (!b)
		          throw new Error('Assertion Failed');
		  }
		  function asap$1(fn) {
		      if (_global.setImmediate)
		          setImmediate(fn);
		      else
		          setTimeout(fn, 0);
		  }
		  function arrayToObject(array, extractor) {
		      return array.reduce(function (result, item, i) {
		          var nameAndValue = extractor(item, i);
		          if (nameAndValue)
		              result[nameAndValue[0]] = nameAndValue[1];
		          return result;
		      }, {});
		  }
		  function getByKeyPath(obj, keyPath) {
		      if (typeof keyPath === 'string' && hasOwn(obj, keyPath))
		          return obj[keyPath];
		      if (!keyPath)
		          return obj;
		      if (typeof keyPath !== 'string') {
		          var rv = [];
		          for (var i = 0, l = keyPath.length; i < l; ++i) {
		              var val = getByKeyPath(obj, keyPath[i]);
		              rv.push(val);
		          }
		          return rv;
		      }
		      var period = keyPath.indexOf('.');
		      if (period !== -1) {
		          var innerObj = obj[keyPath.substr(0, period)];
		          return innerObj == null
		              ? undefined
		              : getByKeyPath(innerObj, keyPath.substr(period + 1));
		      }
		      return undefined;
		  }
		  function setByKeyPath(obj, keyPath, value) {
		      if (!obj || keyPath === undefined)
		          return;
		      if ('isFrozen' in Object && Object.isFrozen(obj))
		          return;
		      if (typeof keyPath !== 'string' && 'length' in keyPath) {
		          assert(typeof value !== 'string' && 'length' in value);
		          for (var i = 0, l = keyPath.length; i < l; ++i) {
		              setByKeyPath(obj, keyPath[i], value[i]);
		          }
		      }
		      else {
		          var period = keyPath.indexOf('.');
		          if (period !== -1) {
		              var currentKeyPath = keyPath.substr(0, period);
		              var remainingKeyPath = keyPath.substr(period + 1);
		              if (remainingKeyPath === '')
		                  if (value === undefined) {
		                      if (isArray(obj) && !isNaN(parseInt(currentKeyPath)))
		                          obj.splice(currentKeyPath, 1);
		                      else
		                          delete obj[currentKeyPath];
		                  }
		                  else
		                      obj[currentKeyPath] = value;
		              else {
		                  var innerObj = obj[currentKeyPath];
		                  if (!innerObj || !hasOwn(obj, currentKeyPath)) {
		                      if (value === undefined)
		                          return;
		                      innerObj = obj[currentKeyPath] = {};
		                  }
		                  setByKeyPath(innerObj, remainingKeyPath, value);
		              }
		          }
		          else {
		              if (value === undefined) {
		                  if (isArray(obj) && !isNaN(parseInt(keyPath)))
		                      obj.splice(keyPath, 1);
		                  else
		                      delete obj[keyPath];
		              }
		              else
		                  obj[keyPath] = value;
		          }
		      }
		  }
		  function delByKeyPath(obj, keyPath) {
		      if (typeof keyPath === 'string')
		          setByKeyPath(obj, keyPath, undefined);
		      else if ('length' in keyPath)
		          [].map.call(keyPath, function (kp) {
		              setByKeyPath(obj, kp, undefined);
		          });
		  }
		  function shallowClone(obj) {
		      var rv = {};
		      for (var m in obj) {
		          if (hasOwn(obj, m))
		              rv[m] = obj[m];
		      }
		      return rv;
		  }
		  var concat = [].concat;
		  function flatten(a) {
		      return concat.apply([], a);
		  }
		  var intrinsicTypeNames = 'BigUint64Array,BigInt64Array,Array,Boolean,String,Date,RegExp,Blob,File,FileList,FileSystemFileHandle,FileSystemDirectoryHandle,ArrayBuffer,DataView,Uint8ClampedArray,ImageBitmap,ImageData,Map,Set,CryptoKey'
		      .split(',')
		      .concat(flatten([8, 16, 32, 64].map(function (num) {
		      return ['Int', 'Uint', 'Float'].map(function (t) { return t + num + 'Array'; });
		  })))
		      .filter(function (t) { return _global[t]; });
		  var intrinsicTypes = new Set(intrinsicTypeNames.map(function (t) { return _global[t]; }));
		  function cloneSimpleObjectTree(o) {
		      var rv = {};
		      for (var k in o)
		          if (hasOwn(o, k)) {
		              var v = o[k];
		              rv[k] =
		                  !v || typeof v !== 'object' || intrinsicTypes.has(v.constructor)
		                      ? v
		                      : cloneSimpleObjectTree(v);
		          }
		      return rv;
		  }
		  var circularRefs = null;
		  function deepClone(any) {
		      circularRefs = new WeakMap();
		      var rv = innerDeepClone(any);
		      circularRefs = null;
		      return rv;
		  }
		  function innerDeepClone(x) {
		      if (!x || typeof x !== 'object')
		          return x;
		      var rv = circularRefs.get(x);
		      if (rv)
		          return rv;
		      if (isArray(x)) {
		          rv = [];
		          circularRefs.set(x, rv);
		          for (var i = 0, l = x.length; i < l; ++i) {
		              rv.push(innerDeepClone(x[i]));
		          }
		      }
		      else if (intrinsicTypes.has(x.constructor)) {
		          rv = x;
		      }
		      else {
		          var proto = getProto(x);
		          rv = proto === Object.prototype ? {} : Object.create(proto);
		          circularRefs.set(x, rv);
		          for (var prop in x) {
		              if (hasOwn(x, prop)) {
		                  rv[prop] = innerDeepClone(x[prop]);
		              }
		          }
		      }
		      return rv;
		  }
		  var toString = {}.toString;
		  function toStringTag(o) {
		      return toString.call(o).slice(8, -1);
		  }
		  var iteratorSymbol = typeof Symbol !== 'undefined' ? Symbol.iterator : '@@iterator';
		  var getIteratorOf = typeof iteratorSymbol === 'symbol'
		      ? function (x) {
		          var i;
		          return x != null && (i = x[iteratorSymbol]) && i.apply(x);
		      }
		      : function () {
		          return null;
		      };
		  function delArrayItem(a, x) {
		      var i = a.indexOf(x);
		      if (i >= 0)
		          a.splice(i, 1);
		      return i >= 0;
		  }
		  var NO_CHAR_ARRAY = {};
		  function getArrayOf(arrayLike) {
		      var i, a, x, it;
		      if (arguments.length === 1) {
		          if (isArray(arrayLike))
		              return arrayLike.slice();
		          if (this === NO_CHAR_ARRAY && typeof arrayLike === 'string')
		              return [arrayLike];
		          if ((it = getIteratorOf(arrayLike))) {
		              a = [];
		              while (((x = it.next()), !x.done))
		                  a.push(x.value);
		              return a;
		          }
		          if (arrayLike == null)
		              return [arrayLike];
		          i = arrayLike.length;
		          if (typeof i === 'number') {
		              a = new Array(i);
		              while (i--)
		                  a[i] = arrayLike[i];
		              return a;
		          }
		          return [arrayLike];
		      }
		      i = arguments.length;
		      a = new Array(i);
		      while (i--)
		          a[i] = arguments[i];
		      return a;
		  }
		  var isAsyncFunction = typeof Symbol !== 'undefined'
		      ? function (fn) { return fn[Symbol.toStringTag] === 'AsyncFunction'; }
		      : function () { return false; };

		  var dexieErrorNames = [
		      'Modify',
		      'Bulk',
		      'OpenFailed',
		      'VersionChange',
		      'Schema',
		      'Upgrade',
		      'InvalidTable',
		      'MissingAPI',
		      'NoSuchDatabase',
		      'InvalidArgument',
		      'SubTransaction',
		      'Unsupported',
		      'Internal',
		      'DatabaseClosed',
		      'PrematureCommit',
		      'ForeignAwait',
		  ];
		  var idbDomErrorNames = [
		      'Unknown',
		      'Constraint',
		      'Data',
		      'TransactionInactive',
		      'ReadOnly',
		      'Version',
		      'NotFound',
		      'InvalidState',
		      'InvalidAccess',
		      'Abort',
		      'Timeout',
		      'QuotaExceeded',
		      'Syntax',
		      'DataClone',
		  ];
		  var errorList = dexieErrorNames.concat(idbDomErrorNames);
		  var defaultTexts = {
		      VersionChanged: 'Database version changed by other database connection',
		      DatabaseClosed: 'Database has been closed',
		      Abort: 'Transaction aborted',
		      TransactionInactive: 'Transaction has already completed or failed',
		      MissingAPI: 'IndexedDB API missing. Please visit https://tinyurl.com/y2uuvskb',
		  };
		  function DexieError(name, msg) {
		      this.name = name;
		      this.message = msg;
		  }
		  derive(DexieError)
		      .from(Error)
		      .extend({
		      toString: function () {
		          return this.name + ': ' + this.message;
		      },
		  });
		  function getMultiErrorMessage(msg, failures) {
		      return (msg +
		          '. Errors: ' +
		          Object.keys(failures)
		              .map(function (key) { return failures[key].toString(); })
		              .filter(function (v, i, s) { return s.indexOf(v) === i; })
		              .join('\n'));
		  }
		  function ModifyError(msg, failures, successCount, failedKeys) {
		      this.failures = failures;
		      this.failedKeys = failedKeys;
		      this.successCount = successCount;
		      this.message = getMultiErrorMessage(msg, failures);
		  }
		  derive(ModifyError).from(DexieError);
		  function BulkError(msg, failures) {
		      this.name = 'BulkError';
		      this.failures = Object.keys(failures).map(function (pos) { return failures[pos]; });
		      this.failuresByPos = failures;
		      this.message = getMultiErrorMessage(msg, this.failures);
		  }
		  derive(BulkError).from(DexieError);
		  var errnames = errorList.reduce(function (obj, name) { return ((obj[name] = name + 'Error'), obj); }, {});
		  var BaseException = DexieError;
		  var exceptions = errorList.reduce(function (obj, name) {
		      var fullName = name + 'Error';
		      function DexieError(msgOrInner, inner) {
		          this.name = fullName;
		          if (!msgOrInner) {
		              this.message = defaultTexts[name] || fullName;
		              this.inner = null;
		          }
		          else if (typeof msgOrInner === 'string') {
		              this.message = "".concat(msgOrInner).concat(!inner ? '' : '\n ' + inner);
		              this.inner = inner || null;
		          }
		          else if (typeof msgOrInner === 'object') {
		              this.message = "".concat(msgOrInner.name, " ").concat(msgOrInner.message);
		              this.inner = msgOrInner;
		          }
		      }
		      derive(DexieError).from(BaseException);
		      obj[name] = DexieError;
		      return obj;
		  }, {});
		  exceptions.Syntax = SyntaxError;
		  exceptions.Type = TypeError;
		  exceptions.Range = RangeError;
		  var exceptionMap = idbDomErrorNames.reduce(function (obj, name) {
		      obj[name + 'Error'] = exceptions[name];
		      return obj;
		  }, {});
		  function mapError(domError, message) {
		      if (!domError ||
		          domError instanceof DexieError ||
		          domError instanceof TypeError ||
		          domError instanceof SyntaxError ||
		          !domError.name ||
		          !exceptionMap[domError.name])
		          return domError;
		      var rv = new exceptionMap[domError.name](message || domError.message, domError);
		      if ('stack' in domError) {
		          setProp(rv, 'stack', {
		              get: function () {
		                  return this.inner.stack;
		              },
		          });
		      }
		      return rv;
		  }
		  var fullNameExceptions = errorList.reduce(function (obj, name) {
		      if (['Syntax', 'Type', 'Range'].indexOf(name) === -1)
		          obj[name + 'Error'] = exceptions[name];
		      return obj;
		  }, {});
		  fullNameExceptions.ModifyError = ModifyError;
		  fullNameExceptions.DexieError = DexieError;
		  fullNameExceptions.BulkError = BulkError;

		  function nop() { }
		  function mirror(val) {
		      return val;
		  }
		  function pureFunctionChain(f1, f2) {
		      if (f1 == null || f1 === mirror)
		          return f2;
		      return function (val) {
		          return f2(f1(val));
		      };
		  }
		  function callBoth(on1, on2) {
		      return function () {
		          on1.apply(this, arguments);
		          on2.apply(this, arguments);
		      };
		  }
		  function hookCreatingChain(f1, f2) {
		      if (f1 === nop)
		          return f2;
		      return function () {
		          var res = f1.apply(this, arguments);
		          if (res !== undefined)
		              arguments[0] = res;
		          var onsuccess = this.onsuccess,
		          onerror = this.onerror;
		          this.onsuccess = null;
		          this.onerror = null;
		          var res2 = f2.apply(this, arguments);
		          if (onsuccess)
		              this.onsuccess = this.onsuccess
		                  ? callBoth(onsuccess, this.onsuccess)
		                  : onsuccess;
		          if (onerror)
		              this.onerror = this.onerror ? callBoth(onerror, this.onerror) : onerror;
		          return res2 !== undefined ? res2 : res;
		      };
		  }
		  function hookDeletingChain(f1, f2) {
		      if (f1 === nop)
		          return f2;
		      return function () {
		          f1.apply(this, arguments);
		          var onsuccess = this.onsuccess,
		          onerror = this.onerror;
		          this.onsuccess = this.onerror = null;
		          f2.apply(this, arguments);
		          if (onsuccess)
		              this.onsuccess = this.onsuccess
		                  ? callBoth(onsuccess, this.onsuccess)
		                  : onsuccess;
		          if (onerror)
		              this.onerror = this.onerror ? callBoth(onerror, this.onerror) : onerror;
		      };
		  }
		  function hookUpdatingChain(f1, f2) {
		      if (f1 === nop)
		          return f2;
		      return function () {
		          var res = f1.apply(this, arguments);
		          var modifications = arguments[0];
		          extend(modifications, res);
		          var onsuccess = this.onsuccess,
		          onerror = this.onerror;
		          this.onsuccess = null;
		          this.onerror = null;
		          var res2 = f2.apply(this, arguments);
		          if (onsuccess)
		              this.onsuccess = this.onsuccess
		                  ? callBoth(onsuccess, this.onsuccess)
		                  : onsuccess;
		          if (onerror)
		              this.onerror = this.onerror ? callBoth(onerror, this.onerror) : onerror;
		          return res === undefined
		              ? res2 === undefined
		                  ? undefined
		                  : res2
		              : extend(res, res2);
		      };
		  }
		  function reverseStoppableEventChain(f1, f2) {
		      if (f1 === nop)
		          return f2;
		      return function () {
		          if (f2.apply(this, arguments) === false)
		              return false;
		          return f1.apply(this, arguments);
		      };
		  }
		  function promisableChain(f1, f2) {
		      if (f1 === nop)
		          return f2;
		      return function () {
		          var res = f1.apply(this, arguments);
		          if (res && typeof res.then === 'function') {
		              var thiz = this, i = arguments.length, args = new Array(i);
		              while (i--)
		                  args[i] = arguments[i];
		              return res.then(function () {
		                  return f2.apply(thiz, args);
		              });
		          }
		          return f2.apply(this, arguments);
		      };
		  }

		  var debug = typeof location !== 'undefined' &&
		      /^(http|https):\/\/(localhost|127\.0\.0\.1)/.test(location.href);
		  function setDebug(value, filter) {
		      debug = value;
		  }

		  var INTERNAL = {};
		  var ZONE_ECHO_LIMIT = 100, _a$1 = typeof Promise === 'undefined'
		      ? []
		      : (function () {
		          var globalP = Promise.resolve();
		          if (typeof crypto === 'undefined' || !crypto.subtle)
		              return [globalP, getProto(globalP), globalP];
		          var nativeP = crypto.subtle.digest('SHA-512', new Uint8Array([0]));
		          return [nativeP, getProto(nativeP), globalP];
		      })(), resolvedNativePromise = _a$1[0], nativePromiseProto = _a$1[1], resolvedGlobalPromise = _a$1[2], nativePromiseThen = nativePromiseProto && nativePromiseProto.then;
		  var NativePromise = resolvedNativePromise && resolvedNativePromise.constructor;
		  var patchGlobalPromise = !!resolvedGlobalPromise;
		  function schedulePhysicalTick() {
		      queueMicrotask(physicalTick);
		  }
		  var asap = function (callback, args) {
		      microtickQueue.push([callback, args]);
		      if (needsNewPhysicalTick) {
		          schedulePhysicalTick();
		          needsNewPhysicalTick = false;
		      }
		  };
		  var isOutsideMicroTick = true,
		  needsNewPhysicalTick = true,
		  unhandledErrors = [],
		  rejectingErrors = [],
		  rejectionMapper = mirror;
		  var globalPSD = {
		      id: 'global',
		      global: true,
		      ref: 0,
		      unhandleds: [],
		      onunhandled: nop,
		      pgp: false,
		      env: {},
		      finalize: nop,
		  };
		  var PSD = globalPSD;
		  var microtickQueue = [];
		  var numScheduledCalls = 0;
		  var tickFinalizers = [];
		  function DexiePromise(fn) {
		      if (typeof this !== 'object')
		          throw new TypeError('Promises must be constructed via new');
		      this._listeners = [];
		      this._lib = false;
		      var psd = (this._PSD = PSD);
		      if (typeof fn !== 'function') {
		          if (fn !== INTERNAL)
		              throw new TypeError('Not a function');
		          this._state = arguments[1];
		          this._value = arguments[2];
		          if (this._state === false)
		              handleRejection(this, this._value);
		          return;
		      }
		      this._state = null;
		      this._value = null;
		      ++psd.ref;
		      executePromiseTask(this, fn);
		  }
		  var thenProp = {
		      get: function () {
		          var psd = PSD, microTaskId = totalEchoes;
		          function then(onFulfilled, onRejected) {
		              var _this = this;
		              var possibleAwait = !psd.global && (psd !== PSD || microTaskId !== totalEchoes);
		              var cleanup = possibleAwait && !decrementExpectedAwaits();
		              var rv = new DexiePromise(function (resolve, reject) {
		                  propagateToListener(_this, new Listener(nativeAwaitCompatibleWrap(onFulfilled, psd, possibleAwait, cleanup), nativeAwaitCompatibleWrap(onRejected, psd, possibleAwait, cleanup), resolve, reject, psd));
		              });
		              if (this._consoleTask)
		                  rv._consoleTask = this._consoleTask;
		              return rv;
		          }
		          then.prototype = INTERNAL;
		          return then;
		      },
		      set: function (value) {
		          setProp(this, 'then', value && value.prototype === INTERNAL
		              ? thenProp
		              : {
		                  get: function () {
		                      return value;
		                  },
		                  set: thenProp.set,
		              });
		      },
		  };
		  props(DexiePromise.prototype, {
		      then: thenProp,
		      _then: function (onFulfilled, onRejected) {
		          propagateToListener(this, new Listener(null, null, onFulfilled, onRejected, PSD));
		      },
		      catch: function (onRejected) {
		          if (arguments.length === 1)
		              return this.then(null, onRejected);
		          var type = arguments[0], handler = arguments[1];
		          return typeof type === 'function'
		              ? this.then(null, function (err) {
		                  return err instanceof type ? handler(err) : PromiseReject(err);
		              })
		              : this.then(null, function (err) {
		                  return err && err.name === type ? handler(err) : PromiseReject(err);
		              });
		      },
		      finally: function (onFinally) {
		          return this.then(function (value) {
		              return DexiePromise.resolve(onFinally()).then(function () { return value; });
		          }, function (err) {
		              return DexiePromise.resolve(onFinally()).then(function () { return PromiseReject(err); });
		          });
		      },
		      timeout: function (ms, msg) {
		          var _this = this;
		          return ms < Infinity
		              ? new DexiePromise(function (resolve, reject) {
		                  var handle = setTimeout(function () { return reject(new exceptions.Timeout(msg)); }, ms);
		                  _this.then(resolve, reject).finally(clearTimeout.bind(null, handle));
		              })
		              : this;
		      },
		  });
		  if (typeof Symbol !== 'undefined' && Symbol.toStringTag)
		      setProp(DexiePromise.prototype, Symbol.toStringTag, 'Dexie.Promise');
		  globalPSD.env = snapShot();
		  function Listener(onFulfilled, onRejected, resolve, reject, zone) {
		      this.onFulfilled = typeof onFulfilled === 'function' ? onFulfilled : null;
		      this.onRejected = typeof onRejected === 'function' ? onRejected : null;
		      this.resolve = resolve;
		      this.reject = reject;
		      this.psd = zone;
		  }
		  props(DexiePromise, {
		      all: function () {
		          var values = getArrayOf
		              .apply(null, arguments)
		              .map(onPossibleParallellAsync);
		          return new DexiePromise(function (resolve, reject) {
		              if (values.length === 0)
		                  resolve([]);
		              var remaining = values.length;
		              values.forEach(function (a, i) {
		                  return DexiePromise.resolve(a).then(function (x) {
		                      values[i] = x;
		                      if (!--remaining)
		                          resolve(values);
		                  }, reject);
		              });
		          });
		      },
		      resolve: function (value) {
		          if (value instanceof DexiePromise)
		              return value;
		          if (value && typeof value.then === 'function')
		              return new DexiePromise(function (resolve, reject) {
		                  value.then(resolve, reject);
		              });
		          var rv = new DexiePromise(INTERNAL, true, value);
		          return rv;
		      },
		      reject: PromiseReject,
		      race: function () {
		          var values = getArrayOf
		              .apply(null, arguments)
		              .map(onPossibleParallellAsync);
		          return new DexiePromise(function (resolve, reject) {
		              values.map(function (value) { return DexiePromise.resolve(value).then(resolve, reject); });
		          });
		      },
		      PSD: {
		          get: function () { return PSD; },
		          set: function (value) { return (PSD = value); },
		      },
		      totalEchoes: { get: function () { return totalEchoes; } },
		      newPSD: newScope,
		      usePSD: usePSD,
		      scheduler: {
		          get: function () { return asap; },
		          set: function (value) {
		              asap = value;
		          },
		      },
		      rejectionMapper: {
		          get: function () { return rejectionMapper; },
		          set: function (value) {
		              rejectionMapper = value;
		          },
		      },
		      follow: function (fn, zoneProps) {
		          return new DexiePromise(function (resolve, reject) {
		              return newScope(function (resolve, reject) {
		                  var psd = PSD;
		                  psd.unhandleds = [];
		                  psd.onunhandled = reject;
		                  psd.finalize = callBoth(function () {
		                      var _this = this;
		                      run_at_end_of_this_or_next_physical_tick(function () {
		                          _this.unhandleds.length === 0
		                              ? resolve()
		                              : reject(_this.unhandleds[0]);
		                      });
		                  }, psd.finalize);
		                  fn();
		              }, zoneProps, resolve, reject);
		          });
		      },
		  });
		  if (NativePromise) {
		      if (NativePromise.allSettled)
		          setProp(DexiePromise, 'allSettled', function () {
		              var possiblePromises = getArrayOf
		                  .apply(null, arguments)
		                  .map(onPossibleParallellAsync);
		              return new DexiePromise(function (resolve) {
		                  if (possiblePromises.length === 0)
		                      resolve([]);
		                  var remaining = possiblePromises.length;
		                  var results = new Array(remaining);
		                  possiblePromises.forEach(function (p, i) {
		                      return DexiePromise.resolve(p)
		                          .then(function (value) { return (results[i] = { status: 'fulfilled', value: value }); }, function (reason) { return (results[i] = { status: 'rejected', reason: reason }); })
		                          .then(function () { return --remaining || resolve(results); });
		                  });
		              });
		          });
		      if (NativePromise.any && typeof AggregateError !== 'undefined')
		          setProp(DexiePromise, 'any', function () {
		              var possiblePromises = getArrayOf
		                  .apply(null, arguments)
		                  .map(onPossibleParallellAsync);
		              return new DexiePromise(function (resolve, reject) {
		                  if (possiblePromises.length === 0)
		                      reject(new AggregateError([]));
		                  var remaining = possiblePromises.length;
		                  var failures = new Array(remaining);
		                  possiblePromises.forEach(function (p, i) {
		                      return DexiePromise.resolve(p).then(function (value) { return resolve(value); }, function (failure) {
		                          failures[i] = failure;
		                          if (!--remaining)
		                              reject(new AggregateError(failures));
		                      });
		                  });
		              });
		          });
		      if (NativePromise.withResolvers)
		          DexiePromise.withResolvers = NativePromise.withResolvers;
		  }
		  function executePromiseTask(promise, fn) {
		      try {
		          fn(function (value) {
		              if (promise._state !== null)
		                  return;
		              if (value === promise)
		                  throw new TypeError('A promise cannot be resolved with itself.');
		              var shouldExecuteTick = promise._lib && beginMicroTickScope();
		              if (value && typeof value.then === 'function') {
		                  executePromiseTask(promise, function (resolve, reject) {
		                      value instanceof DexiePromise
		                          ? value._then(resolve, reject)
		                          : value.then(resolve, reject);
		                  });
		              }
		              else {
		                  promise._state = true;
		                  promise._value = value;
		                  propagateAllListeners(promise);
		              }
		              if (shouldExecuteTick)
		                  endMicroTickScope();
		          }, handleRejection.bind(null, promise));
		      }
		      catch (ex) {
		          handleRejection(promise, ex);
		      }
		  }
		  function handleRejection(promise, reason) {
		      rejectingErrors.push(reason);
		      if (promise._state !== null)
		          return;
		      var shouldExecuteTick = promise._lib && beginMicroTickScope();
		      reason = rejectionMapper(reason);
		      promise._state = false;
		      promise._value = reason;
		      addPossiblyUnhandledError(promise);
		      propagateAllListeners(promise);
		      if (shouldExecuteTick)
		          endMicroTickScope();
		  }
		  function propagateAllListeners(promise) {
		      var listeners = promise._listeners;
		      promise._listeners = [];
		      for (var i = 0, len = listeners.length; i < len; ++i) {
		          propagateToListener(promise, listeners[i]);
		      }
		      var psd = promise._PSD;
		      --psd.ref || psd.finalize();
		      if (numScheduledCalls === 0) {
		          ++numScheduledCalls;
		          asap(function () {
		              if (--numScheduledCalls === 0)
		                  finalizePhysicalTick();
		          }, []);
		      }
		  }
		  function propagateToListener(promise, listener) {
		      if (promise._state === null) {
		          promise._listeners.push(listener);
		          return;
		      }
		      var cb = promise._state ? listener.onFulfilled : listener.onRejected;
		      if (cb === null) {
		          return (promise._state ? listener.resolve : listener.reject)(promise._value);
		      }
		      ++listener.psd.ref;
		      ++numScheduledCalls;
		      asap(callListener, [cb, promise, listener]);
		  }
		  function callListener(cb, promise, listener) {
		      try {
		          var ret, value = promise._value;
		          if (!promise._state && rejectingErrors.length)
		              rejectingErrors = [];
		          ret =
		              debug && promise._consoleTask
		                  ? promise._consoleTask.run(function () { return cb(value); })
		                  : cb(value);
		          if (!promise._state && rejectingErrors.indexOf(value) === -1) {
		              markErrorAsHandled(promise);
		          }
		          listener.resolve(ret);
		      }
		      catch (e) {
		          listener.reject(e);
		      }
		      finally {
		          if (--numScheduledCalls === 0)
		              finalizePhysicalTick();
		          --listener.psd.ref || listener.psd.finalize();
		      }
		  }
		  function physicalTick() {
		      usePSD(globalPSD, function () {
		          beginMicroTickScope() && endMicroTickScope();
		      });
		  }
		  function beginMicroTickScope() {
		      var wasRootExec = isOutsideMicroTick;
		      isOutsideMicroTick = false;
		      needsNewPhysicalTick = false;
		      return wasRootExec;
		  }
		  function endMicroTickScope() {
		      var callbacks, i, l;
		      do {
		          while (microtickQueue.length > 0) {
		              callbacks = microtickQueue;
		              microtickQueue = [];
		              l = callbacks.length;
		              for (i = 0; i < l; ++i) {
		                  var item = callbacks[i];
		                  item[0].apply(null, item[1]);
		              }
		          }
		      } while (microtickQueue.length > 0);
		      isOutsideMicroTick = true;
		      needsNewPhysicalTick = true;
		  }
		  function finalizePhysicalTick() {
		      var unhandledErrs = unhandledErrors;
		      unhandledErrors = [];
		      unhandledErrs.forEach(function (p) {
		          p._PSD.onunhandled.call(null, p._value, p);
		      });
		      var finalizers = tickFinalizers.slice(0);
		      var i = finalizers.length;
		      while (i)
		          finalizers[--i]();
		  }
		  function run_at_end_of_this_or_next_physical_tick(fn) {
		      function finalizer() {
		          fn();
		          tickFinalizers.splice(tickFinalizers.indexOf(finalizer), 1);
		      }
		      tickFinalizers.push(finalizer);
		      ++numScheduledCalls;
		      asap(function () {
		          if (--numScheduledCalls === 0)
		              finalizePhysicalTick();
		      }, []);
		  }
		  function addPossiblyUnhandledError(promise) {
		      if (!unhandledErrors.some(function (p) { return p._value === promise._value; }))
		          unhandledErrors.push(promise);
		  }
		  function markErrorAsHandled(promise) {
		      var i = unhandledErrors.length;
		      while (i)
		          if (unhandledErrors[--i]._value === promise._value) {
		              unhandledErrors.splice(i, 1);
		              return;
		          }
		  }
		  function PromiseReject(reason) {
		      return new DexiePromise(INTERNAL, false, reason);
		  }
		  function wrap(fn, errorCatcher) {
		      var psd = PSD;
		      return function () {
		          var wasRootExec = beginMicroTickScope(), outerScope = PSD;
		          try {
		              switchToZone(psd, true);
		              return fn.apply(this, arguments);
		          }
		          catch (e) {
		              errorCatcher && errorCatcher(e);
		          }
		          finally {
		              switchToZone(outerScope, false);
		              if (wasRootExec)
		                  endMicroTickScope();
		          }
		      };
		  }
		  var task = { awaits: 0, echoes: 0, id: 0 };
		  var taskCounter = 0;
		  var zoneStack = [];
		  var zoneEchoes = 0;
		  var totalEchoes = 0;
		  var zone_id_counter = 0;
		  function newScope(fn, props, a1, a2) {
		      var parent = PSD, psd = Object.create(parent);
		      psd.parent = parent;
		      psd.ref = 0;
		      psd.global = false;
		      psd.id = ++zone_id_counter;
		      globalPSD.env;
		      psd.env = patchGlobalPromise
		          ? {
		              Promise: DexiePromise,
		              PromiseProp: {
		                  value: DexiePromise,
		                  configurable: true,
		                  writable: true,
		              },
		              all: DexiePromise.all,
		              race: DexiePromise.race,
		              allSettled: DexiePromise.allSettled,
		              any: DexiePromise.any,
		              resolve: DexiePromise.resolve,
		              reject: DexiePromise.reject,
		          }
		          : {};
		      if (props)
		          extend(psd, props);
		      ++parent.ref;
		      psd.finalize = function () {
		          --this.parent.ref || this.parent.finalize();
		      };
		      var rv = usePSD(psd, fn, a1, a2);
		      if (psd.ref === 0)
		          psd.finalize();
		      return rv;
		  }
		  function incrementExpectedAwaits() {
		      if (!task.id)
		          task.id = ++taskCounter;
		      ++task.awaits;
		      task.echoes += ZONE_ECHO_LIMIT;
		      return task.id;
		  }
		  function decrementExpectedAwaits() {
		      if (!task.awaits)
		          return false;
		      if (--task.awaits === 0)
		          task.id = 0;
		      task.echoes = task.awaits * ZONE_ECHO_LIMIT;
		      return true;
		  }
		  if (('' + nativePromiseThen).indexOf('[native code]') === -1) {
		      incrementExpectedAwaits = decrementExpectedAwaits = nop;
		  }
		  function onPossibleParallellAsync(possiblePromise) {
		      if (task.echoes &&
		          possiblePromise &&
		          possiblePromise.constructor === NativePromise) {
		          incrementExpectedAwaits();
		          return possiblePromise.then(function (x) {
		              decrementExpectedAwaits();
		              return x;
		          }, function (e) {
		              decrementExpectedAwaits();
		              return rejection(e);
		          });
		      }
		      return possiblePromise;
		  }
		  function zoneEnterEcho(targetZone) {
		      ++totalEchoes;
		      if (!task.echoes || --task.echoes === 0) {
		          task.echoes = task.awaits = task.id = 0;
		      }
		      zoneStack.push(PSD);
		      switchToZone(targetZone, true);
		  }
		  function zoneLeaveEcho() {
		      var zone = zoneStack[zoneStack.length - 1];
		      zoneStack.pop();
		      switchToZone(zone, false);
		  }
		  function switchToZone(targetZone, bEnteringZone) {
		      var currentZone = PSD;
		      if (bEnteringZone
		          ? task.echoes && (!zoneEchoes++ || targetZone !== PSD)
		          : zoneEchoes && (!--zoneEchoes || targetZone !== PSD)) {
		          queueMicrotask(bEnteringZone ? zoneEnterEcho.bind(null, targetZone) : zoneLeaveEcho);
		      }
		      if (targetZone === PSD)
		          return;
		      PSD = targetZone;
		      if (currentZone === globalPSD)
		          globalPSD.env = snapShot();
		      if (patchGlobalPromise) {
		          var GlobalPromise = globalPSD.env.Promise;
		          var targetEnv = targetZone.env;
		          if (currentZone.global || targetZone.global) {
		              Object.defineProperty(_global, 'Promise', targetEnv.PromiseProp);
		              GlobalPromise.all = targetEnv.all;
		              GlobalPromise.race = targetEnv.race;
		              GlobalPromise.resolve = targetEnv.resolve;
		              GlobalPromise.reject = targetEnv.reject;
		              if (targetEnv.allSettled)
		                  GlobalPromise.allSettled = targetEnv.allSettled;
		              if (targetEnv.any)
		                  GlobalPromise.any = targetEnv.any;
		          }
		      }
		  }
		  function snapShot() {
		      var GlobalPromise = _global.Promise;
		      return patchGlobalPromise
		          ? {
		              Promise: GlobalPromise,
		              PromiseProp: Object.getOwnPropertyDescriptor(_global, 'Promise'),
		              all: GlobalPromise.all,
		              race: GlobalPromise.race,
		              allSettled: GlobalPromise.allSettled,
		              any: GlobalPromise.any,
		              resolve: GlobalPromise.resolve,
		              reject: GlobalPromise.reject,
		          }
		          : {};
		  }
		  function usePSD(psd, fn, a1, a2, a3) {
		      var outerScope = PSD;
		      try {
		          switchToZone(psd, true);
		          return fn(a1, a2, a3);
		      }
		      finally {
		          switchToZone(outerScope, false);
		      }
		  }
		  function nativeAwaitCompatibleWrap(fn, zone, possibleAwait, cleanup) {
		      return typeof fn !== 'function'
		          ? fn
		          : function () {
		              var outerZone = PSD;
		              if (possibleAwait)
		                  incrementExpectedAwaits();
		              switchToZone(zone, true);
		              try {
		                  return fn.apply(this, arguments);
		              }
		              finally {
		                  switchToZone(outerZone, false);
		                  if (cleanup)
		                      queueMicrotask(decrementExpectedAwaits);
		              }
		          };
		  }
		  function execInGlobalContext(cb) {
		      if (Promise === NativePromise && task.echoes === 0) {
		          if (zoneEchoes === 0) {
		              cb();
		          }
		          else {
		              enqueueNativeMicroTask(cb);
		          }
		      }
		      else {
		          setTimeout(cb, 0);
		      }
		  }
		  var rejection = DexiePromise.reject;

		  function tempTransaction(db, mode, storeNames, fn) {
		      if (!db.idbdb || (!db._state.openComplete && !PSD.letThrough && !db._vip)) {
		          if (db._state.openComplete) {
		              return rejection(new exceptions.DatabaseClosed(db._state.dbOpenError));
		          }
		          if (!db._state.isBeingOpened) {
		              if (!db._state.autoOpen)
		                  return rejection(new exceptions.DatabaseClosed());
		              db.open().catch(nop);
		          }
		          return db._state.dbReadyPromise.then(function () {
		              return tempTransaction(db, mode, storeNames, fn);
		          });
		      }
		      else {
		          var trans = db._createTransaction(mode, storeNames, db._dbSchema);
		          try {
		              trans.create();
		              db._state.PR1398_maxLoop = 3;
		          }
		          catch (ex) {
		              if (ex.name === errnames.InvalidState &&
		                  db.isOpen() &&
		                  --db._state.PR1398_maxLoop > 0) {
		                  console.warn('Dexie: Need to reopen db');
		                  db.close({ disableAutoOpen: false });
		                  return db.open().then(function () { return tempTransaction(db, mode, storeNames, fn); });
		              }
		              return rejection(ex);
		          }
		          return trans
		              ._promise(mode, function (resolve, reject) {
		              return newScope(function () {
		                  PSD.trans = trans;
		                  return fn(resolve, reject, trans);
		              });
		          })
		              .then(function (result) {
		              if (mode === 'readwrite')
		                  try {
		                      trans.idbtrans.commit();
		                  }
		                  catch (_a) { }
		              return mode === 'readonly'
		                  ? result
		                  : trans._completion.then(function () { return result; });
		          });
		      }
		  }

		  var DEXIE_VERSION = '4.4.7';
		  var maxString = String.fromCharCode(65535);
		  var minKey = -Infinity;
		  var INVALID_KEY_ARGUMENT = 'Invalid key provided. Keys must be of type string, number, Date or Array<string | number | Date>.';
		  var STRING_EXPECTED = 'String expected.';
		  var DEFAULT_MAX_CONNECTIONS = 1000;
		  var DBNAMES_DB = '__dbnames';
		  var READONLY = 'readonly';
		  var READWRITE = 'readwrite';

		  function combine(filter1, filter2) {
		      return filter1
		          ? filter2
		              ? function () {
		                  return (filter1.apply(this, arguments) && filter2.apply(this, arguments));
		              }
		              : filter1
		          : filter2;
		  }

		  var AnyRange = {
		      type: 3 ,
		      lower: -Infinity,
		      lowerOpen: false,
		      upper: [[]],
		      upperOpen: false,
		  };

		  function workaroundForUndefinedPrimKey(keyPath) {
		      return typeof keyPath === 'string' && !/\./.test(keyPath)
		          ? function (obj) {
		              if (obj[keyPath] === undefined && keyPath in obj) {
		                  obj = deepClone(obj);
		                  delete obj[keyPath];
		              }
		              return obj;
		          }
		          : function (obj) { return obj; };
		  }

		  function Entity() {
		      throw exceptions.Type("Entity instances must never be new:ed. Instances are generated by the framework bypassing the constructor.");
		  }

		  function cmp(a, b) {
		      try {
		          var ta = type(a);
		          var tb = type(b);
		          if (ta !== tb) {
		              if (ta === 'Array')
		                  return 1;
		              if (tb === 'Array')
		                  return -1;
		              if (ta === 'binary')
		                  return 1;
		              if (tb === 'binary')
		                  return -1;
		              if (ta === 'string')
		                  return 1;
		              if (tb === 'string')
		                  return -1;
		              if (ta === 'Date')
		                  return 1;
		              if (tb !== 'Date')
		                  return NaN;
		              return -1;
		          }
		          switch (ta) {
		              case 'number':
		              case 'Date':
		              case 'string':
		                  return a > b ? 1 : a < b ? -1 : 0;
		              case 'binary': {
		                  return compareUint8Arrays(getUint8Array(a), getUint8Array(b));
		              }
		              case 'Array':
		                  return compareArrays(a, b);
		          }
		      }
		      catch (_a) { }
		      return NaN;
		  }
		  function compareArrays(a, b) {
		      var al = a.length;
		      var bl = b.length;
		      var l = al < bl ? al : bl;
		      for (var i = 0; i < l; ++i) {
		          var res = cmp(a[i], b[i]);
		          if (res !== 0)
		              return res;
		      }
		      return al === bl ? 0 : al < bl ? -1 : 1;
		  }
		  function compareUint8Arrays(a, b) {
		      var al = a.length;
		      var bl = b.length;
		      var l = al < bl ? al : bl;
		      for (var i = 0; i < l; ++i) {
		          if (a[i] !== b[i])
		              return a[i] < b[i] ? -1 : 1;
		      }
		      return al === bl ? 0 : al < bl ? -1 : 1;
		  }
		  function type(x) {
		      var t = typeof x;
		      if (t !== 'object')
		          return t;
		      if (ArrayBuffer.isView(x))
		          return 'binary';
		      var tsTag = toStringTag(x);
		      return tsTag === 'ArrayBuffer' ? 'binary' : tsTag;
		  }
		  function getUint8Array(a) {
		      if (a instanceof Uint8Array)
		          return a;
		      if (ArrayBuffer.isView(a))
		          return new Uint8Array(a.buffer, a.byteOffset, a.byteLength);
		      return new Uint8Array(a);
		  }

		  function builtInDeletionTrigger(table, keys, res) {
		      var yProps = table.schema.yProps;
		      if (!yProps)
		          return res;
		      if (keys && res.numFailures > 0)
		          keys = keys.filter(function (_, i) { return !res.failures[i]; });
		      return Promise.all(yProps.map(function (_a) {
		          var updatesTable = _a.updatesTable;
		          return keys
		              ? table.db.table(updatesTable).where('k').anyOf(keys).delete()
		              : table.db.table(updatesTable).clear();
		      })).then(function () { return res; });
		  }

		  var PropModification =  (function () {
		      function PropModification(spec) {
		          this['@@propmod'] = spec;
		      }
		      PropModification.prototype.execute = function (value) {
		          var _a;
		          var spec = this['@@propmod'];
		          if (spec.add !== undefined) {
		              var term = spec.add;
		              if (isArray(term)) {
		                  return __spreadArray(__spreadArray([], (isArray(value) ? value : []), true), term).sort();
		              }
		              if (typeof term === 'number')
		                  return (Number(value) || 0) + term;
		              if (typeof term === 'bigint') {
		                  try {
		                      return BigInt(value) + term;
		                  }
		                  catch (_b) {
		                      return BigInt(0) + term;
		                  }
		              }
		              throw new TypeError("Invalid term ".concat(term));
		          }
		          if (spec.remove !== undefined) {
		              var subtrahend_1 = spec.remove;
		              if (isArray(subtrahend_1)) {
		                  return isArray(value)
		                      ? value.filter(function (item) { return !subtrahend_1.includes(item); }).sort()
		                      : [];
		              }
		              if (typeof subtrahend_1 === 'number')
		                  return Number(value) - subtrahend_1;
		              if (typeof subtrahend_1 === 'bigint') {
		                  try {
		                      return BigInt(value) - subtrahend_1;
		                  }
		                  catch (_c) {
		                      return BigInt(0) - subtrahend_1;
		                  }
		              }
		              throw new TypeError("Invalid subtrahend ".concat(subtrahend_1));
		          }
		          var prefixToReplace = (_a = spec.replacePrefix) === null || _a === void 0 ? void 0 : _a[0];
		          if (prefixToReplace &&
		              typeof value === 'string' &&
		              value.startsWith(prefixToReplace)) {
		              return spec.replacePrefix[1] + value.substring(prefixToReplace.length);
		          }
		          return value;
		      };
		      return PropModification;
		  }());

		  function applyUpdateSpec(obj, changes) {
		      var keyPaths = keys(changes);
		      var numKeys = keyPaths.length;
		      var anythingModified = false;
		      for (var i = 0; i < numKeys; ++i) {
		          var keyPath = keyPaths[i];
		          var value = changes[keyPath];
		          var origValue = getByKeyPath(obj, keyPath);
		          if (value instanceof PropModification) {
		              setByKeyPath(obj, keyPath, value.execute(origValue));
		              anythingModified = true;
		          }
		          else if (origValue !== value) {
		              setByKeyPath(obj, keyPath, value);
		              anythingModified = true;
		          }
		      }
		      return anythingModified;
		  }

		  var Table =  (function () {
		      function Table() {
		      }
		      Table.prototype._trans = function (mode, fn, writeLocked) {
		          var trans = this._tx || PSD.trans;
		          var tableName = this.name;
		          var task = debug &&
		              typeof console !== 'undefined' &&
		              console.createTask &&
		              console.createTask("Dexie: ".concat(mode === 'readonly' ? 'read' : 'write', " ").concat(this.name));
		          function checkTableInTransaction(resolve, reject, trans) {
		              if (!trans.schema[tableName])
		                  throw new exceptions.NotFound('Table ' + tableName + ' not part of transaction');
		              return fn(trans.idbtrans, trans);
		          }
		          var wasRootExec = beginMicroTickScope();
		          try {
		              var p = trans && trans.db._novip === this.db._novip
		                  ? trans === PSD.trans
		                      ? trans._promise(mode, checkTableInTransaction, writeLocked)
		                      : newScope(function () {
		                          return trans._promise(mode, checkTableInTransaction, writeLocked);
		                      }, { trans: trans, transless: PSD.transless || PSD })
		                  : tempTransaction(this.db, mode, [this.name], checkTableInTransaction);
		              if (task) {
		                  p._consoleTask = task;
		                  p = p.catch(function (err) {
		                      console.trace(err);
		                      return rejection(err);
		                  });
		              }
		              return p;
		          }
		          finally {
		              if (wasRootExec)
		                  endMicroTickScope();
		          }
		      };
		      Table.prototype.get = function (keyOrCrit, cb) {
		          var _this = this;
		          if (keyOrCrit && keyOrCrit.constructor === Object)
		              return this.where(keyOrCrit).first(cb);
		          if (keyOrCrit == null)
		              return rejection(new exceptions.Type("Invalid argument to Table.get()"));
		          return this._trans('readonly', function (trans) {
		              return _this.core
		                  .get({ trans: trans, key: keyOrCrit })
		                  .then(function (res) { return _this.hook.reading.fire(res); });
		          }).then(cb);
		      };
		      Table.prototype.where = function (indexOrCrit) {
		          if (typeof indexOrCrit === 'string')
		              return new this.db.WhereClause(this, indexOrCrit);
		          if (isArray(indexOrCrit))
		              return new this.db.WhereClause(this, "[".concat(indexOrCrit.join('+'), "]"));
		          var keyPaths = keys(indexOrCrit);
		          if (keyPaths.length === 1)
		              return this.where(keyPaths[0]).equals(indexOrCrit[keyPaths[0]]);
		          var compoundIndex = this.schema.indexes
		              .concat(this.schema.primKey)
		              .filter(function (ix) {
		              if (ix.compound &&
		                  keyPaths.every(function (keyPath) { return ix.keyPath.indexOf(keyPath) >= 0; })) {
		                  for (var i = 0; i < keyPaths.length; ++i) {
		                      if (keyPaths.indexOf(ix.keyPath[i]) === -1)
		                          return false;
		                  }
		                  return true;
		              }
		              return false;
		          })
		              .sort(function (a, b) { return a.keyPath.length - b.keyPath.length; })[0];
		          if (compoundIndex && this.db._maxKey !== maxString) {
		              var keyPathsInValidOrder = compoundIndex.keyPath.slice(0, keyPaths.length);
		              return this.where(keyPathsInValidOrder).equals(keyPathsInValidOrder.map(function (kp) { return indexOrCrit[kp]; }));
		          }
		          if (!compoundIndex && debug)
		              console.warn("The query ".concat(JSON.stringify(indexOrCrit), " on ").concat(this.name, " would benefit from a ") +
		                  "compound index [".concat(keyPaths.join('+'), "]"));
		          var idxByName = this.schema.idxByName;
		          function equals(a, b) {
		              return cmp(a, b) === 0;
		          }
		          var _a = keyPaths.reduce(function (_a, keyPath) {
		              var prevIndex = _a[0], prevFilterFn = _a[1];
		              var index = idxByName[keyPath];
		              var value = indexOrCrit[keyPath];
		              return [
		                  prevIndex || index,
		                  prevIndex || !index
		                      ? combine(prevFilterFn, index && index.multi
		                          ? function (x) {
		                              var prop = getByKeyPath(x, keyPath);
		                              return (isArray(prop) &&
		                                  prop.some(function (item) { return equals(value, item); }));
		                          }
		                          : function (x) { return equals(value, getByKeyPath(x, keyPath)); })
		                      : prevFilterFn,
		              ];
		          }, [null, null]), idx = _a[0], filterFunction = _a[1];
		          return idx
		              ? this.where(idx.name)
		                  .equals(indexOrCrit[idx.keyPath])
		                  .filter(filterFunction)
		              : compoundIndex
		                  ? this.filter(filterFunction)
		                  : this.where(keyPaths).equals('');
		      };
		      Table.prototype.filter = function (filterFunction) {
		          return this.toCollection().and(filterFunction);
		      };
		      Table.prototype.count = function (thenShortcut) {
		          return this.toCollection().count(thenShortcut);
		      };
		      Table.prototype.offset = function (offset) {
		          return this.toCollection().offset(offset);
		      };
		      Table.prototype.limit = function (numRows) {
		          return this.toCollection().limit(numRows);
		      };
		      Table.prototype.each = function (callback) {
		          return this.toCollection().each(callback);
		      };
		      Table.prototype.toArray = function (thenShortcut) {
		          return this.toCollection().toArray(thenShortcut);
		      };
		      Table.prototype.toCollection = function () {
		          return new this.db.Collection(new this.db.WhereClause(this));
		      };
		      Table.prototype.orderBy = function (index) {
		          return new this.db.Collection(new this.db.WhereClause(this, isArray(index) ? "[".concat(index.join('+'), "]") : index));
		      };
		      Table.prototype.reverse = function () {
		          return this.toCollection().reverse();
		      };
		      Table.prototype.mapToClass = function (constructor) {
		          var _a = this, db = _a.db, tableName = _a.name;
		          this.schema.mappedClass = constructor;
		          if (constructor.prototype instanceof Entity) {
		              constructor =  (function (_super) {
		                  __extends(class_1, _super);
		                  function class_1() {
		                      return _super !== null && _super.apply(this, arguments) || this;
		                  }
		                  Object.defineProperty(class_1.prototype, "db", {
		                      get: function () {
		                          return db;
		                      },
		                      enumerable: false,
		                      configurable: true
		                  });
		                  class_1.prototype.table = function () {
		                      return tableName;
		                  };
		                  return class_1;
		              }(constructor));
		          }
		          var inheritedProps = new Set();
		          for (var proto = constructor.prototype; proto; proto = getProto(proto)) {
		              Object.getOwnPropertyNames(proto).forEach(function (propName) {
		                  return inheritedProps.add(propName);
		              });
		          }
		          var readHook = function (obj) {
		              if (!obj)
		                  return obj;
		              var res = Object.create(constructor.prototype);
		              for (var m in obj)
		                  if (!inheritedProps.has(m))
		                      try {
		                          res[m] = obj[m];
		                      }
		                      catch (_) { }
		              return res;
		          };
		          if (this.schema.readHook) {
		              this.hook.reading.unsubscribe(this.schema.readHook);
		          }
		          this.schema.readHook = readHook;
		          this.hook('reading', readHook);
		          return constructor;
		      };
		      Table.prototype.defineClass = function () {
		          function Class(content) {
		              extend(this, content);
		          }
		          return this.mapToClass(Class);
		      };
		      Table.prototype.add = function (obj, key) {
		          var _this = this;
		          var _a = this.schema.primKey, auto = _a.auto, keyPath = _a.keyPath;
		          var objToAdd = obj;
		          if (keyPath && auto) {
		              objToAdd = workaroundForUndefinedPrimKey(keyPath)(obj);
		          }
		          return this._trans('readwrite', function (trans) {
		              return _this.core.mutate({
		                  trans: trans,
		                  type: 'add',
		                  keys: key != null ? [key] : null,
		                  values: [objToAdd],
		              });
		          })
		              .then(function (res) {
		              return res.numFailures ? DexiePromise.reject(res.failures[0]) : res.lastResult;
		          })
		              .then(function (lastResult) {
		              if (keyPath) {
		                  try {
		                      setByKeyPath(obj, keyPath, lastResult);
		                  }
		                  catch (_) { }
		              }
		              return lastResult;
		          });
		      };
		      Table.prototype.upsert = function (key, modifications) {
		          var _this = this;
		          var keyPath = this.schema.primKey.keyPath;
		          return this._trans('readwrite', function (trans) {
		              return _this.core.get({ trans: trans, key: key }).then(function (existing) {
		                  var obj = existing !== null && existing !== void 0 ? existing : {};
		                  applyUpdateSpec(obj, modifications);
		                  if (keyPath)
		                      setByKeyPath(obj, keyPath, key);
		                  return _this.core
		                      .mutate({
		                      trans: trans,
		                      type: 'put',
		                      values: [obj],
		                      keys: [key],
		                      upsert: true,
		                      updates: { keys: [key], changeSpecs: [modifications] },
		                  })
		                      .then(function (res) {
		                      return res.numFailures ? DexiePromise.reject(res.failures[0]) : !!existing;
		                  });
		              });
		          });
		      };
		      Table.prototype.update = function (keyOrObject, modifications) {
		          if (typeof keyOrObject === 'object' && !isArray(keyOrObject)) {
		              var key = getByKeyPath(keyOrObject, this.schema.primKey.keyPath);
		              if (key === undefined)
		                  return rejection(new exceptions.InvalidArgument('Given object does not contain its primary key'));
		              return this.where(':id').equals(key).modify(modifications);
		          }
		          else {
		              return this.where(':id').equals(keyOrObject).modify(modifications);
		          }
		      };
		      Table.prototype.put = function (obj, key) {
		          var _this = this;
		          var _a = this.schema.primKey, auto = _a.auto, keyPath = _a.keyPath;
		          var objToAdd = obj;
		          if (keyPath && auto) {
		              objToAdd = workaroundForUndefinedPrimKey(keyPath)(obj);
		          }
		          return this._trans('readwrite', function (trans) {
		              return _this.core.mutate({
		                  trans: trans,
		                  type: 'put',
		                  values: [objToAdd],
		                  keys: key != null ? [key] : null,
		              });
		          })
		              .then(function (res) {
		              return res.numFailures ? DexiePromise.reject(res.failures[0]) : res.lastResult;
		          })
		              .then(function (lastResult) {
		              if (keyPath) {
		                  try {
		                      setByKeyPath(obj, keyPath, lastResult);
		                  }
		                  catch (_) { }
		              }
		              return lastResult;
		          });
		      };
		      Table.prototype.delete = function (key) {
		          var _this = this;
		          return this._trans('readwrite', function (trans) {
		              return _this.core
		                  .mutate({ trans: trans, type: 'delete', keys: [key] })
		                  .then(function (res) { return builtInDeletionTrigger(_this, [key], res); })
		                  .then(function (res) {
		                  return res.numFailures ? DexiePromise.reject(res.failures[0]) : undefined;
		              });
		          });
		      };
		      Table.prototype.clear = function () {
		          var _this = this;
		          return this._trans('readwrite', function (trans) {
		              return _this.core
		                  .mutate({ trans: trans, type: 'deleteRange', range: AnyRange })
		                  .then(function (res) { return builtInDeletionTrigger(_this, null, res); });
		          }).then(function (res) {
		              return res.numFailures ? DexiePromise.reject(res.failures[0]) : undefined;
		          });
		      };
		      Table.prototype.bulkGet = function (keys) {
		          var _this = this;
		          return this._trans('readonly', function (trans) {
		              return _this.core
		                  .getMany({
		                  keys: keys,
		                  trans: trans,
		              })
		                  .then(function (result) { return result.map(function (res) { return _this.hook.reading.fire(res); }); });
		          });
		      };
		      Table.prototype.bulkAdd = function (objects, keysOrOptions, options) {
		          var _this = this;
		          var keys = Array.isArray(keysOrOptions) ? keysOrOptions : undefined;
		          options =
		              options || (keys ? undefined : keysOrOptions);
		          var wantResults = options ? options.allKeys : undefined;
		          return this._trans('readwrite', function (trans) {
		              var _a = _this.schema.primKey, auto = _a.auto, keyPath = _a.keyPath;
		              if (keyPath && keys)
		                  throw new exceptions.InvalidArgument('bulkAdd(): keys argument invalid on tables with inbound keys');
		              if (keys && keys.length !== objects.length)
		                  throw new exceptions.InvalidArgument('Arguments objects and keys must have the same length');
		              var numObjects = objects.length;
		              var objectsToAdd = keyPath && auto
		                  ? objects.map(workaroundForUndefinedPrimKey(keyPath))
		                  : objects;
		              return _this.core
		                  .mutate({
		                  trans: trans,
		                  type: 'add',
		                  keys: keys,
		                  values: objectsToAdd,
		                  wantResults: wantResults,
		              })
		                  .then(function (_a) {
		                  var numFailures = _a.numFailures, results = _a.results, lastResult = _a.lastResult, failures = _a.failures;
		                  var result = wantResults ? results : lastResult;
		                  if (numFailures === 0)
		                      return result;
		                  throw new BulkError("".concat(_this.name, ".bulkAdd(): ").concat(numFailures, " of ").concat(numObjects, " operations failed"), failures);
		              });
		          });
		      };
		      Table.prototype.bulkPut = function (objects, keysOrOptions, options) {
		          var _this = this;
		          var keys = Array.isArray(keysOrOptions) ? keysOrOptions : undefined;
		          options =
		              options || (keys ? undefined : keysOrOptions);
		          var wantResults = options ? options.allKeys : undefined;
		          return this._trans('readwrite', function (trans) {
		              var _a = _this.schema.primKey, auto = _a.auto, keyPath = _a.keyPath;
		              if (keyPath && keys)
		                  throw new exceptions.InvalidArgument('bulkPut(): keys argument invalid on tables with inbound keys');
		              if (keys && keys.length !== objects.length)
		                  throw new exceptions.InvalidArgument('Arguments objects and keys must have the same length');
		              var numObjects = objects.length;
		              var objectsToPut = keyPath && auto
		                  ? objects.map(workaroundForUndefinedPrimKey(keyPath))
		                  : objects;
		              return _this.core
		                  .mutate({
		                  trans: trans,
		                  type: 'put',
		                  keys: keys,
		                  values: objectsToPut,
		                  wantResults: wantResults,
		              })
		                  .then(function (_a) {
		                  var numFailures = _a.numFailures, results = _a.results, lastResult = _a.lastResult, failures = _a.failures;
		                  var result = wantResults ? results : lastResult;
		                  if (numFailures === 0)
		                      return result;
		                  throw new BulkError("".concat(_this.name, ".bulkPut(): ").concat(numFailures, " of ").concat(numObjects, " operations failed"), failures);
		              });
		          });
		      };
		      Table.prototype.bulkUpdate = function (keysAndChanges) {
		          var _this = this;
		          var keys = keysAndChanges.map(function (entry) { return entry.key; });
		          var changeSpecs = keysAndChanges.map(function (entry) { return entry.changes; });
		          var offsetMap = [];
		          return this._trans('readwrite', function (trans) {
		              var coreTable = _this.core;
		              return coreTable.getMany({ trans: trans, keys: keys, cache: 'clone' }).then(function (objs) {
		                  var _a = coreTable.schema.primaryKey, outbound = _a.outbound, extractKey = _a.extractKey;
		                  var resultKeys = [];
		                  var resultObjs = [];
		                  keysAndChanges.forEach(function (_a, idx) {
		                      var key = _a.key, changes = _a.changes;
		                      var obj = objs[idx];
		                      if (obj) {
		                          for (var _i = 0, _b = Object.keys(changes); _i < _b.length; _i++) {
		                              var keyPath = _b[_i];
		                              setByKeyPath(obj, keyPath, changes[keyPath]);
		                          }
		                          if (!outbound && cmp(extractKey(obj), key) !== 0) {
		                              throw new exceptions.Constraint("Cannot update primary key in bulkUpdate()");
		                          }
		                          offsetMap.push(idx);
		                          resultKeys.push(key);
		                          resultObjs.push(obj);
		                      }
		                  });
		                  var numEntries = resultKeys.length;
		                  return coreTable
		                      .mutate({
		                      trans: trans,
		                      type: 'put',
		                      keys: resultKeys,
		                      values: resultObjs,
		                      updates: {
		                          keys: keys,
		                          changeSpecs: changeSpecs,
		                      },
		                  })
		                      .then(function (_a) {
		                      var numFailures = _a.numFailures, failures = _a.failures;
		                      if (numFailures === 0)
		                          return numEntries;
		                      for (var _i = 0, _b = Object.keys(failures); _i < _b.length; _i++) {
		                          var offset = _b[_i];
		                          var mappedOffset = offsetMap[Number(offset)];
		                          if (mappedOffset != null) {
		                              var failure = failures[offset];
		                              delete failures[offset];
		                              failures[mappedOffset] = failure;
		                          }
		                      }
		                      throw new BulkError("".concat(_this.name, ".bulkUpdate(): ").concat(numFailures, " of ").concat(numEntries, " operations failed"), failures);
		                  });
		              });
		          });
		      };
		      Table.prototype.bulkDelete = function (keys) {
		          var _this = this;
		          var numKeys = keys.length;
		          return this._trans('readwrite', function (trans) {
		              return _this.core
		                  .mutate({ trans: trans, type: 'delete', keys: keys })
		                  .then(function (res) { return builtInDeletionTrigger(_this, keys, res); });
		          }).then(function (_a) {
		              var numFailures = _a.numFailures, lastResult = _a.lastResult, failures = _a.failures;
		              if (numFailures === 0)
		                  return lastResult;
		              throw new BulkError("".concat(_this.name, ".bulkDelete(): ").concat(numFailures, " of ").concat(numKeys, " operations failed"), failures);
		          });
		      };
		      return Table;
		  }());

		  function Events(ctx) {
		      var evs = {};
		      var rv = function (eventName, subscriber) {
		          if (subscriber) {
		              var i = arguments.length, args = new Array(i - 1);
		              while (--i)
		                  args[i - 1] = arguments[i];
		              evs[eventName].subscribe.apply(null, args);
		              return ctx;
		          }
		          else if (typeof eventName === 'string') {
		              return evs[eventName];
		          }
		      };
		      rv.addEventType = add;
		      for (var i = 1, l = arguments.length; i < l; ++i) {
		          add(arguments[i]);
		      }
		      return rv;
		      function add(eventName, chainFunction, defaultFunction) {
		          if (typeof eventName === 'object')
		              return addConfiguredEvents(eventName);
		          if (!chainFunction)
		              chainFunction = reverseStoppableEventChain;
		          if (!defaultFunction)
		              defaultFunction = nop;
		          var context = {
		              subscribers: [],
		              fire: defaultFunction,
		              subscribe: function (cb) {
		                  if (context.subscribers.indexOf(cb) === -1) {
		                      context.subscribers.push(cb);
		                      context.fire = chainFunction(context.fire, cb);
		                  }
		              },
		              unsubscribe: function (cb) {
		                  context.subscribers = context.subscribers.filter(function (fn) {
		                      return fn !== cb;
		                  });
		                  context.fire = context.subscribers.reduce(chainFunction, defaultFunction);
		              },
		          };
		          evs[eventName] = rv[eventName] = context;
		          return context;
		      }
		      function addConfiguredEvents(cfg) {
		          keys(cfg).forEach(function (eventName) {
		              var args = cfg[eventName];
		              if (isArray(args)) {
		                  add(eventName, cfg[eventName][0], cfg[eventName][1]);
		              }
		              else if (args === 'asap') {
		                  var context = add(eventName, mirror, function fire() {
		                      var i = arguments.length, args = new Array(i);
		                      while (i--)
		                          args[i] = arguments[i];
		                      context.subscribers.forEach(function (fn) {
		                          asap$1(function fireEvent() {
		                              fn.apply(null, args);
		                          });
		                      });
		                  });
		              }
		              else
		                  throw new exceptions.InvalidArgument('Invalid event config');
		          });
		      }
		  }

		  function makeClassConstructor(prototype, constructor) {
		      derive(constructor).from({ prototype: prototype });
		      return constructor;
		  }

		  function createTableConstructor(db) {
		      return makeClassConstructor(Table.prototype, function Table(name, tableSchema, trans) {
		          this.db = db;
		          this._tx = trans;
		          this.name = name;
		          this.schema = tableSchema;
		          this.hook = db._allTables[name]
		              ? db._allTables[name].hook
		              : Events(null, {
		                  creating: [hookCreatingChain, nop],
		                  reading: [pureFunctionChain, mirror],
		                  updating: [hookUpdatingChain, nop],
		                  deleting: [hookDeletingChain, nop],
		              });
		      });
		  }

		  function isPlainKeyRange(ctx, ignoreLimitFilter) {
		      return (!(ctx.filter || ctx.algorithm || ctx.or) &&
		          (ignoreLimitFilter ? ctx.justLimit : !ctx.replayFilter));
		  }
		  function addFilter(ctx, fn) {
		      ctx.filter = combine(ctx.filter, fn);
		  }
		  function addReplayFilter(ctx, factory, isLimitFilter) {
		      var curr = ctx.replayFilter;
		      ctx.replayFilter = curr ? function () { return combine(curr(), factory()); } : factory;
		      ctx.justLimit = isLimitFilter && !curr;
		  }
		  function addMatchFilter(ctx, fn) {
		      ctx.isMatch = combine(ctx.isMatch, fn);
		  }
		  function getIndexOrStore(ctx, coreSchema) {
		      if (ctx.isPrimKey)
		          return coreSchema.primaryKey;
		      var index = coreSchema.getIndexByKeyPath(ctx.index);
		      if (!index)
		          throw new exceptions.Schema('KeyPath ' +
		              ctx.index +
		              ' on object store ' +
		              coreSchema.name +
		              ' is not indexed');
		      return index;
		  }
		  function openCursor(ctx, coreTable, trans) {
		      var index = getIndexOrStore(ctx, coreTable.schema);
		      return coreTable.openCursor({
		          trans: trans,
		          values: !ctx.keysOnly,
		          reverse: ctx.dir === 'prev',
		          unique: !!ctx.unique,
		          query: {
		              index: index,
		              range: ctx.range,
		          },
		      });
		  }
		  function iter(ctx, fn, coreTrans, coreTable) {
		      var filter = ctx.replayFilter
		          ? combine(ctx.filter, ctx.replayFilter())
		          : ctx.filter;
		      if (!ctx.or) {
		          return iterate(openCursor(ctx, coreTable, coreTrans), combine(ctx.algorithm, filter), fn, !ctx.keysOnly && ctx.valueMapper);
		      }
		      else {
		          var set_1 = {};
		          var union = function (item, cursor, advance) {
		              if (!filter ||
		                  filter(cursor, advance, function (result) { return cursor.stop(result); }, function (err) { return cursor.fail(err); })) {
		                  var primaryKey = cursor.primaryKey;
		                  var key = '' + primaryKey;
		                  if (key === '[object ArrayBuffer]')
		                      key = '' + new Uint8Array(primaryKey);
		                  if (!hasOwn(set_1, key)) {
		                      set_1[key] = true;
		                      fn(item, cursor, advance);
		                  }
		              }
		          };
		          return Promise.all([
		              ctx.or._iterate(union, coreTrans),
		              iterate(openCursor(ctx, coreTable, coreTrans), ctx.algorithm, union, !ctx.keysOnly && ctx.valueMapper),
		          ]);
		      }
		  }
		  function iterate(cursorPromise, filter, fn, valueMapper) {
		      var mappedFn = valueMapper ? function (x, c, a) { return fn(valueMapper(x), c, a); } : fn;
		      var wrappedFn = wrap(mappedFn);
		      return cursorPromise.then(function (cursor) {
		          if (cursor) {
		              return cursor.start(function () {
		                  var c = function () { return cursor.continue(); };
		                  if (!filter ||
		                      filter(cursor, function (advancer) { return (c = advancer); }, function (val) {
		                          cursor.stop(val);
		                          c = nop;
		                      }, function (e) {
		                          cursor.fail(e);
		                          c = nop;
		                      }))
		                      wrappedFn(cursor.value, cursor, function (advancer) { return (c = advancer); });
		                  c();
		              });
		          }
		      });
		  }

		  var Collection =  (function () {
		      function Collection() {
		      }
		      Collection.prototype._read = function (fn, cb) {
		          var ctx = this._ctx;
		          return ctx.error
		              ? ctx.table._trans(null, rejection.bind(null, ctx.error))
		              : ctx.table._trans('readonly', fn).then(cb);
		      };
		      Collection.prototype._write = function (fn) {
		          var ctx = this._ctx;
		          return ctx.error
		              ? ctx.table._trans(null, rejection.bind(null, ctx.error))
		              : ctx.table._trans('readwrite', fn, 'locked');
		      };
		      Collection.prototype._addAlgorithm = function (fn) {
		          var ctx = this._ctx;
		          ctx.algorithm = combine(ctx.algorithm, fn);
		      };
		      Collection.prototype._iterate = function (fn, coreTrans) {
		          return iter(this._ctx, fn, coreTrans, this._ctx.table.core);
		      };
		      Collection.prototype.clone = function (props) {
		          var rv = Object.create(this.constructor.prototype), ctx = Object.create(this._ctx);
		          if (props)
		              extend(ctx, props);
		          rv._ctx = ctx;
		          return rv;
		      };
		      Collection.prototype.raw = function () {
		          this._ctx.valueMapper = null;
		          return this;
		      };
		      Collection.prototype.each = function (fn) {
		          var ctx = this._ctx;
		          return this._read(function (trans) { return iter(ctx, fn, trans, ctx.table.core); });
		      };
		      Collection.prototype.count = function (cb) {
		          var _this = this;
		          return this._read(function (trans) {
		              var ctx = _this._ctx;
		              var coreTable = ctx.table.core;
		              if (isPlainKeyRange(ctx, true)) {
		                  return coreTable
		                      .count({
		                      trans: trans,
		                      query: {
		                          index: getIndexOrStore(ctx, coreTable.schema),
		                          range: ctx.range,
		                      },
		                  })
		                      .then(function (count) { return Math.min(count, ctx.limit); });
		              }
		              else {
		                  var count = 0;
		                  return iter(ctx, function () {
		                      ++count;
		                      return false;
		                  }, trans, coreTable).then(function () { return count; });
		              }
		          }).then(cb);
		      };
		      Collection.prototype.sortBy = function (keyPath, cb) {
		          var parts = keyPath.split('.').reverse(), lastPart = parts[0], lastIndex = parts.length - 1;
		          function getval(obj, i) {
		              if (i)
		                  return getval(obj[parts[i]], i - 1);
		              return obj[lastPart];
		          }
		          var order = this._ctx.dir === 'next' ? 1 : -1;
		          function sorter(a, b) {
		              var aVal = getval(a, lastIndex), bVal = getval(b, lastIndex);
		              return cmp(aVal, bVal) * order;
		          }
		          return this.toArray(function (a) {
		              return a.slice().sort(sorter);
		          }).then(cb);
		      };
		      Collection.prototype.toArray = function (cb) {
		          var _this = this;
		          return this._read(function (trans) {
		              var ctx = _this._ctx;
		              if (isPlainKeyRange(ctx, true) && ctx.limit > 0) {
		                  var valueMapper_1 = ctx.valueMapper;
		                  var index = getIndexOrStore(ctx, ctx.table.core.schema);
		                  return ctx.table.core
		                      .query({
		                      trans: trans,
		                      limit: ctx.limit,
		                      values: true,
		                      direction: ctx.dir === 'prev' ? 'prev' : undefined,
		                      query: {
		                          index: index,
		                          range: ctx.range,
		                      },
		                  })
		                      .then(function (_a) {
		                      var result = _a.result;
		                      return valueMapper_1 ? result.map(valueMapper_1) : result;
		                  });
		              }
		              else {
		                  var a_1 = [];
		                  return iter(ctx, function (item) { return a_1.push(item); }, trans, ctx.table.core).then(function () { return a_1; });
		              }
		          }, cb);
		      };
		      Collection.prototype.offset = function (offset) {
		          var ctx = this._ctx;
		          if (offset <= 0)
		              return this;
		          ctx.offset += offset;
		          if (isPlainKeyRange(ctx)) {
		              addReplayFilter(ctx, function () {
		                  var offsetLeft = offset;
		                  return function (cursor, advance) {
		                      if (offsetLeft === 0)
		                          return true;
		                      if (offsetLeft === 1) {
		                          --offsetLeft;
		                          return false;
		                      }
		                      advance(function () {
		                          cursor.advance(offsetLeft);
		                          offsetLeft = 0;
		                      });
		                      return false;
		                  };
		              });
		          }
		          else {
		              addReplayFilter(ctx, function () {
		                  var offsetLeft = offset;
		                  return function () { return --offsetLeft < 0; };
		              });
		          }
		          return this;
		      };
		      Collection.prototype.limit = function (numRows) {
		          this._ctx.limit = Math.min(this._ctx.limit, numRows);
		          addReplayFilter(this._ctx, function () {
		              var rowsLeft = numRows;
		              return function (cursor, advance, resolve) {
		                  if (--rowsLeft <= 0)
		                      advance(resolve);
		                  return rowsLeft >= 0;
		              };
		          }, true);
		          return this;
		      };
		      Collection.prototype.until = function (filterFunction, bIncludeStopEntry) {
		          addFilter(this._ctx, function (cursor, advance, resolve) {
		              if (filterFunction(cursor.value)) {
		                  advance(resolve);
		                  return bIncludeStopEntry;
		              }
		              else {
		                  return true;
		              }
		          });
		          return this;
		      };
		      Collection.prototype.first = function (cb) {
		          return this.limit(1)
		              .toArray(function (a) {
		              return a[0];
		          })
		              .then(cb);
		      };
		      Collection.prototype.last = function (cb) {
		          return this.reverse().first(cb);
		      };
		      Collection.prototype.filter = function (filterFunction) {
		          addFilter(this._ctx, function (cursor) {
		              return filterFunction(cursor.value);
		          });
		          addMatchFilter(this._ctx, filterFunction);
		          return this;
		      };
		      Collection.prototype.and = function (filter) {
		          return this.filter(filter);
		      };
		      Collection.prototype.or = function (indexName) {
		          return new this.db.WhereClause(this._ctx.table, indexName, this);
		      };
		      Collection.prototype.reverse = function () {
		          this._ctx.dir = this._ctx.dir === 'prev' ? 'next' : 'prev';
		          if (this._ondirectionchange)
		              this._ondirectionchange(this._ctx.dir);
		          return this;
		      };
		      Collection.prototype.desc = function () {
		          return this.reverse();
		      };
		      Collection.prototype.eachKey = function (cb) {
		          var ctx = this._ctx;
		          ctx.keysOnly = !ctx.isMatch;
		          return this.each(function (val, cursor) {
		              cb(cursor.key, cursor);
		          });
		      };
		      Collection.prototype.eachUniqueKey = function (cb) {
		          this._ctx.unique = 'unique';
		          return this.eachKey(cb);
		      };
		      Collection.prototype.eachPrimaryKey = function (cb) {
		          var ctx = this._ctx;
		          ctx.keysOnly = !ctx.isMatch;
		          return this.each(function (val, cursor) {
		              cb(cursor.primaryKey, cursor);
		          });
		      };
		      Collection.prototype.keys = function (cb) {
		          var ctx = this._ctx;
		          ctx.keysOnly = !ctx.isMatch;
		          var a = [];
		          return this.each(function (item, cursor) {
		              a.push(cursor.key);
		          })
		              .then(function () {
		              return a;
		          })
		              .then(cb);
		      };
		      Collection.prototype.primaryKeys = function (cb) {
		          var ctx = this._ctx;
		          if (isPlainKeyRange(ctx, true) && ctx.limit > 0) {
		              return this._read(function (trans) {
		                  var index = getIndexOrStore(ctx, ctx.table.core.schema);
		                  return ctx.table.core.query({
		                      trans: trans,
		                      values: false,
		                      limit: ctx.limit,
		                      direction: ctx.dir === 'prev' ? 'prev' : undefined,
		                      query: {
		                          index: index,
		                          range: ctx.range,
		                      },
		                  });
		              })
		                  .then(function (_a) {
		                  var result = _a.result;
		                  return result;
		              })
		                  .then(cb);
		          }
		          ctx.keysOnly = !ctx.isMatch;
		          var a = [];
		          return this.each(function (item, cursor) {
		              a.push(cursor.primaryKey);
		          })
		              .then(function () {
		              return a;
		          })
		              .then(cb);
		      };
		      Collection.prototype.uniqueKeys = function (cb) {
		          this._ctx.unique = 'unique';
		          return this.keys(cb);
		      };
		      Collection.prototype.firstKey = function (cb) {
		          return this.limit(1)
		              .keys(function (a) {
		              return a[0];
		          })
		              .then(cb);
		      };
		      Collection.prototype.lastKey = function (cb) {
		          return this.reverse().firstKey(cb);
		      };
		      Collection.prototype.distinct = function () {
		          var ctx = this._ctx, idx = ctx.index && ctx.table.schema.idxByName[ctx.index];
		          if (!idx || !idx.multi)
		              return this;
		          var set = {};
		          addFilter(this._ctx, function (cursor) {
		              var strKey = cursor.primaryKey.toString();
		              var found = hasOwn(set, strKey);
		              set[strKey] = true;
		              return !found;
		          });
		          return this;
		      };
		      Collection.prototype.modify = function (changes) {
		          var _this = this;
		          var ctx = this._ctx;
		          return this._write(function (trans) {
		              var modifyer;
		              if (typeof changes === 'function') {
		                  modifyer = changes;
		              }
		              else {
		                  modifyer = function (item) { return applyUpdateSpec(item, changes); };
		              }
		              var coreTable = ctx.table.core;
		              var _a = coreTable.schema.primaryKey, outbound = _a.outbound, extractKey = _a.extractKey;
		              var limit = 200;
		              var modifyChunkSize = _this.db._options.modifyChunkSize;
		              if (modifyChunkSize) {
		                  if (typeof modifyChunkSize == 'object') {
		                      limit =
		                          modifyChunkSize[coreTable.name] || modifyChunkSize['*'] || 200;
		                  }
		                  else {
		                      limit = modifyChunkSize;
		                  }
		              }
		              var totalFailures = [];
		              var successCount = 0;
		              var failedKeys = [];
		              var applyMutateResult = function (expectedCount, res) {
		                  var failures = res.failures, numFailures = res.numFailures;
		                  successCount += expectedCount - numFailures;
		                  for (var _i = 0, _a = keys(failures); _i < _a.length; _i++) {
		                      var pos = _a[_i];
		                      totalFailures.push(failures[pos]);
		                  }
		              };
		              var isUnconditionalDelete = changes === deleteCallback;
		              return _this.clone()
		                  .primaryKeys()
		                  .then(function (keys) {
		                  var criteria = isPlainKeyRange(ctx) &&
		                      ctx.limit === Infinity &&
		                      (typeof changes !== 'function' || isUnconditionalDelete) && {
		                      index: ctx.index,
		                      range: ctx.range,
		                  };
		                  var nextChunk = function (offset) {
		                      var count = Math.min(limit, keys.length - offset);
		                      var keysInChunk = keys.slice(offset, offset + count);
		                      return (isUnconditionalDelete
		                          ? Promise.resolve([])
		                          : coreTable.getMany({
		                              trans: trans,
		                              keys: keysInChunk,
		                              cache: 'immutable',
		                          })).then(function (values) {
		                          var addValues = [];
		                          var putValues = [];
		                          var putKeys = outbound ? [] : null;
		                          var deleteKeys = isUnconditionalDelete ? keysInChunk : [];
		                          if (!isUnconditionalDelete)
		                              for (var i = 0; i < count; ++i) {
		                                  var origValue = values[i];
		                                  var ctx_1 = {
		                                      value: deepClone(origValue),
		                                      primKey: keys[offset + i],
		                                  };
		                                  if (modifyer.call(ctx_1, ctx_1.value, ctx_1) !== false) {
		                                      if (ctx_1.value == null) {
		                                          deleteKeys.push(keys[offset + i]);
		                                      }
		                                      else if (!outbound &&
		                                          cmp(extractKey(origValue), extractKey(ctx_1.value)) !== 0) {
		                                          deleteKeys.push(keys[offset + i]);
		                                          addValues.push(ctx_1.value);
		                                      }
		                                      else {
		                                          putValues.push(ctx_1.value);
		                                          if (outbound)
		                                              putKeys.push(keys[offset + i]);
		                                      }
		                                  }
		                              }
		                          return Promise.resolve(addValues.length > 0 &&
		                              coreTable
		                                  .mutate({ trans: trans, type: 'add', values: addValues })
		                                  .then(function (res) {
		                                  for (var pos in res.failures) {
		                                      deleteKeys.splice(parseInt(pos), 1);
		                                  }
		                                  applyMutateResult(addValues.length, res);
		                              }))
		                              .then(function () {
		                              return (putValues.length > 0 ||
		                                  (criteria && typeof changes === 'object')) &&
		                                  coreTable
		                                      .mutate({
		                                      trans: trans,
		                                      type: 'put',
		                                      keys: putKeys,
		                                      values: putValues,
		                                      criteria: criteria,
		                                      changeSpec: typeof changes !== 'function' && changes,
		                                      isAdditionalChunk: offset > 0,
		                                  })
		                                      .then(function (res) { return applyMutateResult(putValues.length, res); });
		                          })
		                              .then(function () {
		                              return (deleteKeys.length > 0 ||
		                                  (criteria && isUnconditionalDelete)) &&
		                                  coreTable
		                                      .mutate({
		                                      trans: trans,
		                                      type: 'delete',
		                                      keys: deleteKeys,
		                                      criteria: criteria,
		                                      isAdditionalChunk: offset > 0,
		                                  })
		                                      .then(function (res) {
		                                      return builtInDeletionTrigger(ctx.table, deleteKeys, res);
		                                  })
		                                      .then(function (res) { return applyMutateResult(deleteKeys.length, res); });
		                          })
		                              .then(function () {
		                              return (keys.length > offset + count && nextChunk(offset + limit));
		                          });
		                      });
		                  };
		                  return nextChunk(0).then(function () {
		                      if (totalFailures.length > 0)
		                          throw new ModifyError('Error modifying one or more objects', totalFailures, successCount, failedKeys);
		                      return keys.length;
		                  });
		              });
		          });
		      };
		      Collection.prototype.delete = function () {
		          var ctx = this._ctx, range = ctx.range;
		          if (isPlainKeyRange(ctx) &&
		              !ctx.table.schema.yProps &&
		              (ctx.isPrimKey || range.type === 3 ))
		           {
		              return this._write(function (trans) {
		                  var primaryKey = ctx.table.core.schema.primaryKey;
		                  var coreRange = range;
		                  return ctx.table.core
		                      .count({ trans: trans, query: { index: primaryKey, range: coreRange } })
		                      .then(function (count) {
		                      return ctx.table.core
		                          .mutate({ trans: trans, type: 'deleteRange', range: coreRange })
		                          .then(function (_a) {
		                          var failures = _a.failures, numFailures = _a.numFailures;
		                          if (numFailures)
		                              throw new ModifyError('Could not delete some values', Object.keys(failures).map(function (pos) { return failures[pos]; }), count - numFailures);
		                          return count - numFailures;
		                      });
		                  });
		              });
		          }
		          return this.modify(deleteCallback);
		      };
		      return Collection;
		  }());
		  var deleteCallback = function (value, ctx) { return (ctx.value = null); };

		  function createCollectionConstructor(db) {
		      return makeClassConstructor(Collection.prototype, function Collection(whereClause, keyRangeGenerator) {
		          this.db = db;
		          var keyRange = AnyRange, error = null;
		          if (keyRangeGenerator)
		              try {
		                  keyRange = keyRangeGenerator();
		              }
		              catch (ex) {
		                  error = ex;
		              }
		          var whereCtx = whereClause._ctx;
		          var table = whereCtx.table;
		          var readingHook = table.hook.reading.fire;
		          this._ctx = {
		              table: table,
		              index: whereCtx.index,
		              isPrimKey: !whereCtx.index ||
		                  (table.schema.primKey.keyPath &&
		                      whereCtx.index === table.schema.primKey.name),
		              range: keyRange,
		              keysOnly: false,
		              dir: 'next',
		              unique: '',
		              algorithm: null,
		              filter: null,
		              replayFilter: null,
		              justLimit: true,
		              isMatch: null,
		              offset: 0,
		              limit: Infinity,
		              error: error,
		              or: whereCtx.or,
		              valueMapper: readingHook !== mirror ? readingHook : null,
		          };
		      });
		  }

		  function simpleCompare(a, b) {
		      return a < b ? -1 : a === b ? 0 : 1;
		  }
		  function simpleCompareReverse(a, b) {
		      return a > b ? -1 : a === b ? 0 : 1;
		  }

		  function fail(collectionOrWhereClause, err, T) {
		      var collection = collectionOrWhereClause instanceof WhereClause
		          ? new collectionOrWhereClause.Collection(collectionOrWhereClause)
		          : collectionOrWhereClause;
		      collection._ctx.error = T ? new T(err) : new TypeError(err);
		      return collection;
		  }
		  function emptyCollection(whereClause) {
		      var collection = new whereClause.Collection(whereClause, function () {
		          return rangeEqual('');
		      });
		      collection._addAlgorithm(function () { return false; });
		      return collection;
		  }
		  function upperFactory(dir) {
		      return dir === 'next'
		          ? function (s) { return s.toUpperCase(); }
		          : function (s) { return s.toLowerCase(); };
		  }
		  function lowerFactory(dir) {
		      return dir === 'next'
		          ? function (s) { return s.toLowerCase(); }
		          : function (s) { return s.toUpperCase(); };
		  }
		  function nextCasing(key, lowerKey, upperNeedle, lowerNeedle, cmp, dir) {
		      var length = Math.min(key.length, lowerNeedle.length);
		      var llp = -1;
		      for (var i = 0; i < length; ++i) {
		          var lwrKeyChar = lowerKey[i];
		          if (lwrKeyChar !== lowerNeedle[i]) {
		              if (cmp(key[i], upperNeedle[i]) < 0)
		                  return key.substr(0, i) + upperNeedle[i] + upperNeedle.substr(i + 1);
		              if (cmp(key[i], lowerNeedle[i]) < 0)
		                  return key.substr(0, i) + lowerNeedle[i] + upperNeedle.substr(i + 1);
		              if (llp >= 0)
		                  return key.substr(0, llp) + lowerKey[llp] + upperNeedle.substr(llp + 1);
		              return null;
		          }
		          if (cmp(key[i], lwrKeyChar) < 0)
		              llp = i;
		      }
		      if (length < lowerNeedle.length && dir === 'next')
		          return key + upperNeedle.substr(key.length);
		      if (length < key.length && dir === 'prev')
		          return key.substr(0, upperNeedle.length);
		      return llp < 0
		          ? null
		          : key.substr(0, llp) + lowerNeedle[llp] + upperNeedle.substr(llp + 1);
		  }
		  function addIgnoreCaseAlgorithm(whereClause, match, needles, suffix) {
		      var upper, lower, compare, upperNeedles, lowerNeedles, direction, nextKeySuffix, needlesLen = needles.length;
		      if (!needles.every(function (s) { return typeof s === 'string'; })) {
		          return fail(whereClause, STRING_EXPECTED);
		      }
		      function initDirection(dir) {
		          upper = upperFactory(dir);
		          lower = lowerFactory(dir);
		          compare = dir === 'next' ? simpleCompare : simpleCompareReverse;
		          var needleBounds = needles
		              .map(function (needle) {
		              return { lower: lower(needle), upper: upper(needle) };
		          })
		              .sort(function (a, b) {
		              return compare(a.lower, b.lower);
		          });
		          upperNeedles = needleBounds.map(function (nb) {
		              return nb.upper;
		          });
		          lowerNeedles = needleBounds.map(function (nb) {
		              return nb.lower;
		          });
		          direction = dir;
		          nextKeySuffix = dir === 'next' ? '' : suffix;
		      }
		      initDirection('next');
		      var c = new whereClause.Collection(whereClause, function () {
		          return createRange(upperNeedles[0], lowerNeedles[needlesLen - 1] + suffix);
		      });
		      c._ondirectionchange = function (direction) {
		          initDirection(direction);
		      };
		      var firstPossibleNeedle = 0;
		      c._addAlgorithm(function (cursor, advance, resolve) {
		          var key = cursor.key;
		          if (typeof key !== 'string')
		              return false;
		          var lowerKey = lower(key);
		          if (match(lowerKey, lowerNeedles, firstPossibleNeedle)) {
		              return true;
		          }
		          else {
		              var lowestPossibleCasing = null;
		              for (var i = firstPossibleNeedle; i < needlesLen; ++i) {
		                  var casing = nextCasing(key, lowerKey, upperNeedles[i], lowerNeedles[i], compare, direction);
		                  if (casing === null && lowestPossibleCasing === null)
		                      firstPossibleNeedle = i + 1;
		                  else if (lowestPossibleCasing === null ||
		                      compare(lowestPossibleCasing, casing) > 0) {
		                      lowestPossibleCasing = casing;
		                  }
		              }
		              if (lowestPossibleCasing !== null) {
		                  advance(function () {
		                      cursor.continue(lowestPossibleCasing + nextKeySuffix);
		                  });
		              }
		              else {
		                  advance(resolve);
		              }
		              return false;
		          }
		      });
		      return c;
		  }
		  function createRange(lower, upper, lowerOpen, upperOpen) {
		      return {
		          type: 2 ,
		          lower: lower,
		          upper: upper,
		          lowerOpen: lowerOpen,
		          upperOpen: upperOpen,
		      };
		  }
		  function rangeEqual(value) {
		      return {
		          type: 1 ,
		          lower: value,
		          upper: value,
		      };
		  }

		  var WhereClause =  (function () {
		      function WhereClause() {
		      }
		      Object.defineProperty(WhereClause.prototype, "Collection", {
		          get: function () {
		              return this._ctx.table.db.Collection;
		          },
		          enumerable: false,
		          configurable: true
		      });
		      WhereClause.prototype.between = function (lower, upper, includeLower, includeUpper) {
		          includeLower = includeLower !== false;
		          includeUpper = includeUpper === true;
		          try {
		              if (this._cmp(lower, upper) > 0 ||
		                  (this._cmp(lower, upper) === 0 &&
		                      (includeLower || includeUpper) &&
		                      !(includeLower && includeUpper)))
		                  return emptyCollection(this);
		              return new this.Collection(this, function () {
		                  return createRange(lower, upper, !includeLower, !includeUpper);
		              });
		          }
		          catch (e) {
		              return fail(this, INVALID_KEY_ARGUMENT);
		          }
		      };
		      WhereClause.prototype.equals = function (value) {
		          if (value == null)
		              return fail(this, INVALID_KEY_ARGUMENT);
		          return new this.Collection(this, function () { return rangeEqual(value); });
		      };
		      WhereClause.prototype.above = function (value) {
		          if (value == null)
		              return fail(this, INVALID_KEY_ARGUMENT);
		          return new this.Collection(this, function () { return createRange(value, undefined, true); });
		      };
		      WhereClause.prototype.aboveOrEqual = function (value) {
		          if (value == null)
		              return fail(this, INVALID_KEY_ARGUMENT);
		          return new this.Collection(this, function () {
		              return createRange(value, undefined, false);
		          });
		      };
		      WhereClause.prototype.below = function (value) {
		          if (value == null)
		              return fail(this, INVALID_KEY_ARGUMENT);
		          return new this.Collection(this, function () {
		              return createRange(undefined, value, false, true);
		          });
		      };
		      WhereClause.prototype.belowOrEqual = function (value) {
		          if (value == null)
		              return fail(this, INVALID_KEY_ARGUMENT);
		          return new this.Collection(this, function () { return createRange(undefined, value); });
		      };
		      WhereClause.prototype.startsWith = function (str) {
		          if (typeof str !== 'string')
		              return fail(this, STRING_EXPECTED);
		          return this.between(str, str + maxString, true, true);
		      };
		      WhereClause.prototype.startsWithIgnoreCase = function (str) {
		          if (str === '')
		              return this.startsWith(str);
		          return addIgnoreCaseAlgorithm(this, function (x, a) { return x.indexOf(a[0]) === 0; }, [str], maxString);
		      };
		      WhereClause.prototype.equalsIgnoreCase = function (str) {
		          return addIgnoreCaseAlgorithm(this, function (x, a) { return x === a[0]; }, [str], '');
		      };
		      WhereClause.prototype.anyOfIgnoreCase = function () {
		          var set = getArrayOf.apply(NO_CHAR_ARRAY, arguments);
		          if (set.length === 0)
		              return emptyCollection(this);
		          return addIgnoreCaseAlgorithm(this, function (x, a) { return a.indexOf(x) !== -1; }, set, '');
		      };
		      WhereClause.prototype.startsWithAnyOfIgnoreCase = function () {
		          var set = getArrayOf.apply(NO_CHAR_ARRAY, arguments);
		          if (set.length === 0)
		              return emptyCollection(this);
		          return addIgnoreCaseAlgorithm(this, function (x, a) { return a.some(function (n) { return x.indexOf(n) === 0; }); }, set, maxString);
		      };
		      WhereClause.prototype.anyOf = function () {
		          var _this = this;
		          var set = getArrayOf.apply(NO_CHAR_ARRAY, arguments);
		          var compare = this._cmp;
		          try {
		              set.sort(compare);
		          }
		          catch (e) {
		              return fail(this, INVALID_KEY_ARGUMENT);
		          }
		          if (set.length === 0)
		              return emptyCollection(this);
		          var c = new this.Collection(this, function () {
		              return createRange(set[0], set[set.length - 1]);
		          });
		          c._ondirectionchange = function (direction) {
		              compare = direction === 'next' ? _this._ascending : _this._descending;
		              set.sort(compare);
		          };
		          var i = 0;
		          c._addAlgorithm(function (cursor, advance, resolve) {
		              var key = cursor.key;
		              while (compare(key, set[i]) > 0) {
		                  ++i;
		                  if (i === set.length) {
		                      advance(resolve);
		                      return false;
		                  }
		              }
		              if (compare(key, set[i]) === 0) {
		                  return true;
		              }
		              else {
		                  advance(function () {
		                      cursor.continue(set[i]);
		                  });
		                  return false;
		              }
		          });
		          return c;
		      };
		      WhereClause.prototype.notEqual = function (value) {
		          return this.inAnyRange([
		              [minKey, value],
		              [value, this.db._maxKey],
		          ], { includeLowers: false, includeUppers: false });
		      };
		      WhereClause.prototype.noneOf = function () {
		          var set = getArrayOf.apply(NO_CHAR_ARRAY, arguments);
		          if (set.length === 0)
		              return new this.Collection(this);
		          try {
		              set.sort(this._ascending);
		          }
		          catch (e) {
		              return fail(this, INVALID_KEY_ARGUMENT);
		          }
		          var ranges = set.reduce(function (res, val) {
		              return res ? res.concat([[res[res.length - 1][1], val]]) : [[minKey, val]];
		          }, null);
		          ranges.push([set[set.length - 1], this.db._maxKey]);
		          return this.inAnyRange(ranges, {
		              includeLowers: false,
		              includeUppers: false,
		          });
		      };
		      WhereClause.prototype.inAnyRange = function (ranges, options) {
		          var _this = this;
		          var cmp = this._cmp, ascending = this._ascending, descending = this._descending, min = this._min, max = this._max;
		          if (ranges.length === 0)
		              return emptyCollection(this);
		          if (!ranges.every(function (range) {
		              return range[0] !== undefined &&
		                  range[1] !== undefined &&
		                  ascending(range[0], range[1]) <= 0;
		          })) {
		              return fail(this, 'First argument to inAnyRange() must be an Array of two-value Arrays [lower,upper] where upper must not be lower than lower', exceptions.InvalidArgument);
		          }
		          var includeLowers = !options || options.includeLowers !== false;
		          var includeUppers = options && options.includeUppers === true;
		          function addRange(ranges, newRange) {
		              var i = 0, l = ranges.length;
		              for (; i < l; ++i) {
		                  var range = ranges[i];
		                  if (cmp(newRange[0], range[1]) < 0 && cmp(newRange[1], range[0]) > 0) {
		                      range[0] = min(range[0], newRange[0]);
		                      range[1] = max(range[1], newRange[1]);
		                      break;
		                  }
		              }
		              if (i === l)
		                  ranges.push(newRange);
		              return ranges;
		          }
		          var sortDirection = ascending;
		          function rangeSorter(a, b) {
		              return sortDirection(a[0], b[0]);
		          }
		          var set;
		          try {
		              set = ranges.reduce(addRange, []);
		              set.sort(rangeSorter);
		          }
		          catch (ex) {
		              return fail(this, INVALID_KEY_ARGUMENT);
		          }
		          var rangePos = 0;
		          var keyIsBeyondCurrentEntry = includeUppers
		              ? function (key) { return ascending(key, set[rangePos][1]) > 0; }
		              : function (key) { return ascending(key, set[rangePos][1]) >= 0; };
		          var keyIsBeforeCurrentEntry = includeLowers
		              ? function (key) { return descending(key, set[rangePos][0]) > 0; }
		              : function (key) { return descending(key, set[rangePos][0]) >= 0; };
		          function keyWithinCurrentRange(key) {
		              return !keyIsBeyondCurrentEntry(key) && !keyIsBeforeCurrentEntry(key);
		          }
		          var checkKey = keyIsBeyondCurrentEntry;
		          var c = new this.Collection(this, function () {
		              return createRange(set[0][0], set[set.length - 1][1], !includeLowers, !includeUppers);
		          });
		          c._ondirectionchange = function (direction) {
		              if (direction === 'next') {
		                  checkKey = keyIsBeyondCurrentEntry;
		                  sortDirection = ascending;
		              }
		              else {
		                  checkKey = keyIsBeforeCurrentEntry;
		                  sortDirection = descending;
		              }
		              set.sort(rangeSorter);
		          };
		          c._addAlgorithm(function (cursor, advance, resolve) {
		              var key = cursor.key;
		              while (checkKey(key)) {
		                  ++rangePos;
		                  if (rangePos === set.length) {
		                      advance(resolve);
		                      return false;
		                  }
		              }
		              if (keyWithinCurrentRange(key)) {
		                  return true;
		              }
		              else if (_this._cmp(key, set[rangePos][1]) === 0 ||
		                  _this._cmp(key, set[rangePos][0]) === 0) {
		                  return false;
		              }
		              else {
		                  advance(function () {
		                      if (sortDirection === ascending)
		                          cursor.continue(set[rangePos][0]);
		                      else
		                          cursor.continue(set[rangePos][1]);
		                  });
		                  return false;
		              }
		          });
		          return c;
		      };
		      WhereClause.prototype.startsWithAnyOf = function () {
		          var set = getArrayOf.apply(NO_CHAR_ARRAY, arguments);
		          if (!set.every(function (s) { return typeof s === 'string'; })) {
		              return fail(this, 'startsWithAnyOf() only works with strings');
		          }
		          if (set.length === 0)
		              return emptyCollection(this);
		          return this.inAnyRange(set.map(function (str) { return [str, str + maxString]; }));
		      };
		      return WhereClause;
		  }());

		  function createWhereClauseConstructor(db) {
		      return makeClassConstructor(WhereClause.prototype, function WhereClause(table, index, orCollection) {
		          this.db = db;
		          this._ctx = {
		              table: table,
		              index: index === ':id' ? null : index,
		              or: orCollection,
		          };
		          this._cmp = this._ascending = cmp;
		          this._descending = function (a, b) { return cmp(b, a); };
		          this._max = function (a, b) { return (cmp(a, b) > 0 ? a : b); };
		          this._min = function (a, b) { return (cmp(a, b) < 0 ? a : b); };
		          this._IDBKeyRange = db._deps.IDBKeyRange;
		          if (!this._IDBKeyRange)
		              throw new exceptions.MissingAPI();
		      });
		  }

		  function eventRejectHandler(reject) {
		      return wrap(function (event) {
		          preventDefault(event);
		          reject(event.target.error);
		          return false;
		      });
		  }
		  function preventDefault(event) {
		      if (event.stopPropagation)
		          event.stopPropagation();
		      if (event.preventDefault)
		          event.preventDefault();
		  }

		  var DEXIE_STORAGE_MUTATED_EVENT_NAME = 'storagemutated';
		  var STORAGE_MUTATED_DOM_EVENT_NAME = 'x-storagemutated-1';
		  var globalEvents = Events(null, DEXIE_STORAGE_MUTATED_EVENT_NAME);

		  var Transaction =  (function () {
		      function Transaction() {
		      }
		      Transaction.prototype._lock = function () {
		          assert(!PSD.global);
		          ++this._reculock;
		          if (this._reculock === 1 && !PSD.global)
		              PSD.lockOwnerFor = this;
		          return this;
		      };
		      Transaction.prototype._unlock = function () {
		          assert(!PSD.global);
		          if (--this._reculock === 0) {
		              if (!PSD.global)
		                  PSD.lockOwnerFor = null;
		              while (this._blockedFuncs.length > 0 && !this._locked()) {
		                  var fnAndPSD = this._blockedFuncs.shift();
		                  try {
		                      usePSD(fnAndPSD[1], fnAndPSD[0]);
		                  }
		                  catch (e) { }
		              }
		          }
		          return this;
		      };
		      Transaction.prototype._locked = function () {
		          return this._reculock && PSD.lockOwnerFor !== this;
		      };
		      Transaction.prototype.create = function (idbtrans) {
		          var _this = this;
		          if (!this.mode)
		              return this;
		          var idbdb = this.db.idbdb;
		          var dbOpenError = this.db._state.dbOpenError;
		          assert(!this.idbtrans);
		          if (!idbtrans && !idbdb) {
		              switch (dbOpenError && dbOpenError.name) {
		                  case 'DatabaseClosedError':
		                      throw new exceptions.DatabaseClosed(dbOpenError);
		                  case 'MissingAPIError':
		                      throw new exceptions.MissingAPI(dbOpenError.message, dbOpenError);
		                  default:
		                      throw new exceptions.OpenFailed(dbOpenError);
		              }
		          }
		          if (!this.active)
		              throw new exceptions.TransactionInactive();
		          assert(this._completion._state === null);
		          idbtrans = this.idbtrans =
		              idbtrans ||
		                  (this.db.core
		                      ? this.db.core.transaction(this.storeNames, this.mode, { durability: this.chromeTransactionDurability })
		                      : idbdb.transaction(this.storeNames, this.mode, {
		                          durability: this.chromeTransactionDurability,
		                      }));
		          idbtrans.onerror = wrap(function (ev) {
		              preventDefault(ev);
		              _this._reject(idbtrans.error);
		          });
		          idbtrans.onabort = wrap(function (ev) {
		              preventDefault(ev);
		              _this.active && _this._reject(new exceptions.Abort(idbtrans.error));
		              _this.active = false;
		              _this.on('abort').fire(ev);
		          });
		          idbtrans.oncomplete = wrap(function () {
		              _this.active = false;
		              _this._resolve();
		              if ('mutatedParts' in idbtrans) {
		                  globalEvents.storagemutated.fire(idbtrans['mutatedParts']);
		              }
		          });
		          return this;
		      };
		      Transaction.prototype._promise = function (mode, fn, bWriteLock) {
		          var _this = this;
		          if (mode === 'readwrite' && this.mode !== 'readwrite')
		              return rejection(new exceptions.ReadOnly('Transaction is readonly'));
		          if (!this.active)
		              return rejection(new exceptions.TransactionInactive());
		          if (this._locked()) {
		              return new DexiePromise(function (resolve, reject) {
		                  _this._blockedFuncs.push([
		                      function () {
		                          _this._promise(mode, fn, bWriteLock).then(resolve, reject);
		                      },
		                      PSD,
		                  ]);
		              });
		          }
		          else if (bWriteLock) {
		              return newScope(function () {
		                  var p = new DexiePromise(function (resolve, reject) {
		                      _this._lock();
		                      var rv = fn(resolve, reject, _this);
		                      if (rv && rv.then)
		                          rv.then(resolve, reject);
		                  });
		                  p.finally(function () { return _this._unlock(); });
		                  p._lib = true;
		                  return p;
		              });
		          }
		          else {
		              var p = new DexiePromise(function (resolve, reject) {
		                  var rv = fn(resolve, reject, _this);
		                  if (rv && rv.then)
		                      rv.then(resolve, reject);
		              });
		              p._lib = true;
		              return p;
		          }
		      };
		      Transaction.prototype._root = function () {
		          return this.parent ? this.parent._root() : this;
		      };
		      Transaction.prototype.waitFor = function (promiseLike) {
		          var root = this._root();
		          var promise = DexiePromise.resolve(promiseLike);
		          if (root._waitingFor) {
		              root._waitingFor = root._waitingFor.then(function () { return promise; });
		          }
		          else {
		              root._waitingFor = promise;
		              root._waitingQueue = [];
		              var store = root.idbtrans.objectStore(root.storeNames[0]);
		              (function spin() {
		                  ++root._spinCount;
		                  while (root._waitingQueue.length)
		                      root._waitingQueue.shift()();
		                  if (root._waitingFor)
		                      store.get(-Infinity).onsuccess = spin;
		              })();
		          }
		          var currentWaitPromise = root._waitingFor;
		          return new DexiePromise(function (resolve, reject) {
		              promise
		                  .then(function (res) { return root._waitingQueue.push(wrap(resolve.bind(null, res))); }, function (err) { return root._waitingQueue.push(wrap(reject.bind(null, err))); })
		                  .finally(function () {
		                  if (root._waitingFor === currentWaitPromise) {
		                      root._waitingFor = null;
		                  }
		              });
		          });
		      };
		      Transaction.prototype.abort = function () {
		          if (this.active) {
		              this.active = false;
		              if (this.idbtrans)
		                  this.idbtrans.abort();
		              this._reject(new exceptions.Abort());
		          }
		      };
		      Transaction.prototype.table = function (tableName) {
		          var memoizedTables = this._memoizedTables || (this._memoizedTables = {});
		          if (hasOwn(memoizedTables, tableName))
		              return memoizedTables[tableName];
		          var tableSchema = this.schema[tableName];
		          if (!tableSchema) {
		              throw new exceptions.NotFound('Table ' + tableName + ' not part of transaction');
		          }
		          var transactionBoundTable = new this.db.Table(tableName, tableSchema, this);
		          transactionBoundTable.core = this.db.core.table(tableName);
		          memoizedTables[tableName] = transactionBoundTable;
		          return transactionBoundTable;
		      };
		      return Transaction;
		  }());

		  function createTransactionConstructor(db) {
		      return makeClassConstructor(Transaction.prototype, function Transaction(mode, storeNames, dbschema, chromeTransactionDurability, parent) {
		          var _this = this;
		          if (mode !== 'readonly')
		              storeNames.forEach(function (storeName) {
		                  var _a;
		                  var yProps = (_a = dbschema[storeName]) === null || _a === void 0 ? void 0 : _a.yProps;
		                  if (yProps)
		                      storeNames = storeNames.concat(yProps.map(function (p) { return p.updatesTable; }));
		              });
		          this.db = db;
		          this.mode = mode;
		          this.storeNames = storeNames;
		          this.schema = dbschema;
		          this.chromeTransactionDurability = chromeTransactionDurability;
		          this.idbtrans = null;
		          this.on = Events(this, 'complete', 'error', 'abort');
		          this.parent = parent || null;
		          this.active = true;
		          this._reculock = 0;
		          this._blockedFuncs = [];
		          this._resolve = null;
		          this._reject = null;
		          this._waitingFor = null;
		          this._waitingQueue = null;
		          this._spinCount = 0;
		          this._completion = new DexiePromise(function (resolve, reject) {
		              _this._resolve = resolve;
		              _this._reject = reject;
		          });
		          this._completion.then(function () {
		              _this.active = false;
		              _this.on.complete.fire();
		          }, function (e) {
		              var wasActive = _this.active;
		              _this.active = false;
		              _this.on.error.fire(e);
		              _this.parent
		                  ? _this.parent._reject(e)
		                  : wasActive && _this.idbtrans && _this.idbtrans.abort();
		              return rejection(e);
		          });
		      });
		  }

		  function createIndexSpec(name, keyPath, unique, multi, auto, compound, isPrimKey, type) {
		      return {
		          name: name,
		          keyPath: keyPath,
		          unique: unique,
		          multi: multi,
		          auto: auto,
		          compound: compound,
		          src: (unique && !isPrimKey ? '&' : '') +
		              (multi ? '*' : '') +
		              (auto ? '++' : '') +
		              nameFromKeyPath(keyPath),
		          type: type,
		      };
		  }
		  function nameFromKeyPath(keyPath) {
		      return typeof keyPath === 'string'
		          ? keyPath
		          : keyPath
		              ? '[' + [].join.call(keyPath, '+') + ']'
		              : '';
		  }

		  function createTableSchema(name, primKey, indexes) {
		      return {
		          name: name,
		          primKey: primKey,
		          indexes: indexes,
		          mappedClass: null,
		          idxByName: arrayToObject(indexes, function (index) { return [index.name, index]; }),
		      };
		  }

		  function safariMultiStoreFix(storeNames) {
		      return storeNames.length === 1 ? storeNames[0] : storeNames;
		  }
		  var getMaxKey = function (IdbKeyRange) {
		      try {
		          IdbKeyRange.only([[]]);
		          getMaxKey = function () { return [[]]; };
		          return [[]];
		      }
		      catch (e) {
		          getMaxKey = function () { return maxString; };
		          return maxString;
		      }
		  };

		  function getKeyExtractor(keyPath) {
		      if (keyPath == null) {
		          return function () { return undefined; };
		      }
		      else if (typeof keyPath === 'string') {
		          return getSinglePathKeyExtractor(keyPath);
		      }
		      else {
		          return function (obj) { return getByKeyPath(obj, keyPath); };
		      }
		  }
		  function getSinglePathKeyExtractor(keyPath) {
		      var split = keyPath.split('.');
		      if (split.length === 1) {
		          return function (obj) { return obj[keyPath]; };
		      }
		      else {
		          return function (obj) { return getByKeyPath(obj, keyPath); };
		      }
		  }

		  function arrayify(arrayLike) {
		      return [].slice.call(arrayLike);
		  }
		  var _id_counter = 0;
		  function getKeyPathAlias(keyPath) {
		      return keyPath == null
		          ? ':id'
		          : typeof keyPath === 'string'
		              ? keyPath
		              : "[".concat(keyPath.join('+'), "]");
		  }
		  function createDBCore(db, IdbKeyRange, tmpTrans) {
		      function extractSchema(db, trans) {
		          var tables = arrayify(db.objectStoreNames);
		          var tempStore = tables.length > 0 ? trans.objectStore(tables[0]) : {};
		          return {
		              schema: {
		                  name: db.name,
		                  tables: tables
		                      .map(function (table) { return trans.objectStore(table); })
		                      .map(function (store) {
		                      var keyPath = store.keyPath, autoIncrement = store.autoIncrement;
		                      var compound = isArray(keyPath);
		                      var outbound = keyPath == null;
		                      var indexByKeyPath = {};
		                      var result = {
		                          name: store.name,
		                          primaryKey: {
		                              name: null,
		                              isPrimaryKey: true,
		                              outbound: outbound,
		                              compound: compound,
		                              keyPath: keyPath,
		                              autoIncrement: autoIncrement,
		                              unique: true,
		                              extractKey: getKeyExtractor(keyPath),
		                          },
		                          indexes: arrayify(store.indexNames)
		                              .map(function (indexName) { return store.index(indexName); })
		                              .map(function (index) {
		                              var name = index.name, unique = index.unique, multiEntry = index.multiEntry, keyPath = index.keyPath;
		                              var compound = isArray(keyPath);
		                              var result = {
		                                  name: name,
		                                  compound: compound,
		                                  keyPath: keyPath,
		                                  unique: unique,
		                                  multiEntry: multiEntry,
		                                  extractKey: getKeyExtractor(keyPath),
		                              };
		                              indexByKeyPath[getKeyPathAlias(keyPath)] = result;
		                              return result;
		                          }),
		                          getIndexByKeyPath: function (keyPath) {
		                              return indexByKeyPath[getKeyPathAlias(keyPath)];
		                          },
		                      };
		                      indexByKeyPath[':id'] = result.primaryKey;
		                      if (keyPath != null) {
		                          indexByKeyPath[getKeyPathAlias(keyPath)] = result.primaryKey;
		                      }
		                      return result;
		                  }),
		              },
		              hasGetAll: tables.length > 0 &&
		                  'getAll' in tempStore &&
		                  !(typeof navigator !== 'undefined' &&
		                      /Safari/.test(navigator.userAgent) &&
		                      !/(Chrome\/|Edge\/)/.test(navigator.userAgent) &&
		                      [].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1] < 604),
		              hasIdb3Features: 'getAllRecords' in tempStore,
		          };
		      }
		      function makeIDBKeyRange(range) {
		          if (range.type === 3 )
		              return null;
		          if (range.type === 4 )
		              throw new Error('Cannot convert never type to IDBKeyRange');
		          var lower = range.lower, upper = range.upper, lowerOpen = range.lowerOpen, upperOpen = range.upperOpen;
		          var idbRange = lower === undefined
		              ? upper === undefined
		                  ? null
		                  : IdbKeyRange.upperBound(upper, !!upperOpen)
		              : upper === undefined
		                  ? IdbKeyRange.lowerBound(lower, !!lowerOpen)
		                  : IdbKeyRange.bound(lower, upper, !!lowerOpen, !!upperOpen);
		          return idbRange;
		      }
		      function createDbCoreTable(tableSchema) {
		          var tableName = tableSchema.name;
		          function mutate(_a) {
		              var trans = _a.trans, type = _a.type, keys = _a.keys, values = _a.values, range = _a.range;
		              return new Promise(function (resolve, reject) {
		                  resolve = wrap(resolve);
		                  var store = trans.objectStore(tableName);
		                  var outbound = store.keyPath == null;
		                  var isAddOrPut = type === 'put' || type === 'add';
		                  if (!isAddOrPut && type !== 'delete' && type !== 'deleteRange')
		                      throw new Error('Invalid operation type: ' + type);
		                  var length = (keys || values || { length: 1 }).length;
		                  if (keys && values && keys.length !== values.length) {
		                      throw new Error('Given keys array must have same length as given values array.');
		                  }
		                  if (length === 0)
		                      return resolve({
		                          numFailures: 0,
		                          failures: {},
		                          results: [],
		                          lastResult: undefined,
		                      });
		                  var req;
		                  var reqs = [];
		                  var failures = [];
		                  var numFailures = 0;
		                  var errorHandler = function (event) {
		                      ++numFailures;
		                      preventDefault(event);
		                  };
		                  if (type === 'deleteRange') {
		                      if (range.type === 4 )
		                          return resolve({
		                              numFailures: numFailures,
		                              failures: failures,
		                              results: [],
		                              lastResult: undefined,
		                          });
		                      if (range.type === 3 )
		                          reqs.push((req = store.clear()));
		                      else
		                          reqs.push((req = store.delete(makeIDBKeyRange(range))));
		                  }
		                  else {
		                      var _a = isAddOrPut
		                          ? outbound
		                              ? [values, keys]
		                              : [values, null]
		                          : [keys, null], args1 = _a[0], args2 = _a[1];
		                      if (isAddOrPut) {
		                          for (var i = 0; i < length; ++i) {
		                              reqs.push((req = (args2 && args2[i] !== undefined
		                                  ? store[type](args1[i], args2[i])
		                                  : store[type](args1[i]))));
		                              req.onerror = errorHandler;
		                          }
		                      }
		                      else {
		                          for (var i = 0; i < length; ++i) {
		                              reqs.push((req = store[type](args1[i])));
		                              req.onerror = errorHandler;
		                          }
		                      }
		                  }
		                  var done = function (event) {
		                      var lastResult = event.target.result;
		                      reqs.forEach(function (req, i) { return req.error != null && (failures[i] = req.error); });
		                      resolve({
		                          numFailures: numFailures,
		                          failures: failures,
		                          results: type === 'delete' ? keys : reqs.map(function (req) { return req.result; }),
		                          lastResult: lastResult,
		                      });
		                  };
		                  req.onerror = function (event) {
		                      errorHandler(event);
		                      done(event);
		                  };
		                  req.onsuccess = done;
		              });
		          }
		          function openCursor(_a) {
		              var trans = _a.trans, values = _a.values, query = _a.query, reverse = _a.reverse, unique = _a.unique;
		              return new Promise(function (resolve, reject) {
		                  resolve = wrap(resolve);
		                  var index = query.index, range = query.range;
		                  var store = trans.objectStore(tableName);
		                  var source = index.isPrimaryKey ? store : store.index(index.name);
		                  var direction = reverse
		                      ? unique
		                          ? 'prevunique'
		                          : 'prev'
		                      : unique
		                          ? 'nextunique'
		                          : 'next';
		                  var req = values || !('openKeyCursor' in source)
		                      ? source.openCursor(makeIDBKeyRange(range), direction)
		                      : source.openKeyCursor(makeIDBKeyRange(range), direction);
		                  req.onerror = eventRejectHandler(reject);
		                  req.onsuccess = wrap(function (ev) {
		                      var cursor = req.result;
		                      if (!cursor) {
		                          resolve(null);
		                          return;
		                      }
		                      cursor.___id = ++_id_counter;
		                      cursor.done = false;
		                      var _cursorContinue = cursor.continue.bind(cursor);
		                      var _cursorContinuePrimaryKey = cursor.continuePrimaryKey;
		                      if (_cursorContinuePrimaryKey)
		                          _cursorContinuePrimaryKey = _cursorContinuePrimaryKey.bind(cursor);
		                      var _cursorAdvance = cursor.advance.bind(cursor);
		                      var doThrowCursorIsNotStarted = function () {
		                          throw new Error('Cursor not started');
		                      };
		                      var doThrowCursorIsStopped = function () {
		                          throw new Error('Cursor not stopped');
		                      };
		                      cursor.trans = trans;
		                      cursor.stop =
		                          cursor.continue =
		                              cursor.continuePrimaryKey =
		                                  cursor.advance =
		                                      doThrowCursorIsNotStarted;
		                      cursor.fail = wrap(reject);
		                      cursor.next = function () {
		                          var _this = this;
		                          var gotOne = 1;
		                          return this.start(function () {
		                              return gotOne-- ? _this.continue() : _this.stop();
		                          }).then(function () { return _this; });
		                      };
		                      cursor.start = function (callback) {
		                          var iterationPromise = new Promise(function (resolveIteration, rejectIteration) {
		                              resolveIteration = wrap(resolveIteration);
		                              req.onerror = eventRejectHandler(rejectIteration);
		                              cursor.fail = rejectIteration;
		                              cursor.stop = function (value) {
		                                  cursor.stop =
		                                      cursor.continue =
		                                          cursor.continuePrimaryKey =
		                                              cursor.advance =
		                                                  doThrowCursorIsStopped;
		                                  resolveIteration(value);
		                              };
		                          });
		                          var guardedCallback = function () {
		                              if (req.result) {
		                                  try {
		                                      callback();
		                                  }
		                                  catch (err) {
		                                      cursor.fail(err);
		                                  }
		                              }
		                              else {
		                                  cursor.done = true;
		                                  cursor.start = function () {
		                                      throw new Error('Cursor behind last entry');
		                                  };
		                                  cursor.stop();
		                              }
		                          };
		                          req.onsuccess = wrap(function (ev) {
		                              req.onsuccess = guardedCallback;
		                              guardedCallback();
		                          });
		                          cursor.continue = _cursorContinue;
		                          cursor.continuePrimaryKey = _cursorContinuePrimaryKey;
		                          cursor.advance = _cursorAdvance;
		                          guardedCallback();
		                          return iterationPromise;
		                      };
		                      resolve(cursor);
		                  }, reject);
		              });
		          }
		          function query(hasGetAll, hasIdb3Features) {
		              return function (request) {
		                  return new Promise(function (resolve, reject) {
		                      var _a;
		                      resolve = wrap(resolve);
		                      var trans = request.trans, values = request.values, limit = request.limit, query = request.query;
		                      var direction = (_a = request.direction) !== null && _a !== void 0 ? _a : 'next';
		                      var nonInfinitLimit = limit === Infinity ? undefined : limit;
		                      var index = query.index, range = query.range;
		                      var store = trans.objectStore(tableName);
		                      var source = index.isPrimaryKey ? store : store.index(index.name);
		                      var idbKeyRange = makeIDBKeyRange(range);
		                      if (limit === 0)
		                          return resolve({ result: [] });
		                      if (hasIdb3Features) {
		                          var options = {
		                              query: idbKeyRange,
		                              count: nonInfinitLimit,
		                              direction: direction,
		                          };
		                          var req = values
		                              ? source.getAll(options)
		                              : source.getAllKeys(options);
		                          req.onsuccess = function (event) { return resolve({ result: event.target.result }); };
		                          req.onerror = eventRejectHandler(reject);
		                      }
		                      else if (hasGetAll && direction === 'next') {
		                          var req = values
		                              ? source.getAll(idbKeyRange, nonInfinitLimit)
		                              : source.getAllKeys(idbKeyRange, nonInfinitLimit);
		                          req.onsuccess = function (event) {
		                              return resolve({ result: event.target.result });
		                          };
		                          req.onerror = eventRejectHandler(reject);
		                      }
		                      else {
		                          var count_1 = 0;
		                          var req_1 = values || !('openKeyCursor' in source)
		                              ? source.openCursor(idbKeyRange, direction)
		                              : source.openKeyCursor(idbKeyRange, direction);
		                          var result_1 = [];
		                          req_1.onsuccess = function () {
		                              var cursor = req_1.result;
		                              if (!cursor)
		                                  return resolve({ result: result_1 });
		                              result_1.push(values ? cursor.value : cursor.primaryKey);
		                              if (++count_1 === limit)
		                                  return resolve({ result: result_1 });
		                              cursor.continue();
		                          };
		                          req_1.onerror = eventRejectHandler(reject);
		                      }
		                  });
		              };
		          }
		          return {
		              name: tableName,
		              schema: tableSchema,
		              mutate: mutate,
		              getMany: function (_a) {
		                  var trans = _a.trans, keys = _a.keys;
		                  return new Promise(function (resolve, reject) {
		                      resolve = wrap(resolve);
		                      var store = trans.objectStore(tableName);
		                      var length = keys.length;
		                      var result = new Array(length);
		                      var keyCount = 0;
		                      var callbackCount = 0;
		                      var req;
		                      var successHandler = function (event) {
		                          var req = event.target;
		                          if ((result[req._pos] = req.result) != null)
		                              ;
		                          if (++callbackCount === keyCount)
		                              resolve(result);
		                      };
		                      var errorHandler = eventRejectHandler(reject);
		                      for (var i = 0; i < length; ++i) {
		                          var key = keys[i];
		                          if (key != null) {
		                              req = store.get(keys[i]);
		                              req._pos = i;
		                              req.onsuccess = successHandler;
		                              req.onerror = errorHandler;
		                              ++keyCount;
		                          }
		                      }
		                      if (keyCount === 0)
		                          resolve(result);
		                  });
		              },
		              get: function (_a) {
		                  var trans = _a.trans, key = _a.key;
		                  return new Promise(function (resolve, reject) {
		                      resolve = wrap(resolve);
		                      var store = trans.objectStore(tableName);
		                      var req = store.get(key);
		                      req.onsuccess = function (event) { return resolve(event.target.result); };
		                      req.onerror = eventRejectHandler(reject);
		                  });
		              },
		              query: query(hasGetAll, hasIdb3Features),
		              openCursor: openCursor,
		              count: function (_a) {
		                  var query = _a.query, trans = _a.trans;
		                  var index = query.index, range = query.range;
		                  return new Promise(function (resolve, reject) {
		                      var store = trans.objectStore(tableName);
		                      var source = index.isPrimaryKey ? store : store.index(index.name);
		                      var idbKeyRange = makeIDBKeyRange(range);
		                      var req = idbKeyRange ? source.count(idbKeyRange) : source.count();
		                      req.onsuccess = wrap(function (ev) {
		                          return resolve(ev.target.result);
		                      });
		                      req.onerror = eventRejectHandler(reject);
		                  });
		              },
		          };
		      }
		      var _a = extractSchema(db, tmpTrans), schema = _a.schema, hasGetAll = _a.hasGetAll, hasIdb3Features = _a.hasIdb3Features;
		      var tables = schema.tables.map(function (tableSchema) {
		          return createDbCoreTable(tableSchema);
		      });
		      var tableMap = {};
		      tables.forEach(function (table) { return (tableMap[table.name] = table); });
		      return {
		          stack: 'dbcore',
		          transaction: db.transaction.bind(db),
		          table: function (name) {
		              var result = tableMap[name];
		              if (!result)
		                  throw new Error("Table '".concat(name, "' not found"));
		              return tableMap[name];
		          },
		          MIN_KEY: -Infinity,
		          MAX_KEY: getMaxKey(IdbKeyRange),
		          schema: schema,
		      };
		  }

		  function createMiddlewareStack(stackImpl, middlewares) {
		      return middlewares.reduce(function (down, _a) {
		          var create = _a.create;
		          return (__assign(__assign({}, down), create(down)));
		      }, stackImpl);
		  }
		  function createMiddlewareStacks(middlewares, idbdb, _a, tmpTrans) {
		      var IDBKeyRange = _a.IDBKeyRange; _a.indexedDB;
		      var dbcore = createMiddlewareStack(createDBCore(idbdb, IDBKeyRange, tmpTrans), middlewares.dbcore);
		      return {
		          dbcore: dbcore,
		      };
		  }
		  function generateMiddlewareStacks(db, tmpTrans) {
		      var idbdb = tmpTrans.db;
		      var stacks = createMiddlewareStacks(db._middlewares, idbdb, db._deps, tmpTrans);
		      db.core = stacks.dbcore;
		      db.tables.forEach(function (table) {
		          var tableName = table.name;
		          if (db.core.schema.tables.some(function (tbl) { return tbl.name === tableName; })) {
		              table.core = db.core.table(tableName);
		              if (db[tableName] instanceof db.Table) {
		                  db[tableName].core = table.core;
		              }
		          }
		      });
		  }

		  function setApiOnPlace(db, objs, tableNames, dbschema) {
		      tableNames.forEach(function (tableName) {
		          var schema = dbschema[tableName];
		          objs.forEach(function (obj) {
		              var propDesc = getPropertyDescriptor(obj, tableName);
		              if (!propDesc || ('value' in propDesc && propDesc.value === undefined)) {
		                  if (obj === db.Transaction.prototype || obj instanceof db.Transaction) {
		                      setProp(obj, tableName, {
		                          get: function () {
		                              return this.table(tableName);
		                          },
		                          set: function (value) {
		                              defineProperty(this, tableName, {
		                                  value: value,
		                                  writable: true,
		                                  configurable: true,
		                                  enumerable: true,
		                              });
		                          },
		                      });
		                  }
		                  else {
		                      obj[tableName] = new db.Table(tableName, schema);
		                  }
		              }
		          });
		      });
		  }
		  function removeTablesApi(db, objs) {
		      objs.forEach(function (obj) {
		          for (var key in obj) {
		              if (obj[key] instanceof db.Table)
		                  delete obj[key];
		          }
		      });
		  }
		  function lowerVersionFirst(a, b) {
		      return a._cfg.version - b._cfg.version;
		  }
		  function runUpgraders(db, oldVersion, idbUpgradeTrans, reject) {
		      var globalSchema = db._dbSchema;
		      if (idbUpgradeTrans.objectStoreNames.contains('$meta') &&
		          !globalSchema.$meta) {
		          globalSchema.$meta = createTableSchema('$meta', parseIndexSyntax('')[0], []);
		          db._storeNames.push('$meta');
		      }
		      var trans = db._createTransaction('readwrite', db._storeNames, globalSchema);
		      trans.create(idbUpgradeTrans);
		      trans._completion.catch(reject);
		      var rejectTransaction = trans._reject.bind(trans);
		      var transless = PSD.transless || PSD;
		      newScope(function () {
		          PSD.trans = trans;
		          PSD.transless = transless;
		          if (oldVersion === 0) {
		              keys(globalSchema).forEach(function (tableName) {
		                  createTable(idbUpgradeTrans, tableName, globalSchema[tableName].primKey, globalSchema[tableName].indexes);
		              });
		              generateMiddlewareStacks(db, idbUpgradeTrans);
		              DexiePromise.follow(function () { return db.on.populate.fire(trans); }).catch(rejectTransaction);
		          }
		          else {
		              generateMiddlewareStacks(db, idbUpgradeTrans);
		              return getExistingVersion(db, trans, oldVersion)
		                  .then(function (oldVersion) {
		                  return updateTablesAndIndexes(db, oldVersion, trans, idbUpgradeTrans);
		              })
		                  .catch(rejectTransaction);
		          }
		      });
		  }
		  function patchCurrentVersion(db, idbUpgradeTrans) {
		      createMissingTables(db._dbSchema, idbUpgradeTrans);
		      if (idbUpgradeTrans.db.version % 10 === 0 &&
		          !idbUpgradeTrans.objectStoreNames.contains('$meta')) {
		          idbUpgradeTrans.db
		              .createObjectStore('$meta')
		              .add(Math.ceil(idbUpgradeTrans.db.version / 10 - 1), 'version');
		      }
		      var globalSchema = buildGlobalSchema(db, db.idbdb, idbUpgradeTrans);
		      adjustToExistingIndexNames(db, db._dbSchema, idbUpgradeTrans);
		      var diff = getSchemaDiff(globalSchema, db._dbSchema);
		      var _loop_1 = function (tableChange) {
		          if (tableChange.change.length || tableChange.recreate) {
		              console.warn("Unable to patch indexes of table ".concat(tableChange.name, " because it has changes on the type of index or primary key."));
		              return { value: void 0 };
		          }
		          var store = idbUpgradeTrans.objectStore(tableChange.name);
		          tableChange.add.forEach(function (idx) {
		              if (debug)
		                  console.debug("Dexie upgrade patch: Creating missing index ".concat(tableChange.name, ".").concat(idx.src));
		              addIndex(store, idx);
		          });
		      };
		      for (var _i = 0, _a = diff.change; _i < _a.length; _i++) {
		          var tableChange = _a[_i];
		          var state_1 = _loop_1(tableChange);
		          if (typeof state_1 === "object")
		              return state_1.value;
		      }
		  }
		  function getExistingVersion(db, trans, oldVersion) {
		      if (trans.storeNames.includes('$meta')) {
		          return trans
		              .table('$meta')
		              .get('version')
		              .then(function (metaVersion) {
		              return metaVersion != null ? metaVersion : oldVersion;
		          });
		      }
		      else {
		          return DexiePromise.resolve(oldVersion);
		      }
		  }
		  function updateTablesAndIndexes(db, oldVersion, trans, idbUpgradeTrans) {
		      var queue = [];
		      var versions = db._versions;
		      var globalSchema = (db._dbSchema = buildGlobalSchema(db, db.idbdb, idbUpgradeTrans));
		      var versToRun = versions.filter(function (v) { return v._cfg.version >= oldVersion; });
		      if (versToRun.length === 0) {
		          return DexiePromise.resolve();
		      }
		      versToRun.forEach(function (version) {
		          queue.push(function () {
		              var oldSchema = globalSchema;
		              var newSchema = version._cfg.dbschema;
		              adjustToExistingIndexNames(db, oldSchema, idbUpgradeTrans);
		              adjustToExistingIndexNames(db, newSchema, idbUpgradeTrans);
		              globalSchema = db._dbSchema = newSchema;
		              var diff = getSchemaDiff(oldSchema, newSchema);
		              diff.add.forEach(function (tuple) {
		                  createTable(idbUpgradeTrans, tuple[0], tuple[1].primKey, tuple[1].indexes);
		              });
		              diff.change.forEach(function (change) {
		                  if (change.recreate) {
		                      throw new exceptions.Upgrade('Not yet support for changing primary key');
		                  }
		                  else {
		                      var store_1 = idbUpgradeTrans.objectStore(change.name);
		                      change.add.forEach(function (idx) { return addIndex(store_1, idx); });
		                      change.change.forEach(function (idx) {
		                          store_1.deleteIndex(idx.name);
		                          addIndex(store_1, idx);
		                      });
		                      change.del.forEach(function (idxName) { return store_1.deleteIndex(idxName); });
		                  }
		              });
		              var contentUpgrade = version._cfg.contentUpgrade;
		              if (contentUpgrade && version._cfg.version > oldVersion) {
		                  generateMiddlewareStacks(db, idbUpgradeTrans);
		                  trans._memoizedTables = {};
		                  var upgradeSchema_1 = shallowClone(newSchema);
		                  diff.del.forEach(function (table) {
		                      upgradeSchema_1[table] = oldSchema[table];
		                  });
		                  removeTablesApi(db, [db.Transaction.prototype]);
		                  setApiOnPlace(db, [db.Transaction.prototype], keys(upgradeSchema_1), upgradeSchema_1);
		                  trans.schema = upgradeSchema_1;
		                  var contentUpgradeIsAsync_1 = isAsyncFunction(contentUpgrade);
		                  if (contentUpgradeIsAsync_1) {
		                      incrementExpectedAwaits();
		                  }
		                  var returnValue_1;
		                  var promiseFollowed = DexiePromise.follow(function () {
		                      returnValue_1 = contentUpgrade(trans);
		                      if (returnValue_1) {
		                          if (contentUpgradeIsAsync_1) {
		                              var decrementor = decrementExpectedAwaits.bind(null, null);
		                              returnValue_1.then(decrementor, decrementor);
		                          }
		                      }
		                  });
		                  return returnValue_1 && typeof returnValue_1.then === 'function'
		                      ? DexiePromise.resolve(returnValue_1)
		                      : promiseFollowed.then(function () { return returnValue_1; });
		              }
		          });
		          queue.push(function (idbtrans) {
		              var newSchema = version._cfg.dbschema;
		              deleteRemovedTables(newSchema, idbtrans);
		              removeTablesApi(db, [db.Transaction.prototype]);
		              setApiOnPlace(db, [db.Transaction.prototype], db._storeNames, db._dbSchema);
		              trans.schema = db._dbSchema;
		          });
		          queue.push(function (idbtrans) {
		              if (db.idbdb.objectStoreNames.contains('$meta')) {
		                  if (Math.ceil(db.idbdb.version / 10) === version._cfg.version) {
		                      db.idbdb.deleteObjectStore('$meta');
		                      delete db._dbSchema.$meta;
		                      db._storeNames = db._storeNames.filter(function (name) { return name !== '$meta'; });
		                  }
		                  else {
		                      idbtrans.objectStore('$meta').put(version._cfg.version, 'version');
		                  }
		              }
		          });
		      });
		      function runQueue() {
		          return queue.length
		              ? DexiePromise.resolve(queue.shift()(trans.idbtrans)).then(runQueue)
		              : DexiePromise.resolve();
		      }
		      return runQueue().then(function () {
		          createMissingTables(globalSchema, idbUpgradeTrans);
		      });
		  }
		  function getSchemaDiff(oldSchema, newSchema) {
		      var diff = {
		          del: [],
		          add: [],
		          change: [],
		      };
		      var table;
		      for (table in oldSchema) {
		          if (!newSchema[table])
		              diff.del.push(table);
		      }
		      for (table in newSchema) {
		          var oldDef = oldSchema[table], newDef = newSchema[table];
		          if (!oldDef) {
		              diff.add.push([table, newDef]);
		          }
		          else {
		              var change = {
		                  name: table,
		                  def: newDef,
		                  recreate: false,
		                  del: [],
		                  add: [],
		                  change: [],
		              };
		              if (
		              '' + (oldDef.primKey.keyPath || '') !==
		                  '' + (newDef.primKey.keyPath || '') ||
		                  oldDef.primKey.auto !== newDef.primKey.auto) {
		                  change.recreate = true;
		                  diff.change.push(change);
		              }
		              else {
		                  var oldIndexes = oldDef.idxByName;
		                  var newIndexes = newDef.idxByName;
		                  var idxName = void 0;
		                  for (idxName in oldIndexes) {
		                      if (!newIndexes[idxName])
		                          change.del.push(idxName);
		                  }
		                  for (idxName in newIndexes) {
		                      var oldIdx = oldIndexes[idxName], newIdx = newIndexes[idxName];
		                      if (!oldIdx)
		                          change.add.push(newIdx);
		                      else if (oldIdx.src !== newIdx.src)
		                          change.change.push(newIdx);
		                  }
		                  if (change.del.length > 0 ||
		                      change.add.length > 0 ||
		                      change.change.length > 0) {
		                      diff.change.push(change);
		                  }
		              }
		          }
		      }
		      return diff;
		  }
		  function createTable(idbtrans, tableName, primKey, indexes) {
		      var store = idbtrans.db.createObjectStore(tableName, primKey.keyPath
		          ? { keyPath: primKey.keyPath, autoIncrement: primKey.auto }
		          : { autoIncrement: primKey.auto });
		      indexes.forEach(function (idx) { return addIndex(store, idx); });
		      return store;
		  }
		  function createMissingTables(newSchema, idbtrans) {
		      keys(newSchema).forEach(function (tableName) {
		          if (!idbtrans.db.objectStoreNames.contains(tableName)) {
		              if (debug)
		                  console.debug('Dexie: Creating missing table', tableName);
		              createTable(idbtrans, tableName, newSchema[tableName].primKey, newSchema[tableName].indexes);
		          }
		      });
		  }
		  function deleteRemovedTables(newSchema, idbtrans) {
		      [].slice
		          .call(idbtrans.db.objectStoreNames)
		          .forEach(function (storeName) {
		          return newSchema[storeName] == null && idbtrans.db.deleteObjectStore(storeName);
		      });
		  }
		  function addIndex(store, idx) {
		      store.createIndex(idx.name, idx.keyPath, {
		          unique: idx.unique,
		          multiEntry: idx.multi,
		      });
		  }
		  function buildGlobalSchema(db, idbdb, tmpTrans) {
		      var globalSchema = {};
		      var dbStoreNames = slice(idbdb.objectStoreNames, 0);
		      dbStoreNames.forEach(function (storeName) {
		          var store = tmpTrans.objectStore(storeName);
		          var keyPath = store.keyPath;
		          var primKey = createIndexSpec(nameFromKeyPath(keyPath), keyPath || '', true, false, !!store.autoIncrement, keyPath && typeof keyPath !== 'string', true);
		          var indexes = [];
		          for (var j = 0; j < store.indexNames.length; ++j) {
		              var idbindex = store.index(store.indexNames[j]);
		              keyPath = idbindex.keyPath;
		              var index = createIndexSpec(idbindex.name, keyPath, !!idbindex.unique, !!idbindex.multiEntry, false, keyPath && typeof keyPath !== 'string', false);
		              indexes.push(index);
		          }
		          globalSchema[storeName] = createTableSchema(storeName, primKey, indexes);
		      });
		      return globalSchema;
		  }
		  function readGlobalSchema(db, idbdb, tmpTrans) {
		      db.verno = idbdb.version / 10;
		      var globalSchema = (db._dbSchema = buildGlobalSchema(db, idbdb, tmpTrans));
		      db._storeNames = slice(idbdb.objectStoreNames, 0);
		      setApiOnPlace(db, [db._allTables], keys(globalSchema), globalSchema);
		  }
		  function verifyInstalledSchema(db, tmpTrans) {
		      var installedSchema = buildGlobalSchema(db, db.idbdb, tmpTrans);
		      var diff = getSchemaDiff(installedSchema, db._dbSchema);
		      return !(diff.add.length ||
		          diff.change.some(function (ch) { return ch.add.length || ch.change.length; }));
		  }
		  function adjustToExistingIndexNames(db, schema, idbtrans) {
		      var storeNames = idbtrans.db.objectStoreNames;
		      for (var i = 0; i < storeNames.length; ++i) {
		          var storeName = storeNames[i];
		          var store = idbtrans.objectStore(storeName);
		          db._hasGetAll = 'getAll' in store;
		          for (var j = 0; j < store.indexNames.length; ++j) {
		              var indexName = store.indexNames[j];
		              var keyPath = store.index(indexName).keyPath;
		              var dexieName = typeof keyPath === 'string'
		                  ? keyPath
		                  : '[' + slice(keyPath).join('+') + ']';
		              if (schema[storeName]) {
		                  var indexSpec = schema[storeName].idxByName[dexieName];
		                  if (indexSpec) {
		                      indexSpec.name = indexName;
		                      delete schema[storeName].idxByName[dexieName];
		                      schema[storeName].idxByName[indexName] = indexSpec;
		                  }
		              }
		          }
		      }
		      if (typeof navigator !== 'undefined' &&
		          /Safari/.test(navigator.userAgent) &&
		          !/(Chrome\/|Edge\/)/.test(navigator.userAgent) &&
		          _global.WorkerGlobalScope &&
		          _global instanceof _global.WorkerGlobalScope &&
		          [].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1] < 604) {
		          db._hasGetAll = false;
		      }
		  }
		  function parseIndexSyntax(primKeyAndIndexes) {
		      return primKeyAndIndexes.split(',').map(function (index, indexNum) {
		          var _a;
		          var typeSplit = index.split(':');
		          var type = (_a = typeSplit[1]) === null || _a === void 0 ? void 0 : _a.trim();
		          index = typeSplit[0].trim();
		          var name = index.replace(/([&*]|\+\+)/g, '');
		          var keyPath = /^\[/.test(name)
		              ? name.match(/^\[(.*)\]$/)[1].split('+')
		              : name;
		          return createIndexSpec(name, keyPath || null, /\&/.test(index), /\*/.test(index), /\+\+/.test(index), isArray(keyPath), indexNum === 0, type);
		      });
		  }

		  var Version =  (function () {
		      function Version() {
		      }
		      Version.prototype._createTableSchema = function (name, primKey, indexes) {
		          return createTableSchema(name, primKey, indexes);
		      };
		      Version.prototype._parseIndexSyntax = function (primKeyAndIndexes) {
		          return parseIndexSyntax(primKeyAndIndexes);
		      };
		      Version.prototype._parseStoresSpec = function (stores, outSchema) {
		          var _this = this;
		          keys(stores).forEach(function (tableName) {
		              if (stores[tableName] !== null) {
		                  var indexes = _this._parseIndexSyntax(stores[tableName]);
		                  var primKey = indexes.shift();
		                  if (!primKey) {
		                      throw new exceptions.Schema('Invalid schema for table ' + tableName + ': ' + stores[tableName]);
		                  }
		                  primKey.unique = true;
		                  if (primKey.multi)
		                      throw new exceptions.Schema('Primary key cannot be multiEntry*');
		                  indexes.forEach(function (idx) {
		                      if (idx.auto)
		                          throw new exceptions.Schema('Only primary key can be marked as autoIncrement (++)');
		                      if (!idx.keyPath)
		                          throw new exceptions.Schema('Index must have a name and cannot be an empty string');
		                  });
		                  var tblSchema = _this._createTableSchema(tableName, primKey, indexes);
		                  outSchema[tableName] = tblSchema;
		              }
		          });
		      };
		      Version.prototype.stores = function (stores) {
		          var db = this.db;
		          this._cfg.storesSource = this._cfg.storesSource
		              ? extend(this._cfg.storesSource, stores)
		              : stores;
		          var versions = db._versions;
		          var storesSpec = {};
		          var dbschema = {};
		          versions.forEach(function (version) {
		              extend(storesSpec, version._cfg.storesSource);
		              dbschema = version._cfg.dbschema = {};
		              version._parseStoresSpec(storesSpec, dbschema);
		          });
		          db._dbSchema = dbschema;
		          removeTablesApi(db, [db._allTables, db, db.Transaction.prototype]);
		          setApiOnPlace(db, [db._allTables, db, db.Transaction.prototype, this._cfg.tables], keys(dbschema), dbschema);
		          db._storeNames = keys(dbschema);
		          return this;
		      };
		      Version.prototype.upgrade = function (upgradeFunction) {
		          this._cfg.contentUpgrade = promisableChain(this._cfg.contentUpgrade || nop, upgradeFunction);
		          return this;
		      };
		      return Version;
		  }());

		  function createVersionConstructor(db) {
		      return makeClassConstructor(Version.prototype, function Version(versionNumber) {
		          this.db = db;
		          this._cfg = {
		              version: versionNumber,
		              storesSource: null,
		              dbschema: {},
		              tables: {},
		              contentUpgrade: null,
		          };
		      });
		  }

		  var connections = createConnectionsManager();
		  function createConnectionsManager() {
		      if (typeof FinalizationRegistry !== 'undefined' &&
		          typeof WeakRef !== 'undefined') {
		          var _refs_1 = new Set();
		          var _registry_1 = new FinalizationRegistry(function (ref) {
		              _refs_1.delete(ref);
		          });
		          var toArray = function () {
		              return Array.from(_refs_1)
		                  .map(function (ref) { return ref.deref(); })
		                  .filter(function (db) { return db !== undefined; });
		          };
		          var add = function (db) {
		              var ref = new WeakRef(db._novip);
		              _refs_1.add(ref);
		              _registry_1.register(db._novip, ref, ref);
		              if (_refs_1.size > db._options.maxConnections) {
		                  var oldestRef = _refs_1.values().next().value;
		                  _refs_1.delete(oldestRef);
		                  _registry_1.unregister(oldestRef);
		              }
		          };
		          var remove = function (db) {
		              if (!db)
		                  return;
		              var iterator = _refs_1.values();
		              var result = iterator.next();
		              while (!result.done) {
		                  var ref = result.value;
		                  if (ref.deref() === db._novip) {
		                      _refs_1.delete(ref);
		                      _registry_1.unregister(ref);
		                      return;
		                  }
		                  result = iterator.next();
		              }
		          };
		          return { toArray: toArray, add: add, remove: remove };
		      }
		      else {
		          var connections_1 = [];
		          var toArray = function () { return connections_1; };
		          var add = function (db) {
		              connections_1.push(db._novip);
		          };
		          var remove = function (db) {
		              if (!db)
		                  return;
		              var index = connections_1.indexOf(db._novip);
		              if (index !== -1) {
		                  connections_1.splice(index, 1);
		              }
		          };
		          return { toArray: toArray, add: add, remove: remove };
		      }
		  }

		  function getDbNamesTable(indexedDB, IDBKeyRange) {
		      var dbNamesDB = indexedDB['_dbNamesDB'];
		      if (!dbNamesDB) {
		          dbNamesDB = indexedDB['_dbNamesDB'] = new Dexie$1(DBNAMES_DB, {
		              addons: [],
		              indexedDB: indexedDB,
		              IDBKeyRange: IDBKeyRange,
		          });
		          dbNamesDB.version(1).stores({ dbnames: 'name' });
		      }
		      return dbNamesDB.table('dbnames');
		  }
		  function hasDatabasesNative(indexedDB) {
		      return indexedDB && typeof indexedDB.databases === 'function';
		  }
		  function getDatabaseNames(_a) {
		      var indexedDB = _a.indexedDB, IDBKeyRange = _a.IDBKeyRange;
		      return hasDatabasesNative(indexedDB)
		          ? Promise.resolve(indexedDB.databases()).then(function (infos) {
		              return infos
		                  .map(function (info) { return info.name; })
		                  .filter(function (name) { return name !== DBNAMES_DB; });
		          })
		          : getDbNamesTable(indexedDB, IDBKeyRange).toCollection().primaryKeys();
		  }
		  function _onDatabaseCreated(_a, name) {
		      var indexedDB = _a.indexedDB, IDBKeyRange = _a.IDBKeyRange;
		      !hasDatabasesNative(indexedDB) &&
		          name !== DBNAMES_DB &&
		          getDbNamesTable(indexedDB, IDBKeyRange).put({ name: name }).catch(nop);
		  }
		  function _onDatabaseDeleted(_a, name) {
		      var indexedDB = _a.indexedDB, IDBKeyRange = _a.IDBKeyRange;
		      !hasDatabasesNative(indexedDB) &&
		          name !== DBNAMES_DB &&
		          getDbNamesTable(indexedDB, IDBKeyRange).delete(name).catch(nop);
		  }

		  function vip(fn) {
		      return newScope(function () {
		          PSD.letThrough = true;
		          return fn();
		      });
		  }

		  function idbReady() {
		      var isSafari = !navigator.userAgentData &&
		          /Safari\//.test(navigator.userAgent) &&
		          !/Chrom(e|ium)\//.test(navigator.userAgent);
		      if (!isSafari || !indexedDB.databases)
		          return Promise.resolve();
		      var intervalId;
		      return new Promise(function (resolve) {
		          var tryIdb = function () { return indexedDB.databases().finally(resolve); };
		          intervalId = setInterval(tryIdb, 100);
		          tryIdb();
		      }).finally(function () { return clearInterval(intervalId); });
		  }

		  var _a;
		  function isEmptyRange(node) {
		      return !('from' in node);
		  }
		  var RangeSet = function (fromOrTree, to) {
		      if (this) {
		          extend(this, arguments.length
		              ? { d: 1, from: fromOrTree, to: arguments.length > 1 ? to : fromOrTree }
		              : { d: 0 });
		      }
		      else {
		          var rv = new RangeSet();
		          if (fromOrTree && 'd' in fromOrTree) {
		              extend(rv, fromOrTree);
		          }
		          return rv;
		      }
		  };
		  props(RangeSet.prototype, (_a = {
		          add: function (rangeSet) {
		              mergeRanges(this, rangeSet);
		              return this;
		          },
		          addKey: function (key) {
		              addRange(this, key, key);
		              return this;
		          },
		          addKeys: function (keys) {
		              var _this = this;
		              keys.forEach(function (key) { return addRange(_this, key, key); });
		              return this;
		          },
		          hasKey: function (key) {
		              var node = getRangeSetIterator(this).next(key).value;
		              return node && cmp(node.from, key) <= 0 && cmp(node.to, key) >= 0;
		          }
		      },
		      _a[iteratorSymbol] = function () {
		          return getRangeSetIterator(this);
		      },
		      _a));
		  function addRange(target, from, to) {
		      var diff = cmp(from, to);
		      if (isNaN(diff))
		          return;
		      if (diff > 0)
		          throw RangeError();
		      if (isEmptyRange(target))
		          return extend(target, { from: from, to: to, d: 1 });
		      var left = target.l;
		      var right = target.r;
		      if (cmp(to, target.from) < 0) {
		          left
		              ? addRange(left, from, to)
		              : (target.l = { from: from, to: to, d: 1, l: null, r: null });
		          return rebalance(target);
		      }
		      if (cmp(from, target.to) > 0) {
		          right
		              ? addRange(right, from, to)
		              : (target.r = { from: from, to: to, d: 1, l: null, r: null });
		          return rebalance(target);
		      }
		      if (cmp(from, target.from) < 0) {
		          target.from = from;
		          target.l = null;
		          target.d = right ? right.d + 1 : 1;
		      }
		      if (cmp(to, target.to) > 0) {
		          target.to = to;
		          target.r = null;
		          target.d = target.l ? target.l.d + 1 : 1;
		      }
		      var rightWasCutOff = !target.r;
		      if (left && !target.l) {
		          mergeRanges(target, left);
		      }
		      if (right && rightWasCutOff) {
		          mergeRanges(target, right);
		      }
		  }
		  function mergeRanges(target, newSet) {
		      function _addRangeSet(target, _a) {
		          var from = _a.from, to = _a.to, l = _a.l, r = _a.r;
		          addRange(target, from, to);
		          if (l)
		              _addRangeSet(target, l);
		          if (r)
		              _addRangeSet(target, r);
		      }
		      if (!isEmptyRange(newSet))
		          _addRangeSet(target, newSet);
		  }
		  function rangesOverlap(rangeSet1, rangeSet2) {
		      var i1 = getRangeSetIterator(rangeSet2);
		      var nextResult1 = i1.next();
		      if (nextResult1.done)
		          return false;
		      var a = nextResult1.value;
		      var i2 = getRangeSetIterator(rangeSet1);
		      var nextResult2 = i2.next(a.from);
		      var b = nextResult2.value;
		      while (!nextResult1.done && !nextResult2.done) {
		          if (cmp(b.from, a.to) <= 0 && cmp(b.to, a.from) >= 0)
		              return true;
		          cmp(a.from, b.from) < 0
		              ? (a = (nextResult1 = i1.next(b.from)).value)
		              : (b = (nextResult2 = i2.next(a.from)).value);
		      }
		      return false;
		  }
		  function getRangeSetIterator(node) {
		      var state = isEmptyRange(node)
		          ? null
		          : { s: 0, n: node };
		      return {
		          next: function (key) {
		              var keyProvided = arguments.length > 0;
		              while (state) {
		                  switch (state.s) {
		                      case 0:
		                          state.s = 1;
		                          if (keyProvided) {
		                              while (state.n.l && cmp(key, state.n.from) < 0)
		                                  state = { up: state, n: state.n.l, s: 1 };
		                          }
		                          else {
		                              while (state.n.l)
		                                  state = { up: state, n: state.n.l, s: 1 };
		                          }
		                      case 1:
		                          state.s = 2;
		                          if (!keyProvided || cmp(key, state.n.to) <= 0)
		                              return { value: state.n, done: false };
		                      case 2:
		                          if (state.n.r) {
		                              state.s = 3;
		                              state = { up: state, n: state.n.r, s: 0 };
		                              continue;
		                          }
		                      case 3:
		                          state = state.up;
		                  }
		              }
		              return { done: true };
		          },
		      };
		  }
		  function rebalance(target) {
		      var _a, _b;
		      var diff = (((_a = target.r) === null || _a === void 0 ? void 0 : _a.d) || 0) - (((_b = target.l) === null || _b === void 0 ? void 0 : _b.d) || 0);
		      var r = diff > 1 ? 'r' : diff < -1 ? 'l' : '';
		      if (r) {
		          var l = r === 'r' ? 'l' : 'r';
		          var rootClone = __assign({}, target);
		          var oldRootRight = target[r];
		          target.from = oldRootRight.from;
		          target.to = oldRootRight.to;
		          target[r] = oldRootRight[r];
		          rootClone[r] = oldRootRight[l];
		          target[l] = rootClone;
		          rootClone.d = computeDepth(rootClone);
		      }
		      target.d = computeDepth(target);
		  }
		  function computeDepth(_a) {
		      var r = _a.r, l = _a.l;
		      return (r ? (l ? Math.max(r.d, l.d) : r.d) : l ? l.d : 0) + 1;
		  }

		  function extendObservabilitySet(target, newSet) {
		      keys(newSet).forEach(function (part) {
		          if (target[part])
		              mergeRanges(target[part], newSet[part]);
		          else
		              target[part] = cloneSimpleObjectTree(newSet[part]);
		      });
		      return target;
		  }

		  function obsSetsOverlap(os1, os2) {
		      return (os1.all ||
		          os2.all ||
		          Object.keys(os1).some(function (key) { return os2[key] && rangesOverlap(os2[key], os1[key]); }));
		  }

		  var cache = {};

		  var unsignaledParts = {};
		  var isTaskEnqueued = false;
		  function signalSubscribersLazily(part, optimistic) {
		      extendObservabilitySet(unsignaledParts, part);
		      if (!isTaskEnqueued) {
		          isTaskEnqueued = true;
		          setTimeout(function () {
		              isTaskEnqueued = false;
		              var parts = unsignaledParts;
		              unsignaledParts = {};
		              signalSubscribersNow(parts, false);
		          }, 0);
		      }
		  }
		  function signalSubscribersNow(updatedParts, deleteAffectedCacheEntries) {
		      if (deleteAffectedCacheEntries === void 0) { deleteAffectedCacheEntries = false; }
		      var queriesToSignal = new Set();
		      if (updatedParts.all) {
		          for (var _i = 0, _a = Object.values(cache); _i < _a.length; _i++) {
		              var tblCache = _a[_i];
		              collectTableSubscribers(tblCache, updatedParts, queriesToSignal, deleteAffectedCacheEntries);
		          }
		      }
		      else {
		          for (var key in updatedParts) {
		              var parts = /^idb\:\/\/(.*)\/(.*)\//.exec(key);
		              if (parts) {
		                  var dbName = parts[1], tableName = parts[2];
		                  var tblCache = cache["idb://".concat(dbName, "/").concat(tableName)];
		                  if (tblCache)
		                      collectTableSubscribers(tblCache, updatedParts, queriesToSignal, deleteAffectedCacheEntries);
		              }
		          }
		      }
		      queriesToSignal.forEach(function (requery) { return requery(); });
		  }
		  function collectTableSubscribers(tblCache, updatedParts, outQueriesToSignal, deleteAffectedCacheEntries) {
		      var updatedEntryLists = [];
		      for (var _i = 0, _a = Object.entries(tblCache.queries.query); _i < _a.length; _i++) {
		          var _b = _a[_i], indexName = _b[0], entries = _b[1];
		          var filteredEntries = [];
		          for (var _c = 0, entries_1 = entries; _c < entries_1.length; _c++) {
		              var entry = entries_1[_c];
		              if (obsSetsOverlap(updatedParts, entry.obsSet)) {
		                  entry.subscribers.forEach(function (requery) { return outQueriesToSignal.add(requery); });
		              }
		              else if (deleteAffectedCacheEntries) {
		                  filteredEntries.push(entry);
		              }
		          }
		          if (deleteAffectedCacheEntries)
		              updatedEntryLists.push([indexName, filteredEntries]);
		      }
		      if (deleteAffectedCacheEntries) {
		          for (var _d = 0, updatedEntryLists_1 = updatedEntryLists; _d < updatedEntryLists_1.length; _d++) {
		              var _e = updatedEntryLists_1[_d], indexName = _e[0], filteredEntries = _e[1];
		              tblCache.queries.query[indexName] = filteredEntries;
		          }
		      }
		  }

		  function dexieOpen(db) {
		      var state = db._state;
		      var indexedDB = db._deps.indexedDB;
		      if (state.isBeingOpened || db.idbdb)
		          return state.dbReadyPromise.then(function () {
		              return state.dbOpenError ? rejection(state.dbOpenError) : db;
		          });
		      state.isBeingOpened = true;
		      state.dbOpenError = null;
		      state.openComplete = false;
		      var openCanceller = state.openCanceller;
		      var nativeVerToOpen = Math.round(db.verno * 10);
		      var schemaPatchMode = false;
		      function throwIfCancelled() {
		          if (state.openCanceller !== openCanceller)
		              throw new exceptions.DatabaseClosed('db.open() was cancelled');
		      }
		      var resolveDbReady = state.dbReadyResolve,
		      upgradeTransaction = null, wasCreated = false;
		      var tryOpenDB = function () {
		          return new DexiePromise(function (resolve, reject) {
		              throwIfCancelled();
		              if (!indexedDB)
		                  throw new exceptions.MissingAPI();
		              var dbName = db.name;
		              var req = state.autoSchema || !nativeVerToOpen
		                  ? indexedDB.open(dbName)
		                  : indexedDB.open(dbName, nativeVerToOpen);
		              if (!req)
		                  throw new exceptions.MissingAPI();
		              req.onerror = eventRejectHandler(reject);
		              req.onblocked = wrap(db._fireOnBlocked);
		              req.onupgradeneeded = wrap(function (e) {
		                  upgradeTransaction = req.transaction;
		                  if (state.autoSchema && !db._options.allowEmptyDB) {
		                      req.onerror = preventDefault;
		                      upgradeTransaction.abort();
		                      req.result.close();
		                      var delreq = indexedDB.deleteDatabase(dbName);
		                      delreq.onsuccess = delreq.onerror = wrap(function () {
		                          reject(new exceptions.NoSuchDatabase("Database ".concat(dbName, " doesnt exist")));
		                      });
		                  }
		                  else {
		                      upgradeTransaction.onerror = eventRejectHandler(reject);
		                      var oldVer = e.oldVersion > Math.pow(2, 62) ? 0 : e.oldVersion;
		                      wasCreated = oldVer < 1;
		                      db.idbdb = req.result;
		                      if (schemaPatchMode) {
		                          patchCurrentVersion(db, upgradeTransaction);
		                      }
		                      runUpgraders(db, oldVer / 10, upgradeTransaction, reject);
		                  }
		              }, reject);
		              req.onsuccess = wrap(function () {
		                  upgradeTransaction = null;
		                  var idbdb = (db.idbdb = req.result);
		                  var objectStoreNames = slice(idbdb.objectStoreNames);
		                  if (objectStoreNames.length > 0)
		                      try {
		                          var tmpTrans = idbdb.transaction(safariMultiStoreFix(objectStoreNames), 'readonly');
		                          if (state.autoSchema)
		                              readGlobalSchema(db, idbdb, tmpTrans);
		                          else {
		                              adjustToExistingIndexNames(db, db._dbSchema, tmpTrans);
		                              if (!verifyInstalledSchema(db, tmpTrans) && !schemaPatchMode) {
		                                  console.warn("Dexie SchemaDiff: Schema was extended without increasing the number passed to db.version(). Dexie will add missing parts and increment native version number to workaround this.");
		                                  idbdb.close();
		                                  nativeVerToOpen = idbdb.version + 1;
		                                  schemaPatchMode = true;
		                                  return resolve(tryOpenDB());
		                              }
		                          }
		                          generateMiddlewareStacks(db, tmpTrans);
		                      }
		                      catch (e) {
		                      }
		                  connections.add(db);
		                  idbdb.onversionchange = wrap(function (ev) {
		                      state.vcFired = true;
		                      db.on('versionchange').fire(ev);
		                  });
		                  idbdb.onclose = wrap(function () {
		                      db.close({ disableAutoOpen: false });
		                  });
		                  if (wasCreated)
		                      _onDatabaseCreated(db._deps, dbName);
		                  resolve();
		              }, reject);
		          }).catch(function (err) {
		              switch (err === null || err === void 0 ? void 0 : err.name) {
		                  case 'UnknownError':
		                      if (state.PR1398_maxLoop > 0) {
		                          state.PR1398_maxLoop--;
		                          console.warn('Dexie: Workaround for Chrome UnknownError on open()');
		                          return tryOpenDB();
		                      }
		                      break;
		                  case 'VersionError':
		                      if (nativeVerToOpen > 0) {
		                          nativeVerToOpen = 0;
		                          return tryOpenDB();
		                      }
		                      break;
		              }
		              return DexiePromise.reject(err);
		          });
		      };
		      var useSafari14Workaround = typeof navigator !== 'undefined' &&
		          !!indexedDB &&
		          indexedDB === _global.indexedDB;
		      return DexiePromise.race([
		          openCanceller,
		          (useSafari14Workaround ? idbReady() : DexiePromise.resolve()).then(tryOpenDB),
		      ])
		          .then(function () {
		          throwIfCancelled();
		          state.onReadyBeingFired = [];
		          return DexiePromise.resolve(vip(function () { return db.on.ready.fire(db.vip); })).then(function fireRemainders() {
		              if (state.onReadyBeingFired.length > 0) {
		                  var remainders_1 = state.onReadyBeingFired.reduce(promisableChain, nop);
		                  state.onReadyBeingFired = [];
		                  return DexiePromise.resolve(vip(function () { return remainders_1(db.vip); })).then(fireRemainders);
		              }
		          });
		      })
		          .finally(function () {
		          if (state.openCanceller === openCanceller) {
		              state.onReadyBeingFired = null;
		              state.isBeingOpened = false;
		          }
		      })
		          .catch(function (err) {
		          state.dbOpenError = err;
		          try {
		              upgradeTransaction && upgradeTransaction.abort();
		          }
		          catch (_a) { }
		          if (openCanceller === state.openCanceller) {
		              db._close();
		          }
		          return rejection(err);
		      })
		          .finally(function () {
		          state.openComplete = true;
		          resolveDbReady();
		      })
		          .then(function () {
		          if (wasCreated) {
		              var everything_1 = {};
		              db.tables.forEach(function (table) {
		                  table.schema.indexes.forEach(function (idx) {
		                      if (idx.name)
		                          everything_1["idb://".concat(db.name, "/").concat(table.name, "/").concat(idx.name)] =
		                              new RangeSet(-Infinity, [[[]]]);
		                  });
		                  everything_1["idb://".concat(db.name, "/").concat(table.name, "/")] = everything_1["idb://".concat(db.name, "/").concat(table.name, "/:dels")] = new RangeSet(-Infinity, [[[]]]);
		              });
		              globalEvents(DEXIE_STORAGE_MUTATED_EVENT_NAME).fire(everything_1);
		              signalSubscribersNow(everything_1, true);
		          }
		          return db;
		      });
		  }

		  function awaitIterator(iterator) {
		      var callNext = function (result) { return iterator.next(result); }, doThrow = function (error) { return iterator.throw(error); }, onSuccess = step(callNext), onError = step(doThrow);
		      function step(getNext) {
		          return function (val) {
		              var next = getNext(val), value = next.value;
		              return next.done
		                  ? value
		                  : !value || typeof value.then !== 'function'
		                      ? isArray(value)
		                          ? Promise.all(value).then(onSuccess, onError)
		                          : onSuccess(value)
		                      : value.then(onSuccess, onError);
		          };
		      }
		      return step(callNext)();
		  }

		  function extractTransactionArgs(mode, _tableArgs_, scopeFunc) {
		      var i = arguments.length;
		      if (i < 2)
		          throw new exceptions.InvalidArgument('Too few arguments');
		      var args = new Array(i - 1);
		      while (--i)
		          args[i - 1] = arguments[i];
		      scopeFunc = args.pop();
		      var tables = flatten(args);
		      return [mode, tables, scopeFunc];
		  }
		  function enterTransactionScope(db, mode, storeNames, parentTransaction, scopeFunc) {
		      return DexiePromise.resolve().then(function () {
		          var transless = PSD.transless || PSD;
		          var trans = db._createTransaction(mode, storeNames, db._dbSchema, parentTransaction);
		          trans.explicit = true;
		          var zoneProps = {
		              trans: trans,
		              transless: transless,
		          };
		          if (parentTransaction) {
		              trans.idbtrans = parentTransaction.idbtrans;
		          }
		          else {
		              try {
		                  trans.create();
		                  trans.idbtrans._explicit = true;
		                  db._state.PR1398_maxLoop = 3;
		              }
		              catch (ex) {
		                  if (ex.name === errnames.InvalidState &&
		                      db.isOpen() &&
		                      --db._state.PR1398_maxLoop > 0) {
		                      console.warn('Dexie: Need to reopen db');
		                      db.close({ disableAutoOpen: false });
		                      return db
		                          .open()
		                          .then(function () {
		                          return enterTransactionScope(db, mode, storeNames, null, scopeFunc);
		                      });
		                  }
		                  return rejection(ex);
		              }
		          }
		          var scopeFuncIsAsync = isAsyncFunction(scopeFunc);
		          if (scopeFuncIsAsync) {
		              incrementExpectedAwaits();
		          }
		          var returnValue;
		          var promiseFollowed = DexiePromise.follow(function () {
		              returnValue = scopeFunc.call(trans, trans);
		              if (returnValue) {
		                  if (scopeFuncIsAsync) {
		                      var decrementor = decrementExpectedAwaits.bind(null, null);
		                      returnValue.then(decrementor, decrementor);
		                  }
		                  else if (typeof returnValue.next === 'function' &&
		                      typeof returnValue.throw === 'function') {
		                      returnValue = awaitIterator(returnValue);
		                  }
		              }
		          }, zoneProps);
		          return (returnValue && typeof returnValue.then === 'function'
		              ?
		                  DexiePromise.resolve(returnValue).then(function (x) {
		                      return trans.active
		                          ? x
		                          : rejection(new exceptions.PrematureCommit('Transaction committed too early. See http://bit.ly/2kdckMn'));
		                  })
		              :
		                  promiseFollowed.then(function () { return returnValue; }))
		              .then(function (x) {
		              if (parentTransaction)
		                  trans._resolve();
		              return trans._completion.then(function () { return x; });
		          })
		              .catch(function (e) {
		              trans._reject(e);
		              return rejection(e);
		          });
		      });
		  }

		  function pad(a, value, count) {
		      var result = isArray(a) ? a.slice() : [a];
		      for (var i = 0; i < count; ++i)
		          result.push(value);
		      return result;
		  }
		  function createVirtualIndexMiddleware(down) {
		      return __assign(__assign({}, down), { table: function (tableName) {
		              var table = down.table(tableName);
		              var schema = table.schema;
		              var indexLookup = Object.create(null);
		              var allVirtualIndexes = [];
		              function addVirtualIndexes(keyPath, keyTail, lowLevelIndex) {
		                  var keyPathAlias = getKeyPathAlias(keyPath);
		                  var indexList = (indexLookup[keyPathAlias] =
		                      indexLookup[keyPathAlias] || []);
		                  var keyLength = keyPath == null
		                      ? 0
		                      : typeof keyPath === 'string'
		                          ? 1
		                          : keyPath.length;
		                  var isVirtual = keyTail > 0;
		                  var virtualIndex = __assign(__assign({}, lowLevelIndex), { name: isVirtual
		                          ? "".concat(keyPathAlias, "(virtual-from:").concat(lowLevelIndex.name, ")")
		                          : lowLevelIndex.name, lowLevelIndex: lowLevelIndex, isVirtual: isVirtual, keyTail: keyTail, keyLength: keyLength, extractKey: getKeyExtractor(keyPath), unique: !isVirtual && lowLevelIndex.unique });
		                  indexList.push(virtualIndex);
		                  if (!virtualIndex.isPrimaryKey) {
		                      allVirtualIndexes.push(virtualIndex);
		                  }
		                  if (keyLength > 1) {
		                      var virtualKeyPath = keyLength === 2
		                          ? keyPath[0]
		                          : keyPath.slice(0, keyLength - 1);
		                      addVirtualIndexes(virtualKeyPath, keyTail + 1, lowLevelIndex);
		                  }
		                  indexList.sort(function (a, b) { return a.keyTail - b.keyTail; });
		                  return virtualIndex;
		              }
		              var primaryKey = addVirtualIndexes(schema.primaryKey.keyPath, 0, schema.primaryKey);
		              indexLookup[':id'] = [primaryKey];
		              for (var _i = 0, _a = schema.indexes; _i < _a.length; _i++) {
		                  var index = _a[_i];
		                  addVirtualIndexes(index.keyPath, 0, index);
		              }
		              function findBestIndex(keyPath) {
		                  var result = indexLookup[getKeyPathAlias(keyPath)];
		                  return result && result[0];
		              }
		              function translateRange(range, keyTail) {
		                  return {
		                      type: range.type === 1
		                          ? 2
		                          : range.type,
		                      lower: pad(range.lower, range.lowerOpen ? down.MAX_KEY : down.MIN_KEY, keyTail),
		                      lowerOpen: true,
		                      upper: pad(range.upper, range.upperOpen ? down.MIN_KEY : down.MAX_KEY, keyTail),
		                      upperOpen: true,
		                  };
		              }
		              function translateRequest(req) {
		                  var index = req.query.index;
		                  return index.isVirtual
		                      ? __assign(__assign({}, req), { query: {
		                              index: index.lowLevelIndex,
		                              range: translateRange(req.query.range, index.keyTail),
		                          } }) : req;
		              }
		              var result = __assign(__assign({}, table), { schema: __assign(__assign({}, schema), { primaryKey: primaryKey, indexes: allVirtualIndexes, getIndexByKeyPath: findBestIndex }), count: function (req) {
		                      return table.count(translateRequest(req));
		                  }, query: function (req) {
		                      return table.query(translateRequest(req));
		                  }, openCursor: function (req) {
		                      var _a = req.query
		                          .index, keyTail = _a.keyTail, isVirtual = _a.isVirtual, keyLength = _a.keyLength;
		                      if (!isVirtual)
		                          return table.openCursor(req);
		                      function createVirtualCursor(cursor) {
		                          function _continue(key) {
		                              key != null
		                                  ? cursor.continue(pad(key, req.reverse ? down.MAX_KEY : down.MIN_KEY, keyTail))
		                                  : req.unique
		                                      ? cursor.continue(cursor.key
		                                          .slice(0, keyLength)
		                                          .concat(req.reverse ? down.MIN_KEY : down.MAX_KEY, keyTail))
		                                      : cursor.continue();
		                          }
		                          var virtualCursor = Object.create(cursor, {
		                              continue: { value: _continue },
		                              continuePrimaryKey: {
		                                  value: function (key, primaryKey) {
		                                      cursor.continuePrimaryKey(pad(key, down.MAX_KEY, keyTail), primaryKey);
		                                  },
		                              },
		                              primaryKey: {
		                                  get: function () {
		                                      return cursor.primaryKey;
		                                  },
		                              },
		                              key: {
		                                  get: function () {
		                                      var key = cursor.key;
		                                      return keyLength === 1
		                                          ? key[0]
		                                          : key.slice(0, keyLength);
		                                  },
		                              },
		                              value: {
		                                  get: function () {
		                                      return cursor.value;
		                                  },
		                              },
		                          });
		                          return virtualCursor;
		                      }
		                      return table
		                          .openCursor(translateRequest(req))
		                          .then(function (cursor) { return cursor && createVirtualCursor(cursor); });
		                  } });
		              return result;
		          } });
		  }
		  var virtualIndexMiddleware = {
		      stack: 'dbcore',
		      name: 'VirtualIndexMiddleware',
		      level: 1,
		      create: createVirtualIndexMiddleware,
		  };

		  function getObjectDiff(a, b, rv, prfx) {
		      rv = rv || {};
		      prfx = prfx || '';
		      keys(a).forEach(function (prop) {
		          if (!hasOwn(b, prop)) {
		              rv[prfx + prop] = undefined;
		          }
		          else {
		              var ap = a[prop], bp = b[prop];
		              if (typeof ap === 'object' && typeof bp === 'object' && ap && bp) {
		                  var apTypeName = toStringTag(ap);
		                  var bpTypeName = toStringTag(bp);
		                  if (apTypeName !== bpTypeName) {
		                      rv[prfx + prop] = b[prop];
		                  }
		                  else if (apTypeName === 'Object') {
		                      getObjectDiff(ap, bp, rv, prfx + prop + '.');
		                  }
		                  else if (ap !== bp) {
		                      rv[prfx + prop] = b[prop];
		                  }
		              }
		              else if (ap !== bp)
		                  rv[prfx + prop] = b[prop];
		          }
		      });
		      keys(b).forEach(function (prop) {
		          if (!hasOwn(a, prop)) {
		              rv[prfx + prop] = b[prop];
		          }
		      });
		      return rv;
		  }

		  function getEffectiveKeys(primaryKey, req) {
		      if (req.type === 'delete')
		          return req.keys;
		      return req.keys || req.values.map(primaryKey.extractKey);
		  }

		  var hooksMiddleware = {
		      stack: 'dbcore',
		      name: 'HooksMiddleware',
		      level: 2,
		      create: function (downCore) {
		          return (__assign(__assign({}, downCore), { table: function (tableName) {
		                  var downTable = downCore.table(tableName);
		                  var primaryKey = downTable.schema.primaryKey;
		                  var tableMiddleware = __assign(__assign({}, downTable), { mutate: function (req) {
		                          var dxTrans = PSD.trans;
		                          var _a = dxTrans.table(tableName).hook, deleting = _a.deleting, creating = _a.creating, updating = _a.updating;
		                          switch (req.type) {
		                              case 'add':
		                                  if (creating.fire === nop)
		                                      break;
		                                  return dxTrans._promise('readwrite', function () { return addPutOrDelete(req); }, true);
		                              case 'put':
		                                  if (creating.fire === nop && updating.fire === nop)
		                                      break;
		                                  return dxTrans._promise('readwrite', function () { return addPutOrDelete(req); }, true);
		                              case 'delete':
		                                  if (deleting.fire === nop)
		                                      break;
		                                  return dxTrans._promise('readwrite', function () { return addPutOrDelete(req); }, true);
		                              case 'deleteRange':
		                                  if (deleting.fire === nop)
		                                      break;
		                                  return dxTrans._promise('readwrite', function () { return deleteRange(req); }, true);
		                          }
		                          return downTable.mutate(req);
		                          function addPutOrDelete(req) {
		                              var dxTrans = PSD.trans;
		                              var keys = req.keys || getEffectiveKeys(primaryKey, req);
		                              if (!keys)
		                                  throw new Error('Keys missing');
		                              req =
		                                  req.type === 'add' || req.type === 'put'
		                                      ? __assign(__assign({}, req), { keys: keys }) : __assign({}, req);
		                              if (req.type !== 'delete')
		                                  req.values = __spreadArray([], req.values);
		                              if (req.keys)
		                                  req.keys = __spreadArray([], req.keys);
		                              return getExistingValues(downTable, req, keys).then(function (existingValues) {
		                                  var contexts = keys.map(function (key, i) {
		                                      var existingValue = existingValues[i];
		                                      var ctx = { onerror: null, onsuccess: null };
		                                      if (req.type === 'delete') {
		                                          deleting.fire.call(ctx, key, existingValue, dxTrans);
		                                      }
		                                      else if (req.type === 'add' ||
		                                          existingValue === undefined) {
		                                          var generatedPrimaryKey = creating.fire.call(ctx, key, req.values[i], dxTrans);
		                                          if (key == null && generatedPrimaryKey != null) {
		                                              key = generatedPrimaryKey;
		                                              req.keys[i] = key;
		                                              if (!primaryKey.outbound) {
		                                                  setByKeyPath(req.values[i], primaryKey.keyPath, key);
		                                              }
		                                          }
		                                      }
		                                      else {
		                                          var objectDiff = getObjectDiff(existingValue, req.values[i]);
		                                          var additionalChanges_1 = updating.fire.call(ctx, objectDiff, key, existingValue, dxTrans);
		                                          if (additionalChanges_1) {
		                                              var requestedValue_1 = req.values[i];
		                                              Object.keys(additionalChanges_1).forEach(function (keyPath) {
		                                                  if (hasOwn(requestedValue_1, keyPath)) {
		                                                      requestedValue_1[keyPath] =
		                                                          additionalChanges_1[keyPath];
		                                                  }
		                                                  else {
		                                                      setByKeyPath(requestedValue_1, keyPath, additionalChanges_1[keyPath]);
		                                                  }
		                                              });
		                                          }
		                                      }
		                                      return ctx;
		                                  });
		                                  return downTable
		                                      .mutate(req)
		                                      .then(function (_a) {
		                                      var failures = _a.failures, results = _a.results, numFailures = _a.numFailures, lastResult = _a.lastResult;
		                                      for (var i = 0; i < keys.length; ++i) {
		                                          var primKey = results ? results[i] : keys[i];
		                                          var ctx = contexts[i];
		                                          if (primKey == null) {
		                                              ctx.onerror && ctx.onerror(failures[i]);
		                                          }
		                                          else {
		                                              ctx.onsuccess &&
		                                                  ctx.onsuccess(req.type === 'put' && existingValues[i]
		                                                      ? req.values[i]
		                                                      : primKey
		                                                  );
		                                          }
		                                      }
		                                      return { failures: failures, results: results, numFailures: numFailures, lastResult: lastResult };
		                                  })
		                                      .catch(function (error) {
		                                      contexts.forEach(function (ctx) { return ctx.onerror && ctx.onerror(error); });
		                                      return Promise.reject(error);
		                                  });
		                              });
		                          }
		                          function deleteRange(req) {
		                              return deleteNextChunk(req.trans, req.range, 10000);
		                          }
		                          function deleteNextChunk(trans, range, limit) {
		                              return downTable
		                                  .query({
		                                  trans: trans,
		                                  values: false,
		                                  query: { index: primaryKey, range: range },
		                                  limit: limit,
		                              })
		                                  .then(function (_a) {
		                                  var result = _a.result;
		                                  return addPutOrDelete({
		                                      type: 'delete',
		                                      keys: result,
		                                      trans: trans,
		                                  }).then(function (res) {
		                                      if (res.numFailures > 0)
		                                          return Promise.reject(res.failures[0]);
		                                      if (result.length < limit) {
		                                          return {
		                                              failures: [],
		                                              numFailures: 0,
		                                              lastResult: undefined,
		                                          };
		                                      }
		                                      else {
		                                          return deleteNextChunk(trans, __assign(__assign({}, range), { lower: result[result.length - 1], lowerOpen: true }), limit);
		                                      }
		                                  });
		                              });
		                          }
		                      } });
		                  return tableMiddleware;
		              } }));
		      },
		  };
		  function getExistingValues(table, req, effectiveKeys) {
		      return req.type === 'add'
		          ? Promise.resolve([])
		          : table.getMany({
		              trans: req.trans,
		              keys: effectiveKeys,
		              cache: 'immutable',
		          });
		  }

		  function getFromTransactionCache(keys, cache, clone) {
		      try {
		          if (!cache)
		              return null;
		          if (cache.keys.length < keys.length)
		              return null;
		          var result = [];
		          for (var i = 0, j = 0; i < cache.keys.length && j < keys.length; ++i) {
		              if (cmp(cache.keys[i], keys[j]) !== 0)
		                  continue;
		              result.push(clone ? deepClone(cache.values[i]) : cache.values[i]);
		              ++j;
		          }
		          return result.length === keys.length ? result : null;
		      }
		      catch (_a) {
		          return null;
		      }
		  }
		  var cacheExistingValuesMiddleware = {
		      stack: 'dbcore',
		      level: -1,
		      create: function (core) {
		          return {
		              table: function (tableName) {
		                  var table = core.table(tableName);
		                  return __assign(__assign({}, table), { getMany: function (req) {
		                          if (!req.cache) {
		                              return table.getMany(req);
		                          }
		                          var cachedResult = getFromTransactionCache(req.keys, req.trans['_cache'], req.cache === 'clone');
		                          if (cachedResult) {
		                              return DexiePromise.resolve(cachedResult);
		                          }
		                          return table.getMany(req).then(function (res) {
		                              req.trans['_cache'] = {
		                                  keys: req.keys,
		                                  values: req.cache === 'clone' ? deepClone(res) : res,
		                              };
		                              return res;
		                          });
		                      }, mutate: function (req) {
		                          if (req.type !== 'add')
		                              req.trans['_cache'] = null;
		                          return table.mutate(req);
		                      } });
		              },
		          };
		      },
		  };

		  function isCachableContext(ctx, table) {
		      return (ctx.trans.mode === 'readonly' &&
		          !!ctx.subscr &&
		          !ctx.trans.explicit &&
		          ctx.trans.db._options.cache !== 'disabled' &&
		          !table.schema.primaryKey.outbound);
		  }

		  function isCachableRequest(type, req) {
		      switch (type) {
		          case 'query':
		              return req.values && !req.unique;
		          case 'get':
		              return false;
		          case 'getMany':
		              return false;
		          case 'count':
		              return false;
		          case 'openCursor':
		              return false;
		      }
		  }

		  var observabilityMiddleware = {
		      stack: 'dbcore',
		      level: 0,
		      name: 'Observability',
		      create: function (core) {
		          var dbName = core.schema.name;
		          var FULL_RANGE = new RangeSet(core.MIN_KEY, core.MAX_KEY);
		          return __assign(__assign({}, core), { transaction: function (stores, mode, options) {
		                  if (PSD.subscr && mode !== 'readonly') {
		                      throw new exceptions.ReadOnly("Readwrite transaction in liveQuery context. Querier source: ".concat(PSD.querier));
		                  }
		                  return core.transaction(stores, mode, options);
		              }, table: function (tableName) {
		                  var table = core.table(tableName);
		                  var schema = table.schema;
		                  var primaryKey = schema.primaryKey, indexes = schema.indexes;
		                  var extractKey = primaryKey.extractKey, outbound = primaryKey.outbound;
		                  var indexesWithAutoIncPK = primaryKey.autoIncrement &&
		                      indexes.filter(function (index) {
		                          return index.compound &&
		                              index.keyPath.includes(primaryKey.keyPath);
		                      });
		                  var tableClone = __assign(__assign({}, table), { mutate: function (req) {
		                          var _a, _b;
		                          var trans = req.trans;
		                          var mutatedParts = req.mutatedParts || (req.mutatedParts = {});
		                          var getRangeSet = function (indexName) {
		                              var part = "idb://".concat(dbName, "/").concat(tableName, "/").concat(indexName);
		                              return (mutatedParts[part] ||
		                                  (mutatedParts[part] = new RangeSet()));
		                          };
		                          var pkRangeSet = getRangeSet('');
		                          var delsRangeSet = getRangeSet(':dels');
		                          var type = req.type;
		                          var _c = req.type === 'deleteRange'
		                              ? [req.range]
		                              : req.type === 'delete'
		                                  ? [req.keys]
		                                  : req.values.length < 50
		                                      ? [
		                                          getEffectiveKeys(primaryKey, req).filter(function (id) { return id != null; }),
		                                          req.values,
		                                      ]
		                                      : [], keys = _c[0], newObjs = _c[1];
		                          var oldCache = req.trans['_cache'];
		                          if (isArray(keys)) {
		                              pkRangeSet.addKeys(keys);
		                              var oldObjs = type === 'delete' || keys.length === newObjs.length
		                                  ? getFromTransactionCache(keys, oldCache)
		                                  : null;
		                              if (!oldObjs) {
		                                  delsRangeSet.addKeys(keys);
		                              }
		                              if (oldObjs || newObjs) {
		                                  trackAffectedIndexes(getRangeSet, schema, oldObjs, newObjs);
		                              }
		                          }
		                          else if (keys) {
		                              var range = {
		                                  from: (_a = keys.lower) !== null && _a !== void 0 ? _a : core.MIN_KEY,
		                                  to: (_b = keys.upper) !== null && _b !== void 0 ? _b : core.MAX_KEY,
		                              };
		                              delsRangeSet.add(range);
		                              pkRangeSet.add(range);
		                          }
		                          else {
		                              pkRangeSet.add(FULL_RANGE);
		                              delsRangeSet.add(FULL_RANGE);
		                              schema.indexes.forEach(function (idx) {
		                                  return getRangeSet(idx.name).add(FULL_RANGE);
		                              });
		                          }
		                          return table.mutate(req).then(function (res) {
		                              if (keys && (req.type === 'add' || req.type === 'put')) {
		                                  pkRangeSet.addKeys(res.results);
		                                  if (indexesWithAutoIncPK) {
		                                      indexesWithAutoIncPK.forEach(function (idx) {
		                                          var idxVals = req.values.map(function (v) { return idx.extractKey(v); });
		                                          var pkPos = idx.keyPath.findIndex(function (prop) { return prop === primaryKey.keyPath; });
		                                          for (var i = 0, len = res.results.length; i < len; ++i) {
		                                              idxVals[i][pkPos] = res.results[i];
		                                          }
		                                          getRangeSet(idx.name).addKeys(idxVals);
		                                      });
		                                  }
		                              }
		                              trans.mutatedParts = extendObservabilitySet(trans.mutatedParts || {}, mutatedParts);
		                              return res;
		                          });
		                      } });
		                  var getRange = function (_a) {
		                      var _b, _c;
		                      var _d = _a.query, index = _d.index, range = _d.range;
		                      return [
		                          index,
		                          new RangeSet((_b = range.lower) !== null && _b !== void 0 ? _b : core.MIN_KEY, (_c = range.upper) !== null && _c !== void 0 ? _c : core.MAX_KEY),
		                      ];
		                  };
		                  var readSubscribers = {
		                      get: function (req) { return [primaryKey, new RangeSet(req.key)]; },
		                      getMany: function (req) { return [primaryKey, new RangeSet().addKeys(req.keys)]; },
		                      count: getRange,
		                      query: getRange,
		                      openCursor: getRange,
		                  };
		                  keys(readSubscribers).forEach(function (method) {
		                      tableClone[method] = function (req) {
		                          var subscr = PSD.subscr;
		                          var isLiveQuery = !!subscr;
		                          var cachable = isCachableContext(PSD, table) &&
		                              isCachableRequest(method, req);
		                          var obsSet = cachable
		                              ? (req.obsSet = {})
		                              : subscr;
		                          if (isLiveQuery) {
		                              var getRangeSet = function (indexName) {
		                                  var part = "idb://".concat(dbName, "/").concat(tableName, "/").concat(indexName);
		                                  return (obsSet[part] ||
		                                      (obsSet[part] = new RangeSet()));
		                              };
		                              var pkRangeSet_1 = getRangeSet('');
		                              var delsRangeSet_1 = getRangeSet(':dels');
		                              var _a = readSubscribers[method](req), queriedIndex = _a[0], queriedRanges = _a[1];
		                              if (method === 'query' &&
		                                  queriedIndex.isPrimaryKey &&
		                                  !req.values) {
		                                  delsRangeSet_1.add(queriedRanges);
		                              }
		                              else {
		                                  getRangeSet(queriedIndex.name || '').add(queriedRanges);
		                              }
		                              if (!queriedIndex.isPrimaryKey) {
		                                  if (method === 'count') {
		                                      delsRangeSet_1.add(FULL_RANGE);
		                                  }
		                                  else {
		                                      var keysPromise_1 = method === 'query' &&
		                                          outbound &&
		                                          req.values &&
		                                          table.query(__assign(__assign({}, req), { values: false }));
		                                      return table[method].apply(this, arguments).then(function (res) {
		                                          if (method === 'query') {
		                                              if (outbound && req.values) {
		                                                  return keysPromise_1.then(function (_a) {
		                                                      var resultingKeys = _a.result;
		                                                      pkRangeSet_1.addKeys(resultingKeys);
		                                                      return res;
		                                                  });
		                                              }
		                                              var pKeys = req.values
		                                                  ? res.result.map(extractKey)
		                                                  : res.result;
		                                              if (req.values) {
		                                                  pkRangeSet_1.addKeys(pKeys);
		                                              }
		                                              else {
		                                                  delsRangeSet_1.addKeys(pKeys);
		                                              }
		                                          }
		                                          else if (method === 'openCursor') {
		                                              var cursor_1 = res;
		                                              var wantValues_1 = req
		                                                  .values;
		                                              return (cursor_1 &&
		                                                  Object.create(cursor_1, {
		                                                      key: {
		                                                          get: function () {
		                                                              delsRangeSet_1.addKey(cursor_1.primaryKey);
		                                                              return cursor_1.key;
		                                                          },
		                                                      },
		                                                      primaryKey: {
		                                                          get: function () {
		                                                              var pkey = cursor_1.primaryKey;
		                                                              delsRangeSet_1.addKey(pkey);
		                                                              return pkey;
		                                                          },
		                                                      },
		                                                      value: {
		                                                          get: function () {
		                                                              wantValues_1 &&
		                                                                  pkRangeSet_1.addKey(cursor_1.primaryKey);
		                                                              return cursor_1.value;
		                                                          },
		                                                      },
		                                                  }));
		                                          }
		                                          return res;
		                                      });
		                                  }
		                              }
		                          }
		                          return table[method].apply(this, arguments);
		                      };
		                  });
		                  return tableClone;
		              } });
		      },
		  };
		  function trackAffectedIndexes(getRangeSet, schema, oldObjs, newObjs) {
		      function addAffectedIndex(ix) {
		          var rangeSet = getRangeSet(ix.name || '');
		          function extractKey(obj) {
		              return obj != null ? ix.extractKey(obj) : null;
		          }
		          var addKeyOrKeys = function (key) {
		              return ix.multiEntry && isArray(key)
		                  ?
		                      key.forEach(function (key) { return rangeSet.addKey(key); })
		                  :
		                      rangeSet.addKey(key);
		          };
		          (oldObjs || newObjs).forEach(function (_, i) {
		              var oldKey = oldObjs && extractKey(oldObjs[i]);
		              var newKey = newObjs && extractKey(newObjs[i]);
		              if (cmp(oldKey, newKey) !== 0) {
		                  if (oldKey != null)
		                      addKeyOrKeys(oldKey);
		                  if (newKey != null)
		                      addKeyOrKeys(newKey);
		              }
		          });
		      }
		      schema.indexes.forEach(addAffectedIndex);
		  }

		  function adjustOptimisticFromFailures(tblCache, req, res) {
		      if (res.numFailures === 0)
		          return req;
		      if (req.type === 'deleteRange') {
		          return null;
		      }
		      var numBulkOps = req.keys
		          ? req.keys.length
		          : 'values' in req && req.values
		              ? req.values.length
		              : 1;
		      if (res.numFailures === numBulkOps) {
		          return null;
		      }
		      var clone = __assign({}, req);
		      if (isArray(clone.keys)) {
		          clone.keys = clone.keys.filter(function (_, i) { return !(i in res.failures); });
		      }
		      if ('values' in clone && isArray(clone.values)) {
		          clone.values = clone.values.filter(function (_, i) { return !(i in res.failures); });
		      }
		      return clone;
		  }

		  function isAboveLower(key, range) {
		      return range.lower === undefined
		          ? true
		          : range.lowerOpen
		              ? cmp(key, range.lower) > 0
		              : cmp(key, range.lower) >= 0;
		  }
		  function isBelowUpper(key, range) {
		      return range.upper === undefined
		          ? true
		          : range.upperOpen
		              ? cmp(key, range.upper) < 0
		              : cmp(key, range.upper) <= 0;
		  }
		  function isWithinRange(key, range) {
		      return isAboveLower(key, range) && isBelowUpper(key, range);
		  }

		  function applyOptimisticOps(result, req, ops, table, cacheEntry, immutable) {
		      if (!ops || ops.length === 0)
		          return result;
		      var index = req.query.index;
		      var multiEntry = index.multiEntry;
		      var queryRange = req.query.range;
		      var primaryKey = table.schema.primaryKey;
		      var extractPrimKey = primaryKey.extractKey;
		      var extractIndex = index.extractKey;
		      var extractLowLevelIndex = (index.lowLevelIndex || index).extractKey;
		      var finalResult = ops.reduce(function (result, op) {
		          var modifedResult = result;
		          var includedValues = [];
		          if (op.type === 'add' || op.type === 'put') {
		              var includedPKs = new RangeSet();
		              for (var i = op.values.length - 1; i >= 0; --i) {
		                  var value = op.values[i];
		                  var pk = extractPrimKey(value);
		                  if (includedPKs.hasKey(pk))
		                      continue;
		                  var key = extractIndex(value);
		                  if (multiEntry && isArray(key)
		                      ? key.some(function (k) { return isWithinRange(k, queryRange); })
		                      : isWithinRange(key, queryRange)) {
		                      includedPKs.addKey(pk);
		                      includedValues.push(value);
		                  }
		              }
		          }
		          switch (op.type) {
		              case 'add': {
		                  var existingKeys_1 = new RangeSet().addKeys(req.values ? result.map(function (v) { return extractPrimKey(v); }) : result);
		                  modifedResult = result.concat(req.values
		                      ? includedValues.filter(function (v) {
		                          var key = extractPrimKey(v);
		                          if (existingKeys_1.hasKey(key))
		                              return false;
		                          existingKeys_1.addKey(key);
		                          return true;
		                      })
		                      : includedValues
		                          .map(function (v) { return extractPrimKey(v); })
		                          .filter(function (k) {
		                          if (existingKeys_1.hasKey(k))
		                              return false;
		                          existingKeys_1.addKey(k);
		                          return true;
		                      }));
		                  break;
		              }
		              case 'put': {
		                  var keySet_1 = new RangeSet().addKeys(op.values.map(function (v) { return extractPrimKey(v); }));
		                  modifedResult = result
		                      .filter(
		                  function (item) { return !keySet_1.hasKey(req.values ? extractPrimKey(item) : item); })
		                      .concat(
		                  req.values
		                      ? includedValues
		                      : includedValues.map(function (v) { return extractPrimKey(v); }));
		                  break;
		              }
		              case 'delete':
		                  var keysToDelete_1 = new RangeSet().addKeys(op.keys);
		                  modifedResult = result.filter(function (item) {
		                      return !keysToDelete_1.hasKey(req.values ? extractPrimKey(item) : item);
		                  });
		                  break;
		              case 'deleteRange':
		                  var range_1 = op.range;
		                  modifedResult = result.filter(function (item) { return !isWithinRange(extractPrimKey(item), range_1); });
		                  break;
		          }
		          return modifedResult;
		      }, result);
		      if (finalResult === result)
		          return result;
		      var sorter = function (a, b) {
		          return cmp(extractLowLevelIndex(a), extractLowLevelIndex(b)) ||
		              cmp(extractPrimKey(a), extractPrimKey(b));
		      };
		      finalResult.sort(req.direction === 'prev' || req.direction === 'prevunique'
		          ? function (a, b) { return sorter(b, a); }
		          : sorter);
		      if (req.limit && req.limit < Infinity) {
		          if (finalResult.length > req.limit) {
		              finalResult.length = req.limit;
		          }
		          else if (result.length === req.limit && finalResult.length < req.limit) {
		              cacheEntry.dirty = true;
		          }
		      }
		      return immutable ? Object.freeze(finalResult) : finalResult;
		  }

		  function areRangesEqual(r1, r2) {
		      return (cmp(r1.lower, r2.lower) === 0 &&
		          cmp(r1.upper, r2.upper) === 0 &&
		          !!r1.lowerOpen === !!r2.lowerOpen &&
		          !!r1.upperOpen === !!r2.upperOpen);
		  }

		  function compareLowers(lower1, lower2, lowerOpen1, lowerOpen2) {
		      if (lower1 === undefined)
		          return lower2 !== undefined ? -1 : 0;
		      if (lower2 === undefined)
		          return 1;
		      var c = cmp(lower1, lower2);
		      if (c === 0) {
		          if (lowerOpen1 && lowerOpen2)
		              return 0;
		          if (lowerOpen1)
		              return 1;
		          if (lowerOpen2)
		              return -1;
		      }
		      return c;
		  }
		  function compareUppers(upper1, upper2, upperOpen1, upperOpen2) {
		      if (upper1 === undefined)
		          return upper2 !== undefined ? 1 : 0;
		      if (upper2 === undefined)
		          return -1;
		      var c = cmp(upper1, upper2);
		      if (c === 0) {
		          if (upperOpen1 && upperOpen2)
		              return 0;
		          if (upperOpen1)
		              return -1;
		          if (upperOpen2)
		              return 1;
		      }
		      return c;
		  }
		  function isSuperRange(r1, r2) {
		      return (compareLowers(r1.lower, r2.lower, r1.lowerOpen, r2.lowerOpen) <= 0 &&
		          compareUppers(r1.upper, r2.upper, r1.upperOpen, r2.upperOpen) >= 0);
		  }

		  function findCompatibleQuery(dbName, tableName, type, req) {
		      var _a;
		      var tblCache = cache["idb://".concat(dbName, "/").concat(tableName)];
		      if (!tblCache)
		          return [];
		      var queries = tblCache.queries[type];
		      if (!queries)
		          return [null, false, tblCache, null];
		      var indexName = req.query ? req.query.index.name : null;
		      var entries = queries[indexName || ''];
		      if (!entries)
		          return [null, false, tblCache, null];
		      switch (type) {
		          case 'query':
		              var reqDirection_1 = (_a = req.direction) !== null && _a !== void 0 ? _a : 'next';
		              var equalEntry = entries.find(function (entry) {
		                  var _a;
		                  return entry.req.limit === req.limit &&
		                      entry.req.values === req.values &&
		                      ((_a = entry.req.direction) !== null && _a !== void 0 ? _a : 'next') ===
		                          reqDirection_1 &&
		                      areRangesEqual(entry.req.query.range, req.query.range);
		              });
		              if (equalEntry)
		                  return [
		                      equalEntry,
		                      true,
		                      tblCache,
		                      entries,
		                  ];
		              var superEntry = entries.find(function (entry) {
		                  var _a;
		                  var limit = 'limit' in entry.req ? entry.req.limit : Infinity;
		                  return (limit >= req.limit &&
		                      ((_a = entry.req.direction) !== null && _a !== void 0 ? _a : 'next') ===
		                          reqDirection_1 &&
		                      (req.values ? entry.req.values : true) &&
		                      isSuperRange(entry.req.query.range, req.query.range));
		              });
		              return [superEntry, false, tblCache, entries];
		          case 'count':
		              var countQuery = entries.find(function (entry) {
		                  return areRangesEqual(entry.req.query.range, req.query.range);
		              });
		              return [countQuery, !!countQuery, tblCache, entries];
		      }
		  }

		  function subscribeToCacheEntry(cacheEntry, container, requery, signal) {
		      cacheEntry.subscribers.add(requery);
		      signal.addEventListener('abort', function () {
		          cacheEntry.subscribers.delete(requery);
		          if (cacheEntry.subscribers.size === 0) {
		              enqueForDeletion(cacheEntry, container);
		          }
		      });
		  }
		  function enqueForDeletion(cacheEntry, container) {
		      setTimeout(function () {
		          if (cacheEntry.subscribers.size === 0) {
		              delArrayItem(container, cacheEntry);
		          }
		      }, 3000);
		  }

		  var cacheMiddleware = {
		      stack: 'dbcore',
		      level: 0,
		      name: 'Cache',
		      create: function (core) {
		          var dbName = core.schema.name;
		          var coreMW = __assign(__assign({}, core), { transaction: function (stores, mode, options) {
		                  var idbtrans = core.transaction(stores, mode, options);
		                  if (mode === 'readwrite') {
		                      var ac_1 = new AbortController();
		                      var signal = ac_1.signal;
		                      var endTransaction = function (wasCommitted) { return function () {
		                          ac_1.abort();
		                          if (mode === 'readwrite') {
		                              var affectedSubscribers_1 = new Set();
		                              for (var _i = 0, stores_1 = stores; _i < stores_1.length; _i++) {
		                                  var storeName = stores_1[_i];
		                                  var tblCache = cache["idb://".concat(dbName, "/").concat(storeName)];
		                                  if (tblCache) {
		                                      var table = core.table(storeName);
		                                      var ops = tblCache.optimisticOps.filter(function (op) { return op.trans === idbtrans; });
		                                      if (idbtrans._explicit &&
		                                          wasCommitted &&
		                                          idbtrans.mutatedParts) {
		                                          for (var _a = 0, _b = Object.values(tblCache.queries.query); _a < _b.length; _a++) {
		                                              var entries = _b[_a];
		                                              for (var _c = 0, _d = entries.slice(); _c < _d.length; _c++) {
		                                                  var entry = _d[_c];
		                                                  if (obsSetsOverlap(entry.obsSet, idbtrans.mutatedParts)) {
		                                                      delArrayItem(entries, entry);
		                                                      entry.subscribers.forEach(function (requery) {
		                                                          return affectedSubscribers_1.add(requery);
		                                                      });
		                                                  }
		                                              }
		                                          }
		                                      }
		                                      else if (ops.length > 0) {
		                                          tblCache.optimisticOps = tblCache.optimisticOps.filter(function (op) { return op.trans !== idbtrans; });
		                                          for (var _e = 0, _f = Object.values(tblCache.queries.query); _e < _f.length; _e++) {
		                                              var entries = _f[_e];
		                                              for (var _g = 0, _h = entries.slice(); _g < _h.length; _g++) {
		                                                  var entry = _h[_g];
		                                                  if (entry.res != null &&
		                                                      idbtrans.mutatedParts
		  ) {
		                                                      if (wasCommitted && !entry.dirty) {
		                                                          var freezeResults = Object.isFrozen(entry.res);
		                                                          var modRes = applyOptimisticOps(entry.res, entry.req, ops, table, entry, freezeResults);
		                                                          if (entry.dirty) {
		                                                              delArrayItem(entries, entry);
		                                                              entry.subscribers.forEach(function (requery) {
		                                                                  return affectedSubscribers_1.add(requery);
		                                                              });
		                                                          }
		                                                          else if (modRes !== entry.res) {
		                                                              entry.res = modRes;
		                                                              entry.promise = DexiePromise.resolve({
		                                                                  result: modRes,
		                                                              });
		                                                          }
		                                                      }
		                                                      else {
		                                                          if (entry.dirty) {
		                                                              delArrayItem(entries, entry);
		                                                          }
		                                                          entry.subscribers.forEach(function (requery) {
		                                                              return affectedSubscribers_1.add(requery);
		                                                          });
		                                                      }
		                                                  }
		                                              }
		                                          }
		                                      }
		                                  }
		                              }
		                              affectedSubscribers_1.forEach(function (requery) { return requery(); });
		                          }
		                      }; };
		                      idbtrans.addEventListener('abort', endTransaction(false), {
		                          signal: signal,
		                      });
		                      idbtrans.addEventListener('error', endTransaction(false), {
		                          signal: signal,
		                      });
		                      idbtrans.addEventListener('complete', endTransaction(true), {
		                          signal: signal,
		                      });
		                  }
		                  return idbtrans;
		              }, table: function (tableName) {
		                  var downTable = core.table(tableName);
		                  var primKey = downTable.schema.primaryKey;
		                  var tableMW = __assign(__assign({}, downTable), { mutate: function (req) {
		                          var trans = PSD.trans;
		                          if (primKey.outbound ||
		                              trans.db._options.cache === 'disabled' ||
		                              trans.explicit ||
		                              trans.idbtrans.mode !== 'readwrite'
		                          ) {
		                              return downTable.mutate(req);
		                          }
		                          var tblCache = cache["idb://".concat(dbName, "/").concat(tableName)];
		                          if (!tblCache)
		                              return downTable.mutate(req);
		                          var promise = downTable.mutate(req);
		                          if ((req.type === 'add' || req.type === 'put') &&
		                              (req.values.length >= 50 ||
		                                  getEffectiveKeys(primKey, req).some(function (key) { return key == null; }))) {
		                              promise.then(function (res) {
		                                  var reqWithResolvedKeys = __assign(__assign({}, req), { values: req.values.map(function (value, i) {
		                                          var _a;
		                                          if (res.failures[i])
		                                              return value;
		                                          var valueWithKey = ((_a = primKey.keyPath) === null || _a === void 0 ? void 0 : _a.includes('.'))
		                                              ? deepClone(value)
		                                              : __assign({}, value);
		                                          setByKeyPath(valueWithKey, primKey.keyPath, res.results[i]);
		                                          return valueWithKey;
		                                      }) });
		                                  var adjustedReq = adjustOptimisticFromFailures(tblCache, reqWithResolvedKeys, res);
		                                  tblCache.optimisticOps.push(adjustedReq);
		                                  queueMicrotask(function () {
		                                      return req.mutatedParts &&
		                                          signalSubscribersLazily(req.mutatedParts);
		                                  });
		                              });
		                          }
		                          else {
		                              tblCache.optimisticOps.push(req);
		                              req.mutatedParts && signalSubscribersLazily(req.mutatedParts);
		                              promise.then(function (res) {
		                                  if (res.numFailures > 0) {
		                                      delArrayItem(tblCache.optimisticOps, req);
		                                      var adjustedReq = adjustOptimisticFromFailures(tblCache, req, res);
		                                      if (adjustedReq) {
		                                          tblCache.optimisticOps.push(adjustedReq);
		                                      }
		                                      req.mutatedParts && signalSubscribersLazily(req.mutatedParts);
		                                  }
		                              });
		                              promise.catch(function () {
		                                  delArrayItem(tblCache.optimisticOps, req);
		                                  req.mutatedParts && signalSubscribersLazily(req.mutatedParts);
		                              });
		                          }
		                          return promise;
		                      }, query: function (req) {
		                          var _a;
		                          if (!isCachableContext(PSD, downTable) ||
		                              !isCachableRequest('query', req))
		                              return downTable.query(req);
		                          var freezeResults = ((_a = PSD.trans) === null || _a === void 0 ? void 0 : _a.db._options.cache) ===
		                              'immutable';
		                          var _b = PSD, requery = _b.requery, signal = _b.signal;
		                          var _c = findCompatibleQuery(dbName, tableName, 'query', req), cacheEntry = _c[0], exactMatch = _c[1], tblCache = _c[2], container = _c[3];
		                          if (cacheEntry && exactMatch) {
		                              cacheEntry.obsSet = req.obsSet;
		                          }
		                          else {
		                              var promise = downTable
		                                  .query(req)
		                                  .then(function (res) {
		                                  var result = res.result;
		                                  if (cacheEntry)
		                                      cacheEntry.res = result;
		                                  if (freezeResults) {
		                                      for (var i = 0, l = result.length; i < l; ++i) {
		                                          Object.freeze(result[i]);
		                                      }
		                                      Object.freeze(result);
		                                  }
		                                  return res;
		                              })
		                                  .catch(function (error) {
		                                  if (container && cacheEntry)
		                                      delArrayItem(container, cacheEntry);
		                                  return Promise.reject(error);
		                              });
		                              cacheEntry = {
		                                  obsSet: req.obsSet,
		                                  promise: promise,
		                                  subscribers: new Set(),
		                                  type: 'query',
		                                  req: req,
		                                  dirty: false,
		                              };
		                              if (container) {
		                                  container.push(cacheEntry);
		                              }
		                              else {
		                                  container = [cacheEntry];
		                                  if (!tblCache) {
		                                      tblCache = cache["idb://".concat(dbName, "/").concat(tableName)] = {
		                                          queries: {
		                                              query: {},
		                                              count: {},
		                                          },
		                                          objs: new Map(),
		                                          optimisticOps: [],
		                                          unsignaledParts: {},
		                                      };
		                                  }
		                                  tblCache.queries.query[req.query.index.name || ''] = container;
		                              }
		                          }
		                          subscribeToCacheEntry(cacheEntry, container, requery, signal);
		                          return cacheEntry.promise.then(function (res) {
		                              var result = applyOptimisticOps(res.result, req, tblCache === null || tblCache === void 0 ? void 0 : tblCache.optimisticOps, downTable, cacheEntry, freezeResults);
		                              return {
		                                  result: freezeResults ? result : deepClone(result),
		                              };
		                          });
		                      } });
		                  return tableMW;
		              } });
		          return coreMW;
		      },
		  };

		  function vipify(target, vipDb) {
		      return new Proxy(target, {
		          get: function (target, prop, receiver) {
		              if (prop === 'db')
		                  return vipDb;
		              return Reflect.get(target, prop, receiver);
		          },
		      });
		  }

		  var Dexie$1 =  (function () {
		      function Dexie(name, options) {
		          var _this = this;
		          this._middlewares = {};
		          this.verno = 0;
		          var deps = Dexie.dependencies;
		          this._options = options = __assign({
		              addons: Dexie.addons, autoOpen: true,
		              indexedDB: deps.indexedDB, IDBKeyRange: deps.IDBKeyRange, cache: 'cloned', maxConnections: DEFAULT_MAX_CONNECTIONS }, options);
		          this._deps = {
		              indexedDB: options.indexedDB,
		              IDBKeyRange: options.IDBKeyRange,
		          };
		          var addons = options.addons;
		          this._dbSchema = {};
		          this._versions = [];
		          this._storeNames = [];
		          this._allTables = {};
		          this.idbdb = null;
		          this._novip = this;
		          var state = {
		              dbOpenError: null,
		              isBeingOpened: false,
		              onReadyBeingFired: null,
		              openComplete: false,
		              dbReadyResolve: nop,
		              dbReadyPromise: null,
		              cancelOpen: nop,
		              openCanceller: null,
		              autoSchema: true,
		              PR1398_maxLoop: 3,
		              autoOpen: options.autoOpen,
		          };
		          state.dbReadyPromise = new DexiePromise(function (resolve) {
		              state.dbReadyResolve = resolve;
		          });
		          state.openCanceller = new DexiePromise(function (_, reject) {
		              state.cancelOpen = reject;
		          });
		          this._state = state;
		          this.name = name;
		          this.on = Events(this, 'populate', 'blocked', 'versionchange', 'close', {
		              ready: [promisableChain, nop],
		          });
		          this.once = function (event, callback) {
		              var fn = function () {
		                  var args = [];
		                  for (var _i = 0; _i < arguments.length; _i++) {
		                      args[_i] = arguments[_i];
		                  }
		                  _this.on(event).unsubscribe(fn);
		                  callback.apply(_this, args);
		              };
		              return _this.on(event, fn);
		          };
		          this.on.ready.subscribe = override(this.on.ready.subscribe, function (subscribe) {
		              return function (subscriber, bSticky) {
		                  Dexie.vip(function () {
		                      var state = _this._state;
		                      if (state.openComplete) {
		                          if (!state.dbOpenError)
		                              DexiePromise.resolve().then(subscriber);
		                          if (bSticky)
		                              subscribe(subscriber);
		                      }
		                      else if (state.onReadyBeingFired) {
		                          state.onReadyBeingFired.push(subscriber);
		                          if (bSticky)
		                              subscribe(subscriber);
		                      }
		                      else {
		                          subscribe(subscriber);
		                          var db_1 = _this;
		                          if (!bSticky)
		                              subscribe(function unsubscribe() {
		                                  db_1.on.ready.unsubscribe(subscriber);
		                                  db_1.on.ready.unsubscribe(unsubscribe);
		                              });
		                      }
		                  });
		              };
		          });
		          this.Collection = createCollectionConstructor(this);
		          this.Table = createTableConstructor(this);
		          this.Transaction = createTransactionConstructor(this);
		          this.Version = createVersionConstructor(this);
		          this.WhereClause = createWhereClauseConstructor(this);
		          this.on('versionchange', function (ev) {
		              if (ev.newVersion > 0)
		                  console.warn("Another connection wants to upgrade database '".concat(_this.name, "'. Closing db now to resume the upgrade."));
		              else
		                  console.warn("Another connection wants to delete database '".concat(_this.name, "'. Closing db now to resume the delete request."));
		              _this.close({ disableAutoOpen: false });
		          });
		          this.on('blocked', function (ev) {
		              if (!ev.newVersion || ev.newVersion < ev.oldVersion)
		                  console.warn("Dexie.delete('".concat(_this.name, "') was blocked"));
		              else
		                  console.warn("Upgrade '".concat(_this.name, "' blocked by other connection holding version ").concat(ev.oldVersion / 10));
		          });
		          this._maxKey = getMaxKey(options.IDBKeyRange);
		          this._createTransaction = function (mode, storeNames, dbschema, parentTransaction) {
		              return new _this.Transaction(mode, storeNames, dbschema, _this._options.chromeTransactionDurability, parentTransaction);
		          };
		          this._fireOnBlocked = function (ev) {
		              _this.on('blocked').fire(ev);
		              connections
		                  .toArray()
		                  .filter(function (c) { return c.name === _this.name && c !== _this && !c._state.vcFired; })
		                  .map(function (c) { return c.on('versionchange').fire(ev); });
		          };
		          this.use(cacheExistingValuesMiddleware);
		          this.use(cacheMiddleware);
		          this.use(observabilityMiddleware);
		          this.use(virtualIndexMiddleware);
		          this.use(hooksMiddleware);
		          var vipDB = new Proxy(this, {
		              get: function (_, prop, receiver) {
		                  if (prop === '_vip')
		                      return true;
		                  if (prop === 'table')
		                      return function (tableName) { return vipify(_this.table(tableName), vipDB); };
		                  var rv = Reflect.get(_, prop, receiver);
		                  if (rv instanceof Table)
		                      return vipify(rv, vipDB);
		                  if (prop === 'tables')
		                      return rv.map(function (t) { return vipify(t, vipDB); });
		                  if (prop === '_createTransaction')
		                      return function () {
		                          var tx = rv.apply(this, arguments);
		                          return vipify(tx, vipDB);
		                      };
		                  return rv;
		              },
		          });
		          this.vip = vipDB;
		          addons.forEach(function (addon) { return addon(_this); });
		      }
		      Dexie.prototype.version = function (versionNumber) {
		          if (isNaN(versionNumber) || versionNumber < 0.1)
		              throw new exceptions.Type("Given version is not a positive number");
		          versionNumber = Math.round(versionNumber * 10) / 10;
		          if (this.idbdb || this._state.isBeingOpened)
		              throw new exceptions.Schema('Cannot add version when database is open');
		          this.verno = Math.max(this.verno, versionNumber);
		          var versions = this._versions;
		          var versionInstance = versions.filter(function (v) { return v._cfg.version === versionNumber; })[0];
		          if (versionInstance)
		              return versionInstance;
		          versionInstance = new this.Version(versionNumber);
		          versions.push(versionInstance);
		          versions.sort(lowerVersionFirst);
		          versionInstance.stores({});
		          this._state.autoSchema = false;
		          return versionInstance;
		      };
		      Dexie.prototype._whenReady = function (fn) {
		          var _this = this;
		          return this.idbdb &&
		              (this._state.openComplete || PSD.letThrough || this._vip)
		              ? fn()
		              : new DexiePromise(function (resolve, reject) {
		                  if (_this._state.openComplete) {
		                      return reject(new exceptions.DatabaseClosed(_this._state.dbOpenError));
		                  }
		                  if (!_this._state.isBeingOpened) {
		                      if (!_this._state.autoOpen) {
		                          reject(new exceptions.DatabaseClosed());
		                          return;
		                      }
		                      _this.open().catch(nop);
		                  }
		                  _this._state.dbReadyPromise.then(resolve, reject);
		              }).then(fn);
		      };
		      Dexie.prototype.use = function (_a) {
		          var stack = _a.stack, create = _a.create, level = _a.level, name = _a.name;
		          if (name)
		              this.unuse({ stack: stack, name: name });
		          var middlewares = this._middlewares[stack] || (this._middlewares[stack] = []);
		          middlewares.push({
		              stack: stack,
		              create: create,
		              level: level == null ? 10 : level,
		              name: name,
		          });
		          middlewares.sort(function (a, b) { return a.level - b.level; });
		          return this;
		      };
		      Dexie.prototype.unuse = function (_a) {
		          var stack = _a.stack, name = _a.name, create = _a.create;
		          if (stack && this._middlewares[stack]) {
		              this._middlewares[stack] = this._middlewares[stack].filter(function (mw) {
		                  return create
		                      ? mw.create !== create
		                      : name
		                          ? mw.name !== name
		                          : false;
		              });
		          }
		          return this;
		      };
		      Dexie.prototype.open = function () {
		          var _this = this;
		          return usePSD(globalPSD,
		          function () { return dexieOpen(_this); });
		      };
		      Dexie.prototype._close = function () {
		          this.on.close.fire(new CustomEvent('close'));
		          var state = this._state;
		          connections.remove(this);
		          if (this.idbdb) {
		              try {
		                  this.idbdb.close();
		              }
		              catch (e) { }
		              this.idbdb = null;
		          }
		          if (!state.isBeingOpened) {
		              state.dbReadyPromise = new DexiePromise(function (resolve) {
		                  state.dbReadyResolve = resolve;
		              });
		              state.openCanceller = new DexiePromise(function (_, reject) {
		                  state.cancelOpen = reject;
		              });
		          }
		      };
		      Dexie.prototype.close = function (_a) {
		          var _b = _a === void 0 ? { disableAutoOpen: true } : _a, disableAutoOpen = _b.disableAutoOpen;
		          var state = this._state;
		          if (disableAutoOpen) {
		              if (state.isBeingOpened) {
		                  state.cancelOpen(new exceptions.DatabaseClosed());
		              }
		              this._close();
		              state.autoOpen = false;
		              state.dbOpenError = new exceptions.DatabaseClosed();
		          }
		          else {
		              this._close();
		              state.autoOpen = this._options.autoOpen || state.isBeingOpened;
		              state.openComplete = false;
		              state.dbOpenError = null;
		          }
		      };
		      Dexie.prototype.delete = function (closeOptions) {
		          var _this = this;
		          if (closeOptions === void 0) { closeOptions = { disableAutoOpen: true }; }
		          var hasInvalidArguments = arguments.length > 0 && typeof arguments[0] !== 'object';
		          var state = this._state;
		          return new DexiePromise(function (resolve, reject) {
		              var doDelete = function () {
		                  _this.close(closeOptions);
		                  var req = _this._deps.indexedDB.deleteDatabase(_this.name);
		                  req.onsuccess = wrap(function () {
		                      _onDatabaseDeleted(_this._deps, _this.name);
		                      resolve();
		                  });
		                  req.onerror = eventRejectHandler(reject);
		                  req.onblocked = _this._fireOnBlocked;
		              };
		              if (hasInvalidArguments)
		                  throw new exceptions.InvalidArgument('Invalid closeOptions argument to db.delete()');
		              if (state.isBeingOpened) {
		                  state.dbReadyPromise.then(doDelete);
		              }
		              else {
		                  doDelete();
		              }
		          });
		      };
		      Dexie.prototype.backendDB = function () {
		          return this.idbdb;
		      };
		      Dexie.prototype.isOpen = function () {
		          return this.idbdb !== null;
		      };
		      Dexie.prototype.hasBeenClosed = function () {
		          var dbOpenError = this._state.dbOpenError;
		          return dbOpenError && dbOpenError.name === 'DatabaseClosedError';
		      };
		      Dexie.prototype.hasFailed = function () {
		          return this._state.dbOpenError !== null;
		      };
		      Dexie.prototype.dynamicallyOpened = function () {
		          return this._state.autoSchema;
		      };
		      Object.defineProperty(Dexie.prototype, "tables", {
		          get: function () {
		              var _this = this;
		              return keys(this._allTables).map(function (name) { return _this._allTables[name]; });
		          },
		          enumerable: false,
		          configurable: true
		      });
		      Dexie.prototype.transaction = function () {
		          var args = extractTransactionArgs.apply(this, arguments);
		          return this._transaction.apply(this, args);
		      };
		      Dexie.prototype._transaction = function (mode, tables, scopeFunc) {
		          var _this = this;
		          var parentTransaction = PSD.trans;
		          if (!parentTransaction ||
		              parentTransaction.db !== this ||
		              mode.indexOf('!') !== -1)
		              parentTransaction = null;
		          var onlyIfCompatible = mode.indexOf('?') !== -1;
		          mode = mode.replace('!', '').replace('?', '');
		          var idbMode, storeNames;
		          try {
		              storeNames = tables.map(function (table) {
		                  var storeName = table instanceof _this.Table ? table.name : table;
		                  if (typeof storeName !== 'string')
		                      throw new TypeError('Invalid table argument to Dexie.transaction(). Only Table or String are allowed');
		                  return storeName;
		              });
		              if (mode == 'r' || mode === READONLY)
		                  idbMode = READONLY;
		              else if (mode == 'rw' || mode == READWRITE)
		                  idbMode = READWRITE;
		              else
		                  throw new exceptions.InvalidArgument('Invalid transaction mode: ' + mode);
		              if (parentTransaction) {
		                  if (parentTransaction.mode === READONLY && idbMode === READWRITE) {
		                      if (onlyIfCompatible) {
		                          parentTransaction = null;
		                      }
		                      else
		                          throw new exceptions.SubTransaction('Cannot enter a sub-transaction with READWRITE mode when parent transaction is READONLY');
		                  }
		                  if (parentTransaction) {
		                      storeNames.forEach(function (storeName) {
		                          if (parentTransaction &&
		                              parentTransaction.storeNames.indexOf(storeName) === -1) {
		                              if (onlyIfCompatible) {
		                                  parentTransaction = null;
		                              }
		                              else
		                                  throw new exceptions.SubTransaction('Table ' + storeName + ' not included in parent transaction.');
		                          }
		                      });
		                  }
		                  if (onlyIfCompatible &&
		                      parentTransaction &&
		                      !parentTransaction.active) {
		                      parentTransaction = null;
		                  }
		              }
		          }
		          catch (e) {
		              return parentTransaction
		                  ? parentTransaction._promise(null, function (_, reject) {
		                      reject(e);
		                  })
		                  : rejection(e);
		          }
		          var enterTransaction = enterTransactionScope.bind(null, this, idbMode, storeNames, parentTransaction, scopeFunc);
		          return parentTransaction
		              ? parentTransaction._promise(idbMode, enterTransaction, 'lock')
		              : PSD.trans
		                  ?
		                      usePSD(PSD.transless, function () { return _this._whenReady(enterTransaction); })
		                  : this._whenReady(enterTransaction);
		      };
		      Dexie.prototype.table = function (tableName) {
		          if (!hasOwn(this._allTables, tableName)) {
		              throw new exceptions.InvalidTable("Table ".concat(tableName, " does not exist"));
		          }
		          return this._allTables[tableName];
		      };
		      return Dexie;
		  }());

		  var symbolObservable = typeof Symbol !== 'undefined' && 'observable' in Symbol
		      ? Symbol.observable
		      : '@@observable';
		  var Observable =  (function () {
		      function Observable(subscribe) {
		          this._subscribe = subscribe;
		      }
		      Observable.prototype.subscribe = function (x, error, complete) {
		          return this._subscribe(!x || typeof x === 'function' ? { next: x, error: error, complete: complete } : x);
		      };
		      Observable.prototype[symbolObservable] = function () {
		          return this;
		      };
		      return Observable;
		  }());

		  var domDeps;
		  try {
		      domDeps = {
		          indexedDB: _global.indexedDB ||
		              _global.mozIndexedDB ||
		              _global.webkitIndexedDB ||
		              _global.msIndexedDB,
		          IDBKeyRange: _global.IDBKeyRange || _global.webkitIDBKeyRange,
		      };
		  }
		  catch (e) {
		      domDeps = { indexedDB: null, IDBKeyRange: null };
		  }

		  function liveQuery(querier) {
		      var hasValue = false;
		      var currentValue;
		      var observable = new Observable(function (observer) {
		          var scopeFuncIsAsync = isAsyncFunction(querier);
		          function execute(ctx) {
		              var wasRootExec = beginMicroTickScope();
		              try {
		                  if (scopeFuncIsAsync) {
		                      incrementExpectedAwaits();
		                  }
		                  var rv = newScope(querier, ctx);
		                  if (scopeFuncIsAsync) {
		                      rv = rv.finally(decrementExpectedAwaits);
		                  }
		                  return rv;
		              }
		              finally {
		                  wasRootExec && endMicroTickScope();
		              }
		          }
		          var closed = false;
		          var abortController;
		          var accumMuts = {};
		          var currentObs = {};
		          var subscription = {
		              get closed() {
		                  return closed;
		              },
		              unsubscribe: function () {
		                  if (closed)
		                      return;
		                  closed = true;
		                  if (abortController)
		                      abortController.abort();
		                  if (startedListening)
		                      globalEvents.storagemutated.unsubscribe(mutationListener);
		              },
		          };
		          observer.start && observer.start(subscription);
		          var startedListening = false;
		          var doQuery = function () { return execInGlobalContext(_doQuery); };
		          function shouldNotify() {
		              return obsSetsOverlap(currentObs, accumMuts);
		          }
		          var mutationListener = function (parts) {
		              extendObservabilitySet(accumMuts, parts);
		              if (shouldNotify()) {
		                  doQuery();
		              }
		          };
		          var _doQuery = function () {
		              if (closed ||
		                  !domDeps.indexedDB)
		               {
		                  return;
		              }
		              accumMuts = {};
		              var subscr = {};
		              if (abortController)
		                  abortController.abort();
		              abortController = new AbortController();
		              var ctx = {
		                  subscr: subscr,
		                  signal: abortController.signal,
		                  requery: doQuery,
		                  querier: querier,
		                  trans: null,
		              };
		              var ret = execute(ctx);
		              if (!startedListening) {
		                  globalEvents.storagemutated.subscribe(mutationListener);
		                  startedListening = true;
		              }
		              Promise.resolve(ret).then(function (result) {
		                  hasValue = true;
		                  currentValue = result;
		                  if (closed || ctx.signal.aborted) {
		                      return;
		                  }
		                  if (shouldNotify()) {
		                      doQuery();
		                  }
		                  else {
		                      currentObs = subscr;
		                      if (shouldNotify()) {
		                          doQuery();
		                      }
		                      else {
		                          accumMuts = {};
		                          execInGlobalContext(function () { return !closed && observer.next && observer.next(result); });
		                      }
		                  }
		              }, function (err) {
		                  if (closed || ctx.signal.aborted) {
		                      return;
		                  }
		                  hasValue = false;
		                  if (!['DatabaseClosedError', 'AbortError'].includes(err === null || err === void 0 ? void 0 : err.name)) {
		                      if (!closed)
		                          execInGlobalContext(function () {
		                              if (closed)
		                                  return;
		                              observer.error && observer.error(err);
		                          });
		                  }
		              });
		          };
		          setTimeout(doQuery, 0);
		          return subscription;
		      });
		      observable.hasValue = function () { return hasValue; };
		      observable.getValue = function () { return currentValue; };
		      return observable;
		  }

		  var Dexie = Dexie$1;
		  props(Dexie, __assign(__assign({}, fullNameExceptions), {
		      delete: function (databaseName) {
		          var db = new Dexie(databaseName, { addons: [] });
		          return db.delete();
		      },
		      exists: function (name) {
		          return new Dexie(name, { addons: [] })
		              .open()
		              .then(function (db) {
		              db.close();
		              return true;
		          })
		              .catch('NoSuchDatabaseError', function () { return false; });
		      },
		      getDatabaseNames: function (cb) {
		          try {
		              return getDatabaseNames(Dexie.dependencies).then(cb);
		          }
		          catch (_a) {
		              return rejection(new exceptions.MissingAPI());
		          }
		      },
		      defineClass: function () {
		          function Class(content) {
		              extend(this, content);
		          }
		          return Class;
		      }, ignoreTransaction: function (scopeFunc) {
		          return PSD.trans
		              ? usePSD(PSD.transless || globalPSD, scopeFunc)
		              : scopeFunc();
		      }, vip: vip, async: function (generatorFn) {
		          return function () {
		              try {
		                  var rv = awaitIterator(generatorFn.apply(this, arguments));
		                  if (!rv || typeof rv.then !== 'function')
		                      return DexiePromise.resolve(rv);
		                  return rv;
		              }
		              catch (e) {
		                  return rejection(e);
		              }
		          };
		      }, spawn: function (generatorFn, args, thiz) {
		          try {
		              var rv = awaitIterator(generatorFn.apply(thiz, args || []));
		              if (!rv || typeof rv.then !== 'function')
		                  return DexiePromise.resolve(rv);
		              return rv;
		          }
		          catch (e) {
		              return rejection(e);
		          }
		      },
		      currentTransaction: {
		          get: function () { return PSD.trans || null; },
		      }, waitFor: function (promiseOrFunction, optionalTimeout) {
		          var promise = DexiePromise.resolve(typeof promiseOrFunction === 'function'
		              ? Dexie.ignoreTransaction(promiseOrFunction)
		              : promiseOrFunction).timeout(optionalTimeout || 60000);
		          return PSD.trans ? PSD.trans.waitFor(promise) : promise;
		      },
		      Promise: DexiePromise,
		      debug: {
		          get: function () { return debug; },
		          set: function (value) {
		              setDebug(value);
		          },
		      },
		      derive: derive, extend: extend, props: props, override: override,
		      Events: Events, on: globalEvents, liveQuery: liveQuery, extendObservabilitySet: extendObservabilitySet,
		      getByKeyPath: getByKeyPath, setByKeyPath: setByKeyPath, delByKeyPath: delByKeyPath, shallowClone: shallowClone, deepClone: deepClone, getObjectDiff: getObjectDiff, cmp: cmp, asap: asap$1,
		      minKey: minKey,
		      addons: [],
		      connections: {
		          get: connections.toArray,
		      },
		      errnames: errnames,
		      dependencies: domDeps, cache: cache,
		      semVer: DEXIE_VERSION, version: DEXIE_VERSION.split('.')
		          .map(function (n) { return parseInt(n); })
		          .reduce(function (p, c, i) { return p + c / Math.pow(10, i * 2); }) }));
		  Dexie.maxKey = getMaxKey(Dexie.dependencies.IDBKeyRange);

		  if (typeof dispatchEvent !== 'undefined' &&
		      typeof addEventListener !== 'undefined') {
		      globalEvents(DEXIE_STORAGE_MUTATED_EVENT_NAME, function (updatedParts) {
		          if (!propagatingLocally) {
		              var event_1;
		              event_1 = new CustomEvent(STORAGE_MUTATED_DOM_EVENT_NAME, {
		                  detail: updatedParts,
		              });
		              propagatingLocally = true;
		              dispatchEvent(event_1);
		              propagatingLocally = false;
		          }
		      });
		      addEventListener(STORAGE_MUTATED_DOM_EVENT_NAME, function (_a) {
		          var detail = _a.detail;
		          if (!propagatingLocally) {
		              propagateLocally(detail);
		          }
		      });
		  }
		  function propagateLocally(updateParts) {
		      var wasMe = propagatingLocally;
		      try {
		          propagatingLocally = true;
		          globalEvents.storagemutated.fire(updateParts);
		          signalSubscribersNow(updateParts, true);
		      }
		      finally {
		          propagatingLocally = wasMe;
		      }
		  }
		  var propagatingLocally = false;

		  var bc;
		  var createBC = function () { };
		  if (typeof BroadcastChannel !== 'undefined') {
		      createBC = function () {
		          bc = new BroadcastChannel(STORAGE_MUTATED_DOM_EVENT_NAME);
		          bc.onmessage = function (ev) { return ev.data && propagateLocally(ev.data); };
		      };
		      createBC();
		      if (typeof bc.unref === 'function') {
		          bc.unref();
		      }
		      globalEvents(DEXIE_STORAGE_MUTATED_EVENT_NAME, function (changedParts) {
		          if (!propagatingLocally) {
		              bc.postMessage(changedParts);
		          }
		      });
		  }

		  if (typeof addEventListener !== 'undefined') {
		      addEventListener('pagehide', function (event) {
		          if (!Dexie$1.disableBfCache && event.persisted) {
		              if (debug)
		                  console.debug('Dexie: handling persisted pagehide');
		              bc === null || bc === void 0 ? void 0 : bc.close();
		              for (var _i = 0, _a = connections.toArray(); _i < _a.length; _i++) {
		                  var db = _a[_i];
		                  db.close({ disableAutoOpen: false });
		              }
		          }
		      });
		      addEventListener('pageshow', function (event) {
		          if (!Dexie$1.disableBfCache && event.persisted) {
		              if (debug)
		                  console.debug('Dexie: handling persisted pageshow');
		              createBC();
		              propagateLocally({ all: new RangeSet(-Infinity, [[]]) });
		          }
		      });
		  }

		  function add(value) {
		      return new PropModification({ add: value });
		  }

		  function remove(value) {
		      return new PropModification({ remove: value });
		  }

		  function replacePrefix(a, b) {
		      return new PropModification({ replacePrefix: [a, b] });
		  }

		  DexiePromise.rejectionMapper = mapError;
		  setDebug(debug);

		  var namedExports = /*#__PURE__*/Object.freeze({
		    __proto__: null,
		    DEFAULT_MAX_CONNECTIONS: DEFAULT_MAX_CONNECTIONS,
		    Dexie: Dexie$1,
		    Entity: Entity,
		    PropModification: PropModification,
		    RangeSet: RangeSet,
		    add: add,
		    cmp: cmp,
		    default: Dexie$1,
		    liveQuery: liveQuery,
		    mergeRanges: mergeRanges,
		    rangesOverlap: rangesOverlap,
		    remove: remove,
		    replacePrefix: replacePrefix
		  });

		  __assign(Dexie$1, namedExports, { default: Dexie$1 });

		  return Dexie$1;

		}));
		
	} (dexie$1));
	return dexie$1.exports;
}

var dexieExports = requireDexie();
const _Dexie = /*@__PURE__*/getDefaultExportFromCjs(dexieExports);

// Making the module version consumable via require - to prohibit
// multiple occurrancies of the same module in the same app
// (dual package hazard, https://nodejs.org/api/packages.html#dual-package-hazard)
const DexieSymbol = Symbol.for("Dexie");
const Dexie = globalThis[DexieSymbol] || (globalThis[DexieSymbol] = _Dexie);
if (_Dexie.semVer !== Dexie.semVer) {
    throw new Error(`Two different versions of Dexie loaded in the same app: ${_Dexie.semVer} and ${Dexie.semVer}`);
}
const { liveQuery, mergeRanges, rangesOverlap, RangeSet, cmp, Entity,
    PropModification, replacePrefix, add: add$1, remove,
    DexieYProvider } = Dexie;

/*!
 *  decimal.js v10.6.0
 *  An arbitrary-precision Decimal type for JavaScript.
 *  https://github.com/MikeMcl/decimal.js
 *  Copyright (c) 2025 Michael Mclaughlin <M8ch88l@gmail.com>
 *  MIT Licence
 */


// -----------------------------------  EDITABLE DEFAULTS  ------------------------------------ //


  // The maximum exponent magnitude.
  // The limit on the value of `toExpNeg`, `toExpPos`, `minE` and `maxE`.
var EXP_LIMIT = 9e15,                      // 0 to 9e15

  // The limit on the value of `precision`, and on the value of the first argument to
  // `toDecimalPlaces`, `toExponential`, `toFixed`, `toPrecision` and `toSignificantDigits`.
  MAX_DIGITS = 1e9,                        // 0 to 1e9

  // Base conversion alphabet.
  NUMERALS = '0123456789abcdef',

  // The natural logarithm of 10 (1025 digits).
  LN10 = '2.3025850929940456840179914546843642076011014886287729760333279009675726096773524802359972050895982983419677840422862486334095254650828067566662873690987816894829072083255546808437998948262331985283935053089653777326288461633662222876982198867465436674744042432743651550489343149393914796194044002221051017141748003688084012647080685567743216228355220114804663715659121373450747856947683463616792101806445070648000277502684916746550586856935673420670581136429224554405758925724208241314695689016758940256776311356919292033376587141660230105703089634572075440370847469940168269282808481184289314848524948644871927809676271275775397027668605952496716674183485704422507197965004714951050492214776567636938662976979522110718264549734772662425709429322582798502585509785265383207606726317164309505995087807523710333101197857547331541421808427543863591778117054309827482385045648019095610299291824318237525357709750539565187697510374970888692180205189339507238539205144634197265287286965110862571492198849978748873771345686209167058',

  // Pi (1025 digits).
  PI = '3.1415926535897932384626433832795028841971693993751058209749445923078164062862089986280348253421170679821480865132823066470938446095505822317253594081284811174502841027019385211055596446229489549303819644288109756659334461284756482337867831652712019091456485669234603486104543266482133936072602491412737245870066063155881748815209209628292540917153643678925903600113305305488204665213841469519415116094330572703657595919530921861173819326117931051185480744623799627495673518857527248912279381830119491298336733624406566430860213949463952247371907021798609437027705392171762931767523846748184676694051320005681271452635608277857713427577896091736371787214684409012249534301465495853710507922796892589235420199561121290219608640344181598136297747713099605187072113499999983729780499510597317328160963185950244594553469083026425223082533446850352619311881710100031378387528865875332083814206171776691473035982534904287554687311595628638823537875937519577818577805321712268066130019278766111959092164201989380952572010654858632789',


  // The initial configuration properties of the Decimal constructor.
  DEFAULTS = {

    // These values must be integers within the stated ranges (inclusive).
    // Most of these values can be changed at run-time using the `Decimal.config` method.

    // The maximum number of significant digits of the result of a calculation or base conversion.
    // E.g. `Decimal.config({ precision: 20 });`
    precision: 20,                         // 1 to MAX_DIGITS

    // The rounding mode used when rounding to `precision`.
    //
    // ROUND_UP         0 Away from zero.
    // ROUND_DOWN       1 Towards zero.
    // ROUND_CEIL       2 Towards +Infinity.
    // ROUND_FLOOR      3 Towards -Infinity.
    // ROUND_HALF_UP    4 Towards nearest neighbour. If equidistant, up.
    // ROUND_HALF_DOWN  5 Towards nearest neighbour. If equidistant, down.
    // ROUND_HALF_EVEN  6 Towards nearest neighbour. If equidistant, towards even neighbour.
    // ROUND_HALF_CEIL  7 Towards nearest neighbour. If equidistant, towards +Infinity.
    // ROUND_HALF_FLOOR 8 Towards nearest neighbour. If equidistant, towards -Infinity.
    //
    // E.g.
    // `Decimal.rounding = 4;`
    // `Decimal.rounding = Decimal.ROUND_HALF_UP;`
    rounding: 4,                           // 0 to 8

    // The modulo mode used when calculating the modulus: a mod n.
    // The quotient (q = a / n) is calculated according to the corresponding rounding mode.
    // The remainder (r) is calculated as: r = a - n * q.
    //
    // UP         0 The remainder is positive if the dividend is negative, else is negative.
    // DOWN       1 The remainder has the same sign as the dividend (JavaScript %).
    // FLOOR      3 The remainder has the same sign as the divisor (Python %).
    // HALF_EVEN  6 The IEEE 754 remainder function.
    // EUCLID     9 Euclidian division. q = sign(n) * floor(a / abs(n)). Always positive.
    //
    // Truncated division (1), floored division (3), the IEEE 754 remainder (6), and Euclidian
    // division (9) are commonly used for the modulus operation. The other rounding modes can also
    // be used, but they may not give useful results.
    modulo: 1,                             // 0 to 9

    // The exponent value at and beneath which `toString` returns exponential notation.
    // JavaScript numbers: -7
    toExpNeg: -7,                          // 0 to -EXP_LIMIT

    // The exponent value at and above which `toString` returns exponential notation.
    // JavaScript numbers: 21
    toExpPos:  21,                         // 0 to EXP_LIMIT

    // The minimum exponent value, beneath which underflow to zero occurs.
    // JavaScript numbers: -324  (5e-324)
    minE: -EXP_LIMIT,                      // -1 to -EXP_LIMIT

    // The maximum exponent value, above which overflow to Infinity occurs.
    // JavaScript numbers: 308  (1.7976931348623157e+308)
    maxE: EXP_LIMIT,                       // 1 to EXP_LIMIT

    // Whether to use cryptographically-secure random number generation, if available.
    crypto: false                          // true/false
  },


// ----------------------------------- END OF EDITABLE DEFAULTS ------------------------------- //


  inexact, quadrant,
  external = true,

  decimalError = '[DecimalError] ',
  invalidArgument = decimalError + 'Invalid argument: ',
  precisionLimitExceeded = decimalError + 'Precision limit exceeded',
  cryptoUnavailable = decimalError + 'crypto unavailable',
  tag = '[object Decimal]',

  mathfloor = Math.floor,
  mathpow = Math.pow,

  isBinary = /^0b([01]+(\.[01]*)?|\.[01]+)(p[+-]?\d+)?$/i,
  isHex = /^0x([0-9a-f]+(\.[0-9a-f]*)?|\.[0-9a-f]+)(p[+-]?\d+)?$/i,
  isOctal = /^0o([0-7]+(\.[0-7]*)?|\.[0-7]+)(p[+-]?\d+)?$/i,
  isDecimal = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,

  BASE = 1e7,
  LOG_BASE = 7,
  MAX_SAFE_INTEGER = 9007199254740991,

  LN10_PRECISION = LN10.length - 1,
  PI_PRECISION = PI.length - 1,

  // Decimal.prototype object
  P = { toStringTag: tag };


// Decimal prototype methods


/*
 *  absoluteValue             abs
 *  ceil
 *  clampedTo                 clamp
 *  comparedTo                cmp
 *  cosine                    cos
 *  cubeRoot                  cbrt
 *  decimalPlaces             dp
 *  dividedBy                 div
 *  dividedToIntegerBy        divToInt
 *  equals                    eq
 *  floor
 *  greaterThan               gt
 *  greaterThanOrEqualTo      gte
 *  hyperbolicCosine          cosh
 *  hyperbolicSine            sinh
 *  hyperbolicTangent         tanh
 *  inverseCosine             acos
 *  inverseHyperbolicCosine   acosh
 *  inverseHyperbolicSine     asinh
 *  inverseHyperbolicTangent  atanh
 *  inverseSine               asin
 *  inverseTangent            atan
 *  isFinite
 *  isInteger                 isInt
 *  isNaN
 *  isNegative                isNeg
 *  isPositive                isPos
 *  isZero
 *  lessThan                  lt
 *  lessThanOrEqualTo         lte
 *  logarithm                 log
 *  [maximum]                 [max]
 *  [minimum]                 [min]
 *  minus                     sub
 *  modulo                    mod
 *  naturalExponential        exp
 *  naturalLogarithm          ln
 *  negated                   neg
 *  plus                      add
 *  precision                 sd
 *  round
 *  sine                      sin
 *  squareRoot                sqrt
 *  tangent                   tan
 *  times                     mul
 *  toBinary
 *  toDecimalPlaces           toDP
 *  toExponential
 *  toFixed
 *  toFraction
 *  toHexadecimal             toHex
 *  toNearest
 *  toNumber
 *  toOctal
 *  toPower                   pow
 *  toPrecision
 *  toSignificantDigits       toSD
 *  toString
 *  truncated                 trunc
 *  valueOf                   toJSON
 */


/*
 * Return a new Decimal whose value is the absolute value of this Decimal.
 *
 */
P.absoluteValue = P.abs = function () {
  var x = new this.constructor(this);
  if (x.s < 0) x.s = 1;
  return finalise(x);
};


/*
 * Return a new Decimal whose value is the value of this Decimal rounded to a whole number in the
 * direction of positive Infinity.
 *
 */
P.ceil = function () {
  return finalise(new this.constructor(this), this.e + 1, 2);
};


/*
 * Return a new Decimal whose value is the value of this Decimal clamped to the range
 * delineated by `min` and `max`.
 *
 * min {number|string|bigint|Decimal}
 * max {number|string|bigint|Decimal}
 *
 */
P.clampedTo = P.clamp = function (min, max) {
  var k,
    x = this,
    Ctor = x.constructor;
  min = new Ctor(min);
  max = new Ctor(max);
  if (!min.s || !max.s) return new Ctor(NaN);
  if (min.gt(max)) throw Error(invalidArgument + max);
  k = x.cmp(min);
  return k < 0 ? min : x.cmp(max) > 0 ? max : new Ctor(x);
};


/*
 * Return
 *   1    if the value of this Decimal is greater than the value of `y`,
 *  -1    if the value of this Decimal is less than the value of `y`,
 *   0    if they have the same value,
 *   NaN  if the value of either Decimal is NaN.
 *
 */
P.comparedTo = P.cmp = function (y) {
  var i, j, xdL, ydL,
    x = this,
    xd = x.d,
    yd = (y = new x.constructor(y)).d,
    xs = x.s,
    ys = y.s;

  // Either NaN or ±Infinity?
  if (!xd || !yd) {
    return !xs || !ys ? NaN : xs !== ys ? xs : xd === yd ? 0 : !xd ^ xs < 0 ? 1 : -1;
  }

  // Either zero?
  if (!xd[0] || !yd[0]) return xd[0] ? xs : yd[0] ? -ys : 0;

  // Signs differ?
  if (xs !== ys) return xs;

  // Compare exponents.
  if (x.e !== y.e) return x.e > y.e ^ xs < 0 ? 1 : -1;

  xdL = xd.length;
  ydL = yd.length;

  // Compare digit by digit.
  for (i = 0, j = xdL < ydL ? xdL : ydL; i < j; ++i) {
    if (xd[i] !== yd[i]) return xd[i] > yd[i] ^ xs < 0 ? 1 : -1;
  }

  // Compare lengths.
  return xdL === ydL ? 0 : xdL > ydL ^ xs < 0 ? 1 : -1;
};


/*
 * Return a new Decimal whose value is the cosine of the value in radians of this Decimal.
 *
 * Domain: [-Infinity, Infinity]
 * Range: [-1, 1]
 *
 * cos(0)         = 1
 * cos(-0)        = 1
 * cos(Infinity)  = NaN
 * cos(-Infinity) = NaN
 * cos(NaN)       = NaN
 *
 */
P.cosine = P.cos = function () {
  var pr, rm,
    x = this,
    Ctor = x.constructor;

  if (!x.d) return new Ctor(NaN);

  // cos(0) = cos(-0) = 1
  if (!x.d[0]) return new Ctor(1);

  pr = Ctor.precision;
  rm = Ctor.rounding;
  Ctor.precision = pr + Math.max(x.e, x.sd()) + LOG_BASE;
  Ctor.rounding = 1;

  x = cosine(Ctor, toLessThanHalfPi(Ctor, x));

  Ctor.precision = pr;
  Ctor.rounding = rm;

  return finalise(quadrant == 2 || quadrant == 3 ? x.neg() : x, pr, rm, true);
};


/*
 *
 * Return a new Decimal whose value is the cube root of the value of this Decimal, rounded to
 * `precision` significant digits using rounding mode `rounding`.
 *
 *  cbrt(0)  =  0
 *  cbrt(-0) = -0
 *  cbrt(1)  =  1
 *  cbrt(-1) = -1
 *  cbrt(N)  =  N
 *  cbrt(-I) = -I
 *  cbrt(I)  =  I
 *
 * Math.cbrt(x) = (x < 0 ? -Math.pow(-x, 1/3) : Math.pow(x, 1/3))
 *
 */
P.cubeRoot = P.cbrt = function () {
  var e, m, n, r, rep, s, sd, t, t3, t3plusx,
    x = this,
    Ctor = x.constructor;

  if (!x.isFinite() || x.isZero()) return new Ctor(x);
  external = false;

  // Initial estimate.
  s = x.s * mathpow(x.s * x, 1 / 3);

   // Math.cbrt underflow/overflow?
   // Pass x to Math.pow as integer, then adjust the exponent of the result.
  if (!s || Math.abs(s) == 1 / 0) {
    n = digitsToString(x.d);
    e = x.e;

    // Adjust n exponent so it is a multiple of 3 away from x exponent.
    if (s = (e - n.length + 1) % 3) n += (s == 1 || s == -2 ? '0' : '00');
    s = mathpow(n, 1 / 3);

    // Rarely, e may be one less than the result exponent value.
    e = mathfloor((e + 1) / 3) - (e % 3 == (e < 0 ? -1 : 2));

    if (s == 1 / 0) {
      n = '5e' + e;
    } else {
      n = s.toExponential();
      n = n.slice(0, n.indexOf('e') + 1) + e;
    }

    r = new Ctor(n);
    r.s = x.s;
  } else {
    r = new Ctor(s.toString());
  }

  sd = (e = Ctor.precision) + 3;

  // Halley's method.
  // TODO? Compare Newton's method.
  for (;;) {
    t = r;
    t3 = t.times(t).times(t);
    t3plusx = t3.plus(x);
    r = divide(t3plusx.plus(x).times(t), t3plusx.plus(t3), sd + 2, 1);

    // TODO? Replace with for-loop and checkRoundingDigits.
    if (digitsToString(t.d).slice(0, sd) === (n = digitsToString(r.d)).slice(0, sd)) {
      n = n.slice(sd - 3, sd + 1);

      // The 4th rounding digit may be in error by -1 so if the 4 rounding digits are 9999 or 4999
      // , i.e. approaching a rounding boundary, continue the iteration.
      if (n == '9999' || !rep && n == '4999') {

        // On the first iteration only, check to see if rounding up gives the exact result as the
        // nines may infinitely repeat.
        if (!rep) {
          finalise(t, e + 1, 0);

          if (t.times(t).times(t).eq(x)) {
            r = t;
            break;
          }
        }

        sd += 4;
        rep = 1;
      } else {

        // If the rounding digits are null, 0{0,4} or 50{0,3}, check for an exact result.
        // If not, then there are further digits and m will be truthy.
        if (!+n || !+n.slice(1) && n.charAt(0) == '5') {

          // Truncate to the first rounding digit.
          finalise(r, e + 1, 1);
          m = !r.times(r).times(r).eq(x);
        }

        break;
      }
    }
  }

  external = true;

  return finalise(r, e, Ctor.rounding, m);
};


/*
 * Return the number of decimal places of the value of this Decimal.
 *
 */
P.decimalPlaces = P.dp = function () {
  var w,
    d = this.d,
    n = NaN;

  if (d) {
    w = d.length - 1;
    n = (w - mathfloor(this.e / LOG_BASE)) * LOG_BASE;

    // Subtract the number of trailing zeros of the last word.
    w = d[w];
    if (w) for (; w % 10 == 0; w /= 10) n--;
    if (n < 0) n = 0;
  }

  return n;
};


/*
 *  n / 0 = I
 *  n / N = N
 *  n / I = 0
 *  0 / n = 0
 *  0 / 0 = N
 *  0 / N = N
 *  0 / I = 0
 *  N / n = N
 *  N / 0 = N
 *  N / N = N
 *  N / I = N
 *  I / n = I
 *  I / 0 = I
 *  I / N = N
 *  I / I = N
 *
 * Return a new Decimal whose value is the value of this Decimal divided by `y`, rounded to
 * `precision` significant digits using rounding mode `rounding`.
 *
 */
P.dividedBy = P.div = function (y) {
  return divide(this, new this.constructor(y));
};


/*
 * Return a new Decimal whose value is the integer part of dividing the value of this Decimal
 * by the value of `y`, rounded to `precision` significant digits using rounding mode `rounding`.
 *
 */
P.dividedToIntegerBy = P.divToInt = function (y) {
  var x = this,
    Ctor = x.constructor;
  return finalise(divide(x, new Ctor(y), 0, 1, 1), Ctor.precision, Ctor.rounding);
};


/*
 * Return true if the value of this Decimal is equal to the value of `y`, otherwise return false.
 *
 */
P.equals = P.eq = function (y) {
  return this.cmp(y) === 0;
};


/*
 * Return a new Decimal whose value is the value of this Decimal rounded to a whole number in the
 * direction of negative Infinity.
 *
 */
P.floor = function () {
  return finalise(new this.constructor(this), this.e + 1, 3);
};


/*
 * Return true if the value of this Decimal is greater than the value of `y`, otherwise return
 * false.
 *
 */
P.greaterThan = P.gt = function (y) {
  return this.cmp(y) > 0;
};


/*
 * Return true if the value of this Decimal is greater than or equal to the value of `y`,
 * otherwise return false.
 *
 */
P.greaterThanOrEqualTo = P.gte = function (y) {
  var k = this.cmp(y);
  return k == 1 || k === 0;
};


/*
 * Return a new Decimal whose value is the hyperbolic cosine of the value in radians of this
 * Decimal.
 *
 * Domain: [-Infinity, Infinity]
 * Range: [1, Infinity]
 *
 * cosh(x) = 1 + x^2/2! + x^4/4! + x^6/6! + ...
 *
 * cosh(0)         = 1
 * cosh(-0)        = 1
 * cosh(Infinity)  = Infinity
 * cosh(-Infinity) = Infinity
 * cosh(NaN)       = NaN
 *
 *  x        time taken (ms)   result
 * 1000      9                 9.8503555700852349694e+433
 * 10000     25                4.4034091128314607936e+4342
 * 100000    171               1.4033316802130615897e+43429
 * 1000000   3817              1.5166076984010437725e+434294
 * 10000000  abandoned after 2 minute wait
 *
 * TODO? Compare performance of cosh(x) = 0.5 * (exp(x) + exp(-x))
 *
 */
P.hyperbolicCosine = P.cosh = function () {
  var k, n, pr, rm, len,
    x = this,
    Ctor = x.constructor,
    one = new Ctor(1);

  if (!x.isFinite()) return new Ctor(x.s ? 1 / 0 : NaN);
  if (x.isZero()) return one;

  pr = Ctor.precision;
  rm = Ctor.rounding;
  Ctor.precision = pr + Math.max(x.e, x.sd()) + 4;
  Ctor.rounding = 1;
  len = x.d.length;

  // Argument reduction: cos(4x) = 1 - 8cos^2(x) + 8cos^4(x) + 1
  // i.e. cos(x) = 1 - cos^2(x/4)(8 - 8cos^2(x/4))

  // Estimate the optimum number of times to use the argument reduction.
  // TODO? Estimation reused from cosine() and may not be optimal here.
  if (len < 32) {
    k = Math.ceil(len / 3);
    n = (1 / tinyPow(4, k)).toString();
  } else {
    k = 16;
    n = '2.3283064365386962890625e-10';
  }

  x = taylorSeries(Ctor, 1, x.times(n), new Ctor(1), true);

  // Reverse argument reduction
  var cosh2_x,
    i = k,
    d8 = new Ctor(8);
  for (; i--;) {
    cosh2_x = x.times(x);
    x = one.minus(cosh2_x.times(d8.minus(cosh2_x.times(d8))));
  }

  return finalise(x, Ctor.precision = pr, Ctor.rounding = rm, true);
};


/*
 * Return a new Decimal whose value is the hyperbolic sine of the value in radians of this
 * Decimal.
 *
 * Domain: [-Infinity, Infinity]
 * Range: [-Infinity, Infinity]
 *
 * sinh(x) = x + x^3/3! + x^5/5! + x^7/7! + ...
 *
 * sinh(0)         = 0
 * sinh(-0)        = -0
 * sinh(Infinity)  = Infinity
 * sinh(-Infinity) = -Infinity
 * sinh(NaN)       = NaN
 *
 * x        time taken (ms)
 * 10       2 ms
 * 100      5 ms
 * 1000     14 ms
 * 10000    82 ms
 * 100000   886 ms            1.4033316802130615897e+43429
 * 200000   2613 ms
 * 300000   5407 ms
 * 400000   8824 ms
 * 500000   13026 ms          8.7080643612718084129e+217146
 * 1000000  48543 ms
 *
 * TODO? Compare performance of sinh(x) = 0.5 * (exp(x) - exp(-x))
 *
 */
P.hyperbolicSine = P.sinh = function () {
  var k, pr, rm, len,
    x = this,
    Ctor = x.constructor;

  if (!x.isFinite() || x.isZero()) return new Ctor(x);

  pr = Ctor.precision;
  rm = Ctor.rounding;
  Ctor.precision = pr + Math.max(x.e, x.sd()) + 4;
  Ctor.rounding = 1;
  len = x.d.length;

  if (len < 3) {
    x = taylorSeries(Ctor, 2, x, x, true);
  } else {

    // Alternative argument reduction: sinh(3x) = sinh(x)(3 + 4sinh^2(x))
    // i.e. sinh(x) = sinh(x/3)(3 + 4sinh^2(x/3))
    // 3 multiplications and 1 addition

    // Argument reduction: sinh(5x) = sinh(x)(5 + sinh^2(x)(20 + 16sinh^2(x)))
    // i.e. sinh(x) = sinh(x/5)(5 + sinh^2(x/5)(20 + 16sinh^2(x/5)))
    // 4 multiplications and 2 additions

    // Estimate the optimum number of times to use the argument reduction.
    k = 1.4 * Math.sqrt(len);
    k = k > 16 ? 16 : k | 0;

    x = x.times(1 / tinyPow(5, k));
    x = taylorSeries(Ctor, 2, x, x, true);

    // Reverse argument reduction
    var sinh2_x,
      d5 = new Ctor(5),
      d16 = new Ctor(16),
      d20 = new Ctor(20);
    for (; k--;) {
      sinh2_x = x.times(x);
      x = x.times(d5.plus(sinh2_x.times(d16.times(sinh2_x).plus(d20))));
    }
  }

  Ctor.precision = pr;
  Ctor.rounding = rm;

  return finalise(x, pr, rm, true);
};


/*
 * Return a new Decimal whose value is the hyperbolic tangent of the value in radians of this
 * Decimal.
 *
 * Domain: [-Infinity, Infinity]
 * Range: [-1, 1]
 *
 * tanh(x) = sinh(x) / cosh(x)
 *
 * tanh(0)         = 0
 * tanh(-0)        = -0
 * tanh(Infinity)  = 1
 * tanh(-Infinity) = -1
 * tanh(NaN)       = NaN
 *
 */
P.hyperbolicTangent = P.tanh = function () {
  var pr, rm,
    x = this,
    Ctor = x.constructor;

  if (!x.isFinite()) return new Ctor(x.s);
  if (x.isZero()) return new Ctor(x);

  pr = Ctor.precision;
  rm = Ctor.rounding;
  Ctor.precision = pr + 7;
  Ctor.rounding = 1;

  return divide(x.sinh(), x.cosh(), Ctor.precision = pr, Ctor.rounding = rm);
};


/*
 * Return a new Decimal whose value is the arccosine (inverse cosine) in radians of the value of
 * this Decimal.
 *
 * Domain: [-1, 1]
 * Range: [0, pi]
 *
 * acos(x) = pi/2 - asin(x)
 *
 * acos(0)       = pi/2
 * acos(-0)      = pi/2
 * acos(1)       = 0
 * acos(-1)      = pi
 * acos(1/2)     = pi/3
 * acos(-1/2)    = 2*pi/3
 * acos(|x| > 1) = NaN
 * acos(NaN)     = NaN
 *
 */
P.inverseCosine = P.acos = function () {
  var x = this,
    Ctor = x.constructor,
    k = x.abs().cmp(1),
    pr = Ctor.precision,
    rm = Ctor.rounding;

  if (k !== -1) {
    return k === 0
      // |x| is 1
      ? x.isNeg() ? getPi(Ctor, pr, rm) : new Ctor(0)
      // |x| > 1 or x is NaN
      : new Ctor(NaN);
  }

  if (x.isZero()) return getPi(Ctor, pr + 4, rm).times(0.5);

  // TODO? Special case acos(0.5) = pi/3 and acos(-0.5) = 2*pi/3

  Ctor.precision = pr + 6;
  Ctor.rounding = 1;

  // See https://github.com/MikeMcl/decimal.js/pull/217
  x = new Ctor(1).minus(x).div(x.plus(1)).sqrt().atan();

  Ctor.precision = pr;
  Ctor.rounding = rm;

  return x.times(2);
};


/*
 * Return a new Decimal whose value is the inverse of the hyperbolic cosine in radians of the
 * value of this Decimal.
 *
 * Domain: [1, Infinity]
 * Range: [0, Infinity]
 *
 * acosh(x) = ln(x + sqrt(x^2 - 1))
 *
 * acosh(x < 1)     = NaN
 * acosh(NaN)       = NaN
 * acosh(Infinity)  = Infinity
 * acosh(-Infinity) = NaN
 * acosh(0)         = NaN
 * acosh(-0)        = NaN
 * acosh(1)         = 0
 * acosh(-1)        = NaN
 *
 */
P.inverseHyperbolicCosine = P.acosh = function () {
  var pr, rm,
    x = this,
    Ctor = x.constructor;

  if (x.lte(1)) return new Ctor(x.eq(1) ? 0 : NaN);
  if (!x.isFinite()) return new Ctor(x);

  pr = Ctor.precision;
  rm = Ctor.rounding;
  Ctor.precision = pr + Math.max(Math.abs(x.e), x.sd()) + 4;
  Ctor.rounding = 1;
  external = false;

  x = x.times(x).minus(1).sqrt().plus(x);

  external = true;
  Ctor.precision = pr;
  Ctor.rounding = rm;

  return x.ln();
};


/*
 * Return a new Decimal whose value is the inverse of the hyperbolic sine in radians of the value
 * of this Decimal.
 *
 * Domain: [-Infinity, Infinity]
 * Range: [-Infinity, Infinity]
 *
 * asinh(x) = ln(x + sqrt(x^2 + 1))
 *
 * asinh(NaN)       = NaN
 * asinh(Infinity)  = Infinity
 * asinh(-Infinity) = -Infinity
 * asinh(0)         = 0
 * asinh(-0)        = -0
 *
 */
P.inverseHyperbolicSine = P.asinh = function () {
  var pr, rm,
    x = this,
    Ctor = x.constructor;

  if (!x.isFinite() || x.isZero()) return new Ctor(x);

  pr = Ctor.precision;
  rm = Ctor.rounding;
  Ctor.precision = pr + 2 * Math.max(Math.abs(x.e), x.sd()) + 6;
  Ctor.rounding = 1;
  external = false;

  x = x.times(x).plus(1).sqrt().plus(x);

  external = true;
  Ctor.precision = pr;
  Ctor.rounding = rm;

  return x.ln();
};


/*
 * Return a new Decimal whose value is the inverse of the hyperbolic tangent in radians of the
 * value of this Decimal.
 *
 * Domain: [-1, 1]
 * Range: [-Infinity, Infinity]
 *
 * atanh(x) = 0.5 * ln((1 + x) / (1 - x))
 *
 * atanh(|x| > 1)   = NaN
 * atanh(NaN)       = NaN
 * atanh(Infinity)  = NaN
 * atanh(-Infinity) = NaN
 * atanh(0)         = 0
 * atanh(-0)        = -0
 * atanh(1)         = Infinity
 * atanh(-1)        = -Infinity
 *
 */
P.inverseHyperbolicTangent = P.atanh = function () {
  var pr, rm, wpr, xsd,
    x = this,
    Ctor = x.constructor;

  if (!x.isFinite()) return new Ctor(NaN);
  if (x.e >= 0) return new Ctor(x.abs().eq(1) ? x.s / 0 : x.isZero() ? x : NaN);

  pr = Ctor.precision;
  rm = Ctor.rounding;
  xsd = x.sd();

  if (Math.max(xsd, pr) < 2 * -x.e - 1) return finalise(new Ctor(x), pr, rm, true);

  Ctor.precision = wpr = xsd - x.e;

  x = divide(x.plus(1), new Ctor(1).minus(x), wpr + pr, 1);

  Ctor.precision = pr + 4;
  Ctor.rounding = 1;

  x = x.ln();

  Ctor.precision = pr;
  Ctor.rounding = rm;

  return x.times(0.5);
};


/*
 * Return a new Decimal whose value is the arcsine (inverse sine) in radians of the value of this
 * Decimal.
 *
 * Domain: [-Infinity, Infinity]
 * Range: [-pi/2, pi/2]
 *
 * asin(x) = 2*atan(x/(1 + sqrt(1 - x^2)))
 *
 * asin(0)       = 0
 * asin(-0)      = -0
 * asin(1/2)     = pi/6
 * asin(-1/2)    = -pi/6
 * asin(1)       = pi/2
 * asin(-1)      = -pi/2
 * asin(|x| > 1) = NaN
 * asin(NaN)     = NaN
 *
 * TODO? Compare performance of Taylor series.
 *
 */
P.inverseSine = P.asin = function () {
  var halfPi, k,
    pr, rm,
    x = this,
    Ctor = x.constructor;

  if (x.isZero()) return new Ctor(x);

  k = x.abs().cmp(1);
  pr = Ctor.precision;
  rm = Ctor.rounding;

  if (k !== -1) {

    // |x| is 1
    if (k === 0) {
      halfPi = getPi(Ctor, pr + 4, rm).times(0.5);
      halfPi.s = x.s;
      return halfPi;
    }

    // |x| > 1 or x is NaN
    return new Ctor(NaN);
  }

  // TODO? Special case asin(1/2) = pi/6 and asin(-1/2) = -pi/6

  Ctor.precision = pr + 6;
  Ctor.rounding = 1;

  x = x.div(new Ctor(1).minus(x.times(x)).sqrt().plus(1)).atan();

  Ctor.precision = pr;
  Ctor.rounding = rm;

  return x.times(2);
};


/*
 * Return a new Decimal whose value is the arctangent (inverse tangent) in radians of the value
 * of this Decimal.
 *
 * Domain: [-Infinity, Infinity]
 * Range: [-pi/2, pi/2]
 *
 * atan(x) = x - x^3/3 + x^5/5 - x^7/7 + ...
 *
 * atan(0)         = 0
 * atan(-0)        = -0
 * atan(1)         = pi/4
 * atan(-1)        = -pi/4
 * atan(Infinity)  = pi/2
 * atan(-Infinity) = -pi/2
 * atan(NaN)       = NaN
 *
 */
P.inverseTangent = P.atan = function () {
  var i, j, k, n, px, t, r, wpr, x2,
    x = this,
    Ctor = x.constructor,
    pr = Ctor.precision,
    rm = Ctor.rounding;

  if (!x.isFinite()) {
    if (!x.s) return new Ctor(NaN);
    if (pr + 4 <= PI_PRECISION) {
      r = getPi(Ctor, pr + 4, rm).times(0.5);
      r.s = x.s;
      return r;
    }
  } else if (x.isZero()) {
    return new Ctor(x);
  } else if (x.abs().eq(1) && pr + 4 <= PI_PRECISION) {
    r = getPi(Ctor, pr + 4, rm).times(0.25);
    r.s = x.s;
    return r;
  }

  Ctor.precision = wpr = pr + 10;
  Ctor.rounding = 1;

  // TODO? if (x >= 1 && pr <= PI_PRECISION) atan(x) = halfPi * x.s - atan(1 / x);

  // Argument reduction
  // Ensure |x| < 0.42
  // atan(x) = 2 * atan(x / (1 + sqrt(1 + x^2)))

  k = Math.min(28, wpr / LOG_BASE + 2 | 0);

  for (i = k; i; --i) x = x.div(x.times(x).plus(1).sqrt().plus(1));

  external = false;

  j = Math.ceil(wpr / LOG_BASE);
  n = 1;
  x2 = x.times(x);
  r = new Ctor(x);
  px = x;

  // atan(x) = x - x^3/3 + x^5/5 - x^7/7 + ...
  for (; i !== -1;) {
    px = px.times(x2);
    t = r.minus(px.div(n += 2));

    px = px.times(x2);
    r = t.plus(px.div(n += 2));

    if (r.d[j] !== void 0) for (i = j; r.d[i] === t.d[i] && i--;);
  }

  if (k) r = r.times(2 << (k - 1));

  external = true;

  return finalise(r, Ctor.precision = pr, Ctor.rounding = rm, true);
};


/*
 * Return true if the value of this Decimal is a finite number, otherwise return false.
 *
 */
P.isFinite = function () {
  return !!this.d;
};


/*
 * Return true if the value of this Decimal is an integer, otherwise return false.
 *
 */
P.isInteger = P.isInt = function () {
  return !!this.d && mathfloor(this.e / LOG_BASE) > this.d.length - 2;
};


/*
 * Return true if the value of this Decimal is NaN, otherwise return false.
 *
 */
P.isNaN = function () {
  return !this.s;
};


/*
 * Return true if the value of this Decimal is negative, otherwise return false.
 *
 */
P.isNegative = P.isNeg = function () {
  return this.s < 0;
};


/*
 * Return true if the value of this Decimal is positive, otherwise return false.
 *
 */
P.isPositive = P.isPos = function () {
  return this.s > 0;
};


/*
 * Return true if the value of this Decimal is 0 or -0, otherwise return false.
 *
 */
P.isZero = function () {
  return !!this.d && this.d[0] === 0;
};


/*
 * Return true if the value of this Decimal is less than `y`, otherwise return false.
 *
 */
P.lessThan = P.lt = function (y) {
  return this.cmp(y) < 0;
};


/*
 * Return true if the value of this Decimal is less than or equal to `y`, otherwise return false.
 *
 */
P.lessThanOrEqualTo = P.lte = function (y) {
  return this.cmp(y) < 1;
};


/*
 * Return the logarithm of the value of this Decimal to the specified base, rounded to `precision`
 * significant digits using rounding mode `rounding`.
 *
 * If no base is specified, return log[10](arg).
 *
 * log[base](arg) = ln(arg) / ln(base)
 *
 * The result will always be correctly rounded if the base of the log is 10, and 'almost always'
 * otherwise:
 *
 * Depending on the rounding mode, the result may be incorrectly rounded if the first fifteen
 * rounding digits are [49]99999999999999 or [50]00000000000000. In that case, the maximum error
 * between the result and the correctly rounded result will be one ulp (unit in the last place).
 *
 * log[-b](a)       = NaN
 * log[0](a)        = NaN
 * log[1](a)        = NaN
 * log[NaN](a)      = NaN
 * log[Infinity](a) = NaN
 * log[b](0)        = -Infinity
 * log[b](-0)       = -Infinity
 * log[b](-a)       = NaN
 * log[b](1)        = 0
 * log[b](Infinity) = Infinity
 * log[b](NaN)      = NaN
 *
 * [base] {number|string|bigint|Decimal} The base of the logarithm.
 *
 */
P.logarithm = P.log = function (base) {
  var isBase10, d, denominator, k, inf, num, sd, r,
    arg = this,
    Ctor = arg.constructor,
    pr = Ctor.precision,
    rm = Ctor.rounding,
    guard = 5;

  // Default base is 10.
  if (base == null) {
    base = new Ctor(10);
    isBase10 = true;
  } else {
    base = new Ctor(base);
    d = base.d;

    // Return NaN if base is negative, or non-finite, or is 0 or 1.
    if (base.s < 0 || !d || !d[0] || base.eq(1)) return new Ctor(NaN);

    isBase10 = base.eq(10);
  }

  d = arg.d;

  // Is arg negative, non-finite, 0 or 1?
  if (arg.s < 0 || !d || !d[0] || arg.eq(1)) {
    return new Ctor(d && !d[0] ? -1 / 0 : arg.s != 1 ? NaN : d ? 0 : 1 / 0);
  }

  // The result will have a non-terminating decimal expansion if base is 10 and arg is not an
  // integer power of 10.
  if (isBase10) {
    if (d.length > 1) {
      inf = true;
    } else {
      for (k = d[0]; k % 10 === 0;) k /= 10;
      inf = k !== 1;
    }
  }

  external = false;
  sd = pr + guard;
  num = naturalLogarithm(arg, sd);
  denominator = isBase10 ? getLn10(Ctor, sd + 10) : naturalLogarithm(base, sd);

  // The result will have 5 rounding digits.
  r = divide(num, denominator, sd, 1);

  // If at a rounding boundary, i.e. the result's rounding digits are [49]9999 or [50]0000,
  // calculate 10 further digits.
  //
  // If the result is known to have an infinite decimal expansion, repeat this until it is clear
  // that the result is above or below the boundary. Otherwise, if after calculating the 10
  // further digits, the last 14 are nines, round up and assume the result is exact.
  // Also assume the result is exact if the last 14 are zero.
  //
  // Example of a result that will be incorrectly rounded:
  // log[1048576](4503599627370502) = 2.60000000000000009610279511444746...
  // The above result correctly rounded using ROUND_CEIL to 1 decimal place should be 2.7, but it
  // will be given as 2.6 as there are 15 zeros immediately after the requested decimal place, so
  // the exact result would be assumed to be 2.6, which rounded using ROUND_CEIL to 1 decimal
  // place is still 2.6.
  if (checkRoundingDigits(r.d, k = pr, rm)) {

    do {
      sd += 10;
      num = naturalLogarithm(arg, sd);
      denominator = isBase10 ? getLn10(Ctor, sd + 10) : naturalLogarithm(base, sd);
      r = divide(num, denominator, sd, 1);

      if (!inf) {

        // Check for 14 nines from the 2nd rounding digit, as the first may be 4.
        if (+digitsToString(r.d).slice(k + 1, k + 15) + 1 == 1e14) {
          r = finalise(r, pr + 1, 0);
        }

        break;
      }
    } while (checkRoundingDigits(r.d, k += 10, rm));
  }

  external = true;

  return finalise(r, pr, rm);
};


/*
 * Return a new Decimal whose value is the maximum of the arguments and the value of this Decimal.
 *
 * arguments {number|string|bigint|Decimal}
 *
P.max = function () {
  Array.prototype.push.call(arguments, this);
  return maxOrMin(this.constructor, arguments, -1);
};
 */


/*
 * Return a new Decimal whose value is the minimum of the arguments and the value of this Decimal.
 *
 * arguments {number|string|bigint|Decimal}
 *
P.min = function () {
  Array.prototype.push.call(arguments, this);
  return maxOrMin(this.constructor, arguments, 1);
};
 */


/*
 *  n - 0 = n
 *  n - N = N
 *  n - I = -I
 *  0 - n = -n
 *  0 - 0 = 0
 *  0 - N = N
 *  0 - I = -I
 *  N - n = N
 *  N - 0 = N
 *  N - N = N
 *  N - I = N
 *  I - n = I
 *  I - 0 = I
 *  I - N = N
 *  I - I = N
 *
 * Return a new Decimal whose value is the value of this Decimal minus `y`, rounded to `precision`
 * significant digits using rounding mode `rounding`.
 *
 */
P.minus = P.sub = function (y) {
  var d, e, i, j, k, len, pr, rm, xd, xe, xLTy, yd,
    x = this,
    Ctor = x.constructor;

  y = new Ctor(y);

  // If either is not finite...
  if (!x.d || !y.d) {

    // Return NaN if either is NaN.
    if (!x.s || !y.s) y = new Ctor(NaN);

    // Return y negated if x is finite and y is ±Infinity.
    else if (x.d) y.s = -y.s;

    // Return x if y is finite and x is ±Infinity.
    // Return x if both are ±Infinity with different signs.
    // Return NaN if both are ±Infinity with the same sign.
    else y = new Ctor(y.d || x.s !== y.s ? x : NaN);

    return y;
  }

  // If signs differ...
  if (x.s != y.s) {
    y.s = -y.s;
    return x.plus(y);
  }

  xd = x.d;
  yd = y.d;
  pr = Ctor.precision;
  rm = Ctor.rounding;

  // If either is zero...
  if (!xd[0] || !yd[0]) {

    // Return y negated if x is zero and y is non-zero.
    if (yd[0]) y.s = -y.s;

    // Return x if y is zero and x is non-zero.
    else if (xd[0]) y = new Ctor(x);

    // Return zero if both are zero.
    // From IEEE 754 (2008) 6.3: 0 - 0 = -0 - -0 = -0 when rounding to -Infinity.
    else return new Ctor(rm === 3 ? -0 : 0);

    return external ? finalise(y, pr, rm) : y;
  }

  // x and y are finite, non-zero numbers with the same sign.

  // Calculate base 1e7 exponents.
  e = mathfloor(y.e / LOG_BASE);
  xe = mathfloor(x.e / LOG_BASE);

  xd = xd.slice();
  k = xe - e;

  // If base 1e7 exponents differ...
  if (k) {
    xLTy = k < 0;

    if (xLTy) {
      d = xd;
      k = -k;
      len = yd.length;
    } else {
      d = yd;
      e = xe;
      len = xd.length;
    }

    // Numbers with massively different exponents would result in a very high number of
    // zeros needing to be prepended, but this can be avoided while still ensuring correct
    // rounding by limiting the number of zeros to `Math.ceil(pr / LOG_BASE) + 2`.
    i = Math.max(Math.ceil(pr / LOG_BASE), len) + 2;

    if (k > i) {
      k = i;
      d.length = 1;
    }

    // Prepend zeros to equalise exponents.
    d.reverse();
    for (i = k; i--;) d.push(0);
    d.reverse();

  // Base 1e7 exponents equal.
  } else {

    // Check digits to determine which is the bigger number.

    i = xd.length;
    len = yd.length;
    xLTy = i < len;
    if (xLTy) len = i;

    for (i = 0; i < len; i++) {
      if (xd[i] != yd[i]) {
        xLTy = xd[i] < yd[i];
        break;
      }
    }

    k = 0;
  }

  if (xLTy) {
    d = xd;
    xd = yd;
    yd = d;
    y.s = -y.s;
  }

  len = xd.length;

  // Append zeros to `xd` if shorter.
  // Don't add zeros to `yd` if shorter as subtraction only needs to start at `yd` length.
  for (i = yd.length - len; i > 0; --i) xd[len++] = 0;

  // Subtract yd from xd.
  for (i = yd.length; i > k;) {

    if (xd[--i] < yd[i]) {
      for (j = i; j && xd[--j] === 0;) xd[j] = BASE - 1;
      --xd[j];
      xd[i] += BASE;
    }

    xd[i] -= yd[i];
  }

  // Remove trailing zeros.
  for (; xd[--len] === 0;) xd.pop();

  // Remove leading zeros and adjust exponent accordingly.
  for (; xd[0] === 0; xd.shift()) --e;

  // Zero?
  if (!xd[0]) return new Ctor(rm === 3 ? -0 : 0);

  y.d = xd;
  y.e = getBase10Exponent(xd, e);

  return external ? finalise(y, pr, rm) : y;
};


/*
 *   n % 0 =  N
 *   n % N =  N
 *   n % I =  n
 *   0 % n =  0
 *  -0 % n = -0
 *   0 % 0 =  N
 *   0 % N =  N
 *   0 % I =  0
 *   N % n =  N
 *   N % 0 =  N
 *   N % N =  N
 *   N % I =  N
 *   I % n =  N
 *   I % 0 =  N
 *   I % N =  N
 *   I % I =  N
 *
 * Return a new Decimal whose value is the value of this Decimal modulo `y`, rounded to
 * `precision` significant digits using rounding mode `rounding`.
 *
 * The result depends on the modulo mode.
 *
 */
P.modulo = P.mod = function (y) {
  var q,
    x = this,
    Ctor = x.constructor;

  y = new Ctor(y);

  // Return NaN if x is ±Infinity or NaN, or y is NaN or ±0.
  if (!x.d || !y.s || y.d && !y.d[0]) return new Ctor(NaN);

  // Return x if y is ±Infinity or x is ±0.
  if (!y.d || x.d && !x.d[0]) {
    return finalise(new Ctor(x), Ctor.precision, Ctor.rounding);
  }

  // Prevent rounding of intermediate calculations.
  external = false;

  if (Ctor.modulo == 9) {

    // Euclidian division: q = sign(y) * floor(x / abs(y))
    // result = x - q * y    where  0 <= result < abs(y)
    q = divide(x, y.abs(), 0, 3, 1);
    q.s *= y.s;
  } else {
    q = divide(x, y, 0, Ctor.modulo, 1);
  }

  q = q.times(y);

  external = true;

  return x.minus(q);
};


/*
 * Return a new Decimal whose value is the natural exponential of the value of this Decimal,
 * i.e. the base e raised to the power the value of this Decimal, rounded to `precision`
 * significant digits using rounding mode `rounding`.
 *
 */
P.naturalExponential = P.exp = function () {
  return naturalExponential(this);
};


/*
 * Return a new Decimal whose value is the natural logarithm of the value of this Decimal,
 * rounded to `precision` significant digits using rounding mode `rounding`.
 *
 */
P.naturalLogarithm = P.ln = function () {
  return naturalLogarithm(this);
};


/*
 * Return a new Decimal whose value is the value of this Decimal negated, i.e. as if multiplied by
 * -1.
 *
 */
P.negated = P.neg = function () {
  var x = new this.constructor(this);
  x.s = -x.s;
  return finalise(x);
};


/*
 *  n + 0 = n
 *  n + N = N
 *  n + I = I
 *  0 + n = n
 *  0 + 0 = 0
 *  0 + N = N
 *  0 + I = I
 *  N + n = N
 *  N + 0 = N
 *  N + N = N
 *  N + I = N
 *  I + n = I
 *  I + 0 = I
 *  I + N = N
 *  I + I = I
 *
 * Return a new Decimal whose value is the value of this Decimal plus `y`, rounded to `precision`
 * significant digits using rounding mode `rounding`.
 *
 */
P.plus = P.add = function (y) {
  var carry, d, e, i, k, len, pr, rm, xd, yd,
    x = this,
    Ctor = x.constructor;

  y = new Ctor(y);

  // If either is not finite...
  if (!x.d || !y.d) {

    // Return NaN if either is NaN.
    if (!x.s || !y.s) y = new Ctor(NaN);

    // Return x if y is finite and x is ±Infinity.
    // Return x if both are ±Infinity with the same sign.
    // Return NaN if both are ±Infinity with different signs.
    // Return y if x is finite and y is ±Infinity.
    else if (!x.d) y = new Ctor(y.d || x.s === y.s ? x : NaN);

    return y;
  }

   // If signs differ...
  if (x.s != y.s) {
    y.s = -y.s;
    return x.minus(y);
  }

  xd = x.d;
  yd = y.d;
  pr = Ctor.precision;
  rm = Ctor.rounding;

  // If either is zero...
  if (!xd[0] || !yd[0]) {

    // Return x if y is zero.
    // Return y if y is non-zero.
    if (!yd[0]) y = new Ctor(x);

    return external ? finalise(y, pr, rm) : y;
  }

  // x and y are finite, non-zero numbers with the same sign.

  // Calculate base 1e7 exponents.
  k = mathfloor(x.e / LOG_BASE);
  e = mathfloor(y.e / LOG_BASE);

  xd = xd.slice();
  i = k - e;

  // If base 1e7 exponents differ...
  if (i) {

    if (i < 0) {
      d = xd;
      i = -i;
      len = yd.length;
    } else {
      d = yd;
      e = k;
      len = xd.length;
    }

    // Limit number of zeros prepended to max(ceil(pr / LOG_BASE), len) + 1.
    k = Math.ceil(pr / LOG_BASE);
    len = k > len ? k + 1 : len + 1;

    if (i > len) {
      i = len;
      d.length = 1;
    }

    // Prepend zeros to equalise exponents. Note: Faster to use reverse then do unshifts.
    d.reverse();
    for (; i--;) d.push(0);
    d.reverse();
  }

  len = xd.length;
  i = yd.length;

  // If yd is longer than xd, swap xd and yd so xd points to the longer array.
  if (len - i < 0) {
    i = len;
    d = yd;
    yd = xd;
    xd = d;
  }

  // Only start adding at yd.length - 1 as the further digits of xd can be left as they are.
  for (carry = 0; i;) {
    carry = (xd[--i] = xd[i] + yd[i] + carry) / BASE | 0;
    xd[i] %= BASE;
  }

  if (carry) {
    xd.unshift(carry);
    ++e;
  }

  // Remove trailing zeros.
  // No need to check for zero, as +x + +y != 0 && -x + -y != 0
  for (len = xd.length; xd[--len] == 0;) xd.pop();

  y.d = xd;
  y.e = getBase10Exponent(xd, e);

  return external ? finalise(y, pr, rm) : y;
};


/*
 * Return the number of significant digits of the value of this Decimal.
 *
 * [z] {boolean|number} Whether to count integer-part trailing zeros: true, false, 1 or 0.
 *
 */
P.precision = P.sd = function (z) {
  var k,
    x = this;

  if (z !== void 0 && z !== !!z && z !== 1 && z !== 0) throw Error(invalidArgument + z);

  if (x.d) {
    k = getPrecision(x.d);
    if (z && x.e + 1 > k) k = x.e + 1;
  } else {
    k = NaN;
  }

  return k;
};


/*
 * Return a new Decimal whose value is the value of this Decimal rounded to a whole number using
 * rounding mode `rounding`.
 *
 */
P.round = function () {
  var x = this,
    Ctor = x.constructor;

  return finalise(new Ctor(x), x.e + 1, Ctor.rounding);
};


/*
 * Return a new Decimal whose value is the sine of the value in radians of this Decimal.
 *
 * Domain: [-Infinity, Infinity]
 * Range: [-1, 1]
 *
 * sin(x) = x - x^3/3! + x^5/5! - ...
 *
 * sin(0)         = 0
 * sin(-0)        = -0
 * sin(Infinity)  = NaN
 * sin(-Infinity) = NaN
 * sin(NaN)       = NaN
 *
 */
P.sine = P.sin = function () {
  var pr, rm,
    x = this,
    Ctor = x.constructor;

  if (!x.isFinite()) return new Ctor(NaN);
  if (x.isZero()) return new Ctor(x);

  pr = Ctor.precision;
  rm = Ctor.rounding;
  Ctor.precision = pr + Math.max(x.e, x.sd()) + LOG_BASE;
  Ctor.rounding = 1;

  x = sine(Ctor, toLessThanHalfPi(Ctor, x));

  Ctor.precision = pr;
  Ctor.rounding = rm;

  return finalise(quadrant > 2 ? x.neg() : x, pr, rm, true);
};


/*
 * Return a new Decimal whose value is the square root of this Decimal, rounded to `precision`
 * significant digits using rounding mode `rounding`.
 *
 *  sqrt(-n) =  N
 *  sqrt(N)  =  N
 *  sqrt(-I) =  N
 *  sqrt(I)  =  I
 *  sqrt(0)  =  0
 *  sqrt(-0) = -0
 *
 */
P.squareRoot = P.sqrt = function () {
  var m, n, sd, r, rep, t,
    x = this,
    d = x.d,
    e = x.e,
    s = x.s,
    Ctor = x.constructor;

  // Negative/NaN/Infinity/zero?
  if (s !== 1 || !d || !d[0]) {
    return new Ctor(!s || s < 0 && (!d || d[0]) ? NaN : d ? x : 1 / 0);
  }

  external = false;

  // Initial estimate.
  s = Math.sqrt(+x);

  // Math.sqrt underflow/overflow?
  // Pass x to Math.sqrt as integer, then adjust the exponent of the result.
  if (s == 0 || s == 1 / 0) {
    n = digitsToString(d);

    if ((n.length + e) % 2 == 0) n += '0';
    s = Math.sqrt(n);
    e = mathfloor((e + 1) / 2) - (e < 0 || e % 2);

    if (s == 1 / 0) {
      n = '5e' + e;
    } else {
      n = s.toExponential();
      n = n.slice(0, n.indexOf('e') + 1) + e;
    }

    r = new Ctor(n);
  } else {
    r = new Ctor(s.toString());
  }

  sd = (e = Ctor.precision) + 3;

  // Newton-Raphson iteration.
  for (;;) {
    t = r;
    r = t.plus(divide(x, t, sd + 2, 1)).times(0.5);

    // TODO? Replace with for-loop and checkRoundingDigits.
    if (digitsToString(t.d).slice(0, sd) === (n = digitsToString(r.d)).slice(0, sd)) {
      n = n.slice(sd - 3, sd + 1);

      // The 4th rounding digit may be in error by -1 so if the 4 rounding digits are 9999 or
      // 4999, i.e. approaching a rounding boundary, continue the iteration.
      if (n == '9999' || !rep && n == '4999') {

        // On the first iteration only, check to see if rounding up gives the exact result as the
        // nines may infinitely repeat.
        if (!rep) {
          finalise(t, e + 1, 0);

          if (t.times(t).eq(x)) {
            r = t;
            break;
          }
        }

        sd += 4;
        rep = 1;
      } else {

        // If the rounding digits are null, 0{0,4} or 50{0,3}, check for an exact result.
        // If not, then there are further digits and m will be truthy.
        if (!+n || !+n.slice(1) && n.charAt(0) == '5') {

          // Truncate to the first rounding digit.
          finalise(r, e + 1, 1);
          m = !r.times(r).eq(x);
        }

        break;
      }
    }
  }

  external = true;

  return finalise(r, e, Ctor.rounding, m);
};


/*
 * Return a new Decimal whose value is the tangent of the value in radians of this Decimal.
 *
 * Domain: [-Infinity, Infinity]
 * Range: [-Infinity, Infinity]
 *
 * tan(0)         = 0
 * tan(-0)        = -0
 * tan(Infinity)  = NaN
 * tan(-Infinity) = NaN
 * tan(NaN)       = NaN
 *
 */
P.tangent = P.tan = function () {
  var pr, rm,
    x = this,
    Ctor = x.constructor;

  if (!x.isFinite()) return new Ctor(NaN);
  if (x.isZero()) return new Ctor(x);

  pr = Ctor.precision;
  rm = Ctor.rounding;
  Ctor.precision = pr + 10;
  Ctor.rounding = 1;

  x = x.sin();
  x.s = 1;
  x = divide(x, new Ctor(1).minus(x.times(x)).sqrt(), pr + 10, 0);

  Ctor.precision = pr;
  Ctor.rounding = rm;

  return finalise(quadrant == 2 || quadrant == 4 ? x.neg() : x, pr, rm, true);
};


/*
 *  n * 0 = 0
 *  n * N = N
 *  n * I = I
 *  0 * n = 0
 *  0 * 0 = 0
 *  0 * N = N
 *  0 * I = N
 *  N * n = N
 *  N * 0 = N
 *  N * N = N
 *  N * I = N
 *  I * n = I
 *  I * 0 = N
 *  I * N = N
 *  I * I = I
 *
 * Return a new Decimal whose value is this Decimal times `y`, rounded to `precision` significant
 * digits using rounding mode `rounding`.
 *
 */
P.times = P.mul = function (y) {
  var carry, e, i, k, r, rL, t, xdL, ydL,
    x = this,
    Ctor = x.constructor,
    xd = x.d,
    yd = (y = new Ctor(y)).d;

  y.s *= x.s;

   // If either is NaN, ±Infinity or ±0...
  if (!xd || !xd[0] || !yd || !yd[0]) {

    return new Ctor(!y.s || xd && !xd[0] && !yd || yd && !yd[0] && !xd

      // Return NaN if either is NaN.
      // Return NaN if x is ±0 and y is ±Infinity, or y is ±0 and x is ±Infinity.
      ? NaN

      // Return ±Infinity if either is ±Infinity.
      // Return ±0 if either is ±0.
      : !xd || !yd ? y.s / 0 : y.s * 0);
  }

  e = mathfloor(x.e / LOG_BASE) + mathfloor(y.e / LOG_BASE);
  xdL = xd.length;
  ydL = yd.length;

  // Ensure xd points to the longer array.
  if (xdL < ydL) {
    r = xd;
    xd = yd;
    yd = r;
    rL = xdL;
    xdL = ydL;
    ydL = rL;
  }

  // Initialise the result array with zeros.
  r = [];
  rL = xdL + ydL;
  for (i = rL; i--;) r.push(0);

  // Multiply!
  for (i = ydL; --i >= 0;) {
    carry = 0;
    for (k = xdL + i; k > i;) {
      t = r[k] + yd[i] * xd[k - i - 1] + carry;
      r[k--] = t % BASE | 0;
      carry = t / BASE | 0;
    }

    r[k] = (r[k] + carry) % BASE | 0;
  }

  // Remove trailing zeros.
  for (; !r[--rL];) r.pop();

  if (carry) ++e;
  else r.shift();

  y.d = r;
  y.e = getBase10Exponent(r, e);

  return external ? finalise(y, Ctor.precision, Ctor.rounding) : y;
};


/*
 * Return a string representing the value of this Decimal in base 2, round to `sd` significant
 * digits using rounding mode `rm`.
 *
 * If the optional `sd` argument is present then return binary exponential notation.
 *
 * [sd] {number} Significant digits. Integer, 1 to MAX_DIGITS inclusive.
 * [rm] {number} Rounding mode. Integer, 0 to 8 inclusive.
 *
 */
P.toBinary = function (sd, rm) {
  return toStringBinary(this, 2, sd, rm);
};


/*
 * Return a new Decimal whose value is the value of this Decimal rounded to a maximum of `dp`
 * decimal places using rounding mode `rm` or `rounding` if `rm` is omitted.
 *
 * If `dp` is omitted, return a new Decimal whose value is the value of this Decimal.
 *
 * [dp] {number} Decimal places. Integer, 0 to MAX_DIGITS inclusive.
 * [rm] {number} Rounding mode. Integer, 0 to 8 inclusive.
 *
 */
P.toDecimalPlaces = P.toDP = function (dp, rm) {
  var x = this,
    Ctor = x.constructor;

  x = new Ctor(x);
  if (dp === void 0) return x;

  checkInt32(dp, 0, MAX_DIGITS);

  if (rm === void 0) rm = Ctor.rounding;
  else checkInt32(rm, 0, 8);

  return finalise(x, dp + x.e + 1, rm);
};


/*
 * Return a string representing the value of this Decimal in exponential notation rounded to
 * `dp` fixed decimal places using rounding mode `rounding`.
 *
 * [dp] {number} Decimal places. Integer, 0 to MAX_DIGITS inclusive.
 * [rm] {number} Rounding mode. Integer, 0 to 8 inclusive.
 *
 */
P.toExponential = function (dp, rm) {
  var str,
    x = this,
    Ctor = x.constructor;

  if (dp === void 0) {
    str = finiteToString(x, true);
  } else {
    checkInt32(dp, 0, MAX_DIGITS);

    if (rm === void 0) rm = Ctor.rounding;
    else checkInt32(rm, 0, 8);

    x = finalise(new Ctor(x), dp + 1, rm);
    str = finiteToString(x, true, dp + 1);
  }

  return x.isNeg() && !x.isZero() ? '-' + str : str;
};


/*
 * Return a string representing the value of this Decimal in normal (fixed-point) notation to
 * `dp` fixed decimal places and rounded using rounding mode `rm` or `rounding` if `rm` is
 * omitted.
 *
 * As with JavaScript numbers, (-0).toFixed(0) is '0', but e.g. (-0.00001).toFixed(0) is '-0'.
 *
 * [dp] {number} Decimal places. Integer, 0 to MAX_DIGITS inclusive.
 * [rm] {number} Rounding mode. Integer, 0 to 8 inclusive.
 *
 * (-0).toFixed(0) is '0', but (-0.1).toFixed(0) is '-0'.
 * (-0).toFixed(1) is '0.0', but (-0.01).toFixed(1) is '-0.0'.
 * (-0).toFixed(3) is '0.000'.
 * (-0.5).toFixed(0) is '-0'.
 *
 */
P.toFixed = function (dp, rm) {
  var str, y,
    x = this,
    Ctor = x.constructor;

  if (dp === void 0) {
    str = finiteToString(x);
  } else {
    checkInt32(dp, 0, MAX_DIGITS);

    if (rm === void 0) rm = Ctor.rounding;
    else checkInt32(rm, 0, 8);

    y = finalise(new Ctor(x), dp + x.e + 1, rm);
    str = finiteToString(y, false, dp + y.e + 1);
  }

  // To determine whether to add the minus sign look at the value before it was rounded,
  // i.e. look at `x` rather than `y`.
  return x.isNeg() && !x.isZero() ? '-' + str : str;
};


/*
 * Return an array representing the value of this Decimal as a simple fraction with an integer
 * numerator and an integer denominator.
 *
 * The denominator will be a positive non-zero value less than or equal to the specified maximum
 * denominator. If a maximum denominator is not specified, the denominator will be the lowest
 * value necessary to represent the number exactly.
 *
 * [maxD] {number|string|bigint|Decimal} Maximum denominator. Integer >= 1 and < Infinity.
 *
 */
P.toFraction = function (maxD) {
  var d, d0, d1, d2, e, k, n, n0, n1, pr, q, r,
    x = this,
    xd = x.d,
    Ctor = x.constructor;

  if (!xd) return new Ctor(x);

  n1 = d0 = new Ctor(1);
  d1 = n0 = new Ctor(0);

  d = new Ctor(d1);
  e = d.e = getPrecision(xd) - x.e - 1;
  k = e % LOG_BASE;
  d.d[0] = mathpow(10, k < 0 ? LOG_BASE + k : k);

  if (maxD == null) {

    // d is 10**e, the minimum max-denominator needed.
    maxD = e > 0 ? d : n1;
  } else {
    n = new Ctor(maxD);
    if (!n.isInt() || n.lt(n1)) throw Error(invalidArgument + n);
    maxD = n.gt(d) ? (e > 0 ? d : n1) : n;
  }

  external = false;
  n = new Ctor(digitsToString(xd));
  pr = Ctor.precision;
  Ctor.precision = e = xd.length * LOG_BASE * 2;

  for (;;)  {
    q = divide(n, d, 0, 1, 1);
    d2 = d0.plus(q.times(d1));
    if (d2.cmp(maxD) == 1) break;
    d0 = d1;
    d1 = d2;
    d2 = n1;
    n1 = n0.plus(q.times(d2));
    n0 = d2;
    d2 = d;
    d = n.minus(q.times(d2));
    n = d2;
  }

  d2 = divide(maxD.minus(d0), d1, 0, 1, 1);
  n0 = n0.plus(d2.times(n1));
  d0 = d0.plus(d2.times(d1));
  n0.s = n1.s = x.s;

  // Determine which fraction is closer to x, n0/d0 or n1/d1?
  r = divide(n1, d1, e, 1).minus(x).abs().cmp(divide(n0, d0, e, 1).minus(x).abs()) < 1
      ? [n1, d1] : [n0, d0];

  Ctor.precision = pr;
  external = true;

  return r;
};


/*
 * Return a string representing the value of this Decimal in base 16, round to `sd` significant
 * digits using rounding mode `rm`.
 *
 * If the optional `sd` argument is present then return binary exponential notation.
 *
 * [sd] {number} Significant digits. Integer, 1 to MAX_DIGITS inclusive.
 * [rm] {number} Rounding mode. Integer, 0 to 8 inclusive.
 *
 */
P.toHexadecimal = P.toHex = function (sd, rm) {
  return toStringBinary(this, 16, sd, rm);
};


/*
 * Returns a new Decimal whose value is the nearest multiple of `y` in the direction of rounding
 * mode `rm`, or `Decimal.rounding` if `rm` is omitted, to the value of this Decimal.
 *
 * The return value will always have the same sign as this Decimal, unless either this Decimal
 * or `y` is NaN, in which case the return value will be also be NaN.
 *
 * The return value is not affected by the value of `precision`.
 *
 * y {number|string|bigint|Decimal} The magnitude to round to a multiple of.
 * [rm] {number} Rounding mode. Integer, 0 to 8 inclusive.
 *
 * 'toNearest() rounding mode not an integer: {rm}'
 * 'toNearest() rounding mode out of range: {rm}'
 *
 */
P.toNearest = function (y, rm) {
  var x = this,
    Ctor = x.constructor;

  x = new Ctor(x);

  if (y == null) {

    // If x is not finite, return x.
    if (!x.d) return x;

    y = new Ctor(1);
    rm = Ctor.rounding;
  } else {
    y = new Ctor(y);
    if (rm === void 0) {
      rm = Ctor.rounding;
    } else {
      checkInt32(rm, 0, 8);
    }

    // If x is not finite, return x if y is not NaN, else NaN.
    if (!x.d) return y.s ? x : y;

    // If y is not finite, return Infinity with the sign of x if y is Infinity, else NaN.
    if (!y.d) {
      if (y.s) y.s = x.s;
      return y;
    }
  }

  // If y is not zero, calculate the nearest multiple of y to x.
  if (y.d[0]) {
    external = false;
    x = divide(x, y, 0, rm, 1).times(y);
    external = true;
    finalise(x);

  // If y is zero, return zero with the sign of x.
  } else {
    y.s = x.s;
    x = y;
  }

  return x;
};


/*
 * Return the value of this Decimal converted to a number primitive.
 * Zero keeps its sign.
 *
 */
P.toNumber = function () {
  return +this;
};


/*
 * Return a string representing the value of this Decimal in base 8, round to `sd` significant
 * digits using rounding mode `rm`.
 *
 * If the optional `sd` argument is present then return binary exponential notation.
 *
 * [sd] {number} Significant digits. Integer, 1 to MAX_DIGITS inclusive.
 * [rm] {number} Rounding mode. Integer, 0 to 8 inclusive.
 *
 */
P.toOctal = function (sd, rm) {
  return toStringBinary(this, 8, sd, rm);
};


/*
 * Return a new Decimal whose value is the value of this Decimal raised to the power `y`, rounded
 * to `precision` significant digits using rounding mode `rounding`.
 *
 * ECMAScript compliant.
 *
 *   pow(x, NaN)                           = NaN
 *   pow(x, ±0)                            = 1

 *   pow(NaN, non-zero)                    = NaN
 *   pow(abs(x) > 1, +Infinity)            = +Infinity
 *   pow(abs(x) > 1, -Infinity)            = +0
 *   pow(abs(x) == 1, ±Infinity)           = NaN
 *   pow(abs(x) < 1, +Infinity)            = +0
 *   pow(abs(x) < 1, -Infinity)            = +Infinity
 *   pow(+Infinity, y > 0)                 = +Infinity
 *   pow(+Infinity, y < 0)                 = +0
 *   pow(-Infinity, odd integer > 0)       = -Infinity
 *   pow(-Infinity, even integer > 0)      = +Infinity
 *   pow(-Infinity, odd integer < 0)       = -0
 *   pow(-Infinity, even integer < 0)      = +0
 *   pow(+0, y > 0)                        = +0
 *   pow(+0, y < 0)                        = +Infinity
 *   pow(-0, odd integer > 0)              = -0
 *   pow(-0, even integer > 0)             = +0
 *   pow(-0, odd integer < 0)              = -Infinity
 *   pow(-0, even integer < 0)             = +Infinity
 *   pow(finite x < 0, finite non-integer) = NaN
 *
 * For non-integer or very large exponents pow(x, y) is calculated using
 *
 *   x^y = exp(y*ln(x))
 *
 * Assuming the first 15 rounding digits are each equally likely to be any digit 0-9, the
 * probability of an incorrectly rounded result
 * P([49]9{14} | [50]0{14}) = 2 * 0.2 * 10^-14 = 4e-15 = 1/2.5e+14
 * i.e. 1 in 250,000,000,000,000
 *
 * If a result is incorrectly rounded the maximum error will be 1 ulp (unit in last place).
 *
 * y {number|string|bigint|Decimal} The power to which to raise this Decimal.
 *
 */
P.toPower = P.pow = function (y) {
  var e, k, pr, r, rm, s,
    x = this,
    Ctor = x.constructor,
    yn = +(y = new Ctor(y));

  // Either ±Infinity, NaN or ±0?
  if (!x.d || !y.d || !x.d[0] || !y.d[0]) return new Ctor(mathpow(+x, yn));

  x = new Ctor(x);

  if (x.eq(1)) return x;

  pr = Ctor.precision;
  rm = Ctor.rounding;

  if (y.eq(1)) return finalise(x, pr, rm);

  // y exponent
  e = mathfloor(y.e / LOG_BASE);

  // If y is a small integer use the 'exponentiation by squaring' algorithm.
  if (e >= y.d.length - 1 && (k = yn < 0 ? -yn : yn) <= MAX_SAFE_INTEGER) {
    r = intPow(Ctor, x, k, pr);
    return y.s < 0 ? new Ctor(1).div(r) : finalise(r, pr, rm);
  }

  s = x.s;

  // if x is negative
  if (s < 0) {

    // if y is not an integer
    if (e < y.d.length - 1) return new Ctor(NaN);

    // Result is positive if x is negative and the last digit of integer y is even.
    if ((y.d[e] & 1) == 0) s = 1;

    // if x.eq(-1)
    if (x.e == 0 && x.d[0] == 1 && x.d.length == 1) {
      x.s = s;
      return x;
    }
  }

  // Estimate result exponent.
  // x^y = 10^e,  where e = y * log10(x)
  // log10(x) = log10(x_significand) + x_exponent
  // log10(x_significand) = ln(x_significand) / ln(10)
  k = mathpow(+x, yn);
  e = k == 0 || !isFinite(k)
    ? mathfloor(yn * (Math.log('0.' + digitsToString(x.d)) / Math.LN10 + x.e + 1))
    : new Ctor(k + '').e;

  // Exponent estimate may be incorrect e.g. x: 0.999999999999999999, y: 2.29, e: 0, r.e: -1.

  // Overflow/underflow?
  if (e > Ctor.maxE + 1 || e < Ctor.minE - 1) return new Ctor(e > 0 ? s / 0 : 0);

  external = false;
  Ctor.rounding = x.s = 1;

  // Estimate the extra guard digits needed to ensure five correct rounding digits from
  // naturalLogarithm(x). Example of failure without these extra digits (precision: 10):
  // new Decimal(2.32456).pow('2087987436534566.46411')
  // should be 1.162377823e+764914905173815, but is 1.162355823e+764914905173815
  k = Math.min(12, (e + '').length);

  // r = x^y = exp(y*ln(x))
  r = naturalExponential(y.times(naturalLogarithm(x, pr + k)), pr);

  // r may be Infinity, e.g. (0.9999999999999999).pow(-1e+40)
  if (r.d) {

    // Truncate to the required precision plus five rounding digits.
    r = finalise(r, pr + 5, 1);

    // If the rounding digits are [49]9999 or [50]0000 increase the precision by 10 and recalculate
    // the result.
    if (checkRoundingDigits(r.d, pr, rm)) {
      e = pr + 10;

      // Truncate to the increased precision plus five rounding digits.
      r = finalise(naturalExponential(y.times(naturalLogarithm(x, e + k)), e), e + 5, 1);

      // Check for 14 nines from the 2nd rounding digit (the first rounding digit may be 4 or 9).
      if (+digitsToString(r.d).slice(pr + 1, pr + 15) + 1 == 1e14) {
        r = finalise(r, pr + 1, 0);
      }
    }
  }

  r.s = s;
  external = true;
  Ctor.rounding = rm;

  return finalise(r, pr, rm);
};


/*
 * Return a string representing the value of this Decimal rounded to `sd` significant digits
 * using rounding mode `rounding`.
 *
 * Return exponential notation if `sd` is less than the number of digits necessary to represent
 * the integer part of the value in normal notation.
 *
 * [sd] {number} Significant digits. Integer, 1 to MAX_DIGITS inclusive.
 * [rm] {number} Rounding mode. Integer, 0 to 8 inclusive.
 *
 */
P.toPrecision = function (sd, rm) {
  var str,
    x = this,
    Ctor = x.constructor;

  if (sd === void 0) {
    str = finiteToString(x, x.e <= Ctor.toExpNeg || x.e >= Ctor.toExpPos);
  } else {
    checkInt32(sd, 1, MAX_DIGITS);

    if (rm === void 0) rm = Ctor.rounding;
    else checkInt32(rm, 0, 8);

    x = finalise(new Ctor(x), sd, rm);
    str = finiteToString(x, sd <= x.e || x.e <= Ctor.toExpNeg, sd);
  }

  return x.isNeg() && !x.isZero() ? '-' + str : str;
};


/*
 * Return a new Decimal whose value is the value of this Decimal rounded to a maximum of `sd`
 * significant digits using rounding mode `rm`, or to `precision` and `rounding` respectively if
 * omitted.
 *
 * [sd] {number} Significant digits. Integer, 1 to MAX_DIGITS inclusive.
 * [rm] {number} Rounding mode. Integer, 0 to 8 inclusive.
 *
 * 'toSD() digits out of range: {sd}'
 * 'toSD() digits not an integer: {sd}'
 * 'toSD() rounding mode not an integer: {rm}'
 * 'toSD() rounding mode out of range: {rm}'
 *
 */
P.toSignificantDigits = P.toSD = function (sd, rm) {
  var x = this,
    Ctor = x.constructor;

  if (sd === void 0) {
    sd = Ctor.precision;
    rm = Ctor.rounding;
  } else {
    checkInt32(sd, 1, MAX_DIGITS);

    if (rm === void 0) rm = Ctor.rounding;
    else checkInt32(rm, 0, 8);
  }

  return finalise(new Ctor(x), sd, rm);
};


/*
 * Return a string representing the value of this Decimal.
 *
 * Return exponential notation if this Decimal has a positive exponent equal to or greater than
 * `toExpPos`, or a negative exponent equal to or less than `toExpNeg`.
 *
 */
P.toString = function () {
  var x = this,
    Ctor = x.constructor,
    str = finiteToString(x, x.e <= Ctor.toExpNeg || x.e >= Ctor.toExpPos);

  return x.isNeg() && !x.isZero() ? '-' + str : str;
};


/*
 * Return a new Decimal whose value is the value of this Decimal truncated to a whole number.
 *
 */
P.truncated = P.trunc = function () {
  return finalise(new this.constructor(this), this.e + 1, 1);
};


/*
 * Return a string representing the value of this Decimal.
 * Unlike `toString`, negative zero will include the minus sign.
 *
 */
P.valueOf = P.toJSON = function () {
  var x = this,
    Ctor = x.constructor,
    str = finiteToString(x, x.e <= Ctor.toExpNeg || x.e >= Ctor.toExpPos);

  return x.isNeg() ? '-' + str : str;
};


// Helper functions for Decimal.prototype (P) and/or Decimal methods, and their callers.


/*
 *  digitsToString           P.cubeRoot, P.logarithm, P.squareRoot, P.toFraction, P.toPower,
 *                           finiteToString, naturalExponential, naturalLogarithm
 *  checkInt32               P.toDecimalPlaces, P.toExponential, P.toFixed, P.toNearest,
 *                           P.toPrecision, P.toSignificantDigits, toStringBinary, random
 *  checkRoundingDigits      P.logarithm, P.toPower, naturalExponential, naturalLogarithm
 *  convertBase              toStringBinary, parseOther
 *  cos                      P.cos
 *  divide                   P.atanh, P.cubeRoot, P.dividedBy, P.dividedToIntegerBy,
 *                           P.logarithm, P.modulo, P.squareRoot, P.tan, P.tanh, P.toFraction,
 *                           P.toNearest, toStringBinary, naturalExponential, naturalLogarithm,
 *                           taylorSeries, atan2, parseOther
 *  finalise                 P.absoluteValue, P.atan, P.atanh, P.ceil, P.cos, P.cosh,
 *                           P.cubeRoot, P.dividedToIntegerBy, P.floor, P.logarithm, P.minus,
 *                           P.modulo, P.negated, P.plus, P.round, P.sin, P.sinh, P.squareRoot,
 *                           P.tan, P.times, P.toDecimalPlaces, P.toExponential, P.toFixed,
 *                           P.toNearest, P.toPower, P.toPrecision, P.toSignificantDigits,
 *                           P.truncated, divide, getLn10, getPi, naturalExponential,
 *                           naturalLogarithm, ceil, floor, round, trunc
 *  finiteToString           P.toExponential, P.toFixed, P.toPrecision, P.toString, P.valueOf,
 *                           toStringBinary
 *  getBase10Exponent        P.minus, P.plus, P.times, parseOther
 *  getLn10                  P.logarithm, naturalLogarithm
 *  getPi                    P.acos, P.asin, P.atan, toLessThanHalfPi, atan2
 *  getPrecision             P.precision, P.toFraction
 *  getZeroString            digitsToString, finiteToString
 *  intPow                   P.toPower, parseOther
 *  isOdd                    toLessThanHalfPi
 *  maxOrMin                 max, min
 *  naturalExponential       P.naturalExponential, P.toPower
 *  naturalLogarithm         P.acosh, P.asinh, P.atanh, P.logarithm, P.naturalLogarithm,
 *                           P.toPower, naturalExponential
 *  nonFiniteToString        finiteToString, toStringBinary
 *  parseDecimal             Decimal
 *  parseOther               Decimal
 *  sin                      P.sin
 *  taylorSeries             P.cosh, P.sinh, cos, sin
 *  toLessThanHalfPi         P.cos, P.sin
 *  toStringBinary           P.toBinary, P.toHexadecimal, P.toOctal
 *  truncate                 intPow
 *
 *  Throws:                  P.logarithm, P.precision, P.toFraction, checkInt32, getLn10, getPi,
 *                           naturalLogarithm, config, parseOther, random, Decimal
 */


function digitsToString(d) {
  var i, k, ws,
    indexOfLastWord = d.length - 1,
    str = '',
    w = d[0];

  if (indexOfLastWord > 0) {
    str += w;
    for (i = 1; i < indexOfLastWord; i++) {
      ws = d[i] + '';
      k = LOG_BASE - ws.length;
      if (k) str += getZeroString(k);
      str += ws;
    }

    w = d[i];
    ws = w + '';
    k = LOG_BASE - ws.length;
    if (k) str += getZeroString(k);
  } else if (w === 0) {
    return '0';
  }

  // Remove trailing zeros of last w.
  for (; w % 10 === 0;) w /= 10;

  return str + w;
}


function checkInt32(i, min, max) {
  if (i !== ~~i || i < min || i > max) {
    throw Error(invalidArgument + i);
  }
}


/*
 * Check 5 rounding digits if `repeating` is null, 4 otherwise.
 * `repeating == null` if caller is `log` or `pow`,
 * `repeating != null` if caller is `naturalLogarithm` or `naturalExponential`.
 */
function checkRoundingDigits(d, i, rm, repeating) {
  var di, k, r, rd;

  // Get the length of the first word of the array d.
  for (k = d[0]; k >= 10; k /= 10) --i;

  // Is the rounding digit in the first word of d?
  if (--i < 0) {
    i += LOG_BASE;
    di = 0;
  } else {
    di = Math.ceil((i + 1) / LOG_BASE);
    i %= LOG_BASE;
  }

  // i is the index (0 - 6) of the rounding digit.
  // E.g. if within the word 3487563 the first rounding digit is 5,
  // then i = 4, k = 1000, rd = 3487563 % 1000 = 563
  k = mathpow(10, LOG_BASE - i);
  rd = d[di] % k | 0;

  if (repeating == null) {
    if (i < 3) {
      if (i == 0) rd = rd / 100 | 0;
      else if (i == 1) rd = rd / 10 | 0;
      r = rm < 4 && rd == 99999 || rm > 3 && rd == 49999 || rd == 50000 || rd == 0;
    } else {
      r = (rm < 4 && rd + 1 == k || rm > 3 && rd + 1 == k / 2) &&
        (d[di + 1] / k / 100 | 0) == mathpow(10, i - 2) - 1 ||
          (rd == k / 2 || rd == 0) && (d[di + 1] / k / 100 | 0) == 0;
    }
  } else {
    if (i < 4) {
      if (i == 0) rd = rd / 1000 | 0;
      else if (i == 1) rd = rd / 100 | 0;
      else if (i == 2) rd = rd / 10 | 0;
      r = (repeating || rm < 4) && rd == 9999 || !repeating && rm > 3 && rd == 4999;
    } else {
      r = ((repeating || rm < 4) && rd + 1 == k ||
      (!repeating && rm > 3) && rd + 1 == k / 2) &&
        (d[di + 1] / k / 1000 | 0) == mathpow(10, i - 3) - 1;
    }
  }

  return r;
}


// Convert string of `baseIn` to an array of numbers of `baseOut`.
// Eg. convertBase('255', 10, 16) returns [15, 15].
// Eg. convertBase('ff', 16, 10) returns [2, 5, 5].
function convertBase(str, baseIn, baseOut) {
  var j,
    arr = [0],
    arrL,
    i = 0,
    strL = str.length;

  for (; i < strL;) {
    for (arrL = arr.length; arrL--;) arr[arrL] *= baseIn;
    arr[0] += NUMERALS.indexOf(str.charAt(i++));
    for (j = 0; j < arr.length; j++) {
      if (arr[j] > baseOut - 1) {
        if (arr[j + 1] === void 0) arr[j + 1] = 0;
        arr[j + 1] += arr[j] / baseOut | 0;
        arr[j] %= baseOut;
      }
    }
  }

  return arr.reverse();
}


/*
 * cos(x) = 1 - x^2/2! + x^4/4! - ...
 * |x| < pi/2
 *
 */
function cosine(Ctor, x) {
  var k, len, y;

  if (x.isZero()) return x;

  // Argument reduction: cos(4x) = 8*(cos^4(x) - cos^2(x)) + 1
  // i.e. cos(x) = 8*(cos^4(x/4) - cos^2(x/4)) + 1

  // Estimate the optimum number of times to use the argument reduction.
  len = x.d.length;
  if (len < 32) {
    k = Math.ceil(len / 3);
    y = (1 / tinyPow(4, k)).toString();
  } else {
    k = 16;
    y = '2.3283064365386962890625e-10';
  }

  Ctor.precision += k;

  x = taylorSeries(Ctor, 1, x.times(y), new Ctor(1));

  // Reverse argument reduction
  for (var i = k; i--;) {
    var cos2x = x.times(x);
    x = cos2x.times(cos2x).minus(cos2x).times(8).plus(1);
  }

  Ctor.precision -= k;

  return x;
}


/*
 * Perform division in the specified base.
 */
var divide = (function () {

  // Assumes non-zero x and k, and hence non-zero result.
  function multiplyInteger(x, k, base) {
    var temp,
      carry = 0,
      i = x.length;

    for (x = x.slice(); i--;) {
      temp = x[i] * k + carry;
      x[i] = temp % base | 0;
      carry = temp / base | 0;
    }

    if (carry) x.unshift(carry);

    return x;
  }

  function compare(a, b, aL, bL) {
    var i, r;

    if (aL != bL) {
      r = aL > bL ? 1 : -1;
    } else {
      for (i = r = 0; i < aL; i++) {
        if (a[i] != b[i]) {
          r = a[i] > b[i] ? 1 : -1;
          break;
        }
      }
    }

    return r;
  }

  function subtract(a, b, aL, base) {
    var i = 0;

    // Subtract b from a.
    for (; aL--;) {
      a[aL] -= i;
      i = a[aL] < b[aL] ? 1 : 0;
      a[aL] = i * base + a[aL] - b[aL];
    }

    // Remove leading zeros.
    for (; !a[0] && a.length > 1;) a.shift();
  }

  return function (x, y, pr, rm, dp, base) {
    var cmp, e, i, k, logBase, more, prod, prodL, q, qd, rem, remL, rem0, sd, t, xi, xL, yd0,
      yL, yz,
      Ctor = x.constructor,
      sign = x.s == y.s ? 1 : -1,
      xd = x.d,
      yd = y.d;

    // Either NaN, Infinity or 0?
    if (!xd || !xd[0] || !yd || !yd[0]) {

      return new Ctor(// Return NaN if either NaN, or both Infinity or 0.
        !x.s || !y.s || (xd ? yd && xd[0] == yd[0] : !yd) ? NaN :

        // Return ±0 if x is 0 or y is ±Infinity, or return ±Infinity as y is 0.
        xd && xd[0] == 0 || !yd ? sign * 0 : sign / 0);
    }

    if (base) {
      logBase = 1;
      e = x.e - y.e;
    } else {
      base = BASE;
      logBase = LOG_BASE;
      e = mathfloor(x.e / logBase) - mathfloor(y.e / logBase);
    }

    yL = yd.length;
    xL = xd.length;
    q = new Ctor(sign);
    qd = q.d = [];

    // Result exponent may be one less than e.
    // The digit array of a Decimal from toStringBinary may have trailing zeros.
    for (i = 0; yd[i] == (xd[i] || 0); i++);

    if (yd[i] > (xd[i] || 0)) e--;

    if (pr == null) {
      sd = pr = Ctor.precision;
      rm = Ctor.rounding;
    } else if (dp) {
      sd = pr + (x.e - y.e) + 1;
    } else {
      sd = pr;
    }

    if (sd < 0) {
      qd.push(1);
      more = true;
    } else {

      // Convert precision in number of base 10 digits to base 1e7 digits.
      sd = sd / logBase + 2 | 0;
      i = 0;

      // divisor < 1e7
      if (yL == 1) {
        k = 0;
        yd = yd[0];
        sd++;

        // k is the carry.
        for (; (i < xL || k) && sd--; i++) {
          t = k * base + (xd[i] || 0);
          qd[i] = t / yd | 0;
          k = t % yd | 0;
        }

        more = k || i < xL;

      // divisor >= 1e7
      } else {

        // Normalise xd and yd so highest order digit of yd is >= base/2
        k = base / (yd[0] + 1) | 0;

        if (k > 1) {
          yd = multiplyInteger(yd, k, base);
          xd = multiplyInteger(xd, k, base);
          yL = yd.length;
          xL = xd.length;
        }

        xi = yL;
        rem = xd.slice(0, yL);
        remL = rem.length;

        // Add zeros to make remainder as long as divisor.
        for (; remL < yL;) rem[remL++] = 0;

        yz = yd.slice();
        yz.unshift(0);
        yd0 = yd[0];

        if (yd[1] >= base / 2) ++yd0;

        do {
          k = 0;

          // Compare divisor and remainder.
          cmp = compare(yd, rem, yL, remL);

          // If divisor < remainder.
          if (cmp < 0) {

            // Calculate trial digit, k.
            rem0 = rem[0];
            if (yL != remL) rem0 = rem0 * base + (rem[1] || 0);

            // k will be how many times the divisor goes into the current remainder.
            k = rem0 / yd0 | 0;

            //  Algorithm:
            //  1. product = divisor * trial digit (k)
            //  2. if product > remainder: product -= divisor, k--
            //  3. remainder -= product
            //  4. if product was < remainder at 2:
            //    5. compare new remainder and divisor
            //    6. If remainder > divisor: remainder -= divisor, k++

            if (k > 1) {
              if (k >= base) k = base - 1;

              // product = divisor * trial digit.
              prod = multiplyInteger(yd, k, base);
              prodL = prod.length;
              remL = rem.length;

              // Compare product and remainder.
              cmp = compare(prod, rem, prodL, remL);

              // product > remainder.
              if (cmp == 1) {
                k--;

                // Subtract divisor from product.
                subtract(prod, yL < prodL ? yz : yd, prodL, base);
              }
            } else {

              // cmp is -1.
              // If k is 0, there is no need to compare yd and rem again below, so change cmp to 1
              // to avoid it. If k is 1 there is a need to compare yd and rem again below.
              if (k == 0) cmp = k = 1;
              prod = yd.slice();
            }

            prodL = prod.length;
            if (prodL < remL) prod.unshift(0);

            // Subtract product from remainder.
            subtract(rem, prod, remL, base);

            // If product was < previous remainder.
            if (cmp == -1) {
              remL = rem.length;

              // Compare divisor and new remainder.
              cmp = compare(yd, rem, yL, remL);

              // If divisor < new remainder, subtract divisor from remainder.
              if (cmp < 1) {
                k++;

                // Subtract divisor from remainder.
                subtract(rem, yL < remL ? yz : yd, remL, base);
              }
            }

            remL = rem.length;
          } else if (cmp === 0) {
            k++;
            rem = [0];
          }    // if cmp === 1, k will be 0

          // Add the next digit, k, to the result array.
          qd[i++] = k;

          // Update the remainder.
          if (cmp && rem[0]) {
            rem[remL++] = xd[xi] || 0;
          } else {
            rem = [xd[xi]];
            remL = 1;
          }

        } while ((xi++ < xL || rem[0] !== void 0) && sd--);

        more = rem[0] !== void 0;
      }

      // Leading zero?
      if (!qd[0]) qd.shift();
    }

    // logBase is 1 when divide is being used for base conversion.
    if (logBase == 1) {
      q.e = e;
      inexact = more;
    } else {

      // To calculate q.e, first get the number of digits of qd[0].
      for (i = 1, k = qd[0]; k >= 10; k /= 10) i++;
      q.e = i + e * logBase - 1;

      finalise(q, dp ? pr + q.e + 1 : pr, rm, more);
    }

    return q;
  };
})();


/*
 * Round `x` to `sd` significant digits using rounding mode `rm`.
 * Check for over/under-flow.
 */
 function finalise(x, sd, rm, isTruncated) {
  var digits, i, j, k, rd, roundUp, w, xd, xdi,
    Ctor = x.constructor;

  // Don't round if sd is null or undefined.
  out: if (sd != null) {
    xd = x.d;

    // Infinity/NaN.
    if (!xd) return x;

    // rd: the rounding digit, i.e. the digit after the digit that may be rounded up.
    // w: the word of xd containing rd, a base 1e7 number.
    // xdi: the index of w within xd.
    // digits: the number of digits of w.
    // i: what would be the index of rd within w if all the numbers were 7 digits long (i.e. if
    // they had leading zeros)
    // j: if > 0, the actual index of rd within w (if < 0, rd is a leading zero).

    // Get the length of the first word of the digits array xd.
    for (digits = 1, k = xd[0]; k >= 10; k /= 10) digits++;
    i = sd - digits;

    // Is the rounding digit in the first word of xd?
    if (i < 0) {
      i += LOG_BASE;
      j = sd;
      w = xd[xdi = 0];

      // Get the rounding digit at index j of w.
      rd = w / mathpow(10, digits - j - 1) % 10 | 0;
    } else {
      xdi = Math.ceil((i + 1) / LOG_BASE);
      k = xd.length;
      if (xdi >= k) {
        if (isTruncated) {

          // Needed by `naturalExponential`, `naturalLogarithm` and `squareRoot`.
          for (; k++ <= xdi;) xd.push(0);
          w = rd = 0;
          digits = 1;
          i %= LOG_BASE;
          j = i - LOG_BASE + 1;
        } else {
          break out;
        }
      } else {
        w = k = xd[xdi];

        // Get the number of digits of w.
        for (digits = 1; k >= 10; k /= 10) digits++;

        // Get the index of rd within w.
        i %= LOG_BASE;

        // Get the index of rd within w, adjusted for leading zeros.
        // The number of leading zeros of w is given by LOG_BASE - digits.
        j = i - LOG_BASE + digits;

        // Get the rounding digit at index j of w.
        rd = j < 0 ? 0 : w / mathpow(10, digits - j - 1) % 10 | 0;
      }
    }

    // Are there any non-zero digits after the rounding digit?
    isTruncated = isTruncated || sd < 0 ||
      xd[xdi + 1] !== void 0 || (j < 0 ? w : w % mathpow(10, digits - j - 1));

    // The expression `w % mathpow(10, digits - j - 1)` returns all the digits of w to the right
    // of the digit at (left-to-right) index j, e.g. if w is 908714 and j is 2, the expression
    // will give 714.

    roundUp = rm < 4
      ? (rd || isTruncated) && (rm == 0 || rm == (x.s < 0 ? 3 : 2))
      : rd > 5 || rd == 5 && (rm == 4 || isTruncated || rm == 6 &&

        // Check whether the digit to the left of the rounding digit is odd.
        ((i > 0 ? j > 0 ? w / mathpow(10, digits - j) : 0 : xd[xdi - 1]) % 10) & 1 ||
          rm == (x.s < 0 ? 8 : 7));

    if (sd < 1 || !xd[0]) {
      xd.length = 0;
      if (roundUp) {

        // Convert sd to decimal places.
        sd -= x.e + 1;

        // 1, 0.1, 0.01, 0.001, 0.0001 etc.
        xd[0] = mathpow(10, (LOG_BASE - sd % LOG_BASE) % LOG_BASE);
        x.e = -sd || 0;
      } else {

        // Zero.
        xd[0] = x.e = 0;
      }

      return x;
    }

    // Remove excess digits.
    if (i == 0) {
      xd.length = xdi;
      k = 1;
      xdi--;
    } else {
      xd.length = xdi + 1;
      k = mathpow(10, LOG_BASE - i);

      // E.g. 56700 becomes 56000 if 7 is the rounding digit.
      // j > 0 means i > number of leading zeros of w.
      xd[xdi] = j > 0 ? (w / mathpow(10, digits - j) % mathpow(10, j) | 0) * k : 0;
    }

    if (roundUp) {
      for (;;) {

        // Is the digit to be rounded up in the first word of xd?
        if (xdi == 0) {

          // i will be the length of xd[0] before k is added.
          for (i = 1, j = xd[0]; j >= 10; j /= 10) i++;
          j = xd[0] += k;
          for (k = 1; j >= 10; j /= 10) k++;

          // if i != k the length has increased.
          if (i != k) {
            x.e++;
            if (xd[0] == BASE) xd[0] = 1;
          }

          break;
        } else {
          xd[xdi] += k;
          if (xd[xdi] != BASE) break;
          xd[xdi--] = 0;
          k = 1;
        }
      }
    }

    // Remove trailing zeros.
    for (i = xd.length; xd[--i] === 0;) xd.pop();
  }

  if (external) {

    // Overflow?
    if (x.e > Ctor.maxE) {

      // Infinity.
      x.d = null;
      x.e = NaN;

    // Underflow?
    } else if (x.e < Ctor.minE) {

      // Zero.
      x.e = 0;
      x.d = [0];
      // Ctor.underflow = true;
    } // else Ctor.underflow = false;
  }

  return x;
}


function finiteToString(x, isExp, sd) {
  if (!x.isFinite()) return nonFiniteToString(x);
  var k,
    e = x.e,
    str = digitsToString(x.d),
    len = str.length;

  if (isExp) {
    if (sd && (k = sd - len) > 0) {
      str = str.charAt(0) + '.' + str.slice(1) + getZeroString(k);
    } else if (len > 1) {
      str = str.charAt(0) + '.' + str.slice(1);
    }

    str = str + (x.e < 0 ? 'e' : 'e+') + x.e;
  } else if (e < 0) {
    str = '0.' + getZeroString(-e - 1) + str;
    if (sd && (k = sd - len) > 0) str += getZeroString(k);
  } else if (e >= len) {
    str += getZeroString(e + 1 - len);
    if (sd && (k = sd - e - 1) > 0) str = str + '.' + getZeroString(k);
  } else {
    if ((k = e + 1) < len) str = str.slice(0, k) + '.' + str.slice(k);
    if (sd && (k = sd - len) > 0) {
      if (e + 1 === len) str += '.';
      str += getZeroString(k);
    }
  }

  return str;
}


// Calculate the base 10 exponent from the base 1e7 exponent.
function getBase10Exponent(digits, e) {
  var w = digits[0];

  // Add the number of digits of the first word of the digits array.
  for ( e *= LOG_BASE; w >= 10; w /= 10) e++;
  return e;
}


function getLn10(Ctor, sd, pr) {
  if (sd > LN10_PRECISION) {

    // Reset global state in case the exception is caught.
    external = true;
    if (pr) Ctor.precision = pr;
    throw Error(precisionLimitExceeded);
  }
  return finalise(new Ctor(LN10), sd, 1, true);
}


function getPi(Ctor, sd, rm) {
  if (sd > PI_PRECISION) throw Error(precisionLimitExceeded);
  return finalise(new Ctor(PI), sd, rm, true);
}


function getPrecision(digits) {
  var w = digits.length - 1,
    len = w * LOG_BASE + 1;

  w = digits[w];

  // If non-zero...
  if (w) {

    // Subtract the number of trailing zeros of the last word.
    for (; w % 10 == 0; w /= 10) len--;

    // Add the number of digits of the first word.
    for (w = digits[0]; w >= 10; w /= 10) len++;
  }

  return len;
}


function getZeroString(k) {
  var zs = '';
  for (; k--;) zs += '0';
  return zs;
}


/*
 * Return a new Decimal whose value is the value of Decimal `x` to the power `n`, where `n` is an
 * integer of type number.
 *
 * Implements 'exponentiation by squaring'. Called by `pow` and `parseOther`.
 *
 */
function intPow(Ctor, x, n, pr) {
  var isTruncated,
    r = new Ctor(1),

    // Max n of 9007199254740991 takes 53 loop iterations.
    // Maximum digits array length; leaves [28, 34] guard digits.
    k = Math.ceil(pr / LOG_BASE + 4);

  external = false;

  for (;;) {
    if (n % 2) {
      r = r.times(x);
      if (truncate(r.d, k)) isTruncated = true;
    }

    n = mathfloor(n / 2);
    if (n === 0) {

      // To ensure correct rounding when r.d is truncated, increment the last word if it is zero.
      n = r.d.length - 1;
      if (isTruncated && r.d[n] === 0) ++r.d[n];
      break;
    }

    x = x.times(x);
    truncate(x.d, k);
  }

  external = true;

  return r;
}


function isOdd(n) {
  return n.d[n.d.length - 1] & 1;
}


/*
 * Handle `max` (`n` is -1) and `min` (`n` is 1).
 */
function maxOrMin(Ctor, args, n) {
  var k, y,
    x = new Ctor(args[0]),
    i = 0;

  for (; ++i < args.length;) {
    y = new Ctor(args[i]);

    // NaN?
    if (!y.s) {
      x = y;
      break;
    }

    k = x.cmp(y);

    if (k === n || k === 0 && x.s === n) {
      x = y;
    }
  }

  return x;
}


/*
 * Return a new Decimal whose value is the natural exponential of `x` rounded to `sd` significant
 * digits.
 *
 * Taylor/Maclaurin series.
 *
 * exp(x) = x^0/0! + x^1/1! + x^2/2! + x^3/3! + ...
 *
 * Argument reduction:
 *   Repeat x = x / 32, k += 5, until |x| < 0.1
 *   exp(x) = exp(x / 2^k)^(2^k)
 *
 * Previously, the argument was initially reduced by
 * exp(x) = exp(r) * 10^k  where r = x - k * ln10, k = floor(x / ln10)
 * to first put r in the range [0, ln10], before dividing by 32 until |x| < 0.1, but this was
 * found to be slower than just dividing repeatedly by 32 as above.
 *
 * Max integer argument: exp('20723265836946413') = 6.3e+9000000000000000
 * Min integer argument: exp('-20723265836946411') = 1.2e-9000000000000000
 * (Math object integer min/max: Math.exp(709) = 8.2e+307, Math.exp(-745) = 5e-324)
 *
 *  exp(Infinity)  = Infinity
 *  exp(-Infinity) = 0
 *  exp(NaN)       = NaN
 *  exp(±0)        = 1
 *
 *  exp(x) is non-terminating for any finite, non-zero x.
 *
 *  The result will always be correctly rounded.
 *
 */
function naturalExponential(x, sd) {
  var denominator, guard, j, pow, sum, t, wpr,
    rep = 0,
    i = 0,
    k = 0,
    Ctor = x.constructor,
    rm = Ctor.rounding,
    pr = Ctor.precision;

  // 0/NaN/Infinity?
  if (!x.d || !x.d[0] || x.e > 17) {

    return new Ctor(x.d
      ? !x.d[0] ? 1 : x.s < 0 ? 0 : 1 / 0
      : x.s ? x.s < 0 ? 0 : x : 0 / 0);
  }

  if (sd == null) {
    external = false;
    wpr = pr;
  } else {
    wpr = sd;
  }

  t = new Ctor(0.03125);

  // while abs(x) >= 0.1
  while (x.e > -2) {

    // x = x / 2^5
    x = x.times(t);
    k += 5;
  }

  // Use 2 * log10(2^k) + 5 (empirically derived) to estimate the increase in precision
  // necessary to ensure the first 4 rounding digits are correct.
  guard = Math.log(mathpow(2, k)) / Math.LN10 * 2 + 5 | 0;
  wpr += guard;
  denominator = pow = sum = new Ctor(1);
  Ctor.precision = wpr;

  for (;;) {
    pow = finalise(pow.times(x), wpr, 1);
    denominator = denominator.times(++i);
    t = sum.plus(divide(pow, denominator, wpr, 1));

    if (digitsToString(t.d).slice(0, wpr) === digitsToString(sum.d).slice(0, wpr)) {
      j = k;
      while (j--) sum = finalise(sum.times(sum), wpr, 1);

      // Check to see if the first 4 rounding digits are [49]999.
      // If so, repeat the summation with a higher precision, otherwise
      // e.g. with precision: 18, rounding: 1
      // exp(18.404272462595034083567793919843761) = 98372560.1229999999 (should be 98372560.123)
      // `wpr - guard` is the index of first rounding digit.
      if (sd == null) {

        if (rep < 3 && checkRoundingDigits(sum.d, wpr - guard, rm, rep)) {
          Ctor.precision = wpr += 10;
          denominator = pow = t = new Ctor(1);
          i = 0;
          rep++;
        } else {
          return finalise(sum, Ctor.precision = pr, rm, external = true);
        }
      } else {
        Ctor.precision = pr;
        return sum;
      }
    }

    sum = t;
  }
}


/*
 * Return a new Decimal whose value is the natural logarithm of `x` rounded to `sd` significant
 * digits.
 *
 *  ln(-n)        = NaN
 *  ln(0)         = -Infinity
 *  ln(-0)        = -Infinity
 *  ln(1)         = 0
 *  ln(Infinity)  = Infinity
 *  ln(-Infinity) = NaN
 *  ln(NaN)       = NaN
 *
 *  ln(n) (n != 1) is non-terminating.
 *
 */
function naturalLogarithm(y, sd) {
  var c, c0, denominator, e, numerator, rep, sum, t, wpr, x1, x2,
    n = 1,
    guard = 10,
    x = y,
    xd = x.d,
    Ctor = x.constructor,
    rm = Ctor.rounding,
    pr = Ctor.precision;

  // Is x negative or Infinity, NaN, 0 or 1?
  if (x.s < 0 || !xd || !xd[0] || !x.e && xd[0] == 1 && xd.length == 1) {
    return new Ctor(xd && !xd[0] ? -1 / 0 : x.s != 1 ? NaN : xd ? 0 : x);
  }

  if (sd == null) {
    external = false;
    wpr = pr;
  } else {
    wpr = sd;
  }

  Ctor.precision = wpr += guard;
  c = digitsToString(xd);
  c0 = c.charAt(0);

  if (Math.abs(e = x.e) < 1.5e15) {

    // Argument reduction.
    // The series converges faster the closer the argument is to 1, so using
    // ln(a^b) = b * ln(a),   ln(a) = ln(a^b) / b
    // multiply the argument by itself until the leading digits of the significand are 7, 8, 9,
    // 10, 11, 12 or 13, recording the number of multiplications so the sum of the series can
    // later be divided by this number, then separate out the power of 10 using
    // ln(a*10^b) = ln(a) + b*ln(10).

    // max n is 21 (gives 0.9, 1.0 or 1.1) (9e15 / 21 = 4.2e14).
    //while (c0 < 9 && c0 != 1 || c0 == 1 && c.charAt(1) > 1) {
    // max n is 6 (gives 0.7 - 1.3)
    while (c0 < 7 && c0 != 1 || c0 == 1 && c.charAt(1) > 3) {
      x = x.times(y);
      c = digitsToString(x.d);
      c0 = c.charAt(0);
      n++;
    }

    e = x.e;

    if (c0 > 1) {
      x = new Ctor('0.' + c);
      e++;
    } else {
      x = new Ctor(c0 + '.' + c.slice(1));
    }
  } else {

    // The argument reduction method above may result in overflow if the argument y is a massive
    // number with exponent >= 1500000000000000 (9e15 / 6 = 1.5e15), so instead recall this
    // function using ln(x*10^e) = ln(x) + e*ln(10).
    t = getLn10(Ctor, wpr + 2, pr).times(e + '');
    x = naturalLogarithm(new Ctor(c0 + '.' + c.slice(1)), wpr - guard).plus(t);
    Ctor.precision = pr;

    return sd == null ? finalise(x, pr, rm, external = true) : x;
  }

  // x1 is x reduced to a value near 1.
  x1 = x;

  // Taylor series.
  // ln(y) = ln((1 + x)/(1 - x)) = 2(x + x^3/3 + x^5/5 + x^7/7 + ...)
  // where x = (y - 1)/(y + 1)    (|x| < 1)
  sum = numerator = x = divide(x.minus(1), x.plus(1), wpr, 1);
  x2 = finalise(x.times(x), wpr, 1);
  denominator = 3;

  for (;;) {
    numerator = finalise(numerator.times(x2), wpr, 1);
    t = sum.plus(divide(numerator, new Ctor(denominator), wpr, 1));

    if (digitsToString(t.d).slice(0, wpr) === digitsToString(sum.d).slice(0, wpr)) {
      sum = sum.times(2);

      // Reverse the argument reduction. Check that e is not 0 because, besides preventing an
      // unnecessary calculation, -0 + 0 = +0 and to ensure correct rounding -0 needs to stay -0.
      if (e !== 0) sum = sum.plus(getLn10(Ctor, wpr + 2, pr).times(e + ''));
      sum = divide(sum, new Ctor(n), wpr, 1);

      // Is rm > 3 and the first 4 rounding digits 4999, or rm < 4 (or the summation has
      // been repeated previously) and the first 4 rounding digits 9999?
      // If so, restart the summation with a higher precision, otherwise
      // e.g. with precision: 12, rounding: 1
      // ln(135520028.6126091714265381533) = 18.7246299999 when it should be 18.72463.
      // `wpr - guard` is the index of first rounding digit.
      if (sd == null) {
        if (checkRoundingDigits(sum.d, wpr - guard, rm, rep)) {
          Ctor.precision = wpr += guard;
          t = numerator = x = divide(x1.minus(1), x1.plus(1), wpr, 1);
          x2 = finalise(x.times(x), wpr, 1);
          denominator = rep = 1;
        } else {
          return finalise(sum, Ctor.precision = pr, rm, external = true);
        }
      } else {
        Ctor.precision = pr;
        return sum;
      }
    }

    sum = t;
    denominator += 2;
  }
}


// ±Infinity, NaN.
function nonFiniteToString(x) {
  // Unsigned.
  return String(x.s * x.s / 0);
}


/*
 * Parse the value of a new Decimal `x` from string `str`.
 */
function parseDecimal(x, str) {
  var e, i, len;

  // TODO BigInt str: no need to check for decimal point, exponential form or leading zeros.
  // Decimal point?
  if ((e = str.indexOf('.')) > -1) str = str.replace('.', '');

  // Exponential form?
  if ((i = str.search(/e/i)) > 0) {

    // Determine exponent.
    if (e < 0) e = i;
    e += +str.slice(i + 1);
    str = str.substring(0, i);
  } else if (e < 0) {

    // Integer.
    e = str.length;
  }

  // Determine leading zeros.
  for (i = 0; str.charCodeAt(i) === 48; i++);

  // Determine trailing zeros.
  for (len = str.length; str.charCodeAt(len - 1) === 48; --len);
  str = str.slice(i, len);

  if (str) {
    len -= i;
    x.e = e = e - i - 1;
    x.d = [];

    // Transform base

    // e is the base 10 exponent.
    // i is where to slice str to get the first word of the digits array.
    i = (e + 1) % LOG_BASE;
    if (e < 0) i += LOG_BASE;

    if (i < len) {
      if (i) x.d.push(+str.slice(0, i));
      for (len -= LOG_BASE; i < len;) x.d.push(+str.slice(i, i += LOG_BASE));
      str = str.slice(i);
      i = LOG_BASE - str.length;
    } else {
      i -= len;
    }

    for (; i--;) str += '0';
    x.d.push(+str);

    if (external) {

      // Overflow?
      if (x.e > x.constructor.maxE) {

        // Infinity.
        x.d = null;
        x.e = NaN;

      // Underflow?
      } else if (x.e < x.constructor.minE) {

        // Zero.
        x.e = 0;
        x.d = [0];
        // x.constructor.underflow = true;
      } // else x.constructor.underflow = false;
    }
  } else {

    // Zero.
    x.e = 0;
    x.d = [0];
  }

  return x;
}


/*
 * Parse the value of a new Decimal `x` from a string `str`, which is not a decimal value.
 */
function parseOther(x, str) {
  var base, Ctor, divisor, i, isFloat, len, p, xd, xe;

  if (str.indexOf('_') > -1) {
    str = str.replace(/(\d)_(?=\d)/g, '$1');
    if (isDecimal.test(str)) return parseDecimal(x, str);
  } else if (str === 'Infinity' || str === 'NaN') {
    if (!+str) x.s = NaN;
    x.e = NaN;
    x.d = null;
    return x;
  }

  if (isHex.test(str))  {
    base = 16;
    str = str.toLowerCase();
  } else if (isBinary.test(str))  {
    base = 2;
  } else if (isOctal.test(str))  {
    base = 8;
  } else {
    throw Error(invalidArgument + str);
  }

  // Is there a binary exponent part?
  i = str.search(/p/i);

  if (i > 0) {
    p = +str.slice(i + 1);
    str = str.substring(2, i);
  } else {
    str = str.slice(2);
  }

  // Convert `str` as an integer then divide the result by `base` raised to a power such that the
  // fraction part will be restored.
  i = str.indexOf('.');
  isFloat = i >= 0;
  Ctor = x.constructor;

  if (isFloat) {
    str = str.replace('.', '');
    len = str.length;
    i = len - i;

    // log[10](16) = 1.2041... , log[10](88) = 1.9444....
    divisor = intPow(Ctor, new Ctor(base), i, i * 2);
  }

  xd = convertBase(str, base, BASE);
  xe = xd.length - 1;

  // Remove trailing zeros.
  for (i = xe; xd[i] === 0; --i) xd.pop();
  if (i < 0) return new Ctor(x.s * 0);
  x.e = getBase10Exponent(xd, xe);
  x.d = xd;
  external = false;

  // At what precision to perform the division to ensure exact conversion?
  // maxDecimalIntegerPartDigitCount = ceil(log[10](b) * otherBaseIntegerPartDigitCount)
  // log[10](2) = 0.30103, log[10](8) = 0.90309, log[10](16) = 1.20412
  // E.g. ceil(1.2 * 3) = 4, so up to 4 decimal digits are needed to represent 3 hex int digits.
  // maxDecimalFractionPartDigitCount = {Hex:4|Oct:3|Bin:1} * otherBaseFractionPartDigitCount
  // Therefore using 4 * the number of digits of str will always be enough.
  if (isFloat) x = divide(x, divisor, len * 4);

  // Multiply by the binary exponent part if present.
  if (p) x = x.times(Math.abs(p) < 54 ? mathpow(2, p) : Decimal.pow(2, p));
  external = true;

  return x;
}


/*
 * sin(x) = x - x^3/3! + x^5/5! - ...
 * |x| < pi/2
 *
 */
function sine(Ctor, x) {
  var k,
    len = x.d.length;

  if (len < 3) {
    return x.isZero() ? x : taylorSeries(Ctor, 2, x, x);
  }

  // Argument reduction: sin(5x) = 16*sin^5(x) - 20*sin^3(x) + 5*sin(x)
  // i.e. sin(x) = 16*sin^5(x/5) - 20*sin^3(x/5) + 5*sin(x/5)
  // and  sin(x) = sin(x/5)(5 + sin^2(x/5)(16sin^2(x/5) - 20))

  // Estimate the optimum number of times to use the argument reduction.
  k = 1.4 * Math.sqrt(len);
  k = k > 16 ? 16 : k | 0;

  x = x.times(1 / tinyPow(5, k));
  x = taylorSeries(Ctor, 2, x, x);

  // Reverse argument reduction
  var sin2_x,
    d5 = new Ctor(5),
    d16 = new Ctor(16),
    d20 = new Ctor(20);
  for (; k--;) {
    sin2_x = x.times(x);
    x = x.times(d5.plus(sin2_x.times(d16.times(sin2_x).minus(d20))));
  }

  return x;
}


// Calculate Taylor series for `cos`, `cosh`, `sin` and `sinh`.
function taylorSeries(Ctor, n, x, y, isHyperbolic) {
  var j, t, u, x2,
    pr = Ctor.precision,
    k = Math.ceil(pr / LOG_BASE);

  external = false;
  x2 = x.times(x);
  u = new Ctor(y);

  for (;;) {
    t = divide(u.times(x2), new Ctor(n++ * n++), pr, 1);
    u = isHyperbolic ? y.plus(t) : y.minus(t);
    y = divide(t.times(x2), new Ctor(n++ * n++), pr, 1);
    t = u.plus(y);

    if (t.d[k] !== void 0) {
      for (j = k; t.d[j] === u.d[j] && j--;);
      if (j == -1) break;
    }

    j = u;
    u = y;
    y = t;
    t = j;
  }

  external = true;
  t.d.length = k + 1;

  return t;
}


// Exponent e must be positive and non-zero.
function tinyPow(b, e) {
  var n = b;
  while (--e) n *= b;
  return n;
}


// Return the absolute value of `x` reduced to less than or equal to half pi.
function toLessThanHalfPi(Ctor, x) {
  var t,
    isNeg = x.s < 0,
    pi = getPi(Ctor, Ctor.precision, 1),
    halfPi = pi.times(0.5);

  x = x.abs();

  if (x.lte(halfPi)) {
    quadrant = isNeg ? 4 : 1;
    return x;
  }

  t = x.divToInt(pi);

  if (t.isZero()) {
    quadrant = isNeg ? 3 : 2;
  } else {
    x = x.minus(t.times(pi));

    // 0 <= x < pi
    if (x.lte(halfPi)) {
      quadrant = isOdd(t) ? (isNeg ? 2 : 3) : (isNeg ? 4 : 1);
      return x;
    }

    quadrant = isOdd(t) ? (isNeg ? 1 : 4) : (isNeg ? 3 : 2);
  }

  return x.minus(pi).abs();
}


/*
 * Return the value of Decimal `x` as a string in base `baseOut`.
 *
 * If the optional `sd` argument is present include a binary exponent suffix.
 */
function toStringBinary(x, baseOut, sd, rm) {
  var base, e, i, k, len, roundUp, str, xd, y,
    Ctor = x.constructor,
    isExp = sd !== void 0;

  if (isExp) {
    checkInt32(sd, 1, MAX_DIGITS);
    if (rm === void 0) rm = Ctor.rounding;
    else checkInt32(rm, 0, 8);
  } else {
    sd = Ctor.precision;
    rm = Ctor.rounding;
  }

  if (!x.isFinite()) {
    str = nonFiniteToString(x);
  } else {
    str = finiteToString(x);
    i = str.indexOf('.');

    // Use exponential notation according to `toExpPos` and `toExpNeg`? No, but if required:
    // maxBinaryExponent = floor((decimalExponent + 1) * log[2](10))
    // minBinaryExponent = floor(decimalExponent * log[2](10))
    // log[2](10) = 3.321928094887362347870319429489390175864

    if (isExp) {
      base = 2;
      if (baseOut == 16) {
        sd = sd * 4 - 3;
      } else if (baseOut == 8) {
        sd = sd * 3 - 2;
      }
    } else {
      base = baseOut;
    }

    // Convert the number as an integer then divide the result by its base raised to a power such
    // that the fraction part will be restored.

    // Non-integer.
    if (i >= 0) {
      str = str.replace('.', '');
      y = new Ctor(1);
      y.e = str.length - i;
      y.d = convertBase(finiteToString(y), 10, base);
      y.e = y.d.length;
    }

    xd = convertBase(str, 10, base);
    e = len = xd.length;

    // Remove trailing zeros.
    for (; xd[--len] == 0;) xd.pop();

    if (!xd[0]) {
      str = isExp ? '0p+0' : '0';
    } else {
      if (i < 0) {
        e--;
      } else {
        x = new Ctor(x);
        x.d = xd;
        x.e = e;
        x = divide(x, y, sd, rm, 0, base);
        xd = x.d;
        e = x.e;
        roundUp = inexact;
      }

      // The rounding digit, i.e. the digit after the digit that may be rounded up.
      i = xd[sd];
      k = base / 2;
      roundUp = roundUp || xd[sd + 1] !== void 0;

      roundUp = rm < 4
        ? (i !== void 0 || roundUp) && (rm === 0 || rm === (x.s < 0 ? 3 : 2))
        : i > k || i === k && (rm === 4 || roundUp || rm === 6 && xd[sd - 1] & 1 ||
          rm === (x.s < 0 ? 8 : 7));

      xd.length = sd;

      if (roundUp) {

        // Rounding up may mean the previous digit has to be rounded up and so on.
        for (; ++xd[--sd] > base - 1;) {
          xd[sd] = 0;
          if (!sd) {
            ++e;
            xd.unshift(1);
          }
        }
      }

      // Determine trailing zeros.
      for (len = xd.length; !xd[len - 1]; --len);

      // E.g. [4, 11, 15] becomes 4bf.
      for (i = 0, str = ''; i < len; i++) str += NUMERALS.charAt(xd[i]);

      // Add binary exponent suffix?
      if (isExp) {
        if (len > 1) {
          if (baseOut == 16 || baseOut == 8) {
            i = baseOut == 16 ? 4 : 3;
            for (--len; len % i; len++) str += '0';
            xd = convertBase(str, base, baseOut);
            for (len = xd.length; !xd[len - 1]; --len);

            // xd[0] will always be be 1
            for (i = 1, str = '1.'; i < len; i++) str += NUMERALS.charAt(xd[i]);
          } else {
            str = str.charAt(0) + '.' + str.slice(1);
          }
        }

        str =  str + (e < 0 ? 'p' : 'p+') + e;
      } else if (e < 0) {
        for (; ++e;) str = '0' + str;
        str = '0.' + str;
      } else {
        if (++e > len) for (e -= len; e-- ;) str += '0';
        else if (e < len) str = str.slice(0, e) + '.' + str.slice(e);
      }
    }

    str = (baseOut == 16 ? '0x' : baseOut == 2 ? '0b' : baseOut == 8 ? '0o' : '') + str;
  }

  return x.s < 0 ? '-' + str : str;
}


// Does not strip trailing zeros.
function truncate(arr, len) {
  if (arr.length > len) {
    arr.length = len;
    return true;
  }
}


// Decimal methods


/*
 *  abs
 *  acos
 *  acosh
 *  add
 *  asin
 *  asinh
 *  atan
 *  atanh
 *  atan2
 *  cbrt
 *  ceil
 *  clamp
 *  clone
 *  config
 *  cos
 *  cosh
 *  div
 *  exp
 *  floor
 *  hypot
 *  ln
 *  log
 *  log2
 *  log10
 *  max
 *  min
 *  mod
 *  mul
 *  pow
 *  random
 *  round
 *  set
 *  sign
 *  sin
 *  sinh
 *  sqrt
 *  sub
 *  sum
 *  tan
 *  tanh
 *  trunc
 */


/*
 * Return a new Decimal whose value is the absolute value of `x`.
 *
 * x {number|string|bigint|Decimal}
 *
 */
function abs(x) {
  return new this(x).abs();
}


/*
 * Return a new Decimal whose value is the arccosine in radians of `x`.
 *
 * x {number|string|bigint|Decimal}
 *
 */
function acos(x) {
  return new this(x).acos();
}


/*
 * Return a new Decimal whose value is the inverse of the hyperbolic cosine of `x`, rounded to
 * `precision` significant digits using rounding mode `rounding`.
 *
 * x {number|string|bigint|Decimal} A value in radians.
 *
 */
function acosh(x) {
  return new this(x).acosh();
}


/*
 * Return a new Decimal whose value is the sum of `x` and `y`, rounded to `precision` significant
 * digits using rounding mode `rounding`.
 *
 * x {number|string|bigint|Decimal}
 * y {number|string|bigint|Decimal}
 *
 */
function add(x, y) {
  return new this(x).plus(y);
}


/*
 * Return a new Decimal whose value is the arcsine in radians of `x`, rounded to `precision`
 * significant digits using rounding mode `rounding`.
 *
 * x {number|string|bigint|Decimal}
 *
 */
function asin(x) {
  return new this(x).asin();
}


/*
 * Return a new Decimal whose value is the inverse of the hyperbolic sine of `x`, rounded to
 * `precision` significant digits using rounding mode `rounding`.
 *
 * x {number|string|bigint|Decimal} A value in radians.
 *
 */
function asinh(x) {
  return new this(x).asinh();
}


/*
 * Return a new Decimal whose value is the arctangent in radians of `x`, rounded to `precision`
 * significant digits using rounding mode `rounding`.
 *
 * x {number|string|bigint|Decimal}
 *
 */
function atan(x) {
  return new this(x).atan();
}


/*
 * Return a new Decimal whose value is the inverse of the hyperbolic tangent of `x`, rounded to
 * `precision` significant digits using rounding mode `rounding`.
 *
 * x {number|string|bigint|Decimal} A value in radians.
 *
 */
function atanh(x) {
  return new this(x).atanh();
}


/*
 * Return a new Decimal whose value is the arctangent in radians of `y/x` in the range -pi to pi
 * (inclusive), rounded to `precision` significant digits using rounding mode `rounding`.
 *
 * Domain: [-Infinity, Infinity]
 * Range: [-pi, pi]
 *
 * y {number|string|bigint|Decimal} The y-coordinate.
 * x {number|string|bigint|Decimal} The x-coordinate.
 *
 * atan2(±0, -0)               = ±pi
 * atan2(±0, +0)               = ±0
 * atan2(±0, -x)               = ±pi for x > 0
 * atan2(±0, x)                = ±0 for x > 0
 * atan2(-y, ±0)               = -pi/2 for y > 0
 * atan2(y, ±0)                = pi/2 for y > 0
 * atan2(±y, -Infinity)        = ±pi for finite y > 0
 * atan2(±y, +Infinity)        = ±0 for finite y > 0
 * atan2(±Infinity, x)         = ±pi/2 for finite x
 * atan2(±Infinity, -Infinity) = ±3*pi/4
 * atan2(±Infinity, +Infinity) = ±pi/4
 * atan2(NaN, x) = NaN
 * atan2(y, NaN) = NaN
 *
 */
function atan2(y, x) {
  y = new this(y);
  x = new this(x);
  var r,
    pr = this.precision,
    rm = this.rounding,
    wpr = pr + 4;

  // Either NaN
  if (!y.s || !x.s) {
    r = new this(NaN);

  // Both ±Infinity
  } else if (!y.d && !x.d) {
    r = getPi(this, wpr, 1).times(x.s > 0 ? 0.25 : 0.75);
    r.s = y.s;

  // x is ±Infinity or y is ±0
  } else if (!x.d || y.isZero()) {
    r = x.s < 0 ? getPi(this, pr, rm) : new this(0);
    r.s = y.s;

  // y is ±Infinity or x is ±0
  } else if (!y.d || x.isZero()) {
    r = getPi(this, wpr, 1).times(0.5);
    r.s = y.s;

  // Both non-zero and finite
  } else if (x.s < 0) {
    this.precision = wpr;
    this.rounding = 1;
    r = this.atan(divide(y, x, wpr, 1));
    x = getPi(this, wpr, 1);
    this.precision = pr;
    this.rounding = rm;
    r = y.s < 0 ? r.minus(x) : r.plus(x);
  } else {
    r = this.atan(divide(y, x, wpr, 1));
  }

  return r;
}


/*
 * Return a new Decimal whose value is the cube root of `x`, rounded to `precision` significant
 * digits using rounding mode `rounding`.
 *
 * x {number|string|bigint|Decimal}
 *
 */
function cbrt(x) {
  return new this(x).cbrt();
}


/*
 * Return a new Decimal whose value is `x` rounded to an integer using `ROUND_CEIL`.
 *
 * x {number|string|bigint|Decimal}
 *
 */
function ceil(x) {
  return finalise(x = new this(x), x.e + 1, 2);
}


/*
 * Return a new Decimal whose value is `x` clamped to the range delineated by `min` and `max`.
 *
 * x {number|string|bigint|Decimal}
 * min {number|string|bigint|Decimal}
 * max {number|string|bigint|Decimal}
 *
 */
function clamp(x, min, max) {
  return new this(x).clamp(min, max);
}


/*
 * Configure global settings for a Decimal constructor.
 *
 * `obj` is an object with one or more of the following properties,
 *
 *   precision  {number}
 *   rounding   {number}
 *   toExpNeg   {number}
 *   toExpPos   {number}
 *   maxE       {number}
 *   minE       {number}
 *   modulo     {number}
 *   crypto     {boolean|number}
 *   defaults   {true}
 *
 * E.g. Decimal.config({ precision: 20, rounding: 4 })
 *
 */
function config(obj) {
  if (!obj || typeof obj !== 'object') throw Error(decimalError + 'Object expected');
  var i, p, v,
    useDefaults = obj.defaults === true,
    ps = [
      'precision', 1, MAX_DIGITS,
      'rounding', 0, 8,
      'toExpNeg', -EXP_LIMIT, 0,
      'toExpPos', 0, EXP_LIMIT,
      'maxE', 0, EXP_LIMIT,
      'minE', -EXP_LIMIT, 0,
      'modulo', 0, 9
    ];

  for (i = 0; i < ps.length; i += 3) {
    if (p = ps[i], useDefaults) this[p] = DEFAULTS[p];
    if ((v = obj[p]) !== void 0) {
      if (mathfloor(v) === v && v >= ps[i + 1] && v <= ps[i + 2]) this[p] = v;
      else throw Error(invalidArgument + p + ': ' + v);
    }
  }

  if (p = 'crypto', useDefaults) this[p] = DEFAULTS[p];
  if ((v = obj[p]) !== void 0) {
    if (v === true || v === false || v === 0 || v === 1) {
      if (v) {
        if (typeof crypto != 'undefined' && crypto &&
          (crypto.getRandomValues || crypto.randomBytes)) {
          this[p] = true;
        } else {
          throw Error(cryptoUnavailable);
        }
      } else {
        this[p] = false;
      }
    } else {
      throw Error(invalidArgument + p + ': ' + v);
    }
  }

  return this;
}


/*
 * Return a new Decimal whose value is the cosine of `x`, rounded to `precision` significant
 * digits using rounding mode `rounding`.
 *
 * x {number|string|bigint|Decimal} A value in radians.
 *
 */
function cos(x) {
  return new this(x).cos();
}


/*
 * Return a new Decimal whose value is the hyperbolic cosine of `x`, rounded to precision
 * significant digits using rounding mode `rounding`.
 *
 * x {number|string|bigint|Decimal} A value in radians.
 *
 */
function cosh(x) {
  return new this(x).cosh();
}


/*
 * Create and return a Decimal constructor with the same configuration properties as this Decimal
 * constructor.
 *
 */
function clone(obj) {
  var i, p, ps;

  /*
   * The Decimal constructor and exported function.
   * Return a new Decimal instance.
   *
   * v {number|string|bigint|Decimal} A numeric value.
   *
   */
  function Decimal(v) {
    var e, i, t,
      x = this;

    // Decimal called without new.
    if (!(x instanceof Decimal)) return new Decimal(v);

    // Retain a reference to this Decimal constructor, and shadow Decimal.prototype.constructor
    // which points to Object.
    x.constructor = Decimal;

    if (isDecimalInstance(v)) {
      x.s = v.s;

      if (external) {
        if (!v.d || v.e > Decimal.maxE) {

          // Infinity.
          x.e = NaN;
          x.d = null;
        } else if (v.e < Decimal.minE) {

          // Zero.
          x.e = 0;
          x.d = [0];
        } else {
          x.e = v.e;
          x.d = v.d.slice();
        }
      } else {
        x.e = v.e;
        x.d = v.d ? v.d.slice() : v.d;
      }

      return;
    }

    t = typeof v;

    if (t === 'number') {
      if (v === 0) {
        x.s = 1 / v < 0 ? -1 : 1;
        x.e = 0;
        x.d = [0];
        return;
      }

      if (v < 0) {
        v = -v;
        x.s = -1;
      } else {
        x.s = 1;
      }

      // Fast path for small integers.
      if (v === ~~v && v < 1e7) {
        for (e = 0, i = v; i >= 10; i /= 10) e++;

        if (external) {
          if (e > Decimal.maxE) {
            x.e = NaN;
            x.d = null;
          } else if (e < Decimal.minE) {
            x.e = 0;
            x.d = [0];
          } else {
            x.e = e;
            x.d = [v];
          }
        } else {
          x.e = e;
          x.d = [v];
        }

        return;
      }

      // Infinity or NaN?
      if (v * 0 !== 0) {
        if (!v) x.s = NaN;
        x.e = NaN;
        x.d = null;
        return;
      }

      return parseDecimal(x, v.toString());
    }

    if (t === 'string') {
      if ((i = v.charCodeAt(0)) === 45) {  // minus sign
        v = v.slice(1);
        x.s = -1;
      } else {
        if (i === 43) v = v.slice(1);  // plus sign
        x.s = 1;
      }

      return isDecimal.test(v) ? parseDecimal(x, v) : parseOther(x, v);
    }

    if (t === 'bigint') {
      if (v < 0) {
        v = -v;
        x.s = -1;
      } else {
        x.s = 1;
      }

      return parseDecimal(x, v.toString());
    }

    throw Error(invalidArgument + v);
  }

  Decimal.prototype = P;

  Decimal.ROUND_UP = 0;
  Decimal.ROUND_DOWN = 1;
  Decimal.ROUND_CEIL = 2;
  Decimal.ROUND_FLOOR = 3;
  Decimal.ROUND_HALF_UP = 4;
  Decimal.ROUND_HALF_DOWN = 5;
  Decimal.ROUND_HALF_EVEN = 6;
  Decimal.ROUND_HALF_CEIL = 7;
  Decimal.ROUND_HALF_FLOOR = 8;
  Decimal.EUCLID = 9;

  Decimal.config = Decimal.set = config;
  Decimal.clone = clone;
  Decimal.isDecimal = isDecimalInstance;

  Decimal.abs = abs;
  Decimal.acos = acos;
  Decimal.acosh = acosh;        // ES6
  Decimal.add = add;
  Decimal.asin = asin;
  Decimal.asinh = asinh;        // ES6
  Decimal.atan = atan;
  Decimal.atanh = atanh;        // ES6
  Decimal.atan2 = atan2;
  Decimal.cbrt = cbrt;          // ES6
  Decimal.ceil = ceil;
  Decimal.clamp = clamp;
  Decimal.cos = cos;
  Decimal.cosh = cosh;          // ES6
  Decimal.div = div;
  Decimal.exp = exp;
  Decimal.floor = floor;
  Decimal.hypot = hypot;        // ES6
  Decimal.ln = ln;
  Decimal.log = log;
  Decimal.log10 = log10;        // ES6
  Decimal.log2 = log2;          // ES6
  Decimal.max = max;
  Decimal.min = min;
  Decimal.mod = mod;
  Decimal.mul = mul;
  Decimal.pow = pow;
  Decimal.random = random;
  Decimal.round = round;
  Decimal.sign = sign;          // ES6
  Decimal.sin = sin;
  Decimal.sinh = sinh;          // ES6
  Decimal.sqrt = sqrt;
  Decimal.sub = sub;
  Decimal.sum = sum;
  Decimal.tan = tan;
  Decimal.tanh = tanh;          // ES6
  Decimal.trunc = trunc;        // ES6

  if (obj === void 0) obj = {};
  if (obj) {
    if (obj.defaults !== true) {
      ps = ['precision', 'rounding', 'toExpNeg', 'toExpPos', 'maxE', 'minE', 'modulo', 'crypto'];
      for (i = 0; i < ps.length;) if (!obj.hasOwnProperty(p = ps[i++])) obj[p] = this[p];
    }
  }

  Decimal.config(obj);

  return Decimal;
}


/*
 * Return a new Decimal whose value is `x` divided by `y`, rounded to `precision` significant
 * digits using rounding mode `rounding`.
 *
 * x {number|string|bigint|Decimal}
 * y {number|string|bigint|Decimal}
 *
 */
function div(x, y) {
  return new this(x).div(y);
}


/*
 * Return a new Decimal whose value is the natural exponential of `x`, rounded to `precision`
 * significant digits using rounding mode `rounding`.
 *
 * x {number|string|bigint|Decimal} The power to which to raise the base of the natural log.
 *
 */
function exp(x) {
  return new this(x).exp();
}


/*
 * Return a new Decimal whose value is `x` round to an integer using `ROUND_FLOOR`.
 *
 * x {number|string|bigint|Decimal}
 *
 */
function floor(x) {
  return finalise(x = new this(x), x.e + 1, 3);
}


/*
 * Return a new Decimal whose value is the square root of the sum of the squares of the arguments,
 * rounded to `precision` significant digits using rounding mode `rounding`.
 *
 * hypot(a, b, ...) = sqrt(a^2 + b^2 + ...)
 *
 * arguments {number|string|bigint|Decimal}
 *
 */
function hypot() {
  var i, n,
    t = new this(0);

  external = false;

  for (i = 0; i < arguments.length;) {
    n = new this(arguments[i++]);
    if (!n.d) {
      if (n.s) {
        external = true;
        return new this(1 / 0);
      }
      t = n;
    } else if (t.d) {
      t = t.plus(n.times(n));
    }
  }

  external = true;

  return t.sqrt();
}


/*
 * Return true if object is a Decimal instance (where Decimal is any Decimal constructor),
 * otherwise return false.
 *
 */
function isDecimalInstance(obj) {
  return obj instanceof Decimal || obj && obj.toStringTag === tag || false;
}


/*
 * Return a new Decimal whose value is the natural logarithm of `x`, rounded to `precision`
 * significant digits using rounding mode `rounding`.
 *
 * x {number|string|bigint|Decimal}
 *
 */
function ln(x) {
  return new this(x).ln();
}


/*
 * Return a new Decimal whose value is the log of `x` to the base `y`, or to base 10 if no base
 * is specified, rounded to `precision` significant digits using rounding mode `rounding`.
 *
 * log[y](x)
 *
 * x {number|string|bigint|Decimal} The argument of the logarithm.
 * y {number|string|bigint|Decimal} The base of the logarithm.
 *
 */
function log(x, y) {
  return new this(x).log(y);
}


/*
 * Return a new Decimal whose value is the base 2 logarithm of `x`, rounded to `precision`
 * significant digits using rounding mode `rounding`.
 *
 * x {number|string|bigint|Decimal}
 *
 */
function log2(x) {
  return new this(x).log(2);
}


/*
 * Return a new Decimal whose value is the base 10 logarithm of `x`, rounded to `precision`
 * significant digits using rounding mode `rounding`.
 *
 * x {number|string|bigint|Decimal}
 *
 */
function log10(x) {
  return new this(x).log(10);
}


/*
 * Return a new Decimal whose value is the maximum of the arguments.
 *
 * arguments {number|string|bigint|Decimal}
 *
 */
function max() {
  return maxOrMin(this, arguments, -1);
}


/*
 * Return a new Decimal whose value is the minimum of the arguments.
 *
 * arguments {number|string|bigint|Decimal}
 *
 */
function min() {
  return maxOrMin(this, arguments, 1);
}


/*
 * Return a new Decimal whose value is `x` modulo `y`, rounded to `precision` significant digits
 * using rounding mode `rounding`.
 *
 * x {number|string|bigint|Decimal}
 * y {number|string|bigint|Decimal}
 *
 */
function mod(x, y) {
  return new this(x).mod(y);
}


/*
 * Return a new Decimal whose value is `x` multiplied by `y`, rounded to `precision` significant
 * digits using rounding mode `rounding`.
 *
 * x {number|string|bigint|Decimal}
 * y {number|string|bigint|Decimal}
 *
 */
function mul(x, y) {
  return new this(x).mul(y);
}


/*
 * Return a new Decimal whose value is `x` raised to the power `y`, rounded to precision
 * significant digits using rounding mode `rounding`.
 *
 * x {number|string|bigint|Decimal} The base.
 * y {number|string|bigint|Decimal} The exponent.
 *
 */
function pow(x, y) {
  return new this(x).pow(y);
}


/*
 * Returns a new Decimal with a random value equal to or greater than 0 and less than 1, and with
 * `sd`, or `Decimal.precision` if `sd` is omitted, significant digits (or less if trailing zeros
 * are produced).
 *
 * [sd] {number} Significant digits. Integer, 0 to MAX_DIGITS inclusive.
 *
 */
function random(sd) {
  var d, e, k, n,
    i = 0,
    r = new this(1),
    rd = [];

  if (sd === void 0) sd = this.precision;
  else checkInt32(sd, 1, MAX_DIGITS);

  k = Math.ceil(sd / LOG_BASE);

  if (!this.crypto) {
    for (; i < k;) rd[i++] = Math.random() * 1e7 | 0;

  // Browsers supporting crypto.getRandomValues.
  } else if (crypto.getRandomValues) {
    d = crypto.getRandomValues(new Uint32Array(k));

    for (; i < k;) {
      n = d[i];

      // 0 <= n < 4294967296
      // Probability n >= 4.29e9, is 4967296 / 4294967296 = 0.00116 (1 in 865).
      if (n >= 4.29e9) {
        d[i] = crypto.getRandomValues(new Uint32Array(1))[0];
      } else {

        // 0 <= n <= 4289999999
        // 0 <= (n % 1e7) <= 9999999
        rd[i++] = n % 1e7;
      }
    }

  // Node.js supporting crypto.randomBytes.
  } else if (crypto.randomBytes) {

    // buffer
    d = crypto.randomBytes(k *= 4);

    for (; i < k;) {

      // 0 <= n < 2147483648
      n = d[i] + (d[i + 1] << 8) + (d[i + 2] << 16) + ((d[i + 3] & 0x7f) << 24);

      // Probability n >= 2.14e9, is 7483648 / 2147483648 = 0.0035 (1 in 286).
      if (n >= 2.14e9) {
        crypto.randomBytes(4).copy(d, i);
      } else {

        // 0 <= n <= 2139999999
        // 0 <= (n % 1e7) <= 9999999
        rd.push(n % 1e7);
        i += 4;
      }
    }

    i = k / 4;
  } else {
    throw Error(cryptoUnavailable);
  }

  k = rd[--i];
  sd %= LOG_BASE;

  // Convert trailing digits to zeros according to sd.
  if (k && sd) {
    n = mathpow(10, LOG_BASE - sd);
    rd[i] = (k / n | 0) * n;
  }

  // Remove trailing words which are zero.
  for (; rd[i] === 0; i--) rd.pop();

  // Zero?
  if (i < 0) {
    e = 0;
    rd = [0];
  } else {
    e = -1;

    // Remove leading words which are zero and adjust exponent accordingly.
    for (; rd[0] === 0; e -= LOG_BASE) rd.shift();

    // Count the digits of the first word of rd to determine leading zeros.
    for (k = 1, n = rd[0]; n >= 10; n /= 10) k++;

    // Adjust the exponent for leading zeros of the first word of rd.
    if (k < LOG_BASE) e -= LOG_BASE - k;
  }

  r.e = e;
  r.d = rd;

  return r;
}


/*
 * Return a new Decimal whose value is `x` rounded to an integer using rounding mode `rounding`.
 *
 * To emulate `Math.round`, set rounding to 7 (ROUND_HALF_CEIL).
 *
 * x {number|string|bigint|Decimal}
 *
 */
function round(x) {
  return finalise(x = new this(x), x.e + 1, this.rounding);
}


/*
 * Return
 *   1    if x > 0,
 *  -1    if x < 0,
 *   0    if x is 0,
 *  -0    if x is -0,
 *   NaN  otherwise
 *
 * x {number|string|bigint|Decimal}
 *
 */
function sign(x) {
  x = new this(x);
  return x.d ? (x.d[0] ? x.s : 0 * x.s) : x.s || NaN;
}


/*
 * Return a new Decimal whose value is the sine of `x`, rounded to `precision` significant digits
 * using rounding mode `rounding`.
 *
 * x {number|string|bigint|Decimal} A value in radians.
 *
 */
function sin(x) {
  return new this(x).sin();
}


/*
 * Return a new Decimal whose value is the hyperbolic sine of `x`, rounded to `precision`
 * significant digits using rounding mode `rounding`.
 *
 * x {number|string|bigint|Decimal} A value in radians.
 *
 */
function sinh(x) {
  return new this(x).sinh();
}


/*
 * Return a new Decimal whose value is the square root of `x`, rounded to `precision` significant
 * digits using rounding mode `rounding`.
 *
 * x {number|string|bigint|Decimal}
 *
 */
function sqrt(x) {
  return new this(x).sqrt();
}


/*
 * Return a new Decimal whose value is `x` minus `y`, rounded to `precision` significant digits
 * using rounding mode `rounding`.
 *
 * x {number|string|bigint|Decimal}
 * y {number|string|bigint|Decimal}
 *
 */
function sub(x, y) {
  return new this(x).sub(y);
}


/*
 * Return a new Decimal whose value is the sum of the arguments, rounded to `precision`
 * significant digits using rounding mode `rounding`.
 *
 * Only the result is rounded, not the intermediate calculations.
 *
 * arguments {number|string|bigint|Decimal}
 *
 */
function sum() {
  var i = 0,
    args = arguments,
    x = new this(args[i]);

  external = false;
  for (; x.s && ++i < args.length;) x = x.plus(args[i]);
  external = true;

  return finalise(x, this.precision, this.rounding);
}


/*
 * Return a new Decimal whose value is the tangent of `x`, rounded to `precision` significant
 * digits using rounding mode `rounding`.
 *
 * x {number|string|bigint|Decimal} A value in radians.
 *
 */
function tan(x) {
  return new this(x).tan();
}


/*
 * Return a new Decimal whose value is the hyperbolic tangent of `x`, rounded to `precision`
 * significant digits using rounding mode `rounding`.
 *
 * x {number|string|bigint|Decimal} A value in radians.
 *
 */
function tanh(x) {
  return new this(x).tanh();
}


/*
 * Return a new Decimal whose value is `x` truncated to an integer.
 *
 * x {number|string|bigint|Decimal}
 *
 */
function trunc(x) {
  return finalise(x = new this(x), x.e + 1, 1);
}


P[Symbol.for('nodejs.util.inspect.custom')] = P.toString;
P[Symbol.toStringTag] = 'Decimal';

// Create and configure initial Decimal constructor.
var Decimal = P.constructor = clone(DEFAULTS);

// Create the internal constants from their string values.
LN10 = new Decimal(LN10);
PI = new Decimal(PI);

export { Dexie as D, Decimal as a };
