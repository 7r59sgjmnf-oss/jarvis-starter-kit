import { useEffect, useRef, useCallback } from 'react'

// ── Définition du graphe ────────────────────────────────────
const NODES_DEF = [
  // Nœud central
  { id: 'jarvis',    label: 'JARVIS',          rx: 0.50, ry: 0.50, r: 22, color: '#00c8ff', type: 'core'    },
  // Projets
  { id: 'agent',     label: 'Agent Juridique',  rx: 0.22, ry: 0.26, r: 14, color: '#ff3366', type: 'project' },
  { id: 'coffre',    label: 'Coffre-fort IA',   rx: 0.74, ry: 0.22, r: 14, color: '#f59e0b', type: 'project' },
  { id: 'cabinet',   label: 'Cabinet IA',       rx: 0.14, ry: 0.62, r: 14, color: '#ff8c00', type: 'project' },
  { id: 'obsidian',  label: 'Obsidian',         rx: 0.80, ry: 0.70, r: 14, color: '#a855f7', type: 'project' },
  { id: 'trading',   label: 'Trading IA',       rx: 0.36, ry: 0.83, r: 14, color: '#00ff9d', type: 'project' },
  // Nœuds technologiques
  { id: 'n8n',       label: 'n8n',              rx: 0.07, ry: 0.40, r: 8,  color: '#ff8c00', type: 'tech'    },
  { id: 'llama',     label: 'LlamaIndex',       rx: 0.63, ry: 0.33, r: 8,  color: '#00c8ff', type: 'tech'    },
  { id: 'ollama',    label: 'Ollama',           rx: 0.90, ry: 0.46, r: 8,  color: '#00ff9d', type: 'tech'    },
  { id: 'anthropic', label: 'Claude API',       rx: 0.58, ry: 0.63, r: 8,  color: '#00c8ff', type: 'tech'    },
  { id: 'notion',    label: 'Notion',           rx: 0.28, ry: 0.46, r: 8,  color: '#b8d4f0', type: 'tech'    },
  { id: 'fastapi',   label: 'FastAPI',          rx: 0.83, ry: 0.86, r: 8,  color: '#00ff9d', type: 'tech'    },
  { id: 'tally',     label: 'Tally.so',         rx: 0.08, ry: 0.14, r: 8,  color: '#ff3366', type: 'tech'    },
  { id: 'python',    label: 'Python',           rx: 0.48, ry: 0.10, r: 8,  color: '#f59e0b', type: 'tech'    },
  { id: 'react',     label: 'React + FM',       rx: 0.42, ry: 0.70, r: 8,  color: '#00c8ff', type: 'tech'    },
  { id: 'docker',    label: 'Docker',           rx: 0.92, ry: 0.28, r: 8,  color: '#0088bb', type: 'tech'    },
  { id: 'rgpd',      label: 'RGPD',             rx: 0.68, ry: 0.80, r: 8,  color: '#a855f7', type: 'tech'    },
]

const EDGES_DEF = [
  // JARVIS → tout
  ['jarvis','agent'],['jarvis','coffre'],['jarvis','cabinet'],
  ['jarvis','obsidian'],['jarvis','trading'],['jarvis','anthropic'],
  ['jarvis','react'],
  // Projets → tech
  ['agent','n8n'],['agent','tally'],['agent','notion'],['agent','python'],
  ['coffre','llama'],['coffre','ollama'],['coffre','fastapi'],['coffre','python'],['coffre','rgpd'],
  ['cabinet','n8n'],['cabinet','notion'],
  ['obsidian','llama'],['obsidian','ollama'],['obsidian','rgpd'],
  ['trading','python'],['trading','fastapi'],['trading','docker'],
  // Tech entre eux
  ['llama','ollama'],['fastapi','docker'],['n8n','notion'],
]

// ── Classe particule ────────────────────────────────────────
class Particle {
  constructor(edge) {
    this.edge = edge
    this.t = Math.random()        // position 0→1 sur l'arête
    this.speed = 0.0008 + Math.random() * 0.0012
    this.alpha = 0.6 + Math.random() * 0.4
    this.size  = 2 + Math.random() * 2
  }
  update(dt) {
    this.t += this.speed * dt
    return this.t > 1  // true si la particule est arrivée
  }
}

export default function NeuralCanvas({ isThinking, onNodeClick, hoveredNode, setHoveredNode }) {
  const canvasRef = useRef(null)
  const stateRef  = useRef({
    nodes: [], edges: [],
    particles: [],
    mouse: { x: -999, y: -999 },
    hovered: null,
    bgParticles: [],
    animId: null,
    lastTime: 0,
  })

  // ── Initialisation ─────────────────────────────────────────
  const init = useCallback((canvas) => {
    const W = canvas.width
    const H = canvas.height
    const s = stateRef.current

    // Positionner les nœuds
    s.nodes = NODES_DEF.map(n => ({
      ...n,
      x: n.rx * W,
      y: n.ry * H,
      vx: (Math.random() - 0.5) * 0.15,  // légère dérive
      vy: (Math.random() - 0.5) * 0.15,
      pulse: Math.random() * Math.PI * 2, // phase du pulse
    }))

    // Construire les arêtes (index→index)
    s.edges = EDGES_DEF.map(([a, b]) => ({
      a: s.nodes.findIndex(n => n.id === a),
      b: s.nodes.findIndex(n => n.id === b),
      particles: [],
    })).filter(e => e.a !== -1 && e.b !== -1)

    // Particules de fond (étoiles flottantes)
    s.bgParticles = Array.from({ length: 80 }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      r: 0.5 + Math.random() * 1.2,
      alpha: 0.05 + Math.random() * 0.15,
      vx: (Math.random() - 0.5) * 0.08,
      vy: (Math.random() - 0.5) * 0.08,
    }))

    // Particules initiales sur les arêtes
    s.edges.forEach(e => {
      const count = 1 + Math.floor(Math.random() * 2)
      for (let i = 0; i < count; i++) e.particles.push(new Particle(e))
    })
  }, [])

  // ── Boucle de rendu ────────────────────────────────────────
  const render = useCallback((timestamp) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const s = stateRef.current
    const dt = Math.min(timestamp - s.lastTime, 50)
    s.lastTime = timestamp

    const W = canvas.width
    const H = canvas.height
    const thinking = isThinking

    // Fond
    ctx.fillStyle = '#020812'
    ctx.fillRect(0, 0, W, H)

    // ── Particules de fond ──────────────────────────────────
    s.bgParticles.forEach(p => {
      p.x += p.vx; p.y += p.vy
      if (p.x < 0) p.x = W; if (p.x > W) p.x = 0
      if (p.y < 0) p.y = H; if (p.y > H) p.y = 0
      ctx.beginPath()
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
      ctx.fillStyle = `rgba(0,200,255,${p.alpha})`
      ctx.fill()
    })

    // ── Détection hover ─────────────────────────────────────
    let hovId = null
    s.nodes.forEach(n => {
      const dx = n.x - s.mouse.x
      const dy = n.y - s.mouse.y
      if (Math.sqrt(dx * dx + dy * dy) < n.r + 10) hovId = n.id
    })
    if (hovId !== s.hovered) {
      s.hovered = hovId
      setHoveredNode(hovId)
    }

    // ── Dérive douce des nœuds ──────────────────────────────
    s.nodes.forEach(n => {
      if (n.type === 'core') return   // JARVIS ne bouge pas
      n.x += n.vx * (dt / 16)
      n.y += n.vy * (dt / 16)
      // Rebond sur les bords (zone centrale réservée au label chat)
      const margin = 30
      if (n.x < margin || n.x > W - margin) n.vx *= -1
      if (n.y < margin || n.y > H - margin) n.vy *= -1
      // Attraction vers position d'origine
      n.x += (n.rx * W - n.x) * 0.002
      n.y += (n.ry * H - n.y) * 0.002
    })

    // ── Arêtes ──────────────────────────────────────────────
    s.edges.forEach(edge => {
      const na = s.nodes[edge.a]
      const nb = s.nodes[edge.b]
      if (!na || !nb) return

      const isHighlighted = s.hovered &&
        (na.id === s.hovered || nb.id === s.hovered)
      const isCoreEdge = na.type === 'core' || nb.type === 'core'

      // Ligne de connexion
      const alpha = isHighlighted ? 0.55 : isCoreEdge ? 0.18 : 0.08
      ctx.beginPath()
      ctx.moveTo(na.x, na.y)
      ctx.lineTo(nb.x, nb.y)
      ctx.strokeStyle = `rgba(0,200,255,${alpha})`
      ctx.lineWidth = isHighlighted ? 1.2 : 0.6
      ctx.stroke()

      // Mise à jour et dessin des particules
      const speedMult = thinking ? 3 : isHighlighted ? 2 : 1
      edge.particles = edge.particles.filter(p => {
        const done = p.update(dt * speedMult)
        if (done) return false
        const px = na.x + (nb.x - na.x) * p.t
        const py = na.y + (nb.y - na.y) * p.t
        const particleAlpha = isHighlighted ? p.alpha : p.alpha * 0.5
        const color = thinking ? '255,100,50' : '0,200,255'
        ctx.beginPath()
        ctx.arc(px, py, p.size * (isHighlighted ? 1.4 : 1), 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${color},${particleAlpha})`
        ctx.fill()
        return true
      })

      // Générer de nouvelles particules
      const spawnRate = thinking ? 0.08 : isHighlighted ? 0.05 : 0.012
      if (Math.random() < spawnRate * (dt / 16)) {
        edge.particles.push(new Particle(edge))
      }
    })

    // ── Nœuds ───────────────────────────────────────────────
    const now = timestamp / 1000
    s.nodes.forEach(n => {
      const isHov = n.id === s.hovered
      const pulse = Math.sin(now * 1.5 + n.pulse) * 0.5 + 0.5

      // Glow externe
      const glowR = n.r + 8 + (isHov ? 10 : 0) + pulse * (n.type === 'core' ? 10 : 4)
      const grad = ctx.createRadialGradient(n.x, n.y, n.r * 0.3, n.x, n.y, glowR)
      const glowAlpha = isHov ? 0.4 : n.type === 'core' ? 0.25 : 0.12
      grad.addColorStop(0, n.color + Math.round(glowAlpha * 255).toString(16).padStart(2, '0'))
      grad.addColorStop(1, 'transparent')
      ctx.beginPath()
      ctx.arc(n.x, n.y, glowR, 0, Math.PI * 2)
      ctx.fillStyle = grad
      ctx.fill()

      // Cercle principal
      ctx.beginPath()
      ctx.arc(n.x, n.y, n.r + (isHov ? 2 : 0), 0, Math.PI * 2)
      ctx.fillStyle = n.color + '18'
      ctx.strokeStyle = n.color + (isHov ? 'ff' : '99')
      ctx.lineWidth = isHov ? 2 : 1.2
      ctx.fill()
      ctx.stroke()

      // Cercle interne (core uniquement)
      if (n.type === 'core') {
        const innerR = n.r * 0.55 + pulse * 3
        ctx.beginPath()
        ctx.arc(n.x, n.y, innerR, 0, Math.PI * 2)
        ctx.strokeStyle = n.color + 'aa'
        ctx.lineWidth = 1
        ctx.stroke()
        // Anneau rotatif
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r * 1.4, now * 0.8, now * 0.8 + 1.2)
        ctx.strokeStyle = n.color + '55'
        ctx.lineWidth = 1.5
        ctx.stroke()
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r * 1.65, -now * 0.5, -now * 0.5 + 0.8)
        ctx.strokeStyle = '#00ff9d44'
        ctx.lineWidth = 1
        ctx.stroke()
      }

      // Label
      const fontSize = n.type === 'core' ? 11 : n.type === 'project' ? 10 : 8
      ctx.font = `${isHov ? 700 : 600} ${fontSize}px SF Mono, Fira Code, monospace`
      ctx.textAlign = 'center'
      ctx.fillStyle = isHov ? n.color : n.color + 'cc'
      ctx.fillText(n.label, n.x, n.y + n.r + 14)

      // Point central
      ctx.beginPath()
      ctx.arc(n.x, n.y, 2.5, 0, Math.PI * 2)
      ctx.fillStyle = n.color
      ctx.fill()
    })

    s.animId = requestAnimationFrame(render)
  }, [isThinking, setHoveredNode])

  // ── Setup et resize ─────────────────────────────────────────
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const resize = () => {
      canvas.width  = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
      init(canvas)
    }

    resize()
    window.addEventListener('resize', resize)

    const s = stateRef.current

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      s.mouse.x = e.clientX - rect.left
      s.mouse.y = e.clientY - rect.top
    }

    const onClick = (e) => {
      const rect = canvas.getBoundingClientRect()
      const mx = e.clientX - rect.left
      const my = e.clientY - rect.top
      const clicked = s.nodes.find(n => {
        const dx = n.x - mx; const dy = n.y - my
        return Math.sqrt(dx * dx + dy * dy) < n.r + 10
      })
      if (clicked) onNodeClick?.(clicked)
    }

    canvas.addEventListener('mousemove', onMove)
    canvas.addEventListener('click', onClick)

    s.animId = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(s.animId)
      window.removeEventListener('resize', resize)
      canvas.removeEventListener('mousemove', onMove)
      canvas.removeEventListener('click', onClick)
    }
  }, [init, render, onNodeClick])

  return (
    <canvas
      ref={canvasRef}
      style={{ width: '100%', height: '100%', display: 'block', cursor: 'crosshair' }}
    />
  )
}
