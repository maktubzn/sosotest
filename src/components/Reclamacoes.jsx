import React, { useState } from 'react'

export default function Reclamacoes() {
  const [formData, setFormData] = useState({ name: '', message: '' })

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value})
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.message.trim()) return

    // Formata mensagem para WhatsApp
    const phone = "5511975656474"
    const text = `Oi amor, sou eu ${formData.name}. Tenho uma reclamação: ${formData.message}`
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`
    
    // Abre WhatsApp
    window.open(url, '_blank')
    
    // Limpa formulário
    setFormData({ name: '', message: '' })
    alert("Redirecionando para o WhatsApp do seu amor! ❤️")
  }

  return (
    <div className="reclamacoes-container">
      <div className="reclamacoes-content fade-in-up" style={{
        background: 'rgba(20, 20, 20, 0.9)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        borderRadius: '24px',
        padding: '40px',
        boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.5)',
        textAlign: 'center'
      }}>
        <h2 className="rec-title" style={{
          fontFamily: "'Playfair Display', serif",
          fontWeight: '400',
          marginBottom: '20px'
        }}>
          Reclamações
        </h2>
        
        <form className="rec-form" onSubmit={handleSubmit}>
          <div className="input-group">
            <input 
              type="text" 
              name="name" 
              placeholder="Seu nome" 
              value={formData.name}
              onChange={handleChange}
              required
              style={{
                width: '100%',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                color: 'white',
                padding: '15px',
                borderRadius: '12px',
                marginBottom: '15px'
              }}
            />
          </div>

          <div className="input-group">
            <textarea 
              name="message" 
              placeholder="Digite sua reclamação..." 
              value={formData.message}
              onChange={handleChange}
              required
              style={{
                width: '100%',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                color: 'white',
                padding: '15px',
                borderRadius: '12px',
                minHeight: '150px',
                marginBottom: '20px'
              }}
            />
          </div>

          <button 
            type="submit" 
            className="rec-btn" 
            style={{
              background: 'var(--ginger-copper)',
              border: 'none',
              padding: '16px 32px',
              fontSize: '1rem',
              fontWeight: '600',
              borderRadius: '50px',
              cursor: 'pointer',
              color: 'white'
            }}
          >
            Enviar Reclamação
          </button>
        </form>
      </div>
    </div>
  )
}
