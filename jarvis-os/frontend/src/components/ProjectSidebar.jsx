import { motion } from 'framer-motion'
import HUDCircle from './HUDCircle'

const PROJECTS = [
  { emoji: '🤖', name: 'Agent Juridique',  status: 'MVP URGENT · n8n',    pct: 15, color: '#ff3366', prompt: 'Quel est l\'état du projet Agent Automation Juridique et quelle est la prochaine action ?' },
  { emoji: '🏢', name: 'Cabinet IA',       status: 'Structuration',        pct: 10, color: '#ff8c00', prompt: 'Point sur le Cabinet de Conseil IA : où j\'en suis et prochaine étape ?' },
  { emoji: '⚖️', name: 'Coffre-fort IA',   status: 'Architecture · RAG',   pct: 8,  color: '#f59e0b', prompt: 'Prochaine étape concrète pour le Coffre-fort IA Juridique ?' },
  { emoji: '🧠', name: 'Second Cerveau',   status: 'Obsidian · À créer',   pct: 5,  color: '#00c8ff', prompt: 'Comment créer rapidement la structure du vault Obsidian ?' },
  { emoji: '⚡', name: 'JARVIS v2',         status: 'En ligne ✓',           pct: 40, color: '#00ff9d', prompt: 'Résume les fonctionnalités actuelles de JARVIS v2 et les prochaines à implémenter.' },
  { emoji: '📈', name: 'Trading IA',        status: 'Veille · Sandbox',     pct: 5,  color: '#a855f7', prompt: 'Plan d\'apprentissage pour le projet Trading IA : par où commencer ?' },
]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.2 } }
}
const item = {
  hidden: { opacity: 0, x: -20 },
  show:   { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 300, damping: 30 } }
}

export default function ProjectSidebar({ onSend, isThinking }) {
  return (
    <motion.aside
      initial={{ x: -280, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 200, damping: 30, delay: 0.15 }}
      style={{
        gridRow: 2,
        borderRight: '1px solid var(--border)',
        background: 'var(--bg2)',
        display: 'flex', flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
      {/* Titre */}
      <div style={{ fontSize: 9, letterSpacing: 3, color: 'var(--text3)', padding: '14px 16px 8px', borderBottom: '1px solid var(--border)', textTransform: 'uppercase' }}>
        Noyau central
      </div>

      {/* HUD */}
      <HUDCircle isThinking={isThinking} />

      {/* Projets */}
      <div style={{ fontSize: 9, letterSpacing: 3, color: 'var(--text3)', padding: '8px 16px', borderBottom: '1px solid var(--border)', textTransform: 'uppercase' }}>
        Projets actifs
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        style={{ flex: 1, overflowY: 'auto', padding: 8 }}
      >
        {PROJECTS.map((p) => (
          <motion.div
            key={p.name}
            variants={item}
            whileHover={{ x: 4, borderColor: 'rgba(0,200,255,0.3)', background: 'rgba(0,200,255,0.04)' }}
            whileTap={{ scale: 0.98 }}
            onClick={() => !isThinking && onSend(p.prompt)}
            style={{
              padding: '10px 12px', borderRadius: 4,
              border: '1px solid transparent',
              marginBottom: 4, cursor: 'pointer',
              transition: 'background 0.2s, border-color 0.2s',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
              <span style={{ fontSize: 16 }}>{p.emoji}</span>
              <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--text)' }}>{p.name}</span>
            </div>
            <div style={{ fontSize: 9, color: 'var(--text2)', letterSpacing: 1, marginBottom: 6 }}>{p.status}</div>
            {/* Progress bar */}
            <div style={{ height: 2, background: 'var(--border)', borderRadius: 2, overflow: 'hidden' }}>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${p.pct}%` }}
                transition={{ duration: 1, delay: 0.5, ease: 'easeOut' }}
                style={{ height: '100%', background: p.color, borderRadius: 2 }}
              />
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.aside>
  )
}
