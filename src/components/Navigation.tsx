import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Home, Globe, Route, Layers, GraduationCap, Sparkles } from 'lucide-react'

const navItems = [
  { path: '/', icon: Home, label: '首页' },
  { path: '/universe', icon: Globe, label: '代码宇宙' },
  { path: '/journey', icon: Route, label: '消息旅程' },
  { path: '/architecture', icon: Layers, label: '架构图' },
  { path: '/learn', icon: GraduationCap, label: '学习路径' },
  { path: '/ai-explainer', icon: Sparkles, label: 'AI 解说' },
]

export default function Navigation() {
  const location = useLocation()

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 bg-black/30 backdrop-blur-lg border-b border-white/10"
    >
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-accent-500 rounded-lg flex items-center justify-center">
              <Sparkles className="w-6 h-6" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-primary-400 to-accent-400 bg-clip-text text-transparent">
              OpenClaw Explorer
            </span>
          </Link>

          <div className="flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = location.pathname === item.path

              return (
                <Link key={item.path} to={item.path}>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`
                      px-4 py-2 rounded-lg flex items-center space-x-2 transition-all
                      ${isActive
                        ? 'bg-primary-500/20 text-primary-400'
                        : 'hover:bg-white/5 text-gray-300'
                      }
                    `}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="text-sm font-medium">{item.label}</span>
                  </motion.div>
                </Link>
              )
            })}
          </div>
        </div>
      </div>
    </motion.nav>
  )
}
