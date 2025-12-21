import React, { useState } from 'react'

export default function Surprise() {
  const [isOpen, setIsOpen] = useState(false)

  const handleOpen = () => {
    if (!isOpen) {
      setIsOpen(true)
    }
  }

  return (
    <div className="surprise-page" style={{
      minHeight: '100vh',
      background: 'linear-gradient(to bottom, #1a2a3a, #0d1520)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
      position: 'relative',
      fontFamily: "'Playfair Display', serif"
    }}>
      <style>{`
        @keyframes snow {
          0% { transform: translateY(-10vh) translateX(0); opacity: 1; }
          100% { transform: translateY(110vh) translateX(20px); opacity: 0.3; }
        }
        .snowflake {
          position: absolute;
          color: #fff;
          font-size: 1.5em;
          animation: snow linear infinite;
          top: -10%;
          z-index: 1;
        }
        @keyframes shake {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(2deg); }
          75% { transform: rotate(-2deg); }
        }
        .gift-container {
          cursor: pointer;
          transition: transform 0.3s ease;
        }
        .gift-container:hover {
          transform: scale(1.02);
        }
        .gift-container.closed:hover .gift-box {
          animation: shake 1s ease infinite;
        }
        .gift-lid {
          transition: all 1s cubic-bezier(0.4, 0, 0.2, 1);
          transform-origin: top left;
          z-index: 10;
        }
        .gift-container.open .gift-lid {
          transform: translateY(-120px) rotate(-10deg) translateX(20px);
          opacity: 0;
        }
        .gift-message {
          opacity: 0;
          transform: translateY(50px) scale(0.8);
          transition: all 1s cubic-bezier(0.34, 1.56, 0.64, 1) 0.5s;
        }
        .gift-container.open .gift-message {
          opacity: 1;
          transform: translateY(-50px) scale(1);
        }
        .gift-shadow {
          transition: all 0.5s ease;
        }
        .gift-container.open .gift-shadow {
          transform: scale(0.8);
          opacity: 0.5;
        }
      `}</style>

      {/* Snow Effect */}
      {[...Array(20)].map((_, i) => (
        <div key={i} className="snowflake" style={{
          left: `${Math.random() * 100}%`,
          animationDuration: `${5 + Math.random() * 10}s`,
          animationDelay: `${Math.random() * 5}s`,
          opacity: Math.random()
        }}>❄</div>
      ))}

      <div 
        className={`gift-container ${isOpen ? 'open' : 'closed'}`} 
        onClick={handleOpen}
        style={{
          position: 'relative',
          width: '300px',
          height: '300px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'flex-end'
        }}
      >
        
        {/* Message Card (Hidden initially) */}
        <div className="gift-message" style={{
          position: 'absolute',
          bottom: '50px',
          width: '320px',
          background: 'rgba(255, 255, 255, 0.95)',
          padding: '30px',
          borderRadius: '15px',
          boxShadow: '0 10px 40px rgba(0,0,0,0.3)',
          textAlign: 'center',
          zIndex: 5,
          pointerEvents: isOpen ? 'auto' : 'none'
        }}>
          <h2 style={{color: '#c04040', marginBottom: '15px', fontSize: '1.8rem'}}>Feliz Natal!</h2>
          <p style={{color: '#333', lineHeight: '1.6', marginBottom: '20px'}}>
            Você é o presente mais bonito que a vida já me deu. Espero que seu dia seja tão iluminado quanto você.
          </p>
          <p style={{color: '#c04040', fontWeight: 'bold', fontStyle: 'italic'}}>Com amor, Soso.</p>
          
          <button onClick={(e) => {
            e.stopPropagation();
            window.location.hash = '#/'
          }} style={{
            marginTop: '20px',
            background: '#c04040',
            color: 'white',
            border: 'none',
            padding: '10px 20px',
            borderRadius: '20px',
            cursor: 'pointer',
            fontSize: '0.9rem'
          }}>
            Voltar
          </button>
        </div>

        {/* Gift Box Lid */}
        <div className="gift-lid" style={{
          position: 'absolute',
          top: '50px',
          width: '240px',
          height: '60px',
          background: '#d43d3d',
          borderRadius: '5px',
          boxShadow: '0 5px 15px rgba(0,0,0,0.2)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center'
        }}>
           <div style={{width: '40px', height: '100%', background: '#f8b24f'}}></div>
           <div style={{
             position: 'absolute', 
             top: '-30px', 
             width: '80px', 
             height: '40px', 
             border: '5px solid #f8b24f',
             borderRadius: '50%',
             borderBottom: 'none'
           }}></div>
        </div>

        {/* Gift Box Body */}
        <div className="gift-box" style={{
          width: '220px',
          height: '180px',
          background: '#c04040',
          borderRadius: '0 0 10px 10px',
          position: 'relative',
          zIndex: 8,
          display: 'flex',
          justifyContent: 'center'
        }}>
          <div style={{width: '40px', height: '100%', background: '#f8b24f'}}></div>
        </div>
        
        {/* Shadow */}
        <div className="gift-shadow" style={{
          position: 'absolute',
          bottom: '-20px',
          width: '200px',
          height: '20px',
          background: 'rgba(0,0,0,0.3)',
          borderRadius: '50%',
          filter: 'blur(10px)',
          zIndex: 0
        }}></div>

      </div>

      {!isOpen && (
        <div style={{
          position: 'absolute',
          bottom: '100px',
          color: '#fff',
          fontSize: '1.2rem',
          opacity: 0.8,
          animation: 'pulse 2s infinite'
        }}>
          Toque para abrir
        </div>
      )}
    </div>
  )
}