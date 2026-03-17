import { Canvas } from '@react-three/fiber'
import { OrbitControls, Stars, Text, Sphere, Line } from '@react-three/drei'
import { motion } from 'framer-motion'
import { useState, useRef, useMemo } from 'react'
import * as THREE from 'three'

// 模拟 OpenClaw 的代码结构数据
const codeStructure = {
  core: {
    name: 'Core Gateway',
    files: 45,
    loc: 12500,
    position: [0, 0, 0],
    color: '#0ea5e9',
    description: '核心网关系统，负责协调所有消息渠道和 AI 模型',
  },
  channels: {
    name: 'Message Channels',
    files: 28,
    loc: 8900,
    position: [8, 2, -3],
    color: '#8b5cf6',
    description: '消息渠道适配器，支持 WhatsApp、Telegram、Slack 等',
  },
  ai: {
    name: 'AI Models',
    files: 15,
    loc: 5600,
    position: [-7, -2, 4],
    color: '#f59e0b',
    description: 'AI 模型集成层，支持 Claude、GPT、Gemini 等',
  },
  plugins: {
    name: 'Plugin System',
    files: 22,
    loc: 6800,
    position: [5, -5, 6],
    color: '#10b981',
    description: '插件系统，允许扩展功能',
  },
  ui: {
    name: 'User Interface',
    files: 18,
    loc: 4200,
    position: [-6, 5, -5],
    color: '#ec4899',
    description: '用户界面和 Canvas 渲染',
  },
  automation: {
    name: 'Automation',
    files: 12,
    loc: 3400,
    position: [3, 6, 2],
    color: '#06b6d4',
    description: '自动化任务和定时任务',
  },
}

function CodePlanet({ data, onClick, isSelected }: any) {
  const meshRef = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)

  // 根据代码行数计算星球大小
  const size = Math.log(data.loc) * 0.3

  return (
    <group position={data.position}>
      <Sphere
        ref={meshRef}
        args={[size, 32, 32]}
        onClick={onClick}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <meshStandardMaterial
          color={data.color}
          emissive={data.color}
          emissiveIntensity={hovered || isSelected ? 0.8 : 0.3}
          roughness={0.3}
          metalness={0.7}
        />
      </Sphere>

      {/* 星球标签 */}
      <Text
        position={[0, size + 1, 0]}
        fontSize={0.5}
        color="white"
        anchorX="center"
        anchorY="middle"
      >
        {data.name}
      </Text>

      {/* 悬停时显示详细信息 */}
      {hovered && (
        <Text
          position={[0, size + 2, 0]}
          fontSize={0.3}
          color="#94a3b8"
          anchorX="center"
          anchorY="middle"
          maxWidth={8}
        >
          {`${data.files} 文件 · ${data.loc.toLocaleString()} 行代码`}
        </Text>
      )}

      {/* 旋转的光环 */}
      {(hovered || isSelected) && (
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[size * 1.5, 0.05, 16, 100]} />
          <meshBasicMaterial color={data.color} transparent opacity={0.5} />
        </mesh>
      )}
    </group>
  )
}

function ConnectionLines() {
  const connections = useMemo(() => {
    const keys = Object.keys(codeStructure)
    const lines: Array<{ start: number[]; end: number[]; color: string }> = []

    // 核心连接到所有其他模块
    keys.slice(1).forEach((key) => {
      lines.push({
        start: codeStructure.core.position,
        end: (codeStructure as any)[key].position,
        color: '#0ea5e9',
      })
    })

    return lines
  }, [])

  return (
    <>
      {connections.map((conn, i) => (
        <Line
          key={i}
          points={[conn.start, conn.end]}
          color={conn.color}
          lineWidth={1}
          transparent
          opacity={0.3}
          dashed
          dashScale={2}
          dashSize={0.5}
          gapSize={0.5}
        />
      ))}
    </>
  )
}

export default function CodeUniversePage() {
  const [selectedPlanet, setSelectedPlanet] = useState<string | null>(null)

  const selectedData = selectedPlanet ? (codeStructure as any)[selectedPlanet] : null

  return (
    <div className="min-h-screen pt-20">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="h-screen relative"
      >
        {/* 3D Canvas */}
        <Canvas camera={{ position: [0, 0, 25], fov: 60 }}>
          <color attach="background" args={['#0a0a1a']} />
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} />
          <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

          {/* 代码星球 */}
          {Object.entries(codeStructure).map(([key, data]) => (
            <CodePlanet
              key={key}
              data={data}
              onClick={() => setSelectedPlanet(key)}
              isSelected={selectedPlanet === key}
            />
          ))}

          {/* 连接线 */}
          <ConnectionLines />

          <OrbitControls
            enableZoom={true}
            enablePan={true}
            minDistance={10}
            maxDistance={50}
          />
        </Canvas>

        {/* 信息面板 */}
        <motion.div
          initial={{ x: -400 }}
          animate={{ x: 0 }}
          className="absolute top-24 left-6 w-96 bg-black/50 backdrop-blur-xl rounded-2xl p-6 border border-white/10"
        >
          <h2 className="text-2xl font-bold mb-4 text-primary-400">代码宇宙导航</h2>
          <p className="text-gray-300 mb-6">
            每个星球代表一个核心模块。星球大小表示代码量，连接线表示模块间的依赖关系。
          </p>

          <div className="space-y-3">
            {Object.entries(codeStructure).map(([key, data]) => (
              <motion.button
                key={key}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedPlanet(key)}
                className={`w-full text-left p-4 rounded-xl transition-all ${
                  selectedPlanet === key
                    ? 'bg-primary-500/20 border-2 border-primary-500'
                    : 'bg-white/5 border border-white/10 hover:bg-white/10'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: data.color }}
                  />
                  <div className="flex-1">
                    <div className="font-semibold">{data.name}</div>
                    <div className="text-sm text-gray-400">
                      {data.files} 文件 · {data.loc.toLocaleString()} 行
                    </div>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* 详细信息面板 */}
        {selectedData && (
          <motion.div
            initial={{ x: 400 }}
            animate={{ x: 0 }}
            exit={{ x: 400 }}
            className="absolute top-24 right-6 w-96 bg-black/50 backdrop-blur-xl rounded-2xl p-6 border border-white/10"
          >
            <div className="flex items-center space-x-3 mb-4">
              <div
                className="w-12 h-12 rounded-xl"
                style={{ backgroundColor: selectedData.color }}
              />
              <h3 className="text-2xl font-bold">{selectedData.name}</h3>
            </div>

            <p className="text-gray-300 mb-6">{selectedData.description}</p>

            <div className="space-y-4">
              <div className="bg-white/5 rounded-lg p-4">
                <div className="text-sm text-gray-400 mb-1">文件数量</div>
                <div className="text-2xl font-bold">{selectedData.files}</div>
              </div>

              <div className="bg-white/5 rounded-lg p-4">
                <div className="text-sm text-gray-400 mb-1">代码行数</div>
                <div className="text-2xl font-bold">{selectedData.loc.toLocaleString()}</div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-3 bg-gradient-to-r from-primary-500 to-accent-500 rounded-lg font-semibold"
              >
                深入探索此模块
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* 操作提示 */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-black/50 backdrop-blur-xl rounded-full px-6 py-3 border border-white/10">
          <p className="text-sm text-gray-300">
            🖱️ 拖动旋转 · 🔍 滚轮缩放 · 👆 点击星球查看详情
          </p>
        </div>
      </motion.div>
    </div>
  )
}
