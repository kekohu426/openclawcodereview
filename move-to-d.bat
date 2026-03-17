@echo off
chcp 65001 >nul
echo ========================================
echo 正在移动项目到 D:\dev\openclaw-explorer
echo ========================================
echo.

REM 创建目标目录
if not exist "D:\dev" mkdir "D:\dev"

REM 复制项目文件
echo 正在复制文件...
xcopy "C:\Users\ke'ko\openclaw-explorer" "D:\dev\openclaw-explorer\" /E /I /H /Y

echo.
echo ========================================
echo 复制完成！
echo ========================================
echo.
echo 现在启动开发服务器...
echo.

cd /d "D:\dev\openclaw-explorer"
npm run dev

pause
