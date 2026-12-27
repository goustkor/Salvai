/*
 * Dados de DEMONSTRAÇÃO do Salvaí — todos fictícios.
 *
 * Nenhum título, receita, contagem ou marcação aqui pertence a uma pessoa
 * real. Eles existem só para a implementação de referência mostrar todos os
 * estados do dashboard (hero, fileiras, detalhe, onde assistir, receitas,
 * progresso) sem expor dados de ninguém.
 *
 * Quem instala o projeto NÃO deve copiar estes itens para o espaço da
 * pessoa: o catálogo real nasce vazio e é preenchido a partir dos salvos
 * do Instagram dela (ver ../SPEC.md, seções 2, 3, 4, 5 e 7). O formato dos
 * objetos abaixo segue os esquemas em ../schema/.
 *
 * As categorias comuns abaixo mostram só alguns itens de exemplo de cada
 * contagem fictícia; no espaço real, a lista simples traz todos os itens
 * classificados da categoria. O mesmo vale para as faixas de Música:
 * poucas faixas fictícias rotuladas ("(exemplo)") para uma contagem
 * maior, cobrindo player Spotify, player YouTube, letra com trecho
 * fictício, faixa sem player/letra confirmados e faixa a identificar.
 * As URLs de player/letra da demo apontam para a raiz do serviço ou
 * para example.com — nenhuma faixa real é atribuída às músicas
 * fictícias.
 *
 * As sinopses curtas são fictícias e rotuladas ("Exemplo fictício: …"),
 * para o hero mostrar sinopse/nota/ano/tipo; as plataformas de
 * assinatura também são fictícias e variadas (Alfa/Beta/Gama/Delta …
 * Exemplo), para os chips de filtro por plataforma aparecerem. Título
 * a confirmar fica sem sinopse, sem nota e sem plataformas.
 *
 * Variantes fictícias de plataforma (1.7.1): "Beta Stream Exemplo
 * Standard with Ads" (no mesmo título que já tem "Beta Stream
 * Exemplo") e "Beta Stream Exemplo Amazon Channel" (em outro
 * título) demonstram a fusão — um chip só de "Beta Stream Exemplo"
 * no filtro, e um chip só na ficha do título com as duas formas.
 */
"use strict";

window.SALVAI_DEMO = {
  versaoModelo: "1.9.0",

  progresso: {
    totalSalvos: 340,
    classificados: 131,
    levaEmAndamento: false,
    estadoClassificacao: "pronto",
    mensagemStatus: null,
    classificadosUltimaLeva: null,
    ultimaVerificacaoNovosEm: "2026-01-10T08:00:00-03:00",
    ultimaLevaEm: "2026-01-10T12:00:00-03:00",
    porColecao: {
      "Filmes e séries": 18,
      "Receitas": 12,
      "Música": 24,
      "Humor e memes": 31,
      "Curiosidades e dicas": 20,
      "Reflexão e frases": 15,
      "Esporte e treino": 11
    },
    baixaConfianca: [
      {
        postUrl: "https://www.instagram.com/",
        colecaoEscolhida: "Humor e memes",
        alternativa: "Música",
        motivo: "Exemplo: meme com trilha conhecida; poderia ir para Música."
      }
    ]
  },

  /*
   * Categorias da tela inicial. "especial" leva às áreas refinadas
   * (filmes/séries, música e receitas); "comum" abre a lista simples
   * de itens; "preexistente" é uma coleção que a pessoa já tinha
   * antes do Salvaí — aparece marcada como dela e nunca é alterada
   * pelo projeto.
   */
  categorias: [
    {
      id: "filmes-e-series",
      nome: "Filmes e séries",
      tipo: "especial",
      area: "filmes",
      descricao: "Catálogo estilo streaming dos seus salvos, com IMDb e onde assistir no Brasil.",
      contagem: 18,
      itens: []
    },
    {
      id: "musica",
      nome: "Música",
      tipo: "especial",
      area: "musica",
      descricao: "Suas músicas salvas para ouvir e acompanhar a letra, com player oficial e favoritas.",
      contagem: 24,
      itens: []
    },
    {
      id: "receitas",
      nome: "Receitas",
      tipo: "especial",
      area: "receitas",
      descricao: "Ingredientes e modo de preparo extraídos dos posts, sem inventar nada.",
      contagem: 12,
      itens: []
    },
    {
      id: "humor-e-memes",
      nome: "Humor e memes",
      tipo: "comum",
      area: null,
      descricao: "Vídeos engraçados e memes para rever quando quiser rir.",
      contagem: 31,
      itens: [
        {
          titulo: "Gato derrubando o copo (exemplo)",
          descricao: "Exemplo fictício: gato encara a câmera e empurra o copo da mesa bem devagar.",
          url: "https://www.instagram.com/",
          autor: "@humor.exemplo",
          tipo: "video"
        },
        {
          titulo: "Meme da reunião de segunda (exemplo)",
          descricao: "Exemplo fictício: imagem comparando a energia de sexta com a de segunda de manhã.",
          url: "https://www.instagram.com/",
          autor: "@humor.exemplo",
          tipo: "post"
        },
        {
          titulo: "Dublagem engraçada de novela (exemplo)",
          descricao: "Exemplo fictício: cena clássica de novela redublada com diálogos do dia a dia.",
          url: "https://www.instagram.com/",
          autor: "@humor.exemplo",
          tipo: "video"
        },
        {
          titulo: "Print de conversa absurda (exemplo)",
          descricao: "Exemplo fictício: troca de mensagens que termina numa resposta inesperada.",
          url: "https://www.instagram.com/",
          autor: "@humor.exemplo",
          tipo: "carrossel"
        }
      ]
    },
    {
      id: "esporte-e-treino",
      nome: "Esporte e treino",
      tipo: "comum",
      area: null,
      descricao: "Treinos, lances e dicas de esporte salvos para depois.",
      contagem: 11,
      itens: [
        {
          titulo: "Treino de pernas em casa (exemplo)",
          descricao: "Exemplo fictício: sequência de exercícios sem equipamento, com séries e repetições na tela.",
          url: "https://www.instagram.com/",
          autor: "@treino.exemplo",
          tipo: "video"
        },
        {
          titulo: "Gol de bicicleta no fim do jogo (exemplo)",
          descricao: "Exemplo fictício: lance decisivo filmado da arquibancada.",
          url: "https://www.instagram.com/",
          autor: "@esporte.exemplo",
          tipo: "video"
        },
        {
          titulo: "Alongamento de 10 minutos (exemplo)",
          descricao: "Exemplo fictício: rotina guiada de alongamento para depois do treino.",
          url: "https://www.instagram.com/",
          autor: "@treino.exemplo",
          tipo: "video"
        }
      ]
    },
    {
      id: "curiosidades-e-dicas",
      nome: "Curiosidades e dicas",
      tipo: "comum",
      area: null,
      descricao: "Truques práticos e fatos curiosos que você salvou para não esquecer.",
      contagem: 20,
      itens: [
        {
          titulo: "Como descascar alho em segundos (exemplo)",
          descricao: "Exemplo fictício: truque de cozinha usando dois potes iguais.",
          url: "https://www.instagram.com/",
          autor: "@dicas.exemplo",
          tipo: "video"
        },
        {
          titulo: "Atalhos escondidos do celular (exemplo)",
          descricao: "Exemplo fictício: cinco gestos pouco conhecidos, um por imagem do carrossel.",
          url: "https://www.instagram.com/",
          autor: "@dicas.exemplo",
          tipo: "carrossel"
        },
        {
          titulo: "Por que o céu muda de cor (exemplo)",
          descricao: "Exemplo fictício: explicação rápida sobre o pôr do sol avermelhado.",
          url: "https://www.instagram.com/",
          autor: "@dicas.exemplo",
          tipo: "video"
        }
      ]
    },
    {
      id: "reflexao-e-frases",
      nome: "Reflexão e frases",
      tipo: "comum",
      area: null,
      descricao: "Textos e frases salvos para reler com calma.",
      contagem: 15,
      itens: [
        {
          titulo: "Frase sobre paciência (exemplo)",
          descricao: "Exemplo fictício: frase curta sobre esperar o tempo certo, sobre foto do mar.",
          url: "https://www.instagram.com/",
          autor: "@frases.exemplo",
          tipo: "post"
        },
        {
          titulo: "Texto sobre recomeços (exemplo)",
          descricao: "Exemplo fictício: reflexão em carrossel sobre mudar de rota sem culpa.",
          url: "https://www.instagram.com/",
          autor: "@frases.exemplo",
          tipo: "carrossel"
        },
        {
          titulo: "Poema curto lido em voz alta (exemplo)",
          descricao: "Exemplo fictício: leitura de poema sobre a casa da infância.",
          url: "https://www.instagram.com/",
          autor: "@frases.exemplo",
          tipo: "video"
        }
      ]
    },
    {
      id: "viagens",
      nome: "Viagens",
      tipo: "preexistente",
      area: null,
      descricao: "Coleção que você já tinha antes do Salvaí (exemplo) — ela não é alterada pelo projeto.",
      contagem: 9,
      itens: [
        {
          titulo: "Roteiro de praia deserta (exemplo)",
          descricao: "Exemplo fictício: dicas de acesso e melhor época para uma praia pouco conhecida.",
          url: "https://www.instagram.com/",
          autor: "@viagens.exemplo",
          tipo: "carrossel"
        },
        {
          titulo: "Mirante ao pôr do sol (exemplo)",
          descricao: "Exemplo fictício: vídeo curto do mirante no fim da tarde.",
          url: "https://www.instagram.com/",
          autor: "@viagens.exemplo",
          tipo: "video"
        },
        {
          titulo: "Onde comer na cidade histórica (exemplo)",
          descricao: "Exemplo fictício: lista de restaurantes locais com pratos típicos.",
          url: "https://www.instagram.com/",
          autor: "@viagens.exemplo",
          tipo: "post"
        }
      ]
    }
  ],

  titulos: [
    {
      id: "exemplo-cidade-de-vidro",
      titulo: "A Cidade de Vidro (exemplo)",
      tituloConfirmado: true,
      tipo: "filme",
      ano: 2024,
      generos: ["Suspense", "Drama"],
      sinopse: "Exemplo fictício: uma arquiteta volta à cidade onde cresceu e encontra um prédio que não deveria existir.",
      hue: 222,
      // Capa fictícia gerada (SVG embutido), só para demonstrar o card
      // limpo e o pôster expansível da ficha sem imagem externa.
      posterUrl: "data:image/svg+xml;utf8," + encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="600">' +
        '<rect width="400" height="600" fill="#16233f"/>' +
        '<circle cx="310" cy="120" r="90" fill="#2c4a7c"/>' +
        '<rect x="60" y="180" width="70" height="300" fill="#0e1830"/>' +
        '<rect x="150" y="120" width="60" height="360" fill="#1d3357"/>' +
        '<rect x="230" y="220" width="80" height="260" fill="#0e1830"/>' +
        '<text x="200" y="540" font-family="Arial" font-size="30" ' +
        'font-weight="bold" fill="#f5f5f1" text-anchor="middle">EXEMPLO</text></svg>'),
      // Trailer fictício de exemplo: URL não incorporável, então a
      // ficha mostra o botão de player que abre em nova aba. No uso
      // real, só entra trailer oficial confirmado (ver SPEC seção 3).
      trailerUrl: "https://example.com/trailer-exemplo",
      postOrigemUrl: "https://www.instagram.com/",
      // Exemplo de agrupamento: 3 posts salvos do mesmo título viram
      // uma ficha só, listados em "Posts que eu salvei".
      fontes: [
        { url: "https://www.instagram.com/", autor: "@cinema.exemplo",
          descricao: "Exemplo fictício: reel indicando o filme (exemplo)." },
        { url: "https://www.instagram.com/exemplo2", autor: "@filmes.exemplo",
          descricao: "Exemplo fictício: cena comentada do mesmo filme (exemplo)." },
        { url: "https://www.instagram.com/exemplo3", autor: "@dicas.exemplo",
          descricao: null }
      ],
      imdb: { nota: 7.8, url: "https://www.imdb.com/" },
      rottenTomatoes: { notaCritica: 84, notaPublico: 91, url: "https://www.rottentomatoes.com/", escopo: null },
      ondeAssistirBr: {
        // Variante fictícia no mesmo título: funde com "Beta Stream
        // Exemplo" no chip de filtro e na ficha (1.7.1).
        assinatura: ["Alfa Play Exemplo", "Beta Stream Exemplo",
          "Beta Stream Exemplo Standard with Ads"],
        aluguel: ["Loja Exemplo"],
        compra: ["Loja Exemplo"],
        emBreve: [],
        verificadoEm: "2026-01-10"
      },
      visto: false
    },
    {
      id: "exemplo-mare-alta",
      titulo: "Maré Alta (exemplo)",
      tituloConfirmado: true,
      tipo: "serie",
      ano: 2023,
      generos: ["Drama"],
      sinopse: "Exemplo fictício: três irmãos disputam a pousada da família numa vila de pescadores.",
      hue: 190,
      posterUrl: null,
      postOrigemUrl: "https://www.instagram.com/",
      imdb: { nota: 8.6, url: "https://www.imdb.com/" },
      rottenTomatoes: { notaCritica: 97, notaPublico: 95, url: "https://www.rottentomatoes.com/", escopo: "temporada 1" },
      ondeAssistirBr: {
        // Só a variante fictícia: o filtro pelo chip "Beta Stream
        // Exemplo" precisa encontrar este título também (1.7.1).
        assinatura: ["Beta Stream Exemplo Amazon Channel"],
        aluguel: [],
        compra: [],
        emBreve: [],
        verificadoEm: "2026-01-10"
      },
      visto: false
    },
    {
      id: "exemplo-ultimo-trem",
      titulo: "O Último Trem (exemplo)",
      tituloConfirmado: true,
      tipo: "filme",
      ano: 2022,
      generos: ["Ação", "Suspense"],
      sinopse: "Exemplo fictício: um maquinista precisa parar um trem desgovernado atravessando a serra.",
      hue: 18,
      posterUrl: null,
      postOrigemUrl: "https://www.instagram.com/",
      imdb: { nota: 7.1, url: "https://www.imdb.com/" },
      ondeAssistirBr: {
        assinatura: ["Gama+ Exemplo"],
        aluguel: ["Loja Exemplo", "Cinema em Casa Exemplo"],
        compra: ["Loja Exemplo"],
        emBreve: [],
        verificadoEm: "2026-01-10"
      },
      visto: true
    },
    {
      id: "exemplo-jardim-secreto",
      titulo: "Jardim Secreto (exemplo)",
      tituloConfirmado: true,
      tipo: "serie",
      ano: 2025,
      generos: ["Mistério"],
      sinopse: "Exemplo fictício: uma botânica investiga plantas que só florescem durante eclipses.",
      hue: 140,
      posterUrl: null,
      postOrigemUrl: "https://www.instagram.com/",
      imdb: { nota: 8.2, url: "https://www.imdb.com/" },
      ondeAssistirBr: {
        assinatura: ["Alfa Play Exemplo", "Delta Filmes Exemplo"],
        aluguel: [],
        compra: ["Cinema em Casa Exemplo"],
        emBreve: [
          { plataforma: "Beta Stream Exemplo", dataAnunciada: "2026-02-01", paisDoAnuncio: "Brasil" }
        ],
        verificadoEm: "2026-01-10"
      },
      visto: false
    },
    {
      id: "exemplo-orbita",
      titulo: "Órbita (exemplo)",
      tituloConfirmado: true,
      tipo: "filme",
      ano: 2025,
      generos: ["Ficção científica"],
      sinopse: "Exemplo fictício: a tripulação de uma estação espacial recebe uma mensagem vinda do futuro.",
      hue: 265,
      posterUrl: null,
      postOrigemUrl: "https://www.instagram.com/",
      imdb: { nota: 7.5, url: "https://www.imdb.com/" },
      ondeAssistirBr: {
        assinatura: [],
        aluguel: [],
        compra: [],
        emBreve: [
          { plataforma: "Alfa Play Exemplo", dataAnunciada: null, paisDoAnuncio: null }
        ],
        verificadoEm: "2026-01-10"
      },
      visto: false
    },
    {
      id: "exemplo-casa-da-esquina",
      titulo: "A Casa da Esquina (exemplo)",
      tituloConfirmado: true,
      tipo: "serie",
      ano: 2021,
      generos: ["Comédia"],
      sinopse: "Exemplo fictício: vizinhos de um prédio antigo transformam o salão de festas num restaurante improvisado.",
      hue: 42,
      posterUrl: null,
      postOrigemUrl: "https://www.instagram.com/",
      imdb: { nota: 8.9, url: "https://www.imdb.com/" },
      ondeAssistirBr: {
        assinatura: ["Beta Stream Exemplo", "Gama+ Exemplo"],
        aluguel: [],
        compra: [],
        emBreve: [],
        verificadoEm: "2026-01-10"
      },
      visto: true
    },
    {
      id: "exemplo-a-confirmar",
      titulo: "Suspense no desfiladeiro (título a confirmar)",
      tituloConfirmado: false,
      tipo: "a_confirmar",
      ano: null,
      generos: [],
      // Sem confirmação: sinopse nula (nada de sinopse inventada),
      // sem nota do IMDb e sem plataformas até confirmar o título.
      sinopse: null,
      hue: 0,
      posterUrl: null,
      postOrigemUrl: "https://www.instagram.com/",
      imdb: null,
      rottenTomatoes: null,
      ondeAssistirBr: null,
      visto: false
    }
  ],

  /*
   * Faixas da área de Música (1.9.0) — todas fictícias e rotuladas.
   * Player/letra apontam para example.com ou para a raiz do serviço:
   * nenhuma gravação real é atribuída à música fictícia. No uso real,
   * player só entra com correspondência confirmada (música + artista
   * + versão) e a letra é trecho inicial curto + link para a fonte,
   * nunca a letra completa de fonte não licenciada (SPEC seção 5).
   */
  musicas: [
    {
      id: "exemplo-mare-de-neon",
      titulo: "Maré de Neon (exemplo)",
      artista: "Banda Exemplo",
      musicaConfirmada: true,
      album: "Noites de Exemplo (exemplo)",
      ano: 2024,
      duracaoSegundos: 214,
      hue: 141,
      // Capa fictícia gerada (SVG embutido), só para demonstrar a capa
      // da lista e do player sem imagem externa.
      capaUrl: "data:image/svg+xml;utf8," + encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400">' +
        '<rect width="400" height="400" fill="#0e2a1a"/>' +
        '<circle cx="200" cy="180" r="110" fill="#1db954"/>' +
        '<circle cx="200" cy="180" r="42" fill="#0e2a1a"/>' +
        '<text x="200" y="350" font-family="Arial" font-size="30" ' +
        'font-weight="bold" fill="#f5f5f1" text-anchor="middle">EXEMPLO</text></svg>'),
      // Player fictício de exemplo: URL não incorporável, então o
      // player mostra o botão que abre em nova aba. No uso real, só
      // entra faixa oficial confirmada no Spotify/YouTube.
      player: { servico: "spotify", url: "https://example.com/musica-exemplo-spotify" },
      letra: {
        fonte: "Genius",
        url: "https://genius.com/",
        trecho: "Exemplo fictício de trecho inicial:\nlinha inventada um,\nlinha inventada dois…",
        embedUrl: null
      },
      favorita: true,
      postOrigemUrl: "https://www.instagram.com/",
      // Agrupamento: 3 posts salvos da mesma música viram uma faixa
      // só, listados em "Posts que eu salvei".
      fontes: [
        { url: "https://www.instagram.com/", autor: "@musica.exemplo",
          descricao: "Exemplo fictício: reel com o refrão da música (exemplo)." },
        { url: "https://www.instagram.com/exemplo2", autor: "@shows.exemplo",
          descricao: "Exemplo fictício: trecho ao vivo da mesma música (exemplo)." },
        { url: "https://www.instagram.com/exemplo3", autor: "@dicas.exemplo",
          descricao: null }
      ]
    },
    {
      id: "exemplo-cafe-da-manha",
      titulo: "Café da Manhã (exemplo)",
      artista: "Cantora Exemplo",
      musicaConfirmada: true,
      album: null,
      ano: 2023,
      duracaoSegundos: 187,
      hue: 265,
      capaUrl: null,
      player: { servico: "youtube", url: "https://example.com/musica-exemplo-youtube" },
      letra: {
        fonte: "Letras.mus.br",
        url: "https://www.letras.mus.br/",
        trecho: "Exemplo fictício de trecho inicial:\noutra linha inventada,\nsó para demonstrar…",
        embedUrl: null
      },
      favorita: false,
      postOrigemUrl: "https://www.instagram.com/",
      fontes: [
        { url: "https://www.instagram.com/", autor: "@musica.exemplo",
          descricao: "Exemplo fictício: vídeo acústico da música (exemplo)." }
      ]
    },
    {
      id: "exemplo-estrada-de-terra",
      titulo: "Estrada de Terra (exemplo)",
      artista: "Dupla Exemplo",
      musicaConfirmada: true,
      album: null,
      ano: null,
      // Sem duração, player nem letra confirmados: a lista não mostra
      // duração e o player mostra os estados honestos com busca na
      // fonte — nada inventado.
      duracaoSegundos: null,
      hue: 24,
      capaUrl: null,
      player: null,
      letra: null,
      favorita: false,
      postOrigemUrl: "https://www.instagram.com/",
      fontes: [
        { url: "https://www.instagram.com/", autor: "@musica.exemplo",
          descricao: "Exemplo fictício: post indicando a música (exemplo)." }
      ]
    },
    {
      id: "exemplo-a-identificar",
      titulo: "Reel de show acústico (música a identificar)",
      artista: null,
      musicaConfirmada: false,
      album: null,
      ano: null,
      duracaoSegundos: null,
      hue: 0,
      capaUrl: null,
      player: null,
      letra: null,
      favorita: false,
      observacoes: "Exemplo fictício: o post não diz o nome da música nem do artista.",
      postOrigemUrl: "https://www.instagram.com/",
      fontes: [
        { url: "https://www.instagram.com/", autor: "@musica.exemplo",
          descricao: "Exemplo fictício: trecho de show sem legenda com o nome da música." }
      ]
    }
  ],

  receitas: [
    {
      id: "exemplo-macarrao",
      titulo: "Macarrão cremoso de panela única (exemplo)",
      fotoUrl: null,
      hue: 32,
      postOrigemUrl: "https://www.instagram.com/",
      tempoPreparo: "25 minutos",
      porcoes: "3 porções",
      ingredientes: [
        { item: "macarrão curto", quantidade: "300 g" },
        { item: "creme de leite", quantidade: "1 caixinha" },
        { item: "queijo ralado", quantidade: "a gosto" },
        { item: "alho picado", quantidade: "2 dentes" }
      ],
      modoDePreparo: [
        "Refogue o alho até dourar levemente.",
        "Junte o macarrão e água até cobrir; cozinhe até ficar al dente.",
        "Desligue o fogo, misture o creme de leite e o queijo e sirva."
      ],
      faltandoNaFonte: [],
      jaFiz: false
    },
    {
      id: "exemplo-frango",
      titulo: "Frango dourado com ervas (exemplo)",
      fotoUrl: null,
      hue: 96,
      postOrigemUrl: "https://www.instagram.com/",
      tempoPreparo: null,
      porcoes: null,
      ingredientes: [
        { item: "filés de frango", quantidade: "4 unidades" },
        { item: "ervas frescas picadas", quantidade: null },
        { item: "azeite", quantidade: "2 colheres de sopa" }
      ],
      modoDePreparo: [
        "Tempere os filés com as ervas e o azeite.",
        "Sele em frigideira quente dos dois lados até dourar."
      ],
      faltandoNaFonte: ["tempo de preparo", "porções", "quantidade das ervas"],
      jaFiz: true
    },
    {
      id: "exemplo-bolo",
      titulo: "Bolo de cenoura com cobertura (exemplo)",
      fotoUrl: null,
      hue: 24,
      postOrigemUrl: "https://www.instagram.com/",
      tempoPreparo: "50 minutos",
      porcoes: "10 fatias",
      ingredientes: [
        { item: "cenouras médias", quantidade: "3" },
        { item: "farinha de trigo", quantidade: "2 xícaras" },
        { item: "açúcar", quantidade: "1 e 1/2 xícara" },
        { item: "chocolate em pó para a cobertura", quantidade: "4 colheres de sopa" }
      ],
      modoDePreparo: [
        "Bata as cenouras com os ingredientes líquidos.",
        "Misture os secos, despeje na forma untada e asse até o palito sair limpo.",
        "Cubra com a calda de chocolate ainda morna."
      ],
      faltandoNaFonte: [],
      jaFiz: false
    }
  ]
};
