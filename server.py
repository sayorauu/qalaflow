#!/usr/bin/env python3
"""QalaFlow: static site + small API for passenger reports.

Runs on plain Python. The AI assistant runs in the visitor's browser (assets/ai-local.js), not here.

Run:  python3 server.py            -> http://localhost:8000
      PORT=9000 python3 server.py

API
  GET  /api/reports?hours=3          -> {"now", "reports": [{stop, type, route, t}]}   (up to 7 days)
  GET  /api/history?stops=1,2        -> {"now", "reports": [...]}   all reports for up to 20 stops, 60 days
  POST /api/reports                  <- {"stop": <osm id>, "type": "refused"|"wait"|"free", "route": "12"}
  GET  /api/reviews                  -> {"reviews": [...]}   newest first, up to 60
  POST /api/reviews                  <- {"name": "Айгерим", "role": "passenger"|"city", "text": "..."}
Storage: with DATABASE_URL set (the hosted site on Render), reports and reviews live in Postgres;
without it (running on your computer) they are kept in reports.json and reviews.json next to this file.
Reports are kept for 60 days.
"""
import json
import os
import re
import threading
import time
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlparse, parse_qs


ROOT = os.path.dirname(os.path.abspath(__file__))
REPORTS_FILE = os.path.join(ROOT, "reports.json")
REVIEWS_FILE = os.path.join(ROOT, "reviews.json")
KEEP_REPORTS_MS = 60 * 24 * 3600 * 1000
COOLDOWN_MS = 60 * 1000
PRIVATE = {"/reports.json", "/server.py", "/AI-SETUP.md", "/reports.json.tmp", "/reviews.json", "/reviews.json.tmp"}

with open(os.path.join(ROOT, "data", "stops.json"), encoding="utf-8") as f:
    STOPS = {s[0]: (s[1], s[2], s[3]) for s in json.load(f)["stops"]}  # id -> (lat, lon, name)
STOP_IDS = set(STOPS)

lock = threading.Lock()
recent = {}


def now_ms():
    return int(time.time() * 1000)


def load(path):
    try:
        with open(path, encoding="utf-8") as f:
            return json.load(f)
    except (OSError, ValueError):
        return []


def save(path, items):
    tmp = path + ".tmp"
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(items, f, ensure_ascii=False)
    os.replace(tmp, path)


class FileStore:
    """Local runs: JSON files next to server.py."""
    name = "файлы reports.json / reviews.json"
    paths = {"report": REPORTS_FILE, "review": REVIEWS_FILE}

    def load(self, kind):
        return load(self.paths[kind])

    def add(self, kind, item, everything):
        save(self.paths[kind], everything)


class PgStore:
    """Hosted runs: one Postgres table, so reports survive restarts and new deploys."""
    name = "база данных Postgres"

    def __init__(self, url):
        import psycopg  # only needed on the hosting
        self.psycopg, self.url = psycopg, url
        self.conn = None
        self._run("CREATE TABLE IF NOT EXISTS qf_items (id BIGSERIAL PRIMARY KEY, kind TEXT NOT NULL, t BIGINT NOT NULL, data JSONB NOT NULL)")
        self._run("CREATE INDEX IF NOT EXISTS qf_items_kind_t ON qf_items (kind, t)")
        self._run("DELETE FROM qf_items WHERE kind = 'report' AND t < %s", (now_ms() - KEEP_REPORTS_MS,))

    def _run(self, sql, args=(), fetch=False):
        for attempt in (1, 2):  # reconnect once if the database dropped the connection
            try:
                if self.conn is None or self.conn.closed:
                    self.conn = self.psycopg.connect(self.url, autocommit=True)
                with self.conn.cursor() as cur:
                    cur.execute(sql, args)
                    return cur.fetchall() if fetch else None
            except self.psycopg.OperationalError:
                self.conn = None
                if attempt == 2:
                    raise

    def load(self, kind):
        rows = self._run("SELECT data FROM qf_items WHERE kind = %s ORDER BY t", (kind,), fetch=True)
        return [r[0] for r in rows]

    def add(self, kind, item, everything):
        self._run("INSERT INTO qf_items (kind, t, data) VALUES (%s, %s, %s::jsonb)", (kind, item["t"], json.dumps(item, ensure_ascii=False)))


store = PgStore(os.environ["DATABASE_URL"]) if os.environ.get("DATABASE_URL") else FileStore()


def clean_text(s, limit):
    s = re.sub(r"\s+", " ", str(s or "")).strip()
    return s[:limit]


reports = [r for r in store.load("report") if now_ms() - r.get("t", 0) < KEEP_REPORTS_MS]
reviews = store.load("review")[-500:]


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *a, **kw):
        super().__init__(*a, directory=ROOT, **kw)

    def log_message(self, fmt, *args):
        pass

    def end_headers(self):
        # Site files and the stop list are rechecked on every visit, so an update reaches people at once
        if self.path.split("?")[0].endswith((".html", ".js", ".css", ".json", "/")) and not self.path.startswith("/api/"):
            self.send_header("Cache-Control", "no-cache")
        super().end_headers()

    def send_json(self, code, obj):
        body = json.dumps(obj, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def read_json(self):
        n = int(self.headers.get("Content-Length", "0"))
        if n > 4000:
            raise ValueError("too big")
        return json.loads(self.rfile.read(n) or b"{}")

    def client(self):
        return self.headers.get("X-Forwarded-For", self.client_address[0]).split(",")[0].strip()

    def throttle(self, key):
        t = now_ms()
        if t - recent.get(key, 0) < COOLDOWN_MS:
            return True
        recent[key] = t
        return False

    def do_GET(self):
        u = urlparse(self.path)
        if u.path in PRIVATE:
            return self.send_json(404, {"error": "not found"})
        if u.path == "/api/reports":
            try:
                hours = min(168.0, max(0.25, float(parse_qs(u.query).get("hours", ["3"])[0])))
            except ValueError:
                hours = 3.0
            since = now_ms() - int(hours * 3600 * 1000)
            with lock:
                items = [r for r in reports if r["t"] >= since]
            return self.send_json(200, {"now": now_ms(), "reports": items})
        if u.path == "/api/reviews":
            with lock:
                items = list(reversed(reviews[-60:]))
            return self.send_json(200, {"reviews": items})
        if u.path == "/api/history":
            try:
                ids = {int(x) for x in parse_qs(u.query).get("stops", [""])[0].split(",") if x.strip()}
            except ValueError:
                return self.send_json(400, {"error": "Неверный список остановок"})
            if not ids or len(ids) > 20:
                return self.send_json(400, {"error": "Укажите от 1 до 20 остановок"})
            with lock:
                items = [r for r in reports if r["stop"] in ids]
            return self.send_json(200, {"now": now_ms(), "reports": items})
        return super().do_GET()

    def do_POST(self):
        path = urlparse(self.path).path
        try:
            data = self.read_json()
        except (ValueError, TypeError):
            return self.send_json(400, {"error": "Неверный формат запроса"})

        if path == "/api/reports":
            try:
                stop = int(data.get("stop"))
            except (TypeError, ValueError):
                return self.send_json(400, {"error": "Не выбрана остановка"})
            kind = data.get("type")
            route = clean_text(data.get("route"), 4)
            if stop not in STOP_IDS:
                return self.send_json(400, {"error": "Такой остановки нет"})
            if kind not in ("refused", "wait", "free"):
                return self.send_json(400, {"error": "Неизвестный тип отметки"})
            if route and not re.fullmatch(r"[0-9]{1,3}[А-Яа-яA-Za-z]?", route):
                return self.send_json(400, {"error": "Номер маршрута: до трёх цифр и, при необходимости, буква"})
            with lock:
                if self.throttle(("r", self.client(), stop, kind, route)):
                    return self.send_json(429, {"error": "Вы уже отправили такую отметку минуту назад"})
                item = {"stop": stop, "type": kind, "route": route, "t": now_ms()}
                reports.append(item)
                reports[:] = [r for r in reports if item["t"] - r["t"] < KEEP_REPORTS_MS]
                store.add("report", item, reports)
            return self.send_json(201, item)

        if path == "/api/reviews":
            text = clean_text(data.get("text"), 400)
            name = clean_text(data.get("name"), 40) or "Пассажир"
            role = data.get("role") if data.get("role") in ("passenger", "city") else "passenger"
            if len(text) < 10:
                return self.send_json(400, {"error": "Напишите хотя бы пару предложений"})
            with lock:
                if self.throttle(("review", self.client())):
                    return self.send_json(429, {"error": "Вы уже отправили отзыв минуту назад"})
                item = {"name": name, "role": role, "text": text, "t": now_ms()}
                reviews.append(item)
                reviews[:] = reviews[-500:]
                store.add("review", item, reviews)
            return self.send_json(201, item)

        return self.send_json(404, {"error": "not found"})


if __name__ == "__main__":
    port = int(os.environ.get("PORT", "8000"))
    host = os.environ.get("HOST", "0.0.0.0")
    print(f"QalaFlow: http://localhost:{port}  (хранилище: {store.name})", flush=True)
    ThreadingHTTPServer((host, port), Handler).serve_forever()
