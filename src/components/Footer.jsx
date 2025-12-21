import React, { useState } from 'react'
import { ThumbsUp, ArrowUp } from 'lucide-react'
import altSong from './audio/music1.mp3'

export default function Footer() {
  const [liked, setLiked] = useState(false)

  const like = () => {
    setLiked(!liked)
    if (!liked) {
       // Apenas muda a música se estiver dando "like" (ativando)
       const ev = new CustomEvent('bg-audio-set', { detail: { src: altSong } })
       window.dispatchEvent(ev)
    }
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <button 
          className="footer-btn" 
          aria-label="Trocar Música" 
          onClick={like} 
          title={liked ? "Você curtiu!" : "Trocar Música"}
          style={{ transition: 'all 0.3s ease', transform: liked ? 'scale(1.1)' : 'scale(1)' }}
        >
          <ThumbsUp 
            size={20} 
            fill={liked ? "var(--ginger-copper)" : "none"} 
            color={liked ? "var(--ginger-copper)" : "currentColor"}
          />
        </button>
        <button className="footer-btn" aria-label="Voltar ao Topo" onClick={scrollToTop} title="Voltar ao Início">
          <ArrowUp size={20} />
        </button>
      </div>
    </footer>
  )
}
