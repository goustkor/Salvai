# Operação — limites do Instagram, tarefa diária e botão de classificação

Documento para a IA que instala, atualiza ou opera um espaço Salvaí. Ele
registra o que foi **observado na prática** sobre os limites de requisição
do Instagram e as regras de segurança para não bater neles, além do
comportamento esperado da tarefa diária e do botão "Classificar próximos
50". Leia este arquivo **antes** de qualquer leitura ou escrita no
Instagram da pessoa.

## 1. Limites do Instagram: o que se sabe (e o que não se sabe)

Não existe um número oficial público de "X requisições por hora" que este
projeto possa prometer. **Não invente um limite oficial.** O que existe é
observação prática e regra de segurança:

- **Observado em uso real (dez/2025):** numa mesma sessão com muita
  leitura acumulada, a coleta dos itens das coleções foi interrompida por
  **429 (rate limit)** depois de listar cerca de **31 itens de 7
  coleções**. Ou seja: o limite aparece depois de **algumas dezenas** de
  chamadas individuais de post/perfil/coleção numa sessão — não depois de
  centenas.
- Chamadas de listagem (salvos, coleções) contam menos; o que pesa é
  **abrir post por post** (inspecionar, ler legenda, coletar item simples)
  e **escrever** (criar coleção, adicionar post a coleção).
- O limite é da conta/sessão da pessoa, não do projeto: se a IA gastar o
  orçamento, quem fica temporariamente limitado é a conta dela. Por isso
  o orçamento abaixo é conservador de propósito.

### O que a pesquisa pública mostra (consultado em 2026-12-25)

- A **API oficial** do Instagram (contas profissionais) tem limite
  publicado pela Meta: para a maioria dos endpoints, chamadas em 24h =
  **4.800 × impressões da conta**; Business Discovery e Hashtag Search
  usam **200 × usuários do app por hora**; publicação, 100 posts/24h.
  Referências que citam a documentação da Meta:
  [Adeli](https://www.tryadeli.com/blog/instagram-api-rate-limit),
  [API for Agents](https://apiforagents.dev/guides/is-the-instagram-api-free),
  [CaptAPI](https://captapi.com/blog/instagram-api-cost).
- **Esse limite oficial não é o nosso caso.** O Salvaí lê os salvos e as
  coleções da conta pessoal da pessoa pela conexão do Muse dela — não é
  a API oficial de contas profissionais. Para esse tipo de acesso a Meta
  **não publica um número** de requisições; o limite é aplicado de forma
  dinâmica (conta, sessão, ritmo, histórico) e aparece como **429**.
  Guias de terceiros falam em "cerca de 200 requisições/hora" para
  acessos não oficiais, mas isso é estimativa de praticantes, não regra
  da Meta — e a nossa observação real (429 após algumas dezenas de
  chamadas individuais numa sessão pesada) mostra que, para abrir post
  por post, o teto prático é bem menor que isso.
- Conclusão do projeto: **não existe "limite certinho" para prometer**.
  O orçamento da seção 2 (levas de até 50; diária de até 30 posts no
  total, com os novos limitados a 20 e a cota que sobrar para o backlog;
  uma coleção por vez; parar no primeiro 429) é a regra de segurança
  calibrada pela observação real. Se uma instalação observar um comportamento diferente
  (429 muito antes ou muito depois), registre no espaço dela e ajuste o
  ritmo para baixo — nunca para cima sem evidência.

## 2. Orçamento prático de requisições (regra do projeto)

Trate estes tetos como **orçamento de segurança**, não como garantia de
que o Instagram aceita tudo isso sempre:

| Operação | Orçamento por execução |
| --- | --- |
| Instalação / primeira leva | Até **50 posts** inspecionados e classificados (uma leva). Coleta de itens simples das categorias comuns/preexistentes: **uma coleção por vez**, reaproveitando o que a classificação já leu — sem reler post já inspecionado. Se a coleta de categorias estourar o orçamento, ela continua em outra sessão (ver seção 3). |
| Botão "Classificar próximos 50" | **Uma leva de até 50** salvos sem coleção por clique. Nunca duas levas em paralelo, nunca enfileirar a próxima sozinho. |
| Tarefa diária | **Prioridade 1: salvos novos desde a última verificação**, até **20 novos/dia**. A cota que sobrar **sincroniza gradualmente o backlog** (salvos ainda sem coleção e itens de categorias ainda não listados). **Teto diário total conservador: até 30 posts/dia** somando novos + backlog (ex.: 0 novos = até 30 de backlog; 20 novos = até 10 de backlog). Cada post inspecionado/coletado conta 1. Nunca em paralelo com o botão. |
| Coleta/atualização de categorias | Uma coleção por vez; itens já conhecidos (pelo link do post) **não são relidos**. Só entram itens novos da coleção. |
| Atualização IMDb/Rotten Tomatoes/onde assistir; enriquecimento de música (Spotify/YouTube/Genius/Letras.mus.br) | Não usa o Instagram; mesmo assim, refresque em lotes e só o que estiver vencido/faltando, sem martelar as fontes. Player e letra de faixa só com correspondência confirmada (música + artista + versão); letra nunca completa de fonte não licenciada — trecho inicial curto + link, ou embed oficial permitido (`SPEC.md` seção 5). |

Regras gerais, sempre:

1. **Reutilize resultados.** Nunca repita uma chamada igual na mesma
   tarefa. O que já foi lido (post, coleção, contagem) fica em cache no
   espaço/arquivo de trabalho e é a fonte das etapas seguintes.
2. **Uma coisa por vez.** Uma leva, uma coleção, uma operação de escrita
   por vez. Nada de disparar coletas em paralelo "para adiantar".
3. **Espaçe as sessões pesadas.** Instalação, coleta completa de
   categorias e levas do botão são operações pesadas: não empilhe duas
   na mesma sessão se puder evitar. A tarefa diária é contida por
   desenho (teto total de 30 posts/dia, seção 4) e **nunca roda em
   paralelo com uma leva do botão** — nem o botão durante a diária.
4. **Registre progresso parcial.** A cada item classificado/coletado,
   grave o resultado (coleção, categoria, item, link) antes de seguir.
   Se parar no meio, o que foi feito está salvo e a retomada continua de
   onde parou, **sem duplicar** (o link do post é a chave de
   deduplicação) e sem reler o que já foi lido.
5. **Contagem não é desculpa para reler.** Para saber quantos salvos
   existem ou quantos itens uma coleção tem, use a contagem da listagem;
   não abra item por item só para contar.

## 3. Quando bater no limite (429) ou der erro (500 e afins)

- **429 = parar tudo.** No primeiro 429, interrompa **todas** as chamadas
  ao Instagram daquela tarefa. Sem retry, sem "esperar 30 segundos e
  tentar de novo", sem trocar de endpoint para continuar. O limite é da
  conta da pessoa; insistir piora.
- **Reporte o parcial com honestidade:** o que foi concluído (quantos
  posts classificados/coletados, em quais coleções), o que ficou
  faltando (quais coleções/itens) e que a causa foi o limite do
  Instagram. No dashboard, categorias com lista incompleta mostram a
  contagem real e o aviso de itens ainda não listados — **nunca**
  complete a lista inventando descrição.
- **Retomada é em outra sessão** (depois de esfriar; na dúvida, no dia
  seguinte ou quando a pessoa pedir de novo), continuando do progresso
  parcial registrado — sem recomeçar do zero e sem reler o que já foi
  coletado.
- **500/erro transitório isolado:** uma única nova tentativa daquela
  chamada é aceitável; se repetir, trate como 429: pare, salve o
  parcial e reporte.
- Erro de escrita (adicionar à coleção falhou): **não** marque o post
  como classificado no dashboard. Classificado é só o que entrou na
  coleção de verdade.

## 4. Tarefa agendada diária (parte obrigatória da instalação)

A instalação **cria** uma tarefa agendada diária no Muse da pessoa. Sem
ela, o Salvaí fica parado no dia da instalação.

- **Horário escolhido pela pessoa.** Na instalação, pergunte o horário
  preferido (sugira um padrão de manhã, ex.: **8h**, se ela não tiver
  preferência) e crie a tarefa nesse horário, **no fuso horário dela**.
  Registre horário e fuso no registro de instalação do espaço
  (`schema/instalacao.schema.json`, campo `tarefa_diaria`).
- **Texto da tarefa:** use o modelo completo em
  [`prompts/tarefa-diaria.md`](prompts/tarefa-diaria.md), adaptando conta,
  horário e fuso. Não improvise um texto mais fraco.
- **O que a tarefa faz, todo dia:**
  1. Lê os salvos **novos desde a última verificação** (o espaço guarda
     a data/hora da última verificação e os links já conhecidos).
  2. **Classifica os novos primeiro (prioridade 1)**, nas
     coleções/categorias, seguindo as regras de classificação do
     `SPEC.md` (inspecionar cada post, manter nos Salvos, não mexer em
     coleções preexistentes, criar coleção só quando nenhuma servir,
     relatar baixa confiança). **Teto de 20 novos/dia**: se houver mais,
     classifica os 20 mais recentes e o excedente continua prioridade
     no dia seguinte (ou anda pelo botão). A autorização para isso — e
     para a sincronização gradual do item 3 — é a própria instalação
     com o horário escolhido: a pessoa sabe que a tarefa classifica as
     novidades do dia e usa a cota que sobrar para o que falta.
  3. **Usa a cota que sobrar para sincronizar gradualmente o que
     falta**, dentro do **teto diário total de até 30 posts/dia**
     somando novos + backlog (0 novos = até 30 de backlog; 20 novos =
     até 10 de backlog). "O que falta" é, nesta ordem: **(a)** salvos
     ainda **sem coleção** (backlog antigo, mais recentes primeiro),
     classificados com as mesmas regras do item 2; **(b)** **itens de
     categorias ainda não listados** (coleções cuja contagem é maior
     que os itens já no dashboard), coletados como itens simples, uma
     coleção por vez e sem reler itens já conhecidos. Cada post
     inspecionado/coletado conta 1 no teto. O progresso é gravado item
     a item (onde parou, quantos faltam), para o dia seguinte retomar
     de onde parou **sem duplicar** (o link do post é a chave de
     deduplicação).
  4. Atualiza o dashboard: filmes/séries, faixas de música e receitas
     dos novos e do backlog sincronizado entram nas áreas especiais
     (com IMDb, Rotten Tomatoes, capa
     `poster_url`, sinopse curta `sinopse`, trailer oficial
     `trailer_url` e onde assistir quando confirmados — nunca inventar
     sinopse nem trailer), itens simples entram nas
     categorias comuns, contagens e progresso são atualizados, sem
     duplicar. Os nomes de plataforma de "onde assistir" são
     gravados **já normalizados** e deduplicados por grupo (regra e
     lista de sufixos no `SPEC.md` seção 3: ex.: "Netflix Standard
     with Ads" grava como Netflix, "HBO Max Amazon Channel" como
     HBO Max; "Prime Video", "Claro tv+" e "Apple TV Store" não
     mudam). **Música**: identificar música/artista só com
     confirmação a partir do post e enriquecer a faixa (capa,
     duração, álbum/ano, player oficial Spotify/YouTube e letra —
     trecho inicial curto + link para Genius/Letras.mus.br, ou embed
     oficial permitido; nunca a letra completa de fonte não
     licenciada), **agrupando por faixa** (post da mesma música entra
     em `fontes` da faixa existente, preservando a favorita). Sem
     identificação confirmada, a faixa entra como "música a
     identificar" (item simples com link do post, sem
     artista/capa/duração/player/letra) — **nunca inventar
     correspondência**, inclusive de versão (cover/ao vivo/remix sem
     player daquela interpretação fica sem player). Regras completas
     no `SPEC.md` seção 5.
  5. Refresca nota do IMDb, notas do Rotten Tomatoes (só com correspondência confirmada e nota publicada; sem nota, fica nulo), capa (`poster_url`), sinopse curta
     (`sinopse`, preenchendo a confirmada de quem ainda não tem),
     `trailer_url` (só trailer oficial confirmado) e onde assistir dos
     títulos existentes, preservando marcações de visto/já fiz —
     gravando os nomes de plataforma já normalizados, o que corrige
     aos poucos variantes antigas. Nas faixas de música, completa aos
     poucos identificação, capa, duração, player e letra que faltarem
     e estiverem confirmados, preservando as favoritas.
  6. Respeita o orçamento da seção 2 e as regras de limite da seção 3.
     **Se bater 429, para imediatamente, sem retry**, registra o
     progresso parcial e retoma no dia seguinte sem duplicar.
  7. Se não houver nada novo nem avanço do backlog, **silêncio** (ou um
     resumo curto, se a pessoa tiver pedido resumo diário). Se houver
     novidade ou sincronização, resumo curto: quantos salvos novos e
     quantos de backlog foram tratados, para quais categorias foram,
     quanto ainda falta e classificações de baixa confiança.
- **Limites da tarefa:** ela **não passa dos tetos** (20 novos/dia; 30
  posts/dia no total) nem se transforma numa leva de 50 — acelerar o
  backlog continua sendo o botão "Classificar próximos 50" ou pedido
  explícito no chat. **Nunca roda em paralelo com o botão**: se uma
  leva do botão estiver em andamento no horário da diária, ela pula a
  leitura/classificação do Instagram naquele dia, registra o motivo e
  retoma no dia seguinte; o botão, por sua vez, não inicia uma leva
  enquanto a diária estiver rodando.
- **Atualização de instalações antigas:** se o espaço ainda não tiver a
  tarefa diária, a atualização a cria (perguntando o horário); se já
  tiver, **não duplica** — só confere se o texto dela está alinhado com
  o modelo atual (novos com prioridade e teto de 20/dia, cota restante
  para o backlog, teto total de 30 posts/dia, parar em 429 sem retry,
  nunca em paralelo com o botão, nomes de plataforma gravados já
  normalizados, enriquecimento de música com identificação
  confirmada, agrupamento por faixa e letra só em trecho + link) e
  ajusta se a pessoa concordar, sem mudar o horário já escolhido.

## 5. Botão "Classificar próximos 50" (especificação completa)

É o **caminho manual para acelerar o backlog antigo** (salvos sem
coleção que já existiam antes): a tarefa diária já sincroniza esse
backlog aos poucos, dentro do teto de 30 posts/dia (seção 4), e o botão
serve para avançar mais rápido quando a pessoa quiser. Quem instala
recria o botão exatamente assim:

- **Onde fica:** **somente** na faixa de classificação da **tela
  inicial de categorias** (progresso + botão logo ao abrir), junto do
  texto "X de Y classificados · faltam Z", da barra de progresso e do
  status. **Não aparece dentro de categoria** (catálogo de
  filmes/séries, música, receitas, lista simples) **nem na
  ficha/player** de título/receita/faixa.
- **Rótulo:** "Classificar próximos 50"; se faltarem menos de 50,
  "Classificar os N que faltam"; se não faltar nenhum, botão desabilitado
  "✓ Tudo classificado".
- **Estados:**
  - *Pronto:* botão habilitado, status vazio ou com o resumo da última
    leva ("Última leva: N classificados.").
  - *Classificando:* ao clicar, o botão desabilita com spinner e
    "Classificando…", status explica que leva alguns minutos e que pode
    fechar e voltar depois. Cliques repetidos não disparam outra leva;
    o botão de atualizar também fica bloqueado durante a leva.
  - *Concluído:* progresso, contagens das categorias e listas atualizam
    sem recarregar a página e sem duplicar itens; status mostra quantos
    foram classificados na leva; classificações de baixa confiança são
    relatadas à pessoa.
  - *Erro ao começar:* botão volta a habilitar e o status diz que não
    conseguiu começar e para tentar de novo. Nada é marcado como
    classificado.
  - *Limite/erro no meio (parcial):* a leva para (429 = parar tudo, seção
    3), o que já entrou nas coleções fica classificado e aparece no
    dashboard, o progresso reflete só o parcial real, e o status avisa
    com honestidade — ex.: "O Instagram limitou as consultas: N
    classificados nesta leva. Tente continuar mais tarde." O botão volta
    a habilitar para uma nova tentativa **em outra sessão**, nunca
    retry automático.
- **O que dispara:** em segundo plano, a classificação dos próximos até
  50 salvos ainda sem coleção (os mais recentes primeiro), seguindo as
  regras do `SPEC.md` seção 7: inspecionar cada post, coleção mais
  adequada, criar coleção só quando nenhuma servir, manter nos Salvos e
  nas coleções existentes, não renomear/remover nada, enriquecer
  filmes/séries, faixas de música e receitas (gravando os nomes de
  plataforma de "onde assistir" **já normalizados** e deduplicados
  por grupo — `SPEC.md` seção 3; música só com identificação
  confirmada, capa/duração/player oficial/letra em trecho + link —
  `SPEC.md` seção 5, nunca inventar correspondência), criar itens
  simples das categorias comuns e registrar baixa confiança. A página
  reconsulta o estado periodicamente até a leva terminar (a
  referência usa 8s).
- **Sem duplicar:** item já no dashboard (mesmo link de post) é
  atualizado, não duplicado; post já em alguma coleção — inclusive
  preexistente — não entra na leva. **Agrupar por título/receita/
  faixa:** post novo de filme/série, receita ou música que **já tem
  ficha/faixa** não cria duplicada — entra na lista **`fontes`** da
  existente (link + autor + descrição curta quando conhecidos,
  deduplicado pelo link), preservando marcações (visto, já fiz,
  favorita) e enriquecimento. Mesma regra na tarefa diária.
- **Autorização:** o clique da pessoa é a autorização daquela leva. O
  botão nunca roda sozinho, nunca enfileira a leva seguinte e **não
  roda em paralelo com a tarefa diária** (nem a diária durante uma
  leva): se um dos dois estiver em andamento, o outro espera a próxima
  oportunidade, sem enfileirar classificação. A diária sincroniza o
  backlog gradualmente dentro dos tetos dela; o botão é o atalho manual
  para acelerar.
