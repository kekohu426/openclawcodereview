import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// OpenClaw 源码路径
const OPENCLAW_PATH = 'D:/dev/clawcode'
const OUTPUT_PATH = path.join(__dirname, '../src/data/codebase-analysis.json')

function analyzeDirectory(dirPath, basePath = dirPath) {
  const stats = {
    files: 0,
    lines: 0,
    types: {},
  }

  try {
    const items = fs.readdirSync(dirPath)

    for (const item of items) {
      const fullPath = path.join(dirPath, item)
      const stat = fs.statSync(fullPath)

      if (stat.isDirectory()) {
        if (item === 'node_modules' || item === '.git' || item === 'dist') {
          continue
        }
        const subStats = analyzeDirectory(fullPath, basePath)
        stats.files += subStats.files
        stats.lines += subStats.lines
        Object.keys(subStats.types).forEach(type => {
          stats.types[type] = (stats.types[type] || 0) + subStats.types[type]
        })
      } else {
        const ext = path.extname(item)
        if (['.ts', '.tsx', '.js', '.jsx', '.swift', '.kt'].includes(ext)) {
          stats.files++
          const content = fs.readFileSync(fullPath, 'utf-8')
          const lines = content.split('\n').length
          stats.lines += lines
          stats.types[ext] = (stats.types[ext] || 0) + 1
        }
      }
    }
  } catch (error) {
    console.error(`Error analyzing ${dirPath}:`, error.message)
  }

  return stats
}

function analyzeCodebase() {
  console.log('🔍 开始分析 OpenClaw 代码库...')

  const modules = {
    core: {
      path: path.join(OPENCLAW_PATH, 'packages/gateway'),
      name: 'Core Gateway',
      description: '核心网关系统',
    },
    channels: {
      path: path.join(OPENCLAW_PATH, 'packages/channels'),
      name: 'Message Channels',
      description: '消息渠道适配器',
    },
    ai: {
      path: path.join(OPENCLAW_PATH, 'packages/ai'),
      name: 'AI Models',
      description: 'AI 模型集成',
    },
    ui: {
      path: path.join(OPENCLAW_PATH, 'ui'),
      name: 'User Interface',
      description: '用户界面',
    },
  }

  const analysis = {}

  Object.entries(modules).forEach(([key, module]) => {
    console.log(`📊 分析 ${module.name}...`)
    if (fs.existsSync(module.path)) {
      const stats = analyzeDirectory(module.path)
      analysis[key] = {
        ...module,
        ...stats,
      }
      console.log(`   ✓ ${stats.files} 文件, ${stats.lines} 行代码`)
    } else {
      console.log(`   ⚠ 路径不存在: ${module.path}`)
    }
  })

  // 保存分析结果
  const outputDir = path.dirname(OUTPUT_PATH)
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true })
  }

  fs.writeFileSync(OUTPUT_PATH, JSON.stringify(analysis, null, 2))
  console.log(`\n✅ 分析完成！结果已保存到: ${OUTPUT_PATH}`)

  return analysis
}

// 运行分析
analyzeCodebase()
