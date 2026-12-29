"""
Astrojit Temple Connect — Full-Stack Local/LAN Server (UI + Shared SQLite Backend)
Serves the UI at http://192.168.1.10:8000/ (no directory listing)
and persists shared platform data in SQLite (temple_connect.db) across all Wi-Fi devices.
"""
import json
import mimetypes
import os
import sqlite3
import threading
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import unquote, urlparse

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.path.join(BASE_DIR, "temple_connect.db")
INDEX_FILE = os.path.join(BASE_DIR, "index (1).html")
LOCK = threading.Lock()


def init_db():
    with sqlite3.connect(DB_PATH) as conn:
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS app_state (
                id INTEGER PRIMARY KEY CHECK (id = 1),
                data TEXT NOT NULL,
                version INTEGER NOT NULL DEFAULT 1,
                updated_at TEXT NOT NULL
            )
            """
        )
        conn.commit()


def get_state():
    with LOCK, sqlite3.connect(DB_PATH) as conn:
        row = conn.execute("SELECT data, version, updated_at FROM app_state WHERE id = 1").fetchone()
        if not row:
            return None, 0, None
        return row[0], row[1], row[2]


def save_state(raw_json):
    now = time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())
    with LOCK, sqlite3.connect(DB_PATH) as conn:
        row = conn.execute("SELECT version FROM app_state WHERE id = 1").fetchone()
        ver = (row[0] + 1) if row else 1
        conn.execute(
            """
            INSERT INTO app_state (id, data, version, updated_at)
            VALUES (1, ?, ?, ?)
            ON CONFLICT(id) DO UPDATE SET
                data = excluded.data,
                version = excluded.version,
                updated_at = excluded.updated_at
            """,
            (raw_json, ver, now),
        )
        conn.commit()
        return ver, now


class TempleConnectHandler(BaseHTTPRequestHandler):
    def log_message(self, fmt, *args):
        print(f"[{self.address_string()}] {fmt % args}", flush=True)

    def _send_json(self, obj, status=200):
        body = json.dumps(obj, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type, Authorization")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def _send_file(self, filepath):
        if not os.path.isfile(filepath):
            self.send_error(404, "File not found")
            return
        ctype, _ = mimetypes.guess_type(filepath)
        if filepath.endswith(".js"):
            ctype = "application/javascript; charset=utf-8"
        elif filepath.endswith(".html"):
            ctype = "text/html; charset=utf-8"
        elif not ctype:
            ctype = "application/octet-stream"
        with open(filepath, "rb") as f:
            data = f.read()
        self.send_response(200)
        self.send_header("Content-Type", ctype)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Cache-Control", "no-cache")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def do_OPTIONS(self):
        self.send_response(204)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type, Authorization")
        self.end_headers()

    def do_GET(self):
        parsed = urlparse(self.path)
        path = unquote(parsed.path)

        # --- Backend API Endpoints ---
        if path == "/api/health":
            raw, ver, upd = get_state()
            count = 0
            if raw:
                try:
                    count = len(json.loads(raw).get("temples", []))
                except Exception:
                    pass
            return self._send_json({"status": "ok", "backend": "sqlite", "version": ver, "temples": count, "updatedAt": upd})

        if path == "/api/version":
            _, ver, upd = get_state()
            return self._send_json({"version": ver, "updatedAt": upd})

        if path == "/api/state":
            raw, ver, upd = get_state()
            if not raw:
                return self._send_json({"empty": True, "version": 0, "data": None})
            return self._send_json({"empty": False, "version": ver, "updatedAt": upd, "data": json.loads(raw)})

        if path.startswith("/api/public/temples/"):
            slug = path.split("/api/public/temples/", 1)[1].strip("/").lower()
            raw, _, _ = get_state()
            if raw:
                try:
                    temples = json.loads(raw).get("temples", [])
                    match = next((t for t in temples if (t.get("slug") or "").lower() == slug or str(t.get("id")) == slug), None)
                    if match:
                        return self._send_json({"ok": True, "temple": match})
                except Exception:
                    pass
            return self._send_json({"ok": False, "error": "Temple not found"}, status=404)

        # --- Frontend UI & Static Assets ---
        if path in ("/", "/index.html", "/index (1).html"):
            return self._send_file(INDEX_FILE)

        # Safe static file resolution inside BASE_DIR
        rel = path.lstrip("/")
        if rel.startswith(".") or ".." in rel or rel.endswith(".db") or rel.endswith(".py"):
            return self.send_error(403, "Forbidden")
        target = os.path.normpath(os.path.join(BASE_DIR, rel))
        if not target.startswith(BASE_DIR):
            return self.send_error(403, "Forbidden")
        return self._send_file(target)

    def do_POST(self):
        parsed = urlparse(self.path)
        path = unquote(parsed.path)
        if path == "/api/state":
            try:
                length = int(self.headers.get("Content-Length", "0"))
                if length <= 0 or length > 25 * 1024 * 1024:
                    return self._send_json({"ok": False, "error": "Invalid payload size"}, status=400)
                body = self.rfile.read(length).decode("utf-8")
                parsed_json = json.loads(body)
                if not isinstance(parsed_json, dict) or "temples" not in parsed_json:
                    return self._send_json({"ok": False, "error": "Invalid state payload"}, status=400)
                ver, upd = save_state(json.dumps(parsed_json, ensure_ascii=False))
                return self._send_json({"ok": True, "version": ver, "updatedAt": upd})
            except Exception as e:
                return self._send_json({"ok": False, "error": str(e)}, status=400)
        return self._send_json({"ok": False, "error": "Not found"}, status=404)


if __name__ == "__main__":
    init_db()
    port = int(os.environ.get("PORT", "8000"))
    server = ThreadingHTTPServer(("0.0.0.0", port), TempleConnectHandler)
    print(f"Astrojit Temple Connect Full-Stack Server running on http://0.0.0.0:{port}/ (SQLite: {DB_PATH})", flush=True)
    server.serve_forever()
