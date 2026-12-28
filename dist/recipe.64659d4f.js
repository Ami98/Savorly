// modules are defined as an array
// [ module function, map of requires ]
//
// map of requires is short require name -> numeric require
//
// anything defined in a previous bundle is accessed via the
// orig method which is the require for previous bundles

(function (
  modules,
  entry,
  mainEntry,
  parcelRequireName,
  externals,
  distDir,
  publicUrl,
  devServer
) {
  /* eslint-disable no-undef */
  var globalObject =
    typeof globalThis !== 'undefined'
      ? globalThis
      : typeof self !== 'undefined'
      ? self
      : typeof window !== 'undefined'
      ? window
      : typeof global !== 'undefined'
      ? global
      : {};
  /* eslint-enable no-undef */

  // Save the require from previous bundle to this closure if any
  var previousRequire =
    typeof globalObject[parcelRequireName] === 'function' &&
    globalObject[parcelRequireName];

  var importMap = previousRequire.i || {};
  var cache = previousRequire.cache || {};
  // Do not use `require` to prevent Webpack from trying to bundle this call
  var nodeRequire =
    typeof module !== 'undefined' &&
    typeof module.require === 'function' &&
    module.require.bind(module);

  function newRequire(name, jumped) {
    if (!cache[name]) {
      if (!modules[name]) {
        if (externals[name]) {
          return externals[name];
        }
        // if we cannot find the module within our internal map or
        // cache jump to the current global require ie. the last bundle
        // that was added to the page.
        var currentRequire =
          typeof globalObject[parcelRequireName] === 'function' &&
          globalObject[parcelRequireName];
        if (!jumped && currentRequire) {
          return currentRequire(name, true);
        }

        // If there are other bundles on this page the require from the
        // previous one is saved to 'previousRequire'. Repeat this as
        // many times as there are bundles until the module is found or
        // we exhaust the require chain.
        if (previousRequire) {
          return previousRequire(name, true);
        }

        // Try the node require function if it exists.
        if (nodeRequire && typeof name === 'string') {
          return nodeRequire(name);
        }

        var err = new Error("Cannot find module '" + name + "'");
        err.code = 'MODULE_NOT_FOUND';
        throw err;
      }

      localRequire.resolve = resolve;
      localRequire.cache = {};

      var module = (cache[name] = new newRequire.Module(name));

      modules[name][0].call(
        module.exports,
        localRequire,
        module,
        module.exports,
        globalObject
      );
    }

    return cache[name].exports;

    function localRequire(x) {
      var res = localRequire.resolve(x);
      if (res === false) {
        return {};
      }
      // Synthesize a module to follow re-exports.
      if (Array.isArray(res)) {
        var m = {__esModule: true};
        res.forEach(function (v) {
          var key = v[0];
          var id = v[1];
          var exp = v[2] || v[0];
          var x = newRequire(id);
          if (key === '*') {
            Object.keys(x).forEach(function (key) {
              if (
                key === 'default' ||
                key === '__esModule' ||
                Object.prototype.hasOwnProperty.call(m, key)
              ) {
                return;
              }

              Object.defineProperty(m, key, {
                enumerable: true,
                get: function () {
                  return x[key];
                },
              });
            });
          } else if (exp === '*') {
            Object.defineProperty(m, key, {
              enumerable: true,
              value: x,
            });
          } else {
            Object.defineProperty(m, key, {
              enumerable: true,
              get: function () {
                if (exp === 'default') {
                  return x.__esModule ? x.default : x;
                }
                return x[exp];
              },
            });
          }
        });
        return m;
      }
      return newRequire(res);
    }

    function resolve(x) {
      var id = modules[name][1][x];
      return id != null ? id : x;
    }
  }

  function Module(moduleName) {
    this.id = moduleName;
    this.bundle = newRequire;
    this.require = nodeRequire;
    this.exports = {};
  }

  newRequire.isParcelRequire = true;
  newRequire.Module = Module;
  newRequire.modules = modules;
  newRequire.cache = cache;
  newRequire.parent = previousRequire;
  newRequire.distDir = distDir;
  newRequire.publicUrl = publicUrl;
  newRequire.devServer = devServer;
  newRequire.i = importMap;
  newRequire.register = function (id, exports) {
    modules[id] = [
      function (require, module) {
        module.exports = exports;
      },
      {},
    ];
  };

  // Only insert newRequire.load when it is actually used.
  // The code in this file is linted against ES5, so dynamic import is not allowed.
  // INSERT_LOAD_HERE

  Object.defineProperty(newRequire, 'root', {
    get: function () {
      return globalObject[parcelRequireName];
    },
  });

  globalObject[parcelRequireName] = newRequire;

  for (var i = 0; i < entry.length; i++) {
    newRequire(entry[i]);
  }

  if (mainEntry) {
    // Expose entry point to Node, AMD or browser globals
    // Based on https://github.com/ForbesLindesay/umd/blob/master/template.js
    var mainExports = newRequire(mainEntry);

    // CommonJS
    if (typeof exports === 'object' && typeof module !== 'undefined') {
      module.exports = mainExports;

      // RequireJS
    } else if (typeof define === 'function' && define.amd) {
      define(function () {
        return mainExports;
      });
    }
  }
})({"1JIR0":[function(require,module,exports,__globalThis) {
var global = arguments[3];
var HMR_HOST = null;
var HMR_PORT = null;
var HMR_SERVER_PORT = 1234;
var HMR_SECURE = false;
var HMR_ENV_HASH = "439701173a9199ea";
var HMR_USE_SSE = false;
module.bundle.HMR_BUNDLE_ID = "5703d93a64659d4f";
"use strict";
/* global HMR_HOST, HMR_PORT, HMR_SERVER_PORT, HMR_ENV_HASH, HMR_SECURE, HMR_USE_SSE, chrome, browser, __parcel__import__, __parcel__importScripts__, ServiceWorkerGlobalScope */ /*::
import type {
  HMRAsset,
  HMRMessage,
} from '@parcel/reporter-dev-server/src/HMRServer.js';
interface ParcelRequire {
  (string): mixed;
  cache: {|[string]: ParcelModule|};
  hotData: {|[string]: mixed|};
  Module: any;
  parent: ?ParcelRequire;
  isParcelRequire: true;
  modules: {|[string]: [Function, {|[string]: string|}]|};
  HMR_BUNDLE_ID: string;
  root: ParcelRequire;
}
interface ParcelModule {
  hot: {|
    data: mixed,
    accept(cb: (Function) => void): void,
    dispose(cb: (mixed) => void): void,
    // accept(deps: Array<string> | string, cb: (Function) => void): void,
    // decline(): void,
    _acceptCallbacks: Array<(Function) => void>,
    _disposeCallbacks: Array<(mixed) => void>,
  |};
}
interface ExtensionContext {
  runtime: {|
    reload(): void,
    getURL(url: string): string;
    getManifest(): {manifest_version: number, ...};
  |};
}
declare var module: {bundle: ParcelRequire, ...};
declare var HMR_HOST: string;
declare var HMR_PORT: string;
declare var HMR_SERVER_PORT: string;
declare var HMR_ENV_HASH: string;
declare var HMR_SECURE: boolean;
declare var HMR_USE_SSE: boolean;
declare var chrome: ExtensionContext;
declare var browser: ExtensionContext;
declare var __parcel__import__: (string) => Promise<void>;
declare var __parcel__importScripts__: (string) => Promise<void>;
declare var globalThis: typeof self;
declare var ServiceWorkerGlobalScope: Object;
*/ var OVERLAY_ID = '__parcel__error__overlay__';
var OldModule = module.bundle.Module;
function Module(moduleName) {
    OldModule.call(this, moduleName);
    this.hot = {
        data: module.bundle.hotData[moduleName],
        _acceptCallbacks: [],
        _disposeCallbacks: [],
        accept: function(fn) {
            this._acceptCallbacks.push(fn || function() {});
        },
        dispose: function(fn) {
            this._disposeCallbacks.push(fn);
        }
    };
    module.bundle.hotData[moduleName] = undefined;
}
module.bundle.Module = Module;
module.bundle.hotData = {};
var checkedAssets /*: {|[string]: boolean|} */ , disposedAssets /*: {|[string]: boolean|} */ , assetsToDispose /*: Array<[ParcelRequire, string]> */ , assetsToAccept /*: Array<[ParcelRequire, string]> */ , bundleNotFound = false;
function getHostname() {
    return HMR_HOST || (typeof location !== 'undefined' && location.protocol.indexOf('http') === 0 ? location.hostname : 'localhost');
}
function getPort() {
    return HMR_PORT || (typeof location !== 'undefined' ? location.port : HMR_SERVER_PORT);
}
// eslint-disable-next-line no-redeclare
let WebSocket = globalThis.WebSocket;
if (!WebSocket && typeof module.bundle.root === 'function') try {
    // eslint-disable-next-line no-global-assign
    WebSocket = module.bundle.root('ws');
} catch  {
// ignore.
}
var hostname = getHostname();
var port = getPort();
var protocol = HMR_SECURE || typeof location !== 'undefined' && location.protocol === 'https:' && ![
    'localhost',
    '127.0.0.1',
    '0.0.0.0'
].includes(hostname) ? 'wss' : 'ws';
// eslint-disable-next-line no-redeclare
var parent = module.bundle.parent;
if (!parent || !parent.isParcelRequire) {
    // Web extension context
    var extCtx = typeof browser === 'undefined' ? typeof chrome === 'undefined' ? null : chrome : browser;
    // Safari doesn't support sourceURL in error stacks.
    // eval may also be disabled via CSP, so do a quick check.
    var supportsSourceURL = false;
    try {
        (0, eval)('throw new Error("test"); //# sourceURL=test.js');
    } catch (err) {
        supportsSourceURL = err.stack.includes('test.js');
    }
    var ws;
    if (HMR_USE_SSE) ws = new EventSource('/__parcel_hmr');
    else try {
        // If we're running in the dev server's node runner, listen for messages on the parent port.
        let { workerData, parentPort } = module.bundle.root('node:worker_threads') /*: any*/ ;
        if (workerData !== null && workerData !== void 0 && workerData.__parcel) {
            parentPort.on('message', async (message)=>{
                try {
                    await handleMessage(message);
                    parentPort.postMessage('updated');
                } catch  {
                    parentPort.postMessage('restart');
                }
            });
            // After the bundle has finished running, notify the dev server that the HMR update is complete.
            queueMicrotask(()=>parentPort.postMessage('ready'));
        }
    } catch  {
        if (typeof WebSocket !== 'undefined') try {
            ws = new WebSocket(protocol + '://' + hostname + (port ? ':' + port : '') + '/');
        } catch (err) {
            // Ignore cloudflare workers error.
            if (err.message && !err.message.includes('Disallowed operation called within global scope')) console.error(err.message);
        }
    }
    if (ws) {
        // $FlowFixMe
        ws.onmessage = async function(event /*: {data: string, ...} */ ) {
            var data /*: HMRMessage */  = JSON.parse(event.data);
            await handleMessage(data);
        };
        if (ws instanceof WebSocket) {
            ws.onerror = function(e) {
                if (e.message) console.error(e.message);
            };
            ws.onclose = function() {
                console.warn("[parcel] \uD83D\uDEA8 Connection to the HMR server was lost");
            };
        }
    }
}
async function handleMessage(data /*: HMRMessage */ ) {
    checkedAssets = {} /*: {|[string]: boolean|} */ ;
    disposedAssets = {} /*: {|[string]: boolean|} */ ;
    assetsToAccept = [];
    assetsToDispose = [];
    bundleNotFound = false;
    if (data.type === 'reload') fullReload();
    else if (data.type === 'update') {
        // Remove error overlay if there is one
        if (typeof document !== 'undefined') removeErrorOverlay();
        let assets = data.assets;
        // Handle HMR Update
        let handled = assets.every((asset)=>{
            return asset.type === 'css' || asset.type === 'js' && hmrAcceptCheck(module.bundle.root, asset.id, asset.depsByBundle);
        });
        // Dispatch a custom event in case a bundle was not found. This might mean
        // an asset on the server changed and we should reload the page. This event
        // gives the client an opportunity to refresh without losing state
        // (e.g. via React Server Components). If e.preventDefault() is not called,
        // we will trigger a full page reload.
        if (handled && bundleNotFound && assets.some((a)=>a.envHash !== HMR_ENV_HASH) && typeof window !== 'undefined' && typeof CustomEvent !== 'undefined') handled = !window.dispatchEvent(new CustomEvent('parcelhmrreload', {
            cancelable: true
        }));
        if (handled) {
            console.clear();
            // Dispatch custom event so other runtimes (e.g React Refresh) are aware.
            if (typeof window !== 'undefined' && typeof CustomEvent !== 'undefined') window.dispatchEvent(new CustomEvent('parcelhmraccept'));
            await hmrApplyUpdates(assets);
            hmrDisposeQueue();
            // Run accept callbacks. This will also re-execute other disposed assets in topological order.
            let processedAssets = {};
            for(let i = 0; i < assetsToAccept.length; i++){
                let id = assetsToAccept[i][1];
                if (!processedAssets[id]) {
                    hmrAccept(assetsToAccept[i][0], id);
                    processedAssets[id] = true;
                }
            }
        } else fullReload();
    }
    if (data.type === 'error') {
        // Log parcel errors to console
        for (let ansiDiagnostic of data.diagnostics.ansi){
            let stack = ansiDiagnostic.codeframe ? ansiDiagnostic.codeframe : ansiDiagnostic.stack;
            console.error("\uD83D\uDEA8 [parcel]: " + ansiDiagnostic.message + '\n' + stack + '\n\n' + ansiDiagnostic.hints.join('\n'));
        }
        if (typeof document !== 'undefined') {
            // Render the fancy html overlay
            removeErrorOverlay();
            var overlay = createErrorOverlay(data.diagnostics.html);
            // $FlowFixMe
            document.body.appendChild(overlay);
        }
    }
}
function removeErrorOverlay() {
    var overlay = document.getElementById(OVERLAY_ID);
    if (overlay) {
        overlay.remove();
        console.log("[parcel] \u2728 Error resolved");
    }
}
function createErrorOverlay(diagnostics) {
    var overlay = document.createElement('div');
    overlay.id = OVERLAY_ID;
    let errorHTML = '<div style="background: black; opacity: 0.85; font-size: 16px; color: white; position: fixed; height: 100%; width: 100%; top: 0px; left: 0px; padding: 30px; font-family: Menlo, Consolas, monospace; z-index: 9999;">';
    for (let diagnostic of diagnostics){
        let stack = diagnostic.frames.length ? diagnostic.frames.reduce((p, frame)=>{
            return `${p}
<a href="${protocol === 'wss' ? 'https' : 'http'}://${hostname}:${port}/__parcel_launch_editor?file=${encodeURIComponent(frame.location)}" style="text-decoration: underline; color: #888" onclick="fetch(this.href); return false">${frame.location}</a>
${frame.code}`;
        }, '') : diagnostic.stack;
        errorHTML += `
      <div>
        <div style="font-size: 18px; font-weight: bold; margin-top: 20px;">
          \u{1F6A8} ${diagnostic.message}
        </div>
        <pre>${stack}</pre>
        <div>
          ${diagnostic.hints.map((hint)=>"<div>\uD83D\uDCA1 " + hint + '</div>').join('')}
        </div>
        ${diagnostic.documentation ? `<div>\u{1F4DD} <a style="color: violet" href="${diagnostic.documentation}" target="_blank">Learn more</a></div>` : ''}
      </div>
    `;
    }
    errorHTML += '</div>';
    overlay.innerHTML = errorHTML;
    return overlay;
}
function fullReload() {
    if (typeof location !== 'undefined' && 'reload' in location) location.reload();
    else if (typeof extCtx !== 'undefined' && extCtx && extCtx.runtime && extCtx.runtime.reload) extCtx.runtime.reload();
    else try {
        let { workerData, parentPort } = module.bundle.root('node:worker_threads') /*: any*/ ;
        if (workerData !== null && workerData !== void 0 && workerData.__parcel) parentPort.postMessage('restart');
    } catch (err) {
        console.error("[parcel] \u26A0\uFE0F An HMR update was not accepted. Please restart the process.");
    }
}
function getParents(bundle, id) /*: Array<[ParcelRequire, string]> */ {
    var modules = bundle.modules;
    if (!modules) return [];
    var parents = [];
    var k, d, dep;
    for(k in modules)for(d in modules[k][1]){
        dep = modules[k][1][d];
        if (dep === id || Array.isArray(dep) && dep[dep.length - 1] === id) parents.push([
            bundle,
            k
        ]);
    }
    if (bundle.parent) parents = parents.concat(getParents(bundle.parent, id));
    return parents;
}
function updateLink(link) {
    var href = link.getAttribute('href');
    if (!href) return;
    var newLink = link.cloneNode();
    newLink.onload = function() {
        if (link.parentNode !== null) // $FlowFixMe
        link.parentNode.removeChild(link);
    };
    newLink.setAttribute('href', // $FlowFixMe
    href.split('?')[0] + '?' + Date.now());
    // $FlowFixMe
    link.parentNode.insertBefore(newLink, link.nextSibling);
}
var cssTimeout = null;
function reloadCSS() {
    if (cssTimeout || typeof document === 'undefined') return;
    cssTimeout = setTimeout(function() {
        var links = document.querySelectorAll('link[rel="stylesheet"]');
        for(var i = 0; i < links.length; i++){
            // $FlowFixMe[incompatible-type]
            var href /*: string */  = links[i].getAttribute('href');
            var hostname = getHostname();
            var servedFromHMRServer = hostname === 'localhost' ? new RegExp('^(https?:\\/\\/(0.0.0.0|127.0.0.1)|localhost):' + getPort()).test(href) : href.indexOf(hostname + ':' + getPort());
            var absolute = /^https?:\/\//i.test(href) && href.indexOf(location.origin) !== 0 && !servedFromHMRServer;
            if (!absolute) updateLink(links[i]);
        }
        cssTimeout = null;
    }, 50);
}
function hmrDownload(asset) {
    if (asset.type === 'js') {
        if (typeof document !== 'undefined') {
            let script = document.createElement('script');
            script.src = asset.url + '?t=' + Date.now();
            if (asset.outputFormat === 'esmodule') script.type = 'module';
            return new Promise((resolve, reject)=>{
                var _document$head;
                script.onload = ()=>resolve(script);
                script.onerror = reject;
                (_document$head = document.head) === null || _document$head === void 0 || _document$head.appendChild(script);
            });
        } else if (typeof importScripts === 'function') {
            // Worker scripts
            if (asset.outputFormat === 'esmodule') return import(asset.url + '?t=' + Date.now());
            else return new Promise((resolve, reject)=>{
                try {
                    importScripts(asset.url + '?t=' + Date.now());
                    resolve();
                } catch (err) {
                    reject(err);
                }
            });
        }
    }
}
async function hmrApplyUpdates(assets) {
    global.parcelHotUpdate = Object.create(null);
    let scriptsToRemove;
    try {
        // If sourceURL comments aren't supported in eval, we need to load
        // the update from the dev server over HTTP so that stack traces
        // are correct in errors/logs. This is much slower than eval, so
        // we only do it if needed (currently just Safari).
        // https://bugs.webkit.org/show_bug.cgi?id=137297
        // This path is also taken if a CSP disallows eval.
        if (!supportsSourceURL) {
            let promises = assets.map((asset)=>{
                var _hmrDownload;
                return (_hmrDownload = hmrDownload(asset)) === null || _hmrDownload === void 0 ? void 0 : _hmrDownload.catch((err)=>{
                    // Web extension fix
                    if (extCtx && extCtx.runtime && extCtx.runtime.getManifest().manifest_version == 3 && typeof ServiceWorkerGlobalScope != 'undefined' && global instanceof ServiceWorkerGlobalScope) {
                        extCtx.runtime.reload();
                        return;
                    }
                    throw err;
                });
            });
            scriptsToRemove = await Promise.all(promises);
        }
        assets.forEach(function(asset) {
            hmrApply(module.bundle.root, asset);
        });
    } finally{
        delete global.parcelHotUpdate;
        if (scriptsToRemove) scriptsToRemove.forEach((script)=>{
            if (script) {
                var _document$head2;
                (_document$head2 = document.head) === null || _document$head2 === void 0 || _document$head2.removeChild(script);
            }
        });
    }
}
function hmrApply(bundle /*: ParcelRequire */ , asset /*:  HMRAsset */ ) {
    var modules = bundle.modules;
    if (!modules) return;
    if (asset.type === 'css') reloadCSS();
    else if (asset.type === 'js') {
        let deps = asset.depsByBundle[bundle.HMR_BUNDLE_ID];
        if (deps) {
            if (modules[asset.id]) {
                // Remove dependencies that are removed and will become orphaned.
                // This is necessary so that if the asset is added back again, the cache is gone, and we prevent a full page reload.
                let oldDeps = modules[asset.id][1];
                for(let dep in oldDeps)if (!deps[dep] || deps[dep] !== oldDeps[dep]) {
                    let id = oldDeps[dep];
                    let parents = getParents(module.bundle.root, id);
                    if (parents.length === 1) hmrDelete(module.bundle.root, id);
                }
            }
            if (supportsSourceURL) // Global eval. We would use `new Function` here but browser
            // support for source maps is better with eval.
            (0, eval)(asset.output);
            // $FlowFixMe
            let fn = global.parcelHotUpdate[asset.id];
            modules[asset.id] = [
                fn,
                deps
            ];
        }
        // Always traverse to the parent bundle, even if we already replaced the asset in this bundle.
        // This is required in case modules are duplicated. We need to ensure all instances have the updated code.
        if (bundle.parent) hmrApply(bundle.parent, asset);
    }
}
function hmrDelete(bundle, id) {
    let modules = bundle.modules;
    if (!modules) return;
    if (modules[id]) {
        // Collect dependencies that will become orphaned when this module is deleted.
        let deps = modules[id][1];
        let orphans = [];
        for(let dep in deps){
            let parents = getParents(module.bundle.root, deps[dep]);
            if (parents.length === 1) orphans.push(deps[dep]);
        }
        // Delete the module. This must be done before deleting dependencies in case of circular dependencies.
        delete modules[id];
        delete bundle.cache[id];
        // Now delete the orphans.
        orphans.forEach((id)=>{
            hmrDelete(module.bundle.root, id);
        });
    } else if (bundle.parent) hmrDelete(bundle.parent, id);
}
function hmrAcceptCheck(bundle /*: ParcelRequire */ , id /*: string */ , depsByBundle /*: ?{ [string]: { [string]: string } }*/ ) {
    checkedAssets = {};
    if (hmrAcceptCheckOne(bundle, id, depsByBundle)) return true;
    // Traverse parents breadth first. All possible ancestries must accept the HMR update, or we'll reload.
    let parents = getParents(module.bundle.root, id);
    let accepted = false;
    while(parents.length > 0){
        let v = parents.shift();
        let a = hmrAcceptCheckOne(v[0], v[1], null);
        if (a) // If this parent accepts, stop traversing upward, but still consider siblings.
        accepted = true;
        else if (a !== null) {
            // Otherwise, queue the parents in the next level upward.
            let p = getParents(module.bundle.root, v[1]);
            if (p.length === 0) {
                // If there are no parents, then we've reached an entry without accepting. Reload.
                accepted = false;
                break;
            }
            parents.push(...p);
        }
    }
    return accepted;
}
function hmrAcceptCheckOne(bundle /*: ParcelRequire */ , id /*: string */ , depsByBundle /*: ?{ [string]: { [string]: string } }*/ ) {
    var modules = bundle.modules;
    if (!modules) return;
    if (depsByBundle && !depsByBundle[bundle.HMR_BUNDLE_ID]) {
        // If we reached the root bundle without finding where the asset should go,
        // there's nothing to do. Mark as "accepted" so we don't reload the page.
        if (!bundle.parent) {
            bundleNotFound = true;
            return true;
        }
        return hmrAcceptCheckOne(bundle.parent, id, depsByBundle);
    }
    if (checkedAssets[id]) return null;
    checkedAssets[id] = true;
    var cached = bundle.cache[id];
    if (!cached) return true;
    assetsToDispose.push([
        bundle,
        id
    ]);
    if (cached && cached.hot && cached.hot._acceptCallbacks.length) {
        assetsToAccept.push([
            bundle,
            id
        ]);
        return true;
    }
    return false;
}
function hmrDisposeQueue() {
    // Dispose all old assets.
    for(let i = 0; i < assetsToDispose.length; i++){
        let id = assetsToDispose[i][1];
        if (!disposedAssets[id]) {
            hmrDispose(assetsToDispose[i][0], id);
            disposedAssets[id] = true;
        }
    }
    assetsToDispose = [];
}
function hmrDispose(bundle /*: ParcelRequire */ , id /*: string */ ) {
    var cached = bundle.cache[id];
    bundle.hotData[id] = {};
    if (cached && cached.hot) cached.hot.data = bundle.hotData[id];
    if (cached && cached.hot && cached.hot._disposeCallbacks.length) cached.hot._disposeCallbacks.forEach(function(cb) {
        cb(bundle.hotData[id]);
    });
    delete bundle.cache[id];
}
function hmrAccept(bundle /*: ParcelRequire */ , id /*: string */ ) {
    // Execute the module.
    bundle(id);
    // Run the accept callbacks in the new version of the module.
    var cached = bundle.cache[id];
    if (cached && cached.hot && cached.hot._acceptCallbacks.length) {
        let assetsToAlsoAccept = [];
        cached.hot._acceptCallbacks.forEach(function(cb) {
            let additionalAssets = cb(function() {
                return getParents(module.bundle.root, id);
            });
            if (Array.isArray(additionalAssets) && additionalAssets.length) assetsToAlsoAccept.push(...additionalAssets);
        });
        if (assetsToAlsoAccept.length) {
            let handled = assetsToAlsoAccept.every(function(a) {
                return hmrAcceptCheck(a[0], a[1]);
            });
            if (!handled) return fullReload();
            hmrDisposeQueue();
        }
    }
}

},{}],"2Hf8a":[function(require,module,exports,__globalThis) {
var _appJs = require("../app.js");
var _dataJs = require("../data.js");
var _favouriteJs = require("../modules/favourite.js");
var _relatedRecipesJs = require("../modules/related-recipes.js");
"use strict";
const initRecipePage = function() {
    // 1. Read the recipe ID from the URL
    const params = new URLSearchParams(window.location.search);
    // console.log(window.location.search);
    // 2. Convert the recipe ID into a number
    const recipeId = Number(params.get("id"));
    // 3. Find the matching recipe
    const recipe = (0, _dataJs.allRecipes).find(function(item) {
        return item.id === recipeId;
    });
    // 4. Check the result
    // console.log("Recipe ID:", recipeId);
    // console.log("Selected recipe:", recipe);
    /*console.log("Selected recipe Name:", recipe.name);
  console.log(`Selected recipe categories: ${recipe.categories}`); */ // 4. Get recipe detail container
    const recipeDetail = document.querySelector("#recipe-detail");
    if (!recipeDetail) return;
    // 5. Check whether recipe exists
    if (!recipe) {
        recipeDetail.innerHTML = `
    <section class="recipe-not-found">
      <div class="recipe-not-found__content">
        <span class="recipe-not-found__icon">\u{1F37D}\u{FE0F}</span>
        <span class="recipe-not-found__label">
          OOPS! SOMETHING IS MISSING
        </span>
        <h2>Recipe Not Found</h2>
        <p>
          We couldn't find the recipe you're looking for.
          It may have been removed or the link might be incorrect.
        </p>
        <a href="./index.html" class="recipe-not-found__btn">
          <span>\u{2190}</span> Back to Home
        </a>
      </div>
    </section>
  `;
        return;
    }
    const relatedRecipes = (0, _relatedRecipesJs.getRelatedRecipes)(recipe);
    // recipeDetail.innerHTML = `...`;
    /* Servings number increment Decrement */ const initServingsSelector = function(recipe) {
        const formatAmount = function(amount) {
            return Number(amount.toFixed(2));
        };
        // console.log(recipe);
        const decreaseButton = document.querySelector("#servings-decrease");
        const increaseButton = document.querySelector("#servings-increase");
        const servingsCount = document.querySelector("#servings-count");
        if (!decreaseButton || !increaseButton || !servingsCount) return;
        const originalServings = recipe.servings;
        let selectedServings = originalServings;
        const updateIngredientAmounts = function() {
            const ingredientAmounts = document.querySelectorAll(".ingredient-amount");
            ingredientAmounts.forEach(function(element, index) {
                const ingredient = recipe.ingredients[index];
                if (ingredient.amount === null) {
                    element.textContent = ingredient.unit;
                    return;
                }
                const adjustedAmount = formatAmount(ingredient.amount * (selectedServings / originalServings));
                element.textContent = `${adjustedAmount} ${ingredient.unit}`;
            });
        };
        decreaseButton.addEventListener("click", function() {
            if (selectedServings <= 1) return;
            selectedServings--;
            servingsCount.textContent = selectedServings;
            updateIngredientAmounts();
        });
        increaseButton.addEventListener("click", function() {
            selectedServings++;
            servingsCount.textContent = selectedServings;
            updateIngredientAmounts();
        });
    };
    // 6. Display recipe information
    recipeDetail.innerHTML = `
    <div class="container">
      <div class="recipe-detail__content">
          <div class="recipe-print-header">
            <p class="recipe-print-header__brand">SAVORLY</p>

            <h2 class="recipe-print-header__title">
              ${recipe.name}
            </h2>

            <p class="recipe-print-header__category">
              ${recipe.categories.join(" / ")}
            </p>

            <div class="recipe-print-header__divider"></div>
    </div>
        <div class="recipe-detail__image">
          <img
            src="${recipe.image}"
            alt="${recipe.imageAlt}"
          />
        </div>

        <div class="recipe-detail__info">

          <p class="recipe-detail__category">
            ${recipe.categories.join(" / ")}
          </p>

          <h1 class="recipe-detail__title">
            ${recipe.name}
          </h1>

          <p class="recipe-detail__description">
            ${recipe.description}
          </p>

          <div class="recipe-detail__actions">
              <button type="button" class="recipe-detail__favourite" id="recipe-favourite" aria-label="Add ${recipe.name} to favourites" aria-pressed="false">
                <span aria-hidden="true">\u{2661}</span>
                <span> Add to Favourites</span>
              </button>

              <button
                type="button"
                class="recipe-detail__print"
                id="print-recipe"
              >
                <span aria-hidden="true">\u{1F5A8}</span>
                Print Recipe
              </button>

              <button
                type="button"
                class="recipe-detail__share"
                id="share-recipe"
              >
                <span aria-hidden="true">\u{2197}</span>
                Share Recipe
              </button>
          </div>

          <div class="recipe-detail__meta">

            <div class="recipe-detail__meta-item">
              <span>Prep Time</span>
              <strong>${recipe.prepTime} min</strong>
            </div>

            <div class="recipe-detail__meta-item">
              <span>Cooking Time</span>
              <strong>${recipe.cookingTime} min</strong>
            </div>

            <div class="recipe-detail__servings-control">
              <span>Servings</span>

              <div class="servings-selector">
                <button type="button" id="servings-decrease" aria-label="Decrease servings">
                   \u{2212}
                </button>
                <strong id="servings-count">${recipe.servings}</strong>
                <button type="button" id="servings-increase" aria-label="Increase servings"> 
                    +
                </button>
              </div>
            </div>

            <div class="recipe-detail__meta-item">
              <span>Difficulty</span>
              <strong>${recipe.difficulty}</strong>
            </div>

          </div>

        </div>
      </div>

        <div class="recipe-detail__sections">

          <section class="recipe-detail__ingredients">
            <h2>Ingredients</h2>
            <div class="ingredient-progress">
              <div class="ingredient-progress__info">
                <span>Ingredients prepared</span>
                <span id="ingredient-progress-count">0 / 0</span>
              </div>

              <div class="ingredient-progress__track">
                <div
                  class="ingredient-progress__bar"
                  id="ingredient-progress-bar"
                ></div>
              </div>
            </div>
            <ul>
              ${recipe.ingredients.map(function(ingredient) {
        return `
                 <li>
                    <label class="ingredient-item">
                      <input type="checkbox" />
                      <span class="ingredient-item__name">
                        ${ingredient.name}
                      </span>
                      <strong class="ingredient-amount">
                      ${ingredient.amount !== null ? `${ingredient.amount} ${ingredient.unit}` : ingredient.unit}
                    </strong>
                    </label>
                  </li>
                `;
    }).join("")}
            </ul>
          </section>

          
          <section class="recipe-detail__instructions">
            <h2>Cooking Instructions</h2>

            <!-- Cooking Progress -->
            <div class="recipe-detail__steps-progress">
              <div class="steps-progress__info">
                <span>Cooking Progress</span>
                <strong id="steps-progress-count">
                  0 / ${recipe.instructions.length}
                </strong>
              </div>

              <div class="steps-progress__track">
                <div
                  class="steps-progress__bar"
                  id="steps-progress-bar"
                ></div>
              </div>
            </div>

            <!-- Cooking Steps -->
            <ol>
              ${recipe.instructions.map(function(instruction, index) {
        return `
                    <li class="cooking-step">
                      <label class="cooking-step__label">
                        <input type="checkbox" class="cooking-step__checkbox" />

                        <div class="cooking-step__content">
                         <div class="cooking-step__heading">
                            <span class="recipe-detail__step">
                              Step ${index + 1}
                            </span>

                            <span class="cooking-step__completed">
                              Completed
                            </span>
                          </div>
                          <p>${instruction}</p>
                        </div>
                      </label>
                    </li>
                  `;
    }).join("")}
            </ol>
          </section>

        </div>
      
        <!-- RELATED RECIPES  -->
      
        <section class="related-recipes">
          <div class="related-recipes__header">
            <span class="related-recipes__eyebrow">
              MORE TO EXPLORE
            </span>

            <h2>You Might Also Like</h2>

            <p>Discover more delicious recipes in the same category.</p>
          </div>

          <div class="related-recipes__slider">
        ${(0, _relatedRecipesJs.renderRelatedRecipes)(relatedRecipes, recipe)}
          </div>
        </section>

    </div>
  `;
    initServingsSelector(recipe);
    // Initialize single recipe favourite button
    const favouriteButton = document.querySelector("#recipe-favourite");
    (0, _favouriteJs.initSingleRecipeFavourite)(favouriteButton, recipeId, recipe.name);
    // Initialize Print Recipe button
    const printButton = document.querySelector("#print-recipe");
    if (printButton) printButton.addEventListener("click", function() {
        window.print();
    });
    // Initialize Share Recipe button using Browser's Web Share API
    const shareButton = document.querySelector("#share-recipe");
    if (shareButton) shareButton.addEventListener("click", async function() {
        const recipeURL = window.location.href;
        const shareData = {
            title: `${recipe.name} | Savorly`,
            text: `Check out this delicious ${recipe.name} recipe on Savorly!`,
            url: recipeURL
        };
        try {
            // Use the native sharing menu if supported
            if (navigator.share) await navigator.share(shareData);
            else {
                // Otherwise, copy the recipe link
                await navigator.clipboard.writeText(recipeURL);
                (0, _favouriteJs.showFavouriteToast)("Recipe link copied to clipboard!");
            }
        } catch (error) {
            // Ignore cancellation of the native share menu
            if (error.name === "AbortError") return;
            console.error("Unable to share recipe:", error);
            (0, _favouriteJs.showFavouriteToast)("Unable to share this recipe. Please try again.");
        }
    });
    return recipeId;
};
// Wait until shared layout is ready
(0, _appJs.appReady).then(function() {
    const recipeId = initRecipePage();
    if (!recipeId) return;
    initIngredientProgress(recipeId);
    initCookingProgress(recipeId);
});
/* checkbox progress bar */ const initIngredientProgress = function(recipeId) {
    const checkboxes = document.querySelectorAll(".ingredient-item input[type='checkbox']");
    const progressCount = document.querySelector("#ingredient-progress-count");
    const progressBar = document.querySelector("#ingredient-progress-bar");
    const storageKey = `savorly-ingredients-${recipeId}`;
    // console.log(storageKey);
    const updateProgress = function() {
        const totalIngredients = checkboxes.length;
        const checkedIngredients = document.querySelectorAll(".ingredient-item input[type='checkbox']:checked").length;
        const percentage = totalIngredients ? checkedIngredients / totalIngredients * 100 : 0;
        progressCount.textContent = `${checkedIngredients} / ${totalIngredients}`;
        progressBar.style.width = `${percentage}%`;
    };
    // 1. Get previously saved ingredient progress
    const savedIngredients = JSON.parse(localStorage.getItem(storageKey));
    // 2. Restore checkbox states
    if (savedIngredients) checkboxes.forEach(function(checkbox, index) {
        checkbox.checked = savedIngredients[index] ?? false;
    });
    // 3. Listen for checkbox changes
    checkboxes.forEach(function(checkbox) {
        checkbox.addEventListener("change", function() {
            updateProgress();
            const checkedIngredients = Array.from(checkboxes).map(function(checkbox) {
                return checkbox.checked;
            });
            localStorage.setItem(storageKey, JSON.stringify(checkedIngredients));
        });
    });
    // 4. Update progress after restoring saved states
    updateProgress();
};
/* Cooking steps progress bar */ const initCookingProgress = function(recipeId) {
    const checkboxes = document.querySelectorAll(".cooking-step__checkbox");
    const progressCount = document.querySelector("#steps-progress-count");
    const progressBar = document.querySelector("#steps-progress-bar");
    const storageKey = `savorly-cooking-${recipeId}`;
    // console.log(storageKey);
    if (!progressCount || !progressBar) return;
    const updateProgress = function() {
        const totalSteps = checkboxes.length;
        const completedSteps = document.querySelectorAll(".cooking-step__checkbox:checked").length;
        const percentage = totalSteps ? completedSteps / totalSteps * 100 : 0;
        progressCount.textContent = `${completedSteps} / ${totalSteps}`;
        progressBar.style.width = `${percentage}%`;
    };
    // Restore previously saved cooking progress
    const savedSteps = JSON.parse(localStorage.getItem(storageKey));
    if (savedSteps) checkboxes.forEach(function(checkbox, index) {
        checkbox.checked = savedSteps[index] ?? false;
    });
    // Save cooking progress whenever a checkbox changes
    checkboxes.forEach(function(checkbox) {
        checkbox.addEventListener("change", function() {
            updateProgress();
            const completedSteps = Array.from(checkboxes).map(function(checkbox) {
                return checkbox.checked;
            });
            localStorage.setItem(storageKey, JSON.stringify(completedSteps));
        });
    });
    // Update progress after restoring saved states
    updateProgress();
};

},{"../app.js":"9f5IL","../data.js":"a4kWt","../modules/favourite.js":"8GbyN","../modules/related-recipes.js":"cHc0K"}],"cHc0K":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "getRelatedRecipes", ()=>getRelatedRecipes);
parcelHelpers.export(exports, "renderRelatedRecipes", ()=>renderRelatedRecipes);
var _dataJs = require("../data.js");
const getRelatedRecipes = function(currentRecipe) {
    return (0, _dataJs.allRecipes).filter(function(recipe) {
        // Exclude the currently opened recipe
        if (recipe.id === currentRecipe.id) return false;
        // Check whether both recipes share a category
        return recipe.categories.some(function(category) {
            return currentRecipe.categories.includes(category);
        });
    });
};
const renderRelatedRecipes = function(recipes, currentRecipe) {
    if (!recipes.length) return `
      <div class="related-recipes__empty">
        <p>No related recipes found at the moment.</p>
        <a href="./index.html#recipes">Explore all recipes</a>
      </div>
    `;
    // Get all categories of the current recipe
    const categories = currentRecipe.categories;
    // Convert categories into a comma-separated URL parameter
    const categoryURL = `./search.html?categories=${encodeURIComponent(categories.join(","))}`;
    return `
    ${recipes.slice(0, 3).map(function(recipe) {
        return `
          <article class="related-recipe-card">
            <a href="./recipe.html?id=${recipe.id}"
               class="related-recipe-card__link">

              <div class="related-recipe-card__image">
                <img
                  src="${recipe.image}"
                  alt="${recipe.imageAlt}"
                  loading="lazy"
                  width="400"
                  height="300"
                >
              </div>

              <div class="related-recipe-card__content">
                <span class="related-recipe-card__category">
                  ${recipe.categories.join(" / ")}
                </span>

                <h3 class="related-recipe-card__title">
                  ${recipe.name}
                </h3>

                <span class="related-recipe-card__time">
                  ${recipe.cookingTime} min
                </span>
              </div>
            </a>
          </article>
        `;
    }).join("")}

    <div class="related-recipes__view-all">
      <a href="${categoryURL}">
        Explore All Recipes \u{2192}
      </a>
    </div>
  `;
};

},{"../data.js":"a4kWt","@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}]},["1JIR0","2Hf8a"], "2Hf8a", "parcelRequire18c4", {})

//# sourceMappingURL=recipe.64659d4f.js.map
