import React, { useState } from "react";

export default function Favorites() {
  const [showSuspicious, setShowSuspicious] = useState(false)

  const cardStyle = {
    background: "rgba(20, 20, 20, 0.4)",
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center",
    backdropFilter: "blur(12px)",
    border: "1px solid rgba(255, 255, 255, 0.08)",
    borderRadius: "24px",
    padding: "35px",
    transition: "all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
    cursor: "default",
    position: "relative",
    overflow: "hidden",
  };

  const movieCardStyle = {
    ...cardStyle,
    cursor: "pointer",
    background:
      "linear-gradient(145deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%)",
  };

  return (
    <section className="favorites-section" style={{ padding: "100px 0" }}>
      <style>{`
        .fav-card.movie:hover {
          transform: translateY(-5px) scale(1.02);
          box-shadow: 0 15px 40px rgba(192, 96, 64, 0.2);
          border-color: rgba(192, 96, 64, 0.5) !important;
        }
        .suspicious-btn {
          opacity: 0.1;
          transition: all 0.3s ease;
        }
        .suspicious-btn:hover {
          opacity: 1;
          transform: scale(1.1);
        }
      `}</style>
      <div className="container">
        <div className="fav-group">
          <h2
            className="fav-title"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "3rem",
              marginBottom: "60px",
              textAlign: "center",
              background: "linear-gradient(to right, #fff, #ccc)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            <h1
              style={{
                fontSize: "3rem",
                marginBottom: "20px",
                fontSize: "2rem",
              }}
            >
             chocomenta é muito peculiar e quem nao gosta de banana?
            </h1>
          </h2>
          <div
            className="fav-grid foods"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "30px",
            }}
          >
            <div className="fav-card food" style={cardStyle}>
              <div
                className="fav-icon"
                style={{
                  fontSize: "4rem",
                  marginBottom: "20px",
                  filter: "drop-shadow(0 0 6px rgba(255,255,255,0.2))",
                }}
              >
                🍔
              </div>
              <h3
                style={{
                  fontSize: "1.8rem",
                  marginBottom: "15px",
                  color: "var(--ginger-copper)",
                  fontFamily: "'Playfair Display', serif",
                }}
              >
                Hambúrguer
              </h3>
              <p
                style={{ opacity: 0.8, lineHeight: "1.6", fontSize: "1.05rem" }}
              >
                a primeira comida que você me disse que gostava
              </p>
            </div>
            <div className="fav-card food" style={cardStyle}>
              <div
                className="fav-icon"
                style={{
                  fontSize: "4rem",
                  marginBottom: "20px",
                  filter: "drop-shadow(0 0 6px rgba(255,255,255,0.2))",
                }}
              >
                🍨
              </div>
              <h3
                style={{
                  fontSize: "1.8rem",
                  marginBottom: "15px",
                  color: "var(--ginger-copper)",
                  fontFamily: "'Playfair Display', serif",
                }}
              >
                Chocomenta
              </h3>
              <p
                style={{ opacity: 0.8, lineHeight: "1.6", fontSize: "1.05rem" }}
              >
                Comooo alguem gosta de chocomentaa
              </p>
            </div>
            <div className="fav-card food" style={cardStyle}>
              <div
                className="fav-icon"
                style={{
                  fontSize: "4rem",
                  marginBottom: "20px",
                  filter: "drop-shadow(0 0 6px rgba(255,255,255,0.2))",
                }}
              >
                🔥
              </div>
              <h3
                style={{
                  fontSize: "1.8rem",
                  marginBottom: "15px",
                  color: "var(--ginger-copper)",
                  fontFamily: "'Playfair Display', serif",
                }}
              >
                Churrasco
              </h3>
              <p
                style={{ opacity: 0.8, lineHeight: "1.6", fontSize: "1.05rem" }}
              >
                Ja to imaginando nós dois comendo uma peça de picanha INTEIRA
              </p>
            </div>
          </div>
        </div>

        <div className="fav-group" style={{ marginTop: "120px" }}>
          <h2
            className="fav-title"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "3rem",
              marginBottom: "60px",
              textAlign: "center",
              background: "linear-gradient(to right, #fff, #ccc)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Seus ou nossos filmes favoritos xuxu?
          </h2>
          <div
            className="fav-grid movies"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "30px",
            }}
          >
             {/* Mamma Mia - Normal */}
            <div
              className="fav-card movie"
              onClick={() => (window.location.hash = "#/movie/mammamia")}
              style={movieCardStyle}
            >
              <h3
                style={{
                  fontSize: "1.8rem",
                  marginBottom: "15px",
                  fontFamily: "'Playfair Display', serif",
                }}
              >
                Mamma Mia!
              </h3>
              
              <button style={{
                  background: "var(--ginger-copper)",
                  color: "#fff",
                  border: "none",
                  padding: "12px 25px",
                  borderRadius: "30px",
                  fontSize: "0.8rem",
                  fontWeight: "bold",
                  textTransform: "uppercase",
                  letterSpacing: "1px",
                  cursor: "pointer",
                  marginTop: "10px",
                  transition: "opacity 0.2s",
                  boxShadow: "0 4px 15px rgba(192, 96, 64, 0.3)"
              }}
              onMouseEnter={(e) => e.target.style.opacity = 0.8}
              onMouseLeave={(e) => e.target.style.opacity = 1}
              >
                se respira clica
              </button>
            </div>

            {/* 10 Coisas - Highlight */}
            <div
              className="fav-card movie highlight"
              onClick={() => (window.location.hash = "#/movie/10things")}
              style={{
                ...movieCardStyle,
                border: "1px solid var(--ginger-copper)",
                boxShadow: "0 10px 40px rgba(192, 96, 64, 0.15)",
                transform: "scale(1.02)"
              }}
            >
              <h3
                style={{
                  fontSize: "1.8rem",
                  marginBottom: "15px",
                  fontFamily: "'Playfair Display', serif",
                }}
              >
                10 Coisas Que Eu Odeio em Você
              </h3>
              
              <div
                className="fav-badge"
                style={{
                  position: "absolute",
                  top: "20px",
                  right: "20px",
                  background: "var(--ginger-copper)",
                  padding: "6px 14px",
                  borderRadius: "50px",
                  fontSize: "0.75rem",
                  fontWeight: "bold",
                  boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
                }}
              >
                Meu favorito
              </div>
              
              <button style={{
                  background: "var(--ginger-copper)",
                  color: "#fff",
                  border: "none",
                  padding: "12px 25px",
                  borderRadius: "30px",
                  fontSize: "0.8rem",
                  fontWeight: "bold",
                  textTransform: "uppercase",
                  letterSpacing: "1px",
                  cursor: "pointer",
                  marginTop: "10px",
                  transition: "opacity 0.2s",
                  boxShadow: "0 4px 15px rgba(192, 96, 64, 0.3)"
              }}
              onMouseEnter={(e) => e.target.style.opacity = 0.8}
              onMouseLeave={(e) => e.target.style.opacity = 1}
              >
                se respira clica
              </button>
            </div>

            <div
              className="fav-card movie"
              onClick={() => (window.location.hash = "#/movie/culpamia")}
              style={movieCardStyle}
            >
              <h3
                style={{
                  fontSize: "1.8rem",
                  marginBottom: "15px",
                  fontFamily: "'Playfair Display', serif",
                }}
              >
                Culpa Mia
              </h3>
              
              <button style={{
                  background: "var(--ginger-copper)",
                  color: "#fff",
                  border: "none",
                  padding: "12px 25px",
                  borderRadius: "30px",
                  fontSize: "0.8rem",
                  fontWeight: "bold",
                  textTransform: "uppercase",
                  letterSpacing: "1px",
                  cursor: "pointer",
                  marginTop: "10px",
                  transition: "opacity 0.2s",
                  boxShadow: "0 4px 15px rgba(192, 96, 64, 0.3)"
              }}
              onMouseEnter={(e) => e.target.style.opacity = 0.8}
              onMouseLeave={(e) => e.target.style.opacity = 1}
              >
                se respira clica
              </button>
            </div>

            {/* Hidden Button Trigger */}
            {!showSuspicious && (
              <div 
                className="suspicious-btn"
                onClick={() => setShowSuspicious(true)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  border: '1px dashed rgba(255,255,255,0.1)',
                  borderRadius: '24px'
                }}
              >
                <span style={{fontSize: '2rem'}}>👁️</span>
              </div>
            )}

            {/* Suspicious Card */}
            {showSuspicious && (
              <div
                className="fav-card movie"
                onClick={() => (window.location.hash = "#/movie/window")}
                style={{
                  ...movieCardStyle,
                  border: '1px solid #d04040',
                  background: 'linear-gradient(145deg, rgba(208, 64, 64, 0.1) 0%, rgba(0,0,0,0) 100%)'
                }}
              >
                 <h3
                  style={{
                    fontSize: "1.6rem",
                    marginBottom: "15px",
                    fontFamily: "'Playfair Display', serif",
                    color: '#ff8080'
                  }}
                >
                  Trilogia Através da Minha Janela
                </h3>
                
                <div
                className="fav-badge"
                style={{
                  position: "absolute",
                  top: "20px",
                  right: "20px",
                  background: "#d04040",
                  padding: "6px 14px",
                  borderRadius: "50px",
                  fontSize: "0.75rem",
                  fontWeight: "bold",
                  boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
                }}
              >
                Oculto
              </div>
                
                <button style={{
                  background: "#d04040",
                  color: "#fff",
                  border: "none",
                  padding: "12px 25px",
                  borderRadius: "30px",
                  fontSize: "0.8rem",
                  fontWeight: "bold",
                  textTransform: "uppercase",
                  letterSpacing: "1px",
                  cursor: "pointer",
                  marginTop: "10px",
                  transition: "opacity 0.2s",
                  boxShadow: "0 4px 15px rgba(208, 64, 64, 0.3)"
              }}
              onMouseEnter={(e) => e.target.style.opacity = 0.8}
              onMouseLeave={(e) => e.target.style.opacity = 1}
              >
                se respira clica
              </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
