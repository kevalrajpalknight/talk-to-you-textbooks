import React, { useState } from 'react'

function Upload({ apiBaseUrl, onUploadSuccess, onReset }) {
  const [file, setFile] = useState(null)
  const [status, setStatus] = useState('idle') // idle | uploading | success | error
  const [message, setMessage] = useState('')

  const handleFileChange = (event) => {
    const selected = event.target.files?.[0]
    setFile(selected || null)
    setStatus('idle')
    setMessage('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!file) {
      setStatus('error')
      setMessage('Please select a PDF file first.')
      return
    }

    setStatus('uploading')
    setMessage('Uploading and processing PDF...')

    try {
      const formData = new FormData()
      formData.append('file', file)

      const response = await fetch(`${apiBaseUrl}/upload`, {
        method: 'POST',
        body: formData,
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        const detail = errorData.detail || 'Upload failed.'
        throw new Error(detail)
      }

      const data = await response.json()
      setStatus('success')
      setMessage(data.message || 'PDF processed successfully.')
      onUploadSuccess?.()
    } catch (error) {
      setStatus('error')
      setMessage(error.message || 'Something went wrong while uploading the PDF.')
    }
  }

  const handleResetClick = () => {
    setFile(null)
    setStatus('idle')
    setMessage('')
    onReset?.()
  }

  const borderColor =
    status === 'error' ? '#ef4444' : status === 'success' ? '#22c55e' : '#d1d5db'

  return (
    <section
      style={{
        background: '#ffffff',
        borderRadius: 12,
        padding: '1.25rem 1.5rem',
        boxShadow: '0 10px 15px -3px rgba(15,23,42,0.08)',
        marginBottom: '1.5rem',
      }}
    >
      <h2 style={{ fontSize: '1.125rem', marginBottom: '0.75rem' }}>1. Upload your PDF</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        <div
          style={{
            border: `1px dashed ${borderColor}`,
            borderRadius: 10,
            padding: '0.75rem 1rem',
            background: '#f9fafb',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.75rem',
            flexWrap: 'wrap',
          }}
        >
          <label style={{ fontSize: '0.9rem', color: '#374151' }}>
            Choose a textbook PDF:
            <input
              type="file"
              accept="application/pdf"
              onChange={handleFileChange}
              style={{ display: 'block', marginTop: '0.4rem', fontSize: '0.85rem' }}
            />
          </label>
          <button
            type="submit"
            disabled={status === 'uploading'}
            style={{
              padding: '0.45rem 1.1rem',
              borderRadius: 999,
              border: 'none',
              background: status === 'uploading' ? '#9ca3af' : '#2563eb',
              color: 'white',
              fontSize: '0.9rem',
              cursor: status === 'uploading' ? 'wait' : 'pointer',
              whiteSpace: 'nowrap',
            }}
          >
            {status === 'uploading' ? 'Processing…' : 'Upload & Process'}
          </button>
        </div>

        {message && (
          <p
            style={{
              fontSize: '0.85rem',
              color: status === 'error' ? '#b91c1c' : '#15803d',
            }}
          >
            {message}
          </p>
        )}

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.25rem' }}>
          <p style={{ fontSize: '0.8rem', color: '#6b7280' }}>
            The PDF is processed in memory only for this session.
          </p>
          <button
            type="button"
            onClick={handleResetClick}
            style={{
              border: 'none',
              background: 'transparent',
              color: '#6b7280',
              fontSize: '0.8rem',
              textDecoration: 'underline',
              cursor: 'pointer',
            }}
          >
            Reset
          </button>
        </div>
      </form>
    </section>
  )
}

export default Upload
