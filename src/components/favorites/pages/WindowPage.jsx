import React from "react";
import MoviePage from "./MoviePage";

const song = "./mebeforeyou_theme.mp3";

export default function WindowPage() {
  return (
    <MoviePage
      title="Através da Minha Janela"
      details={{
        cast: "Clara Galle & Julio Peña",
        year: "2022",
        producer: "Nuria Valls",
      }}
      videoSrc="/videos/window.mp4"
      themeColor="#ff6060"
      backgroundType="window"
      synopsisType="me"
      summary={`Ela achava que eu não via. A "stalker" da janela, me observando, escrevendo suas fantasias. Pobrezinha da Raquel... mal sabia ela que eu sempre soube de tudo.

      A senha do Wi-Fi? Foi só um pretexto. Eu queria que você entrasse, queria ver até onde a sua obsessão ia. Eu sou um Hidalgo, sentimentos são fraquezas, mas com você... com você é diferente, Bruja. Você me desafiou, invadiu meu mundo perfeito e frio, e me fez queimar. Eu dizia que não me apaixonava, mas a verdade? Eu já era seu muito antes de você roubar meu sinal.`}
      
      opinion={`esse filme ja começa estranho, primeiro ela começa falando dos vizinhos, toda invejosaaa ela, ja vem logo falando do ares, AI ja aparece o cara peladoooo e treinando amor, eu nem preciso falar oque aconteceu no minuto 18, e no 30...  E por ai vaiii no 38 DENOVOOOOO manooo como assimmm.
que filme sinistro ...`}
      curiosities={[
        "O filme também nasceu no Wattpad, escrito pela venezuelana Ariana Godoy.",
        "A cena da senha do Wi-Fi tornou-se viral antes mesmo do lançamento do filme.",
        "A autora Ariana Godoy faz uma participação especial (cameo) no filme.",
      ]}
    />
  );
}
