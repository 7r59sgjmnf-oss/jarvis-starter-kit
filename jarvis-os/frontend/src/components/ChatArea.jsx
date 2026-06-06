import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useRef } from 'react'
import Message from './Message'

function ThinkingBubble() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      style={{ display: 'flex', gap: 12 }}
    >
      <div style={{
        width: 36, height: 36, borderRadius: '50%',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 16, border: '1px solid var(--cyan2)',
        background: 'rgba(0,200,255,0.05)',
        boxShadow: '0 0 12px rgba(0,200,255,0.15)', flexShrink: 0,
      }}>🤖</div>
      <div style={{
        padding: '14px 18px', borderRadius: 8,
        border: '1px solid rgba(0,200,255,0.15)',
        background: 'var(--panel)',
        display: 'flex', alignItems: 'center', gap: 6,
      }}>
        {[0, 1, 2].map(i => (
          <motion.div
            key={i}
            animate={{ scale: [1, 1.4, 1], opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1.2, delay: i * 0.2, repeat: Infinity }}
            style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--cyan)' }}
          />
        ))}
      </div>
    </motion.div>
  )
}

export default function ChatArea({ messages, isThinking }) {
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isThinking])

  return (
    <main style={{
      gridRow: 2, display: 'flex', flexDirection: 'column',
      overflow: 'hidden', position: 'relative',
    }}>
      {/* Halo d'ambiance */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'radial-gradient(ellipse at 20% 60%, rgba(0,100,180,0.04), transparent 60%), radial-gradient(ellipse at 80% 30%, rgba(0,200,100,0.03), transparent 50%)',
      }} />

      <div style={{
        flex: 1, overflowY: 'auto', padding: '20px 24px',
        display: 'flex', flexDirection: 'column', gap: 18,
        position: 'relative', zIndex: 1,
      }}>
        <AnimatePresence initial={false}>
          {messages.map(msg => (
            <Message key={msg.id} msg={msg} />
          ))}
          {isThinking && <ThinkingBubble key="thinking" />}
        </AnimatePresence>
        <div ref={bottomRef} />
      </div>
    </main>
  )
}
