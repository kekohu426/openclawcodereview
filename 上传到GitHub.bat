@echo off
chcp 65001 >nul
echo ========================================
echo 正在上传代码到 GitHub...
echo ========================================
echo.

cd /d D:\dev\openclaw-explorer

echo [1/5] 初始化 Git 仓库...
git init
if errorlevel 1 (
    echo 错误：Git 初始化失败
    pause
    exit /b 1
)
echo ✓ 完成
echo.

echo [2/5] 添加所有文件...
git add .
if errorlevel 1 (
    echo 错误：添加文件失败
    pause
    exit /b 1
)
echo ✓ 完成
echo.

echo [3/5] 创建提交...
git commit -m "Initial commit: OpenClaw Explorer - Interactive code visualization platform"
if errorlevel 1 (
    echo 错误：提交失败
    pause
    exit /b 1
)
echo ✓ 完成
echo.

echo [4/5] 添加远程仓库...
git remote add origin git@github.com:kekohu426/openclawcodereview.git
if errorlevel 1 (
    echo 警告：远程仓库可能已存在，尝试更新...
    git remote set-url origin git@github.com:kekohu426/openclawcodereview.git
)
echo ✓ 完成
echo.

echo [5/5] 推送到 GitHub...
git branch -M main
git push -u origin main --force
if errorlevel 1 (
    echo.
    echo ❌ 推送失败！
    echo.
    echo 可能的原因：
    echo 1. 没有配置 SSH 密钥
    echo 2. 没有权限访问该仓库
    echo.
    echo 解决方案：
    echo 1. 检查 SSH 密钥：ssh -T git@github.com
    echo 2. 或使用 HTTPS 方式（需要输入用户名和密码）
    echo.
    pause
    exit /b 1
)
echo ✓ 完成
echo.

echo ========================================
echo ✅ 成功！代码已上传到 GitHub
echo ========================================
echo.
echo 仓库地址：https://github.com/kekohu426/openclawcodereview
echo.
echo 下一步：
echo 1. 访问 https://vercel.com/new
echo 2. 选择 "Import Git Repository"
echo 3. 选择 openclawcodereview 仓库
echo 4. 点击 "Deploy"
echo 5. 获得在线 URL！
echo.
pause
