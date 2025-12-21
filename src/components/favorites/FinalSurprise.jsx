import React, { useState, useEffect } from 'react';

export default function FinalSurprise() {
  const [showImage, setShowImage] = useState(false);

  useEffect(() => {
    // Aos 10 segundos, troca o estado para mostrar a imagem
    // O texto vai sumir e a imagem aparecer via transição CSS
    const timer = setTimeout(() => {
      setShowImage(true);
    }, 10000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <section 
      style={{ 
        minHeight: '80vh', 
        display: 'grid', 
        placeItems: 'center',
        padding: '50px 20px',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <div className="container" style={{ 
        textAlign: 'center', 
        width: '100%', 
        maxWidth: '800px',
        display: 'grid',
        gridTemplateAreas: "'content'",
        alignItems: 'center',
        justifyItems: 'center'
      }}>
        
        {/* Text Container */}
        <div 
          style={{
            gridArea: 'content',
            opacity: showImage ? 0.8 : 1, // Texto fica um pouco mais suave quando a imagem aparece
            transform: 'scale(1)',
            transition: 'opacity 2s ease-in-out',
            zIndex: 10, // Texto sempre por cima
            position: 'relative'
          }}
        >
          <h2 
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              background: 'linear-gradient(to right, #fff, #ffccaa)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              lineHeight: 1.4,
              textShadow: '0 4px 30px rgba(0,0,0,0.8)', // Sombra reforçada para leitura
            }}
          >
            espero que voce tenha gostado minha menina do cabelo mais lindo do mundo
          </h2>
        </div>

        {/* Image Container */}
        <div
          style={{
            gridArea: 'content',
            opacity: showImage ? 0.4 : 0, // Imagem aparece suave (opacidade baixa)
            transform: showImage ? 'scale(1)' : 'scale(1.05)',
            transition: 'opacity 3s ease-in-out, transform 3s ease-out',
            zIndex: 1, // Fica atrás do texto
            width: '100%',
            display: 'flex',
            justifyContent: 'center',
            filter: 'brightness(0.8) contrast(1.1)' // Ajuste leve para não brigar com o texto
          }}
        >
          <img 
            src="/img/cabelososo.jpg" 
            alt="Menina do cabelo mais lindo do mundo"
            style={{
              maxWidth: '100%',
              maxHeight: '70vh',
              borderRadius: '20px',
              boxShadow: '0 20px 50px rgba(192, 96, 64, 0.1)',
              border: '1px solid rgba(255,255,255,0.05)'
            }} 
          />
        </div>

      </div>
    </section>
  );
}
