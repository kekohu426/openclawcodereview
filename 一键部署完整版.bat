@echo off
chcp 65001 >nul
cls
echo.
echo ╔════════════════════════════════════════════════════════════╗
echo ║     OpenClaw Explorer - 完整版本部署脚本                  ║
echo ╚════════════════════════════════════════════════════════════╝
echo.
echo 正在复制完整项目文件...
echo.

cd /d "C:\Users\ke'ko\openclaw-explorer"

echo [1/4] 复制页面文件...
xcopy "src\pages" "D:\dev\openclaw-explorer\src\pages\" /E /I /H /Y /Q
if errorlevel 1 (
    echo ❌ 页面文件复制失败
    pause
    exit /b 1
)
echo ✓ 页面文件复制完成

echo [2/4] 复制组件文件...
xcopy "src\components" "D:\dev\openclaw-explorer\src\components\" /E /I /H /Y /Q
if errorlevel 1 (
    echo ❌ 组件文件复制失败
    pause
    exit /b 1
)
echo ✓ 组件文件复制完成

echo [3/4] 复制配置和样式文件...
copy "tailwind.config.js" "D:\dev\openclaw-explorer\" /Y >nul
copy "postcss.config.js" "D:\dev\openclaw-explorer\" /Y >nul
copy "src\index.css" "D:\dev\openclaw-explorer\src\" /Y >nul
copy "src\App.tsx" "D:\dev\openclaw-explorer\src\" /Y >nul
echo ✓ 配置文件复制完成

echo [4/4] 更新 main.tsx...
copy "src\main.backup.tsx" "D:\dev\openclaw-explorer\src\main.tsx" /Y >nul 2>&1
if errorlevel 1 (
    REM 如果 backup 不存在，使用原始的 main.tsx
    copy "src\main.tsx" "D:\dev\openclaw-explorer\src\main.tsx" /Y >nul
)
echo ✓ main.tsx 更新完成

echo.
echo ╔════════════════════════════════════════════════════════════╗
echo ║     ✅ 所有文件复制完成！                                  ║
echo ╚════════════════════════════════════════════════════════════╝
echo.
echo 现在启动开发服务器...
echo.

cd /d "D:\dev\openclaw-explorer"
start http://localhost:3000
npm run dev

pause
