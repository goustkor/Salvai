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
  O orçamento da seção 2 (levas de até 50, diária de até 20, uma coleção
  por vez, parar no primeiro 429) é a regra de segurança calibrada pela
  observação real. Se uma instalação observar um comportamento diferente
  (429 muito antes ou muito depois), registre no espaço dela e ajuste o
  ritmo para baixo — nunca para cima sem evidência.

## 2. Orçamento prático de requisições (regra do projeto)

Trate estes tetos como **orçamento de segurança**, não como garantia de
que o Instagram aceita tudo isso sempre:

| Operação | Orçamento por execução |
| --- | --- |
| Instalação / primeira leva | Até **50 posts** inspecionados e classificados (uma leva). Coleta de itens simples das categorias comuns/preexistentes: **uma coleção por vez**, reaproveitando o que a classificação já leu — sem reler post já inspecionado. Se a coleta de categorias estourar o orçamento, ela continua em outra sessão (ver seção 3). |
| Botão "Classificar próximos 50" | **Uma leva de até 50** salvos sem coleção por clique. Nunca duas levas em paralelo, nunca enfileirar a próxima sozinho. |
| Tarefa diária | Só os **salvos novos desde a última verificação** (normalmente poucos). Teto de segurança: se houver mais de **20 novos** acumulados, classifique no máximo 20 e deixe o restante para o dia seguinte ou para o botão — não transforme a tarefa diária numa leva do backlog antigo. |
| Coleta/atualização de categorias | Uma coleção por vez; itens já conhecidos (pelo link do post) **não são relidos**. Só entram itens novos da coleção. |
| Atualização IMDb/onde assistir | Não usa o Instagram; mesmo assim, refresque em lotes e só o que estiver vencido, sem martelar as fontes. |

Regras gerais, sempre:

1. **Reutilize resultados.** Nunca repita uma chamada igual na mesma
   tarefa. O que já foi lido (post, coleção, contagem) fica em cache no
   espaço/arquivo de trabalho e é a fonte das etapas seguintes.
2. **Uma coisa por vez.** Uma leva, uma coleção, uma operação de escrita
   por vez. Nada de disparar coletas em paralelo "para adiantar".
3. **Espaçe as sessões pesadas.** Instalação, coleta completa de
   categorias e levas do botão são operações pesadas: não empilhe duas
   na mesma sessão se puder evitar. A tarefa diária é leve por desenho
   (só novidades).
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
  2. **Classifica só esses novos** nas coleções/categorias, seguindo as
     regras de classificação do `SPEC.md` (inspecionar cada post, manter
     nos Salvos, não mexer em coleções preexistentes, criar coleção só
     quando nenhuma servir, relatar baixa confiança). A autorização para
     isso é a própria instalação com o horário escolhido — a pessoa
     sabe que a tarefa classifica as novidades do dia.
  3. Atualiza o dashboard: novos filmes/séries e receitas entram nas
     áreas especiais (com IMDb, capa `poster_url`, trailer oficial
     `trailer_url` e onde assistir quando confirmados — nunca inventar
     trailer), itens
     simples novos entram nas categorias comuns, contagens e progresso
     são atualizados, sem duplicar.
  4. Refresca nota do IMDb, capa (`poster_url`), `trailer_url` (só
     trailer oficial confirmado) e onde assistir dos títulos existentes,
     preservando marcações de visto/já fiz.
  5. Respeita o orçamento da seção 2 e as regras de limite da seção 3.
     Se bater 429, para, salva o parcial e reporta — sem retry.
  6. Se não houver nada novo, **silêncio** (ou um resumo curto, se a
     pessoa tiver pedido resumo diário). Se houver novidade, resumo
     curto: quantos salvos novos, para quais categorias foram e
     classificações de baixa confiança.
- **O que a tarefa NÃO faz:** não ataca o **backlog antigo** (salvos sem
  coleção de antes da última verificação/da instalação). Backlog só anda
  pelo botão "Classificar próximos 50" ou por pedido explícito no chat.
  Se um dia houver novidades demais (> 50), ela classifica até 50 e
  avisa que sobrou para o botão/dia seguinte.
- **Atualização de instalações antigas:** se o espaço ainda não tiver a
  tarefa diária, a atualização a cria (perguntando o horário); se já
  tiver, **não duplica** — só confere se o texto dela está alinhado com
  o modelo atual e ajusta se a pessoa concordar.

## 5. Botão "Classificar próximos 50" (especificação completa)

É o **único caminho do backlog antigo**: salvos sem coleção que já
existiam antes. Quem instala recria o botão exatamente assim:

- **Onde fica:** **somente** na faixa de classificação da **tela
  inicial de categorias** (progresso + botão logo ao abrir), junto do
  texto "X de Y classificados · faltam Z", da barra de progresso e do
  status. **Não aparece dentro de categoria** (catálogo de
  filmes/séries, receitas, lista simples) **nem na ficha** de
  título/receita.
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
  regras do `SPEC.md` seção 6: inspecionar cada post, coleção mais
  adequada, criar coleção só quando nenhuma servir, manter nos Salvos e
  nas coleções existentes, não renomear/remover nada, enriquecer
  filmes/séries e receitas, criar itens simples das categorias comuns e
  registrar baixa confiança. A página reconsulta o estado periodicamente
  até a leva terminar (a referência usa 8s).
- **Sem duplicar:** item já no dashboard (mesmo link de post) é
  atualizado, não duplicado; post já em alguma coleção — inclusive
  preexistente — não entra na leva. **Agrupar por título/receita:** post
  novo de filme/série ou receita que **já tem ficha** não cria ficha
  duplicada — entra na lista **`fontes`** da ficha existente (link +
  autor + descrição curta quando conhecidos, deduplicado pelo link),
  preservando marcações e enriquecimento. Mesma regra na tarefa diária.
- **Autorização:** o clique da pessoa é a autorização daquela leva. O
  botão nunca roda sozinho, nunca enfileira a leva seguinte e a tarefa
  diária não o substitui para o backlog.
