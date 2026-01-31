import React, { useState } from 'react'

function ChatBox({ apiBaseUrl, isReady }) {
  const [question, setQuestion] = useState('')
  const [messages, setMessages] = useState([]) // { role: 'user' | 'assistant', content: string }
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!question.trim()) return
    if (!isReady) {
      setError('Please upload and process a PDF first.')
      return
    }

    const userMessage = { role: 'user', content: question.trim() }
    setMessages((prev) => [...prev, userMessage])
    setQuestion('')
    setIsLoading(true)
    setError('')

    try {
      const response = await fetch(`${apiBaseUrl}/ask`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ question: userMessage.content }),
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        const detail = errorData.detail || 'The assistant failed to answer your question.'
        throw new Error(detail)
      }

      const data = await response.json()
      const assistantMessage = {
        role: 'assistant',
        content: data.answer || 'No answer was returned.',
      }
      setMessages((prev) => [...prev, assistantMessage])
    } catch (err) {
      setError(err.message || 'Something went wrong while asking your question.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section
      style={{
        background: '#ffffff',
        borderRadius: 12,
        padding: '1.25rem 1.5rem',
        boxShadow: '0 10px 15px -3px rgba(15,23,42,0.08)',
      }}
    >
      <h2 style={{ fontSize: '1.125rem', marginBottom: '0.75rem' }}>2. Ask questions</h2>

      <div
        style={{
          borderRadius: 10,
          border: '1px solid #e5e7eb',
          padding: '0.75rem',
          marginBottom: '0.75rem',
          maxHeight: 360,
          overflowY: 'auto',
          background: '#f9fafb',
        }}
      >
        {messages.length === 0 ? (
          <p style={{ fontSize: '0.85rem', color: '#6b7280' }}>
            Once your PDF is processed, start a conversation here. For example:
            <br />
            <span style={{ fontStyle: 'italic' }}>
              "Summarize chapter 1" or "Explain Newton's Third Law".
            </span>
          </p>
        ) : (
          <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {messages.map((msg, index) => (
              <li
                key={index}
                style={{
                  alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                  maxWidth: '80%',
                  padding: '0.5rem 0.75rem',
                  borderRadius: 12,
                  background: msg.role === 'user' ? '#2563eb' : '#e5e7eb',
                  color: msg.role === 'user' ? '#ffffff' : '#111827',
                  fontSize: '0.9rem',
                  whiteSpace: 'pre-wrap',
                }}
              >
                {msg.content}
              </li>
            ))}
          </ul>
        )}
        {isLoading && (
          <p style={{ fontSize: '0.8rem', color: '#4b5563', marginTop: '0.5rem' }}>
            Thinking...
          </p>
        )}
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder={
            isReady
              ? 'Ask a question about your textbook...'
              : 'Upload a PDF textbook first to start chatting.'
          }
          rows={3}
          style={{
            resize: 'vertical',
            padding: '0.5rem 0.6rem',
            borderRadius: 8,
            border: '1px solid #d1d5db',
            fontSize: '0.9rem',
            fontFamily: 'inherit',
          }}
          disabled={!isReady || isLoading}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <p style={{ fontSize: '0.8rem', color: '#6b7280' }}>
            Answers are grounded in the uploaded PDF using Retrieval-Augmented Generation.
          </p>
          <button
            type="submit"
            disabled={!isReady || isLoading}
            style={{
              padding: '0.4rem 1.1rem',
              borderRadius: 999,
              border: 'none',
              background: !isReady || isLoading ? '#9ca3af' : '#16a34a',
              color: 'white',
              fontSize: '0.9rem',
              cursor: !isReady || isLoading ? 'not-allowed' : 'pointer',
              whiteSpace: 'nowrap',
            }}
          >
            {isLoading ? 'Sending…' : 'Ask'}
          </button>
        </div>
      </form>

      {error && (
        <p style={{
          marginTop: '0.5rem',
          fontSize: '0.8rem',
          color: '#b91c1c',
        }}>
          {error}
        </p>
      )}
    </section>
  )
}

export default ChatBox
