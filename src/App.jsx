import Navbar from "./components/nav/Navbar.jsx";
import Reclamacoes from "./components/Reclamacoes.jsx";
import React, { useEffect, useState } from "react";
import BackgroundCanvas from "./components/BackgroundCanvas.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import CardMusic from "./components/cards/CardMusic.jsx";
import Favorites from "./components/favorites/Favorites.jsx";
import FinalSurprise from "./components/favorites/FinalSurprise.jsx";
import CardAlbum from "./components/cards/CardAlbum.jsx";
import Audio from "./components/audio/Audio.jsx";
import Calendar from "./components/nav/Calendar.jsx";
import Footer from "./components/Footer.jsx";
import MoviePage from "./components/favorites/pages/MoviePage.jsx";
import TenThingsPage from "./components/favorites/pages/TenThingsPage.jsx";
import MammaMiaPage from "./components/favorites/pages/MammaMiaPage.jsx";
import CulpaMiaPage from "./components/favorites/pages/CulpaMiaPage.jsx";
import WindowPage from "./components/favorites/pages/WindowPage.jsx";
import Surprise from "./components/favorites/Surprise.jsx";

export default function App() {
  const [introOpen, setIntroOpen] = useState(true)
  const [route, setRoute] = useState(window.location.hash || '#/')

  useEffect(() => {
    const onHash = () => setRoute(window.location.hash || '#/')
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])
  const start = () => {
    setIntroOpen(false)
    // Força o início do áudio garantindo que o evento de clique seja capturado
    window.dispatchEvent(new Event('start-site-audio'))
  }

  if (route === '#/surprise') {
    return <Surprise />
  }

  if (route === '#/movie/10things') {
    return <TenThingsPage />
  }

  if (route === '#/movie/mammamia') {
    return <MammaMiaPage />
  }

  if (route === '#/movie/culpamia') {
    return <CulpaMiaPage />
  }

  if (route === '#/movie/window') {
    return <WindowPage />
  }

  

  return (
    <>
      <Navbar />
      <BackgroundCanvas />
      {/* Audio Global - Persiste na Home e Reclamacoes */}
      <Audio />
      {introOpen && (
        <div className="intro-overlay" role="dialog" aria-modal="true" onClick={start}>
          <div className="intro-bg">
            <div className="orb orb1"></div>
            <div className="orb orb2"></div>
            <div className="orb orb3"></div>
          </div>
          <div className="intro-card">
            <div className="intro-title">Sua biblioteca Soso</div>
            <div className="intro-text">Clique aqui</div>
          </div>
        </div>
      )}
      {route === '#/reclamacoes' ? (
        <>
          <Reclamacoes />
        </>
      ) : (
        <>
          <Hero
            title="Seu universo particular"
            subtitle="Memórias, músicas e momentos que me lembra você."
          />
          <section className="embed">
            <div className="embed-grid">
              <div className="embed-fall">
                <iframe
                  width="560"
                  height="315"
                  src="https://www.youtube.com/embed/YtQNibilMjI?si=14dPS7xq8m9ahf1Q"
                  title="vídeo 1"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                ></iframe>
              </div>
              <div className="embed-fall">
                <iframe
                  width="560"
                  height="315"
                  src="https://www.youtube.com/embed/aSugSGCC12I?start=55"
                  title="vídeo 2"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                ></iframe>
              </div>
            </div>
          </section>
          <CardAlbum />
          <CardMusic />
          <Favorites />
          <FinalSurprise />
          <Hero
            title="Calendário do dia em que comecei a fazer este site"
            subtitle="Espero que goste deste presente."
          />
          <Calendar />
          <About
            title="Sobre Soso Caetano"
          />
          <Footer />
        </>
      )}
    </>
  );
}
