import React, { useEffect, useRef, useState } from "react";
import "./CardCss/Music.css";

export default function CardMusic() {
  const tracks = [
    {
      src: "https://open.spotify.com/embed/track/4rHZZAmHpZrA3iH5zx8frV?utm_source=generator",// mirrors - justin timberlake
      height: 152,
    },

    {
      src: "https://open.spotify.com/embed/track/2BwO5K8Q7EPAJSGze3AAh9?utm_source=generator", // manchild - sabrina
      height: 152,
    },
    {
      src: "https://open.spotify.com/embed/track/4tVVmShMF2PYdLqcejrsy2?utm_source=generator", // good bye - sabrina
      height: 152,
    },
    {
      src: "https://open.spotify.com/embed/track/5CZ40GBx1sQ9agT82CLQCT?utm_source=generator", // traitor - olivia rodrigo
      height: 152,
    },
    {
      src: "https://open.spotify.com/embed/track/0tD1sypxaMDpTd6qH1labJ?utm_source=generator",// meteoro - luan santana
      height: 152,
    },
    {
      src: "https://open.spotify.com/embed/track/66rhnZizvTv2ufYpyHoWoW?utm_source=generator", // chuva de arroz - luan santana
      height: 152,
    },
    {
      src: "https://open.spotify.com/embed/track/0Fciu3fBg7fmWKeDboQpQV?utm_source=generator", // te esperando - luan santana
      height: 152,
    },
    {
      src: "https://open.spotify.com/embed/track/5JCoSi02qi3jJeHdZXMmR8?utm_source=generator", // drivers licence - olivia rodrigo
      height: 352,
    },
    {
      src: "https://open.spotify.com/embed/track/5wANPM4fQCJwkGd4rN57mH?utm_source=generator", // favorite crime - olivia rodrigo
      height: 352,
    },
    {
      src: "https://open.spotify.com/embed/track/5il0jwWUlvgtIzWvzJi12z?utm_source=generator", //lie to girl - sabrina top 1
      height: 352,
    },
  ];

  const [active, setActive] = useState(null);
  // resetCounts força a recriação do iframe (mudando a key) para parar o áudio
  const [resetCounts, setResetCounts] = useState(Array(tracks.length).fill(0));

  const onActivate = (i) => {
    // Dispara evento para pausar áudio global do site (Audio.jsx) se houver
    window.dispatchEvent(new Event("external-media-play"));

    setActive(i);
    // Atualiza resetCounts para todos EXCETO o atual (i).
    // Isso força os outros iframes a recarregarem, parando o som deles.
    setResetCounts((cs) => cs.map((c, idx) => (idx === i ? c : c + 1)));
  };

  const refs = useRef([]);
  const [scale, setScale] = useState(Array(tracks.length).fill(1));

  // Monitora o foco para detectar clique no iframe (já que eventos de clique não passam do iframe)
  useEffect(() => {
    const interval = setInterval(() => {
      const activeEl = document.activeElement;
      // Encontra qual iframe está focado
      const index = refs.current.findIndex(
        (div) => div && div.querySelector("iframe") === activeEl
      );

      if (index !== -1 && index !== active) {
        onActivate(index);
      }
    }, 500);

    return () => clearInterval(interval);
  }, [active]);

  useEffect(() => {
    // Se o áudio global tocar, paramos todos os Spotifys
    const handleGlobalPlay = () => {
      setActive(null);
      setResetCounts((prev) => prev.map((c) => c + 1));
    };

    window.addEventListener("global-audio-play", handleGlobalPlay);
    return () =>
      window.removeEventListener("global-audio-play", handleGlobalPlay);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const vh = window.innerHeight;
      const center = vh / 2;
      setScale(
        tracks.map((_, i) => {
          const el = refs.current[i];
          if (!el) return 1;
          const rect = el.getBoundingClientRect();
          const mid = rect.top + rect.height / 2;
          const dist = Math.abs(mid - center);
          const norm = Math.min(1, dist / (vh * 0.6));
          return 1.08 - norm * 0.18; // escala entre 0.9 e 1.08
        })
      );
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="MusicSec container music-list">
      {tracks.map((t, i) => (
        <div
          key={`${i}-${resetCounts[i]}`} // A mágica acontece aqui: mudou o count, recria o iframe
          className="spotify-embed music-item"
          style={{
            transform: `scale(${scale[i]})`,
            transition: "transform 240ms ease",
          }}
          ref={(el) => (refs.current[i] = el)}
          // Mantemos onPointerDown para cliques na borda
          onPointerDown={() => onActivate(i)}
        >
          <iframe
            style={{ borderRadius: "12px" }}
            src={t.src}
            width="100%"
            height={t.height}
            frameBorder="0"
            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture"
            allowFullScreen
            loading="lazy"
          ></iframe>
        </div>
      ))}
    </div>
  );
}
