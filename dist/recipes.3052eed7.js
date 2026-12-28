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
  function $parcel$resolve(url) {  url = importMap[url] || url;  return import.meta.resolve(distDir + url);}newRequire.resolve = $parcel$resolve;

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
})({"i4syP":[function(require,module,exports,__globalThis) {
var global = arguments[3];
var HMR_HOST = null;
var HMR_PORT = null;
var HMR_SERVER_PORT = 1234;
var HMR_SECURE = false;
var HMR_ENV_HASH = "439701173a9199ea";
var HMR_USE_SSE = false;
module.bundle.HMR_BUNDLE_ID = "496e5bc13052eed7";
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

},{}],"9f5IL":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "appReady", ()=>appReady);
var _layoutJs = require("./core/layout.js");
var _headerJs = require("./core/header.js");
var _footerJs = require("./core/footer.js");
var _logoutJs = require("./modules/logout.js");
"use strict";
const initApp = async function() {
    // 1. Load shared HTML components
    await (0, _layoutJs.initLayout)();
    // 2. Initialize shared header features
    (0, _headerJs.initHeader)();
    (0, _logoutJs.initAuthUI)();
    // 3. Initialize shared footer features
    (0, _footerJs.initBackToTop)();
};
const appReady = initApp();

},{"./core/layout.js":"7gHlP","./core/header.js":"4c3ju","./core/footer.js":"ejlv1","./modules/logout.js":"5Oonv","@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"7gHlP":[function(require,module,exports,__globalThis) {
/* Fetch and insert shared header and footer */ var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "initLayout", ()=>initLayout);
"use strict";
// Load shared HTML components
const loadComponent = async function(containerId, filePath) {
    const container = document.querySelector(containerId);
    // console.log(container);
    if (!container) return;
    try {
        const response = await fetch(filePath);
        // console.log(response);
        if (!response.ok) throw new Error(`Could not load ${filePath}`);
        const html = await response.text();
        // console.log(html);
        container.innerHTML = html;
    } catch (error) {
        console.error("Component loading failed:", error);
    }
};
// Load header and footer
const initLayout = async function() {
    await Promise.all([
        loadComponent("#header-container", new URL(require("19890c3e2a722fb8"))),
        loadComponent("#footer-container", new URL(require("d916b8f268f7dc85")))
    ]);
// console.log(import.meta.url);
};

},{"19890c3e2a722fb8":"bBPO7","d916b8f268f7dc85":"72HZ9","@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"bBPO7":[function(require,module,exports,__globalThis) {
module.exports = module.bundle.resolve("header.0319643d.txt") + "?" + Date.now();

},{}],"72HZ9":[function(require,module,exports,__globalThis) {
module.exports = module.bundle.resolve("footer.4e64e855.txt") + "?" + Date.now();

},{}],"jnFvT":[function(require,module,exports,__globalThis) {
exports.interopDefault = function(a) {
    return a && a.__esModule ? a : {
        default: a
    };
};
exports.defineInteropFlag = function(a) {
    Object.defineProperty(a, '__esModule', {
        value: true
    });
};
exports.exportAll = function(source, dest) {
    Object.keys(source).forEach(function(key) {
        if (key === 'default' || key === '__esModule' || Object.prototype.hasOwnProperty.call(dest, key)) return;
        Object.defineProperty(dest, key, {
            enumerable: true,
            get: function() {
                return source[key];
            }
        });
    });
    return dest;
};
exports.export = function(dest, destName, get) {
    Object.defineProperty(dest, destName, {
        enumerable: true,
        get: get
    });
};

},{}],"4c3ju":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "initHeader", ()=>initHeader);
var _navigationJs = require("../modules/navigation.js");
var _headerSearchJs = require("../modules/header-search.js");
var _stickyHeaderJs = require("../modules/sticky-header.js");
var _favouriteJs = require("../modules/favourite.js");
var _readingProgressJs = require("../modules/reading-progress.js");
"use strict";
const initHeader = function() {
    (0, _navigationJs.initMobileNav)();
    (0, _headerSearchJs.initHeaderSearch)();
    (0, _stickyHeaderJs.initStickyHeader)();
    (0, _readingProgressJs.initReadingProgress)();
    (0, _favouriteJs.updateFavouriteCount)();
};

},{"../modules/navigation.js":"ki0pR","../modules/header-search.js":"3F9I4","../modules/sticky-header.js":"aS7mR","../modules/favourite.js":"8GbyN","../modules/reading-progress.js":"Gvi24","@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"ki0pR":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "initMobileNav", ()=>initMobileNav);
"use strict";
const initMobileNav = function() {
    const menuToggle = document.querySelector(".header__menu-toggle");
    const navigation = document.querySelector(".header__nav");
    // Check whether the required elements exist
    if (!menuToggle || !navigation) return;
    const closeMenu = function(returnFocus = false) {
        navigation.classList.remove("header__nav--open");
        menuToggle.classList.remove("header__menu-toggle--active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
        document.body.classList.remove("menu-open");
        if (returnFocus) menuToggle.focus();
    };
    // Toggle menu
    // Toggle menu
    menuToggle.addEventListener("click", function() {
        const isOpen = navigation.classList.toggle("header__nav--open");
        menuToggle.classList.toggle("header__menu-toggle--active", isOpen);
        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
        document.body.classList.toggle("menu-open", isOpen);
    });
    // Close menu after clicking a navigation link
    navigation.addEventListener("click", function(e) {
        if (e.target.closest("a")) closeMenu(true);
    });
    // Close menu with Escape key
    document.addEventListener("keydown", function(e) {
        if (e.key === "Escape" && navigation.classList.contains("header__nav--open")) closeMenu(true);
    });
    // Close menu when clicking outside
    document.addEventListener("click", function(e) {
        if (navigation.classList.contains("header__nav--open") && !navigation.contains(e.target) && !menuToggle.contains(e.target)) closeMenu();
    });
};

},{"@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"3F9I4":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "initHeaderSearch", ()=>initHeaderSearch);
"use strict";
const initHeaderSearch = function() {
    const searchToggle = document.querySelector(".header__search-toggle");
    const searchPanel = document.querySelector(".header__search-panel");
    const headerSearchInput = document.querySelector("#header-search-input");
    if (!searchToggle || !searchPanel || !headerSearchInput) return;
    const toggleSearch = function() {
        // searchPanel.hidden = true;
        const isOpen = searchPanel.hidden;
        // console.log(isOpen);
        searchPanel.hidden = !isOpen;
        searchToggle.setAttribute("aria-expanded", isOpen);
        if (isOpen) headerSearchInput.focus();
    };
    searchToggle.addEventListener("click", toggleSearch);
    const closeSearch = function() {
        searchPanel.hidden = true;
        searchToggle.setAttribute("aria-expanded", "false");
    };
    document.addEventListener("keydown", function(e) {
        // console.log(e);
        // console.log(e.key);
        if (e.key === "Escape" && !searchPanel.hidden) {
            closeSearch();
            searchToggle.focus();
        }
    });
    document.addEventListener("click", function(e) {
        // console.log(searchPanel.hidden);
        if (!searchPanel.hidden && !searchPanel.contains(e.target) && !searchToggle.contains(e.target)) closeSearch();
    });
};

},{"@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"aS7mR":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "initStickyHeader", ()=>initStickyHeader);
"use strict";
const initStickyHeader = function() {
    const header = document.querySelector(".header");
    if (!header) return;
    window.addEventListener("scroll", function() {
        header.classList.toggle("header--scrolled", window.scrollY > 50);
    });
};

},{"@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"8GbyN":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
// Step 5: Export the functions.
parcelHelpers.export(exports, "addFavourite", ()=>addFavourite);
parcelHelpers.export(exports, "removeFavourite", ()=>removeFavourite);
parcelHelpers.export(exports, "isFavourite", ()=>isFavourite);
parcelHelpers.export(exports, "initFavouriteButtons", ()=>initFavouriteButtons);
parcelHelpers.export(exports, "initSingleRecipeFavourite", ()=>initSingleRecipeFavourite);
parcelHelpers.export(exports, "updateFavouriteCount", ()=>updateFavouriteCount);
parcelHelpers.export(exports, "updateFavouritePreview", ()=>updateFavouritePreview);
parcelHelpers.export(exports, "favouriteIds", ()=>favouriteIds);
parcelHelpers.export(exports, "showFavouriteToast", ()=>showFavouriteToast);
var _dataJs = require("../data.js");
var _authJs = require("./auth.js");
"use strict";
// Create a storage key for the current user
const getStorageKey = function() {
    const currentUser = (0, _authJs.getCurrentUser)();
    if (!currentUser) return null;
    return `savorly-favourites-${currentUser.id}`;
};
// Create an empty array
let favouriteIds = [];
// Load favourites belonging to the current user
const loadFavourites = function() {
    const storageKey = getStorageKey();
    if (!storageKey) return [];
    const savedFavourites = localStorage.getItem(storageKey);
    if (!savedFavourites) return [];
    try {
        const parsedFavourites = JSON.parse(savedFavourites);
        return Array.isArray(parsedFavourites) ? parsedFavourites : [];
    } catch (error) {
        console.error("Could not load favourite recipes:", error);
        return [];
    }
};
// Load the current user's favourites
favouriteIds = loadFavourites();
// Store the toast timer
let toastTimer;
// Track containers that already have favourite click listeners
const initializedFavouriteContainers = new WeakSet();
// Show a favourite notification
const showFavouriteToast = function(message) {
    const toast = document.querySelector("#favourite-toast");
    if (!toast) return;
    // Display the message
    toast.textContent = message;
    // Make the toast visible
    toast.classList.add("is-visible");
    // Clear the previous timer, if one exists
    clearTimeout(toastTimer);
    // Hide the toast after 3 seconds
    toastTimer = setTimeout(function() {
        toast.classList.remove("is-visible");
    }, 2000);
};
// Get previously saved favourites
/* const savedFavourites = localStorage.getItem(STORAGE_KEY);

if (savedFavourites) {
  try {
    favouriteIds = JSON.parse(savedFavourites);

    // Make sure the saved data is an array
    if (!Array.isArray(favouriteIds)) {
      favouriteIds = [];
    }
  } catch (error) {
    console.error("Could not load favourite recipes:", error);
  }
} */ // STEP 2: Save favourites
const saveFavourites = function() {
    const storageKey = getStorageKey();
    if (!storageKey) return;
    localStorage.setItem(storageKey, JSON.stringify(favouriteIds));
};
// STEP 3: Add a favourite
const addFavourite = function(recipeId) {
    if (!favouriteIds.includes(recipeId)) {
        favouriteIds.push(recipeId);
        saveFavourites();
    }
};
// STEP 4: Remove a favourite
const removeFavourite = function(recipeId) {
    favouriteIds = favouriteIds.filter(function(id) {
        return id !== recipeId;
    });
    saveFavourites();
};
// Check whether a recipe is already a favourite
const isFavourite = function(recipeId) {
    return favouriteIds.includes(recipeId);
};
// header favourite count
const updateFavouriteCount = function() {
    const countElement = document.querySelector("#header-favourites-count");
    if (!countElement) return;
    countElement.textContent = favouriteIds.length;
    // Update the dropdown preview too
    updateFavouritePreview();
};
// Update header favourite preview
const updateFavouritePreview = function() {
    const previewContainer = document.querySelector("#header-favourites-list");
    const previewCount = document.querySelector("#favourites-preview-count");
    if (!previewContainer || !previewCount) return;
    // Get the latest three favourite recipes
    const latestFavourites = favouriteIds.slice(-3).reverse();
    // Update saved count
    previewCount.textContent = `${favouriteIds.length} saved`;
    // Show empty state
    if (latestFavourites.length === 0) {
        previewContainer.innerHTML = `
      <p class="header__favourites-empty">
        Your recipe box is waiting!
      </p>
    `;
        return;
    }
    // Find recipe details and display them
    const favouriteRecipes = latestFavourites.map(function(id) {
        return (0, _dataJs.allRecipes).find(function(recipe) {
            return recipe.id === id;
        });
    }).filter(Boolean);
    previewContainer.innerHTML = favouriteRecipes.map(function(recipe) {
        return `
        <div class="header__favourite-item">
          <img
            src="${recipe.image}"
            alt="${recipe.imageAlt}"
            width="60"
            height="60"
          >

          <div class="header__favourite-info">
            <h4>${recipe.name}</h4>
            <span>${recipe.categories.join(",")}</span>
          </div>
        </div>
      `;
    }).join("");
};
// Initialize favourite buttons inside a recipe container
const initFavouriteButtons = function(container, onChange) {
    if (!container) return;
    // Prevent attaching duplicate click listeners
    if (initializedFavouriteContainers.has(container)) return;
    // Remember this container
    initializedFavouriteContainers.add(container);
    container.addEventListener("click", function(e) {
        const favouriteButton = e.target.closest(".recipe-card__favourite");
        if (!favouriteButton) return;
        const recipeId = Number(favouriteButton.dataset.recipeId);
        // Require login before saving a favourite
        if (!(0, _authJs.getCurrentUser)()) {
            window.location.href = "./login.html";
            return;
        }
        const currentlyFavourite = isFavourite(recipeId);
        // Toggle favourite status
        if (currentlyFavourite) removeFavourite(recipeId);
        else addFavourite(recipeId);
        updateFavouriteCount();
        const nowFavourite = !currentlyFavourite;
        // Update the heart button
        favouriteButton.setAttribute("aria-pressed", nowFavourite);
        favouriteButton.classList.toggle("is-favourite", nowFavourite);
        favouriteButton.querySelector("span").textContent = nowFavourite ? "\u2665" : "\u2661";
        // Update the accessible label
        const recipeName = favouriteButton.closest(".recipe-card").querySelector(".recipe-card__title").textContent.trim();
        // Show notification
        showFavouriteToast(nowFavourite ? `${recipeName} added to favourites!` : `${recipeName} removed from favourites.`);
        favouriteButton.setAttribute("aria-label", nowFavourite ? `Remove ${recipeName} from favourites` : `Add ${recipeName} to favourites`);
        // Notify the page that the favourite status changed
        if (onChange) onChange(recipeId, nowFavourite, favouriteButton);
    });
};
// Initialize favourite button on single recipe page
const initSingleRecipeFavourite = function(button, recipeId, recipeName) {
    if (!(0, _authJs.getCurrentUser)()) {
        window.location.href = "./login.html";
        return;
    }
    if (!button) return;
    // Check whether this recipe is already saved
    const updateButton = function() {
        const favourite = isFavourite(recipeId);
        button.classList.toggle("is-favourite", favourite);
        button.setAttribute("aria-pressed", favourite);
        button.setAttribute("aria-label", favourite ? `Remove ${recipeName} from favourites` : `Add ${recipeName} to favourites`);
        button.querySelector("span").textContent = favourite ? "\u2665" : "\u2661";
    };
    // Set the correct initial button state
    updateButton();
    // Handle button clicks
    button.addEventListener("click", function() {
        const currentlyFavourite = isFavourite(recipeId);
        if (currentlyFavourite) removeFavourite(recipeId);
        else addFavourite(recipeId);
        // Update header favourite count and preview
        updateFavouriteCount();
        // Update the button appearance
        updateButton();
        // Show notification
        showFavouriteToast(currentlyFavourite ? `${recipeName} removed from favourites.` : `${recipeName} added to favourites!`);
    });
};

},{"../data.js":"a4kWt","@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT","./auth.js":"1gDcz"}],"a4kWt":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "allRecipes", ()=>allRecipes);
var _creamyGarlicMushroomPastaJpg = require("url:../images/recipes/creamy-garlic-mushroom-pasta.jpg");
var _creamyGarlicMushroomPastaJpgDefault = parcelHelpers.interopDefault(_creamyGarlicMushroomPastaJpg);
var _freshAvocadoToastJpg = require("url:../images/recipes/fresh-avocado-toast.jpg");
var _freshAvocadoToastJpgDefault = parcelHelpers.interopDefault(_freshAvocadoToastJpg);
var _roastedVegetableBowlJpg = require("url:../images/recipes/roasted-vegetable-bowl.jpg");
var _roastedVegetableBowlJpgDefault = parcelHelpers.interopDefault(_roastedVegetableBowlJpg);
var _vegetableSandwichJpg = require("url:../images/recipes/vegetable-sandwich.jpg");
var _vegetableSandwichJpgDefault = parcelHelpers.interopDefault(_vegetableSandwichJpg);
var _greekYogurtJpg = require("url:../images/recipes/greek-yogurt.jpg");
var _greekYogurtJpgDefault = parcelHelpers.interopDefault(_greekYogurtJpg);
var _margheritaPizzaJpg = require("url:../images/recipes/margherita-pizza.jpg");
var _margheritaPizzaJpgDefault = parcelHelpers.interopDefault(_margheritaPizzaJpg);
var _creamyTomatoSoupJpg = require("url:../images/recipes/creamy-tomato-soup.jpg");
var _creamyTomatoSoupJpgDefault = parcelHelpers.interopDefault(_creamyTomatoSoupJpg);
var _paneerButterMasalaJpg = require("url:../images/recipes/paneer-butter-masala.jpg");
var _paneerButterMasalaJpgDefault = parcelHelpers.interopDefault(_paneerButterMasalaJpg);
var _chocolateBrowniesJpg = require("url:../images/recipes/chocolate-brownies.jpg");
var _chocolateBrowniesJpgDefault = parcelHelpers.interopDefault(_chocolateBrowniesJpg);
var _mangoSmoothieJpg = require("url:../images/recipes/mango-smoothie.jpg");
var _mangoSmoothieJpgDefault = parcelHelpers.interopDefault(_mangoSmoothieJpg);
var _vegetableFriedRiceJpg = require("url:../images/recipes/vegetable-fried-rice.jpg");
var _vegetableFriedRiceJpgDefault = parcelHelpers.interopDefault(_vegetableFriedRiceJpg);
var _classicPancakesJpg = require("url:../images/recipes/classic-pancakes.jpg");
var _classicPancakesJpgDefault = parcelHelpers.interopDefault(_classicPancakesJpg);
var _greekSaladJpg = require("url:../images/recipes/greek-salad.jpg");
var _greekSaladJpgDefault = parcelHelpers.interopDefault(_greekSaladJpg);
var _garlicButterNoodlesJpg = require("url:../images/recipes/garlic-butter-noodles.jpg");
var _garlicButterNoodlesJpgDefault = parcelHelpers.interopDefault(_garlicButterNoodlesJpg);
var _chickpeaBuddhaBowlJpg = require("url:../images/recipes/chickpea-buddha-bowl.jpg");
var _chickpeaBuddhaBowlJpgDefault = parcelHelpers.interopDefault(_chickpeaBuddhaBowlJpg);
var _strawberryCheesecakeJpg = require("url:../images/recipes/strawberry-cheesecake.jpg");
var _strawberryCheesecakeJpgDefault = parcelHelpers.interopDefault(_strawberryCheesecakeJpg);
var _masalaDosaJpg = require("url:../images/recipes/masala-dosa.jpg");
var _masalaDosaJpgDefault = parcelHelpers.interopDefault(_masalaDosaJpg);
var _lemonHerbGrilledChickenJpg = require("url:../images/recipes/lemon-herb-grilled-chicken.jpg");
var _lemonHerbGrilledChickenJpgDefault = parcelHelpers.interopDefault(_lemonHerbGrilledChickenJpg);
var _bananaOatCookiesJpg = require("url:../images/recipes/banana-oat-cookies.jpg");
var _bananaOatCookiesJpgDefault = parcelHelpers.interopDefault(_bananaOatCookiesJpg);
var _creamyMushroomRisottoJpg = require("url:../images/recipes/creamy-mushroom-risotto.jpg");
var _creamyMushroomRisottoJpgDefault = parcelHelpers.interopDefault(_creamyMushroomRisottoJpg);
"use strict";
const allRecipes = [
    {
        id: 1,
        name: "Creamy Garlic Mushroom Pasta",
        categories: [
            "Dinner",
            "Vegetarian"
        ],
        cookingTime: 25,
        prepTime: 10,
        difficulty: "Easy",
        servings: 2,
        description: "A comforting pasta tossed in a creamy garlic mushroom sauce.",
        image: (0, _creamyGarlicMushroomPastaJpgDefault.default),
        imageAlt: "Creamy garlic mushroom pasta",
        ingredients: [
            {
                name: "Pasta",
                amount: 200,
                unit: "g"
            },
            {
                name: "Mushrooms",
                amount: 150,
                unit: "g"
            },
            {
                name: "Garlic",
                amount: 3,
                unit: "cloves"
            },
            {
                name: "Fresh cream",
                amount: 0.5,
                unit: "cup"
            },
            {
                name: "Butter",
                amount: 1,
                unit: "tbsp"
            },
            {
                name: "Parmesan cheese",
                amount: 2,
                unit: "tbsp"
            }
        ],
        instructions: [
            "Cook pasta according to package instructions.",
            "Heat butter in a pan and saut\xe9 garlic.",
            "Add sliced mushrooms and cook until soft.",
            "Pour in fresh cream and stir gently.",
            "Add cooked pasta and mix well.",
            "Finish with parmesan cheese and serve."
        ]
    },
    {
        id: 2,
        name: "Fresh Avocado Toast",
        categories: [
            "Breakfast",
            "Healthy",
            "Quick & Easy"
        ],
        cookingTime: 10,
        prepTime: 5,
        difficulty: "Easy",
        servings: 2,
        description: "Crispy toast topped with creamy avocado and fresh seasoning.",
        image: (0, _freshAvocadoToastJpgDefault.default),
        imageAlt: "Fresh avocado toast",
        ingredients: [
            {
                name: "Bread slices",
                amount: 2,
                unit: "slices"
            },
            {
                name: "Ripe avocado",
                amount: 1,
                unit: "piece"
            },
            {
                name: "Lemon juice",
                amount: 1,
                unit: "tsp"
            },
            {
                name: "Black pepper",
                amount: null,
                unit: "To taste"
            },
            {
                name: "Salt",
                amount: null,
                unit: "To taste"
            }
        ],
        instructions: [
            "Toast the bread slices until golden.",
            "Cut the avocado and remove its seed.",
            "Mash the avocado with lemon juice.",
            "Season with salt and black pepper.",
            "Spread the mixture over the toast and serve."
        ]
    },
    {
        id: 3,
        name: "Roasted Vegetable Bowl",
        categories: [
            "Lunch",
            "Healthy",
            "Vegetarian"
        ],
        cookingTime: 30,
        prepTime: 10,
        difficulty: "Easy",
        servings: 2,
        description: "A colourful bowl of roasted vegetables with simple seasoning.",
        image: (0, _roastedVegetableBowlJpgDefault.default),
        imageAlt: "Roasted vegetables served in a healthy bowl",
        ingredients: [
            {
                name: "Broccoli",
                amount: 1,
                unit: "cup"
            },
            {
                name: "Carrot",
                amount: 1,
                unit: "piece"
            },
            {
                name: "Capsicum",
                amount: 1,
                unit: "piece"
            },
            {
                name: "Zucchini",
                amount: 0.5,
                unit: "piece"
            },
            {
                name: "Olive oil",
                amount: 1,
                unit: "tbsp"
            },
            {
                name: "Salt and pepper",
                amount: null,
                unit: "To taste"
            }
        ],
        instructions: [
            "Preheat the oven to 200\xb0C.",
            "Wash and chop all vegetables.",
            "Place vegetables on a baking tray.",
            "Drizzle with olive oil and season.",
            "Roast until tender and lightly golden.",
            "Serve warm in a bowl."
        ]
    },
    {
        id: 4,
        name: "Vegetable Sandwich",
        categories: [
            "Breakfast",
            "Lunch",
            "Quick & Easy",
            "Vegetarian"
        ],
        cookingTime: 15,
        prepTime: 10,
        difficulty: "Easy",
        servings: 2,
        description: "A quick sandwich filled with crunchy vegetables and creamy spread.",
        image: (0, _vegetableSandwichJpgDefault.default),
        imageAlt: "Fresh vegetable sandwich",
        ingredients: [
            {
                name: "Bread slices",
                amount: 4,
                unit: "slices"
            },
            {
                name: "Cucumber",
                amount: 0.5,
                unit: "piece"
            },
            {
                name: "Tomato",
                amount: 1,
                unit: "piece"
            },
            {
                name: "Onion",
                amount: 0.5,
                unit: "piece"
            },
            {
                name: "Butter",
                amount: 1,
                unit: "tbsp"
            },
            {
                name: "Green chutney",
                amount: 2,
                unit: "tbsp"
            }
        ],
        instructions: [
            "Wash and slice the vegetables.",
            "Spread butter and green chutney on the bread.",
            "Arrange cucumber, tomato, and onion slices.",
            "Season lightly with salt and pepper.",
            "Close the sandwich and toast if desired.",
            "Cut and serve."
        ]
    },
    {
        id: 5,
        name: "Greek Yogurt",
        categories: [
            "Breakfast",
            "Healthy",
            "Quick & Easy"
        ],
        cookingTime: 5,
        prepTime: 5,
        difficulty: "Easy",
        servings: 3,
        description: "Creamy Greek yogurt served with fresh fruit and crunchy toppings.",
        image: (0, _greekYogurtJpgDefault.default),
        imageAlt: "Greek yogurt with fresh toppings",
        ingredients: [
            {
                name: "Greek yogurt",
                amount: 1,
                unit: "cup"
            },
            {
                name: "Honey",
                amount: 1,
                unit: "tbsp"
            },
            {
                name: "Strawberries",
                amount: 4,
                unit: "pieces"
            },
            {
                name: "Banana",
                amount: 0.5,
                unit: "piece"
            },
            {
                name: "Almonds",
                amount: 1,
                unit: "tbsp"
            }
        ],
        instructions: [
            "Add Greek yogurt to a serving bowl.",
            "Wash and slice the strawberries.",
            "Slice the banana.",
            "Arrange fruit over the yogurt.",
            "Drizzle with honey and add almonds.",
            "Serve immediately."
        ]
    },
    {
        id: 6,
        name: "Classic Margherita Pizza",
        categories: [
            "Lunch",
            "Dinner",
            "Vegetarian"
        ],
        cookingTime: 30,
        prepTime: 15,
        difficulty: "Medium",
        servings: 2,
        description: "A classic Italian pizza topped with fresh tomatoes, mozzarella, and basil.",
        image: (0, _margheritaPizzaJpgDefault.default),
        imageAlt: "Margherita pizza with tomato, mozzarella, and basil",
        ingredients: [
            {
                name: "Pizza base",
                amount: 1,
                unit: "piece"
            },
            {
                name: "Tomato sauce",
                amount: 0.5,
                unit: "cup"
            },
            {
                name: "Mozzarella cheese",
                amount: 100,
                unit: "g"
            },
            {
                name: "Fresh basil",
                amount: 6,
                unit: "leaves"
            },
            {
                name: "Olive oil",
                amount: 1,
                unit: "tbsp"
            }
        ],
        instructions: [
            "Preheat the oven to 220\xb0C.",
            "Spread tomato sauce over the pizza base.",
            "Add mozzarella cheese and fresh basil.",
            "Drizzle with olive oil.",
            "Bake until the crust is golden and cheese has melted."
        ]
    },
    {
        id: 7,
        name: "Creamy Tomato Soup",
        categories: [
            "Soups"
        ],
        cookingTime: 25,
        prepTime: 10,
        difficulty: "Easy",
        servings: 2,
        description: "A comforting tomato soup with a smooth, creamy texture.",
        image: (0, _creamyTomatoSoupJpgDefault.default),
        imageAlt: "Creamy tomato soup in a bowl",
        ingredients: [
            {
                name: "Tomatoes",
                amount: 4,
                unit: "medium pieces"
            },
            {
                name: "Onion",
                amount: 1,
                unit: "small piece"
            },
            {
                name: "Garlic",
                amount: 2,
                unit: "cloves"
            },
            {
                name: "Vegetable stock",
                amount: 1,
                unit: "cup"
            },
            {
                name: "Fresh cream",
                amount: 2,
                unit: "tbsp"
            },
            {
                name: "Salt and pepper",
                amount: null,
                unit: "To taste"
            }
        ],
        instructions: [
            "Chop the tomatoes and onion.",
            "Saut\xe9 onion and garlic until soft.",
            "Add tomatoes and vegetable stock.",
            "Simmer until the tomatoes become soft.",
            "Blend until smooth and stir in fresh cream.",
            "Season and serve warm."
        ]
    },
    {
        id: 8,
        name: "Paneer Butter Masala",
        categories: [
            "Lunch",
            "Dinner",
            "Vegetarian"
        ],
        cookingTime: 35,
        prepTime: 15,
        difficulty: "Medium",
        servings: 2,
        description: "Soft paneer cubes simmered in a rich tomato and butter gravy.",
        image: (0, _paneerButterMasalaJpgDefault.default),
        imageAlt: "Paneer butter masala in a serving bowl",
        ingredients: [
            {
                name: "Paneer",
                amount: 200,
                unit: "g"
            },
            {
                name: "Tomatoes",
                amount: 3,
                unit: "medium pieces"
            },
            {
                name: "Onion",
                amount: 1,
                unit: "medium piece"
            },
            {
                name: "Butter",
                amount: 2,
                unit: "tbsp"
            },
            {
                name: "Fresh cream",
                amount: 2,
                unit: "tbsp"
            },
            {
                name: "Garam masala",
                amount: 0.5,
                unit: "tsp"
            },
            {
                name: "Ginger garlic paste",
                amount: 1,
                unit: "tsp"
            }
        ],
        instructions: [
            "Cut paneer into medium-sized cubes.",
            "Saut\xe9 onion, tomatoes, and ginger garlic paste.",
            "Cook until soft, then blend into a smooth gravy.",
            "Heat butter in a pan and add the gravy.",
            "Add spices, paneer, and a little water.",
            "Simmer for 5\u20137 minutes and finish with cream."
        ]
    },
    {
        id: 9,
        name: "Chocolate Brownies",
        categories: [
            "Dessert"
        ],
        cookingTime: 30,
        prepTime: 15,
        difficulty: "Easy",
        servings: 4,
        description: "Rich chocolate brownies with a soft centre and a slightly crisp top.",
        image: (0, _chocolateBrowniesJpgDefault.default),
        imageAlt: "Chocolate brownies cut into squares",
        ingredients: [
            {
                name: "Dark chocolate",
                amount: 100,
                unit: "g"
            },
            {
                name: "Butter",
                amount: 80,
                unit: "g"
            },
            {
                name: "Sugar",
                amount: 0.5,
                unit: "cup"
            },
            {
                name: "All-purpose flour",
                amount: 0.5,
                unit: "cup"
            },
            {
                name: "Eggs",
                amount: 2,
                unit: "pieces"
            },
            {
                name: "Cocoa powder",
                amount: 2,
                unit: "tbsp"
            }
        ],
        instructions: [
            "Preheat the oven to 180\xb0C.",
            "Melt chocolate and butter together.",
            "Whisk eggs and sugar in a separate bowl.",
            "Combine the chocolate mixture with the eggs.",
            "Fold in flour and cocoa powder.",
            "Pour into a lined baking tin and bake until set.",
            "Cool before cutting into squares."
        ]
    },
    {
        id: 10,
        name: "Mango Smoothie",
        categories: [
            "Breakfast",
            "Drinks",
            "Healthy",
            "Quick & Easy"
        ],
        cookingTime: 5,
        prepTime: 5,
        difficulty: "Easy",
        servings: 2,
        description: "A refreshing tropical smoothie made with ripe mango and yogurt.",
        image: (0, _mangoSmoothieJpgDefault.default),
        imageAlt: "Fresh mango smoothie in glasses",
        ingredients: [
            {
                name: "Ripe mango",
                amount: 1,
                unit: "large"
            },
            {
                name: "Yogurt",
                amount: 1,
                unit: "cup"
            },
            {
                name: "Milk",
                amount: 0.5,
                unit: "cup"
            },
            {
                name: "Honey",
                amount: 1,
                unit: "tbsp"
            },
            {
                name: "Ice cubes",
                amount: 4,
                unit: "pieces"
            }
        ],
        instructions: [
            "Peel and chop the mango.",
            "Add mango, yogurt, milk, and honey to a blender.",
            "Add ice cubes.",
            "Blend until smooth.",
            "Pour into glasses and serve chilled."
        ]
    },
    {
        id: 11,
        name: "Vegetable Fried Rice",
        categories: [
            "Lunch",
            "Dinner",
            "Quick & Easy",
            "Vegetarian"
        ],
        cookingTime: 20,
        prepTime: 10,
        difficulty: "Easy",
        servings: 2,
        description: "A quick fried rice with colourful vegetables and savoury seasoning.",
        image: (0, _vegetableFriedRiceJpgDefault.default),
        imageAlt: "Vegetable fried rice with colourful vegetables",
        ingredients: [
            {
                name: "Cooked rice",
                amount: 2,
                unit: "cups"
            },
            {
                name: "Carrot",
                amount: 1,
                unit: "small piece"
            },
            {
                name: "Capsicum",
                amount: 0.5,
                unit: "piece"
            },
            {
                name: "Spring onion",
                amount: 2,
                unit: "tbsp"
            },
            {
                name: "Soy sauce",
                amount: 1,
                unit: "tbsp"
            },
            {
                name: "Oil",
                amount: 1,
                unit: "tbsp"
            }
        ],
        instructions: [
            "Chop all vegetables into small pieces.",
            "Heat oil in a wok or large pan.",
            "Stir-fry the vegetables until slightly tender.",
            "Add cooked rice and mix well.",
            "Add soy sauce and spring onion.",
            "Stir-fry for another 2\u20133 minutes and serve."
        ]
    },
    {
        id: 12,
        name: "Classic Pancakes",
        categories: [
            "Breakfast",
            "Quick & Easy"
        ],
        cookingTime: 15,
        prepTime: 10,
        difficulty: "Easy",
        servings: 2,
        description: "Fluffy homemade pancakes perfect for a relaxed breakfast.",
        image: (0, _classicPancakesJpgDefault.default),
        imageAlt: "Stack of fluffy pancakes with syrup",
        ingredients: [
            {
                name: "All-purpose flour",
                amount: 1,
                unit: "cup"
            },
            {
                name: "Milk",
                amount: 0.75,
                unit: "cup"
            },
            {
                name: "Egg",
                amount: 1,
                unit: "piece"
            },
            {
                name: "Sugar",
                amount: 2,
                unit: "tbsp"
            },
            {
                name: "Baking powder",
                amount: 1,
                unit: "tsp"
            },
            {
                name: "Butter",
                amount: 1,
                unit: "tbsp"
            }
        ],
        instructions: [
            "Mix flour, sugar, and baking powder.",
            "Whisk milk and egg in another bowl.",
            "Combine wet and dry ingredients.",
            "Heat a lightly buttered pan.",
            "Pour in batter and cook until bubbles appear.",
            "Flip and cook the other side until golden."
        ]
    },
    {
        id: 13,
        name: "Greek Salad",
        categories: [
            "Lunch",
            "Healthy",
            "Vegetarian"
        ],
        cookingTime: 10,
        prepTime: 10,
        difficulty: "Easy",
        servings: 2,
        description: "A fresh Mediterranean salad with cucumber, tomatoes, olives, and feta.",
        image: (0, _greekSaladJpgDefault.default),
        imageAlt: "Greek salad with cucumber, tomatoes, olives, and feta",
        ingredients: [
            {
                name: "Cucumber",
                amount: 1,
                unit: "piece"
            },
            {
                name: "Tomatoes",
                amount: 2,
                unit: "pieces"
            },
            {
                name: "Red onion",
                amount: 0.5,
                unit: "piece"
            },
            {
                name: "Feta cheese",
                amount: 50,
                unit: "g"
            },
            {
                name: "Olives",
                amount: 8,
                unit: "pieces"
            },
            {
                name: "Olive oil",
                amount: 1,
                unit: "tbsp"
            }
        ],
        instructions: [
            "Wash and chop the vegetables.",
            "Add cucumber, tomatoes, and onion to a bowl.",
            "Add olives and crumbled feta cheese.",
            "Drizzle with olive oil.",
            "Toss gently and serve fresh."
        ]
    },
    {
        id: 14,
        name: "Garlic Butter Noodles",
        categories: [
            "Lunch",
            "Dinner",
            "Quick & Easy",
            "Vegetarian"
        ],
        cookingTime: 15,
        prepTime: 5,
        difficulty: "Easy",
        servings: 2,
        description: "Simple noodles tossed in fragrant garlic butter and herbs.",
        image: (0, _garlicButterNoodlesJpgDefault.default),
        imageAlt: "Garlic butter noodles garnished with herbs",
        ingredients: [
            {
                name: "Noodles",
                amount: 200,
                unit: "g"
            },
            {
                name: "Butter",
                amount: 2,
                unit: "tbsp"
            },
            {
                name: "Garlic",
                amount: 4,
                unit: "cloves"
            },
            {
                name: "Chilli flakes",
                amount: 0.5,
                unit: "tsp"
            },
            {
                name: "Parsley",
                amount: 1,
                unit: "tbsp"
            },
            {
                name: "Salt",
                amount: null,
                unit: "To taste"
            }
        ],
        instructions: [
            "Cook noodles according to the package instructions.",
            "Melt butter in a pan.",
            "Add chopped garlic and cook until fragrant.",
            "Add chilli flakes and cooked noodles.",
            "Toss well and season with salt.",
            "Garnish with parsley and serve."
        ]
    },
    {
        id: 15,
        name: "Chickpea Buddha Bowl",
        categories: [
            "Lunch",
            "Healthy",
            "Vegetarian"
        ],
        cookingTime: 25,
        prepTime: 10,
        difficulty: "Easy",
        servings: 2,
        description: "A nourishing bowl with chickpeas, grains, and fresh vegetables.",
        image: (0, _chickpeaBuddhaBowlJpgDefault.default),
        imageAlt: "Healthy chickpea buddha bowl with vegetables",
        ingredients: [
            {
                name: "Cooked chickpeas",
                amount: 1,
                unit: "cup"
            },
            {
                name: "Cooked quinoa",
                amount: 1,
                unit: "cup"
            },
            {
                name: "Cucumber",
                amount: 0.5,
                unit: "piece"
            },
            {
                name: "Carrot",
                amount: 1,
                unit: "piece"
            },
            {
                name: "Lemon juice",
                amount: 1,
                unit: "tbsp"
            },
            {
                name: "Olive oil",
                amount: 1,
                unit: "tbsp"
            }
        ],
        instructions: [
            "Prepare the quinoa according to its package instructions.",
            "Drain and rinse the chickpeas.",
            "Chop cucumber and grate the carrot.",
            "Divide quinoa between serving bowls.",
            "Add chickpeas and vegetables.",
            "Dress with lemon juice and olive oil."
        ]
    },
    {
        id: 16,
        name: "Strawberry Cheesecake",
        categories: [
            "Dessert"
        ],
        cookingTime: 60,
        prepTime: 20,
        difficulty: "Medium",
        servings: 6,
        description: "A creamy cheesecake topped with a bright strawberry layer.",
        image: (0, _strawberryCheesecakeJpgDefault.default),
        imageAlt: "Strawberry cheesecake topped with fresh strawberries",
        ingredients: [
            {
                name: "Cream cheese",
                amount: 250,
                unit: "g"
            },
            {
                name: "Digestive biscuits",
                amount: 150,
                unit: "g"
            },
            {
                name: "Butter",
                amount: 60,
                unit: "g"
            },
            {
                name: "Sugar",
                amount: 0.5,
                unit: "cup"
            },
            {
                name: "Fresh strawberries",
                amount: 1,
                unit: "cup"
            },
            {
                name: "Fresh cream",
                amount: 0.5,
                unit: "cup"
            }
        ],
        instructions: [
            "Crush biscuits and mix with melted butter.",
            "Press the mixture into a cake tin to form the base.",
            "Beat cream cheese and sugar until smooth.",
            "Fold in fresh cream and spread over the base.",
            "Chill until firm.",
            "Top with sliced strawberries before serving."
        ]
    },
    {
        id: 17,
        name: "Masala Dosa",
        categories: [
            "Breakfast",
            "Vegetarian"
        ],
        cookingTime: 25,
        prepTime: 10,
        difficulty: "Medium",
        servings: 2,
        description: "Crispy dosa filled with a spiced potato and onion mixture.",
        image: (0, _masalaDosaJpgDefault.default),
        imageAlt: "Masala dosa served with chutney and sambar",
        ingredients: [
            {
                name: "Dosa batter",
                amount: 2,
                unit: "cups"
            },
            {
                name: "Potatoes",
                amount: 2,
                unit: "medium pieces"
            },
            {
                name: "Onion",
                amount: 1,
                unit: "piece"
            },
            {
                name: "Mustard seeds",
                amount: 0.5,
                unit: "tsp"
            },
            {
                name: "Turmeric",
                amount: 0.25,
                unit: "tsp"
            },
            {
                name: "Oil",
                amount: 1,
                unit: "tbsp"
            }
        ],
        instructions: [
            "Boil and mash the potatoes.",
            "Saut\xe9 mustard seeds and sliced onion in oil.",
            "Add turmeric and mashed potatoes.",
            "Spread dosa batter thinly on a hot pan.",
            "Cook until crisp, then add potato filling.",
            "Fold and serve with chutney."
        ]
    },
    {
        id: 18,
        name: "Lemon Herb Grilled Chicken",
        categories: [
            "Lunch",
            "Dinner",
            "Healthy"
        ],
        cookingTime: 25,
        prepTime: 15,
        difficulty: "Medium",
        servings: 2,
        description: "Juicy chicken marinated with lemon, garlic, and aromatic herbs.",
        image: (0, _lemonHerbGrilledChickenJpgDefault.default),
        imageAlt: "Grilled chicken with lemon and fresh herbs",
        ingredients: [
            {
                name: "Chicken breast",
                amount: 2,
                unit: "pieces"
            },
            {
                name: "Lemon juice",
                amount: 2,
                unit: "tbsp"
            },
            {
                name: "Garlic",
                amount: 2,
                unit: "cloves"
            },
            {
                name: "Olive oil",
                amount: 1,
                unit: "tbsp"
            },
            {
                name: "Mixed herbs",
                amount: 1,
                unit: "tsp"
            },
            {
                name: "Salt and pepper",
                amount: null,
                unit: "To taste"
            }
        ],
        instructions: [
            "Mix lemon juice, garlic, olive oil, and herbs.",
            "Coat the chicken with the marinade.",
            "Rest in the refrigerator for at least 15 minutes.",
            "Heat a grill pan over medium heat.",
            "Cook chicken until fully cooked through.",
            "Rest briefly before slicing and serving."
        ]
    },
    {
        id: 19,
        name: "Banana Oat Cookies",
        categories: [
            "Dessert",
            "Snacks",
            "Healthy"
        ],
        cookingTime: 15,
        prepTime: 10,
        difficulty: "Easy",
        servings: 8,
        description: "Easy homemade cookies made with ripe bananas and rolled oats.",
        image: (0, _bananaOatCookiesJpgDefault.default),
        imageAlt: "Homemade banana oat cookies",
        ingredients: [
            {
                name: "Ripe bananas",
                amount: 2,
                unit: "pieces"
            },
            {
                name: "Rolled oats",
                amount: 1,
                unit: "cup"
            },
            {
                name: "Cinnamon",
                amount: 0.5,
                unit: "tsp"
            },
            {
                name: "Chocolate chips",
                amount: 2,
                unit: "tbsp"
            },
            {
                name: "Vanilla extract",
                amount: 0.5,
                unit: "tsp"
            }
        ],
        instructions: [
            "Preheat the oven to 180\xb0C.",
            "Mash the bananas in a mixing bowl.",
            "Mix in oats, cinnamon, and vanilla.",
            "Fold in chocolate chips.",
            "Spoon small portions onto a lined baking tray.",
            "Bake until lightly golden and allow to cool."
        ]
    },
    {
        id: 20,
        name: "Creamy Mushroom Risotto",
        categories: [
            "Lunch",
            "Dinner",
            "Vegetarian"
        ],
        cookingTime: 35,
        prepTime: 10,
        difficulty: "Medium",
        servings: 2,
        description: "A comforting Italian rice dish with mushrooms and parmesan.",
        image: (0, _creamyMushroomRisottoJpgDefault.default),
        imageAlt: "Creamy mushroom risotto topped with parmesan",
        ingredients: [
            {
                name: "Arborio rice",
                amount: 1,
                unit: "cup"
            },
            {
                name: "Mushrooms",
                amount: 150,
                unit: "g"
            },
            {
                name: "Vegetable stock",
                amount: 3,
                unit: "cups"
            },
            {
                name: "Onion",
                amount: 1,
                unit: "small piece"
            },
            {
                name: "Parmesan cheese",
                amount: 0.25,
                unit: "cup"
            },
            {
                name: "Butter",
                amount: 1,
                unit: "tbsp"
            }
        ],
        instructions: [
            "Warm the vegetable stock in a saucepan.",
            "Saut\xe9 onion and mushrooms in butter.",
            "Add Arborio rice and stir for one minute.",
            "Add warm stock gradually, stirring often.",
            "Continue until the rice is creamy and tender.",
            "Stir in parmesan and serve warm."
        ]
    }
];

},{"url:../images/recipes/creamy-garlic-mushroom-pasta.jpg":"2DrQb","url:../images/recipes/fresh-avocado-toast.jpg":"4Vru4","url:../images/recipes/roasted-vegetable-bowl.jpg":"18CUY","url:../images/recipes/vegetable-sandwich.jpg":"fq37p","url:../images/recipes/greek-yogurt.jpg":"ej88s","url:../images/recipes/margherita-pizza.jpg":"2LqCC","url:../images/recipes/creamy-tomato-soup.jpg":"2Q8T3","url:../images/recipes/paneer-butter-masala.jpg":"1Bi0W","url:../images/recipes/chocolate-brownies.jpg":"2eQPg","url:../images/recipes/mango-smoothie.jpg":"fx5Me","url:../images/recipes/vegetable-fried-rice.jpg":"52q3O","url:../images/recipes/classic-pancakes.jpg":"3t4b9","url:../images/recipes/greek-salad.jpg":"kE3LG","url:../images/recipes/garlic-butter-noodles.jpg":"kZk03","url:../images/recipes/chickpea-buddha-bowl.jpg":"1dqUW","url:../images/recipes/strawberry-cheesecake.jpg":"cFq2w","url:../images/recipes/masala-dosa.jpg":"8QLm6","url:../images/recipes/lemon-herb-grilled-chicken.jpg":"bE4M6","url:../images/recipes/banana-oat-cookies.jpg":"fS7vw","url:../images/recipes/creamy-mushroom-risotto.jpg":"doun7","@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"2DrQb":[function(require,module,exports,__globalThis) {
module.exports = module.bundle.resolve("creamy-garlic-mushroom-pasta.f59fe961.jpg") + "?" + Date.now();

},{}],"4Vru4":[function(require,module,exports,__globalThis) {
module.exports = module.bundle.resolve("fresh-avocado-toast.97fbb337.jpg") + "?" + Date.now();

},{}],"18CUY":[function(require,module,exports,__globalThis) {
module.exports = module.bundle.resolve("roasted-vegetable-bowl.9104e7b0.jpg") + "?" + Date.now();

},{}],"fq37p":[function(require,module,exports,__globalThis) {
module.exports = module.bundle.resolve("vegetable-sandwich.5a09fb5a.jpg") + "?" + Date.now();

},{}],"ej88s":[function(require,module,exports,__globalThis) {
module.exports = module.bundle.resolve("greek-yogurt.c4a0aa4e.jpg") + "?" + Date.now();

},{}],"2LqCC":[function(require,module,exports,__globalThis) {
module.exports = module.bundle.resolve("margherita-pizza.1acb9187.jpg") + "?" + Date.now();

},{}],"2Q8T3":[function(require,module,exports,__globalThis) {
module.exports = module.bundle.resolve("creamy-tomato-soup.fdef5d08.jpg") + "?" + Date.now();

},{}],"1Bi0W":[function(require,module,exports,__globalThis) {
module.exports = module.bundle.resolve("paneer-butter-masala.bac211a7.jpg") + "?" + Date.now();

},{}],"2eQPg":[function(require,module,exports,__globalThis) {
module.exports = module.bundle.resolve("chocolate-brownies.aa662ce8.jpg") + "?" + Date.now();

},{}],"fx5Me":[function(require,module,exports,__globalThis) {
module.exports = module.bundle.resolve("mango-smoothie.a788accf.jpg") + "?" + Date.now();

},{}],"52q3O":[function(require,module,exports,__globalThis) {
module.exports = module.bundle.resolve("vegetable-fried-rice.e3e5d448.jpg") + "?" + Date.now();

},{}],"3t4b9":[function(require,module,exports,__globalThis) {
module.exports = module.bundle.resolve("classic-pancakes.0c232cdc.jpg") + "?" + Date.now();

},{}],"kE3LG":[function(require,module,exports,__globalThis) {
module.exports = module.bundle.resolve("greek-salad.e475c549.jpg") + "?" + Date.now();

},{}],"kZk03":[function(require,module,exports,__globalThis) {
module.exports = module.bundle.resolve("garlic-butter-noodles.47b6554b.jpg") + "?" + Date.now();

},{}],"1dqUW":[function(require,module,exports,__globalThis) {
module.exports = module.bundle.resolve("chickpea-buddha-bowl.8f010867.jpg") + "?" + Date.now();

},{}],"cFq2w":[function(require,module,exports,__globalThis) {
module.exports = module.bundle.resolve("strawberry-cheesecake.5c12e507.jpg") + "?" + Date.now();

},{}],"8QLm6":[function(require,module,exports,__globalThis) {
module.exports = module.bundle.resolve("masala-dosa.99a5bd44.jpg") + "?" + Date.now();

},{}],"bE4M6":[function(require,module,exports,__globalThis) {
module.exports = module.bundle.resolve("lemon-herb-grilled-chicken.b85a2fb6.jpg") + "?" + Date.now();

},{}],"fS7vw":[function(require,module,exports,__globalThis) {
module.exports = module.bundle.resolve("banana-oat-cookies.ac75a54a.jpg") + "?" + Date.now();

},{}],"doun7":[function(require,module,exports,__globalThis) {
module.exports = module.bundle.resolve("creamy-mushroom-risotto.35c76906.jpg") + "?" + Date.now();

},{}],"1gDcz":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
// 7. Export functions
parcelHelpers.export(exports, "login", ()=>login);
parcelHelpers.export(exports, "logout", ()=>logout);
parcelHelpers.export(exports, "getCurrentUser", ()=>getCurrentUser);
parcelHelpers.export(exports, "isLoggedIn", ()=>isLoggedIn);
"use strict";
// 1. Predefined demo users
const users = [
    {
        id: 1,
        name: "Alexa",
        email: "alexa@savorly.com",
        password: "alexa123"
    },
    {
        id: 2,
        name: "Siri",
        email: "siri@savorly.com",
        password: "siri123"
    }
];
// 2. LocalStorage key
const STORAGE_KEY = "savorly_current_user";
// 3. Login function
const login = function(email, password) {
    const user = users.find(function(user) {
        return user.email.toLowerCase() === email.trim().toLowerCase() && user.password === password;
    });
    if (!user) return {
        success: false,
        message: "Invalid email or password."
    };
    // Store user information without the password
    const loggedInUser = {
        id: user.id,
        name: user.name,
        email: user.email
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(loggedInUser));
    return {
        success: true,
        user: loggedInUser
    };
};
// 4. Get currently logged-in user
const getCurrentUser = function() {
    const userData = localStorage.getItem(STORAGE_KEY);
    // console.log(userData);
    if (!userData) return null;
    try {
        return JSON.parse(userData);
    } catch (error) {
        localStorage.removeItem(STORAGE_KEY);
        return null;
    }
};
// 5. Check login status
const isLoggedIn = function() {
    return getCurrentUser() !== null;
};
// 6. Logout function
const logout = function() {
    localStorage.removeItem(STORAGE_KEY);
};

},{"@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"Gvi24":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "initReadingProgress", ()=>initReadingProgress);
"use strict";
const initReadingProgress = function() {
    const progressContainer = document.querySelector("#reading-progress");
    const progressBar = document.querySelector("#reading-progress-bar");
    // Stop if the progress bar elements don't exist
    if (!progressContainer || !progressBar) return;
    let ticking = false;
    const updateProgress = function() {
        // Avoid scheduling multiple animation frames
        if (ticking) return;
        window.requestAnimationFrame(function() {
            // Calculate the total scrollable page height
            const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
            // Calculate how far the user has scrolled (between 0 and 1)
            const progress = scrollableHeight > 0 ? Math.min(window.scrollY / scrollableHeight, 1) : 0;
            // Update the visual progress bar
            progressBar.style.transform = `scaleX(${progress})`;
            // Update the accessible progress value
            progressContainer.setAttribute("aria-valuenow", String(Math.round(progress * 100)));
            ticking = false;
        });
        ticking = true;
    };
    // Update progress while scrolling
    window.addEventListener("scroll", updateProgress, {
        passive: true
    });
    // Recalculate when the browser window is resized
    window.addEventListener("resize", updateProgress);
    // Set the initial progress
    updateProgress();
};

},{"@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"ejlv1":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "initBackToTop", ()=>initBackToTop);
"use strict";
const initBackToTop = function() {
    const backToTop = document.querySelector(".back-to-top");
    if (!backToTop) return;
    // Update button visibility
    const updateVisibility = function() {
        backToTop.hidden = window.scrollY <= 400;
    };
    // Set initial visibility
    updateVisibility();
    // Update visibility while scrolling
    window.addEventListener("scroll", updateVisibility, {
        passive: true
    });
    // Scroll to top when clicked
    backToTop.addEventListener("click", function() {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
};

},{"@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"5Oonv":[function(require,module,exports,__globalThis) {
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "initAuthUI", ()=>initAuthUI);
var _authJs = require("./auth.js");
"use strict";
const initAuthUI = function() {
    // 1. Select header account elements
    const loginLink = document.querySelector("#header-login");
    const accountLink = document.querySelector("#header-my-account");
    const logoutButton = document.querySelector("#header-logout");
    // 2. Stop if the account elements are not available
    if (!loginLink || !accountLink || !logoutButton) return;
    // 3. Check the current login session
    const currentUser = (0, _authJs.getCurrentUser)();
    console.log(currentUser);
    // 4. Show the correct header options
    if (currentUser) {
        loginLink.hidden = true;
        accountLink.hidden = false;
        logoutButton.hidden = false;
    } else {
        loginLink.hidden = false;
        accountLink.hidden = true;
        logoutButton.hidden = true;
    }
    // 5. Handle Logout
    logoutButton.addEventListener("click", function() {
        (0, _authJs.logout)();
        window.location.href = "./login.html";
    });
};

},{"./auth.js":"1gDcz","@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}]},["i4syP","9f5IL"], "9f5IL", "parcelRequire18c4", {}, "./", "/")

//# sourceMappingURL=recipes.3052eed7.js.map
