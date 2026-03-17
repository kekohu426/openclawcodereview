import { motion } from 'framer-motion'
import { useState } from 'react'
import { Send, Sparkles, MessageCircle, Lightbulb } from 'lucide-react'

const exampleQuestions = [
  '消息是如何从 WhatsApp 到达 AI 的？',
  '为什么需要渠道适配器？',
  '插件系统是如何工作的？',
  'OpenClaw 如何保证消息安全？',
  '如何添加新的消息渠道？',
  'AI 模型是如何选择的？',
]

const mockResponses: Record<string, string> = {
  '消息是如何从 WhatsApp 到达 AI 的？': `
让我用一个生活中的例子来解释：

想象你在餐厅点餐：
1. **你（用户）** 告诉服务员（WhatsApp）你想要什么
2. **服务员** 把订单写在纸上，送到厨房（OpenClaw 网关）
3. **厨房经理**（渠道适配器）把订单翻译成厨师能理解的格式
4. **厨师**（AI 模型）根据订单做菜（生成回答）
5. **服务员** 把做好的菜送回给你

在 OpenClaw 中：
- WhatsApp 通过 Webhook 发送消息
- 渠道适配器将消息标准化
- 网关路由到合适的 AI 模型
- AI 生成回答后原路返回

整个过程通常只需要几秒钟！
  `,
  '为什么需要渠道适配器？': `
想象你是一个翻译官，需要和来自不同国家的人交流：

**问题：** 每个聊天应用都有自己的"语言"
- WhatsApp 用一种格式发消息
- Telegram 用另一种格式
- Slack 又是不同的格式

**解决方案：** 渠道适配器就像翻译官
- 把所有不同的格式翻译成"标准普通话"
- OpenClaw 核心只需要理解一种格式
- 添加新渠道时，只需要写一个新的翻译官

**好处：**
✅ 核心代码保持简单
✅ 容易添加新的聊天应用
✅ 每个适配器独立，互不影响
  `,
}

export default function AIExplainerPage() {
  const [question, setQuestion] = useState('')
  const [response, setResponse] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleAsk = async () => {
    if (!question.trim()) return

    setIsLoading(true)
    setResponse('')

    // 模拟 AI 思考
    await new Promise(resolve => setTimeout(resolve, 1500))

    const mockResponse = mockResponses[question] || `
这是一个很好的问题！让我用简单的方式解释：

${question}

在 OpenClaw 中，这个功能是通过以下方式实现的：

1. **第一步**：系统接收到请求
2. **第二步**：处理和验证数据
3. **第三步**：执行核心逻辑
4. **第四步**：返回结果

就像你在超市购物一样：
- 选择商品（输入）
- 扫描条码（处理）
- 付款（验证）
- 拿到商品（输出）

如果你想了解更多细节，可以查看"代码宇宙"中的相关模块！
    `

    setResponse(mockResponse)
    setIsLoading(false)
  }

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl mb-6">
            <Sparkles className="w-10 h-10 text-white" />
          </div>

          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-primary-400 to-accent-400 bg-clip-text text-transparent">
            AI 智能解说员
          </h1>
          <p className="text-xl text-gray-300">
            问任何关于 OpenClaw 的问题，AI 会用你能理解的方式解释，配合类比和例子。
          </p>
        </motion.div>

        {/* Question Input */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white/5 rounded-2xl p-6 mb-8 border border-white/10"
        >
          <div className="flex items-start space-x-4">
            <div className="flex-1">
              <textarea
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="输入你的问题..."
                className="w-full bg-black/30 rounded-xl p-4 text-white placeholder-gray-500 border border-white/10 focus:border-primary-500 focus:outline-none resize-none"
                rows={3}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault()
                    handleAsk()
                  }
                }}
              />
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleAsk}
              disabled={isLoading || !question.trim()}
              className="px-6 py-4 bg-gradient-to-r from-primary-500 to-accent-500 rounded-xl font-semibold flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-5 h-5" />
              <span>提问</span>
            </motion.button>
          </div>

          {/* Example Questions */}
          <div className="mt-6">
            <div className="flex items-center space-x-2 mb-3">
              <Lightbulb className="w-4 h-4 text-accent-400" />
              <span className="text-sm text-gray-400">试试这些问题：</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {exampleQuestions.map((q) => (
                <motion.button
                  key={q}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setQuestion(q)}
                  className="px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-sm border border-white/10 transition-all"
                >
                  {q}
                </motion.button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* AI Response */}
        {(isLoading || response) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-primary-500/10 to-accent-500/10 rounded-2xl p-8 border border-primary-500/30"
          >
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-accent-500 rounded-xl flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-6 h-6 text-white" />
              </div>

              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-4">
                  <MessageCircle className="w-5 h-5 text-primary-400" />
                  <span className="font-semibold text-primary-400">AI 解说员</span>
                </div>

                {isLoading ? (
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      >
                        <Sparkles className="w-5 h-5 text-primary-400" />
                      </motion.div>
                      <span className="text-gray-400">正在思考...</span>
                    </div>
                  </div>
                ) : (
                  <div className="prose prose-invert max-w-none">
                    <div className="whitespace-pre-wrap text-gray-200 leading-relaxed">
                      {response}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}

        {/* Features */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <div className="bg-white/5 rounded-xl p-6 border border-white/10">
            <div className="text-3xl mb-3">🎯</div>
            <h3 className="font-bold mb-2">简单易懂</h3>
            <p className="text-sm text-gray-400">
              用生活中的例子和类比，让复杂的技术概念变得容易理解
            </p>
          </div>

          <div className="bg-white/5 rounded-xl p-6 border border-white/10">
            <div className="text-3xl mb-3">🔍</div>
            <h3 className="font-bold mb-2">深入浅出</h3>
            <p className="text-sm text-gray-400">
              从宏观到微观，逐步深入，适合不同水平的学习者
            </p>
          </div>

          <div className="bg-white/5 rounded-xl p-6 border border-white/10">
            <div className="text-3xl mb-3">💡</div>
            <h3 className="font-bold mb-2">实时互动</h3>
            <p className="text-sm text-gray-400">
              随时提问，即时获得答案，像和朋友聊天一样学习
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
