@echo off
cd /d "%~dp0"
rem Choi tai http://localhost:8771 (dung Python co san)
start "" http://localhost:8771
py -3 -m http.server 8771 --bind 127.0.0.1
