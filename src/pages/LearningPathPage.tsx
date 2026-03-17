import { motion } from 'framer-motion'
import { useState } from 'react'
import { Trophy, Lock, CheckCircle, Star, Target, Zap } from 'lucide-react'

const learningPaths = [
  {
    id: 'beginner',
    title: '新手入门',
    icon: Target,
    color: '#10b981',
    description: '从零开始了解 OpenClaw 的基本概念',
    levels: [
      { id: 1, name: '什么是 AI 助手？', completed: false, locked: false },
      { id: 2, name: '消息如何流动？', completed: false, locked: true },
      { id: 3, name: '认识各个模块', completed: false, locked: true },
    ],
  },
  {
    id: 'intermediate',
    title: '进阶探索',
    icon: Zap,
    color: '#0ea5e9',
    description: '深入理解核心机制和工作原理',
    levels: [
      { id: 4, name: '渠道适配器原理', completed: false, locked: true },
      { id: 5, name: 'AI 模型集成', completed: false, locked: true },
      { id: 6, name: '插件系统详解', completed: false, locked: true },
    ],
  },
  {
    id: 'advanced',
    title: '高级挑战',
    icon: Star,
    color: '#f59e0b',
    description: '掌握高级特性和最佳实践',
    levels: [
      { id: 7, name: '自动化任务', completed: false, locked: true },
      { id: 8, name: '性能优化', completed: false, locked: true },
      { id: 9, name: '安全机制', completed: false, locked: true },
    ],
  },
]

const achievements = [
  { id: 1, name: '初次探索', icon: '🎯', unlocked: true },
  { id: 2, name: '代码侦探', icon: '🔍', unlocked: false },
  { id: 3, name: '架构大师', icon: '🏗️', unlocked: false },
  { id: 4, name: '全能专家', icon: '🏆', unlocked: false },
]

export default function LearningPathPage() {
  const [selectedPath, setSelectedPath] = useState<string | null>(null)

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-primary-400 to-accent-400 bg-clip-text text-transparent">
            游戏化学习路径
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            通过闯关的方式学习 OpenClaw，每完成一关就解锁新的知识和成就。
          </p>
        </motion.div>

        {/* User Progress */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-gradient-to-r from-primary-500/20 to-accent-500/20 rounded-2xl p-6 mb-12 border border-primary-500/30"
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-2xl font-bold mb-2">你的进度</h3>
              <p className="text-gray-300">已完成 0 / 9 关卡</p>
            </div>
            <div className="text-right">
              <div className="text-4xl font-bold text-primary-400">0%</div>
              <p className="text-sm text-gray-400">总体完成度</p>
            </div>
          </div>

          <div className="mt-4 bg-black/30 rounded-full h-4 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '0%' }}
              className="h-full bg-gradient-to-r from-primary-500 to-accent-500"
            />
          </div>
        </motion.div>

        {/* Learning Paths */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
          {learningPaths.map((path, index) => {
            const Icon = path.icon
            const completedLevels = path.levels.filter(l => l.completed).length

            return (
              <motion.div
                key={path.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                onClick={() => setSelectedPath(path.id)}
                className="bg-white/5 rounded-2xl p-6 border border-white/10 hover:bg-white/10 cursor-pointer transition-all"
              >
                <div
                  className="w-16 h-16 rounded-xl flex items-center justify-center mb-4"
                  style={{ backgroundColor: path.color }}
                >
                  <Icon className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-2xl font-bold mb-2">{path.title}</h3>
                <p className="text-gray-400 mb-4">{path.description}</p>

                <div className="space-y-2">
                  {path.levels.map((level) => (
                    <div
                      key={level.id}
                      className={`flex items-center space-x-3 p-3 rounded-lg ${
                        level.completed
                          ? 'bg-green-500/20 border border-green-500/30'
                          : level.locked
                          ? 'bg-black/30 border border-white/10 opacity-50'
                          : 'bg-primary-500/20 border border-primary-500/30'
                      }`}
                    >
                      {level.locked ? (
                        <Lock className="w-4 h-4 text-gray-400" />
                      ) : level.completed ? (
                        <CheckCircle className="w-4 h-4 text-green-400" />
                      ) : (
                        <div className="w-4 h-4 rounded-full border-2 border-primary-400" />
                      )}
                      <span className="text-sm font-medium">{level.name}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-4 pt-4 border-t border-white/10">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">进度</span>
                    <span className="font-semibold">
                      {completedLevels} / {path.levels.length}
                    </span>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="bg-white/5 rounded-2xl p-8 border border-white/10"
        >
          <div className="flex items-center space-x-3 mb-6">
            <Trophy className="w-8 h-8 text-accent-400" />
            <h2 className="text-3xl font-bold">成就系统</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {achievements.map((achievement) => (
              <motion.div
                key={achievement.id}
                whileHover={{ scale: 1.05 }}
                className={`p-6 rounded-xl text-center transition-all ${
                  achievement.unlocked
                    ? 'bg-gradient-to-br from-accent-500/20 to-primary-500/20 border-2 border-accent-500/50'
                    : 'bg-black/30 border border-white/10 opacity-50'
                }`}
              >
                <div className="text-5xl mb-3">{achievement.icon}</div>
                <div className="font-semibold">{achievement.name}</div>
                {!achievement.unlocked && (
                  <div className="text-xs text-gray-500 mt-1">未解锁</div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
