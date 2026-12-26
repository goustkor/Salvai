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
 * do Instagram dela (ver ../SPEC.md, seções 3, 4 e 6). O formato dos
 * objetos abaixo segue os esquemas em ../schema/.
 */
"use strict";

window.SALVAI_DEMO = {
  versaoModelo: "1.1.0",

  progresso: {
    totalSalvos: 340,
    classificados: 120,
    levaEmAndamento: false,
    ultimaLevaEm: "2026-01-10T12:00:00-03:00",
    porColecao: {
      "Filmes e séries": 18,
      "Receitas": 12,
      "Música": 24,
      "Humor e memes": 31,
      "Curiosidades e dicas": 20,
      "Reflexão e frases": 15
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
      posterUrl: null,
      postOrigemUrl: "https://www.instagram.com/",
      imdb: { nota: 7.8, url: "https://www.imdb.com/" },
      ondeAssistirBr: {
        assinatura: ["Plataforma Exemplo", "Streaming Exemplo"],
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
      ondeAssistirBr: {
        assinatura: ["Streaming Exemplo"],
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
        assinatura: [],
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
        assinatura: ["Plataforma Exemplo"],
        aluguel: [],
        compra: ["Cinema em Casa Exemplo"],
        emBreve: [
          { plataforma: "Streaming Exemplo", dataAnunciada: "2026-02-01", paisDoAnuncio: "Brasil" }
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
          { plataforma: "Plataforma Exemplo", dataAnunciada: null, paisDoAnuncio: null }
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
        assinatura: ["Streaming Exemplo", "Plataforma Exemplo"],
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
      sinopse: "Exemplo de item sem confirmação: o post mostra uma cena de suspense, mas não diz o título. Fica sem nota, sem link do IMDb e sem plataformas até confirmar.",
      hue: 0,
      posterUrl: null,
      postOrigemUrl: "https://www.instagram.com/",
      imdb: null,
      ondeAssistirBr: null,
      visto: false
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
