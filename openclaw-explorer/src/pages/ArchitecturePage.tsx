import { motion } from 'framer-motion'
import { useState } from 'react'
import { Layers, Zap, Database, Cloud, Shield, Code } from 'lucide-react'
import React from 'react'

const architectureLayers = [
  {
    id: 'presentation',
    name: '展示层',
    icon: Code,
    color: '#8b5cf6',
    description: '用户界面、Canvas 渲染、移动应用',
    components: ['Web UI', 'iOS App', 'Android App', 'macOS App', 'Canvas Renderer'],
  },
  {
    id: 'gateway',
    name: '网关层',
    icon: Zap,
    color: '#0ea5e9',
    description: '核心路由、消息处理、会话管理',
    components: ['Message Router', 'Session Manager', 'Event Bus', 'Plugin Loader'],
  },
  {
    id: 'channels',
    name: '渠道层',
    icon: Layers,
    color: '#10b981',
    description: '各种消息渠道的适配器',
    components: ['WhatsApp', 'Telegram', 'Slack', 'Discord', 'Signal', 'iMessage'],
  },
  {
    id: 'ai',
    name: 'AI 层',
    icon: Cloud,
    color: '#f59e0b',
    description: 'AI 模型集成和管理',
    components: ['Claude', 'GPT', 'Gemini', 'Local Models', 'Model Router'],
  },
  {
    id: 'data',
    name: '数据层',
    icon: Database,
    color: '#ec4899',
    description: '数据存储和缓存',
    components: ['SQLite', 'Vector DB', 'Cache', 'File Storage'],
  },
  {
    id: 'security',
    name: '安全层',
    icon: Shield,
    color: '#06b6d4',
    description: '认证、授权、加密',
    components: ['Auth', 'Encryption', 'Rate Limiting', 'Access Control'],
  },
]

export default function ArchitecturePage() {
  const [selectedLayer, setSelectedLayer] = useState<string | null>(null)

  const selected = architectureLayers.find(l => l.id === selectedLayer)

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-primary-400 to-accent-400 bg-clip-text text-transparent">
            系统架构图
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            OpenClaw 采用分层架构，每一层都有明确的职责。点击任意层查看详情。
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Architecture Layers */}
          <div className="space-y-4">
            {architectureLayers.map((layer, index) => {
              const Icon = layer.icon
              const isSelected = selectedLayer === layer.id

              return (
                <motion.div
                  key={layer.id}
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  onClick={() => setSelectedLayer(layer.id)}
                  className={`
                    p-6 rounded-2xl cursor-pointer transition-all
                    ${isSelected
                      ? 'bg-white/10 border-2 border-primary-500 shadow-2xl shadow-primary-500/30'
                      : 'bg-white/5 border border-white/10 hover:bg-white/10'
                    }
                  `}
                >
                  <div className="flex items-center space-x-4">
                    <div
                      className="w-16 h-16 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: layer.color }}
                    >
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold mb-1">{layer.name}</h3>
                      <p className="text-gray-400">{layer.description}</p>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* Layer Details */}
          <div className="lg:sticky lg:top-24 h-fit">
            {selected ? (
              <motion.div
                key={selected.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-gradient-to-br from-white/10 to-white/5 rounded-2xl p-8 border border-white/10"
              >
                <div className="flex items-center space-x-4 mb-6">
                  <div
                    className="w-20 h-20 rounded-2xl flex items-center justify-center"
                    style={{ backgroundColor: selected.color }}
                  >
                    {React.createElement(selected.icon, { className: 'w-10 h-10 text-white' })}
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold">{selected.name}</h2>
                    <p className="text-gray-400">{selected.description}</p>
                  </div>
                </div>

                <div className="mb-6">
                  <h3 className="text-xl font-bold mb-4">核心组件</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {selected.components.map((component) => (
                      <div
                        key={component}
                        className="bg-black/30 rounded-lg p-3 border border-white/10"
                      >
                        <div className="font-semibold text-sm">{component}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-accent-500/10 border border-accent-500/30 rounded-xl p-4">
                  <div className="text-sm font-semibold text-accent-400 mb-2">💡 通俗解释</div>
                  <p className="text-gray-300">
                    {selected.id === 'presentation' && '这一层就像商店的门面，用户直接看到和操作的部分。'}
                    {selected.id === 'gateway' && '这一层就像交通枢纽，负责指挥所有消息去往正确的地方。'}
                    {selected.id === 'channels' && '这一层就像多语言翻译官，让 OpenClaw 能和各种聊天应用对话。'}
                    {selected.id === 'ai' && '这一层就像智慧大脑，负责理解问题和生成回答。'}
                    {selected.id === 'data' && '这一层就像图书馆，存储所有需要记住的信息。'}
                    {selected.id === 'security' && '这一层就像保安系统，确保只有授权的人能访问。'}
                  </p>
                </div>
              </motion.div>
            ) : (
              <div className="bg-white/5 rounded-2xl p-8 border border-white/10 text-center">
                <Layers className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                <p className="text-gray-400">点击左侧任意层查看详细信息</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
