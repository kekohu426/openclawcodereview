@echo off
chcp 65001 >nul
echo ========================================
echo OpenClaw Explorer - GitHub 部署脚本
echo ========================================
echo.

cd /d D:\dev\openclaw-explorer

echo [1/6] 初始化 Git 仓库...
git init
echo.

echo [2/6] 添加所有文件...
git add .
echo.

echo [3/6] 创建初始提交...
git commit -m "Initial commit: OpenClaw Explorer"
echo.

echo [4/6] 现在需要你创建 GitHub 仓库
echo.
echo 请按照以下步骤操作：
echo 1. 访问 https://github.com/new
echo 2. 仓库名称输入: openclaw-explorer
echo 3. 选择 Public（公开）
echo 4. 不要勾选任何初始化选项（README, .gitignore 等）
echo 5. 点击 "Create repository"
echo.
echo 创建完成后，GitHub 会显示一个 URL，类似：
echo https://github.com/你的用户名/openclaw-explorer.git
echo.
set /p REPO_URL="请输入你的 GitHub 仓库 URL: "
echo.

echo [5/6] 添加远程仓库...
git remote add origin %REPO_URL%
echo.

echo [6/6] 推送代码到 GitHub...
git branch -M main
git push -u origin main
echo.

echo ========================================
echo ✅ 完成！
echo ========================================
echo.
echo 现在你可以：
echo 1. 访问 https://vercel.com/new
echo 2. 选择 "Import Git Repository"
echo 3. 选择你刚创建的 openclaw-explorer 仓库
echo 4. 点击 "Deploy"
echo 5. 等待 1-2 分钟
echo 6. 获得在线 URL！
echo.
pause
