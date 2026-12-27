# Especificação — Salvaí

Esta é a especificação completa do dashboard. Quem instala usa este documento
(como descrito em [`prompts/instalar.md`](prompts/instalar.md)) para o Muse
da pessoa criar um espaço equivalente, com os dados dela. Quem atualiza usa
[`prompts/atualizar.md`](prompts/atualizar.md) e o
[`CHANGELOG.md`](CHANGELOG.md).

Versão desta especificação: ver [`VERSION`](VERSION). Limites de
requisição do Instagram, orçamento por operação, o que fazer em erro de
limite, tarefa agendada diária e a especificação completa do botão de
classificação estão em [`OPERACAO.md`](OPERACAO.md) — leitura obrigatória
antes de qualquer leitura ou escrita no Instagram da pessoa.

## 1. Visão geral

Ao abrir, o espaço "Salvaí" mostra uma **tela inicial de categorias** com
todas as categorias classificadas dos salvos do Instagram da pessoa — não
cai direto no catálogo. São três tipos de categoria:

1. **Especiais** — **Filmes e séries** (catálogo estilo streaming),
   **Música** (área estilo Spotify, para ouvir a faixa e acompanhar a
   letra) e **Receitas** (área estilo site de receitas), nesta ordem.
   Na tela inicial, cada uma ocupa um **card de largura total, um por
   linha, com ícone grande à esquerda** e título à direita do ícone, e
   leva às áreas refinadas descritas nas seções 3, 4 e 5.
2. **Comuns** — as demais categorias da classificação (Humor e
   memes, Esporte e treino etc.). Aparecem abaixo das especiais, em
   **cards simples e sólidos, sem ícone**, com nome e quantidade de
   salvos, e abrem uma **lista simples** de itens:
   título curto + breve descrição do vídeo/post + autor/tipo, com clique
   abrindo o post/vídeo original no Instagram.
3. **Preexistentes** — coleções que a pessoa já tinha no Instagram antes do
   projeto. Também aparecem na tela inicial, **marcadas como dela** (ex.:
   selo "Coleção sua"), com a mesma lista simples, e **nunca são
   alteradas** pelo projeto.

De qualquer categoria dá para **voltar à tela inicial** (botão "←
Categorias", casinha da barra flutuante ou logo). O **botão voltar do
aparelho** fecha a camada atual — ficha/player, depois busca global,
depois menu, depois categoria, até a tela inicial — e só sai do espaço
quando não há camada aberta (histórico interno, seção 2). A tela
inicial também mostra o **progresso da classificação** dos salvos
(quantos já foram classificados de quantos no total) e o botão
**"Classificar próximos 50"** — **somente nela**: dentro de categoria
e na ficha/player, a faixa de classificação não aparece.

Os salvos também são organizados em **coleções no próprio Instagram** (ver
seção 7). O dashboard é a vitrine; as coleções são a organização de origem.

### Fonte única do front-end

**Este repositório é a fonte da verdade do front-end do Salvaí**, e
[`reference/`](reference/) é a **implementação canônica** (visual e
comportamento). Cada espaço instalado no Muse de uma pessoa — inclusive o
espaço de quem mantém este repositório — é apenas a **instância** desse
modelo: guarda os dados e a persistência daquela pessoa e **reproduz
`reference/` fielmente, sem redesenhar**. Toda melhoria visual ou
comportamental **nasce primeiro neste repositório**, como uma nova versão
(`VERSION` + `CHANGELOG.md`), e só depois é aplicada aos espaços
instalados pelo fluxo de atualização (seção 10) — nunca o contrário, e
nunca como ajuste solto dentro de um espaço só.

## 2. Visual

Implementação de referência: [`reference/`](reference/) (`index.html`,
`styles.css`, `app.js`, `demo-data.js` com dados fictícios rotulados como
exemplo). Ela reproduz fielmente o visual e o comportamento do dashboard e
deve ser **reutilizada como base** por quem instala — adaptando só o
necessário à plataforma do espaço e ligando-a à persistência/ações reais —
**sem redesenhar nem reinterpretar o produto do zero**. O visual é:

- **Escuro e cinematográfico**, como um produto de streaming de verdade:
  fundo preto, contraste alto, nada de cara de template genérico.
- **Logo "SALVAÍ"** em vermelho, no topo, como marca do produto; clicar
  nela volta à tela inicial de categorias.
- **Barra superior fixa** translúcida sobre o hero (solidifica ao rolar e
  nas telas sem hero): só a logo SALVAÍ, busca instantânea nas áreas
  especiais (lupa que abre o campo; não aparece na tela inicial nem nas
  categorias comuns) e botão de atualizar das coleções classificadas.
  Sem abas de área e sem botão de configurações.
- **Tela inicial de categorias** (primeira tela ao abrir): selo "DOS SEUS
  SALVOS", título "Categorias", faixa de classificação com progresso e
  botão "Classificar próximos 50" (**só nesta tela**), as três
  **categorias especiais uma por linha, em largura total** (Filmes e
  séries, Música e Receitas; fundo sólido
  escuro, ícone grande à esquerda, título à direita do ícone, contagem
  e botão "i") e, abaixo, as **demais categorias em grade de cards
  simples e sólidos, sem ícone** (título, contagem e botão "i"), com as
  **preexistentes marcadas com selo discreto "Coleção sua"**. **Sem
  gradientes coloridos nos cards de categoria** — fundo sólido escuro
  elegante. A descrição de cada categoria não fica exposta: aparece em
  popover ao tocar no botãozinho "i", sem navegar. Categoria comum
  ainda sem itens mostra estado vazio próprio, sem sumir da tela.
- **Lista simples das categorias comuns/preexistentes**: cabeçalho com
  botão "← Categorias", selo do tipo de categoria, nome, descrição e
  quantidade; abaixo, linhas clicáveis com **título curto, breve descrição
  e autor · tipo** (vídeo/post/reel/carrossel) e seta de link externo —
  clicar abre o post/vídeo original no Instagram em nova aba. Se a lista
  mostrar menos itens do que a contagem da categoria, isso é sinalizado
  ("Mostrando X de Y salvos desta categoria").
- **Voltar à tela inicial** a partir de qualquer categoria: casinha da
  barra flutuante, voltar do aparelho e logo. Botão "← Categorias" só
  na lista simples e no modo grade/vazio de filmes e séries — **não**
  no hero do catálogo nem nos cabeçalhos de música e receitas (1.5.2).
- **Hero grande e limpo** (quase tela cheia) no topo da área de
  filmes/séries: **imagem, título, metadados leves (nota do IMDb com
  estrela, Tomatometer do Rotten Tomatoes quando houver, ano e tipo — só os que existirem), sinopse curta quando
  confirmada (limitada a poucas linhas) e um botãozinho de detalhes
  (ⓘ) ao lado do título**. Sem sinopse confirmada, mostra só o que
  existe, sem inventar texto; título a confirmar não ganha nota,
  ano, tipo nem sinopse. Sem voltar, sem selo "Dos seus salvos", sem
  "salvo de…", sem onde assistir, sem "Ver no Instagram", sem
  "Marcar como visto" e sem nenhum outro botão além do ⓘ (onde
  assistir e ações vivem na ficha). O título em destaque é
  **sorteado a cada abertura da categoria entre os ainda não
  vistos** ("o que assistir hoje"; todos vistos, qualquer um).
- **Fileiras horizontais de pôsteres** 2:3 (rolagem lateral com snap, setas
  no desktop), nesta ordem e omitindo as vazias: "Para assistir", "Filmes",
  "Séries", "Já vistos" (um título pode aparecer em mais de uma). O **card
  de filme/série é limpo: capa, título, ano (se houver) e estrela + nota
  no canto superior direito** — sem botões sobre o card, sem selo IMDb e
  sem nomes de plataformas embaixo. Com capa oficial confirmada
  (`poster_url`), o card mostra só a capa; sem capa, a arte é
  **tipográfica e gerada** (paletas escuras, motivos de fundo, grão de
  filme, inicial gigante, nome palavra por linha). Tocar no card abre a
  ficha, onde vivem plataformas, nota completa com link do IMDb, os
  **posts salvos que originaram o título** e as ações (marcar visto,
  editar, remover).
- **Receitas no mesmo tema escuro**, com acento dourado e tipografia
  serifada: título "Receitas", subtítulo com contagens, grade de cartões
  largos com arte tipográfica quente, contagem de ingredientes/passos e
  ações "Ver receita" / "Marcar já fiz". Na ficha da receita: ingredientes marcáveis
  (checkboxes só da sessão, não persistem) e passos numerados dourados.
- **Música estilo Spotify** (1.9.0), no mesmo fundo escuro com acento
  verde: título "Música", subtítulo com contagens (faixas, favoritas,
  a identificar), chips "Todas" / "♥ Favoritas" e **lista de faixas**
  com **capa quadrada** (capa oficial confirmada ou arte tipográfica
  gerada), **título, artista e duração** (só quando confirmada), com
  **coração de favorita** à direita de cada faixa identificada —
  marcação persistente da pessoa, como "visto"/"já fiz". Tocar numa
  faixa abre o **player** (abaixo). **Faixa sem identificação
  confirmada** é item simples honesto na mesma lista: descrição
  provisória fiel do post, selo "Música a identificar", sem artista,
  capa, duração nem coração inventados — tocar abre o post salvo no
  Instagram.
- **Player da faixa**: mesma ficha das outras áreas — **tela cheia no
  celular**, fechar fixo no canto superior esquerdo, voltar do
  aparelho fecha só o player (camadas do histórico) — com **capa
  grande**, título/artista, álbum/ano/duração quando confirmados e
  coração de favorita (alternar o coração **não reconstrói o
  player**, para não matar o embed tocando). O áudio/vídeo é o
  **player embutido oficial** confirmado para a faixa — **Spotify
  embed ou YouTube oficial**, conforme o que estiver confirmado —
  atrás de fachada "Ouvir agora" (nada carrega nem toca sem toque),
  com **botão "Abrir no Spotify/YouTube"** para abrir fora. Sem
  fullscreen no embed (mesma regra do trailer: trava dentro do
  espaço); URL oficial não incorporável vira botão visual que abre
  em nova aba. Sem player confirmado, estado honesto com botões de
  **busca** no Spotify/YouTube, rotulados como busca (busca não é
  correspondência). Abaixo, a **letra**: trecho inicial curto em
  cartão de destaque + **"Ver letra completa" na fonte**
  (Genius/Letras.mus.br), ou o embed oficial quando a fonte permite
  incorporar — **nunca a letra completa reproduzida de fonte não
  licenciada** (decisão e regra completas na seção 5). Sem letra
  confirmada, estado honesto com link de busca na fonte. Ao fim,
  "Posts que eu salvei" e remover do dashboard, como nas outras
  fichas.
- **Busca e filtros**: busca instantânea nas três áreas especiais
  (catálogo casa título, sinopse, conta-fonte e plataformas; música
  casa título, artista, álbum, conta-fonte e autores das fontes;
  receitas casam nome, conta-fonte e ingredientes). No catálogo, os filtros são **chips/pílulas lado a
  lado numa fileira rolável na horizontal**, discretos sobre o escuro
  com o selecionado em destaque, nesta ordem: **"Todos", "Filmes",
  "Séries", "Não vistos", "Vistos" e um chip por plataforma de
  assinatura presente nos dados** (só assinatura — aluguel, compra e
  "em breve" não viram chip; plataforma sem nenhum título não
  aparece; ordem alfabética). São **três dimensões independentes
  combinadas com AND** — tipo (filme/série), estado (não
  vistos/vistos) e plataforma: ex., "Filmes" + "Não vistos" +
  Netflix mostra só filmes não vistos em assinatura na Netflix.
  O chip de plataforma usa o **nome normalizado** (seção 3):
  variantes gravadas da mesma plataforma — "Netflix Standard with
  Ads", "Apple TV Amazon Channel", "HBO Max Amazon Channel" — não
  viram chips separados; fundem no chip da plataforma-base, e o
  filtro encontra também os títulos gravados só com a variante.
  Dentro de cada dimensão a escolha é única e tocar no chip ativo
  desliga aquela dimensão; **"Todos" limpa as três dimensões** (a
  busca digitada continua) e fica ativo quando nada está filtrando.
  Se a plataforma filtrada sumir dos dados, o filtro cai sozinho.
  Buscar ou filtrar troca a vitrine (hero + fileiras) pelo **modo
  grade**, com os chips sempre visíveis, "Limpar filtros" e estado
  vazio honesto nomeando a combinação ativa (ex.: "Nenhum título
  combina Filmes + Não vistos + Netflix…").
- **Ficha de detalhes** de título e receita e **player de faixa**
  (arte larga/capa grande, ações, Escape fecha; no desktop, clique
  fora também). **Remover** pede confirmação em
  **modal próprio no padrão visual do app** — título "Remover do
  dashboard?", nome do item, aviso de que o post continua nos salvos,
  botões **Cancelar / Remover (vermelho)** — nunca `confirm()` nativo nem
  texto solto na ficha. **Editar** título abre **modal próprio** no mesmo
  padrão, com o formulário caprichado (nome, tipo, ano, trailer). No **celular a ficha ocupa a tela toda**, sem bordas
  nem margens de modal — modal menor que a tela não faz sentido no mobile;
  no desktop pode ser um painel amplo centralizado. O botão de fechar fica
  **fixo no canto superior esquerdo**, sempre visível durante a rolagem (o
  canto direito fica atrás do miniplayer do modo conversa do Muse). A
  **rolagem vertical da ficha funciona no toque**, sem travar a página.
  Edição de título dentro da ficha e **adição manual** de título/receita no
  rodapé das duas áreas, com validações e textos da referência.
- **Pôster/foto da ficha expansível**: ao abrir, a imagem aparece
  reduzida/recortada no topo (16/9). **Arrastar para baixo a partir do
  topo da ficha** (gesto tipo pull-to-refresh, com a ficha já no topo da
  rolagem) faz a imagem crescer seguindo o dedo, descortando aos poucos;
  soltar depois do limiar **expande até mostrar a imagem inteira, sem
  corte** (altura da proporção natural, limitada a 85% da tela), com
  transição. **Tocar na imagem expandida ou rolar a ficha volta ao
  reduzido** (ao recolher pela rolagem, a posição do conteúdo é
  compensada para não pular); tocar na imagem reduzida também expande,
  como atalho no desktop. O gesto só captura o toque com a ficha no topo
  e o dedo descendo — a rolagem normal não é afetada. Uma dica discreta
  sobre a imagem indica o gesto. Vale para pôster de filme/série e foto
  de receita, quando houver imagem. **Expandida, a imagem fica
  centralizada em largura total, sem deslocamento lateral nem overflow
  horizontal** (largura travada em 100% e proporção 16/9 desligada
  durante o arrasto/expansão — correção 1.5.1).
- **Trailer na ficha** (filme/série): quando o título tem `trailer_url`
  confirmado, a ficha mostra o player em **largura total 16:9
  responsivo** (fachada e iframe ocupam toda a largura da ficha, nada de
  playerzinho) — fachada com botão de play que carrega o **embed
  oficial** (YouTube/Vimeo) ao tocar, com **controles clicáveis**
  (play/pause/volume) e `playsinline`. **Sem botão de fullscreen no
  embed** (`fs=0` no YouTube, sem `allowfullscreen`): o fullscreen do
  player embutido trava dentro do espaço (vídeo congela e o voltar
  fecha a ficha), então não se oferece controle quebrado. O caminho
  de tela cheia é o **botão próprio em destaque abaixo do player** —
  **"⛶ Assistir em tela cheia no YouTube"** quando é YouTube (abre o
  trailer oficial fora, onde o fullscreen funciona), senão "Abrir
  trailer em nova aba". URL oficial não incorporável vira **botão
  visual de player** que abre o trailer em nova aba. Voltar
  durante/depois do trailer não fecha a ficha indevidamente (camadas
  do histórico íntegras). Sem `trailer_url`, nada de player
  (seção 3).
- **Posts que eu salvei** (fontes): no lugar do antigo botão "Ver no
  Instagram", a ficha tem — **abaixo do trailer** (receita: ao fim da
  ficha; música: abaixo da letra) — a seção **"Posts que eu salvei"**
  listando **todos os posts/reels salvos que originaram aquele
  título/receita/faixa** (podem ser 3, 4, 5 reels do mesmo filme ou
  da mesma música): cada fonte é um item clicável com
  **autor** e **descrição curta** quando conhecidos, abrindo o post no
  Instagram. O modelo guarda a lista em **`fontes`** (`url` + `autor` +
  `descricao`, deduplicada pelo link); sem lista, mostra a única fonte
  conhecida (`post_origem_url`/`contaFonte`). **Nunca inventar fonte.**
- **Botão voltar do aparelho (histórico interno)**: abrir categoria
  (área especial ou lista simples), menu de ferramentas, busca global
  ou ficha (filme, receita ou player de música) **empilha uma camada
  no histórico** (`pushState` com a profundidade da pilha). O voltar
  do celular fecha **só a camada do topo**, na ordem **ficha/player >
  busca > menu > categoria > início**, e só sai do espaço quando não
  há camada aberta. Fechar pelo botão (✕, Escape, casinha, logo, "←
  Categorias") passa pelo mesmo caminho (`history.back()`/`go(-n)` +
  `popstate`), para **nunca duplicar entrada** nem dessincronizar
  interface e pilha; atualizar o conteúdo da ficha aberta (marcar
  visto, salvar edição, favoritar faixa) não empilha camada nova.
  Ficha/player aberto de um resultado da busca global abre **por
  cima** da busca: voltar fecha a ficha/player e revela a busca. Menu aberto +
  toque fora só fecha o menu, sem acionar o que está embaixo. Se a
  plataforma bloquear `pushState`, o fechamento cai para direto na
  interface, sem histórico.
- Estados de carregamento (spinner), erro com "Tentar de novo" e vazios
  caprichados, com os textos da implementação de referência.
- **Header só com a marca SALVAÍ** (sem abas "Filmes"/"Receitas" e sem botão
  de configurações): as áreas especiais são alcançadas pelos cards da tela
  inicial de categorias. A navegação fica numa **barra de ferramentas
  flutuante**: botão de três pontinhos no canto inferior direito (com margem
  para não ficar atrás do miniplayer do modo conversa) que abre um menuzinho
  de bolinhas — **casinha** (volta às categorias, desempilhando as camadas)
  e **pesquisa global** (procura em filmes/séries, músicas — título e
  artista —, receitas e itens das listas simples por título, descrição
  e autor; resultado clicável abre a ficha/player por cima da busca ou
  o post em nova aba). Clicar fora ou escolher
  uma ação fecha o menuzinho. A logo também volta às categorias.
- Responsivo: funciona bem no celular e no computador.

## 3. Área de filmes e séries

Cada título do catálogo guarda (ver [`schema/filme-serie.schema.json`](schema/filme-serie.schema.json)):

- Título e ano (quando confirmados).
- Tipo: filme ou série.
- **Sinopse curta (`sinopse`)**: 1 a 3 frases do título confirmado,
  mostrada no hero (e na ficha). Faz parte do **enriquecimento**:
  a classificação (botão "Classificar próximos 50" e tarefa diária)
  preenche a sinopse de títulos novos e dos existentes que ainda não
  têm, a partir de fonte confiável do título e ano exatos — **nunca
  inventada nem de outro título/ano**. Enquanto não houver sinopse
  confirmada, o campo fica nulo e o hero mostra só título, nota,
  ano e tipo que existirem. Título a confirmar fica sem sinopse.
- **Capa (`poster_url`)**: imagem oficial do título confirmado (pôster do
  IMDb/Amazon media), mostrada nas capas do catálogo e na ficha; sem capa
  confirmada (ex.: título a confirmar), usa o placeholder tipográfico — nunca
  associar imagem de outro título/ano.
- Link para o post original do Instagram que originou o item.
- **Trailer (`trailer_url`)**: URL do trailer **oficial** (ex.: canal do
  estúdio/distribuidora no YouTube ou Vimeo), somente quando confirmado
  para o título e ano exatos. Na ficha vira playerzinho com embed
  oficial quando incorporável, ou botão de player para nova aba
  (seção 2). Sem confirmação, `trailer_url` fica nulo e nenhum player
  aparece — **nunca** usar trailer de outro título/ano nem inventar URL.
- **IMDb**: nota e link, somente quando a correspondência com a ficha do
  IMDb estiver confirmada (título + ano + contexto do post batendo).
- **Rotten Tomatoes (`rotten_tomatoes`, 1.8.0)**: Tomatometer da
  crítica (%) e, quando publicada, nota do público (%), com link para
  a página do título — somente com correspondência confirmada
  (título + ano) e nota publicada. Sem nota publicada (ex.:
  lançamento sem crítica suficiente) ou sem correspondência, o campo
  fica nulo, **nunca inventado**. Em séries, registrar o escopo da
  nota (série ou temporada específica, sem misturar). Exibição: na
  ficha, junto do selo IMDb (🍅 % crítica, 🍿 % público, com link);
  no hero, só o Tomatometer de forma compacta; no card, **não**
  entra — o card mantém só a estrela do IMDb.
- **Onde assistir no Brasil**, separado por:
  - **Assinatura** (streaming incluso),
  - **Aluguel**,
  - **Compra**,
  somente com plataformas confirmadas para o Brasil, com a data da
  verificação registrada. Lançamentos futuros anunciados podem aparecer como
  "em breve", com a data anunciada e o país do anúncio, sem prometer
  disponibilidade local que não foi confirmada.
  - **Nome de plataforma normalizado (1.7.1)**: as fontes de "onde
    assistir" gravam variantes da mesma plataforma — plano com
    anúncios ou canal dentro de outra loja. Chip de filtro (seção
    2), contagem e exibição resumida usam o nome normalizado, que
    só remove estes sufixos conhecidos, do mais longo para o mais
    curto, repetindo até não sobrar nenhum e sem diferenciar
    maiúsculas: **" Amazon Prime Video Channel"**, **" Prime Video
    Channel"**, **" Amazon Channel"**, **" Apple TV Channel"**,
    **" Standard with Ads"**, **" Basic with Ads"** e **" with
    Ads"**. Ex.: "Netflix Standard with Ads" → Netflix; "Apple TV
    Amazon Channel" → Apple TV; "HBO Max Amazon Channel" → HBO Max.
    A lista é conservadora de propósito — nada de remover prefixo
    nem palavra genérica — e plataformas realmente distintas **não**
    se fundem: "Prime Video" continua "Prime Video", "Claro tv+"
    continua "Claro tv+" e "Apple TV Store" (aluguel/compra) **não**
    vira "Apple TV" (assinatura); os grupos
    assinatura/aluguel/compra/"em breve" seguem separados, e a
    normalização vale dentro de cada grupo. Variantes repetidas no
    mesmo título são **deduplicadas** por grupo (um chip só na
    ficha); a ficha pode manter o nome original gravado como
    detalhe do chip. O **enriquecimento** (botão "Classificar
    próximos 50", tarefa diária e instalação) grava os nomes **já
    normalizados** e deduplicados; a normalização na exibição cobre
    os dados antigos gravados com variante, sem migração.
- **Visto**: marcação persistente da pessoa ("já vi"), que sobrevive a
  atualizações do dashboard e a novas classificações.

Regras de integridade:

- Se o título não puder ser confirmado a partir do post, o item entra como
  **"título a confirmar"**, com a descrição do que o post mostra, **sem**
  sinopse, nota, link do IMDb, Rotten Tomatoes, trailer ou plataformas atribuídas. Nunca
  chute uma ficha.
- Se o post citar um nome que na verdade corresponde a outro título (ex.:
  nome de trabalho, título provisório ou erro do post), corrija para o título
  confirmado e registre a correção.
- Nota e disponibilidade mudam com o tempo: a atualização diária (seção 9)
  refresca esses campos sem apagar a marcação de visto.

## 4. Área de receitas

Cada receita guarda (ver [`schema/receita.schema.json`](schema/receita.schema.json)):

- Título da receita.
- Foto (do post salvo).
- Link para o post original.
- **Ingredientes** e **modo de preparo** extraídos da fonte (legenda, texto
  na tela, áudio transcrito ou comentários do autor, conforme o post).
- Tempo de preparo e porções, **somente** se a fonte informar.
- **Já fiz**: marcação persistente da pessoa.

Regras de integridade:

- **Nunca invente** ingrediente, quantidade, passo, tempo ou temperatura que
  não esteja na fonte. Se a fonte for incompleta, mostre o que há e sinalize
  o que falta (ex.: "quantidades não informadas no post").
- Preserve as quantidades como a fonte diz; conversões de unidade, se
  feitas, devem ser marcadas como conversão.

## 5. Área de música

Categoria especial estilo Spotify (1.9.0): ouvir a música e ver a
letra, a partir dos salvos classificados na coleção Música. Cada faixa
guarda (ver [`schema/faixa.schema.json`](schema/faixa.schema.json)):

- **Título e artista**, somente quando a identificação estiver
  confirmada (`musica_confirmada`): o post diz o nome/artista
  (legenda, texto na tela, áudio) ou fonte confiável confirma a
  correspondência com o que o post mostra. Álbum e ano, quando
  confirmados.
- **Capa (`capa_url`)**: capa oficial do álbum/single da gravação
  confirmada, mostrada na lista e grande no player; sem capa
  confirmada, arte tipográfica gerada — nunca capa de outra
  música/versão.
- **Duração (`duracao_segundos`)**: somente quando confirmada para a
  gravação; sem confirmação, a lista simplesmente não mostra duração.
- **Player (`player`: serviço + URL)**: faixa oficial no **Spotify**
  ou vídeo oficial no **YouTube**, somente com correspondência
  confirmada para **música + artista + versão compatíveis**. A
  interface deriva o **embed oficial** dessa URL (Spotify embed a
  partir de `open.spotify.com/track/<id>`; YouTube via
  youtube-nocookie com `fs=0`, como o trailer), atrás de fachada
  "Ouvir agora", e oferece **"Abrir no Spotify/YouTube"** para abrir
  fora. Qual dos dois serviços entra é o que estiver confirmado para
  aquela faixa — pode variar de faixa para faixa. URL oficial não
  incorporável (ex.: álbum/playlist no Spotify) vira botão visual que
  abre em nova aba. Sem player confirmado, nenhum player aparece: o
  player da faixa mostra estado honesto com botões de **busca** no
  Spotify/YouTube, rotulados como busca — busca não afirma
  correspondência.
- **Letra (`letra`: fonte + URL + trecho)**: página da letra numa
  fonte de letras (**Genius** ou **Letras.mus.br**), somente com
  correspondência confirmada para a música/artista exatos.
  **Decisão de direitos**: letra é obra protegida e essas fontes não
  licenciam a reprodução completa dentro do Salvaí — portanto o
  Salvaí **não reproduz a letra completa** de fonte não licenciada,
  nem guarda a letra inteira nos dados. Guarda e mostra só um
  **trecho inicial curto** (poucas linhas, teto de 300 caracteres no
  esquema e na exibição) para a pessoa reconhecer a música, com
  crédito da fonte e botão **"Ver letra completa"** que abre a página
  da fonte. A única exceção é **embed oficial permitido pela própria
  fonte** (`letra.embed_url`): se a fonte oferece incorporação, a
  interface mostra o embed dela (só de host da fonte) em vez do
  trecho. Sem letra confirmada, `letra` fica nulo e o player mostra
  estado honesto com link de **busca** na fonte (Genius e
  Letras.mus.br).
- **Favorita**: coração persistente da pessoa, que sobrevive a
  atualizações do modelo e a novas classificações, com filtro
  "♥ Favoritas" na lista. Alternar o coração dentro do player não
  reconstrói a tela, para não interromper o embed tocando.
- **Fontes (`fontes`)**: posts/reels salvos da **mesma música**
  agrupam numa faixa só, listados em "Posts que eu salvei" (seção 2),
  deduplicados pelo link — como filmes e receitas.

Regras de integridade:

- **Nunca inventar música, artista nem correspondência.** Se o post
  não permitir identificar a música com confirmação, a faixa entra
  como **"música a identificar"** (`musica_confirmada: false`):
  descrição provisória fiel do post, item simples na lista com link
  do post salvo, **sem** artista, álbum, ano, capa, duração, player,
  letra nem coração atribuídos. O enriquecimento futuro (botão/diária,
  seções 7 e 9) pode identificá-la depois, com confirmação.
- **Versão importa.** Cover, versão ao vivo, remix e gravação de
  estúdio são gravações diferentes: player, capa e duração só entram
  se corresponderem à interpretação identificada. Se só existir outra
  versão, não fingir que é a mesma — deixar o campo nulo e registrar
  em `observacoes` (ex.: "post é cover ao vivo; sem player oficial
  dessa interpretação").
- **Agrupar por faixa**: post novo da mesma música/artista/versão que
  já tem faixa não duplica — entra em `fontes` da faixa existente,
  preservando favorita e enriquecimento (seção 7).
- Uma coleção **preexistente** chamada Música continua sendo da
  pessoa (seção 1): aparece marcada como dela, só leitura, e **não se
  funde** com a categoria especial; as faixas nascem dos posts
  classificados pelo projeto na coleção Música dele.
- Busca instantânea da área e busca global acham faixas por título e
  artista (seção 2).

## 6. Progresso e botão "Classificar próximos 50"

Especificação completa (estados, textos, parcial por limite) em
[`OPERACAO.md`](OPERACAO.md) seção 5. Resumo:

- O dashboard mostra o progresso: **"X de Y classificados · faltam Z"**,
  onde Y é o total de salvos da conta no momento da última contagem. A
  faixa de classificação (progresso + botão + status da última leva/
  atualização) fica **somente na tela inicial de categorias**, logo ao
  abrir — **não aparece dentro de categoria** (catálogo, música,
  receitas, lista simples) **nem na ficha/player**.
- O botão **"Classificar próximos 50"** é o **caminho manual para
  acelerar o backlog antigo** (a tarefa diária já o sincroniza aos
  poucos, seção 9): dispara, em segundo plano, a classificação dos
  próximos até 50 salvos ainda sem coleção (seção 7), atualiza progresso, contagens e
  listas e traz os novos filmes/séries, faixas de música, receitas e itens simples para o
  dashboard, **sem duplicar** itens que já estejam lá. Rótulo vira
  "Classificar os N que faltam" quando faltam menos de 50 e "✓ Tudo
  classificado" (desabilitado) quando não falta nenhum.
- Estados do botão: *pronto* (habilitado, com resumo da última leva),
  *classificando* (desabilitado, spinner, "Classificando…", status
  avisando que pode fechar e voltar; clique repetido e o botão de
  atualizar não disparam nada em paralelo), *concluído* (progresso e
  categorias atualizados, status com quantos entraram e baixa confiança
  relatada), *erro ao começar* (reabilita, status pede para tentar de
  novo, nada marcado como classificado) e *limite/erro no meio*
  (parcial honesto: o que entrou nas coleções fica, o progresso reflete
  só o real, status avisa do limite e a continuação é em outra sessão —
  nunca retry automático; ver `OPERACAO.md` seção 3).
- Classificar mexe na conta do Instagram da pessoa (criar coleções e
  adicionar posts a elas). O backlog anda de dois jeitos: **aos poucos
  pela tarefa diária**, dentro dos tetos dela (seção 9) — autorização
  dada ao instalar e escolher o horário —, ou **mais rápido pelo clique
  no botão** (ou pedido explícito no chat). Botão e tarefa diária
  **nunca rodam em paralelo**.

## 7. Classificação dos salvos em coleções

Toda leitura/escrita no Instagram segue o orçamento e as regras de limite
de [`OPERACAO.md`](OPERACAO.md): no máximo 50 posts por leva do
botão/instalação; na tarefa diária, até 20 salvos novos/dia e até 30
posts/dia no total (a cota que sobrar sincroniza o backlog, seção 9);
uma coleção por vez, reutilizar o que já foi lido, gravar progresso
parcial item a item e, no primeiro 429, parar tudo sem retry e reportar
o parcial.

Fluxo de cada leva:

1. Listar os salvos mais recentes ainda **sem coleção** (até 50 por leva),
   ignorando os que já estão em alguma coleção — inclusive coleções que a
   pessoa já tinha antes do projeto, que **não são alteradas**. Essas
   coleções preexistentes são registradas como categorias do tipo
   **preexistente** (nome, contagem e itens simples, só leitura) para
   aparecerem na tela inicial marcadas como da pessoa; a contagem delas
   **não** entra no progresso de classificados pelo projeto.
2. **Inspecionar cada post** antes de classificar (imagem/vídeo, legenda e
   contexto), em vez de classificar só pelo título ou pela conta que postou.
3. Atribuir cada post à coleção mais adequada. Coleções típicas (criar só as
   que forem necessárias): Filmes e séries; Música; Receitas; Humor e memes;
   Esporte e treino; Carreira e estudos; Tecnologia e IA; Curiosidades e
   dicas; Reflexão e frases; Dança; Compras e presentes; Notícias; Gaming e
   setup; Carros. A lista é um ponto de partida, não uma camisa de força:
   adapte aos salvos da pessoa.
4. **Criar coleção nova somente quando nenhuma existente servir.**
5. Adicionar o post à coleção **mantendo-o nos Salvos** e em qualquer coleção
   em que ele já esteja. Não remover, não renomear e não apagar nada sem
   pedido explícito da pessoa.
6. Para posts de filmes/séries, de música e de receitas,
   criar/atualizar o item correspondente no dashboard (seções 3, 4
   e 5), com enriquecimento, **agrupando por título/receita/faixa**:
   se outro post salvo já gerou ficha do **mesmo filme/série, da
   mesma receita ou da mesma música**, **não duplicar a ficha/faixa**
   — acrescentar o post à lista **`fontes`** da existente (link +
   autor + descrição curta quando conhecidos, sem repetir link já
   presente), preservando marcações (visto, já fiz, favorita) e
   enriquecimento. Vale para a classificação pelo botão e para a
   tarefa diária. Filmes/séries: enriquecimento de IMDb e Rotten
   Tomatoes, capa, **sinopse curta (`sinopse`)**, **trailer oficial
   (`trailer_url`)** e onde assistir quando confirmados — título novo
   já nasce com sinopse curta e `trailer_url` quando houver fonte/
   trailer oficial confirmados para ele; sem confirmação, ficam nulos
   (a diária preenche depois, seção 9). Os nomes de plataforma de
   "onde assistir" são gravados **já normalizados** e deduplicados
   por grupo (seção 3). **Música (enriquecimento da faixa, seção
   5)**: identificar **música e artista** a partir do post (legenda,
   texto na tela, áudio) só com confirmação; com a identificação,
   preencher **capa, duração, álbum/ano, player oficial** (Spotify ou
   YouTube, o que estiver confirmado para música + artista + versão
   compatíveis) e **letra** (fonte Genius/Letras.mus.br, só trecho
   inicial curto + link, ou embed oficial permitido — nunca a letra
   completa de fonte não licenciada), tudo somente quando confirmado
   para aquela gravação. **Nunca inventar correspondência**: sem
   identificação confirmada, a faixa entra como **"música a
   identificar"** (item simples com link do post, sem artista/capa/
   duração/player/letra); cover/ao vivo/remix sem player daquela
   interpretação fica sem player, com a observação registrada. Para
   posts das **categorias comuns**,
   criar/atualizar o **item simples** da categoria (ver
   [`schema/categoria.schema.json`](schema/categoria.schema.json)): título
   curto, **breve descrição resumida fielmente da fonte** (legenda, texto
   na tela, áudio transcrito ou o que o post mostra — **nunca inventar**
   conteúdo, promessa ou detalhe que o post não tenha; se a fonte for
   vaga, a descrição é vaga na mesma medida), autor, tipo
   (vídeo/post/reel/carrossel) e link do post. O mesmo vale para os itens
   simples lidos das coleções preexistentes. Atualizar nome e contagem de
   cada categoria a cada leva, sem duplicar itens (o link do post é a
   chave de deduplicação).
7. Relatar o resultado da leva: quantos posts por coleção, progresso
   atualizado e **quais classificações ficaram com baixa confiança** (posts
   ambíguos, que poderiam ir para outra coleção), para a pessoa corrigir se
   quiser.

## 8. Dados e persistência

- O espaço guarda seus dados no ambiente do Muse da pessoa (banco próprio do
  espaço), seguindo os esquemas em [`schema/`](schema/):
  - `filme-serie.schema.json` — itens do catálogo;
  - `faixa.schema.json` — faixas da área de música (identificação,
    capa, duração, player oficial, letra em trecho + link, favorita,
    fontes agrupadas);
  - `receita.schema.json` — receitas;
  - `categoria.schema.json` — categorias da tela inicial (especiais,
    comuns e preexistentes), com contagem e itens simples das comuns/
    preexistentes;
  - `progresso.schema.json` — progresso de classificação, contagens,
    estado da última leva (pronto/classificando/concluído/erro/limite) e
    data/hora da última verificação de salvos novos;
  - `instalacao.schema.json` — versão instalada do modelo, para o fluxo de
    atualização comparar com a versão do repositório, e o registro da
    tarefa diária (horário e fuso escolhidos pela pessoa).
- Marcações ("visto", "já fiz", "favorita"), progresso e itens já classificados são
  **dados da pessoa**: atualizações do modelo nunca os apagam nem os
  sobrescrevem. Se uma versão nova mudar o esquema, a atualização migra os
  dados preservando esses campos.
- Nenhum dado pessoal vai para este repositório. O repositório contém apenas
  o modelo vazio.

## 9. Tarefa agendada diária

A instalação **cria** uma tarefa agendada diária no Muse da pessoa, em
**horário escolhido por ela** (padrão sugerido: manhã, ex. 8h) e no fuso
dela, registrada no registro de instalação. O texto-modelo completo da
tarefa é [`prompts/tarefa-diaria.md`](prompts/tarefa-diaria.md) e as
regras de limite são as de [`OPERACAO.md`](OPERACAO.md) seções 2–4.
Todo dia, a tarefa:

- Lê os salvos **novos desde a última verificação** (o espaço guarda
  data/hora da última verificação e links conhecidos; nada já conhecido
  é relido).
- **Classifica os novos primeiro (prioridade 1)**, nas
  coleções/categorias (seção 7), até **20 novos/dia** — a autorização é
  a instalação com o horário escolhido. Excedente de novos continua
  prioridade no dia seguinte ou anda pelo botão.
- **Usa a cota que sobrar para sincronizar gradualmente o que falta**,
  dentro do **teto diário total de até 30 posts/dia** somando novos +
  backlog (0 novos = até 30 de backlog; 20 novos = até 10 de backlog):
  primeiro os salvos ainda **sem coleção** (backlog antigo, mais
  recentes primeiro), depois os **itens de categorias ainda não
  listados** (contagem maior que os itens no dashboard; uma coleção por
  vez, sem reler conhecidos). Cada post inspecionado/coletado conta 1
  no teto; o progresso é gravado item a item para o dia seguinte
  retomar sem duplicar (link do post = chave de deduplicação).
- Atualiza o dashboard sem duplicar: filmes/séries, faixas de música
  e receitas dos novos e do backlog sincronizado nas áreas especiais
  (IMDb/onde assistir quando confirmado; música identificada com
  capa/duração/player/letra confirmados, agrupada por faixa — seção
  5), itens simples nas categorias comuns, contagens, total de
  salvos e progresso.
- Refresca nota do IMDb, notas do Rotten Tomatoes, capa, **sinopse curta (`sinopse`)**,
  `trailer_url` (preenche quando um trailer oficial confirmado
  aparecer; nunca inventa) e onde assistir dos títulos existentes —
  inclusive preenchendo a sinopse curta confirmada dos títulos que
  ainda não têm —, registrando a nova data de verificação,
  preservando marcações. Ao gravar "onde assistir", os nomes de
  plataforma vão **já normalizados** e deduplicados por grupo
  (seção 3), o que também corrige aos poucos variantes antigas.
  Nas faixas de música, completa aos poucos o que faltar e estiver
  confirmado — identificação de faixa a identificar, capa, duração,
  player oficial e letra (trecho + link) — sem inventar
  correspondência e preservando as favoritas.
- Respeita o orçamento de requisições; **em 429, para imediatamente,
  sem retry**, registra o progresso parcial e retoma no dia seguinte
  sem duplicar, reportando o que entrou e o que faltou.
- **Nunca roda em paralelo com o botão** "Classificar próximos 50": se
  uma leva do botão estiver em andamento no horário da diária, ela pula
  a leitura/classificação do Instagram naquele dia e retoma no seguinte
  (e o botão não inicia leva durante a diária).
- Sem novidade nem avanço do backlog, silêncio (ou resumo curto, se a
  pessoa pediu); com novidade ou sincronização, resumo curto com
  quantidades (novos e backlog) por categoria, quanto ainda falta e
  baixa confiança.

Também pode existir um botão "Atualizar agora" que roda a parte de
atualização na hora. Ele **não** classifica nada: atualizar traz o que
já foi classificado e refresca o catálogo. Classificar é com a tarefa
diária (novos + sincronização gradual do backlog, dentro dos tetos) e
com o botão "Classificar próximos 50" para acelerar (seção 6).

## 10. Instalação e atualização do modelo

Vale aqui a regra da **fonte única** (seção 1): o repositório é a fonte da
verdade do front-end e `reference/` é a implementação canônica. Instalar e
atualizar são os dois únicos caminhos pelos quais um espaço muda de visual
ou comportamento — sempre reproduzindo a versão do repositório, nunca
redesenhando dentro do espaço. Melhoria nova nasce no repositório (nova
versão) e depois é aplicada aos espaços, inclusive ao espaço de quem
mantém o projeto, que é uma instância como as outras.

- **Instalar**: a pessoa cola o prompt de
  [`prompts/instalar.md`](prompts/instalar.md) no Muse dela, apontando para
  este repositório. O Muse lê esta especificação, o
  [`OPERACAO.md`](OPERACAO.md), a referência visual e os esquemas, cria o
  espaço full-stack equivalente (com persistência e ações dos botões,
  incluindo o "Classificar próximos 50" com todos os estados da seção 6),
  conecta o Instagram dela com autorização, grava a versão instalada,
  **pergunta o horário preferido e cria a tarefa agendada diária** nesse
  horário e fuso (seção 9, texto de
  [`prompts/tarefa-diaria.md`](prompts/tarefa-diaria.md)) e classifica a
  primeira leva de 50 salvos dentro do orçamento de requisições — já
  montando a tela inicial de categorias (especiais, comuns com itens
  simples e preexistentes marcadas como dela).
- **Atualizar**: a pessoa cola o prompt de
  [`prompts/atualizar.md`](prompts/atualizar.md). O Muse compara a versão
  instalada com a do repositório, lê o changelog entre as versões, aplica as
  mudanças de visual/comportamento/esquema **preservando todos os dados e
  marcações** — inclusive coletando, quando a versão nova pedir, nome,
  contagem e itens simples das categorias a partir das coleções já
  classificadas/preexistentes, sem reclassificar nem mover post nenhum —,
  **garante a tarefa agendada diária** (cria perguntando o horário se a
  instalação antiga não tiver; se já tiver, não duplica e só alinha o
  texto com o modelo atual) e grava a nova versão instalada. Na
  atualização para a **1.9.0** (Música vira especial): o registro da
  categoria Música do projeto migra de comum para especial
  (`area: "musica"`, preservando nome e contagem) e os itens simples
  que ela já tinha viram **faixas a identificar** (título provisório,
  autor e descrição preservados como fonte, link do post como chave,
  sem inventar música/artista) — a identificação e o enriquecimento
  (capa, duração, player, letra) acontecem depois, pelo botão e pela
  tarefa diária, dentro dos tetos. Coleção preexistente chamada
  Música não é migrada nem alterada.
- A implementação em [`reference/`](reference/) roda com dados fictícios de
  demonstração e marcações só na memória: ela fixa visual e comportamento,
  mas quem instala deve **reutilizá-la como base** do espaço de verdade,
  ligando o `adapter` de `app.js` às ações reais (carregar, marcar
  visto/já fiz/favorita persistente, classificar, atualizar,
  adicionar/editar/remover) e ao agendamento — não entregar uma página
  estática nem redesenhar a interface.

## 11. O que este projeto não faz

- Não baixa nem republica o conteúdo dos posts; guarda apenas os dados
  extraídos e o link para o post original.
- Não mexe em coleções preexistentes da pessoa nem remove salvos — elas só
  são lidas para aparecer na tela inicial marcadas como dela.
- Não inventa título nem descrição de item simples: resume fielmente o que
  a fonte mostra.
- Não inventa música, artista, capa, duração, player nem letra: sem
  correspondência confirmada, a faixa fica "a identificar" ou sem o
  campo. Não baixa nem republica áudio: ouvir é pelo player embutido
  oficial (Spotify/YouTube). Não reproduz letra completa de fonte não
  licenciada: só trecho inicial curto + link para a fonte, salvo
  embed oficial permitido pela própria fonte (seção 5).
- Não classifica além dos tetos da tarefa diária (20 novos/dia; 30
  posts/dia no total, com a cota restante sincronizando o backlog aos
  poucos) sem a pessoa pedir: acelerar o backlog é pelo botão ou pelo
  chat, e botão e diária nunca rodam em paralelo.
- Não insiste contra o limite do Instagram: em 429, para, salva o
  parcial e reporta, sem retry na mesma sessão.
- Não promete disponibilidade em plataforma nenhuma sem confirmação para o
  Brasil na data da verificação.
