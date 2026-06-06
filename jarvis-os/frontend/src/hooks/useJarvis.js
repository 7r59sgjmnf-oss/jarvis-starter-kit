import { useState, useEffect, useRef, useCallback } from 'react'

export function useJarvis() {
  const [messages, setMessages] = useState([])
  const [isThinking, setIsThinking] = useState(false)
  const [wsStatus, setWsStatus] = useState('connecting')
  const [isListening, setIsListening] = useState(false)
  const [ttsEnabled, setTtsEnabled] = useState(true)
  const [voices, setVoices] = useState([])
  const [selectedVoiceIdx, setSelectedVoiceIdx] = useState(0)

  const ws = useRef(null)
  const recognition = useRef(null)

  // ── WebSocket ──────────────────────────────────────────────
  const connect = useCallback(() => {
    const proto = location.protocol === 'https:' ? 'wss' : 'ws'
    ws.current = new WebSocket(`${proto}://${location.host}/ws`)

    ws.current.onopen = () => setWsStatus('online')
    ws.current.onclose = () => {
      setWsStatus('offline')
      setTimeout(connect, 3000)
    }
    ws.current.onerror = () => setWsStatus('error')

    ws.current.onmessage = (e) => {
      const data = JSON.parse(e.data)

      if (data.type === 'thinking') {
        setIsThinking(true)
        return
      }

      setIsThinking(false)

      if (data.type === 'message' && data.role === 'jarvis') {
        const msg = {
          id: Date.now(),
          role: 'jarvis',
          text: data.text,
          tools: data.tools || [],
          time: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
        }
        setMessages(prev => [...prev, msg])
        if (ttsEnabled) speak(data.text, voices[selectedVoiceIdx])
      }

      if (data.type === 'error') {
        setMessages(prev => [...prev, {
          id: Date.now(), role: 'jarvis',
          text: `❌ ${data.text}`, tools: [],
          time: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
        }])
      }
    }
  }, [ttsEnabled, voices, selectedVoiceIdx])

  useEffect(() => { connect() }, [])

  // ── Send ───────────────────────────────────────────────────
  const send = useCallback((text) => {
    if (!text.trim() || !ws.current || ws.current.readyState !== WebSocket.OPEN) return
    setMessages(prev => [...prev, {
      id: Date.now(), role: 'user', text,
      time: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
    }])
    ws.current.send(JSON.stringify({ type: 'message', text }))
  }, [])

  // ── Voix — Reconnaissance ──────────────────────────────────
  const toggleVoice = useCallback(() => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SR) { alert('Utilise Chrome pour la reconnaissance vocale.'); return }

    if (isListening) {
      recognition.current?.stop()
      setIsListening(false)
      return
    }

    recognition.current = new SR()
    recognition.current.lang = 'fr-FR'
    recognition.current.continuous = false
    recognition.current.interimResults = false

    recognition.current.onstart  = () => setIsListening(true)
    recognition.current.onend    = () => setIsListening(false)
    recognition.current.onerror  = () => setIsListening(false)
    recognition.current.onresult = (e) => {
      send(e.results[0][0].transcript)
    }
    recognition.current.start()
  }, [isListening, send])

  // ── Voix — Synthèse ────────────────────────────────────────
  useEffect(() => {
    const load = () => setVoices(speechSynthesis.getVoices())
    speechSynthesis.onvoiceschanged = load
    load()
  }, [])

  return {
    messages, isThinking, wsStatus,
    isListening, toggleVoice,
    ttsEnabled, setTtsEnabled,
    voices, selectedVoiceIdx, setSelectedVoiceIdx,
    send
  }
}

function speak(text, voice) {
  speechSynthesis.cancel()
  const clean = text
    .replace(/```[\s\S]*?```/g, 'code omis')
    .replace(/`[^`]+`/g, '')
    .replace(/[#*_>]/g, '')
    .replace(/https?:\/\/\S+/g, '')
    .trim().slice(0, 450)
  if (!clean) return
  const u = new SpeechSynthesisUtterance(clean)
  u.lang = 'fr-FR'; u.rate = 1.0; u.pitch = 0.9; u.volume = 0.9
  if (voice) u.voice = voice
  speechSynthesis.speak(u)
}
