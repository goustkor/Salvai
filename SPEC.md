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

1. **Especiais** — **Filmes e séries** (catálogo estilo streaming) e
   **Receitas** (área estilo site de receitas). Ficam em destaque na tela
   inicial e levam às áreas refinadas descritas nas seções 3 e 4.
2. **Comuns** — as demais categorias da classificação (Música, Humor e
   memes, Esporte e treino etc.). Aparecem em grade na tela inicial, com
   nome e quantidade de salvos, e abrem uma **lista simples** de itens:
   título curto + breve descrição do vídeo/post + autor/tipo, com clique
   abrindo o post/vídeo original no Instagram.
3. **Preexistentes** — coleções que a pessoa já tinha no Instagram antes do
   projeto. Também aparecem na tela inicial, **marcadas como dela** (ex.:
   selo "Coleção sua"), com a mesma lista simples, e **nunca são
   alteradas** pelo projeto.

De qualquer categoria dá para **voltar à tela inicial** (botão "←
Categorias", aba "Início" ou logo). A tela inicial também mostra o
**progresso da classificação** dos salvos (quantos já foram classificados
de quantos no total) e o botão **"Classificar próximos 50"**, acessíveis
logo ao abrir — sem precisar entrar numa categoria.

Os salvos também são organizados em **coleções no próprio Instagram** (ver
seção 6). O dashboard é a vitrine; as coleções são a organização de origem.

### Fonte única do front-end

**Este repositório é a fonte da verdade do front-end do Salvaí**, e
[`reference/`](reference/) é a **implementação canônica** (visual e
comportamento). Cada espaço instalado no Muse de uma pessoa — inclusive o
espaço de quem mantém este repositório — é apenas a **instância** desse
modelo: guarda os dados e a persistência daquela pessoa e **reproduz
`reference/` fielmente, sem redesenhar**. Toda melhoria visual ou
comportamental **nasce primeiro neste repositório**, como uma nova versão
(`VERSION` + `CHANGELOG.md`), e só depois é aplicada aos espaços
instalados pelo fluxo de atualização (seção 9) — nunca o contrário, e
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
  nas telas sem hero): logo, abas "Início" / "Filmes e séries" /
  "Receitas", busca instantânea nas áreas especiais (lupa que abre o
  campo; não aparece na tela inicial nem nas categorias comuns) e botão de
  atualizar das coleções classificadas.
- **Tela inicial de categorias** (primeira tela ao abrir): selo "DOS SEUS
  SALVOS", título "Categorias", faixa de classificação com progresso e
  botão "Classificar próximos 50", as duas **categorias especiais em
  destaque** (cartões grandes cinematográficos com arte tipográfica,
  descrição, quantidade de salvos e chamada para abrir a área) e as
  **demais categorias em grade** (nome, quantidade, breve descrição e
  seta), com as **preexistentes marcadas com selo "Coleção sua"**.
  Categoria comum ainda sem itens mostra estado vazio próprio, sem sumir
  da tela.
- **Lista simples das categorias comuns/preexistentes**: cabeçalho com
  botão "← Categorias", selo do tipo de categoria, nome, descrição e
  quantidade; abaixo, linhas clicáveis com **título curto, breve descrição
  e autor · tipo** (vídeo/post/reel/carrossel) e seta de link externo —
  clicar abre o post/vídeo original no Instagram em nova aba. Se a lista
  mostrar menos itens do que a contagem da categoria, isso é sinalizado
  ("Mostrando X de Y salvos desta categoria").
- **Voltar à tela inicial** a partir de qualquer categoria: botão "←
  Categorias" no topo da lista simples, do hero/grade/vazio de filmes e
  séries e do cabeçalho de receitas, além da aba "Início" e da logo.
- **Hero grande** (quase tela cheia) no topo da área de filmes/séries: título
  em destaque (o primeiro não visto, com tracinhos para trocar de destaque),
  arte tipográfica gerada com a inicial gigante, selo "DOS SEUS SALVOS",
  título condensado em caixa alta, metadados (selo IMDb clicável, ano, tipo,
  conta-fonte, "✓ Visto"), descrição, chips de onde assistir e ações
  ("Ver no Instagram", "Marcar como visto", detalhes).
- **Fileiras horizontais de pôsteres** 2:3 (rolagem lateral com snap, setas
  no desktop), nesta ordem e omitindo as vazias: "Para assistir", "Filmes",
  "Séries", "Já vistos" (um título pode aparecer em mais de uma). A arte do
  pôster é **tipográfica e gerada** (paletas escuras, motivos de fundo, grão
  de filme, inicial gigante, nome palavra por linha) — sem depender de
  fotos externas. Ações rápidas no pôster: alternar visto, post original e
  detalhes; abaixo, nome, tipo/ano, selo IMDb e plataformas de assinatura.
- **Receitas no mesmo tema escuro**, com acento dourado e tipografia
  serifada: título "Receitas", subtítulo com contagens, grade de cartões
  largos com arte tipográfica quente, contagem de ingredientes/passos e
  ações "Ver receita" / "Marcar já fiz". Na ficha da receita: ingredientes marcáveis
  (checkboxes só da sessão, não persistem) e passos numerados dourados.
- **Busca e filtros**: busca instantânea (catálogo casa título, descrição,
  conta-fonte e plataformas; receitas casam nome, conta-fonte e
  ingredientes) e chips em dois grupos — estado ("Todos", "Não vistos",
  "Vistos") e tipo ("Filmes e séries", "Só filmes", "Só séries"). Buscar ou
  filtrar troca a vitrine (hero + fileiras) pelo **modo grade**, com
  "Limpar filtros" e estado vazio próprio.
- **Ficha de detalhes** de título e receita (arte larga, ações, remoção com
  confirmação inline "Remover do dashboard?", Escape fecha; no desktop,
  clique fora também). No **celular a ficha ocupa a tela toda**, sem bordas
  nem margens de modal — modal menor que a tela não faz sentido no mobile;
  no desktop pode ser um painel amplo centralizado. O botão de fechar fica
  **fixo no canto superior esquerdo**, sempre visível durante a rolagem (o
  canto direito fica atrás do miniplayer do modo conversa do Muse). A
  **rolagem vertical da ficha funciona no toque**, sem travar a página.
  Edição de título dentro da ficha e **adição manual** de título/receita no
  rodapé das duas áreas, com validações e textos da referência.
- Estados de carregamento (spinner), erro com "Tentar de novo" e vazios
  caprichados, com os textos da implementação de referência.
- **Tela inicial de categorias com cards uniformes**: todas as categorias
  (incluindo Filmes e séries e Receitas, sem área especial separada no topo)
  aparecem como cards bonitos e iguais em grade, cada um com **ícone** (SVG
  simples por categoria), **arte/gradiente de fundo** próprio, título e
  contagem; selo "Coleção sua" nas preexistentes. A **descrição não fica
  exposta** no card: um botãozinho de informação ("i") ao lado mostra a
  descrição em dica/popover ao clicar, sem navegar. Clicar no card abre a
  categoria (especiais abrem as telas refinadas; comuns, a lista simples).
- **Header só com a marca SALVAÍ** (sem abas "Filmes"/"Receitas" e sem botão
  de configurações): as áreas especiais são alcançadas pelos cards da tela
  inicial de categorias. A navegação fica numa **barra de ferramentas
  flutuante**: botão de três pontinhos no canto inferior direito (com margem
  para não ficar atrás do miniplayer do modo conversa) que abre um menuzinho
  de bolinhas — **casinha** (volta às categorias) e **pesquisa global**
  (procura em filmes/séries, receitas e itens das listas simples por título,
  descrição e autor; resultado clicável abre a ficha/item ou o post). Clicar
  fora ou escolher uma ação fecha o menuzinho. A logo também volta às categorias.
- Responsivo: funciona bem no celular e no computador.

## 3. Área de filmes e séries

Cada título do catálogo guarda (ver [`schema/filme-serie.schema.json`](schema/filme-serie.schema.json)):

- Título e ano (quando confirmados).
- Tipo: filme ou série.
- **Capa (`poster_url`)**: imagem oficial do título confirmado (pôster do
  IMDb/Amazon media), mostrada nas capas do catálogo e na ficha; sem capa
  confirmada (ex.: título a confirmar), usa o placeholder tipográfico — nunca
  associar imagem de outro título/ano.
- Link para o post original do Instagram que originou o item.
- **IMDb**: nota e link, somente quando a correspondência com a ficha do
  IMDb estiver confirmada (título + ano + contexto do post batendo).
- **Onde assistir no Brasil**, separado por:
  - **Assinatura** (streaming incluso),
  - **Aluguel**,
  - **Compra**,
  somente com plataformas confirmadas para o Brasil, com a data da
  verificação registrada. Lançamentos futuros anunciados podem aparecer como
  "em breve", com a data anunciada e o país do anúncio, sem prometer
  disponibilidade local que não foi confirmada.
- **Visto**: marcação persistente da pessoa ("já vi"), que sobrevive a
  atualizações do dashboard e a novas classificações.

Regras de integridade:

- Se o título não puder ser confirmado a partir do post, o item entra como
  **"título a confirmar"**, com a descrição do que o post mostra, **sem**
  nota, link do IMDb ou plataformas atribuídas. Nunca chute uma ficha.
- Se o post citar um nome que na verdade corresponde a outro título (ex.:
  nome de trabalho, título provisório ou erro do post), corrija para o título
  confirmado e registre a correção.
- Nota e disponibilidade mudam com o tempo: a atualização diária (seção 8)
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

## 5. Progresso e botão "Classificar próximos 50"

Especificação completa (estados, textos, parcial por limite) em
[`OPERACAO.md`](OPERACAO.md) seção 5. Resumo:

- O dashboard mostra o progresso: **"X de Y classificados · faltam Z"**,
  onde Y é o total de salvos da conta no momento da última contagem. A
  faixa de classificação (progresso + botão) fica **na tela inicial de
  categorias**, logo ao abrir, e continua também nas áreas especiais.
- O botão **"Classificar próximos 50"** é o **único caminho do backlog
  antigo**: dispara, em segundo plano, a classificação dos próximos até
  50 salvos ainda sem coleção (seção 6), atualiza progresso, contagens e
  listas e traz os novos filmes/séries, receitas e itens simples para o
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
  adicionar posts a elas). O backlog só anda com o clique dela no botão
  ou pedido explícito no chat; a tarefa diária classifica **somente os
  salvos novos desde a última verificação**, porque a pessoa autorizou
  isso ao instalar e escolher o horário (seção 8).

## 6. Classificação dos salvos em coleções

Toda leitura/escrita no Instagram segue o orçamento e as regras de limite
de [`OPERACAO.md`](OPERACAO.md): no máximo 50 posts por leva, uma coleção
por vez, reutilizar o que já foi lido, gravar progresso parcial item a
item e, no primeiro 429, parar tudo sem retry e reportar o parcial.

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
   que forem necessárias): Filmes e séries; Receitas; Música; Humor e memes;
   Esporte e treino; Carreira e estudos; Tecnologia e IA; Curiosidades e
   dicas; Reflexão e frases; Dança; Compras e presentes; Notícias; Gaming e
   setup; Carros. A lista é um ponto de partida, não uma camisa de força:
   adapte aos salvos da pessoa.
4. **Criar coleção nova somente quando nenhuma existente servir.**
5. Adicionar o post à coleção **mantendo-o nos Salvos** e em qualquer coleção
   em que ele já esteja. Não remover, não renomear e não apagar nada sem
   pedido explícito da pessoa.
6. Para posts de filmes/séries e de receitas, criar/atualizar o item
   correspondente no dashboard (seções 3 e 4), com enriquecimento de IMDb e
   onde assistir quando confirmado. Para posts das **categorias comuns**,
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

## 7. Dados e persistência

- O espaço guarda seus dados no ambiente do Muse da pessoa (banco próprio do
  espaço), seguindo os esquemas em [`schema/`](schema/):
  - `filme-serie.schema.json` — itens do catálogo;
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
- Marcações ("visto", "já fiz"), progresso e itens já classificados são
  **dados da pessoa**: atualizações do modelo nunca os apagam nem os
  sobrescrevem. Se uma versão nova mudar o esquema, a atualização migra os
  dados preservando esses campos.
- Nenhum dado pessoal vai para este repositório. O repositório contém apenas
  o modelo vazio.

## 8. Tarefa agendada diária

A instalação **cria** uma tarefa agendada diária no Muse da pessoa, em
**horário escolhido por ela** (padrão sugerido: manhã, ex. 8h) e no fuso
dela, registrada no registro de instalação. O texto-modelo completo da
tarefa é [`prompts/tarefa-diaria.md`](prompts/tarefa-diaria.md) e as
regras de limite são as de [`OPERACAO.md`](OPERACAO.md) seções 2–4.
Todo dia, a tarefa:

- Lê os salvos **novos desde a última verificação** (o espaço guarda
  data/hora da última verificação e links conhecidos; nada já conhecido
  é relido).
- **Classifica só esses novos** nas coleções/categorias (seção 6) — a
  autorização é a instalação com o horário escolhido. Teto de segurança:
  50 por execução; sobrando novidade, avisa e deixa para o dia seguinte
  ou para o botão. **Nunca ataca o backlog antigo.**
- Atualiza o dashboard sem duplicar: novos filmes/séries e receitas nas
  áreas especiais (IMDb/onde assistir quando confirmado), itens simples
  novos nas categorias comuns, contagens, total de salvos e progresso.
- Refresca nota do IMDb e onde assistir dos títulos existentes,
  registrando a nova data de verificação, preservando marcações.
- Respeita o orçamento de requisições; em 429, para tudo sem retry,
  salva o parcial e reporta o que entrou e o que faltou.
- Sem novidade, silêncio (ou resumo curto, se a pessoa pediu); com
  novidade, resumo curto com quantidades por categoria e baixa
  confiança.

Também pode existir um botão "Atualizar agora" que roda a parte de
atualização na hora. Ele **não** substitui o "Classificar próximos 50":
atualizar traz o que já foi classificado e refresca o catálogo;
classificar o backlog antigo é só pelo botão (seção 5).

## 9. Instalação e atualização do modelo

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
  incluindo o "Classificar próximos 50" com todos os estados da seção 5),
  conecta o Instagram dela com autorização, grava a versão instalada,
  **pergunta o horário preferido e cria a tarefa agendada diária** nesse
  horário e fuso (seção 8, texto de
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
  texto com o modelo atual) e grava a nova versão instalada.
- A implementação em [`reference/`](reference/) roda com dados fictícios de
  demonstração e marcações só na memória: ela fixa visual e comportamento,
  mas quem instala deve **reutilizá-la como base** do espaço de verdade,
  ligando o `adapter` de `app.js` às ações reais (carregar, marcar
  visto/já fiz persistente, classificar, atualizar, adicionar/editar/
  remover) e ao agendamento — não entregar uma página estática nem
  redesenhar a interface.

## 10. O que este projeto não faz

- Não baixa nem republica o conteúdo dos posts; guarda apenas os dados
  extraídos e o link para o post original.
- Não mexe em coleções preexistentes da pessoa nem remove salvos — elas só
  são lidas para aparecer na tela inicial marcadas como dela.
- Não inventa título nem descrição de item simples: resume fielmente o que
  a fonte mostra.
- Não classifica o backlog antigo sem a pessoa pedir (botão ou chat); a
  tarefa diária só classifica os salvos novos do dia, no horário que a
  pessoa escolheu na instalação.
- Não insiste contra o limite do Instagram: em 429, para, salva o
  parcial e reporta, sem retry na mesma sessão.
- Não promete disponibilidade em plataforma nenhuma sem confirmação para o
  Brasil na data da verificação.
