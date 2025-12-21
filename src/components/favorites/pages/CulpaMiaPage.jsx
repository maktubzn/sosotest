import React from "react";
import MoviePage from "./MoviePage";

const song = "./mebeforeyou_theme.mp3";

export default function CulpaMiaPage() {
  return (
    <MoviePage
      title="Culpa Mia"
      details={{
        cast: "Nicole Wallace & Gabriel Guevara",
        year: "2023",
        producer: "Álex de la Iglesia",
      }}
      videoSrc="/videos/culpamia.mp4"
      themeColor="#d04040"
      backgroundType="fire"
      synopsisType="soso"
      summary={`Culpa mia é um filme onde a mãe da noah se casa com um cara rico e esse cara tem um filho chamado nick dai o nick e a noah se apaixonam`}
      opinion={null} // Apenas Soso
      curiosities={[
        "O filme é baseado na trilogia best-seller do Wattpad escrita por Mercedes Ron.",
        "Muitas das cenas de corrida foram feitas com dublês profissionais, mas os atores tiveram aulas de direção defensiva e ofensiva.",
        "A química entre os protagonistas foi notada imediatamente nos testes, garantindo os papéis na hora.",
      ]}
    />
  );
}
