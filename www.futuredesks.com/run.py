import http.server
import socketserver
import urllib.request
import urllib.error

PORT = 8081

class ProxyHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def send_error(self, code, message=None, explain=None):
        if code == 404:
            live_url = "https://www.futuredesks.com" + self.path
            print(f"Missing locally -> Proxying {self.path} to {live_url}")
            try:
                req = urllib.request.Request(live_url, headers={'User-Agent': 'Mozilla/5.0'})
                with urllib.request.urlopen(req) as response:
                    self.send_response(response.getcode())
                    for header, value in response.info().items():
                        if header.lower() not in ['transfer-encoding', 'connection', 'content-length']:
                            self.send_header(header, value)
                    body = response.read()
                    self.send_header('Content-Length', str(len(body)))
                    self.end_headers()
                    self.wfile.write(body)
            except urllib.error.HTTPError as e:
                super().send_error(e.code, e.reason)
            except Exception as e:
                super().send_error(500, str(e))
        else:
            super().send_error(code, message, explain)

with socketserver.TCPServer(("", PORT), ProxyHTTPRequestHandler) as httpd:
    print("Serving with live proxy at port", PORT)
    httpd.serve_forever()
