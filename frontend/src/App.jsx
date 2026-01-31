import React, { useState } from 'react'
import Upload from './components/Upload'
import ChatBox from './components/ChatBox'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'

function App() {
  const [isReady, setIsReady] = useState(false)

  const handleUploadSuccess = () => {
    setIsReady(true)
  }

  const handleReset = () => {
    setIsReady(false)
  }

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '2rem 1rem',
      background: '#f3f4f6',
      fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    }}>
      <div style={{ maxWidth: 960, width: '100%' }}>
        <header style={{ marginBottom: '1.5rem', textAlign: 'center' }}>
          <h1 style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}>Talk to Your Textbooks</h1>
          <p style={{ color: '#4b5563', fontSize: '0.95rem' }}>
            Upload a PDF textbook, then ask questions powered by Retrieval-Augmented Generation.
          </p>
        </header>

        <Upload
          apiBaseUrl={API_BASE_URL}
          onUploadSuccess={handleUploadSuccess}
          onReset={handleReset}
        />

        <ChatBox
          apiBaseUrl={API_BASE_URL}
          isReady={isReady}
        />
      </div>
    </div>
  )
}

export default App
