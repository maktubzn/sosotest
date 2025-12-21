import React from "react";
import MoviePage from "./MoviePage";

export default function TenThingsPage() {
  return (
    <MoviePage
      title="10 Coisas Que Eu Odeio em Você"
      details={{
        cast: "Heath Ledger & Julia Stiles",
        year: "1999",
        producer: "Andrew Lazar",
      }}
      videoSrc="/videos/10things.mp4"
      themeColor="#c06040"
      backgroundType="letters"
      synopsisType="me"
      summary={`Sabe, me pagaram pra sair com a "megera". Era só uma aposta, dinheiro fácil pra um cara como eu que não liga pra nada. Mas aí... você apareceu.

      Com esse jeito marrento, sempre na defensiva, lendo suas feministas e odiando o mundo. Eu achei que ia ser só mais um jogo, mas cada vez que você revirava os olhos ou tentava me afastar, eu só queria chegar mais perto. Você não é como as outras, Kat. Você me desafia. E quando eu percebi, não era mais pelo dinheiro. Era por você. Porque você é a única que entende que o mundo é uma merda, mas a gente pode fazer ele ser suportável juntos.`}
      opinion={`o que eu sempre fico pensando nesse filme é como tudo ja começa errado, quem que paga o "amigo" pra ficar com a irmã dela, isso é loucura, e no meio disso o cara começa a ter sentimentos de verdade por ela, começa a amar ela, porém ela descobre e tudo começou por causa de um mísero dinheiro, o filme conta sobre vc amar alguém de verdade e estragar tudo, porém mesmo assim os dois se entende e como duas pessoas que se amam ele se resolvem e fica tudo tranquilo, parece quando alguém e feito um pro outro o destino une eles de alguma forma...`}
      curiosities={[
        "A cena em que a Kat lê o poema e chora foi gravada em apenas um take, e as lágrimas não estavam no roteiro.",
        "Heath Ledger improvisou boa parte da cena da arquibancada, brincando com os seguranças.",
        "O filme é uma adaptação moderna de 'A Megera Domada' de Shakespeare.",
      ]}
    />
  );
}
