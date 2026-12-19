"""
本地静态服务器：以正确的 UTF-8 / PDF / 音频 MIME 类型启动「黑喵德语」学习网站。
用法：
    python serve.py
    python serve.py --port 8080 --no-browser
"""
import argparse
import http.server
import os
import socketserver
import webbrowser


class GermanLearningHandler(http.server.SimpleHTTPRequestHandler):
    extensions_map = {
        **http.server.SimpleHTTPRequestHandler.extensions_map,
        '.html': 'text/html; charset=utf-8',
        '.js': 'application/javascript; charset=utf-8',
        '.mjs': 'application/javascript; charset=utf-8',
        '.css': 'text/css; charset=utf-8',
        '.json': 'application/json; charset=utf-8',
        '.svg': 'image/svg+xml',
        '.woff2': 'font/woff2',
        '.pdf': 'application/pdf',
        '.mp3': 'audio/mpeg',
        '.txt': 'text/plain; charset=utf-8',
        '.ico': 'image/x-icon',
    }

    def end_headers(self):
        self.send_header('Cache-Control', 'no-cache')
        super().end_headers()


def main():
    parser = argparse.ArgumentParser(description='启动黑喵德语本地学习网站')
    parser.add_argument('--port', type=int, default=8899, help='端口（默认 8899）')
    parser.add_argument('--no-browser', action='store_true', help='不自动打开浏览器')
    args = parser.parse_args()

    root = os.path.dirname(os.path.abspath(__file__))
    os.chdir(root)

    class ReusableTCPServer(socketserver.ThreadingTCPServer):
        allow_reuse_address = True

    with ReusableTCPServer(('127.0.0.1', args.port), GermanLearningHandler) as httpd:
        url = f'http://127.0.0.1:{args.port}/'
        print('============================================================')
        print(' 黑喵德语 · Schwarzkatze Deutsch 本地学习网站已启动')
        print(f' 地址: {url}')
        print(f' 目录: {root}')
        print(' 按 Ctrl+C 停止服务')
        print('============================================================')
        if not args.no_browser:
            try:
                webbrowser.open(url)
            except Exception:
                pass
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print('\n服务已停止。')


if __name__ == '__main__':
    main()
