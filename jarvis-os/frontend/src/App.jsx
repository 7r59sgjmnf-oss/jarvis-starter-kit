import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import './globals.css'

import { useJarvis } from './hooks/useJarvis'
import IntroOverlay   from './components/IntroOverlay'
import Header         from './components/Header'
import ChatArea       from './components/ChatArea'
import ChatInput      from './components/ChatInput'
import NeuralCanvas   from './components/NeuralCanvas'

// Prompts pré-câblés sur les nœuds du graphe
const NODE_PROMPTS = {
  jarvis:    'Fais-moi un résumé de ton statut et de toutes tes capacités actuelles.',
  agent:     'Quel est l\'état du projet Agent Automation Juridique ? Prochaine action ?',
  coffre:    'Prochaine étape concrète pour le Coffre-fort IA Juridique ?',
  cabinet:   'Point sur le Cabinet de Conseil IA : positionnement, offre, prochaine étape.',
  obsidian:  'Comment créer rapidement la structure du vault Obsidian ? Guide étape par étape.',
  trading:   'Plan d\'apprentissage Trading IA : par où commencer concrètement ?',
  n8n:       'Explique-moi comment installer n8n en local et créer un premier workflow.',
  llama:     'Comment démarrer avec LlamaIndex et Ollama pour un RAG local ? Code minimal.',
  ollama:    'Quels modèles Ollama installer en priorité pour mes projets ? Commandes exactes.',
  anthropic: 'Comment optimiser mes appels à l\'API Claude ? Bonnes pratiques et prompt caching.',
  notion:    'Comment configurer la Notion API pour l\'agent juridique ? Structure de base.',
  fastapi:   'Crée un squelette FastAPI minimal pour mon projet coffre-fort IA.',
  tally:     'Comment créer le formulaire intake juridique sur Tally.so ? Les 7 champs essentiels.',
  python:    'Quelles bibliothèques Python installer en priorité pour mes projets ? pip install.',
  react:     'Quelles animations Framer Motion ajouter en priorité à JARVIS v2 ?',
  docker:    'Comment dockeriser n8n et FastAPI pour mon setup local ?',
  rgpd:      'Quelles sont les règles RGPD essentielles pour le coffre-fort IA juridique ?',
}

// Panneau d'info nœud (affiché au click)
function NodeInfoPanel({ node, onClose, onAsk }) {
  if (!node) return null
  return (
    <AnimatePresence>
      <motion.div
        key={node.id}
        initial={{ opacity: 0, y: -12, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -8, scale: 0.95 }}
        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
        style={{
          position: 'absolute', top: 80, left: '50%', transform: 'translateX(-50%)',
          zIndex: 20,
          background: 'rgba(6,15,30,0.92)',
          border: `1px solid ${node.color}55`,
          borderRadius: 8, padding: '14px 18px',
          backdropFilter: 'blur(12px)',
          display: 'flex', alignItems: 'center', gap: 14,
          boxShadow: `0 0 30px ${node.color}22`,
          minWidth: 280,
        }}
      >
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: node.color, letterSpacing: 1, marginBottom: 2 }}>
            {node.label}
          </div>
          <div style={{ fontSize: 10, color: 'var(--text2)', letterSpacing: 1 }}>
            {node.type === 'core' ? 'NŒUD CENTRAL' : node.type === 'project' ? 'PROJET ACTIF' : 'TECHNOLOGIE'}
          </div>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => { onAsk(NODE_PROMPTS[node.id] || `Parle-moi du nœud ${node.label}`); onClose() }}
          style={{
            padding: '6px 12px', borderRadius: 4,
            border: `1px solid ${node.color}88`,
            background: `${node.color}15`,
            color: node.color, fontFamily: 'inherit', fontSize: 10,
            letterSpacing: 1, cursor: 'pointer',
          }}
        >
          INTERROGER
        </motion.button>
        <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--text2)', cursor: 'pointer', fontSize: 16 }}>✕</button>
      </motion.div>
    </AnimatePresence>
  )
}

export default function App() {
  const [booted,      setBooted]      = useState(false)
  const [hoveredNode, setHoveredNode] = useState(null)
  const [clickedNode, setClickedNode] = useState(null)
  const [chatOpen,    setChatOpen]    = useState(true)

  const {
    messages, isThinking, wsStatus,
    isListening, toggleVoice,
    ttsEnabled, setTtsEnabled,
    voices, selectedVoiceIdx, setSelectedVoiceIdx,
    send,
  } = useJarvis()

  const handleNodeClick = useCallback((node) => {
    setClickedNode(node)
  }, [])

  return (
    <>
      <AnimatePresence>
        {!booted && <IntroOverlay key="intro" onDone={() => setBooted(true)} />}
      </AnimatePresence>

      <div style={{
        width: '100vw', height: '100vh',
        display: 'flex', flexDirection: 'column',
        opacity: booted ? 1 : 0, transition: 'opacity 0.6s',
        position: 'relative',
      }}>
        {/* ── HEADER ── */}
        <Header wsStatus={wsStatus} isListening={isListening} />

        {/* ── ZONE PRINCIPALE ── */}
        <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>

          {/* Canvas réseau de neurones — FOND COMPLET */}
          <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
            <NeuralCanvas
              isThinking={isThinking}
              onNodeClick={handleNodeClick}
              hoveredNode={hoveredNode}
              setHoveredNode={setHoveredNode}
            />
          </div>

          {/* Panneau d'info nœud cliqué */}
          {clickedNode && (
            <NodeInfoPanel
              node={clickedNode}
              onClose={() => setClickedNode(null)}
              onAsk={send}
            />
          )}

          {/* Légende nœud survolé */}
          <AnimatePresence>
            {hoveredNode && !clickedNode && (
              <motion.div
                key="tooltip"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                style={{
                  position: 'absolute', bottom: 16, left: '50%', transform: 'translateX(-50%)',
                  zIndex: 10,
                  fontSize: 10, letterSpacing: 2, color: 'var(--text2)',
                  background: 'rgba(2,8,18,0.7)',
                  padding: '4px 12px', borderRadius: 20,
                  border: '1px solid var(--border)',
                  backdropFilter: 'blur(6px)',
                }}
              >
                Cliquer sur le nœud pour l'interroger
              </motion.div>
            )}
          </AnimatePresence>

          {/* Bouton toggle chat */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setChatOpen(!chatOpen)}
            style={{
              position: 'absolute', top: 12, right: chatOpen ? 'calc(360px + 12px)' : 12,
              zIndex: 20,
              width: 36, height: 36, borderRadius: '50%',
              border: '1px solid var(--border)',
              background: 'rgba(6,15,30,0.85)',
              color: 'var(--text2)', fontSize: 16, cursor: 'pointer',
              backdropFilter: 'blur(8px)',
              transition: 'right 0.3s',
            }}
          >
            {chatOpen ? '→' : '💬'}
          </motion.button>

          {/* ── PANNEAU CHAT — overlay droit ── */}
          <AnimatePresence>
            {chatOpen && (
              <motion.div
                key="chat"
                initial={{ x: 360, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: 360, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 300, damping: 35 }}
                style={{
                  position: 'absolute', top: 0, right: 0, bottom: 0,
                  width: 360, zIndex: 10,
                  background: 'rgba(6,15,30,0.88)',
                  backdropFilter: 'blur(16px)',
                  borderLeft: '1px solid rgba(0,200,255,0.12)',
                  display: 'flex', flexDirection: 'column',
                }}
              >
                {/* Header chat */}
                <div style={{
                  padding: '12px 16px',
                  borderBottom: '1px solid var(--border)',
                  display: 'flex', alignItems: 'center', gap: 10,
                }}>
                  <motion.div
                    animate={{ opacity: [0.6, 1, 0.6] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--cyan)', flexShrink: 0 }}
                  />
                  <span style={{ fontSize: 11, letterSpacing: 2, color: 'var(--cyan)' }}>CHAT JARVIS</span>

                  {/* Toggle TTS */}
                  <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontSize: 9, color: 'var(--text3)', letterSpacing: 1 }}>VOIX</span>
                    <motion.div
                      onClick={() => setTtsEnabled(!ttsEnabled)}
                      animate={{ background: ttsEnabled ? 'var(--cyan)' : 'var(--border)' }}
                      style={{ width: 28, height: 14, borderRadius: 7, cursor: 'pointer', position: 'relative' }}
                    >
                      <motion.div
                        animate={{ x: ttsEnabled ? 14 : 2 }}
                        transition={{ type: 'spring', stiffness: 500 }}
                        style={{ width: 10, height: 10, borderRadius: '50%', background: 'white', position: 'absolute', top: 2 }}
                      />
                    </motion.div>
                  </div>
                </div>

                {/* Messages */}
                <div style={{ flex: 1, overflow: 'hidden' }}>
                  <ChatArea messages={messages} isThinking={isThinking} />
                </div>

                {/* Actions rapides */}
                <div style={{
                  padding: '8px 10px',
                  borderTop: '1px solid var(--border)',
                  display: 'flex', gap: 6, flexWrap: 'wrap',
                }}>
                  {[
                    ['📊', 'Infos système', 'Donne-moi les informations système : CPU, RAM, disque, batterie.'],
                    ['🎯', 'Priorités', 'Quelles sont mes 3 priorités absolues cette semaine ?'],
                    ['💻', 'VS Code', 'Ouvre VS Code.'],
                    ['⚡', 'Prochaine action', 'Quelle est la chose la plus importante à faire maintenant ?'],
                  ].map(([icon, label, prompt]) => (
                    <motion.button
                      key={label}
                      whileHover={{ borderColor: 'var(--cyan)', color: 'var(--cyan)' }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => send(prompt)}
                      style={{
                        padding: '4px 8px', borderRadius: 4,
                        border: '1px solid var(--border)',
                        background: 'none', color: 'var(--text2)',
                        fontFamily: 'inherit', fontSize: 9, letterSpacing: 0.5,
                        cursor: 'pointer', display: 'flex', gap: 4, alignItems: 'center',
                        transition: 'color 0.2s, border-color 0.2s',
                      }}
                    >
                      <span>{icon}</span>{label}
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* ── FOOTER INPUT ── */}
        <div style={{ position: 'relative', zIndex: 10 }}>
          <ChatInput
            onSend={send}
            isThinking={isThinking}
            isListening={isListening}
            onToggleVoice={toggleVoice}
          />
        </div>
      </div>
    </>
  )
}
