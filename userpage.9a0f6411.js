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
})({"aNdOE":[function(require,module,exports,__globalThis) {
var global = arguments[3];
var HMR_HOST = null;
var HMR_PORT = null;
var HMR_SERVER_PORT = 1234;
var HMR_SECURE = false;
var HMR_ENV_HASH = "439701173a9199ea";
var HMR_USE_SSE = false;
module.bundle.HMR_BUNDLE_ID = "64f7410d9a0f6411";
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

},{}],"1noC9":[function(require,module,exports,__globalThis) {
// ============================================================================
// 1. ІМПОРТ ЗАЛЕЖНОСТЕЙ ТА БАЗОВИХ МОДУЛІВ
// ============================================================================
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
// ============================================================================
// 4. РОБОТА З БАЗОЮ ДАНИХ (FIRESTORE) ТА СПИСКАМИ
// ============================================================================
parcelHelpers.export(exports, "populateLanguageList", ()=>populateLanguageList);
parcelHelpers.export(exports, "populateAddLanguageList", ()=>populateAddLanguageList);
parcelHelpers.export(exports, "loadUserLanguages", ()=>loadUserLanguages);
parcelHelpers.export(exports, "saveLanguageToFirestore", ()=>saveLanguageToFirestore);
// ============================================================================
// 5. ФУНКЦІЇ РЕНДЕРИНГУ ДАНИХ (UI)
// ============================================================================
parcelHelpers.export(exports, "getFlagUrl", ()=>getFlagUrl);
parcelHelpers.export(exports, "renderUserLanguages", ()=>renderUserLanguages);
var _firebaseJs = require("./firebase.js");
var _auth = require("firebase/auth");
var _firestore = require("firebase/firestore");
var _headerJs = require("./header.js");
var _calendarJs = require("./calendar.js");
var _i18NJs = require("./i18n.js");
let editForm;
let userSection;
let editToggleBtn;
let cancelEditBtn;
let selectedAvatarURL = '';
let isRedirecting = false;
let currentUserLanguages = [];
function getCurrentLangShort() {
    const rawLang = localStorage.getItem('lingoiq_lang') || 'en';
    return rawLang.substring(0, 2).toLowerCase();
}
// ============================================================================
// 2. ІНІЦІАЛІЗАЦІЯ СТОРІНКИ ТА ПЕРЕВІРКА СЕСІЇ
// ============================================================================
document.addEventListener('DOMContentLoaded', ()=>{
    editForm = document.getElementById('edit-user-info-form');
    userSection = document.querySelector('.user-info__user-section');
    editToggleBtn = document.getElementById('edit-profile-toggle-btn');
    cancelEditBtn = document.getElementById('cancel-edit-btn');
    (0, _headerJs.initHeader)();
    (0, _i18NJs.initLanguagePicker)();
    populateLanguageList();
    populateAddLanguageList();
    initEventListeners();
    initAvatarSelection();
    initYourLanguagesLogic();
    (0, _auth.onAuthStateChanged)((0, _firebaseJs.auth), async (user)=>{
        if (!user) {
            if (!isRedirecting) {
                isRedirecting = true;
                window.location.href = './index.html';
            }
            return;
        }
        // Гарантуємо, що документ користувача існує у Firestore
        await ensureUserDocument(user);
        await (0, _headerJs.loadHeaderUserData)(user);
        currentUserLanguages = await loadUserLanguages(user.uid);
        renderUserLanguages(currentUserLanguages);
        await (0, _calendarJs.initCalendar)(user);
    });
});
// ============================================================================
// 3. ДОПОМІЖНІ ФУНКЦІЇ ТА ЛОГІКА ФОРМ
// ============================================================================
async function ensureUserDocument(user) {
    try {
        const userDocRef = (0, _firestore.doc)((0, _firebaseJs.db), 'users', user.uid);
        const userSnap = await (0, _firestore.getDoc)(userDocRef);
        if (!userSnap.exists()) await (0, _firestore.setDoc)(userDocRef, {
            email: user.email || '',
            displayName: user.displayName || 'Username',
            photoURL: user.photoURL || '',
            nativeLang: '',
            languages: [],
            createdAt: new Date().toISOString()
        }, {
            merge: true
        });
    } catch (error) {
        console.error("\u041F\u043E\u043C\u0438\u043B\u043A\u0430 \u043F\u0435\u0440\u0435\u0432\u0456\u0440\u043A\u0438/\u0441\u0442\u0432\u043E\u0440\u0435\u043D\u043D\u044F \u043F\u0440\u043E\u0444\u0456\u043B\u044E:", error);
    }
}
function showUserSection() {
    if (editForm) {
        editForm.classList.add('disable');
        editForm.reset();
    }
    if (userSection) userSection.classList.remove('disable');
}
function initEventListeners() {
    if (editToggleBtn) editToggleBtn.addEventListener('click', (e)=>{
        e.stopPropagation();
        if (userSection) userSection.classList.add('disable');
        if (editForm) editForm.classList.remove('disable');
    });
    if (cancelEditBtn) cancelEditBtn.addEventListener('click', (e)=>{
        e.stopPropagation();
        showUserSection();
    });
    if (editForm) editForm.addEventListener('submit', handleFormSubmit);
}
function initAvatarSelection() {
    const avatarOptions = document.querySelectorAll('.user-info__avatar-option');
    avatarOptions.forEach((avatarImg)=>{
        avatarImg.addEventListener('click', (e)=>{
            avatarOptions.forEach((img)=>img.classList.remove('active'));
            e.target.classList.add('active');
            selectedAvatarURL = e.target.src;
        });
    });
}
async function handleFormSubmit(e) {
    e.preventDefault();
    const user = (0, _firebaseJs.auth).currentUser;
    if (!user) return;
    const submitBtn = document.getElementById('edit-user-info-btn');
    const newUsername = document.getElementById('username-edit')?.value.trim();
    const newNativeLang = document.getElementById('native-lang-input')?.value.trim();
    const currentLang = getCurrentLangShort();
    try {
        if (submitBtn) {
            submitBtn.disabled = true;
            const savingTexts = {
                en: 'Saving...',
                de: 'Wird gespeichert...',
                uk: "\u0417\u0431\u0435\u0440\u0435\u0436\u0435\u043D\u043D\u044F..."
            };
            submitBtn.textContent = savingTexts[currentLang] || savingTexts.en;
        }
        const firestoreUpdates = {};
        if (newUsername) firestoreUpdates.displayName = newUsername;
        if (newNativeLang) firestoreUpdates.nativeLang = newNativeLang;
        if (selectedAvatarURL) firestoreUpdates.photoURL = selectedAvatarURL;
        if (Object.keys(firestoreUpdates).length > 0) await (0, _firestore.setDoc)((0, _firestore.doc)((0, _firebaseJs.db), 'users', user.uid), firestoreUpdates, {
            merge: true
        });
        await (0, _headerJs.loadHeaderUserData)(user);
        showUserSection();
    } catch (error) {
        console.error("\u041F\u043E\u043C\u0438\u043B\u043A\u0430 \u0437\u0431\u0435\u0440\u0435\u0436\u0435\u043D\u043D\u044F:", error);
        const alerts = {
            en: 'Failed to save changes.',
            de: "\xc4nderungen konnten nicht gespeichert werden.",
            uk: "\u041D\u0435 \u0432\u0434\u0430\u043B\u043E\u0441\u044F \u0437\u0431\u0435\u0440\u0435\u0433\u0442\u0438 \u0437\u043C\u0456\u043D\u0438."
        };
        alert(alerts[currentLang] || alerts.en);
    } finally{
        if (submitBtn) {
            submitBtn.disabled = false;
            const saveTexts = {
                en: 'Save',
                de: 'Speichern',
                uk: "\u0417\u0431\u0435\u0440\u0435\u0433\u0442\u0438"
            };
            submitBtn.textContent = saveTexts[currentLang] || saveTexts.en;
        }
    }
}
function populateLanguageList() {
    const datalist = document.getElementById('languages-list');
    if (!datalist) return;
    const langCodes = [
        'uk',
        'de',
        'en',
        'es',
        'fr',
        'it',
        'pl',
        'pt',
        'ro',
        'tr',
        'zh',
        'ja',
        'ko',
        'ar',
        'hi',
        'cs',
        'nl',
        'sv'
    ];
    const displayNames = new Intl.DisplayNames([
        'uk',
        'en'
    ], {
        type: 'language'
    });
    datalist.innerHTML = langCodes.map((code)=>{
        const langName = displayNames.of(code);
        return `<option value="${langName} (${code.toUpperCase()})">${langName}</option>`;
    }).join('');
}
function populateAddLanguageList() {
    const datalist = document.getElementById('add-languages-list');
    if (!datalist) return;
    const langCodes = [
        'uk',
        'de',
        'en',
        'es',
        'fr',
        'it',
        'pl',
        'pt',
        'ro',
        'tr',
        'zh',
        'ja',
        'ko',
        'ar',
        'hi',
        'cs',
        'nl',
        'sv'
    ];
    const displayNames = new Intl.DisplayNames([
        'uk',
        'en'
    ], {
        type: 'language'
    });
    datalist.innerHTML = langCodes.map((code)=>{
        const langName = displayNames.of(code);
        return `<option value="${langName} (${code.toUpperCase()})" data-code="${code}"></option>`;
    }).join('');
}
function getSelectedLanguageCode() {
    const input = document.getElementById('add-language-input');
    const datalist = document.getElementById('add-languages-list');
    if (!input || !datalist) return null;
    const val = input.value.trim();
    const options = datalist.querySelectorAll('option');
    let code = null;
    options.forEach((opt)=>{
        if (opt.value === val) code = opt.getAttribute('data-code');
    });
    return code;
}
async function loadUserLanguages(userId) {
    try {
        const userDocRef = (0, _firestore.doc)((0, _firebaseJs.db), 'users', userId);
        const userSnap = await (0, _firestore.getDoc)(userDocRef);
        return userSnap.exists() ? userSnap.data().languages || [] : [];
    } catch (error) {
        console.error("\u041F\u043E\u043C\u0438\u043B\u043A\u0430 \u0437\u0430\u0432\u0430\u043D\u0442\u0430\u0436\u0435\u043D\u043D\u044F \u043C\u043E\u0432 \u0437 \u0431\u0430\u0437\u0438:", error);
        return [];
    }
}
async function saveLanguageToFirestore(userId, langCode) {
    const userDocRef = (0, _firestore.doc)((0, _firebaseJs.db), 'users', userId);
    await (0, _firestore.setDoc)(userDocRef, {
        languages: (0, _firestore.arrayUnion)({
            code: langCode,
            addedAt: new Date().toISOString()
        })
    }, {
        merge: true
    });
}
function getFlagUrl(langCode) {
    const lower = langCode.toLowerCase();
    const flagMap = {
        en: 'gb',
        uk: 'ua',
        ja: 'jp',
        da: 'dk',
        sv: 'se',
        el: 'gr',
        cs: 'cz',
        et: 'ee',
        hi: 'in',
        zh: 'cn',
        ko: 'kr',
        ar: 'sa'
    };
    const countryCode = flagMap[lower] || lower;
    return `https://flagcdn.com/${countryCode.toLowerCase()}.svg`;
}
function renderUserLanguages(userLanguages = []) {
    const languageListContainer = document.querySelector('.your-languages__language-list');
    if (!languageListContainer) return;
    languageListContainer.innerHTML = '';
    if (!userLanguages || userLanguages.length === 0) {
        languageListContainer.innerHTML = '<p class="no-languages-text" style="color: white; padding: 10px;" data-i18n="calendar.no-languages-added-yet">No languages added yet</p>';
        return;
    }
    userLanguages.forEach((langObj)=>{
        const langCode = langObj.code.toLowerCase();
        const langUpper = langCode.toUpperCase();
        const flagSrc = getFlagUrl(langCode);
        const listItem = document.createElement('li');
        listItem.className = 'your-languages__item';
        listItem.innerHTML = `
            <a href="./languagepage.html?lang=${langCode}" class="your-languages__item-link"> 
                <img src="${flagSrc}" alt="${langUpper} Flag" class="your-languages__item-flag" onerror="this.src='./src/img/default-flag.svg'">
                <span class="your-languages__item-title">${langUpper}</span>
            </a>
        `;
        languageListContainer.appendChild(listItem);
    });
}
function initYourLanguagesLogic() {
    const addBtn = document.querySelector('.your-languages__language-addbutton');
    const form = document.getElementById('add-language-form');
    const cancelBtn = document.getElementById('add-language-cencel-btn');
    const submitBtn = document.getElementById('add-language-btn');
    const input = document.getElementById('add-language-input');
    if (addBtn && form) addBtn.addEventListener('click', ()=>{
        form.classList.toggle('disable');
        addBtn.classList.toggle('disable');
        if (input) input.value = '';
    });
    if (cancelBtn && form) cancelBtn.addEventListener('click', ()=>{
        form.classList.add('disable');
        if (addBtn) addBtn.classList.remove('disable');
        if (input) input.value = '';
    });
    if (submitBtn) submitBtn.addEventListener('click', async (e)=>{
        e.preventDefault();
        const langCode = getSelectedLanguageCode();
        const user = (0, _firebaseJs.auth).currentUser;
        const currentLang = getCurrentLangShort();
        const alerts = {
            selectLanguage: {
                en: 'Please select a language from the list!',
                de: "Bitte w\xe4hlen Sie eine Sprache aus der Liste!",
                uk: "\u0411\u0443\u0434\u044C \u043B\u0430\u0441\u043A\u0430, \u043E\u0431\u0435\u0440\u0456\u0442\u044C \u043C\u043E\u0432\u0443 \u0437\u0456 \u0441\u043F\u0438\u0441\u043A\u0443!"
            },
            loginRequired: {
                en: 'Please log in to the system!',
                de: 'Bitte melden Sie sich an!',
                uk: "\u0411\u0443\u0434\u044C \u043B\u0430\u0441\u043A\u0430, \u0443\u0432\u0456\u0439\u0434\u0456\u0442\u044C \u0443 \u0441\u0438\u0441\u0442\u0435\u043C\u0443!"
            },
            alreadyExists: {
                en: 'This language is already in your learning list!',
                de: 'Diese Sprache ist bereits in Ihrer Lernliste!',
                uk: "\u0426\u044F \u043C\u043E\u0432\u0430 \u0432\u0436\u0435 \u0454 \u0443 \u0432\u0430\u0448\u043E\u043C\u0443 \u0441\u043F\u0438\u0441\u043A\u0443 \u0432\u0438\u0432\u0447\u0435\u043D\u043D\u044F!"
            },
            saveError: {
                en: 'Failed to save language. Please try again.',
                de: 'Sprache konnte nicht gespeichert werden. Bitte versuchen Sie es erneut.',
                uk: "\u041D\u0435 \u0432\u0434\u0430\u043B\u043E\u0441\u044F \u0437\u0431\u0435\u0440\u0435\u0433\u0442\u0438 \u043C\u043E\u0432\u0443. \u0421\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0449\u0435 \u0440\u0430\u0437."
            }
        };
        if (!langCode) {
            alert(alerts.selectLanguage[currentLang] || alerts.selectLanguage.en);
            return;
        }
        if (!user) {
            alert(alerts.loginRequired[currentLang] || alerts.loginRequired.en);
            return;
        }
        const languageExists = currentUserLanguages.some((lang)=>lang.code === langCode);
        if (languageExists) {
            alert(alerts.alreadyExists[currentLang] || alerts.alreadyExists.en);
            return;
        }
        try {
            await saveLanguageToFirestore(user.uid, langCode);
            currentUserLanguages.push({
                code: langCode
            });
            renderUserLanguages(currentUserLanguages);
            form.classList.add('disable');
            if (addBtn) addBtn.classList.remove('disable');
            if (input) input.value = '';
        } catch (error) {
            console.error('Save language error:', error);
            alert(alerts.saveError[currentLang] || alerts.saveError.en);
        }
    });
}

},{"./firebase.js":"8uCPj","firebase/auth":"4ZBbi","firebase/firestore":"3RBs1","./header.js":"7clXR","./calendar.js":"5Lz3E","./i18n.js":"lQCzu","@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"7clXR":[function(require,module,exports,__globalThis) {
// ============================================================================
// 1. ІМПОРТ ЗАЛЕЖНОСТЕЙ
// ============================================================================
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
// ============================================================================
// 2. ІНІЦІАЛІЗАЦІЯ ЕЛЕМЕНТІВ ІНТЕРФЕЙСУ ТА ПОПАПІВ ХЕДЕРА
// ============================================================================
parcelHelpers.export(exports, "initHeader", ()=>initHeader);
// ============================================================================
// БУРГЕР-МЕНЮ (БЕЗПЕЧНА ІНІЦІАЛІЗАЦІЯ ДЛЯ ВСІХ СТОРІНОК)
// ============================================================================
parcelHelpers.export(exports, "initBurgerMenu", ()=>initBurgerMenu);
// ============================================================================
// 5. ФУНКЦІЇ РЕНДЕРИНГУ ДАНИХ (UI) ДЛЯ ХЕДЕРА
// ============================================================================
parcelHelpers.export(exports, "loadHeaderUserData", ()=>loadHeaderUserData);
var _firebaseJs = require("./firebase.js");
var _authJs = require("./auth.js");
var _firestore = require("firebase/firestore");
var _raccoon1Jpeg = require("url:../img/avatars/raccoon-1.jpeg");
var _raccoon1JpegDefault = parcelHelpers.interopDefault(_raccoon1Jpeg);
let selectedAvatarURL = '';
function initHeader() {
    initBurgerMenu();
    const userInfoPopup = document.querySelector('.user-info');
    const closePopupBtn = document.querySelector('.user-info__button-close');
    const userMenuTrigger = document.querySelector('.header__username-settings') || document.querySelector('.header__username');
    const logoutBtn = document.getElementById('logout-btn');
    const editToggleBtn = document.getElementById('edit-profile-toggle-btn');
    const cancelEditBtn = document.getElementById('cancel-edit-btn');
    const userSection = document.querySelector('.user-info__user-section');
    const editForm = document.getElementById('edit-user-info-form');
    const avatarOptions = document.querySelectorAll('.user-info__avatar-option');
    // Автоматично заповнюємо списки мов при ініціалізації шапки на будь-якій сторінці
    populateLanguageList();
    populateAddLanguageList();
    if (logoutBtn) logoutBtn.addEventListener('click', async (e)=>{
        e.preventDefault();
        await (0, _authJs.logoutUser)();
    });
    if (userMenuTrigger && userInfoPopup) userMenuTrigger.addEventListener('click', (e)=>{
        e.stopPropagation();
        userInfoPopup.classList.remove('disable');
    });
    if (closePopupBtn && userInfoPopup) closePopupBtn.addEventListener('click', (e)=>{
        e.stopPropagation();
        userInfoPopup.classList.add('disable');
        if (userSection && editForm) {
            userSection.classList.remove('disable');
            editForm.classList.add('disable');
            editForm.reset();
        }
    });
    if (editToggleBtn && userSection && editForm) editToggleBtn.addEventListener('click', (e)=>{
        e.stopPropagation();
        userSection.classList.add('disable');
        editForm.classList.remove('disable');
        // Підставляємо поточні значення в інпути при відкритті
        const currentNameEl = document.querySelector('.user-info__username');
        const nameInput = document.getElementById('username-edit');
        if (currentNameEl && nameInput && !nameInput.value) nameInput.value = currentNameEl.textContent;
    });
    if (cancelEditBtn && userSection && editForm) cancelEditBtn.addEventListener('click', (e)=>{
        e.stopPropagation();
        editForm.classList.add('disable');
        editForm.reset();
        userSection.classList.remove('disable');
        selectedAvatarURL = '';
        avatarOptions.forEach((img)=>img.classList.remove('active'));
    });
    // Вибір аватарки всередині хедера
    avatarOptions.forEach((avatarImg)=>{
        avatarImg.addEventListener('click', (e)=>{
            avatarOptions.forEach((img)=>img.classList.remove('active'));
            e.target.classList.add('active');
            selectedAvatarURL = e.target.src;
        });
    });
    // Обробник сабміту форми редагування профілю
    if (editForm) {
        // Уникаємо дублювання слухачів, якщо initHeader викликається повторно
        editForm.removeEventListener('submit', handleHeaderFormSubmit);
        editForm.addEventListener('submit', handleHeaderFormSubmit);
    }
    document.addEventListener('click', (e)=>{
        if (userInfoPopup && !userInfoPopup.classList.contains('disable')) {
            if (!userInfoPopup.contains(e.target) && !userMenuTrigger?.contains(e.target)) {
                userInfoPopup.classList.add('disable');
                if (userSection && editForm) {
                    userSection.classList.remove('disable');
                    editForm.classList.add('disable');
                    editForm.reset();
                }
            }
        }
    });
    document.addEventListener('keydown', (e)=>{
        if (e.key === 'Escape' && userInfoPopup) {
            userInfoPopup.classList.add('disable');
            if (userSection && editForm) {
                userSection.classList.remove('disable');
                editForm.classList.add('disable');
                editForm.reset();
            }
        }
    });
}
function initBurgerMenu() {
    const iconMenu = document.querySelector('.menu-icon');
    if (!iconMenu) return;
    const menuBody = document.querySelector('.menu-body');
    const selectedOption1 = document.getElementById('selected-option-1');
    const selectedOption2 = document.getElementById('selected-option-2');
    const selectedOption3 = document.getElementById('selected-option-3');
    function toggleMenu() {
        document.body.classList.toggle('_lock');
        iconMenu.classList.toggle('_active');
        if (menuBody) menuBody.classList.toggle('_active');
    }
    iconMenu.addEventListener('click', toggleMenu);
    if (selectedOption1) selectedOption1.addEventListener('click', toggleMenu);
    if (selectedOption2) selectedOption2.addEventListener('click', toggleMenu);
    if (selectedOption3) selectedOption3.addEventListener('click', toggleMenu);
}
// ============================================================================
// 3. ДОПОМІЖНІ ФУНКЦІЇ ГЕНЕРАЦІЇ СПИСКІВ МОВ
// ============================================================================
function populateLanguageList() {
    const datalist = document.getElementById('languages-list');
    if (!datalist) return;
    const langCodes = [
        'uk',
        'de',
        'en',
        'es',
        'fr',
        'it',
        'pl',
        'pt',
        'ro',
        'tr',
        'zh',
        'ja',
        'ko',
        'ar',
        'hi',
        'cs',
        'nl',
        'sv'
    ];
    const displayNames = new Intl.DisplayNames([
        'uk',
        'en'
    ], {
        type: 'language'
    });
    datalist.innerHTML = langCodes.map((code)=>{
        const langName = displayNames.of(code);
        return `<option value="${langName} (${code.toUpperCase()})">${langName}</option>`;
    }).join('');
}
function populateAddLanguageList() {
    const datalist = document.getElementById('add-languages-list');
    if (!datalist) return;
    const langCodes = [
        'uk',
        'de',
        'en',
        'es',
        'fr',
        'it',
        'pl',
        'pt',
        'ro',
        'tr',
        'zh',
        'ja',
        'ko',
        'ar',
        'hi',
        'cs',
        'nl',
        'sv'
    ];
    const displayNames = new Intl.DisplayNames([
        'uk',
        'en'
    ], {
        type: 'language'
    });
    datalist.innerHTML = langCodes.map((code)=>{
        const langName = displayNames.of(code);
        return `<option value="${langName} (${code.toUpperCase()})" data-code="${code}"></option>`;
    }).join('');
}
// ============================================================================
// 4. ДОПОМІЖНІ ФУНКЦІЇ ЗБЕРЕЖЕННЯ
// ============================================================================
async function handleHeaderFormSubmit(e) {
    e.preventDefault();
    const user = (0, _firebaseJs.auth).currentUser;
    if (!user) return;
    const editForm = document.getElementById('edit-user-info-form');
    const userSection = document.querySelector('.user-info__user-section');
    const submitBtn = document.getElementById('edit-user-info-btn');
    const newUsername = document.getElementById('username-edit')?.value.trim();
    const newNativeLang = document.getElementById('native-lang-input')?.value.trim();
    try {
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = 'Saving...';
        }
        const firestoreUpdates = {};
        if (newUsername) firestoreUpdates.displayName = newUsername;
        if (newNativeLang) firestoreUpdates.nativeLang = newNativeLang;
        if (selectedAvatarURL) firestoreUpdates.photoURL = selectedAvatarURL;
        if (Object.keys(firestoreUpdates).length > 0) await (0, _firestore.setDoc)((0, _firestore.doc)((0, _firebaseJs.db), 'users', user.uid), firestoreUpdates, {
            merge: true
        });
        // Оновлюємо інтерфейс хедера на поточній сторінці
        await loadHeaderUserData(user);
        // Повертаємося до режиму перегляду
        if (editForm) {
            editForm.classList.add('disable');
            editForm.reset();
        }
        if (userSection) userSection.classList.remove('disable');
        selectedAvatarURL = '';
    } catch (error) {
        console.error("\u041F\u043E\u043C\u0438\u043B\u043A\u0430 \u0437\u0431\u0435\u0440\u0435\u0436\u0435\u043D\u043D\u044F:", error);
        alert("\u041D\u0435 \u0432\u0434\u0430\u043B\u043E\u0441\u044F \u0437\u0431\u0435\u0440\u0435\u0433\u0442\u0438 \u0437\u043C\u0456\u043D\u0438.");
    } finally{
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Save';
        }
    }
}
async function loadHeaderUserData(user) {
    if (!user) return;
    try {
        const userRef = (0, _firestore.doc)((0, _firebaseJs.db), 'users', user.uid);
        const userSnap = await (0, _firestore.getDoc)(userRef);
        let data = {};
        if (userSnap.exists()) data = userSnap.data();
        const name = data.displayName || user.displayName || 'Learner';
        const currentAvatar = data.photoURL || user.photoURL || (0, _raccoon1JpegDefault.default);
        const nativeLang = data.nativeLang || 'uk';
        let days = 0;
        if (data.createdAt) {
            const regDate = new Date(data.createdAt);
            const today = new Date();
            const regDay = new Date(regDate.getFullYear(), regDate.getMonth(), regDate.getDate());
            const todayDay = new Date(today.getFullYear(), today.getMonth(), today.getDate());
            const diffTime = todayDay - regDay;
            days = Math.max(0, Math.floor(diffTime / 86400000));
        }
        document.querySelectorAll('.header__username, .user-info__username').forEach((el)=>{
            el.textContent = name;
        });
        document.querySelectorAll('.header__username-avatar, .user-info__img').forEach((img)=>{
            img.src = currentAvatar;
        });
        const nativeLangSpan = document.getElementById('nativlang');
        if (nativeLangSpan) nativeLangSpan.textContent = nativeLang;
        const daysLearningSpan = document.getElementById('daysLearning');
        if (daysLearningSpan) daysLearningSpan.textContent = days;
        return data;
    } catch (error) {
        console.error("\u041F\u043E\u043C\u0438\u043B\u043A\u0430 \u0437\u0430\u0432\u0430\u043D\u0442\u0430\u0436\u0435\u043D\u043D\u044F \u0434\u0430\u043D\u0438\u0445 \u0445\u0435\u0434\u0435\u0440\u0430:", error);
    }
}

},{"./firebase.js":"8uCPj","./auth.js":"aTIl8","firebase/firestore":"3RBs1","url:../img/avatars/raccoon-1.jpeg":"fhGo5","@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}],"fhGo5":[function(require,module,exports,__globalThis) {
module.exports = module.bundle.resolve("raccoon-1.61f92196.jpeg") + "?" + Date.now();

},{}],"5Lz3E":[function(require,module,exports,__globalThis) {
// ============================================================================
// МОДУЛЬ КАЛЕНДАРЯ (CALENDAR.JS)
// ============================================================================
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
// Головна функція ініціалізації календаря
parcelHelpers.export(exports, "initCalendar", ()=>initCalendar);
var _firebaseJs = require("./firebase.js");
var _firestore = require("firebase/firestore");
// Допоміжна функція для отримання посилань на прапори з FlagCDN
function getFlagUrl(langCode) {
    const lower = (langCode || 'en').toLowerCase();
    // Словник виключень мова -> країна
    const flagMap = {
        en: 'gb',
        uk: 'ua',
        ja: 'jp',
        da: 'dk',
        sv: 'se',
        el: 'gr',
        cs: 'cz',
        et: 'ee' // Естонська -> Естонія
    };
    const countryCode = flagMap[lower] || lower;
    return `https://flagcdn.com/${countryCode}.svg`;
}
// Назви мов для всіх зазначених кодів
const LANGUAGE_NAMES = {
    uk: "\u0423\u043A\u0440\u0430\u0457\u043D\u0441\u044C\u043A\u0430",
    de: 'Deutsch',
    en: 'English',
    es: "Espa\xf1ol",
    fr: "Fran\xe7ais",
    it: 'Italiano',
    pl: 'Polski',
    pt: "Portugu\xeas",
    ro: "Rom\xe2n\u0103",
    tr: "T\xfcrk\xe7e",
    zh: "\u4E2D\u6587",
    ja: "\u65E5\u672C\u8A9E",
    ko: "\uD55C\uAD6D\uC5B4",
    ar: "\u0627\u0644\u0639\u0631\u0628\u064A\u0629",
    hi: "\u0939\u093F\u0928\u094D\u0926\u0940",
    cs: "\u010Ce\u0161tina",
    nl: 'Nederlands',
    sv: 'Svenska'
};
// ============================================================================
// СИСТЕМА ЛОКАЛІЗАЦІЇ (LINGOIQ_LANG)
// ============================================================================
function getCurrentLang() {
    const rawLang = localStorage.getItem('lingoiq_lang') || 'en';
    return rawLang.substring(0, 2).toLowerCase();
}
const CALENDAR_LOCALIZATION = {
    loading: {
        en: 'Loading calendar schedule...',
        de: 'Kalenderplan wird geladen...',
        uk: "\u0417\u0430\u0432\u0430\u043D\u0442\u0430\u0436\u0435\u043D\u043D\u044F \u0440\u043E\u0437\u043A\u043B\u0430\u0434\u0443 \u043A\u0430\u043B\u0435\u043D\u0434\u0430\u0440\u044F..."
    },
    noData: {
        en: 'No data found.',
        de: 'Keine Daten gefunden.',
        uk: "\u0414\u0430\u043D\u0438\u0445 \u043D\u0435 \u0437\u043D\u0430\u0439\u0434\u0435\u043D\u043E."
    },
    failedToLoad: {
        en: 'Failed to load calendar',
        de: 'Kalender konnte nicht geladen werden',
        uk: "\u041D\u0435 \u0432\u0434\u0430\u043B\u043E\u0441\u044F \u0437\u0430\u0432\u0430\u043D\u0442\u0430\u0436\u0438\u0442\u0438 \u043A\u0430\u043B\u0435\u043D\u0434\u0430\u0440"
    },
    noTasks: {
        en: 'No active repetition tasks found!',
        de: 'Keine aktiven Wiederholungsaufgaben gefunden!',
        uk: "\u0410\u043A\u0442\u0438\u0432\u043D\u0438\u0445 \u0437\u0430\u0432\u0434\u0430\u043D\u044C \u0434\u043B\u044F \u043F\u043E\u0432\u0442\u043E\u0440\u0435\u043D\u043D\u044F \u043D\u0435 \u0437\u043D\u0430\u0439\u0434\u0435\u043D\u043E!"
    },
    today: {
        en: 'Today',
        de: 'Heute',
        uk: "\u0421\u044C\u043E\u0433\u043E\u0434\u043D\u0456"
    },
    date: {
        en: 'Date',
        de: 'Datum',
        uk: "\u0414\u0430\u0442\u0430"
    },
    numberOfWords: {
        en: 'Number of words',
        de: "Anzahl der W\xf6rter",
        uk: "\u041A\u0456\u043B\u044C\u043A\u0456\u0441\u0442\u044C \u0441\u043B\u0456\u0432"
    },
    repeat: {
        en: 'Repeat',
        de: 'Wiederholen',
        uk: "\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0438"
    }
};
function getCalendarText(key) {
    const lang = getCurrentLang();
    return CALENDAR_LOCALIZATION[key]?.[lang] || CALENDAR_LOCALIZATION[key]?.en || '';
}
// Отримати сьогоднішню дату у форматі 'YYYY-MM-DD'
function getTodayString() {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}
// Очищення дати від потенційного часу (якщо збереглася в форматі ISO)
function cleanDateStr(dateStr) {
    if (!dateStr) return '';
    return dateStr.split('T')[0];
}
// Форматування дати: якщо сьогодні — переклад "Today", інакше 'DD.MM.YYYY'
function formatDate(dateStr, todayStr) {
    if (!dateStr) return '';
    if (dateStr === todayStr) return getCalendarText('today');
    const [year, month, day] = dateStr.split('-');
    return `${day}.${month}.${year}`;
}
// Визначення CSS-класу для дати залежно від умов (минула, сьогодні, майбутня)
function getDateClass(dateStr, todayStr) {
    if (dateStr < todayStr) return 'calendar__element-date-number--overdue'; // Червоний (прострочено)
    else if (dateStr === todayStr) return 'calendar__element-date-number--today'; // Зелений (сьогодні)
    return ''; // Стандартний для майбутніх
}
async function initCalendar(user) {
    const calendarContainer = document.querySelector('.calendar__date-group');
    if (!calendarContainer) return;
    calendarContainer.innerHTML = `<p class="loading-text" style="color: white; text-align: center; width: 100%;">${getCalendarText('loading')}</p>`;
    try {
        if (!user) return;
        const userDocRef = (0, _firestore.doc)((0, _firebaseJs.db), 'users', user.uid);
        const docSnap = await (0, _firestore.getDoc)(userDocRef);
        if (!docSnap.exists()) {
            calendarContainer.innerHTML = `<p class="empty-text" style="color: white; text-align: center; width: 100%;">${getCalendarText('noData')}</p>`;
            return;
        }
        const userData = docSnap.data();
        const languagesArray = userData.languages || [];
        let calendarItems = [];
        const todayStr = getTodayString();
        // Групуємо слова за датами повторення
        languagesArray.forEach((langObj)=>{
            const langCode = (langObj.code || 'en').toLowerCase();
            const words = langObj.words || langObj.glossary || [];
            // Фільтруємо невивчені слова
            const activeWords = words.filter((word)=>{
                const st = (word.status || '').toLowerCase();
                return st !== 'studied' && st !== 'learned';
            });
            // Групуємо за датами
            const groupedByDate = {};
            activeWords.forEach((wordObj)=>{
                const rawDate = wordObj.nextReviewDate || todayStr;
                const dateKey = cleanDateStr(rawDate);
                if (!groupedByDate[dateKey]) groupedByDate[dateKey] = [];
                groupedByDate[dateKey].push(wordObj);
            });
            // Формуємо об'єкти карток
            for (const [dateKey, dateWords] of Object.entries(groupedByDate))calendarItems.push({
                date: dateKey,
                formattedDate: formatDate(dateKey, todayStr),
                dateClass: getDateClass(dateKey, todayStr),
                langCode: langCode,
                langName: LANGUAGE_NAMES[langCode] || langCode.toUpperCase(),
                flagSrc: getFlagUrl(langCode),
                wordsCount: dateWords.length
            });
        });
        // Сортуємо картки за датою від найранішої до найпізнішої
        calendarItems.sort((a, b)=>new Date(a.date) - new Date(b.date));
        // Рендеримо картки
        renderCalendarCards(calendarItems);
    } catch (error) {
        console.error('Error loading calendar data:', error);
        calendarContainer.innerHTML = `<p class="error-text" style="color: red; text-align: center; width: 100%;">${getCalendarText('failedToLoad')}: ${error.message}</p>`;
    }
}
function renderCalendarCards(items) {
    const calendarContainer = document.querySelector('.calendar__date-group');
    if (!calendarContainer) return;
    calendarContainer.innerHTML = '';
    if (items.length === 0) {
        calendarContainer.innerHTML = `<p class="empty-text" style="color: white; text-align: center; width: 100%;">${getCalendarText('noTasks')}</p>`;
        return;
    }
    items.forEach((item)=>{
        const elementDiv = document.createElement('div');
        elementDiv.className = 'calendar__element';
        elementDiv.innerHTML = `
            <p class="calendar__element-date">${getCalendarText('date')}: <span class="calendar__element-date-number ${item.dateClass}">${item.formattedDate}</span></p>
            <div class="calendar__element-language-block">
                <img src="${item.flagSrc}" alt="${item.langName} Flag" class="calendar__element-language-icon">
                <p class="calendar__element-language-name">${item.langName}</p>
            </div>
            <p class="calendar__element-words">${getCalendarText('numberOfWords')}: <span class="calendar__element-number">${item.wordsCount}</span></p>
            <a href="./training-center.html?lang=${item.langCode}" class="calendar__element-repeat">${getCalendarText('repeat')}</a>
        `;
        calendarContainer.appendChild(elementDiv);
    });
}

},{"./firebase.js":"8uCPj","firebase/firestore":"3RBs1","@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}]},["aNdOE","1noC9"], "1noC9", "parcelRequiree231", {}, "./", "/")

//# sourceMappingURL=userpage.9a0f6411.js.map
