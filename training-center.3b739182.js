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
})({"d5VnF":[function(require,module,exports,__globalThis) {
var global = arguments[3];
var HMR_HOST = null;
var HMR_PORT = null;
var HMR_SERVER_PORT = 1234;
var HMR_SECURE = false;
var HMR_ENV_HASH = "439701173a9199ea";
var HMR_USE_SSE = false;
module.bundle.HMR_BUNDLE_ID = "a64ea5c43b739182";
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

},{}],"i0kAS":[function(require,module,exports,__globalThis) {
// ============================================================================
// 1. ІМПОРТ ЗАЛЕЖНОСТЕЙ ТА МОДУЛІВ
// ============================================================================
var _firebaseJs = require("./firebase.js");
var _auth = require("firebase/auth");
var _firestore = require("firebase/firestore");
var _headerJs = require("./header.js");
var _utilsJs = require("./utils.js");
var _i18NJs = require("./i18n.js");
// Отримуємо код мови з URL (наприклад: training-center.html?lang=de)
const urlParams = new URLSearchParams(window.location.search);
const currentLangCode = urlParams.get('lang') || 'en';
// Конфігурація 6 етапів інтервального повторення (у днях)
const REVIEW_STAGES = {
    1: 0,
    2: 1,
    3: 3,
    4: 7,
    5: 14,
    6: 30 // Через 30 днів
};
let allLanguageWords = []; // Всі слова поточної мови
let activeTrainingWords = []; // Слова, які беруть участь у тренуванні (не вивчено)
let groupedWordsByDate = {}; // Слова, згруповані за датами повторення
let currentActiveDateKey = null; // Дата групи слів, яку зараз тренуємо
let currentSessionWords = []; // Масив слів для поточної сесії тренування
let currentWordIndex = 0; // Індекс поточного слова в тренажері
// ============================================================================
// 2. СИСТЕМА ЛОКАЛІЗАЦІЇ ДИНАМІЧНИХ ТЕКСТІВ ТА ПОВІДОМЛЕНЬ
// ============================================================================
function getTrainingTranslation(key) {
    const rawLang = localStorage.getItem('lingoiq_lang') || 'en';
    const currentLang = rawLang.substring(0, 2).toLowerCase();
    const translations = {
        en: {
            loadingSchedule: 'Loading training schedule...',
            noWords: 'No words found.',
            noLanguage: 'No language found.',
            noWordsAdded: 'No words added for this language yet.',
            allLearned: 'Congratulations! All words are learned.',
            noSessions: 'No active training sessions.',
            today: 'Today',
            start: 'Start',
            sessionCompleted: 'Training session completed successfully!',
            loginAgain: 'Please log in again.',
            failedLoad: 'Failed to load data',
            failedUpdate: 'Error updating word progress in Firestore:'
        },
        de: {
            loadingSchedule: 'Trainingsplan wird geladen...',
            noWords: "Keine W\xf6rter gefunden.",
            noLanguage: 'Keine Sprache gefunden.',
            noWordsAdded: "Noch keine W\xf6rter f\xfcr diese Sprache hinzugef\xfcgt.",
            allLearned: "Herzlichen Gl\xfcckwunsch! Alle W\xf6rter wurden gelernt.",
            noSessions: 'Keine aktiven Trainingseinheiten.',
            today: 'Heute',
            start: 'Starten',
            sessionCompleted: 'Trainingseinheit erfolgreich abgeschlossen!',
            loginAgain: 'Bitte melden Sie sich erneut an.',
            failedLoad: 'Fehler beim Laden der Daten',
            failedUpdate: 'Fehler beim Aktualisieren des Wortfortschritts in Firestore:'
        },
        uk: {
            loadingSchedule: "\u0417\u0430\u0432\u0430\u043D\u0442\u0430\u0436\u0435\u043D\u043D\u044F \u0440\u043E\u0437\u043A\u043B\u0430\u0434\u0443 \u0442\u0440\u0435\u043D\u0443\u0432\u0430\u043D\u044C...",
            noWords: "\u0421\u043B\u0456\u0432 \u043D\u0435 \u0437\u043D\u0430\u0439\u0434\u0435\u043D\u043E.",
            noLanguage: "\u041C\u043E\u0432\u0443 \u043D\u0435 \u0437\u043D\u0430\u0439\u0434\u0435\u043D\u043E.",
            noWordsAdded: "\u0414\u043B\u044F \u0446\u0456\u0454\u0457 \u043C\u043E\u0432\u0438 \u0449\u0435 \u043D\u0435 \u0434\u043E\u0434\u0430\u043D\u043E \u0441\u043B\u0456\u0432.",
            allLearned: "\u0412\u0456\u0442\u0430\u0454\u043C\u043E! \u0423\u0441\u0456 \u0441\u043B\u043E\u0432\u0430 \u0432\u0438\u0432\u0447\u0435\u043D\u043E.",
            noSessions: "\u041D\u0435\u043C\u0430\u0454 \u0430\u043A\u0442\u0438\u0432\u043D\u0438\u0445 \u0441\u0435\u0441\u0456\u0439 \u0442\u0440\u0435\u043D\u0443\u0432\u0430\u043D\u043D\u044F.",
            today: "\u0421\u044C\u043E\u0433\u043E\u0434\u043D\u0456",
            start: "\u041F\u043E\u0447\u0430\u0442\u0438",
            sessionCompleted: "\u0422\u0440\u0435\u043D\u0443\u0432\u0430\u043D\u043D\u044F \u0443\u0441\u043F\u0456\u0448\u043D\u043E \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u043E!",
            loginAgain: "\u0411\u0443\u0434\u044C \u043B\u0430\u0441\u043A\u0430, \u0443\u0432\u0456\u0439\u0434\u0456\u0442\u044C \u0437\u043D\u043E\u0432\u0443.",
            failedLoad: "\u041D\u0435 \u0432\u0434\u0430\u043B\u043E\u0441\u044F \u0437\u0430\u0432\u0430\u043D\u0442\u0430\u0436\u0438\u0442\u0438 \u0434\u0430\u043D\u0456",
            failedUpdate: "\u041F\u043E\u043C\u0438\u043B\u043A\u0430 \u043E\u043D\u043E\u0432\u043B\u0435\u043D\u043D\u044F \u043F\u0440\u043E\u0433\u0440\u0435\u0441\u0443 \u0441\u043B\u043E\u0432\u0430 \u0443 Firestore:"
        }
    };
    return translations[currentLang]?.[key] || translations.en[key] || key;
}
// ============================================================================
// 3. ІНІЦІАЛІЗАЦІЯ СТОРІНКИ
// ============================================================================
document.addEventListener('DOMContentLoaded', ()=>{
    (0, _headerJs.initHeader)();
    (0, _i18NJs.initLanguagePicker)();
    initTrainingConsole();
    (0, _utilsJs.updateFlagAndLinksByUrl)();
    (0, _auth.onAuthStateChanged)((0, _firebaseJs.auth), async (user)=>{
        if (user) {
            await (0, _headerJs.loadHeaderUserData)(user);
            await loadAndProcessTrainingData();
        } else window.location.href = './index.html';
    });
});
// ============================================================================
// 4. ДОПОМІЖНІ ФУНКЦІЇ ДАТ ТА ФОРМАТУВАННЯ
// ============================================================================
// Отримати сьогоднішню дату у форматі 'YYYY-MM-DD'
function getTodayString() {
    let today = new Date();
    let year = today.getFullYear();
    let month = String(today.getMonth() + 1).padStart(2, '0');
    let day = String(today.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}
// Додати певну кількість днів до дати та отримати 'YYYY-MM-DD'
function calculateNextReviewDate(daysToAdd) {
    let date = new Date();
    date.setDate(date.getDate() + daysToAdd);
    let year = date.getFullYear();
    let month = String(date.getMonth() + 1).padStart(2, '0');
    let day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}
// ============================================================================
// 5. ЗАВАНТАЖЕННЯ ТА ОБРОБКА ДАНИХ ІЗ FIRESTORE
// ============================================================================
async function loadAndProcessTrainingData() {
    const trainingGroup = document.querySelector('.training-group');
    if (!trainingGroup) return;
    trainingGroup.innerHTML = `<p class="loading-text" style="color: white; text-align: center;">${getTrainingTranslation('loadingSchedule')}</p>`;
    try {
        const user = (0, _firebaseJs.auth).currentUser;
        const rawLang = localStorage.getItem('lingoiq_lang') || 'en';
        const currentLang = rawLang.substring(0, 2).toLowerCase();
        if (!user) {
            alert(getTrainingTranslation('loginAgain'));
            return;
        }
        const userDocRef = (0, _firestore.doc)((0, _firebaseJs.db), 'users', user.uid);
        const docSnap = await (0, _firestore.getDoc)(userDocRef);
        if (!docSnap.exists()) {
            trainingGroup.innerHTML = `<p class="empty-text" style="color: white; text-align: center;">${getTrainingTranslation('noWords')}</p>`;
            return;
        }
        const data = docSnap.data();
        const languagesArray = data.languages || [];
        const langObj = languagesArray.find((l)=>l.code.toLowerCase() === currentLangCode.toLowerCase());
        if (!langObj) {
            trainingGroup.innerHTML = `<p class="empty-text" style="color: white; text-align: center;">${getTrainingTranslation('noLanguage')}</p>`;
            return;
        }
        // Читаємо слова з масиву `words` або резервного `glossary`
        allLanguageWords = langObj.words || langObj.glossary || [];
        if (allLanguageWords.length === 0) {
            trainingGroup.innerHTML = `<p class="empty-text" style="color: white; text-align: center;">${getTrainingTranslation('noWordsAdded')}</p>`;
            return;
        }
        // Фільтруємо: виключаємо слова зі статусом "Studied" або "learned" (вивчено)
        activeTrainingWords = allLanguageWords.filter((word)=>{
            const st = (word.status || '').toLowerCase();
            return st !== 'studied' && st !== 'learned';
        });
        if (activeTrainingWords.length === 0) {
            trainingGroup.innerHTML = `<p class="empty-text" style="color: white; text-align: center;">${getTrainingTranslation('allLearned')}</p>`;
            return;
        }
        // Групуємо слова за датами (nextReviewDate), а якщо її нема — ставимо сьогодні
        groupedWordsByDate = {};
        activeTrainingWords.forEach((wordObj)=>{
            const dateKey = wordObj.nextReviewDate || getTodayString();
            if (!groupedWordsByDate[dateKey]) groupedWordsByDate[dateKey] = [];
            groupedWordsByDate[dateKey].push(wordObj);
        });
        renderTrainingBlocks();
    } catch (error) {
        console.error('Error loading training data:', error);
        trainingGroup.innerHTML = `<p class="error-text" style="color: red; text-align: center;">${getTrainingTranslation('failedLoad')}: ${error.message}</p>`;
    }
}
// ============================================================================
// 6. РЕНДЕРИНГ КАРТОК ДАТ НА ГОЛОВНІЙ СТОРІНЦІ
// ============================================================================
function renderTrainingBlocks() {
    const trainingGroup = document.querySelector('.training-group');
    if (!trainingGroup) return;
    trainingGroup.innerHTML = '';
    const todayStr = getTodayString();
    // Сортуємо дати від найранішої до найпізнішої
    const sortedDateKeys = Object.keys(groupedWordsByDate).sort((a, b)=>new Date(a) - new Date(b));
    if (sortedDateKeys.length === 0) {
        trainingGroup.innerHTML = `<p class="empty-text" style="color: white; text-align: center;">${getTrainingTranslation('noSessions')}</p>`;
        return;
    }
    sortedDateKeys.forEach((dateKey)=>{
        const blockEl = document.createElement('div');
        blockEl.className = 'training-block';
        const iconEl = document.createElement('img');
        iconEl.className = 'training-block__icon';
        iconEl.src = 'https://cdn-icons-png.flaticon.com/128/16994/16994368.png';
        iconEl.alt = 'Repeating icon';
        const dateTitleEl = document.createElement('h2');
        dateTitleEl.className = 'training-block__date';
        const startBtn = document.createElement('button');
        startBtn.className = 'training-block__button';
        // Логіка станів (Today, Overdue, Майбутні дати)
        if (dateKey === todayStr) {
            dateTitleEl.textContent = getTrainingTranslation('today');
            startBtn.textContent = getTrainingTranslation('start');
            startBtn.disabled = false;
            startBtn.addEventListener('click', ()=>startTrainingSession(dateKey));
        } else if (dateKey < todayStr) {
            dateTitleEl.textContent = `(${dateKey})`;
            startBtn.style.background = 'linear-gradient(90deg, #FF4D4D 0%, #C90000 100%)';
            startBtn.textContent = getTrainingTranslation('start');
            startBtn.addEventListener('click', ()=>startTrainingSession(dateKey));
        } else {
            dateTitleEl.textContent = dateKey;
            startBtn.style.background = 'linear-gradient(135deg, #7E8AF4 22%, #6C6C6C 85%)';
            startBtn.style.cursor = 'not-allowed';
            startBtn.disabled = true;
            startBtn.textContent = getTrainingTranslation('start');
        }
        blockEl.appendChild(iconEl);
        blockEl.appendChild(dateTitleEl);
        blockEl.appendChild(startBtn);
        trainingGroup.appendChild(blockEl);
    });
}
// ============================================================================
// 7. ЛОГІКА ІНТЕРАКТИВНОГО ТРЕНАЖЕРА (ПОПАПУ)
// ============================================================================
function initTrainingConsole() {
    const consoleEl = document.querySelector('.training-console');
    const backBtn = document.querySelector('.training-console__back-btn');
    const translationElement = document.querySelector('.training-console__translation-element');
    const btnKnown = document.querySelector('.training-console__btn--known');
    const btnPractice = document.querySelector('.training-console__btn--practice');
    const btnUnknown = document.querySelector('.training-console__btn--unknown');
    if (!consoleEl) return;
    // Кнопка Back всередині попапу
    if (backBtn) backBtn.addEventListener('click', ()=>{
        closeTrainingConsole();
    });
    // Підглядання перекладу при кліку на контейнер перекладу
    if (translationElement) translationElement.addEventListener('click', ()=>{
        const translationWordEl = document.querySelector('.training-console__translation-word');
        if (translationWordEl) {
            translationWordEl.classList.remove('disable');
            translationWordEl.classList.toggle('visible');
        }
    });
    // Обробка відповідей користувача
    if (btnKnown) btnKnown.addEventListener('click', ()=>handleAnswerAction('known'));
    if (btnPractice) btnPractice.addEventListener('click', ()=>handleAnswerAction('practice'));
    if (btnUnknown) btnUnknown.addEventListener('click', ()=>handleAnswerAction('unknown'));
}
function startTrainingSession(dateKey) {
    currentActiveDateKey = dateKey;
    currentSessionWords = [
        ...groupedWordsByDate[dateKey]
    ];
    currentWordIndex = 0;
    const consoleEl = document.querySelector('.training-console');
    if (consoleEl) {
        consoleEl.classList.remove('disable'); // Про всяк випадок прибираємо disable
        consoleEl.classList.add('active'); // Активуємо flex-відображення через клас active
    }
    renderCurrentWord();
}
function closeTrainingConsole() {
    const consoleEl = document.querySelector('.training-console');
    if (consoleEl) {
        consoleEl.classList.remove('active');
        consoleEl.classList.add('disable'); // Повертаємо приховування
    }
    loadAndProcessTrainingData(); // Перезавантажуємо головний екран
}
function renderCurrentWord() {
    const currentWordEl = document.querySelector('.training-console__main-word');
    const translationWordEl = document.querySelector('.training-console__translation-word');
    const numberEl = document.getElementById('training-console-number');
    const totalEl = document.getElementById('training-console-total-number');
    if (currentWordIndex >= currentSessionWords.length) {
        alert(getTrainingTranslation('sessionCompleted'));
        closeTrainingConsole();
        return;
    }
    const wordData = currentSessionWords[currentWordIndex];
    if (currentWordEl) currentWordEl.textContent = wordData.word || wordData.title || '';
    if (translationWordEl) {
        translationWordEl.textContent = wordData.translation || wordData.paragraf || '';
        translationWordEl.classList.remove('visible');
        translationWordEl.classList.add('disable'); // Ховаємо переклад для нового слова
    }
    if (numberEl) numberEl.textContent = currentWordIndex + 1;
    if (totalEl) totalEl.textContent = currentSessionWords.length;
}
// ============================================================================
// 8. ОБРОБКА КНОПОК ТРЕНАЖЕРА ТА ЗБЕРЕЖЕННЯ В FIRESTORE
// ============================================================================
async function handleAnswerAction(actionType) {
    if (currentWordIndex >= currentSessionWords.length) return;
    let currentWord = currentSessionWords[currentWordIndex];
    let nextStage = Number(currentWord.stage) || 1;
    let newStatus = currentWord.status || "Study";
    if (actionType === 'known') {
        if (nextStage < 6) {
            nextStage += 1;
            if (nextStage >= 2) newStatus = "Study";
        } else if (nextStage === 6) newStatus = "Studied";
    } else if (actionType === 'practice') nextStage = Number(currentWord.stage) || 1;
    else if (actionType === 'unknown') {
        nextStage = 1;
        newStatus = "Study";
    }
    // Розраховуємо нову дату повторення від сьогоднішнього дня
    const daysToAdd = REVIEW_STAGES[nextStage];
    const newReviewDate = calculateNextReviewDate(daysToAdd);
    // Оновлюємо об'єкт слова
    currentWord.stage = nextStage;
    currentWord.status = newStatus;
    currentWord.nextReviewDate = newReviewDate;
    // Оновлюємо в загальному масиві всіх слів мови
    const globalIndex = allLanguageWords.findIndex((w)=>w.id && w.id === currentWord.id || w.word && w.word === currentWord.word);
    if (globalIndex !== -1) allLanguageWords[globalIndex] = {
        ...currentWord
    };
    // Зберігаємо зміни у Firestore
    await saveWordsToFirestore();
    // Переходимо до наступного слова
    currentWordIndex++;
    renderCurrentWord();
}
async function saveWordsToFirestore() {
    try {
        const user = (0, _firebaseJs.auth).currentUser;
        if (!user) return;
        const userDocRef = (0, _firestore.doc)((0, _firebaseJs.db), 'users', user.uid);
        const docSnap = await (0, _firestore.getDoc)(userDocRef);
        if (!docSnap.exists()) return;
        let userData = docSnap.data();
        let languagesArray = userData.languages || [];
        let langObjIndex = languagesArray.findIndex((l)=>l.code.toLowerCase() === currentLangCode.toLowerCase());
        if (langObjIndex !== -1) {
            languagesArray[langObjIndex].words = allLanguageWords;
            languagesArray[langObjIndex].glossary = allLanguageWords; // Синхронізуємо обидва масиви
            userData.languages = languagesArray;
            await (0, _firestore.setDoc)(userDocRef, userData, {
                merge: true
            });
        }
    } catch (error) {
        console.error(getTrainingTranslation('failedUpdate'), error);
    }
}

},{"./firebase.js":"8uCPj","firebase/auth":"4ZBbi","firebase/firestore":"3RBs1","./header.js":"7clXR","./utils.js":"bMpAD","./i18n.js":"lQCzu"}],"7clXR":[function(require,module,exports,__globalThis) {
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

},{}],"bMpAD":[function(require,module,exports,__globalThis) {
// ============================================================================
// ДОПОМІЖНІ ФУНКЦІЇ (UTILS.JS)
// ============================================================================
var parcelHelpers = require("@parcel/transformer-js/src/esmodule-helpers.js");
parcelHelpers.defineInteropFlag(exports);
parcelHelpers.export(exports, "updateFlagAndLinksByUrl", ()=>updateFlagAndLinksByUrl);
function updateFlagAndLinksByUrl() {
    const urlParams = new URLSearchParams(window.location.search);
    const langCode = (urlParams.get('lang') || 'en').toLowerCase();
    const upperCode = langCode.toUpperCase();
    const flagMap = {
        en: 'gb',
        uk: 'ua',
        ja: 'jp',
        da: 'dk',
        sv: 'se',
        el: 'gr',
        cs: 'cz',
        et: 'ee'
    };
    const countryCode = flagMap[langCode] || langCode;
    const flagUrl = `https://flagcdn.com/${countryCode}.svg`;
    const flagHeader = document.querySelector('.header__lang-flag');
    const flagImg = document.querySelector('.languge-falg');
    if (flagHeader) {
        flagHeader.src = flagUrl;
        flagHeader.alt = `${upperCode} Flag`;
    }
    if (flagImg) {
        flagImg.src = flagUrl;
        flagImg.alt = `${upperCode} Flag`;
    }
    const navLinks = document.querySelectorAll('.home-navigation__link');
    navLinks.forEach((link)=>{
        const currentHref = link.getAttribute('href');
        if (currentHref && !currentHref.startsWith('#') && !currentHref.startsWith('http')) {
            const baseUrl = currentHref.split('?')[0];
            link.setAttribute('href', `${baseUrl}?lang=${langCode}`);
        }
    });
}

},{"@parcel/transformer-js/src/esmodule-helpers.js":"jnFvT"}]},["d5VnF","i0kAS"], "i0kAS", "parcelRequiree231", {}, "./", "/")

//# sourceMappingURL=training-center.3b739182.js.map
