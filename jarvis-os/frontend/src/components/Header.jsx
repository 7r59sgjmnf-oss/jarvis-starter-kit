import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

const StatusDot = ({ color, label, pulse }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
    <motion.div
      animate={pulse ? { opacity: [1, 0.3, 1], scale: [1, 1.2, 1] } : {}}
      transition={{ duration: 2, repeat: Infinity }}
      style={{
        width: 6, height: 6, borderRadius: '50%',
        background: color,
        boxShadow: `0 0 8px ${color}`,
      }}
    />
    <span style={{ fontSize: 10, letterSpacing: 2, color: 'var(--text2)' }}>{label}</span>
  </div>
)

export default function Header({ wsStatus, isListening }) {
  const [time, setTime] = useState('')

  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString('fr-FR'))
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  const wsColor = wsStatus === 'online' ? 'var(--green)' : wsStatus === 'offline' ? 'var(--red)' : 'var(--orange)'

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30, delay: 0.1 }}
      style={{
        gridColumn: '1 / -1',
        display: 'flex', alignItems: 'center', gap: 24,
        padding: '0 24px',
        borderBottom: '1px solid var(--border)',
        background: 'rgba(2,8,18,0.97)',
        backdropFilter: 'blur(12px)',
        height: 60, position: 'relative', zIndex: 10,
      }}
    >
      {/* Logo */}
      <motion.div
        animate={{ textShadow: ['0 0 20px rgba(0,200,255,0.5)', '0 0 40px rgba(0,200,255,0.9)', '0 0 20px rgba(0,200,255,0.5)'] }}
        transition={{ duration: 3, repeat: Infinity }}
        style={{ fontSize: 22, fontWeight: 900, letterSpacing: 7, color: 'var(--cyan)', flexShrink: 0 }}
      >
        JARVIS
      </motion.div>

      {/* Ligne décorative */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        style={{ height: 1, width: 40, background: 'linear-gradient(90deg, var(--cyan), transparent)', transformOrigin: 'left' }}
      />

      {/* Status dots */}
      <div style={{ display: 'flex', gap: 20 }}>
        <StatusDot color={wsColor} label={wsStatus === 'online' ? 'EN LIGNE' : 'HORS LIGNE'} pulse={wsStatus === 'online'} />
        <StatusDot color="var(--cyan)" label="CLAUDE SONNET" />
        <StatusDot
          color={isListening ? 'var(--red)' : 'var(--text3)'}
          label={isListening ? 'ÉCOUTE...' : 'VOIX PRÊTE'}
          pulse={isListening}
        />
        <StatusDot color="var(--orange)" label="JARVIS OS" />
      </div>

      {/* Heure */}
      <motion.div
        key={time}
        initial={{ opacity: 0.7 }}
        animate={{ opacity: 1 }}
        style={{
          marginLeft: 'auto',
          fontSize: 14, fontWeight: 700, letterSpacing: 3, color: 'var(--cyan)',
        }}
      >
        {time}
      </motion.div>
    </motion.header>
  )
}
