# Roadmap — lista de tarefas do Salvaí

Melhorias planejadas, em ordem de prioridade. Cada item nasce primeiro
neste repositório (fonte única do front-end) e depois é aplicado aos
espaços instalados, preservando dados e marcações. Ao concluir um item,
mova-o para "Concluído" com a versão em que saiu.

## A fazer

1. **Licença do projeto** — definir a licença do repositório (decisão do
   dono do projeto) e adicionar o arquivo `LICENSE`.
2. **Teste de instalação do zero** — simular uma pessoa instalando o
   Salvaí pela primeira vez, seguindo só o README e o prompt de
   instalação, e corrigir o que travar.

## Em andamento

- **Completar listas simples que ficaram vazias por rate limit** — numa
  instalação real, a coleta de itens de algumas categorias foi
  interrompida por 429; as listas mostram contagem real e aviso honesto.
  Desde a 1.6.0, a tarefa diária sincroniza esses itens não listados
  aos poucos, com a cota que sobrar do teto de 30 posts/dia, uma
  coleção por vez (ver `OPERACAO.md`), sem inventar descrições.

## Concluído

- **1.9.0** — Música vira categoria especial estilo Spotify: card em
  largura total na tela inicial (Filmes e séries, Música, Receitas),
  lista de faixas com capa/título/artista/duração confirmada e
  coração de favorita persistente (filtro de favoritas), player em
  tela cheia no celular com embed oficial (Spotify ou YouTube, o que
  estiver confirmado) + abrir fora, letra em trecho inicial curto +
  link para a fonte (Genius/Letras.mus.br; nunca letra completa de
  fonte não licenciada, salvo embed oficial permitido), faixa a
  identificar honesta, posts da mesma música agrupados em fontes,
  busca global por música/artista, schema de faixa e enriquecimento
  de música no botão/diária/instalação (identificação confirmada,
  capa, duração, player, letra; nunca inventar correspondência).
  Atualização migra a categoria Música comum e seus itens simples
  para faixas a identificar, preservando dados e marcações.
- **1.8.0** — Classificação do Rotten Tomatoes na ficha (🍅 crítica,
  🍿 público, com link e escopo em séries) e Tomatometer compacto no
  hero, só com correspondência confirmada e nota publicada;
  enriquecimento do botão/diária/instalação busca e refresca as
  notas junto com as do IMDb.
- **1.7.0** — Filtro por plataforma entregue: chips roláveis estilo
  Netflix no catálogo (Todos, Filmes, Séries, Não vistos, Vistos +
  plataformas de assinatura presentes nos dados, combinados com AND)
  e hero com sinopse curta, nota IMDb, ano e tipo quando confirmados
  (campo `sinopse` no schema, preenchido pelo enriquecimento do
  botão/diária). (O "o que assistir hoje" já tinha saído na 1.5.2:
  destaque do hero sorteado entre os não vistos a cada abertura.)
- **1.6.0** — Tarefa diária com sincronização gradual do backlog: novos
  primeiro (até 20/dia) e a cota que sobrar (teto total de 30 posts/dia)
  para salvos sem coleção e itens de categorias não listados; parar em
  429 sem retry e retomar no dia seguinte sem duplicar; botão continua
  para acelerar, nunca em paralelo com a diária.
- **1.5.0** — Cards de categoria sólidos sem gradientes (especiais em
  largura total com ícone à esquerda; comuns sem ícone), card de filme
  limpo (capa, título, ano, estrela+nota no canto), faixa de
  classificação só na tela inicial, botão voltar do aparelho fechando a
  camada atual (histórico interno), pôster da ficha expansível ao
  arrastar para baixo e trailer oficial (`trailer_url`) na ficha.

- **1.4.0** — Barra de ferramentas flutuante (três pontinhos → casinha +
  pesquisa global em todas as categorias), capas com pôster do IMDb
  (`poster_url`) e ficha de detalhes de filme/série e receita em tela cheia no
  celular (sem bordas de modal), botão de fechar fixo no canto superior
  esquerdo e rolagem vertical funcionando no toque.

- **1.3.x** — Limites do Instagram documentados (`OPERACAO.md`), tarefa
  diária obrigatória na instalação em horário escolhido pela pessoa,
  botão "Classificar próximos 50" especificado por completo, pesquisa
  sobre o limite (API oficial × acesso usado pelo projeto).
- **1.2.0** — Tela inicial de categorias: Filmes e séries e Receitas em
  destaque com visualização refinada; demais categorias em lista simples
  clicável; coleções preexistentes com selo "Coleção sua".
- **1.1.0** — Implementação de referência completa do dashboard (hero,
  fileiras de pôsteres, busca/filtros, modais IMDb/onde assistir,
  receitas, progresso, botão de classificação).
- **1.0.0** — Primeira versão: especificação, prompts de
  instalação/atualização e schemas.
