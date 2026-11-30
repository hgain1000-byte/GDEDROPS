#!/usr/bin/env python3
"""GDEDROPS static server — identical to http.server but disables caching so
the preview proxy/browsers always fetch the freshest assets."""
import http.server
import functools

class NoCacheHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0")
        self.send_header("Pragma", "no-cache")
        self.send_header("Expires", "0")
        super().end_headers()

    def log_message(self, fmt, *args):  # quieter logs
        pass

if __name__ == "__main__":
    handler = functools.partial(NoCacheHandler, directory="/home/user/gdedrops")
    with http.server.ThreadingHTTPServer(("0.0.0.0", 8000), handler) as srv:
        print("GDEDROPS server on :8000 (no-store)")
        srv.serve_forever()
