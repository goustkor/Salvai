# Prompt de instalação

Copie o texto abaixo e cole no seu Muse, junto com o link (ou a pasta) deste
repositório. Troque `<LINK_DO_REPOSITORIO>` pelo endereço do repositório.

---

Quero instalar o projeto "Salvaí" no meu Muse, a partir deste
repositório: <LINK_DO_REPOSITORIO>

Faça o seguinte:

1. Leia o `README.md`, o `SPEC.md`, o `OPERACAO.md` (limites de
   requisição do Instagram, tarefa diária e especificação completa do
   botão de classificação — leitura obrigatória antes de tocar no meu
   Instagram), os esquemas em `schema/` e a
   implementação de referência em `reference/` do repositório. Eles são o
   modelo distribuível recriado fielmente — não é o código interno do
   espaço de ninguém e não há dados de outra pessoa para copiar (os itens
   de `reference/demo-data.js` são fictícios e NÃO devem entrar no meu
   catálogo).
2. Crie um espaço full-stack chamado "Salvaí" na minha conta
   **reutilizando a implementação de `reference/` como base visual e
   comportamental fiel** (`index.html`, `styles.css`, `app.js`) — o
   repositório é a fonte da verdade do front-end e o meu espaço é só a
   instância com os meus dados: **tela inicial de categorias** como
   primeira tela (especiais Filmes e séries, Música e Receitas em
   largura total com ícone à esquerda e título à direita, demais
   categorias em grade com nome e quantidade, coleções que eu já tinha
   marcadas como minhas), lista simples clicável das categorias comuns
   (título curto + breve descrição + autor/tipo, clique abre o post),
   voltar às categorias de qualquer área (inclusive pelo botão voltar
   do aparelho, que fecha a camada atual: ficha/player > busca > menu >
   categoria > início), barra fixa, logo SALVAÍ
   vermelha, hero cinematográfico com arte tipográfica, faixa de
   classificação com progresso e botão "Classificar próximos 50"
   **somente na tela inicial** (nunca dentro de categoria nem na
   ficha/player),
   chips de filtro (plataforma com nome normalizado: variantes como
   "Netflix Standard with Ads" fundem no chip da plataforma-base),
   fileiras de cards de filme limpos (capa, título,
   ano, estrela+nota no canto), modo grade na
   busca/filtro, fichas de título/receita em tela cheia no celular com
   pôster expansível e trailer oficial quando confirmado, onde assistir no
   Brasil (assinatura/aluguel/compra) quando confirmado, **música
   estilo Spotify** (lista de faixas com capa, título, artista e
   duração confirmada, coração de favorita persistente, player em
   tela cheia com embed oficial Spotify/YouTube quando confirmado +
   botão abrir fora, letra em trecho inicial curto + link para a
   fonte, faixa a identificar honesta com link do post), receitas
   serifadas com ingredientes marcáveis, marcar visto/já fiz/favorita,
   edição/remoção e adição manual. O botão **"Classificar próximos 50"**
   precisa nascer completo, como especificado no `OPERACAO.md` seção 5:
   na faixa de classificação **somente da tela inicial de categorias**,
   estados pronto/classificando/concluído/erro/limite com os textos e o
   comportamento de parcial honesto, disparando em segundo plano a leva
   de até 50 salvos sem coleção sem duplicar itens — ele é o caminho
   manual para acelerar meu backlog antigo (a tarefa diária já o
   sincroniza aos poucos, item 4). **Não
   redesenhe nem reinterprete a interface do zero**; adapte só o
   necessário à plataforma do espaço e ligue o `adapter` de `app.js` à
   persistência e às ações reais (banco do espaço, classificação em
   segundo plano, atualização). O catálogo nasce vazio.
3. Grave no espaço a versão instalada, lendo o arquivo `VERSION` do
   repositório, para eu poder atualizar depois sem perder meus dados.
4. **Crie a minha tarefa agendada diária** (parte obrigatória da
   instalação): me pergunte o horário que eu prefiro para ela rodar
   (sugira um padrão de manhã, ex. 8h, se eu não tiver preferência) e
   crie a tarefa diária nesse horário, no meu fuso, usando o
   texto-modelo de `prompts/tarefa-diaria.md` adaptado à minha conta.
   Ela vai ler os salvos novos desde a última verificação e
   classificá-los primeiro (prioridade 1, até 20 novos/dia); com a cota
   que sobrar, dentro do teto total de 30 posts/dia, vai sincronizar
   gradualmente o que falta (backlog de salvos sem coleção e itens de
   categorias ainda não listados), atualizar o dashboard e refrescar
   IMDb/Rotten Tomatoes/onde assistir e o enriquecimento das faixas de
   música, respeitando os limites do `OPERACAO.md` — em
   429, parar sem retry e retomar no dia seguinte sem duplicar, e nunca
   em paralelo com o botão. Ao criar essa tarefa no horário que eu
   escolher, eu autorizo esse comportamento. Registre horário e fuso no
   registro de instalação do espaço.
5. Conecte o meu Instagram (peça minha autorização se precisar) e classifique
   a primeira leva: os 50 salvos mais recentes ainda sem coleção, seguindo as
   regras do `SPEC.md` e o orçamento de requisições do `OPERACAO.md`
   (uma coleção por vez, reutilizar o que já foi lido, gravar progresso
   parcial; se bater o limite 429, pare tudo sem retry, salve o parcial
   e me reporte o que entrou e o que faltou) — inspecionar cada post, manter tudo nos Salvos e nas
   coleções que eu já tenho, não renomear nem remover nada, criar coleção só
   quando nenhuma existente servir, e me relatar as classificações de baixa
   confiança. Registre também as coleções que eu já tinha antes do projeto
   como categorias preexistentes (só leitura, marcadas como minhas na tela
   inicial, sem alterar nada nelas).
6. Para os filmes/séries dessa leva, enriqueça com IMDb, Rotten Tomatoes (Tomatometer e público quando publicados, com link; sem nota ou sem correspondência confirmada, fica nulo), capa, sinopse
   curta (`sinopse`, de fonte confiável do título confirmado — nunca
   inventar), trailer oficial (`trailer_url`, só quando confirmado
   para o título e ano exatos — nunca inventar) e onde assistir no
   Brasil somente quando a correspondência estiver confirmada, gravando
   os nomes de plataforma **já normalizados** e deduplicados por grupo
   (regra e lista de sufixos no `SPEC.md` seção 3: ex.: "Netflix
   Standard with Ads" grava como Netflix, "HBO Max Amazon Channel"
   como HBO Max; "Prime Video", "Claro tv+" e "Apple TV Store" não
   mudam); o que não der
   para confirmar fica como "título a confirmar", sem ficha. Para as
   **músicas** dessa leva, identifique música e artista só com
   confirmação a partir do post e enriqueça a faixa (capa, duração,
   álbum/ano, player oficial no Spotify ou YouTube — o que estiver
   confirmado para música + artista + versão compatíveis — e letra
   via Genius/Letras.mus.br guardando só trecho inicial curto + link
   para a fonte, ou embed oficial permitido; **nunca** a letra
   completa de fonte não licenciada), agrupando posts da mesma música
   numa faixa só com as fontes em "Posts que eu salvei"; sem
   identificação confirmada, a faixa entra como "música a identificar"
   (item simples com link do post, sem artista/capa/duração/player/
   letra) — **nunca invente correspondência**, inclusive de versão
   (cover/ao vivo/remix sem player daquela interpretação fica sem
   player). Para as
   receitas, extraia ingredientes e preparo da fonte, sem inventar nada.
   Para as **categorias comuns** (e as preexistentes), colete nome,
   contagem e os **itens simples** de cada uma — título curto, breve
   descrição resumida fielmente da fonte (sem inventar), autor, tipo e link
   do post — para montar a tela inicial e as listas simples.
7. No fim, me mostre o espaço pronto abrindo na tela inicial de categorias,
   o progresso (quantos classificados de quantos salvos no total), o
   resumo da primeira leva por coleção e a confirmação da tarefa diária
   criada, com o horário e o fuso que eu escolhi.

Não classifique além da primeira leva de 50 durante a instalação sem eu
pedir — depois dela, o backlog anda aos poucos pela tarefa diária
(novos primeiro, teto total de 30 posts/dia) e mais rápido pelo botão
"Classificar próximos 50", quando eu clicar.
