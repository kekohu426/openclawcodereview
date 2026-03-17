import React from 'react'
import ReactDOM from 'react-dom/client'

function TestApp() {
  return (
    <div style={{ padding: '50px', background: '#1a1a1a', color: 'white', minHeight: '100vh' }}>
      <h1 style={{ fontSize: '3rem', marginBottom: '20px' }}>✅ 成功！</h1>
      <p style={{ fontSize: '1.5rem' }}>OpenClaw Explorer 正在运行</p>
      <p style={{ marginTop: '20px', color: '#888' }}>如果你能看到这个页面，说明一切正常！</p>
    </div>
  )
}

const root = document.getElementById('root')
if (root) {
  ReactDOM.createRoot(root).render(
    <React.StrictMode>
      <TestApp />
    </React.StrictMode>
  )
} else {
  console.error('找不到 root 元素！')
}
