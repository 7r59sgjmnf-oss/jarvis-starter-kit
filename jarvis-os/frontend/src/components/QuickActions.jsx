import { motion } from 'framer-motion'

const ACTIONS = [
  { icon: '📊', label: 'Infos système',     prompt: 'Donne-moi les informations système : CPU, RAM, disque et batterie.' },
  { icon: '🎯', label: 'Priorités semaine', prompt: 'Fais-moi un point de situation rapide et donne les 3 priorités de cette semaine.' },
  { icon: '💻', label: 'Ouvrir VS Code',    prompt: 'Ouvre VS Code.' },
  { icon: '🧠', label: 'Ouvrir Obsidian',   prompt: 'Ouvre Obsidian.' },
  { icon: '🔍', label: 'Veille LegalTech',  prompt: 'Lance une recherche Perplexity : actualités LegalTech France 2026.' },
  { icon: '⚡', label: 'Prochaine action',   prompt: 'Quelle est la chose la plus importante à faire maintenant pour avancer ?' },
  { icon: '📁', label: 'Workspace',          prompt: 'Ouvre le dossier jarvis-starter-kit sur le bureau.' },
  { icon: '⚙️', label: 'Lancer n8n',         prompt: 'Ouvre http://localhost:5678 dans le navigateur.' },
]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.3 } }
}
const item = {
  hidden: { opacity: 0, x: 20 },
  show:   { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 300, damping: 30 } }
}

export default function QuickActions({ onSend, isThinking, voices, selectedVoiceIdx, setSelectedVoiceIdx, ttsEnabled, setTtsEnabled }) {
  const frVoices = voices.filter(v => v.lang.startsWith('fr'))
  const displayVoices = frVoices.length ? frVoices : voices.slice(0, 6)

  return (
    <motion.aside
      initial={{ x: 220, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 200, damping: 30, delay: 0.2 }}
      style={{
        gridRow: 2,
        borderLeft: '1px solid var(--border)',
        background: 'var(--bg2)',
        display: 'flex', flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
      {/* Actions rapides */}
      <div style={{ fontSize: 9, letterSpacing: 3, color: 'var(--text3)', padding: '14px 12px 8px', borderBottom: '1px solid var(--border)', textTransform: 'uppercase' }}>
        Commandes rapides
      </div>

      <motion.div variants={container} initial="hidden" animate="show" style={{ padding: 10, display: 'flex', flexDirection: 'column', gap: 5 }}>
        {ACTIONS.map(a => (
          <motion.button
            key={a.label}
            variants={item}
            whileHover={{ x: -3, borderColor: 'var(--cyan)', color: 'var(--cyan)', background: 'rgba(0,200,255,0.05)' }}
            whileTap={{ scale: 0.97 }}
            onClick={() => !isThinking && onSend(a.prompt)}
            disabled={isThinking}
            style={{
              display: 'flex', alignItems: 'center', gap: 8,
              padding: '8px 10px', borderRadius: 4,
              border: '1px solid var(--border)',
              background: 'none', color: 'var(--text2)',
              fontFamily: 'inherit', fontSize: 10, letterSpacing: 0.5,
              cursor: isThinking ? 'not-allowed' : 'pointer',
              textAlign: 'left', transition: 'background 0.2s, border-color 0.2s, color 0.2s',
              opacity: isThinking ? 0.5 : 1,
            }}
          >
            <span style={{ fontSize: 14, flexShrink: 0 }}>{a.icon}</span>
            {a.label}
          </motion.button>
        ))}
      </motion.div>

      {/* Métriques */}
      <div style={{ fontSize: 9, letterSpacing: 3, color: 'var(--text3)', padding: '10px 12px 6px', borderTop: '1px solid var(--border)', textTransform: 'uppercase' }}>
        Synthèse vocale
      </div>

      <div style={{ padding: '8px 12px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        {/* Toggle TTS */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontSize: 10, letterSpacing: 1, color: 'var(--text2)' }}>AUTO-PAROLE</span>
          <motion.div
            onClick={() => setTtsEnabled(!ttsEnabled)}
            animate={{ background: ttsEnabled ? 'var(--cyan)' : 'var(--border)' }}
            style={{ width: 34, height: 18, borderRadius: 9, cursor: 'pointer', position: 'relative' }}
          >
            <motion.div
              animate={{ x: ttsEnabled ? 16 : 2 }}
              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              style={{ width: 14, height: 14, borderRadius: '50%', background: 'white', position: 'absolute', top: 2 }}
            />
          </motion.div>
        </div>

        {/* Sélection voix */}
        {displayVoices.length > 0 && (
          <div>
            <div style={{ fontSize: 9, color: 'var(--text3)', letterSpacing: 1, marginBottom: 4 }}>VOIX</div>
            <select
              value={selectedVoiceIdx}
              onChange={e => setSelectedVoiceIdx(+e.target.value)}
              style={{
                width: '100%', background: 'var(--bg)', border: '1px solid var(--border)',
                color: 'var(--text)', fontFamily: 'inherit', fontSize: 10,
                padding: '4px 6px', borderRadius: 3, outline: 'none',
              }}
            >
              {displayVoices.map((v, i) => (
                <option key={i} value={i}>{v.name}</option>
              ))}
            </select>
          </div>
        )}
      </div>
    </motion.aside>
  )
}
