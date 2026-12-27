# Changelog

Todas as mudanças relevantes do modelo "Salvaí" são registradas
aqui. Quem já instalou usa este arquivo (com o prompt em
[`prompts/atualizar.md`](prompts/atualizar.md)) para atualizar o espaço sem
perder dados nem marcações.

O formato segue, de forma simplificada, o
[Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/) e o versionamento
semântico (`MAIOR.MENOR.CORREÇÃO`):

- **MAIOR**: mudança que exige migração de dados ou de comportamento.
- **MENOR**: funcionalidade nova compatível com os dados existentes.
- **CORREÇÃO**: ajuste pequeno de visual, texto ou regra.

## [1.9.0] - 2026-12-26

### Adicionado

- **Música vira categoria especial, com interface estilo Spotify.**
  Na tela inicial, Música entra no grupo das especiais — card de
  largura total, um por linha, ícone grande à esquerda e título à
  direita (ordem: Filmes e séries, Música, Receitas) — e abre uma
  área própria em fundo escuro com acento verde: **lista de faixas**
  com capa (oficial confirmada ou arte tipográfica gerada), título,
  artista e **duração quando confirmada**, chips "Todas" /
  "♥ Favoritas", busca instantânea por música/artista e **coração de
  favorita persistente** em cada faixa identificada (marcação da
  pessoa, como "visto"/"já fiz"; alternar dentro do player não
  reconstrói a tela, para não interromper o embed tocando).
- **Player da faixa em tela cheia no celular** (mesma ficha das
  outras áreas: voltar por camadas, fechar fixo no canto superior
  esquerdo): capa grande, título/artista, álbum/ano/duração quando
  confirmados, **player embutido oficial** — **Spotify embed ou
  YouTube oficial**, conforme o que estiver confirmado para aquela
  faixa (música + artista + versão compatíveis) — atrás de fachada
  "Ouvir agora" (nada carrega nem toca sem toque), sem fullscreen no
  embed (mesma regra do trailer) e com botão **"Abrir no
  Spotify/YouTube"** para abrir fora. URL oficial não incorporável
  vira botão visual para nova aba; sem player confirmado, estado
  honesto com botões de busca rotulados como busca.
- **Letra no player, com direitos respeitados.** Fonte de letras
  (Genius/Letras.mus.br) com link, mas **sem reproduzir a letra
  completa de fonte não licenciada**: guarda-se e mostra-se só um
  **trecho inicial curto** (teto de 300 caracteres no esquema e na
  exibição) com crédito e botão **"Ver letra completa"** na fonte —
  salvo **embed oficial permitido pela própria fonte**, mostrado no
  lugar do trecho (só de host da fonte). Sem letra confirmada,
  estado honesto com link de busca na fonte. Decisão documentada no
  `SPEC.md` seção 5.
- **Faixa a identificar honesta e agrupamento por faixa.** Sem
  identificação confirmada, a faixa é item simples na lista
  (descrição provisória fiel do post, selo "Música a identificar",
  link do post salvo), sem artista/capa/duração/player/letra/coração
  inventados. Posts da mesma música agrupam numa faixa só, com as
  fontes em **"Posts que eu salvei"**, como filmes e receitas. A
  **busca global** passa a achar músicas e artistas (resultado abre o
  player por cima da busca; faixa a identificar abre o post).
- **Schema novo de faixa** (`schema/faixa.schema.json`):
  identificação confirmada, álbum/ano, capa, duração em segundos,
  player (serviço + URL oficial), letra (fonte + URL + trecho curto
  ou embed permitido), favorita com data, fontes agrupadas e
  observações (ex.: versão ao vivo/cover sem player correspondente).
  `categoria.schema.json` ganha a área `musica`; o estado vazio de
  exemplo ganha `faixas: []`.
- **Enriquecimento de música na classificação futura.** Instalação,
  botão "Classificar próximos 50" e tarefa diária passam a, para
  posts de música: identificar música/artista só com confirmação a
  partir do post, preencher capa, duração, álbum/ano, player oficial
  e letra (trecho + link) somente quando confirmados para aquela
  gravação, agrupar por faixa preservando a favorita e **nunca
  inventar correspondência** — inclusive de versão (cover/ao
  vivo/remix sem player daquela interpretação fica sem player). A
  diária também completa aos poucos identificação/capa/duração/
  player/letra que faltarem nas faixas existentes, dentro dos tetos
  de sempre (`SPEC.md` seções 5, 7 e 9; `OPERACAO.md` e prompts
  alinhados). A seção de música do `SPEC.md` é a nova seção 5; as
  seções seguintes foram renumeradas (progresso/botão 6,
  classificação 7, dados 8, diária 9, instalação/atualização 10).
- Demo da referência com faixas fictícias rotuladas "(exemplo)"
  cobrindo player Spotify, player YouTube, letra com trecho fictício,
  faixa sem player/letra confirmados, faixa a identificar, favorita
  e fontes agrupadas — URLs apontando para example.com ou para a raiz
  do serviço, sem atribuir gravação real a música fictícia.

**Para quem já instalou:** atualizar preserva todos os dados e
marcações. O registro da categoria Música do projeto migra de comum
para especial (nome e contagem preservados) e os itens simples que
ela já tinha viram **faixas a identificar** (título provisório, autor
e descrição preservados como fonte, link do post como chave, sem
inventar música/artista); identificação e enriquecimento acontecem
depois, pelo botão e pela tarefa diária, dentro dos tetos. Coleção
preexistente chamada Música continua da pessoa, só leitura, sem se
fundir com a especial. A tarefa diária existente não duplica: só o
texto é alinhado ao modelo novo (enriquecimento de música), sem
mudar o horário escolhido.

## [1.8.0] - 2026-12-26

### Adicionado

- **Classificação do Rotten Tomatoes nos filmes e séries.** Novo
  campo `rotten_tomatoes`: Tomatometer da crítica (%) e, quando
  publicada, nota do público (%), com link para a página do título
  e o escopo da nota em séries (série ou temporada específica, sem
  misturar). Só entra com correspondência confirmada (título + ano)
  e nota publicada — título a confirmar e lançamento sem crítica
  suficiente ficam sem o campo, nunca inventado. Exibição: na ficha,
  junto do selo IMDb (🍅 crítica, 🍿 público, com link); no hero, só
  o Tomatometer compacto ao lado da nota do IMDb; no card, nada muda
  (só a estrela). O enriquecimento do botão "Classificar próximos
  50", da instalação e da tarefa diária passa a buscar também o
  Rotten Tomatoes, e a diária refresca as notas junto com as do IMDb.

## [1.7.1] - 2026-12-26

### Corrigido

- **Chips de plataforma fundem variantes da mesma plataforma.** As
  fontes de "onde assistir" gravam variantes — plano com anúncios ou
  canal dentro de outra loja — e cada uma virava um chip de filtro
  separado ("Netflix" × "Netflix Standard with Ads", "Apple TV" ×
  "Apple TV Amazon Channel", "HBO Max" × "HBO Max Amazon Channel").
  Agora chip, filtro e exibição resumida usam o **nome normalizado**
  da plataforma: só caem os sufixos conhecidos **" Amazon Prime
  Video Channel"**, **" Prime Video Channel"**, **" Amazon
  Channel"**, **" Apple TV Channel"**, **" Standard with Ads"**,
  **" Basic with Ads"** e **" with Ads"** (nessa ordem, repetindo
  até não sobrar nenhum, sem diferenciar maiúsculas; regra completa
  no `SPEC.md` seção 3). É conservador: plataformas realmente
  distintas não se fundem — "Prime Video" continua "Prime Video",
  "Claro tv+" continua "Claro tv+" e "Apple TV Store"
  (aluguel/compra) não vira "Apple TV" (assinatura), com os grupos
  assinatura/aluguel/compra/"em breve" seguindo separados. Na
  ficha, variantes repetidas no mesmo título viram um chip só por
  grupo, com o nome original gravado acessível no detalhe do chip.
  A demo da referência ganhou variantes fictícias rotuladas
  ("Beta Stream Exemplo Standard with Ads" / "… Amazon Channel")
  demonstrando a fusão.
- **Enriquecimento grava nome já normalizado.** A classificação pelo
  botão "Classificar próximos 50", a tarefa diária e a instalação
  passam a gravar os nomes de plataforma de "onde assistir" já
  normalizados pela mesma regra (e deduplicados por grupo no mesmo
  título), em vez de depender só da normalização na exibição
  (`SPEC.md`, `OPERACAO.md` e prompts alinhados).

**Para quem já instalou:** atualizar não muda dados nem marcações e
não exige migração — títulos já gravados com variante passam a cair
no chip da plataforma-base; os nomes gravados vão sendo normalizados
aos poucos pelo enriquecimento (botão/diária).

## [1.7.0] - 2026-12-26

### Adicionado

- **Filtros do catálogo estilo Netflix, com filtro por plataforma.**
  Os chips de Filmes e séries viram uma **fileira única de pílulas
  lado a lado, rolável na horizontal**, discretas sobre o escuro com
  a selecionada em destaque: **Todos, Filmes, Séries, Não vistos,
  Vistos e um chip por plataforma de assinatura presente nos
  dados** (só assinatura — aluguel, compra e "em breve" não viram
  chip; plataforma sem nenhum título não aparece). São três
  dimensões independentes combinadas com **AND** (tipo + estado +
  plataforma; ex.: Filmes + Não vistos + Netflix), escolha única
  dentro de cada dimensão, tocar no chip ativo desliga aquela
  dimensão e "Todos" limpa as três (a busca digitada continua).
  Filtrar/buscar troca a vitrine pelo modo grade, com estado vazio
  honesto nomeando a combinação ativa. Entrega o item "filtro por
  plataforma" do `ROADMAP.md`.
- **Hero com sinopse e metadados**: o destaque mostra, sob o título,
  **nota do IMDb com estrela, ano e tipo** (só os que existirem) e a
  **sinopse curta** quando confirmada — sem onde assistir, sem
  textos removidos ("Dos seus salvos" etc.) e sem nenhum botão além
  do ⓘ existente. Sem sinopse confirmada, mostra só o que existe;
  título a confirmar não ganha nota, ano, tipo nem sinopse.
- **Campo `sinopse` (sinopse curta) no schema de filme/série**: 1 a
  3 frases do título confirmado, parte do **enriquecimento** — a
  classificação pelo botão e a tarefa diária preenchem a sinopse de
  títulos novos e dos existentes que ainda não têm, de fonte
  confiável do título e ano exatos, nunca inventada (`SPEC.md`
  seções 2, 3, 6 e 8; `OPERACAO.md` e prompts alinhados). Demo da
  referência com sinopses fictícias rotuladas e plataformas de
  assinatura fictícias variadas, para os chips aparecerem.

**Para quem já instalou:** atualizar não muda dados nem marcações;
títulos existentes ganham sinopse curta aos poucos pelo
enriquecimento (botão/diária), e os chips de plataforma nascem das
plataformas de assinatura já confirmadas no catálogo.

## [1.6.0] - 2026-12-26

### Alterado

- **Tarefa diária passa a sincronizar gradualmente o backlog.** A regra
  anterior — "a diária não ataca o backlog, só classifica os salvos
  novos" — está **substituída**. Agora, todo dia, a tarefa: **(1)**
  classifica primeiro os **salvos novos** do dia (prioridade 1, teto de
  **20 novos/dia**; excedente continua prioridade no dia seguinte);
  **(2)** usa a **cota que sobrar** para sincronizar aos poucos o que
  falta — **backlog de salvos ainda sem coleção** (mais recentes
  primeiro) e, depois, **itens de categorias ainda não listados** (uma
  coleção por vez, sem reler itens conhecidos). **Teto diário total
  conservador: até 30 posts/dia** somando novos + backlog (ex.: 0 novos
  = até 30 de backlog; 20 novos = até 10 de backlog); cada post
  inspecionado/coletado conta 1. Em **429, para imediatamente, sem
  retry**, registra o progresso parcial item a item e retoma no dia
  seguinte **sem duplicar** (link do post = chave de deduplicação). O
  botão **"Classificar próximos 50"** continua como caminho manual para
  acelerar o backlog e **nunca roda em paralelo com a diária** (nem a
  diária durante uma leva: nesse dia ela pula a classificação e retoma
  no seguinte). Regra aplicada de forma consistente em `OPERACAO.md`
  (orçamentos e seção da diária), `prompts/tarefa-diaria.md`
  (texto-modelo completo), `SPEC.md`, prompts de instalação/atualização,
  `README.md`, `reference/` (comentários do `adapter` e texto do rodapé)
  e `ROADMAP.md`. **Para quem já instalou:** atualizar não muda dados
  nem marcações; basta alinhar o texto da tarefa diária existente ao
  novo modelo (sem duplicar a tarefa nem mudar o horário escolhido) —
  o prompt de atualização já pede essa conferência.

## [1.5.2] - 2026-12-26

### Corrigido

- **Fullscreen do trailer travava a ficha**: clicar no fullscreen do
  player do YouTube embutido congelava o vídeo, nada acontecia e, ao
  voltar, a ficha do filme fechava (era preciso reabrir pela lista).
  O embed dentro do espaço não suporta fullscreen de forma confiável,
  então o botão some do player (`fs=0`, sem `allowfullscreen`) e a
  tela cheia passa a ser o **botão próprio em destaque**
  **"⛶ Assistir em tela cheia no YouTube"**, que abre o trailer
  oficial fora, onde o fullscreen funciona. O player embutido segue
  em largura total 16:9 com play/pause/volume clicáveis, e voltar
  durante/depois do trailer não fecha a ficha.
- **Hero do catálogo limpo**: saem o botão de voltar às categorias
  (casinha flutuante e voltar do aparelho já fazem isso), "Ver no
  Instagram", "Marcar como visto", o selo "Dos seus salvos", o
  "salvo de…" e o onde assistir. Fica **imagem, título e um
  botãozinho de detalhes ao lado do título**; marcar como visto e
  onde assistir continuam na ficha. Mesmo critério em Receitas
  (sem voltar no cabeçalho, subtítulo sem "dos seus salvos").

### Adicionado

- **"O que assistir hoje"**: o filme/série em destaque do hero é
  **sorteado a cada abertura da categoria entre os ainda não
  vistos** (todos vistos, qualquer um).

## [1.5.1] - 2026-12-26

### Corrigido

- **Pôster expansível deslocado para a direita**: ao expandir, a altura
  inline combinada com a proporção 16/9 do topo da ficha fazia o
  navegador derivar uma largura maior que a tela, jogando a imagem
  para a direita com overflow horizontal. A largura do topo fica
  travada em 100%, a proporção é desligada durante o arrasto/expansão
  e a imagem expandida fica centralizada (`object-position: center`),
  em largura total, sem corte e sem rolagem lateral. Gesto,
  transição e recolher ao tocar/rolar seguem como na 1.5.0.
- **Trailer em largura total**: fachada e iframe ocupam toda a largura
  da ficha em 16:9 (antes o player ficava pequeno, com controles
  inclicáveis), com `allowfullscreen` + `playsinline` e botão de
  reserva claro **"▶ Assistir no YouTube"** para quando o fullscreen do
  embed travar dentro do espaço.
- **Remover/editar sem diálogo feio**: a confirmação de remoção vira
  **modal próprio no padrão do app** (título, nome do item, Cancelar /
  Remover em vermelho) e **editar título** abre modal caprichado no
  mesmo padrão — nada de `confirm()` nativo ou texto solto.

### Adicionado

- **"Posts que eu salvei"** (fontes): sai o botão "Ver no Instagram" da
  ficha; abaixo do trailer (receita: ao fim da ficha) entra a seção
  listando **todos os posts/reels salvos que originaram o
  título/receita**, com autor e descrição curta quando conhecidos.
  Novo campo **`fontes`** nos schemas de filme/série e receita
  (`url` + `autor` + `descricao`, deduplicado pelo link; sem lista,
  vale a única fonte conhecida). **Classificação (botão e diária)
  agrupa por título/receita**: post novo do mesmo filme/receita entra
  nas `fontes` da ficha existente em vez de duplicá-la.

## [1.5.0] - 2026-12-25

### Adicionado

- **Trailer oficial na ficha** (`trailer_url` no schema; `trailerUrl` na
  referência): quando confirmado para o título e ano exatos, a ficha
  mostra um playerzinho 16/9 — fachada com play que carrega o embed
  oficial (YouTube/Vimeo) ao tocar, ou botão visual de player abrindo
  em nova aba quando a URL não é incorporável, sempre com link de
  reserva. Enriquecimento (classificação, tarefa diária, instalação)
  passa a preencher `trailer_url` de títulos novos quando confirmado —
  nunca inventado, nunca de outro título. Campo opcional também no
  formulário manual de título.
- **Pôster/foto da ficha expansível**: ao abrir, a imagem aparece
  reduzida/recortada como antes; arrastar para baixo a partir do topo
  da ficha (gesto tipo pull-to-refresh) expande até mostrar a imagem
  inteira, sem corte, com transição. Tocar na expandida ou rolar a
  ficha volta ao reduzido; tocar na reduzida também expande (atalho no
  desktop). Comportamento completo no `SPEC.md` seção 2.

### Alterado

- **Cards de categoria sem gradientes coloridos**: fundo sólido escuro
  elegante. Hierarquia nova na tela inicial — **especiais** (Filmes e
  séries, Receitas) um por linha, largura total, ícone grande à
  esquerda, título à direita do ícone, contagem e botão "i";
  **comuns/preexistentes** abaixo, sem ícone, cards simples sólidos com
  título/contagem/"i" e selo "Coleção sua" discreto.
- **Card de filme/série limpo**: saem os três botões sobre o card, o
  selo IMDb e os nomes das plataformas embaixo. Fica capa, título, ano
  (se houver) e **estrela + nota no canto superior direito**. Com capa
  oficial, só a capa (sem arte tipográfica por cima). Plataformas, nota
  completa com link do IMDb e ações (visto, editar etc.) continuam
  dentro da ficha; marcar visto segue pela ficha (e pelo hero).
- **Faixa de classificação só na tela inicial**: o botão "Classificar
  próximos 50", o progresso e o status aparecem somente na tela
  inicial de categorias — dentro de categoria (catálogo, receitas,
  lista simples) e na ficha, não aparecem mais (`SPEC.md` seção 5 e
  `OPERACAO.md` seção 5 atualizados).

### Corrigido

- **Botão voltar do celular fecha a camada atual**, não o espaço:
  histórico interno empilha categoria, menu, busca global e ficha
  (`pushState`); o voltar fecha na ordem ficha > busca > menu >
  categoria > início, e só sai quando não há camada aberta. Fechar
  pelo botão (✕, Escape, casinha, logo) passa pelo mesmo caminho, sem
  duplicar entradas. Vale para ficha de filme e de receita.

## [1.4.0] - 2026-12-25

### Alterado

- **Ficha de detalhes em tela cheia no celular**: ao abrir um filme/série
  ou receita, nada de modal menor que a tela — a ficha ocupa a tela toda,
  sem bordas nem margens. No desktop segue como painel amplo centralizado.
- **Botão de fechar no canto superior esquerdo**, fixo e visível durante a
  rolagem (o canto direito fica atrás do miniplayer do modo conversa do
  Muse).
- **Categorias em cards uniformes na tela inicial**: sai a área especial
  separada no topo; todas as categorias viram cards iguais com ícone, arte
  em gradiente, título e contagem. A descrição sai do card e aparece ao
  tocar no botãozinho de informação ("i"), sem navegar.
- **Header só com a marca SALVAÍ**: saem as abas "Filmes e séries"/"Receitas"
  do topo (redundantes com os cards da tela inicial) e não há botão de
  configurações. A navegação fica numa barra de ferramentas flutuante:
  três pontinhos no canto inferior direito abrem bolinhas de casinha (volta
  às categorias) e pesquisa global.
- **Pesquisa global**: procura em filmes/séries, receitas e itens das
  listas simples por título, descrição e autor, com resultados clicáveis.
- **Capas com pôster do IMDb** (`poster_url`): a imagem oficial do título
  confirmado aparece nas capas do catálogo e na ficha; sem confirmação,
  placeholder tipográfico.
- **Rolagem da ficha corrigida**: o contêiner da ficha rola no toque
  (`overflow-y` próprio, `touch-action: pan-y`, altura `100dvh`), sem a
  página travar ao ver um título.

## [1.3.2] - 2026-12-25

### Adicionado

- **`ROADMAP.md`**: lista de tarefas do projeto em ordem de prioridade —
  busca global na tela inicial, filtro por plataforma e "o que assistir
  hoje", licença do projeto e teste de instalação do zero; com o que já
  foi concluído por versão.

## [1.3.1] - 2026-12-25

### Adicionado

- **Pesquisa sobre o limite do Instagram no `OPERACAO.md`**: a API
  oficial (contas profissionais) tem limite publicado pela Meta
  (4.800 × impressões/24h; 200 × usuários/hora em Business Discovery e
  Hashtag Search), mas esse não é o acesso que o Salvaí usa — para
  salvos/coleções da conta pessoal não há número público, o limite é
  dinâmico e aparece como 429, com teto prático de algumas dezenas de
  chamadas individuais por sessão pesada, como observado. O orçamento
  conservador do projeto segue valendo.

## [1.3.0] - 2026-12-25

### Adicionado

- **`OPERACAO.md`**: documento de operação para a IA que instala/atualiza
  o Salvaí, registrando os limites de requisição do Instagram observados
  na prática (429 após algumas dezenas de chamadas individuais numa
  sessão com muita leitura — sem inventar número oficial), o orçamento
  prático por operação (instalação/primeira leva, coleta de categorias,
  botão, tarefa diária), reutilização de resultados, uma coleção por
  vez, progresso parcial gravado item a item e o que fazer em 429/erro:
  parar tudo sem retry, salvar e reportar o parcial, retomar em outra
  sessão sem duplicar nem reler.
- **Tarefa agendada diária como parte obrigatória da instalação**: o
  prompt de instalação manda perguntar o horário preferido da pessoa
  (padrão sugerido de manhã) e criar a tarefa diária nesse horário e
  fuso, com o texto-modelo completo em `prompts/tarefa-diaria.md`. A
  tarefa lê os salvos **novos desde a última verificação**, classifica
  só esses novos, atualiza o dashboard e refresca IMDb/onde assistir,
  respeitando os limites — **sem atacar o backlog antigo**, que continua
  só pelo botão. O prompt de atualização garante a tarefa em instalações
  antigas (cria perguntando o horário) sem duplicar quem já tem.
- **Especificação completa do botão "Classificar próximos 50"** no
  `OPERACAO.md` (onde fica, rótulos, estados
  pronto/classificando/concluído/erro/limite com parcial honesto, o que
  dispara em segundo plano, deduplicação e interação com o limite), e a
  referência (`reference/app.js`/`styles.css`) ganhou os estados de erro
  e limite com status de alerta.
- Esquemas: `instalacao.schema.json` ganhou `tarefa_diaria`
  (horário/fuso/criada_em) e `progresso.schema.json` ganhou
  `estado_classificacao`, `mensagem_status`,
  `classificados_ultima_leva` e `ultima_verificacao_novos_em`.

### Alterado

- A rotina diária deixa de ser só "atualização sem classificar": ela
  classifica os salvos novos do dia (autorização dada na instalação, ao
  escolher o horário). Backlog antigo continua exigindo o botão ou
  pedido explícito.

## [1.2.0] - 2026-12-25

### Adicionado

- **Tela inicial de categorias**: ao abrir, o dashboard mostra todas as
  categorias classificadas dos salvos em vez de cair direto no catálogo.
  As categorias especiais (Filmes e séries, Receitas) ficam em destaque e
  levam às áreas refinadas atuais; as categorias comuns (Música, Humor e
  memes, Esporte e treino etc.) aparecem em grade com nome e quantidade e
  abrem uma **lista simples** de itens (título curto + breve descrição +
  autor/tipo, clique abre o post/vídeo original). Coleções que a pessoa já
  tinha aparecem como categorias **preexistentes**, marcadas como dela
  (selo "Coleção sua"), só leitura. Dá para voltar à tela inicial de
  qualquer categoria (botão "← Categorias", aba "Início" ou logo), e o
  progresso de classificação com o botão "Classificar próximos 50" fica
  acessível logo na tela inicial. Descrição de item simples é resumo fiel
  da fonte, nunca inventado.
- Novo esquema `schema/categoria.schema.json` (nome, tipo
  especial/comum/preexistente, área, descrição, contagem e itens simples
  com título/descrição/url/autor/tipo) e `categorias: []` em
  `schema/exemplos-vazios.json`.
- Dados de demonstração fictícios das categorias em
  `reference/demo-data.js` (itens rotulados como exemplo, sem nenhum dado
  pessoal).

### Alterado

- `README.md` e `SPEC.md` documentam a **fonte única do front-end**: este
  repositório é a fonte da verdade e `reference/` é a implementação
  canônica; cada espaço instalado — inclusive o de quem mantém o projeto —
  é apenas a instância com dados/persistência que reproduz `reference/`
  fielmente, sem redesenhar. Toda melhoria visual/comportamental nasce
  primeiro no repositório, em nova versão, e depois é aplicada aos espaços
  pela atualização.
- Prompts de instalação/atualização incluem a tela inicial e a coleta das
  categorias comuns/preexistentes (nome, contagem, itens simples com link)
  a partir das coleções já classificadas, preservando dados e marcações e
  sem reclassificar nem mover posts.

Quem atualizar de uma versão anterior: a atualização coleta as categorias
das coleções que já existem (só leitura) para montar a tela inicial;
nenhum dado ou marcação é perdido e nenhum salvo é reclassificado.

## [1.1.0] - 2026-12-25

### Alterado

- `reference/` deixou de ser uma página visual simples e virou uma
  **implementação de referência fiel e completa do front-end**
  (`index.html`, `styles.css`, `app.js`, `demo-data.js`): barra fixa com
  busca instantânea e atualizar, hero cinematográfico com arte tipográfica
  gerada e tracinhos de destaque, faixa de classificação com todos os
  textos de estado, chips de filtro (estado + tipo), fileiras de pôsteres
  com ações rápidas e selo IMDb, modo grade na busca/filtro, modais de
  título e receita (onde assistir agrupado, baixa confiança sem ficha,
  edição, remoção com confirmação), receitas serifadas douradas com
  ingredientes marcáveis, adição manual, estados de carregamento/erro/vazio
  e dados de demonstração fictícios rotulados como exemplo.
- `README.md`, `SPEC.md` e os prompts de instalação/atualização agora
  deixam explícito que o repositório é o modelo distribuível recriado
  fielmente (não o código interno do espaço de ninguém, sem dados
  pessoais) e que quem instala deve **reutilizar a implementação de
  referência como base**, ligando-a à persistência/ações do espaço, sem
  redesenhar do zero.

## [1.0.0] - 2026-12-25

Primeira versão distribuível do modelo.

### Adicionado

- Especificação completa do dashboard (`SPEC.md`): visual estilo streaming,
  catálogo de filmes/séries, área de receitas, progresso e regras de
  classificação dos salvos em coleções.
- Catálogo com marcar como visto persistente, busca e filtros, nota/link do
  IMDb e onde assistir no Brasil (assinatura/aluguel/compra) somente quando
  confirmado; título não confirmado fica como "a confirmar", sem ficha.
- Receitas com ingredientes e modo de preparo extraídos da fonte, sem
  inventar, e marcar "já fiz" persistente.
- Botão "Classificar próximos 50" para classificar salvos ainda sem coleção
  em levas de 50, com relato de classificações de baixa confiança.
- Rotina de atualização diária (traz o já classificado e refresca
  IMDb/onde assistir, sem classificar salvos novos sozinha).
- Prompts prontos de instalação (`prompts/instalar.md`) e de atualização
  preservando dados e marcações (`prompts/atualizar.md`).
- Esquemas de dados vazios em `schema/` (filme/série, receita, progresso e
  versão instalada).
- Referência visual portátil do dashboard vazio em `reference/`.
