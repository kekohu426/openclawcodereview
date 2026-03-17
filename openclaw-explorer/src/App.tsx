import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import HomePage from './pages/HomePage'
import CodeUniversePage from './pages/CodeUniversePage'
import MessageJourneyPage from './pages/MessageJourneyPage'
import ArchitecturePage from './pages/ArchitecturePage'
import LearningPathPage from './pages/LearningPathPage'
import AIExplainerPage from './pages/AIExplainerPage'
import Navigation from './components/Navigation'
import ParticlesBackground from './components/ParticlesBackground'

function App() {
  return (
    <Router>
      <div className="min-h-screen text-white relative">
        <ParticlesBackground />
        <Navigation />

        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/universe" element={<CodeUniversePage />} />
            <Route path="/journey" element={<MessageJourneyPage />} />
            <Route path="/architecture" element={<ArchitecturePage />} />
            <Route path="/learn" element={<LearningPathPage />} />
            <Route path="/ai-explainer" element={<AIExplainerPage />} />
          </Routes>
        </AnimatePresence>
      </div>
    </Router>
  )
}

export default App
