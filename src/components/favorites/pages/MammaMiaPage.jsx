import React from "react";
import MoviePage from "./MoviePage";

export default function MammaMiaPage() {
  return (
    <MoviePage
      title="Mamma Mia!"
      details={{
        cast: "Meryl Streep & Amanda Seyfried",
        year: "2008",
        producer: "Judy Craymer",
      }}
      videoSrc="/videos/mammamia.mp4"
      themeColor="#40c0c0"
      backgroundType="summer"
      synopsisType="soso"
      summary={`Mamma mia é um filme onde uma menina chamada sophie que cresceu com a mãe solteira e queria descobrir quem é o seu pai entt ela chamou 3 ex namorados da sua mãe para descobrir quem é o seu pai até o dia do casamento dela`}
      opinion={null} // Sem opinião pessoal neste, apenas Soso
      curiosities={[
        "Meryl Streep gravou 'The Winner Takes It All' em um único take vocal, emocionando toda a equipe.",
        "Pierce Brosnan não sabia qual era o filme quando aceitou o papel, só sabia que seria filmado na Grécia e com a Meryl Streep.",
        "Cher foi convidada para o primeiro filme, mas recusou. Ela acabou aparecendo na sequência como a avó.",
      ]}
    />
  );
}
