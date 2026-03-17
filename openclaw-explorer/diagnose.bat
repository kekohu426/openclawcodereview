@echo off
echo ========================================
echo OpenClaw Explorer 诊断工具
echo ========================================
echo.

echo [1/5] 检查 Node.js 版本...
node --version
echo.

echo [2/5] 检查 npm 版本...
npm --version
echo.

echo [3/5] 检查项目文件...
if exist "src\main.tsx" (
    echo ✓ src\main.tsx 存在
) else (
    echo ✗ src\main.tsx 不存在
)

if exist "src\App.tsx" (
    echo ✓ src\App.tsx 存在
) else (
    echo ✗ src\App.tsx 不存在
)

if exist "index.html" (
    echo ✓ index.html 存在
) else (
    echo ✗ index.html 不存在
)

if exist "node_modules" (
    echo ✓ node_modules 存在
) else (
    echo ✗ node_modules 不存在
)
echo.

echo [4/5] 检查端口 3000 是否被占用...
netstat -ano | findstr :3000
echo.

echo [5/5] 尝试访问 localhost:3000...
curl -s -o nul -w "HTTP 状态码: %%{http_code}\n" http://localhost:3000 2>nul
if errorlevel 1 (
    echo ✗ 无法连接到 localhost:3000
    echo.
    echo 可能的原因:
    echo 1. 开发服务器未启动
    echo 2. 端口被防火墙阻止
    echo 3. 编译错误导致服务器崩溃
) else (
    echo ✓ 成功连接到 localhost:3000
)
echo.

echo ========================================
echo 诊断完成
echo ========================================
pause
