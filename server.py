#!/usr/bin/env python3
"""
簡單的本地HTTP伺服器，用於測試靜態網頁
使用方法：python server.py
然後在瀏覽器開啟 http://localhost:8000
"""

import http.server
import socketserver
import os
import webbrowser
from pathlib import Path

PORT = 8000

class MyHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        # 添加CORS標頭以支援本地開發
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        super().end_headers()

    def guess_type(self, path):
        # 確保markdown檔案正確的content-type
        if path.endswith('.md'):
            return 'text/plain; charset=utf-8'
        return super().guess_type(path)

def main():
    # 確保在正確的目錄中運行
    script_dir = Path(__file__).parent
    os.chdir(script_dir)

    try:
        with socketserver.TCPServer(("", PORT), MyHTTPRequestHandler) as httpd:
            print(f"✅ 本地伺服器已啟動")
            print(f"🌐 請在瀏覽器中開啟: http://localhost:{PORT}")
            print(f"📁 服務目錄: {script_dir}")
            print(f"⏹️  按 Ctrl+C 停止伺服器")
            print("-" * 50)

            # 自動開啟瀏覽器
            try:
                webbrowser.open(f'http://localhost:{PORT}')
            except:
                pass

            httpd.serve_forever()

    except KeyboardInterrupt:
        print("\n🛑 伺服器已停止")
    except OSError as e:
        if e.errno == 48:  # Address already in use
            print(f"❌ 端口 {PORT} 已被佔用，請嘗試關閉其他服務或使用不同端口")
        else:
            print(f"❌ 啟動伺服器時發生錯誤: {e}")

if __name__ == "__main__":
    main()