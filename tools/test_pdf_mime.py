"""Prove PDF.js modules keep a JavaScript MIME type even when the OS lies.

On many Windows installs, mimetypes.guess_type('.mjs') returns
application/octet-stream or text/plain. Chromium then refuses to run the
module and the in-app PDF page stays blank. The app server must force the
type itself.
"""
from __future__ import annotations

import importlib.util
import sys
import tempfile
import threading
import urllib.request
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
APP_PY = ROOT / "celica-manual" / "build" / "app.py"


def load_app():
    spec = importlib.util.spec_from_file_location("celica_app", APP_PY)
    mod = importlib.util.module_from_spec(spec)
    # app.py calls find_base() at import time; run from repo root layout.
    sys.path.insert(0, str(APP_PY.parent))
    spec.loader.exec_module(mod)
    return mod


def main() -> int:
    failed = 0

    def check(name: str, cond: bool) -> None:
        nonlocal failed
        if cond:
            print("ok", name)
        else:
            failed += 1
            print("FAIL", name)

    # Simulate a broken Windows registry before importing anything that reads it.
    import mimetypes
    real_guess = mimetypes.guess_type

    def broken_guess(path, strict=True):
        p = str(path).lower()
        if p.endswith(".mjs"):
            return ("application/octet-stream", None)
        if p.endswith(".js"):
            return ("text/plain", None)
        return real_guess(path, strict)

    mimetypes.guess_type = broken_guess

    # Stock handler follows the broken map.
    stock = SimpleHTTPRequestHandler
    stock_inst = stock.__new__(stock)
    check("stock handler fails for .mjs under broken OS map",
          stock_inst.guess_type("/x.mjs") == "application/octet-stream")
    check("stock handler fails for .js under broken OS map",
          stock_inst.guess_type("/x.js") == "text/plain")

    app = load_app()
    handler = app.Handler.__new__(app.Handler)
    check("app handler forces .mjs to text/javascript",
          handler.guess_type("/shared/pdfjs/web/viewer.mjs") == "text/javascript")
    check("app handler forces .js to text/javascript",
          handler.guess_type("/shared/boot.js") == "text/javascript")
    check("app handler still serves PDF as application/pdf",
          handler.guess_type("/manuals/Generator.pdf") == "application/pdf")

    # Live HTTP responses under the broken map.
    with tempfile.TemporaryDirectory() as tmp:
        tmp_path = Path(tmp)
        (tmp_path / "probe.mjs").write_text("export const ok = 1;\n", encoding="utf-8")
        (tmp_path / "probe.js").write_text("window.ok = 1;\n", encoding="utf-8")

        class BrokenStock(SimpleHTTPRequestHandler):
            def log_message(self, *args):
                pass

        # Prove stock server is wrong…
        stock_httpd = ThreadingHTTPServer(
            ("127.0.0.1", 0),
            lambda *a, **k: BrokenStock(*a, directory=str(tmp_path), **k),
        )
        threading.Thread(target=stock_httpd.serve_forever, daemon=True).start()
        port = stock_httpd.server_address[1]
        with urllib.request.urlopen(f"http://127.0.0.1:{port}/probe.mjs") as r:
            check("stock HTTP serves .mjs as octet-stream",
                  r.headers.get_content_type() == "application/octet-stream")
        stock_httpd.shutdown()

        # …and the app handler is right.
        app_httpd = ThreadingHTTPServer(
            ("127.0.0.1", 0),
            lambda *a, **k: app.Handler(*a, directory=str(tmp_path), **k),
        )
        threading.Thread(target=app_httpd.serve_forever, daemon=True).start()
        port = app_httpd.server_address[1]
        with urllib.request.urlopen(f"http://127.0.0.1:{port}/probe.mjs") as r:
            check("app HTTP serves .mjs as text/javascript",
                  r.headers.get_content_type() == "text/javascript")
        with urllib.request.urlopen(f"http://127.0.0.1:{port}/probe.js") as r:
            check("app HTTP serves .js as text/javascript",
                  r.headers.get_content_type() == "text/javascript")
        app_httpd.shutdown()

    boot = ROOT / "shared" / "pdfjs" / "web" / "boot-pdfjs.js"
    viewer = (ROOT / "shared" / "pdfjs" / "web" / "viewer.html").read_text(encoding="utf-8")
    check("viewer.html uses boot-pdfjs.js", "boot-pdfjs.js" in viewer)
    check("viewer.html no longer loads .mjs as type=module",
          'src="../build/pdf.mjs" type="module"' not in viewer
          and 'src="viewer.mjs" type="module"' not in viewer)
    check("boot-pdfjs.js exists", boot.is_file())

    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
