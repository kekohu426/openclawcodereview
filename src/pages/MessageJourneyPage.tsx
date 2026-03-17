import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { Play, Pause, RotateCcw, MessageCircle, Cpu, Sparkles, Send } from 'lucide-react'
import React from 'react'

// 消息旅程的步骤
const journeySteps = [
  {
    id: 1,
    title: '用户发送消息',
    icon: MessageCircle,
    description: '用户在 WhatsApp 中发送："今天天气怎么样？"',
    code: 'user.sendMessage("今天天气怎么样？")',
    explanation: '就像你给朋友发微信一样，用户在他们喜欢的聊天应用中输入消息。',
    color: '#8b5cf6',
    position: { x: 10, y: 50 },
  },
  {
    id: 2,
    title: 'WhatsApp 接收',
    icon: MessageCircle,
    description: 'WhatsApp 服务器接收到消息，通过 Webhook 通知 OpenClaw',
    code: 'whatsapp.webhook.onMessage(message)',
    explanation: 'WhatsApp 就像一个邮递员，把消息送到 OpenClaw 的"门口"。',
    color: '#10b981',
    position: { x: 30, y: 50 },
  },
  {
    id: 3,
    title: '渠道适配器处理',
    icon: Cpu,
    description: 'WhatsApp 适配器将消息转换为统一格式',
    code: 'channelAdapter.normalize(message)',
    explanation: '适配器就像翻译官，把不同语言（WhatsApp 格式）翻译成 OpenClaw 能理解的"普通话"。',
    color: '#0ea5e9',
    position: { x: 50, y: 50 },
  },
  {
    id: 4,
    title: '核心网关路由',
    icon: Cpu,
    description: '网关决定将消息发送给哪个 AI 模型',
    code: 'gateway.route(normalizedMessage)',
    explanation: '网关像交通警察，决定消息应该走哪条路（发给哪个 AI）。',
    color: '#f59e0b',
    position: { x: 50, y: 30 },
  },
  {
    id: 5,
    title: 'AI 模型处理',
    icon: Sparkles,
    description: 'Claude AI 理解问题并生成回答',
    code: 'claude.generate(prompt)',
    explanation: 'AI 就像一个超级聪明的助手，理解你的问题并思考答案。',
    color: '#ec4899',
    position: { x: 70, y: 30 },
  },
  {
    id: 6,
    title: '响应返回',
    icon: Send,
    description: '将 AI 的回答发送回用户',
    code: 'whatsapp.sendMessage(response)',
    explanation: '答案原路返回，就像邮递员把回信送回给你。',
    color: '#06b6d4',
    position: { x: 90, y: 50 },
  },
]

function JourneyStep({ step, isActive, isCompleted }: any) {
  const Icon = step.icon

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{
        opacity: isActive || isCompleted ? 1 : 0.3,
        scale: isActive ? 1.1 : 1,
      }}
      className={`
        relative p-6 rounded-2xl border-2 transition-all
        ${isActive
          ? 'bg-white/10 border-primary-500 shadow-2xl shadow-primary-500/50'
          : isCompleted
          ? 'bg-white/5 border-green-500/50'
          : 'bg-white/5 border-white/10'
        }
      `}
      style={{
        position: 'absolute',
        left: `${step.position.x}%`,
        top: `${step.position.y}%`,
        transform: 'translate(-50%, -50%)',
        width: '280px',
      }}
    >
      <div className="flex items-center space-x-3 mb-3">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center"
          style={{ backgroundColor: step.color }}
        >
          <Icon className="w-6 h-6 text-white" />
        </div>
        <div>
          <div className="text-xs text-gray-400">步骤 {step.id}</div>
          <div className="font-bold">{step.title}</div>
        </div>
      </div>

      {isActive && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-3"
        >
          <p className="text-sm text-gray-300">{step.description}</p>

          <div className="bg-black/50 rounded-lg p-3">
            <code className="text-xs text-primary-400">{step.code}</code>
          </div>

          <div className="bg-accent-500/10 border border-accent-500/30 rounded-lg p-3">
            <div className="text-xs font-semibold text-accent-400 mb-1">💡 通俗解释</div>
            <p className="text-sm text-gray-300">{step.explanation}</p>
          </div>
        </motion.div>
      )}

      {isCompleted && (
        <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
          <span className="text-xs">✓</span>
        </div>
      )}
    </motion.div>
  )
}

function ConnectionLine({ from, to, isActive }: any) {
  return (
    <motion.svg
      className="absolute inset-0 pointer-events-none"
      style={{ width: '100%', height: '100%' }}
    >
      <motion.line
        x1={`${from.x}%`}
        y1={`${from.y}%`}
        x2={`${to.x}%`}
        y2={`${to.y}%`}
        stroke={isActive ? '#0ea5e9' : '#334155'}
        strokeWidth="3"
        strokeDasharray="10,5"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: isActive ? 1 : 0 }}
        transition={{ duration: 0.5 }}
      />

      {isActive && (
        <motion.circle
          r="6"
          fill="#0ea5e9"
          initial={{ offsetDistance: '0%' }}
          animate={{ offsetDistance: '100%' }}
          transition={{ duration: 1, repeat: Infinity }}
        >
          <animateMotion dur="1s" repeatCount="indefinite">
            <mpath href={`#path-${from.x}-${to.x}`} />
          </animateMotion>
        </motion.circle>
      )}
    </motion.svg>
  )
}

export default function MessageJourneyPage() {
  const [currentStep, setCurrentStep] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)

  const handlePlay = () => {
    setIsPlaying(true)
    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev >= journeySteps.length - 1) {
          setIsPlaying(false)
          clearInterval(interval)
          return prev
        }
        return prev + 1
      })
    }, 3000)
  }

  const handleReset = () => {
    setCurrentStep(0)
    setIsPlaying(false)
  }

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-primary-400 to-accent-400 bg-clip-text text-transparent">
            消息旅程追踪器
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            跟随一条消息在 OpenClaw 系统中的完整旅程，看它如何被接收、处理、思考和响应。
          </p>
        </motion.div>

        {/* Controls */}
        <div className="flex justify-center space-x-4 mb-12">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={isPlaying ? () => setIsPlaying(false) : handlePlay}
            className="px-6 py-3 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full font-semibold flex items-center space-x-2"
          >
            {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
            <span>{isPlaying ? '暂停' : '开始旅程'}</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleReset}
            className="px-6 py-3 bg-white/10 rounded-full font-semibold flex items-center space-x-2 hover:bg-white/20"
          >
            <RotateCcw className="w-5 h-5" />
            <span>重置</span>
          </motion.button>
        </div>

        {/* Journey Visualization */}
        <div className="relative h-[600px] bg-gradient-to-br from-black/30 to-black/50 rounded-3xl border border-white/10 overflow-hidden">
          {/* Steps */}
          {journeySteps.map((step, index) => (
            <JourneyStep
              key={step.id}
              step={step}
              isActive={currentStep === index}
              isCompleted={currentStep > index}
            />
          ))}

          {/* Connection Lines */}
          {journeySteps.slice(0, -1).map((step, index) => (
            <ConnectionLine
              key={`line-${step.id}`}
              from={step.position}
              to={journeySteps[index + 1].position}
              isActive={currentStep === index + 1}
            />
          ))}

          {/* Progress Indicator */}
          <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-black/70 backdrop-blur-xl rounded-full px-6 py-3 border border-white/10">
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-400">进度:</span>
              <div className="flex space-x-1">
                {journeySteps.map((_, index) => (
                  <div
                    key={index}
                    className={`w-2 h-2 rounded-full transition-all ${
                      index <= currentStep ? 'bg-primary-500' : 'bg-gray-600'
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm font-semibold">
                {currentStep + 1} / {journeySteps.length}
              </span>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="mt-8 bg-white/5 rounded-2xl p-6 border border-white/10">
          <h3 className="text-xl font-bold mb-4">时间线</h3>
          <div className="space-y-2">
            {journeySteps.map((step, index) => (
              <motion.button
                key={step.id}
                whileHover={{ scale: 1.02 }}
                onClick={() => setCurrentStep(index)}
                className={`w-full text-left p-4 rounded-xl transition-all flex items-center space-x-4 ${
                  currentStep === index
                    ? 'bg-primary-500/20 border-2 border-primary-500'
                    : currentStep > index
                    ? 'bg-green-500/10 border border-green-500/30'
                    : 'bg-white/5 border border-white/10'
                }`}
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: step.color }}
                >
                  {React.createElement(step.icon, { className: 'w-5 h-5 text-white' })}
                </div>
                <div className="flex-1">
                  <div className="font-semibold">{step.title}</div>
                  <div className="text-sm text-gray-400">{step.description}</div>
                </div>
                {currentStep > index && (
                  <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                    <span className="text-xs">✓</span>
                  </div>
                )}
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
