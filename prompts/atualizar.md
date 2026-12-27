# Prompt de atualização

Copie o texto abaixo e cole no seu Muse, junto com o link (ou a pasta) deste
repositório já na versão nova. Troque `<LINK_DO_REPOSITORIO>` pelo endereço do
repositório.

---

Quero atualizar o meu espaço "Salvaí" para a versão nova deste
repositório: <LINK_DO_REPOSITORIO>

Faça o seguinte:

1. Leia a versão instalada gravada no meu espaço e compare com o arquivo
   `VERSION` do repositório. Se forem iguais, me avise que já estou na versão
   mais nova e pare por aí.
2. Leia o `CHANGELOG.md` e identifique tudo o que mudou entre a minha versão
   instalada e a versão do repositório. Leia também o `SPEC.md`, o
   `OPERACAO.md` (limites do Instagram, tarefa diária e botão de
   classificação), os esquemas
   em `schema/` e a implementação de referência em `reference/` atualizados.
3. Aplique as mudanças no meu espaço existente reutilizando a implementação
   de `reference/` como base fiel (sem redesenhar do zero) — o repositório
   é a fonte da verdade do front-end e o meu espaço é só a instância com os
   meus dados; visual, comportamento, botões, rotina diária e esquema de
   dados vêm da versão nova — **preservando todos os meus dados**:
   filmes/séries, faixas de música, receitas, categorias e itens
   simples, progresso de classificação e as marcações de "visto",
   "já fiz" e "favorita". Não recrie o espaço
   do zero e não apague nem sobrescreva meus itens. Se o esquema tiver
   mudado, migre os dados mantendo esses campos. Se a versão nova trouxer
   a tela inicial de categorias (ou mudar as categorias), colete nome,
   contagem e itens simples (título curto, breve descrição resumida
   fielmente da fonte sem inventar, autor, tipo e link) das categorias
   comuns e das coleções que eu já tinha — marcadas como minhas — a partir
   das coleções já classificadas/preexistentes, só leitura. **Na
   atualização para a 1.9.0** (Música vira categoria especial estilo
   Spotify): migre o registro da categoria Música do projeto de comum
   para especial (`area: "musica"`, preservando nome e contagem) e
   transforme os itens simples que ela já tinha em **faixas a
   identificar** (título provisório, autor e descrição preservados
   como fonte, link do post como chave — sem inventar música/artista;
   identificação e enriquecimento com capa, duração, player oficial
   Spotify/YouTube e letra em trecho + link acontecem depois, pelo
   botão e pela tarefa diária, dentro dos tetos). Se eu já tiver uma
   coleção **preexistente** chamada Música, ela continua minha, só
   leitura, sem se fundir com a especial.
4. Não reclassifique meus salvos nem mexa nas minhas coleções do Instagram
   como parte da atualização (coletar categorias/itens simples das coleções
   existentes é só leitura e não move post nenhum — e mesmo a leitura
   segue o orçamento de requisições do `OPERACAO.md`: uma coleção por
   vez, reutilizar o que já foi lido, em 429 parar sem retry e reportar
   o parcial; a sincronização gradual do backlog é trabalho da tarefa
   diária, não da atualização), a menos que o changelog
   diga explicitamente que a versão nova exige mexer — e, nesse caso, me
   explique antes e espere meu OK.
5. **Garanta a minha tarefa agendada diária:** se a minha instalação ainda
   não tiver uma, crie agora — me pergunte o horário que eu prefiro
   (sugira um padrão de manhã, ex. 8h), crie no meu fuso com o
   texto-modelo de `prompts/tarefa-diaria.md` e registre horário/fuso no
   espaço. Se eu já tiver a tarefa, **não duplique**: só confira se o
   texto dela está alinhado com o modelo atual (salvos novos primeiro,
   até 20/dia; cota que sobrar sincronizando gradualmente o backlog —
   salvos sem coleção e itens de categorias não listados — dentro do
   teto total de 30 posts/dia; em 429 parar sem retry e retomar no dia
   seguinte sem duplicar; nunca em paralelo com o botão; nomes de
   plataforma de "onde assistir" gravados já normalizados, conforme o
   `SPEC.md` seção 3; enriquecimento de música com identificação
   confirmada, agrupamento por faixa e letra só em trecho inicial
   curto + link, conforme a seção 5) e ajuste se eu
   concordar, sem mudar o horário que eu já escolhi. Dados já gravados
   com variante de plataforma não precisam de migração: o front-end
   normaliza na exibição (chip/filtro) e o enriquecimento futuro
   grava o nome já normalizado.
6. Ao terminar, grave a nova versão instalada no espaço e me resuma: de qual
   versão eu saí, para qual fui, o que mudou no meu dashboard, a situação
   da tarefa diária (criada agora com horário X, ou já existia) e a confirmação
   de que meus dados e marcações continuam lá.
