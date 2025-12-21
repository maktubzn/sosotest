import React, { useRef, useState, useEffect } from 'react'
import defaultReflections from './Reflections.mp3'

export default function Audio({ src, autoStart = true, loop = true }) {
  const audioRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [volume, setVolume] = useState(0.5) // Padrão 50%
  const [nearEnd, setNearEnd] = useState(false)
  const [currentSrc, setCurrentSrc] = useState(src || defaultReflections)

  // --- EFEITO 1: Inicialização e Controle de Playback ---
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    // Configurações iniciais
    audio.volume = volume
    audio.muted = muted
    audio.loop = loop

    // Função de play segura
    const safePlay = () => {
      const playPromise = audio.play()
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true)
            // Avisa o resto do site que o áudio global começou (para pausar Spotify)
            window.dispatchEvent(new Event('global-audio-play'))
          })
          .catch((err) => {
            console.log('Autoplay bloqueado (esperando clique):', err)
            setIsPlaying(false)
          })
      }
    }

    // Tentar tocar se autoStart for true
    if (autoStart) {
      safePlay()
    }

    // Listeners para eventos de áudio
    const handlePlay = () => setIsPlaying(true)
    const handlePause = () => setIsPlaying(false)
    const handleEnded = () => setIsPlaying(false)

    audio.addEventListener('play', handlePlay)
    audio.addEventListener('pause', handlePause)
    audio.addEventListener('ended', handleEnded)

    // --- Listener Específico: Início do Site (Do botão "Clique aqui") ---
    const handleStartSiteAudio = () => {
      console.log('Evento start-site-audio recebido')
      setMuted(false) // Garante desmute
      safePlay()
    }
    window.addEventListener('start-site-audio', handleStartSiteAudio)

    return () => {
      audio.removeEventListener('play', handlePlay)
      audio.removeEventListener('pause', handlePause)
      audio.removeEventListener('ended', handleEnded)
      window.removeEventListener('start-site-audio', handleStartSiteAudio)
    }
  }, [currentSrc]) // Recria listeners se a fonte mudar

  // --- EFEITO EXTRA: Loop Customizado para Reflections (1:19 - 2:34) ---
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const handleTimeUpdate = () => {
      // Se for a música padrão, aplica o corte virtual
      if (currentSrc === defaultReflections) {
        // Se estiver antes do início (79s = 1:19), pular para o início
        // Usamos uma margem de tolerância (ex: 0.5s) para evitar loops infinitos se o seek não for preciso
        if (audio.currentTime < 79) {
          audio.currentTime = 79
        }
        // Se passar do fim (154s = 2:34), voltar para o início
        if (audio.currentTime >= 154) {
          audio.currentTime = 79
        }
      }
    }

    // Aplica o tempo inicial imediatamente se for a música padrão
    if (currentSrc === defaultReflections) {
        // Tenta setar, mas pode falhar se metadata não carregou. O timeupdate garante depois.
        try {
           if (audio.currentTime < 79) audio.currentTime = 79
        } catch (e) {
           console.log("Ainda não pronto para seek", e)
        }
    }

    audio.addEventListener('timeupdate', handleTimeUpdate)
    return () => audio.removeEventListener('timeupdate', handleTimeUpdate)
  }, [currentSrc])

  // --- EFEITO 2: Sincronização de Estado (Volume/Mute) ---
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.volume = volume
    audio.muted = muted
  }, [volume, muted])

  // --- EFEITO 3: Eventos Externos (Troca de Música e Spotify) ---
  useEffect(() => {
    // Escutar evento de troca de música (do Footer)
    const handleBgAudioSet = (e) => {
      if (e.detail && e.detail.src) {
        setCurrentSrc(e.detail.src)
        // Ao trocar, tenta tocar
        setTimeout(() => {
           if (audioRef.current) {
             audioRef.current.play().catch(e => console.log(e))
             setMuted(false) // Garante que toca
           }
        }, 100)
      }
    }

    // Escutar evento de pause externo (Spotify tocando)
    const handleExternalPlay = () => {
      if (audioRef.current && !audioRef.current.paused) {
        audioRef.current.pause()
        setIsPlaying(false)
      }
    }

    window.addEventListener('bg-audio-set', handleBgAudioSet)
    window.addEventListener('external-media-play', handleExternalPlay)

    return () => {
      window.removeEventListener('bg-audio-set', handleBgAudioSet)
      window.removeEventListener('external-media-play', handleExternalPlay)
    }
  }, [])

  // --- EFEITO 4: Esconder Widget no Final da Página ---
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      const docHeight = document.documentElement.scrollHeight
      const winHeight = window.innerHeight
      // Se estiver a 100px do fim, esconde
      if (docHeight - (scrollY + winHeight) < 100) {
        setNearEnd(true)
      } else {
        setNearEnd(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // --- HANDLERS ---
  const handleToggleMute = () => {
    const newMuted = !muted
    setMuted(newMuted)
    if (!newMuted && volume < 0.1) {
       setVolume(0.5)
    }
  }

  const handleVolumeChange = (e) => {
    const newVol = parseFloat(e.target.value)
    setVolume(newVol)
    if (newVol > 0 && muted) {
      setMuted(false)
    }
  }

  return (
    <div className={`audio-widget ${nearEnd ? 'near-end' : ''}`}>
      <audio ref={audioRef} src={currentSrc} preload="auto" />
      
      <div className="audio-controls">
        <button 
          className="audio-btn" 
          onClick={handleToggleMute}
          title={muted ? "Ativar Som" : "Mutar"}
        >
          {muted ? '🔊 Som' : '🔇 Mutar'}
        </button>
        
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={handleVolumeChange}
          className="volume-slider"
          title="Volume"
        />
      </div>
    </div>
  )
}
