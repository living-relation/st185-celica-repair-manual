/* Classic (non-module) boot for PDF.js.
 *
 * Chromium / WebView2 refuse <script type="module"> when the server sends
 * the wrong Content-Type for .mjs (common on Windows Python / old exes).
 * fetch() does not care about that header, so we pull the bundles as text,
 * wrap them in JavaScript blobs, and import those instead.
 */
(function () {
  "use strict";

  function toBlobUrl(text) {
    return URL.createObjectURL(new Blob([text], { type: "text/javascript" }));
  }

  async function fetchText(rel) {
    const url = new URL(rel, window.location.href);
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error("PDF.js boot could not load " + rel + " (" + res.status + ")");
    }
    return res.text();
  }

  async function boot() {
    const [pdfText, workerText, sandboxText, viewerText] = await Promise.all([
      fetchText("../build/pdf.mjs"),
      fetchText("../build/pdf.worker.mjs"),
      fetchText("../build/pdf.sandbox.mjs"),
      fetchText("./viewer.mjs"),
    ]);

    const pdfBlob = toBlobUrl(pdfText);
    const workerBlob = toBlobUrl(workerText);
    const sandboxBlob = toBlobUrl(sandboxText);
    const viewerBlob = toBlobUrl(viewerText);

    await import(pdfBlob);

    // open() copies AppOptions.workerSrc onto GlobalWorkerOptions. Keep the
    // blob no matter what the stock default path says.
    let workerSrc = workerBlob;
    Object.defineProperty(globalThis.pdfjsLib.GlobalWorkerOptions, "workerSrc", {
      configurable: true,
      get: function () { return workerSrc; },
      set: function () { workerSrc = workerBlob; },
    });

    await import(viewerBlob);

    const Opt = window.PDFViewerApplicationOptions;
    if (Opt) {
      const rawGet = Opt.get.bind(Opt);
      Opt.get = function (name) {
        if (name === "workerSrc") return workerBlob;
        if (name === "sandboxBundleSrc") return sandboxBlob;
        return rawGet(name);
      };
      const rawGetAll = Opt.getAll.bind(Opt);
      Opt.getAll = function (kind, defaultOnly) {
        const all = rawGetAll(kind, defaultOnly);
        if (all && Object.prototype.hasOwnProperty.call(all, "workerSrc")) {
          all.workerSrc = workerBlob;
        }
        if (all && Object.prototype.hasOwnProperty.call(all, "sandboxBundleSrc")) {
          all.sandboxBundleSrc = sandboxBlob;
        }
        return all;
      };
      Opt.setAll({
        workerSrc: workerBlob,
        sandboxBundleSrc: sandboxBlob,
        disablePreferences: true,
      });
    }
  }

  boot().catch(function (err) {
    console.error(err);
    var msg = document.createElement("pre");
    msg.style.cssText = "padding:1rem;color:#b00020;white-space:pre-wrap";
    msg.textContent = String(err && err.stack || err);
    document.body.appendChild(msg);
  });
})();
