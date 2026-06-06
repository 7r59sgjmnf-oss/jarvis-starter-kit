import { useEffect, useRef } from 'react'

// ─────────────────────────────────────────────────────────────
//  NeuronFire — Animation style "neurone qui s'embrase"
//  Réplique exacte du TikTok @jonathon.mj
//  Nœud central éblouissant + filaments lumineux jaillissants
//  Couleurs : blanc → cyan → violet/magenta
// ─────────────────────────────────────────────────────────────

const PROMPTS = {
  center: 'Fais-moi un point de situation complet sur tous mes projets et donne les 3 priorités de la semaine.',
}

// ── Helpers ──────────────────────────────────────────────────
const rand  = (a, b) => a + Math.random() * (b - a)
const lerp  = (a, b, t) => a + (b - a) * t
const clamp = (v, a, b) => Math.max(a, Math.min(b, v))

// Dessine une ligne lumineuse avec bloom
function glowLine(ctx, x1, y1, x2, y2, colorCore, colorGlow, alpha, width) {
  if (alpha <= 0) return
  ctx.save()
  ctx.globalAlpha = alpha * 0.18
  ctx.strokeStyle = colorGlow
  ctx.lineWidth   = width * 6
  ctx.shadowBlur  = 24
  ctx.shadowColor = colorGlow
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke()

  ctx.globalAlpha = alpha * 0.35
  ctx.lineWidth   = width * 3
  ctx.shadowBlur  = 12
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke()

  ctx.globalAlpha = alpha * 0.7
  ctx.strokeStyle = colorCore
  ctx.lineWidth   = width
  ctx.shadowBlur  = 6
  ctx.shadowColor = colorCore
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke()

  ctx.globalAlpha = alpha
  ctx.strokeStyle = '#ffffff'
  ctx.lineWidth   = width * 0.25
  ctx.shadowBlur  = 0
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke()
  ctx.restore()
}

// ── Classe Bolt (filament) ────────────────────────────────────
class Bolt {
  constructor(cx, cy, angle, opts = {}) {
    this.cx      = cx
    this.cy      = cy
    this.angle   = angle + rand(-opts.spread || -0.18, opts.spread || 0.18)
    this.speed   = opts.speed  || rand(2.8, 6.5)
    this.maxLen  = opts.maxLen || rand(80, 260)
    this.width   = opts.width  || rand(0.6, 1.8)
    this.len     = 0
    this.alive   = true
    this.depth   = opts.depth  || 0          // profondeur de branche
    this.phase   = Math.random() * Math.PI * 2  // scintillement
    this.hue     = opts.hue    || rand(180, 270) // cyan→violet
    this.children = []
    this.spawned  = false
  }

  // Couleurs selon la progression (blanc → cyan → violet)
  colors(t) {
    if (t < 0.25) {
      // blanc → cyan
      const r = Math.round(lerp(255, 0,   t / 0.25))
      const g = Math.round(lerp(255, 200, t / 0.25))
      return { core: `rgb(${r},${g},255)`, glow: '#00c8ff' }
    } else if (t < 0.65) {
      // cyan → violet
      const tt = (t - 0.25) / 0.4
      const r  = Math.round(lerp(0,   180, tt))
      const g  = Math.round(lerp(200, 80,  tt))
      const b  = 255
      return { core: `rgb(${r},${g},${b})`, glow: '#a855f7' }
    } else {
      // violet → magenta fade
      const tt = (t - 0.65) / 0.35
      const r  = Math.round(lerp(180, 220, tt))
      const g  = Math.round(lerp(80,  40,  tt))
      return { core: `rgb(${r},${g},255)`, glow: '#d946ef' }
    }
  }

  update(dt) {
    if (!this.alive) return
    this.len = Math.min(this.len + this.speed * (dt / 16), this.maxLen)

    // Naissance d'une branche enfant
    if (!this.spawned && this.len > this.maxLen * rand(0.3, 0.6) && this.depth < 3) {
      const n = this.depth < 1 ? rand(1, 3) : 1
      for (let i = 0; i < n; i++) {
        const spread = rand(0.3, 1.1) * (Math.random() < 0.5 ? 1 : -1)
        this.children.push(new Bolt(
          this.cx + Math.cos(this.angle) * this.len * rand(0.4, 0.8),
          this.cy + Math.sin(this.angle) * this.len * rand(0.4, 0.8),
          this.angle + spread,
          {
            maxLen: this.maxLen * rand(0.3, 0.6),
            width:  this.width  * rand(0.4, 0.7),
            speed:  this.speed  * rand(0.6, 0.9),
            depth:  this.depth  + 1,
            hue:    this.hue    + rand(-30, 30),
          }
        ))
      }
      this.spawned = true
    }

    this.children.forEach(c => c.update(dt))

    if (this.len >= this.maxLen) this.alive = false
  }

  draw(ctx) {
    const t      = this.len / this.maxLen
    const alpha  = clamp(1 - t * 0.6, 0, 1)
    const { core, glow } = this.colors(t)

    const ex = this.cx + Math.cos(this.angle) * this.len
    const ey = this.cy + Math.sin(this.angle) * this.len

    glowLine(ctx, this.cx, this.cy, ex, ey, core, glow, alpha, this.width)

    // Étincelle à la pointe
    if (this.len > this.maxLen * 0.5) {
      const sa = alpha * 0.9
      ctx.save()
      ctx.globalAlpha = sa
      ctx.fillStyle   = '#ffffff'
      ctx.shadowBlur  = 16
      ctx.shadowColor = glow
      ctx.beginPath()
      ctx.arc(ex, ey, this.width * 1.2, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()
    }

    this.children.forEach(c => c.draw(ctx))
  }

  isDead() {
    return !this.alive && this.children.every(c => c.isDead())
  }
}

// ── Classe Particle ───────────────────────────────────────────
class Particle {
  constructor(cx, cy) {
    const angle = rand(0, Math.PI * 2)
    const speed = rand(0.4, 2.2)
    this.x    = cx + rand(-20, 20)
    this.y    = cy + rand(-20, 20)
    this.vx   = Math.cos(angle) * speed
    this.vy   = Math.sin(angle) * speed
    this.life = 1
    this.decay = rand(0.008, 0.025)
    this.r    = rand(1, 3.5)
    this.hue  = rand(170, 290)  // cyan→violet
  }
  update() {
    this.x    += this.vx
    this.y    += this.vy
    this.vx   *= 0.97
    this.vy   *= 0.97
    this.life -= this.decay
  }
  draw(ctx) {
    const a   = clamp(this.life, 0, 1)
    const col = `hsl(${this.hue},100%,70%)`
    ctx.save()
    ctx.globalAlpha = a
    ctx.fillStyle   = col
    ctx.shadowBlur  = 10
    ctx.shadowColor = col
    ctx.beginPath()
    ctx.arc(this.x, this.y, this.r * a, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()
  }
  isDead() { return this.life <= 0 }
}

// ── Composant React ───────────────────────────────────────────
export default function ObsidianGraph({ isThinking, onNodeClick }) {
  const canvasRef = useRef(null)
  const stateRef  = useRef({
    bolts:     [],
    particles: [],
    raf:       null,
    lastTs:    0,
    spawnTimer: 0,
    // Hover sur le nœud central
    mouse:     { x: -999, y: -999 },
    hovCenter: false,
  })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const S = stateRef.current

    // ── Resize ────────────────────────────────────────────────
    function resize() {
      canvas.width  = canvas.offsetWidth  || 800
      canvas.height = canvas.offsetHeight || 600
    }

    requestAnimationFrame(() => {
      resize()
      S.raf = requestAnimationFrame(tick)
    })

    const ro = new ResizeObserver(resize)
    ro.observe(canvas.parentElement || canvas)

    // ── Spawn un burst de filaments depuis le centre ───────────
    function spawnBurst(cx, cy, count, opts = {}) {
      const n = count || Math.floor(rand(8, 18))
      for (let i = 0; i < n; i++) {
        const angle = (i / n) * Math.PI * 2 + rand(-0.3, 0.3)
        S.bolts.push(new Bolt(cx, cy, angle, {
          maxLen: rand(opts.minLen || 100, opts.maxLen || 320),
          width:  rand(0.8, 2.2),
          speed:  rand(3, 7),
          depth:  0,
          ...opts,
        }))
      }
      // Particules initiales
      for (let i = 0; i < 30; i++) S.particles.push(new Particle(cx, cy))
    }

    // ── Boucle ────────────────────────────────────────────────
    function tick(ts) {
      S.raf = requestAnimationFrame(tick)
      const W  = canvas.width, H = canvas.height
      if (!W || !H) return

      const dt = Math.min(ts - S.lastTs, 50)
      S.lastTs  = ts

      const ctx      = canvas.getContext('2d')
      const cx = W / 2, cy = H / 2
      const thinking = stateRef.current._thinking

      // ── Fond : persistance partielle (effet traînée) ─────────
      ctx.fillStyle = 'rgba(2,6,18,0.38)'
      ctx.fillRect(0, 0, W, H)

      // Halo central atmosphérique
      const halo = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.min(W,H)*0.55)
      halo.addColorStop(0,   'rgba(0,120,255,0.06)')
      halo.addColorStop(0.4, 'rgba(100,0,220,0.04)')
      halo.addColorStop(1,   'transparent')
      ctx.fillStyle = halo
      ctx.fillRect(0, 0, W, H)

      // ── Spawn auto ────────────────────────────────────────────
      S.spawnTimer += dt
      const interval = thinking ? 180 : 420
      if (S.spawnTimer > interval) {
        S.spawnTimer = 0
        spawnBurst(cx, cy, thinking ? rand(14,22) : rand(6,12), {
          maxLen: thinking ? rand(180,380) : rand(100,280),
        })
        for (let i = 0; i < (thinking ? 20 : 8); i++)
          S.particles.push(new Particle(cx, cy))
      }

      // ── Update ────────────────────────────────────────────────
      S.bolts.forEach(b => b.update(dt))
      S.bolts = S.bolts.filter(b => !b.isDead())

      S.particles.forEach(p => p.update())
      S.particles = S.particles.filter(p => !p.isDead())

      // Limites
      if (S.bolts.length     > 120) S.bolts.splice(0,     S.bolts.length     - 120)
      if (S.particles.length > 300) S.particles.splice(0, S.particles.length - 300)

      // ── Draw ──────────────────────────────────────────────────
      S.particles.forEach(p => p.draw(ctx))
      S.bolts.forEach(b => b.draw(ctx))

      // ── Nœud central ──────────────────────────────────────────
      const t   = ts / 1000
      const pul = Math.sin(t * 2.2) * 0.5 + 0.5
      const ri  = 6 + pul * 3
      const hovC = Math.hypot(S.mouse.x - cx, S.mouse.y - cy) < ri + 20
      if (hovC !== S.hovCenter) S.hovCenter = hovC

      // Bloom multi-couches
      ;[[ri*9, 0.06],[ri*6, 0.10],[ri*4, 0.18],[ri*2.5, 0.32],[ri*1.5, 0.6]].forEach(([r, a]) => {
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r)
        g.addColorStop(0, `rgba(200,230,255,${a})`)
        g.addColorStop(0.4, `rgba(0,160,255,${a*0.5})`)
        g.addColorStop(1,   'transparent')
        ctx.fillStyle = g
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI*2); ctx.fill()
      })

      // Disque core blanc
      ctx.save()
      ctx.shadowBlur  = 30
      ctx.shadowColor = '#00c8ff'
      ctx.fillStyle   = hovC ? '#ffffff' : `rgba(220,240,255,${0.88 + pul*0.12})`
      ctx.beginPath()
      ctx.arc(cx, cy, ri, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()

      // Anneau rotatif
      ctx.save()
      ctx.strokeStyle = 'rgba(0,200,255,0.5)'
      ctx.lineWidth   = 1
      ctx.shadowBlur  = 10
      ctx.shadowColor = '#00c8ff'
      ctx.beginPath()
      ctx.arc(cx, cy, ri * 2.8, t * 0.8, t * 0.8 + 1.6)
      ctx.stroke()
      ctx.strokeStyle = 'rgba(168,85,247,0.4)'
      ctx.beginPath()
      ctx.arc(cx, cy, ri * 4.2, -t * 0.5, -t * 0.5 + 1.1)
      ctx.stroke()
      ctx.restore()

      // Label JARVIS
      ctx.save()
      ctx.font        = `700 13px SF Mono, Fira Code, monospace`
      ctx.textAlign   = 'center'
      ctx.fillStyle   = hovC ? '#ffffff' : 'rgba(0,200,255,0.9)'
      ctx.shadowBlur  = 10
      ctx.shadowColor = '#00c8ff'
      ctx.fillText('JARVIS', cx, cy + ri + 20)
      ctx.font        = '400 9px SF Mono, Fira Code, monospace'
      ctx.fillStyle   = 'rgba(100,160,220,0.5)'
      ctx.fillText('CLIQUER POUR ACTIVER', cx, cy + ri + 34)
      ctx.restore()
    }

    // ── Souris ────────────────────────────────────────────────
    function onMove(e) {
      const r = canvas.getBoundingClientRect()
      S.mouse = { x: e.clientX - r.left, y: e.clientY - r.top }
    }

    function onClick(e) {
      const r  = canvas.getBoundingClientRect()
      const mx = e.clientX - r.left, my = e.clientY - r.top
      const W = canvas.width, H = canvas.height
      const cx = W/2, cy = H/2
      // Click sur le nœud central → burst + prompt
      if (Math.hypot(mx - cx, my - cy) < 40) {
        spawnBurst(cx, cy, 22, { maxLen: rand(200,400), speed: rand(5,10) })
        for (let i = 0; i < 50; i++) S.particles.push(new Particle(cx, cy))
        onNodeClick?.({ id: 'center', label: 'JARVIS', prompt: PROMPTS.center })
      }
    }

    canvas.addEventListener('mousemove', onMove)
    canvas.addEventListener('click',     onClick)
    canvas.style.cursor = 'crosshair'

    return () => {
      cancelAnimationFrame(S.raf)
      ro.disconnect()
      canvas.removeEventListener('mousemove', onMove)
      canvas.removeEventListener('click',     onClick)
    }
  }, [])

  stateRef.current._thinking = isThinking

  return (
    <canvas
      ref={canvasRef}
      style={{ width: '100%', height: '100%', display: 'block' }}
    />
  )
}
