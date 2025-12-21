import React, { useEffect, useState } from "react";

export default function MoviePage({
  title,
  details, // { year, producer, cast }
  videoSrc,
  audioSrc,
  themeColor = "var(--ginger-copper)",
  synopsisType = "soso", // "soso" ou "me"
  summary,
  opinion,
  curiosities = [],
  backgroundType = "default", // "letters", "summer", "fire", "window"
}) {
  const [interactiveInput, setInteractiveInput] = useState("");
  const [isHovered, setIsHovered] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);

    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleWhatsAppSubmit = () => {
    if (!interactiveInput.trim()) return;

    // Formata a mensagem para o WhatsApp
    const message = `Oi amor! Vi a página do filme "${title}" e achei isso: ${interactiveInput}`;
    const encodedMessage = encodeURIComponent(message);

    // NUMERO DO ZAP AQUI (Substitua os X pelo número real com DDD, ex: 5511999999999)
    const phoneNumber = "5511999999999";

    window.open(
      `https://wa.me/${phoneNumber}?text=${encodedMessage}`,
      "_blank"
    );
    setInteractiveInput(""); // Limpa após enviar
  };

  // --- Styles & Animations ---
  const getStyles = () => {
    const noiseTexture = `
      .noise-overlay {
        position: fixed; top: 0; left: 0; width: 100%; height: 100%; pointer-events: none; z-index: 0;
        opacity: 0.05;
        background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
      }
    `;

    let themeStyles = "";
    switch (backgroundType) {
      case "letters": // 10 Coisas - Grunge Moderno
        themeStyles = `
          .bg-anim { background: #1a1a1a; }
          .bg-blob {
            position: absolute; filter: blur(80px); opacity: 0.4;
            background: ${themeColor}; border-radius: 50%;
            animation: floatBlob 10s infinite alternate;
          }
          @keyframes floatBlob { from { transform: translate(0,0); } to { transform: translate(30px, -30px); } }
        `;
        break;
      case 'summer': // Mamma Mia - Simple & Clean
        themeStyles = `
          .bg-anim { background: #0093E9; background-image: linear-gradient(160deg, #0093E9 0%, #80D0C7 100%); }
          /* Sem animações extras, apenas fundo limpo */
          .text-readability {
             text-shadow: 0 1px 3px rgba(0,0,0,0.2);
             color: #fff !important;
          }
          .movie-page {
             color: #fff;
          }
        `
        break;
      case "fire": // Culpa Mia - Intense & Dark
        themeStyles = `
          .bg-anim { background: #0f0505; }
          .ember {
            position: absolute; bottom: -10px; width: 4px; height: 4px; background: #ff4500;
            box-shadow: 0 0 10px #ff4500; border-radius: 50%;
            animation: rise 4s infinite linear;
          }
          @keyframes rise { to { transform: translateY(-100vh); opacity: 0; } }
        `;
        break;
      case "window": // Oculto - Intimate & Deep
        themeStyles = `
          .bg-anim { background: radial-gradient(circle at 50% 50%, #203a43 0%, #0f2027 100%); }
          .star {
            position: absolute; background: white; border-radius: 50%;
            animation: twinkle 3s infinite alternate;
          }
          @keyframes twinkle { from { opacity: 0.2; } to { opacity: 0.8; } }
        `;
        break;
      default:
        themeStyles = `.bg-anim { background: #111; }`;
    }

    return `
      ${noiseTexture}
      ${themeStyles}

      /* Layout Responsivo */
      .movie-container {
        max-width: 1200px;
        margin: 0 auto;
        padding: 40px 20px;
        position: relative;
        z-index: 1;
      }
      
      .content-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
        gap: 60px;
        align-items: start;
        margin-bottom: 100px;
      }

      .video-wrapper {
        position: relative;
        width: 100%;
        max-width: 1000px;
        margin: 0 auto 60px;
        border-radius: 20px;
        overflow: hidden;
        box-shadow: 0 25px 50px -12px rgba(0,0,0,0.5);
        border: 1px solid rgba(255,255,255,0.1);
        background: #000; /* Fundo preto para letterboxing */
      }

      .video-frame {
        width: 100%;
        height: 100%;
        display: block;
        object-fit: contain; /* Garante que o vídeo apareça inteiro */
      }

      .interactive-section {
        position: relative;
        max-width: 800px;
        margin: 0 auto 100px;
        padding: 60px 40px;
        background: rgba(20, 20, 20, 0.6);
        border-radius: 40px;
        border: 1px solid ${themeColor}40;
        backdrop-filter: blur(20px);
        box-shadow: 0 40px 80px -20px ${themeColor}20;
        text-align: center;
        overflow: hidden;
      }

      /* Mobile Styles */
      @media (max-width: 768px) {
        .movie-container {
          padding: 20px 15px;
        }
        
        .content-grid {
          grid-template-columns: 1fr; /* Stack em mobile */
          gap: 30px; /* Gap menor */
          margin-bottom: 40px;
        }

        .video-wrapper {
          margin-bottom: 40px;
          border-radius: 15px;
        }
        
        /* Ajuste de texto para mobile */
        .text-content p {
          text-align: left !important;
          font-size: 1rem !important;
        }

        h1 {
          font-size: 2.2rem !important; /* Tamanho fixo menor para mobile */
          padding-bottom: 10px !important;
        }

        .interactive-section {
          padding: 30px 20px;
          margin-bottom: 40px;
          border-radius: 24px;
        }
        
        .interactive-section h3 {
          font-size: 1.5rem !important;
        }
      }
    `;
  };

  // Lógica de Scale removida para corrigir bug nos controles
  
  return (
    <div
      className="movie-page fade-in"
      style={{
        position: "relative",
        minHeight: "100vh",
        overflowX: "hidden",
        color: "#fff",
        fontFamily: "'Montserrat', sans-serif",
      }}
    >
      <style>{getStyles()}</style>

      {/* Camadas de Fundo */}
      <div
        className="bg-anim"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          zIndex: -2,
        }}
      />
      <div className="noise-overlay" />
      {/* Elementos decorativos baseados no tema */}
      {backgroundType === "letters" && (
        <div
          className="bg-blob"
          style={{ top: "20%", left: "10%", width: "300px", height: "300px" }}
        />
      )}
      {/* Mamma Mia agora é Clean (sem sun-glare) */}

      {/* Removido Audio de fundo conforme pedido */}
      {/* <Audio ... /> */}

      <div className="movie-container">
        {/* --- HEADER MODERNO --- */}
        <header
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            marginBottom: "40px",
            paddingTop: "40px",
          }}
          className="text-readability"
        >
          <span
            style={{
              fontSize: "0.9rem",
              letterSpacing: "4px",
              textTransform: "uppercase",
              opacity: 0.9,
              marginBottom: "10px",
              fontFamily: "'Montserrat', sans-serif",
              textShadow: "0 2px 4px rgba(0,0,0,0.5)",
            }}
          >
            {details?.year} • {details?.producer}
          </span>
          <h1
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(2.5rem, 8vw, 6rem)",
              lineHeight: "1.0",
              // Removido gradiente no texto para garantir leitura no Mamma Mia, usando branco sólido com sombra
              color: "#fff",
              textShadow: `0 4px 10px ${themeColor}80, 0 2px 5px rgba(0,0,0,0.5)`,
              margin: 0,
              paddingBottom: "20px",
              position: "relative",
              maxWidth: "100%",
              wordWrap: "break-word",
            }}
          >
            {title}
          </h1>
        </header>

        {/* --- HERO VIDEO (SCROLL SCALE EFFECT) --- */}
        {/* Container do vídeo com efeito de zoom no scroll */}
        <div 
          className="video-wrapper"
          style={{
            transform: `scale(${1 + Math.min(scrollY * 0.0005, 0.15)})`, // Efeito de aproximação
            willChange: 'transform',
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: "-20px",
              background: themeColor,
              opacity: 0.4,
              filter: "blur(40px)",
              zIndex: -1,
            }}
          />
          <video
            src={videoSrc}
            controls
            className="video-frame"
            style={{
              aspectRatio: "16/9",
            }}
          />
        </div>

        {/* --- LAYOUT DE CONTEÚDO (TEXTO + CURIOSIDADES) --- */}
        <div className="content-grid text-readability">
          {/* Coluna 1: Sinopse Editorial */}
          <div className="text-content">
            <h2
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "2.5rem",
                marginBottom: "30px",
                display: "flex",
                alignItems: "center",
                gap: "15px",
                textShadow: "0 2px 4px rgba(0,0,0,0.5)",
              }}
            >
              <span
                style={{
                  display: "block",
                  width: "40px",
                  height: "2px",
                  background: "#fff",
                  boxShadow: `0 0 10px ${themeColor}`,
                }}
              />
              {synopsisType === "soso" ? "Na visão da Soso" : "Minha Visão"}
            </h2>

            <p
              style={{
                fontSize: "1.2rem",
                lineHeight: "1.8",
                color: "#fff",
                whiteSpace: "pre-line",
                textAlign: "justify",
                textShadow: "0 1px 2px rgba(0,0,0,0.8)", // Sombra forte para leitura
              }}
            >
              {summary}
            </p>

            {opinion && (
              <div
                style={{
                  marginTop: "40px",
                  padding: "30px",
                  background: "rgba(0,0,0,0.4)", // Fundo mais escuro para contraste
                  borderLeft: `3px solid ${themeColor}`,
                  backdropFilter: "blur(10px)",
                  borderRadius: "0 20px 20px 0",
                }}
              >
                <span
                  style={{
                    display: "block",
                    fontSize: "0.8rem",
                    textTransform: "uppercase",
                    letterSpacing: "2px",
                    color: themeColor,
                    marginBottom: "10px",
                    fontWeight: "bold",
                    textShadow: "0 1px 2px rgba(0,0,0,0.8)",
                  }}
                >
                  Nota pessoal
                </span>
                <p
                  style={{
                    fontStyle: "italic",
                    fontSize: "1.1rem",
                    opacity: 1,
                    margin: 0,
                    textShadow: "0 1px 2px rgba(0,0,0,0.8)",
                  }}
                >
                  "{opinion}"
                </p>
              </div>
            )}
          </div>

          {/* Coluna 2: Curiosidades (Agora ao lado do texto em Desktop) */}
          <div
            style={{ display: "flex", flexDirection: "column", gap: "30px" }}
          >
            <h3
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "2rem",
                marginBottom: "10px",
                textShadow: "0 2px 4px rgba(0,0,0,0.5)",
              }}
            >
              Bastidores
            </h3>
            {curiosities.map((item, idx) => (
              <div
                key={idx}
                style={{
                  background: "rgba(255, 255, 255, 0.1)",
                  backdropFilter: "blur(12px)",
                  padding: "25px",
                  borderRadius: "20px",
                  border: "1px solid rgba(255, 255, 255, 0.2)",
                  transition: "transform 0.3s ease",
                  cursor: "default",
                  boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.transform = "translateY(-5px)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.transform = "translateY(0)")
                }
              >
                <div
                  style={{
                    fontSize: "1.5rem",
                    color: themeColor,
                    marginBottom: "10px",
                    fontWeight: "bold",
                    textShadow: "0 2px 4px rgba(0,0,0,0.5)",
                  }}
                >
                  {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                </div>
                <p
                  style={{
                    lineHeight: "1.5",
                    fontSize: "0.95rem",
                    textShadow: "0 1px 2px rgba(0,0,0,0.8)",
                  }}
                >
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>


        {/* --- FOOTER MINIMALISTA --- */}
        <div
          style={{
            textAlign: "center",
            opacity: 0.5,
            fontSize: "0.8rem",
            letterSpacing: "2px",
            paddingBottom: "20px",
          }}
        >
          <span
            onClick={() => (window.location.hash = "#/")}
            style={{
              cursor: "pointer",
              borderBottom: "1px solid transparent",
              transition: "all 0.3s",
            }}
            onMouseEnter={(e) =>
              (e.target.style.borderBottom = `1px solid ${themeColor}`)
            }
            onMouseLeave={(e) =>
              (e.target.style.borderBottom = "1px solid transparent")
            }
          >
            VOLTAR AO INÍCIO
          </span>
        </div>
      </div>
    </div>
  );
}
