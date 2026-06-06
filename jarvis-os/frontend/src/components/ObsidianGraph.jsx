import { useEffect, useRef } from 'react'

// ── Données du graphe ──────────────────────────────────────
const NODES = [
  { id: 'jarvis',     label: 'JARVIS',          color: '#00c8ff', size: 10, group: 'core'   },
  { id: 'agent',      label: 'Agent Juridique',  color: '#ff3366', size: 7,  group: 'projet' },
  { id: 'coffre',     label: 'Coffre-fort IA',   color: '#f59e0b', size: 7,  group: 'projet' },
  { id: 'cabinet',    label: 'Cabinet IA',       color: '#ff8c00', size: 7,  group: 'projet' },
  { id: 'obsidian',   label: 'Obsidian',         color: '#a855f7', size: 7,  group: 'projet' },
  { id: 'trading',    label: 'Trading IA',       color: '#00ff9d', size: 7,  group: 'projet' },
  { id: 'interfaces', label: 'Interfaces IA',    color: '#63b3ed', size: 6,  group: 'projet' },
  { id: 'n8n',        label: 'n8n',              color: '#ff8c00', size: 5,  group: 'tech'   },
  { id: 'llamaindex', label: 'LlamaIndex',       color: '#63b3ed', size: 5,  group: 'tech'   },
  { id: 'ollama',     label: 'Ollama',           color: '#00ff9d', size: 5,  group: 'tech'   },
  { id: 'claude',     label: 'Claude API',       color: '#00c8ff', size: 5,  group: 'tech'   },
  { id: 'notion',     label: 'Notion',           color: '#b8d4f0', size: 4,  group: 'tech'   },
  { id: 'fastapi',    label: 'FastAPI',          color: '#00ff9d', size: 5,  group: 'tech'   },
  { id: 'tally',      label: 'Tally.so',         color: '#ff3366', size: 4,  group: 'tech'   },
  { id: 'python',     label: 'Python',           color: '#f59e0b', size: 5,  group: 'tech'   },
  { id: 'docker',     label: 'Docker',           color: '#0088cc', size: 4,  group: 'tech'   },
  { id: 'rgpd',       label: 'RGPD',             color: '#a855f7', size: 4,  group: 'tech'   },
  { id: 'nomic',      label: 'Nomic Embed',      color: '#00ff9d', size: 4,  group: 'tech'   },
  { id: 'react',      label: 'React + FM',       color: '#63b3ed', size: 4,  group: 'tech'   },
  { id: 'roadmap',    label: 'Roadmap',          color: '#b8d4f0', size: 5,  group: 'doc'    },
]

const LINKS = [
  ['jarvis','agent'],['jarvis','coffre'],['jarvis','cabinet'],
  ['jarvis','obsidian'],['jarvis','trading'],['jarvis','interfaces'],
  ['jarvis','claude'],['jarvis','react'],['jarvis','roadmap'],
  ['agent','n8n'],['agent','tally'],['agent','notion'],['agent','python'],['agent','rgpd'],
  ['coffre','llamaindex'],['coffre','ollama'],['coffre','fastapi'],
  ['coffre','python'],['coffre','rgpd'],['coffre','nomic'],
  ['cabinet','n8n'],['cabinet','notion'],['cabinet','agent'],
  ['obsidian','llamaindex'],['obsidian','ollama'],['obsidian','nomic'],
  ['trading','python'],['trading','fastapi'],['trading','docker'],
  ['interfaces','react'],['interfaces','fastapi'],
  ['llamaindex','ollama'],['llamaindex','nomic'],
  ['fastapi','docker'],['fastapi','python'],
]

// ── Prompts câblés sur chaque nœud ────────────────────────
const PROMPTS = {
  jarvis:     'Résume tes capacités et donne-moi les 3 actions prioritaires de la semaine.',
  agent:      'État du projet Agent Automation Juridique et prochaine action concrète ?',
  coffre:     'Prochaine étape pour le Coffre-fort IA Juridique ?',
  cabinet:    'Point sur le Cabinet de Conseil IA : offre, cibles, prochaine étape.',
  obsidian:   'Comment structurer le vault Obsidian rapidement ? Guide étape par étape.',
  trading:    'Plan d\'apprentissage Trading IA : par où commencer concrètement ?',
  interfaces: 'Quelles interfaces IA reste-t-il à construire en priorité ?',
  n8n:        'Comment installer n8n en local et créer mon premier webhook Tally ?',
  llamaindex: 'Code minimal pour démarrer un RAG local avec LlamaIndex + Ollama.',
  ollama:     'Quels modèles Ollama installer pour mes projets ? Commandes exactes.',
  claude:     'Comment optimiser mes appels à l\'API Claude ? Bonnes pratiques.',
  notion:     'Comment configurer la Notion API pour l\'agent juridique ?',
  fastapi:    'Crée un squelette FastAPI pour le coffre-fort IA.',
  tally:      'Les 7 champs essentiels du formulaire intake juridique Tally.',
  python:     'Quelles bibliothèques Python installer en priorité ? pip install.',
  docker:     'Comment dockeriser n8n et FastAPI pour mon setup local ?',
  rgpd:       'Règles RGPD essentielles pour le coffre-fort IA juridique.',
  nomic:      'Comment installer et utiliser nomic-embed-text avec Ollama ?',
  react:      'Quelles animations Framer Motion ajouter en priorité à JARVIS ?',
  roadmap:    'Affiche ma roadmap complète et dis-moi où j\'en suis.',
}

export default function ObsidianGraph({ isThinking, onNodeClick, setHoveredNode }) {
  const canvasRef    = useRef(null)
  // Toutes les données mutables dans un seul ref → pas de problème de closure
  const stateRef     = useRef({
    nodes:      [],
    edges:      [],
    particles:  [],   // { edge, t, speed, r, alpha }
    mouse:      { x: -9999, y: -9999 },
    drag:       null,
    hovered:    null,
    alpha:      1,    // température de simulation
    raf:        null,
    lastTs:     0,
  })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const S = stateRef.current

    // ── Init nœuds + arêtes ─────────────────────────────────
    function initGraph() {
      const W = canvas.width, H = canvas.height

      const idxOf = {}
      S.nodes = NODES.map((n, i) => {
        idxOf[n.id] = i
        const angle = (i / NODES.length) * Math.PI * 2
        const r     = Math.min(W, H) * 0.3
        return {
          ...n,
          x:  n.id === 'jarvis' ? W / 2 : W / 2 + Math.cos(angle) * r * (0.5 + Math.random() * 0.9),
          y:  n.id === 'jarvis' ? H / 2 : H / 2 + Math.sin(angle) * r * (0.5 + Math.random() * 0.9),
          vx: 0, vy: 0,
        }
      })

      S.edges = LINKS
        .map(([a, b]) => ({ a: idxOf[a], b: idxOf[b] }))
        .filter(e => e.a !== undefined && e.b !== undefined)

      S.particles = []
      S.alpha     = 1
    }

    // ── Resize ──────────────────────────────────────────────
    function resize() {
      canvas.width  = canvas.offsetWidth  || canvas.clientWidth  || 800
      canvas.height = canvas.offsetHeight || canvas.clientHeight || 600
      initGraph()
    }

    // Attendre que le DOM soit laid out
    requestAnimationFrame(() => {
      resize()
      S.raf = requestAnimationFrame(tick)
    })

    const ro = new ResizeObserver(resize)
    ro.observe(canvas.parentElement || canvas)

    // ── Physique ─────────────────────────────────────────────
    function physics(W, H) {
      const nodes = S.nodes
      const REP   = 2600 * S.alpha
      const ATT   = 0.016 * S.alpha
      const GRAV  = 0.010 * S.alpha
      const DAMP  = 0.86
      const cx = W / 2, cy = H / 2

      // Répulsion
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const ni = nodes[i], nj = nodes[j]
          const dx = nj.x - ni.x, dy = nj.y - ni.y
          const d2 = dx * dx + dy * dy + 1
          const f  = REP / d2
          ni.vx -= dx * f; ni.vy -= dy * f
          nj.vx += dx * f; nj.vy += dy * f
        }
      }

      // Attraction (ressort)
      S.edges.forEach(({ a, b }) => {
        const na = nodes[a], nb = nodes[b]
        const dx = nb.x - na.x, dy = nb.y - na.y
        const d  = Math.sqrt(dx * dx + dy * dy) + 0.1
        const f  = ATT * d
        na.vx += dx * f; na.vy += dy * f
        nb.vx -= dx * f; nb.vy -= dy * f
      })

      // Gravité centre
      nodes.forEach(n => {
        if (n.id === 'jarvis') return
        n.vx += (cx - n.x) * GRAV
        n.vy += (cy - n.y) * GRAV
      })

      // Intégration
      nodes.forEach(n => {
        if (n === S.drag) { n.vx = 0; n.vy = 0; return }
        n.vx *= DAMP; n.vy *= DAMP
        n.x  += n.vx; n.y  += n.vy
        const m = 50
        n.x = Math.max(m, Math.min(W - m, n.x))
        n.y = Math.max(m, Math.min(H - m, n.y))
      })

      if (S.alpha > 0.04) S.alpha *= 0.997
    }

    // ── Boucle de rendu ──────────────────────────────────────
    function tick(ts) {
      S.raf = requestAnimationFrame(tick)

      const W = canvas.width, H = canvas.height
      if (!W || !H) return

      const dt = Math.min(ts - S.lastTs, 50)
      S.lastTs = ts

      const ctx      = canvas.getContext('2d')
      const thinking = stateRef.current._thinking  // via ref, toujours à jour
      const nodes    = S.nodes
      const mouse    = S.mouse

      // Physique
      physics(W, H)

      // ── Fond ──────────────────────────────────────────────
      ctx.fillStyle = '#0d1117'
      ctx.fillRect(0, 0, W, H)

      // Vignette
      const vig = ctx.createRadialGradient(W/2, H/2, H * 0.15, W/2, H/2, H * 0.8)
      vig.addColorStop(0, 'transparent')
      vig.addColorStop(1, 'rgba(0,0,0,0.5)')
      ctx.fillStyle = vig
      ctx.fillRect(0, 0, W, H)

      // ── Hover ─────────────────────────────────────────────
      let hov = null
      nodes.forEach(n => {
        if (Math.hypot(n.x - mouse.x, n.y - mouse.y) < n.size + 14) hov = n
      })
      if (hov?.id !== S.hovered) {
        S.hovered = hov?.id ?? null
        setHoveredNode(S.hovered)
      }

      // ── Arêtes ────────────────────────────────────────────
      S.edges.forEach(edge => {
        const na = nodes[edge.a], nb = nodes[edge.b]
        if (!na || !nb) return
        const hi = hov && (na.id === hov.id || nb.id === hov.id)

        // Ligne
        ctx.beginPath()
        ctx.moveTo(na.x, na.y)
        ctx.lineTo(nb.x, nb.y)
        ctx.strokeStyle = hi ? 'rgba(99,179,237,0.6)' : 'rgba(99,179,237,0.1)'
        ctx.lineWidth   = hi ? 1.2 : 0.5
        ctx.stroke()
      })

      // ── Particules ─────────────────────────────────────────
      const spMult = thinking ? 4.5 : 1
      // Spawn
      S.edges.forEach(edge => {
        const rate = thinking ? 0.14 : (hov && (nodes[edge.a]?.id === hov.id || nodes[edge.b]?.id === hov.id)) ? 0.07 : 0.018
        if (Math.random() < rate * (dt / 16)) {
          S.particles.push({
            edge, t: 0,
            speed: (0.0008 + Math.random() * 0.0014),
            r:     1.2 + Math.random() * 1.8,
            alpha: 0.5 + Math.random() * 0.5,
          })
        }
      })
      // Update + draw
      S.particles = S.particles.filter(p => {
        p.t += p.speed * dt * spMult
        if (p.t >= 1) return false
        const na = nodes[p.edge.a], nb = nodes[p.edge.b]
        if (!na || !nb) return false
        const px = na.x + (nb.x - na.x) * p.t
        const py = na.y + (nb.y - na.y) * p.t
        const col = thinking ? '255,130,50' : '99,179,237'
        ctx.beginPath()
        ctx.arc(px, py, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${col},${p.alpha})`
        ctx.fill()
        return true
      })
      // Limite particules
      if (S.particles.length > 400) S.particles.splice(0, S.particles.length - 400)

      // ── Nœuds ─────────────────────────────────────────────
      const now = ts / 1000
      nodes.forEach(n => {
        const hi     = hov?.id === n.id
        const isCore = n.id === 'jarvis'
        const pulse  = Math.sin(now * (isCore ? 1.8 : 1.1) + n.x * 0.005) * 0.5 + 0.5

        // Glow
        const gr = n.size * (hi ? 5 : 3.2) + pulse * n.size * 0.6
        const grd = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, gr)
        const ga  = hi ? 0.4 : isCore ? 0.22 : 0.1
        grd.addColorStop(0,   n.color + Math.round(ga * 255).toString(16).padStart(2,'0'))
        grd.addColorStop(0.6, n.color + '0a')
        grd.addColorStop(1,   'transparent')
        ctx.beginPath()
        ctx.arc(n.x, n.y, gr, 0, Math.PI * 2)
        ctx.fillStyle = grd
        ctx.fill()

        // Disque
        const r = n.size + (hi ? 2.5 : 0) + (isCore ? pulse : 0)
        ctx.beginPath()
        ctx.arc(n.x, n.y, r, 0, Math.PI * 2)
        ctx.fillStyle   = n.color
        ctx.globalAlpha = hi ? 1 : 0.88
        ctx.fill()
        ctx.globalAlpha = 1

        // Bordure
        ctx.beginPath()
        ctx.arc(n.x, n.y, r, 0, Math.PI * 2)
        ctx.strokeStyle = hi ? '#ffffff' : n.color + 'bb'
        ctx.lineWidth   = hi ? 2 : 0.8
        ctx.stroke()

        // Anneaux JARVIS
        if (isCore) {
          [[1.9, 0.7, n.color + '55', 1.2],[2.6, -0.4, '#00ff9d33', 0.8]].forEach(([rm, sp, sc, lw]) => {
            ctx.beginPath()
            ctx.arc(n.x, n.y, r * rm, now * sp, now * sp + 1.3)
            ctx.strokeStyle = sc; ctx.lineWidth = lw
            ctx.stroke()
          })
        }

        // Label
        const fs = hi ? 12 : isCore ? 11 : n.group === 'projet' ? 10 : 9
        ctx.font        = `${hi ? 600 : 400} ${fs}px 'SF Mono', 'Fira Code', monospace`
        ctx.textAlign   = 'center'
        ctx.fillStyle   = hi ? '#ffffff' : n.color + 'cc'
        ctx.globalAlpha = hi ? 1 : 0.72
        ctx.fillText(n.label, n.x, n.y + r + 14)
        ctx.globalAlpha = 1
      })
    }

    // ── Événements souris ────────────────────────────────────
    function getXY(e) {
      const rect = canvas.getBoundingClientRect()
      return { x: e.clientX - rect.left, y: e.clientY - rect.top }
    }

    function onMove(e) {
      const { x, y } = getXY(e)
      S.mouse.x = x; S.mouse.y = y
      if (S.drag) {
        S.drag.x = x; S.drag.y = y
        S.drag.vx = 0; S.drag.vy = 0
        S.alpha = Math.min(S.alpha + 0.04, 1)
      }
    }

    function onDown(e) {
      const { x, y } = getXY(e)
      S.drag = S.nodes.find(n => Math.hypot(n.x - x, n.y - y) < n.size + 14) ?? null
    }

    function onUp(e) {
      const { x, y } = getXY(e)
      if (!S.drag) {
        const hit = S.nodes.find(n => Math.hypot(n.x - x, n.y - y) < n.size + 14)
        if (hit) onNodeClick?.({ ...hit, prompt: PROMPTS[hit.id] })
      }
      S.drag = null
    }

    canvas.addEventListener('mousemove', onMove)
    canvas.addEventListener('mousedown', onDown)
    canvas.addEventListener('mouseup',   onUp)
    canvas.style.cursor = 'crosshair'

    return () => {
      cancelAnimationFrame(S.raf)
      ro.disconnect()
      canvas.removeEventListener('mousemove', onMove)
      canvas.removeEventListener('mousedown', onDown)
      canvas.removeEventListener('mouseup',   onUp)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])   // ← une seule fois, sans deps changeantes

  // Passer isThinking via ref pour éviter de recréer la boucle
  stateRef.current._thinking = isThinking

  return (
    <canvas
      ref={canvasRef}
      style={{ width: '100%', height: '100%', display: 'block' }}
    />
  )
}
