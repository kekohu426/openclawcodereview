@echo off
cd /d D:\dev\openclaw-explorer
echo 正在安装依赖...
call npm install
echo.
echo 正在启动服务器...
start http://localhost:3000
call npm run dev
