import { motion } from 'framer-motion'

function formatText(text) {
  return text
    .replace(/```(\w*)\n?([\s\S]*?)```/g, '<pre style="background:var(--bg);border:1px solid var(--border);border-radius:6px;padding:12px;overflow-x:auto;font-size:11px;color:var(--green);margin:8px 0">$2</pre>')
    .replace(/`([^`\n]+)`/g, '<code style="background:var(--bg);border:1px solid var(--border);padding:1px 5px;border-radius:3px;font-size:11px;color:var(--cyan)">$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong style="color:var(--text)">$1</strong>')
    .replace(/^#{1,3} (.+)/gm, '<strong style="color:var(--cyan);display:block;margin:6px 0 2px">$1</strong>')
    .replace(/\n\n/g, '<br><br>')
    .replace(/\n/g, '<br>')
}

export default function Message({ msg }) {
  const isJarvis = msg.role === 'jarvis'

  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: 'spring', stiffness: 400, damping: 35 }}
      style={{
        display: 'flex',
        gap: 12,
        flexDirection: isJarvis ? 'row' : 'row-reverse',
      }}
    >
      {/* Avatar */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        style={{
          width: 36, height: 36, borderRadius: '50%', flexShrink: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 16,
          border: `1px solid ${isJarvis ? 'var(--cyan2)' : 'var(--green)'}`,
          background: isJarvis ? 'rgba(0,200,255,0.05)' : 'rgba(0,255,157,0.05)',
          boxShadow: isJarvis ? '0 0 12px rgba(0,200,255,0.15)' : '0 0 12px rgba(0,255,157,0.1)',
        }}
      >
        {isJarvis ? '🤖' : '👤'}
      </motion.div>

      {/* Contenu */}
      <div style={{ maxWidth: '72%' }}>
        {/* Bulle */}
        <motion.div
          initial={{ opacity: 0, x: isJarvis ? -10 : 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.05, duration: 0.25 }}
          style={{
            padding: '12px 16px',
            borderRadius: 8,
            fontSize: 13, lineHeight: 1.75,
            border: `1px solid ${isJarvis ? 'rgba(0,200,255,0.15)' : 'rgba(0,255,157,0.2)'}`,
            background: isJarvis ? 'var(--panel)' : 'rgba(0,255,157,0.04)',
            textAlign: isJarvis ? 'left' : 'right',
          }}
          dangerouslySetInnerHTML={{ __html: formatText(msg.text) }}
        />

        {/* Tool chips */}
        {msg.tools?.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 6 }}
          >
            {msg.tools.map((t, i) => (
              <motion.span
                key={i}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.1 + i * 0.05, type: 'spring', stiffness: 500 }}
                style={{
                  fontSize: 9, padding: '3px 8px', borderRadius: 20,
                  border: '1px solid rgba(255,140,0,0.3)',
                  background: 'rgba(255,140,0,0.08)',
                  color: 'var(--orange)', letterSpacing: 1,
                }}
              >
                ⚡ {t.name}
              </motion.span>
            ))}
          </motion.div>
        )}

        {/* Horodatage */}
        <div style={{ fontSize: 9, color: 'var(--text3)', marginTop: 4, letterSpacing: 1, textAlign: isJarvis ? 'left' : 'right' }}>
          {msg.time}
        </div>
      </div>
    </motion.div>
  )
}
