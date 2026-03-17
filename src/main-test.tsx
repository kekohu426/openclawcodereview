import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'

// 简单的测试页面
function TestApp() {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0c1445 0%, #1a0b2e 100%)',
      color: 'white',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem'
    }}>
      <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>
        🎉 OpenClaw Explorer
      </h1>
      <p style={{ fontSize: '1.5rem', marginBottom: '2rem' }}>
        网站正在运行！
      </p>
      <div style={{
        background: 'rgba(255,255,255,0.1)',
        padding: '2rem',
        borderRadius: '1rem',
        maxWidth: '600px'
      }}>
        <h2 style={{ marginBottom: '1rem' }}>✅ 测试成功</h2>
        <ul style={{ textAlign: 'left', lineHeight: '2' }}>
          <li>✓ React 正常工作</li>
          <li>✓ Vite 编译成功</li>
          <li>✓ CSS 样式加载</li>
          <li>✓ 开发服务器运行中</li>
        </ul>
      </div>
    </div>
  )
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <TestApp />
  </React.StrictMode>,
)
