import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import './globals.css'

import { useJarvis } from './hooks/useJarvis'
import IntroOverlay from './components/IntroOverlay'
import Header from './components/Header'
import ProjectSidebar from './components/ProjectSidebar'
import ChatArea from './components/ChatArea'
import QuickActions from './components/QuickActions'
import ChatInput from './components/ChatInput'

export default function App() {
  const [booted, setBooted] = useState(false)

  const {
    messages, isThinking, wsStatus,
    isListening, toggleVoice,
    ttsEnabled, setTtsEnabled,
    voices, selectedVoiceIdx, setSelectedVoiceIdx,
    send,
  } = useJarvis()

  return (
    <>
      {/* Intro boot */}
      <AnimatePresence>
        {!booted && <IntroOverlay key="intro" onDone={() => setBooted(true)} />}
      </AnimatePresence>

      {/* Layout principal */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '260px 1fr 210px',
        gridTemplateRows: '60px 1fr 80px',
        width: '100vw', height: '100vh',
        position: 'relative', zIndex: 1,
        opacity: booted ? 1 : 0,
        transition: 'opacity 0.5s',
      }}>
        <Header wsStatus={wsStatus} isListening={isListening} />

        <ProjectSidebar onSend={send} isThinking={isThinking} />

        <ChatArea messages={messages} isThinking={isThinking} />

        <QuickActions
          onSend={send}
          isThinking={isThinking}
          voices={voices}
          selectedVoiceIdx={selectedVoiceIdx}
          setSelectedVoiceIdx={setSelectedVoiceIdx}
          ttsEnabled={ttsEnabled}
          setTtsEnabled={setTtsEnabled}
        />

        <ChatInput
          onSend={send}
          isThinking={isThinking}
          isListening={isListening}
          onToggleVoice={toggleVoice}
        />
      </div>
    </>
  )
}
