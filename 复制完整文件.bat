@echo off
chcp 65001 >nul
echo ========================================
echo 复制完整项目文件到 D 盘
echo ========================================
echo.

echo 正在复制文件...

REM 复制所有页面文件
xcopy "C:\Users\ke'ko\openclaw-explorer\src\pages\*.*" "D:\dev\openclaw-explorer\src\pages\" /E /I /H /Y

REM 复制所有组件文件
xcopy "C:\Users\ke'ko\openclaw-explorer\src\components\*.*" "D:\dev\openclaw-explorer\src\components\" /E /I /H /Y

REM 复制配置文件
copy "C:\Users\ke'ko\openclaw-explorer\tailwind.config.js" "D:\dev\openclaw-explorer\" /Y
copy "C:\Users\ke'ko\openclaw-explorer\postcss.config.js" "D:\dev\openclaw-explorer\" /Y
copy "C:\Users\ke'ko\openclaw-explorer\src\index.css" "D:\dev\openclaw-explorer\src\" /Y
copy "C:\Users\ke'ko\openclaw-explorer\src\App.tsx" "D:\dev\openclaw-explorer\src\" /Y

REM 复制 main.tsx（完整版本）
copy "C:\Users\ke'ko\openclaw-explorer\src\main.backup.tsx" "D:\dev\openclaw-explorer\src\main.tsx" /Y

echo.
echo ========================================
echo ✅ 复制完成！
echo ========================================
echo.
echo 现在重启开发服务器...
cd /d D:\dev\openclaw-explorer
npm run dev

pause
