import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles, Globe, Route, Layers, GraduationCap, Zap } from 'lucide-react'

const features = [
  {
    icon: Globe,
    title: '3D 代码宇宙',
    description: '像探索星系一样浏览代码。每个文件是一颗星球，依赖关系是引力线。',
    path: '/universe',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Route,
    title: '消息旅程追踪',
    description: '跟随一条消息在系统中的完整旅程，看它如何被处理、转换和响应。',
    path: '/journey',
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: Layers,
    title: '交互式架构图',
    description: '动态展示系统架构，点击任何组件深入了解其工作原理。',
    path: '/architecture',
    color: 'from-green-500 to-emerald-500',
  },
  {
    icon: GraduationCap,
    title: '游戏化学习路径',
    description: '通过关卡挑战学习每个模块，获得成就，成为 OpenClaw 专家。',
    path: '/learn',
    color: 'from-orange-500 to-red-500',
  },
  {
    icon: Sparkles,
    title: 'AI 智能解说',
    description: '问任何问题，AI 会用你能理解的方式解释代码，配合类比和例子。',
    path: '/ai-explainer',
    color: 'from-yellow-500 to-amber-500',
  },
  {
    icon: Zap,
    title: '实时代码演示',
    description: '看代码如何实时运行，每一步都有可视化和详细解释。',
    path: '/demo',
    color: 'from-indigo-500 to-violet-500',
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="container mx-auto px-6 text-center mb-20"
      >
        <motion.div
          animate={{
            scale: [1, 1.05, 1],
            rotate: [0, 5, -5, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="inline-block mb-6"
        >
          <div className="w-32 h-32 bg-gradient-to-br from-primary-500 via-purple-500 to-accent-500 rounded-3xl flex items-center justify-center shadow-2xl">
            <Sparkles className="w-16 h-16 text-white" />
          </div>
        </motion.div>

        <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary-400 via-purple-400 to-accent-400 bg-clip-text text-transparent">
          探索 OpenClaw 的内部世界
        </h1>

        <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
          用革命性的 3D 可视化和 AI 解说，让任何人都能理解复杂的代码架构。
          <br />
          <span className="text-primary-400 font-semibold">不需要编程基础，只需要好奇心。</span>
        </p>

        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Link
            to="/universe"
            className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full text-lg font-semibold hover:shadow-2xl hover:shadow-primary-500/50 transition-all"
          >
            <span>开始探索</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </motion.div>

      {/* Features Grid */}
      <div className="container mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-4xl font-bold text-center mb-12"
        >
          六大创新功能
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={feature.path}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index, duration: 0.5 }}
              >
                <Link to={feature.path}>
                  <motion.div
                    whileHover={{ scale: 1.05, y: -10 }}
                    className="h-full bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-primary-500/50 transition-all cursor-pointer group"
                  >
                    <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>

                    <h3 className="text-2xl font-bold mb-4 group-hover:text-primary-400 transition-colors">
                      {feature.title}
                    </h3>

                    <p className="text-gray-400 leading-relaxed">
                      {feature.description}
                    </p>

                    <div className="mt-6 flex items-center text-primary-400 font-semibold group-hover:translate-x-2 transition-transform">
                      <span>探索</span>
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </div>
                  </motion.div>
                </Link>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* Stats Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="container mx-auto px-6 mt-20"
      >
        <div className="bg-gradient-to-r from-primary-500/10 to-accent-500/10 rounded-3xl p-12 border border-primary-500/20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold text-primary-400 mb-2">500+</div>
              <div className="text-gray-400">代码文件已解析</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-purple-400 mb-2">20+</div>
              <div className="text-gray-400">消息渠道支持</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-accent-400 mb-2">100%</div>
              <div className="text-gray-400">AI 驱动解说</div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
