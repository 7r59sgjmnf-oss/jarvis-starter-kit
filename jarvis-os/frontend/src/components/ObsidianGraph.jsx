import { useEffect, useRef, useCallback } from 'react'

// ── Graphe — nœuds & arêtes ────────────────────────────────
const NODES = [
  { id: 'jarvis',    label: 'JARVIS',           color: '#00c8ff', size: 10, group: 'core'    },
  { id: 'agent',     label: 'Agent Juridique',   color: '#ff3366', size: 7,  group: 'projet'  },
  { id: 'coffre',    label: 'Coffre-fort IA',    color: '#f59e0b', size: 7,  group: 'projet'  },
  { id: 'cabinet',   label: 'Cabinet IA',        color: '#ff8c00', size: 7,  group: 'projet'  },
  { id: 'obsidian',  label: 'Obsidian',          color: '#a855f7', size: 7,  group: 'projet'  },
  { id: 'trading',   label: 'Trading IA',        color: '#00ff9d', size: 7,  group: 'projet'  },
  { id: 'interfaces',label: 'Interfaces IA',     color: '#00c8ff', size: 6,  group: 'projet'  },
  { id: 'n8n',       label: 'n8n',               color: '#ff8c00', size: 5,  group: 'tech'    },
  { id: 'llamaindex',label: 'LlamaIndex',        color: '#00c8ff', size: 5,  group: 'tech'    },
  { id: 'ollama',    label: 'Ollama',            color: '#00ff9d', size: 5,  group: 'tech'    },
  { id: 'claude',    label: 'Claude API',        color: '#00c8ff', size: 5,  group: 'tech'    },
  { id: 'notion',    label: 'Notion',            color: '#b8d4f0', size: 4,  group: 'tech'    },
  { id: 'fastapi',   label: 'FastAPI',           color: '#00ff9d', size: 5,  group: 'tech'    },
  { id: 'tally',     label: 'Tally.so',          color: '#ff3366', size: 4,  group: 'tech'    },
  { id: 'python',    label: 'Python',            color: '#f59e0b', size: 5,  group: 'tech'    },
  { id: 'docker',    label: 'Docker',            color: '#0088cc', size: 4,  group: 'tech'    },
  { id: 'rgpd',      label: 'RGPD',              color: '#a855f7', size: 4,  group: 'tech'    },
  { id: 'nomic',     label: 'Nomic Embed',       color: '#00ff9d', size: 4,  group: 'tech'    },
  { id: 'react',     label: 'React + FM',        color: '#00c8ff', size: 4,  group: 'tech'    },
  { id: 'roadmap',   label: 'Roadmap',           color: '#b8d4f0', size: 5,  group: 'doc'     },
]

const LINKS = [
  ['jarvis','agent'],['jarvis','coffre'],['jarvis','cabinet'],
  ['jarvis','obsidian'],['jarvis','trading'],['jarvis','interfaces'],
  ['jarvis','claude'],['jarvis','react'],['jarvis','roadmap'],
  ['agent','n8n'],['agent','tally'],['agent','notion'],['agent','python'],['agent','rgpd'],
  ['coffre','llamaindex'],['coffre','ollama'],['coffre','fastapi'],
  ['coffre','python'],['coffre','rgpd'],['coffre','nomic'],
  ['cabinet','n8n'],['cabinet','notion'],['cabinet','agent'],['cabinet','coffre'],
  ['obsidian','llamaindex'],['obsidian','ollama'],['obsidian','nomic'],
  ['trading','python'],['trading','fastapi'],['trading','docker'],
  ['interfaces','react'],['interfaces','fastapi'],
  ['llamaindex','ollama'],['llamaindex','nomic'],
  ['fastapi','docker'],['fastapi','python'],
  ['roadmap','agent'],['roadmap','coffre'],['roadmap','cabinet'],
]

// ── Simulation de forces (style Obsidian) ──────────────────
function createSimulation(nodes, links, W, H) {
  // Positions initiales en cercle autour du centre
  nodes.forEach((n, i) => {
    if (n.id === 'jarvis') {
      n.x = W / 2; n.y = H / 2
    } else {
      const angle = (i / (nodes.length - 1)) * Math.PI * 2
      const r = Math.min(W, H) * 0.28
      n.x = W / 2 + Math.cos(angle) * r * (0.6 + Math.random() * 0.8)
      n.y = H / 2 + Math.sin(angle) * r * (0.6 + Math.random() * 0.8)
    }
    n.vx = 0; n.vy = 0
  })

  // Construire map id→index et liste d'adjacence
  const idxMap = {}
  nodes.forEach((n, i) => { idxMap[n.id] = i })

  const edges = links.map(([a, b]) => ({
    a: idxMap[a], b: idxMap[b],
    particles: [],
  })).filter(e => e.a !== undefined && e.b !== undefined)

  return { nodes, edges, idxMap }
}

function tickForces(nodes, edges, W, H, alpha) {
  const REPEL   = 2800 * alpha
  const ATTRACT = 0.018 * alpha
  const CENTER  = 0.012 * alpha
  const DAMP    = 0.88
  const cx = W / 2, cy = H / 2

  // Force de répulsion (Barnes-Hut simplifié : O(n²))
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const ni = nodes[i], nj = nodes[j]
      const dx = nj.x - ni.x
      const dy = nj.y - ni.y
      const dist2 = dx * dx + dy * dy + 1
      const force  = REPEL / dist2
      const fx = dx * force, fy = dy * force
      ni.vx -= fx; ni.vy -= fy
      nj.vx += fx; nj.vy += fy
    }
  }

  // Force d'attraction sur les arêtes (ressort)
  edges.forEach(({ a, b }) => {
    const na = nodes[a], nb = nodes[b]
    const dx = nb.x - na.x
    const dy = nb.y - na.y
    const dist = Math.sqrt(dx * dx + dy * dy) + 0.1
    const force = ATTRACT * dist
    const fx = dx * force, fy = dy * force
    na.vx += fx; na.vy += fy
    nb.vx -= fx; nb.vy -= fy
  })

  // Gravité vers le centre
  nodes.forEach(n => {
    if (n.id === 'jarvis') return  // JARVIS reste au centre
    n.vx += (cx - n.x) * CENTER
    n.vy += (cy - n.y) * CENTER
  })

  // Intégration + amortissement
  nodes.forEach(n => {
    n.vx *= DAMP; n.vy *= DAMP
    n.x  += n.vx; n.y  += n.vy
    // Garde les nœuds dans les limites
    const m = 40
    n.x = Math.max(m, Math.min(W - m, n.x))
    n.y = Math.max(m, Math.min(H - m, n.y))
  })
}

// ── Particule sur une arête ────────────────────────────────
class Particle {
  constructor() {
    this.t     = Math.random()
    this.speed = 0.001 + Math.random() * 0.002
    this.alpha = 0.5 + Math.random() * 0.5
    this.r     = 1.5 + Math.random() * 1.5
  }
  tick(dt, multiplier = 1) {
    this.t += this.speed * dt * multiplier
    return this.t >= 1
  }
}

// ── Composant principal ────────────────────────────────────
export default function ObsidianGraph({ isThinking, onNodeClick, setHoveredNode }) {
  const canvasRef = useRef(null)
  const simRef    = useRef(null)
  const mouseRef  = useRef({ x: -9999, y: -9999 })
  const rafRef    = useRef(null)
  const lastRef   = useRef(0)
  const alphaRef  = useRef(1)   // simulation se refroidit avec le temps

  // ── Init ──────────────────────────────────────────────────
  const init = useCallback((canvas) => {
    const W = canvas.width, H = canvas.height

    // Cloner les nodes pour réinitialiser
    const nodes = NODES.map(n => ({ ...n }))
    simRef.current = createSimulation(nodes, LINKS, W, H)
    alphaRef.current = 1
  }, [])

  // ── Rendu ─────────────────────────────────────────────────
  const draw = useCallback((ts) => {
    const canvas = canvasRef.current
    if (!canvas || !simRef.current) return
    const ctx  = canvas.getContext('2d')
    const W    = canvas.width, H = canvas.height
    const dt   = Math.min(ts - lastRef.current, 50)
    lastRef.current = ts

    const { nodes, edges } = simRef.current
    const mouse = mouseRef.current
    const thinking = isThinking

    // Refroidissement progressif de la simulation
    if (alphaRef.current > 0.05) alphaRef.current *= 0.995
    tickForces(nodes, edges, W, H, alphaRef.current)

    // ── Fond ─────────────────────────────────────────────────
    ctx.fillStyle = '#0d1117'
    ctx.fillRect(0, 0, W, H)

    // Légère vignette
    const vignette = ctx.createRadialGradient(W/2,H/2,H*0.2, W/2,H/2,H*0.85)
    vignette.addColorStop(0, 'transparent')
    vignette.addColorStop(1, 'rgba(0,0,0,0.45)')
    ctx.fillStyle = vignette
    ctx.fillRect(0, 0, W, H)

    // ── Hover detection ──────────────────────────────────────
    let hov = null
    nodes.forEach(n => {
      const dx = n.x - mouse.x, dy = n.y - mouse.y
      if (Math.hypot(dx, dy) < n.size + 12) hov = n
    })
    setHoveredNode(hov?.id ?? null)

    // ── Arêtes ───────────────────────────────────────────────
    edges.forEach(edge => {
      const na = nodes[edge.a], nb = nodes[edge.b]
      const isHov = hov && (na.id === hov.id || nb.id === hov.id)
      const lineAlpha = isHov ? 0.55 : 0.12

      // Ligne
      ctx.beginPath()
      ctx.moveTo(na.x, na.y)
      ctx.lineTo(nb.x, nb.y)
      ctx.strokeStyle = `rgba(99,179,237,${lineAlpha})`
      ctx.lineWidth   = isHov ? 1.2 : 0.6
      ctx.stroke()

      // Particules
      const mult = thinking ? 4 : isHov ? 2.5 : 1
      edge.particles = edge.particles.filter(p => {
        const done = p.tick(dt, mult)
        if (done) return false
        const px = na.x + (nb.x - na.x) * p.t
        const py = na.y + (nb.y - na.y) * p.t
        const col = thinking ? '255,120,50' : '99,179,237'
        ctx.beginPath()
        ctx.arc(px, py, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${col},${isHov ? p.alpha : p.alpha * 0.6})`
        ctx.fill()
        return true
      })

      // Spawn
      const rate = thinking ? 0.12 : isHov ? 0.06 : 0.015
      if (Math.random() < rate * (dt / 16))
        edge.particles.push(new Particle())
    })

    // ── Nœuds ────────────────────────────────────────────────
    const now = ts / 1000
    nodes.forEach(n => {
      const isHov  = hov?.id === n.id
      const isCore = n.id === 'jarvis'
      const pulse  = Math.sin(now * (isCore ? 1.8 : 1.2) + (n.x + n.y) * 0.01) * 0.5 + 0.5

      // Halo extérieur (glow Obsidian)
      const glowR = n.size * (isHov ? 4.5 : 3) + pulse * n.size * 0.5
      const grd   = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, glowR)
      const gA    = isHov ? 0.35 : isCore ? 0.2 : 0.1
      grd.addColorStop(0,   n.color + Math.round(gA * 255).toString(16).padStart(2,'0'))
      grd.addColorStop(0.5, n.color + '18')
      grd.addColorStop(1,  'transparent')
      ctx.beginPath()
      ctx.arc(n.x, n.y, glowR, 0, Math.PI * 2)
      ctx.fillStyle = grd
      ctx.fill()

      // Cercle principal — style Obsidian (petit, lumineux)
      const r = n.size + (isHov ? 2.5 : 0) + (isCore ? pulse * 1.5 : 0)
      ctx.beginPath()
      ctx.arc(n.x, n.y, r, 0, Math.PI * 2)
      ctx.fillStyle   = n.color
      ctx.globalAlpha = isHov ? 1 : 0.85
      ctx.fill()
      ctx.globalAlpha = 1

      // Bordure claire
      ctx.beginPath()
      ctx.arc(n.x, n.y, r, 0, Math.PI * 2)
      ctx.strokeStyle = isHov ? '#ffffff' : n.color + 'cc'
      ctx.lineWidth   = isHov ? 1.5 : 0.8
      ctx.stroke()

      // Anneau rotatif sur JARVIS uniquement
      if (isCore) {
        ctx.beginPath()
        ctx.arc(n.x, n.y, r * 1.9, now * 0.7, now * 0.7 + 1.4)
        ctx.strokeStyle = n.color + '55'
        ctx.lineWidth   = 1.2
        ctx.stroke()
        ctx.beginPath()
        ctx.arc(n.x, n.y, r * 2.6, -now * 0.4, -now * 0.4 + 0.9)
        ctx.strokeStyle = '#00ff9d33'
        ctx.lineWidth   = 0.8
        ctx.stroke()
      }

      // Label — style Obsidian : petit, discret, sous le nœud
      const fontSize = isHov ? 12 : n.group === 'core' ? 11 : n.group === 'projet' ? 10 : 9
      ctx.font        = `${isHov ? 600 : 400} ${fontSize}px SF Mono, Fira Code, monospace`
      ctx.textAlign   = 'center'
      ctx.fillStyle   = isHov ? '#ffffff' : n.color + 'cc'
      ctx.globalAlpha = isHov ? 1 : 0.7
      ctx.fillText(n.label, n.x, n.y + r + 13)
      ctx.globalAlpha = 1
    })

    rafRef.current = requestAnimationFrame(draw)
  }, [isThinking, setHoveredNode])

  // ── Setup ─────────────────────────────────────────────────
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
    rafRef.current = requestAnimationFrame(draw)

    const onMove = e => {
      const r = canvas.getBoundingClientRect()
      mouseRef.current = { x: e.clientX - r.left, y: e.clientY - r.top }
    }

    const onClick = e => {
      const r  = canvas.getBoundingClientRect()
      const mx = e.clientX - r.left, my = e.clientY - r.top
      const hit = simRef.current?.nodes.find(n =>
        Math.hypot(n.x - mx, n.y - my) < n.size + 12
      )
      if (hit) onNodeClick?.(hit)
      // Rechauffe la simulation au click
      alphaRef.current = Math.min(alphaRef.current + 0.3, 1)
    }

    // Drag pour déplacer les nœuds
    let dragging = null
    const onDown = e => {
      const r  = canvas.getBoundingClientRect()
      const mx = e.clientX - r.left, my = e.clientY - r.top
      dragging = simRef.current?.nodes.find(n =>
        Math.hypot(n.x - mx, n.y - my) < n.size + 12
      ) ?? null
      if (dragging) { dragging.vx = 0; dragging.vy = 0 }
    }
    const onDrag = e => {
      if (!dragging) return
      const r = canvas.getBoundingClientRect()
      dragging.x  = e.clientX - r.left
      dragging.y  = e.clientY - r.top
      dragging.vx = 0; dragging.vy = 0
      alphaRef.current = Math.min(alphaRef.current + 0.05, 1)
    }
    const onUp = () => { dragging = null }

    canvas.addEventListener('mousemove', onMove)
    canvas.addEventListener('click',     onClick)
    canvas.addEventListener('mousedown', onDown)
    canvas.addEventListener('mousemove', onDrag)
    canvas.addEventListener('mouseup',   onUp)

    return () => {
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener('resize', resize)
      canvas.removeEventListener('mousemove', onMove)
      canvas.removeEventListener('click',     onClick)
      canvas.removeEventListener('mousedown', onDown)
      canvas.removeEventListener('mousemove', onDrag)
      canvas.removeEventListener('mouseup',   onUp)
    }
  }, [init, draw, onNodeClick])

  return (
    <canvas
      ref={canvasRef}
      style={{ width: '100%', height: '100%', display: 'block', cursor: 'crosshair' }}
    />
  )
}
