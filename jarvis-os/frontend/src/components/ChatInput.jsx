import { motion, AnimatePresence } from 'framer-motion'
import { useState, useRef, useEffect } from 'react'

function VoiceWave({ active }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 3, padding: '0 8px', height: 30 }}>
      {[...Array(7)].map((_, i) => (
        <motion.div
          key={i}
          animate={active ? {
            height: [6, 20 + Math.random() * 16, 6],
            opacity: [0.4, 1, 0.4],
          } : { height: 4, opacity: 0.2 }}
          transition={{ duration: 0.4 + i * 0.08, repeat: active ? Infinity : 0, ease: 'easeInOut' }}
          style={{ width: 3, borderRadius: 3, background: 'var(--red)', minHeight: 4 }}
        />
      ))}
    </div>
  )
}

export default function ChatInput({ onSend, isThinking, isListening, onToggleVoice }) {
  const [value, setValue] = useState('')
  const ref = useRef(null)

  const handleSend = () => {
    if (!value.trim() || isThinking) return
    onSend(value.trim())
    setValue('')
    if (ref.current) { ref.current.style.height = 'auto' }
  }

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend() }
  }

  useEffect(() => {
    if (ref.current) {
      ref.current.style.height = 'auto'
      ref.current.style.height = Math.min(ref.current.scrollHeight, 120) + 'px'
    }
  }, [value])

  return (
    <motion.footer
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 200, damping: 30, delay: 0.25 }}
      style={{
        gridColumn: '1 / -1',
        borderTop: '1px solid var(--border)',
        background: 'rgba(2,8,18,0.98)',
        display: 'flex', alignItems: 'center',
        padding: '0 20px', gap: 12, height: 80,
      }}
    >
      {/* Bouton micro */}
      <motion.button
        whileHover={{ scale: 1.05, borderColor: isListening ? 'var(--red)' : 'var(--cyan)' }}
        whileTap={{ scale: 0.95 }}
        animate={isListening ? {
          boxShadow: ['0 0 10px rgba(255,51,102,0.3)', '0 0 25px rgba(255,51,102,0.6)', '0 0 10px rgba(255,51,102,0.3)'],
        } : {}}
        transition={{ duration: 1, repeat: isListening ? Infinity : 0 }}
        onClick={onToggleVoice}
        style={{
          width: 46, height: 46, borderRadius: '50%', flexShrink: 0,
          border: `2px solid ${isListening ? 'var(--red)' : 'var(--border)'}`,
          background: isListening ? 'rgba(255,51,102,0.08)' : 'none',
          color: isListening ? 'var(--red)' : 'var(--text2)',
          fontSize: 20, cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}
      >
        {isListening ? '🔴' : '🎤'}
      </motion.button>

      {/* Zone de saisie */}
      <motion.div
        animate={{ borderColor: isListening ? 'var(--red)' : 'rgba(0,200,255,0.3)' }}
        whileFocusWithin={{ borderColor: 'var(--cyan)', boxShadow: '0 0 20px rgba(0,200,255,0.15)' }}
        style={{
          flex: 1, display: 'flex', alignItems: 'center',
          border: '1px solid var(--border)',
          borderRadius: 8, background: 'var(--panel)',
          transition: 'border-color 0.2s, box-shadow 0.2s',
        }}
      >
        <AnimatePresence mode="wait">
          {isListening ? (
            <motion.div key="wave" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ flex: 1, paddingLeft: 8 }}>
              <VoiceWave active={isListening} />
            </motion.div>
          ) : (
            <motion.textarea
              key="input"
              ref={ref}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              value={value}
              onChange={e => setValue(e.target.value)}
              onKeyDown={handleKey}
              placeholder="Parlez à JARVIS... (Entrée pour envoyer · Maj+Entrée = nouvelle ligne)"
              rows={1}
              style={{
                flex: 1, background: 'none', border: 'none', outline: 'none',
                color: 'var(--text)', fontFamily: 'inherit', fontSize: 13,
                padding: '14px 16px', resize: 'none',
                minHeight: 50, maxHeight: 120, lineHeight: 1.5,
              }}
            />
          )}
        </AnimatePresence>

        {/* Bouton envoyer */}
        <motion.button
          whileHover={{ scale: 1.05, background: 'rgba(0,200,255,0.25)' }}
          whileTap={{ scale: 0.95 }}
          onClick={handleSend}
          disabled={isThinking || !value.trim()}
          style={{
            width: 40, height: 36, borderRadius: 4,
            border: '1px solid var(--cyan2)',
            background: 'rgba(0,200,255,0.1)',
            color: 'var(--cyan)', cursor: isThinking || !value.trim() ? 'not-allowed' : 'pointer',
            fontSize: 16, margin: 6, flexShrink: 0,
            opacity: isThinking || !value.trim() ? 0.3 : 1,
            transition: 'opacity 0.2s',
          }}
        >
          ➤
        </motion.button>
      </motion.div>

      {/* Indicateur de statut thinking */}
      <AnimatePresence>
        {isThinking && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            style={{ fontSize: 10, color: 'var(--cyan)', letterSpacing: 1, whiteSpace: 'nowrap' }}
          >
            <motion.span animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1, repeat: Infinity }}>
              TRAITEMENT...
            </motion.span>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.footer>
  )
}
