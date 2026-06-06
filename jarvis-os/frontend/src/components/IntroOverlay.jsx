import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'

const BOOT_LINES = [
  'INITIALISATION DES SYSTÈMES COGNITIFS...',
  'API ANTHROPIC CLAUDE............... OK',
  'CONTRÔLE SYSTÈME MACOS............. OK',
  'RECONNAISSANCE VOCALE.............. PRÊTE',
  'BASE DE CONNAISSANCES RAYANE....... CHARGÉE',
  'PROJETS ACTIFS..................... 6 DÉTECTÉS',
  'TOUS LES SYSTÈMES OPÉRATIONNELS',
]

export default function IntroOverlay({ onDone }) {
  const [lines, setLines] = useState([])
  const [progress, setProgress] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    let i = 0
    const interval = setInterval(() => {
      if (i < BOOT_LINES.length) {
        setLines(prev => [...prev, BOOT_LINES[i]])
        setProgress(Math.round(((i + 1) / BOOT_LINES.length) * 100))
        i++
      } else {
        clearInterval(interval)
        setTimeout(() => {
          setVisible(false)
          setTimeout(onDone, 600)
        }, 500)
      }
    }, 360)
    return () => clearInterval(interval)
  }, [onDone])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          style={{
            position: 'fixed', inset: 0, zIndex: 1000,
            background: 'var(--bg)',
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center',
            gap: 32,
          }}
        >
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            style={{
              fontSize: 72, fontWeight: 900, letterSpacing: 20,
              color: 'var(--cyan)',
              textShadow: '0 0 60px rgba(0,200,255,0.8), 0 0 120px rgba(0,200,255,0.3)',
            }}
          >
            JARVIS
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            style={{ fontSize: 11, letterSpacing: 6, color: 'var(--text2)' }}
          >
            JUST A RATHER VERY INTELLIGENT SYSTEM
          </motion.div>

          {/* Boot log */}
          <div style={{
            width: 420, fontFamily: 'inherit',
            fontSize: 11, letterSpacing: 1,
            display: 'flex', flexDirection: 'column', gap: 6,
          }}>
            <AnimatePresence>
              {lines.map((line, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.25 }}
                  style={{ color: i === lines.length - 1 ? 'var(--cyan)' : 'var(--text2)' }}
                >
                  <span style={{ color: 'var(--text3)', marginRight: 8 }}>›</span>
                  {line}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Progress bar */}
          <div style={{
            width: 420, height: 2,
            background: 'var(--border)', borderRadius: 2, overflow: 'hidden',
          }}>
            <motion.div
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
              style={{ height: '100%', background: 'var(--cyan)', borderRadius: 2 }}
            />
          </div>

          <motion.div
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1.2, repeat: Infinity }}
            style={{ fontSize: 10, letterSpacing: 3, color: 'var(--text3)' }}
          >
            {progress}% — CHARGEMENT EN COURS
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
