import { motion } from 'framer-motion'

const ARC = ({ r, dash, offset = 0, color, duration, reverse = false, width = 1.5 }) => (
  <motion.circle
    cx="100" cy="100" r={r}
    fill="none"
    stroke={color}
    strokeWidth={width}
    strokeDasharray={dash}
    strokeDashoffset={offset}
    strokeLinecap="round"
    animate={{ rotate: reverse ? -360 : 360 }}
    transition={{ duration, repeat: Infinity, ease: 'linear' }}
    style={{ transformOrigin: '100px 100px' }}
  />
)

export default function HUDCircle({ isThinking }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20, position: 'relative' }}>
      <svg width={200} height={200} viewBox="0 0 200 200">
        {/* Fond */}
        <circle cx="100" cy="100" r="90" fill="none" stroke="rgba(0,200,255,0.04)" strokeWidth="1" />
        <circle cx="100" cy="100" r="70" fill="none" stroke="rgba(0,200,255,0.06)" strokeWidth="1" />
        <circle cx="100" cy="100" r="50" fill="none" stroke="rgba(0,200,255,0.08)" strokeWidth="1" />

        {/* Arc externe — lent */}
        <ARC r={88} dash="130 430" color="rgba(0,200,255,0.35)" duration={9} width={1.5} />
        <ARC r={88} dash="40 520"  color="rgba(0,200,255,0.15)" duration={9} width={1} />

        {/* Arc milieu — rapide inverse */}
        <ARC r={70} dash="90 350"  color="rgba(0,255,157,0.3)"  duration={6} width={1.5} reverse />
        <ARC r={70} dash="20 420"  color="rgba(0,255,157,0.12)" duration={6} width={1}   reverse />

        {/* Arc interne — très rapide */}
        <ARC r={52} dash="50 280"  color="rgba(0,200,255,0.5)"  duration={3.5} width={2} />

        {/* Points cardinaux */}
        {[0, 90, 180, 270].map(angle => {
          const rad = (angle * Math.PI) / 180
          const x = 100 + 88 * Math.sin(rad)
          const y = 100 - 88 * Math.cos(rad)
          return <circle key={angle} cx={x} cy={y} r="2.5" fill="rgba(0,200,255,0.6)" />
        })}

        {/* Cercle central */}
        <circle cx="100" cy="100" r="32" fill="rgba(0,200,255,0.04)" stroke="rgba(0,200,255,0.2)" strokeWidth="1" />

        {/* Croix centrale */}
        <line x1="94" y1="100" x2="106" y2="100" stroke="rgba(0,200,255,0.3)" strokeWidth="1" />
        <line x1="100" y1="94" x2="100" y2="106" stroke="rgba(0,200,255,0.3)" strokeWidth="1" />

        {/* Point central pulsant */}
        <motion.circle
          cx="100" cy="100" r="4"
          fill="var(--cyan)"
          animate={{ r: isThinking ? [4, 7, 4] : [4, 5, 4], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: isThinking ? 0.6 : 2, repeat: Infinity }}
        />
      </svg>

      {/* Label central */}
      <div style={{
        position: 'absolute', display: 'flex', flexDirection: 'column', alignItems: 'center',
        pointerEvents: 'none',
      }}>
        <motion.span
          animate={{ textShadow: isThinking
            ? ['0 0 10px rgba(0,200,255,0.5)', '0 0 30px rgba(0,200,255,1)', '0 0 10px rgba(0,200,255,0.5)']
            : '0 0 15px rgba(0,200,255,0.6)'
          }}
          transition={{ duration: 0.8, repeat: Infinity }}
          style={{ fontSize: 22, fontWeight: 900, letterSpacing: 5, color: 'var(--cyan)' }}
        >
          J2
        </motion.span>
        <span style={{ fontSize: 9, letterSpacing: 2, color: 'var(--text2)', marginTop: 2 }}>
          {isThinking ? 'ANALYSE...' : 'v2.0.1'}
        </span>
      </div>
    </div>
  )
}
