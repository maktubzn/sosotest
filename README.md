# Soso Music

Um projeto mobile‑first feito com carinho, focado em uma experiência romântica e pessoal: memórias, músicas e momentos.

## Visão Geral

- **Mobile‑first:** Transições suaves, responsividade total e destaque na paleta cobre/ruivo.
- **Experiência Imersiva:** Modal inicial "Sua biblioteca Soso" que garante o autoplay do áudio ao primeiro toque.
- **Áudio Persistente:** O player de música é global (`App.jsx`), ou seja, a música não para ao navegar entre as páginas.
- **Interatividade:**
  - **Spotify Embeds:** Tocam um por vez e pausam automaticamente o áudio de fundo.
  - **Reclamações & Mimos:** Página com animações modernas e formulário estilizado.
  - **Favoritos:** Seção dedicada a comidas e filmes com roteamento próprio.
- **Navegação Fluida:** Navbar com drawer animado e botão "Voltar ao Início" no rodapé.

## Novidades (Última Atualização)

1. **Áudio Global Inteligente:**
   - O player agora reside na raiz do app, mantendo a música tocando mesmo ao ir para "Reclamações" ou abrir um filme.
   - Lógica de "Start" forçado no clique inicial para burlar bloqueios de autoplay em navegadores mobile.
   - Controle de volume independente do botão de Mute.

2. **Páginas de Filmes (Roteamento):**
   - Cada filme favorito tem sua própria página (`#/movie/notebook`, `#/movie/mammamia`, etc.).
   - Páginas ricas com sinopse, elenco, frase marcante e **trilha sonora temática** para cada filme.
   - Botão de voltar integrado e transições suaves.

3. **Design "Humanizado":**
   - Textos reescritos para soar mais pessoal e romântico ("Histórias que eu viveria com você" em vez de "Filmes").
   - Menu mobile (três listras) com fundo sólido, animação lateral e destaque para a área de "Mimos".
   - Ajustes de zoom no iOS (fontes de 16px em inputs) para evitar quebra de layout.

## Estrutura dos Arquivos

- `src/App.jsx` – Gerenciador de rotas (HashRouter manual), áudio global e estrutura base.
- `src/style.css` – Estilos globais, animações (fade-in, slide), variáveis de cor e media queries.
- **Componentes Principais:**
  - `src/components/audio/Audio.jsx` – Lógica avançada de player (volume, eventos de pause/play externos).
  - `src/components/favorites/Favorites.jsx` – Seção de comidas e filmes com links internos.
  - `src/components/favorites/pages/` – Páginas individuais dos filmes (MoviePage.jsx genérico).
  - `src/components/nav/Navbar.jsx` – Menu fixo com drawer lateral animado e fundo blur.
  - `src/components/Reclamacoes.jsx` – Formulário moderno com validação divertida.
  - `src/components/cards/` – Cards do Spotify e Álbum de fotos/vídeos com efeitos de scroll.

## Como Rodar Localmente

1. **Instale as dependências:**
   ```bash
   npm install
   ```
2. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```
3. **Acesse:** `http://localhost:5173/`

## Deploy

Para subir as atualizações para o GitHub:

```bash
git add .
git commit -m "feat: atualização completa com áudio global e páginas de filmes"
git push origin main
```

Depois disso, o repositório ficará disponível em:

`https://github.com/maktubzn/sosotest`

## Notas de Uso

- **Autoplay:** O site espera o primeiro clique (no modal de entrada) para iniciar o áudio. Isso é proposital para respeitar as políticas de navegadores.
- **Spotify:** Ao dar play em um card do Spotify, o áudio de fundo pausa suavemente.
- **Calendário:** Tente clicar no dia 11 ou navegar entre os meses para ver as mensagens escondidas.
- **Easter Eggs:** Tente digitar um nome que começa com "S" na página de reclamações...

## Dedicatória

Feito para ser um universo particular. Cada detalhe, da cor do botão à transição da música, foi pensado para criar uma atmosfera única.
