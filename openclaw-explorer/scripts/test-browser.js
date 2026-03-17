import { chromium } from 'playwright-core';
import { spawn } from 'child_process';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

async function testWebsite() {
  console.log('🚀 启动开发服务器...');

  // 启动 Vite 开发服务器
  const viteProcess = spawn('npm', ['run', 'dev'], {
    cwd: join(__dirname, '..'),
    shell: true,
    stdio: 'pipe'
  });

  let serverReady = false;
  let serverOutput = '';

  viteProcess.stdout.on('data', (data) => {
    const output = data.toString();
    serverOutput += output;
    console.log(output);
    if (output.includes('Local:') && output.includes('localhost:3000')) {
      serverReady = true;
    }
  });

  viteProcess.stderr.on('data', (data) => {
    const error = data.toString();
    console.error('❌ 错误:', error);
    serverOutput += error;
  });

  // 等待服务器启动
  console.log('⏳ 等待服务器启动...');
  await new Promise(resolve => {
    const checkInterval = setInterval(() => {
      if (serverReady) {
        clearInterval(checkInterval);
        resolve();
      }
    }, 500);

    // 超时保护
    setTimeout(() => {
      clearInterval(checkInterval);
      resolve();
    }, 30000);
  });

  if (!serverReady) {
    console.error('❌ 服务器启动失败！');
    console.log('服务器输出:', serverOutput);
    viteProcess.kill();
    return;
  }

  console.log('✅ 服务器已启动！');
  console.log('🌐 开始浏览器测试...');

  let browser;
  try {
    // 启动浏览器
    browser = await chromium.launch({
      headless: false, // 显示浏览器窗口
    });

    const context = await browser.newContext({
      viewport: { width: 1920, height: 1080 }
    });

    const page = await context.newPage();

    // 监听控制台消息
    page.on('console', msg => {
      const type = msg.type();
      const text = msg.text();
      if (type === 'error') {
        console.error('🔴 浏览器错误:', text);
      } else if (type === 'warning') {
        console.warn('⚠️  浏览器警告:', text);
      } else {
        console.log('📝 浏览器日志:', text);
      }
    });

    // 监听页面错误
    page.on('pageerror', error => {
      console.error('💥 页面错误:', error.message);
    });

    // 访问页面
    console.log('📱 访问 http://localhost:3000 ...');
    const response = await page.goto('http://localhost:3000', {
      waitUntil: 'networkidle',
      timeout: 30000
    });

    console.log('📊 响应状态:', response.status());

    if (response.status() !== 200) {
      console.error('❌ HTTP 状态码异常:', response.status());
    }

    // 等待页面加载
    await page.waitForTimeout(3000);

    // 截图
    const screenshotPath = join(__dirname, '../test-screenshot.png');
    await page.screenshot({ path: screenshotPath, fullPage: true });
    console.log('📸 截图已保存:', screenshotPath);

    // 检查页面标题
    const title = await page.title();
    console.log('📄 页面标题:', title);

    // 检查是否有内容
    const bodyText = await page.textContent('body');
    if (bodyText && bodyText.length > 0) {
      console.log('✅ 页面有内容，前 200 个字符:');
      console.log(bodyText.substring(0, 200));
    } else {
      console.error('❌ 页面内容为空！');
    }

    // 检查是否有错误元素
    const errorElements = await page.$$('text=/error|错误/i');
    if (errorElements.length > 0) {
      console.warn('⚠️  页面上发现错误信息');
    }

    // 保持浏览器打开 10 秒供查看
    console.log('🔍 浏览器将保持打开 10 秒...');
    await page.waitForTimeout(10000);

  } catch (error) {
    console.error('💥 测试失败:', error.message);
    console.error(error.stack);
  } finally {
    if (browser) {
      await browser.close();
    }
    viteProcess.kill();
    console.log('🛑 测试完成，服务器已关闭');
  }
}

testWebsite().catch(console.error);
