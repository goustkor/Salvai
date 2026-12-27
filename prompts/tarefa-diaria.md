# Tarefa agendada diária — modelo

Este é o texto-modelo da tarefa diária que a instalação do Salvaí cria no
Muse da pessoa. Quem instala copia o texto abaixo para a tarefa agendada,
adaptando `<CONTA>`, `<HORARIO>` e `<FUSO>` — e agenda a tarefa para rodar
**todo dia no horário escolhido pela pessoa** (padrão sugerido: 8h da
manhã, no fuso dela). As regras de limite estão em
[`OPERACAO.md`](../OPERACAO.md); o comportamento geral, no
[`SPEC.md`](../SPEC.md).

---

Tarefa diária do Salvaí — conta do Instagram: <CONTA> · horário: <HORARIO>
(<FUSO>).

Todo dia, nesta ordem — **tetos do dia: no máximo 20 salvos novos e, no
total, até 30 posts** (novos + backlog; ver item 3). Se uma leva do botão
"Classificar próximos 50" estiver em andamento no seu horário, **não
rode em paralelo**: pule a leitura/classificação do Instagram neste dia,
registre o motivo e retome amanhã.

1. **Leia as novidades primeiro.** Consulte os salvos do Instagram e
   identifique os posts salvos **desde a última verificação** registrada
   no espaço Salvaí (data/hora + links já conhecidos). Não releia posts
   já conhecidos nem itens já classificados/coletados: reutilize o que o
   espaço já guarda e nunca repita uma chamada igual.
2. **Classifique os novos (prioridade 1), até 20 por dia.** Para cada
   salvo novo, inspecione o post (imagem/vídeo, legenda e contexto) e
   adicione-o à coleção mais adequada, seguindo as regras do Salvaí:
   manter o post nos Salvos e em qualquer coleção em que ele já esteja;
   **não alterar coleções que a pessoa já tinha** antes do projeto;
   criar coleção nova somente quando nenhuma existente servir; não
   renomear, remover ou apagar nada. Registre as classificações de
   baixa confiança para relatar. Se houver mais de 20 novos, classifique
   os 20 mais recentes; o excedente continua prioridade amanhã (ou anda
   pelo botão, se a pessoa quiser acelerar).
3. **Use a cota que sobrar para sincronizar gradualmente o que falta.**
   O teto diário **total é de até 30 posts/dia** somando novos + backlog
   (ex.: 0 novos = até 30 de backlog; 20 novos = até 10 de backlog).
   Com a cota restante, trate nesta ordem: **(a)** salvos ainda **sem
   coleção** (backlog antigo, mais recentes primeiro), classificados
   com as mesmas regras do item 2; **(b)** **itens de categorias ainda
   não listados** (coleções cuja contagem é maior que os itens já no
   dashboard), coletados como itens simples, uma coleção por vez e sem
   reler itens já conhecidos. Cada post inspecionado/coletado conta 1
   no teto. Grave o progresso item a item (onde parou e quanto falta)
   para amanhã retomar de onde parou, **sem duplicar** (o link do post
   é a chave de deduplicação).
4. **Atualize o dashboard.** Filmes/séries, faixas de música e
   receitas dos novos e do backlog sincronizado entram nas áreas
   especiais — IMDb, Rotten Tomatoes (Tomatometer e público quando publicados, com link; sem nota publicada ou sem correspondência confirmada, fica nulo — nunca inventar; em séries, registrar se a nota é da série ou de temporada específica), capa/pôster oficial (`poster_url`), sinopse
   curta (`sinopse`, 1 a 3 frases de fonte confiável do título confirmado — nunca inventar), trailer
   oficial (`trailer_url`, ex.: YouTube/Vimeo do estúdio/distribuidora,
   só quando confirmado para o título e ano exatos — nunca inventar nem
   usar trailer de outro título) e onde assistir no Brasil somente
   quando a correspondência estiver confirmada — gravando os nomes de
   plataforma **já normalizados** e deduplicados por grupo (regra e
   lista de sufixos no `SPEC.md` seção 3: ex.: "Netflix Standard with
   Ads" grava como Netflix, "Apple TV Amazon Channel" como Apple TV,
   "HBO Max Amazon Channel" como HBO Max; "Prime Video", "Claro tv+"
   e "Apple TV Store" não mudam, e assinatura/aluguel/compra seguem
   separados) —, receita sem inventar ingrediente
   ou passo. **Música**: identifique música e artista só com
   confirmação a partir do post e enriqueça a faixa (capa, duração,
   álbum/ano, player oficial no Spotify ou YouTube — o que estiver
   confirmado para música + artista + versão compatíveis — e letra
   via Genius/Letras.mus.br guardando só trecho inicial curto + link
   para a fonte, ou embed oficial permitido; **nunca** a letra
   completa de fonte não licenciada, `SPEC.md` seção 5); sem
   identificação confirmada, a faixa entra como "música a identificar"
   (item simples com link do post, sem artista/capa/duração/player/
   letra) — **nunca invente correspondência**, inclusive de versão
   (cover/ao vivo/remix sem player daquela interpretação fica sem
   player, com observação). Itens das categorias comuns (novos ou
   sincronizados do backlog) entram como item simples
   (título curto, breve descrição resumida fielmente da fonte, autor,
   tipo e link). Atualize contagens das categorias e o progresso, sem
   duplicar nada (o link do post é a chave de deduplicação) e sem apagar
   marcações de "visto" / "já fiz" / "favorita". **Agrupe por
   título/receita/faixa:** post novo de filme/série, receita ou música
   que já tem ficha/faixa não duplica — acrescente o post à lista
   `fontes` dela (link + autor + descrição curta quando conhecidos,
   sem repetir link), para a seção "Posts que eu salvei" mostrar
   todos os posts daquele título/faixa.
5. **Refresque o catálogo.** Atualize nota do IMDb, notas do Rotten Tomatoes, capa (`poster_url`, só de título confirmado),
   sinopse curta (`sinopse`; preencha a confirmada dos títulos que ainda não têm, sem inventar),
   `trailer_url` (preencha quando um trailer oficial confirmado
   aparecer; sem confirmação, deixe nulo) e onde assistir dos
   títulos existentes que estiverem vencidos, registrando a data da
   verificação e preservando as marcações. Ao gravar "onde assistir",
   normalize os nomes de plataforma (item 4), corrigindo aos poucos
   variantes antigas. Nas faixas de música, complete aos poucos
   identificação, capa, duração, player e letra que faltarem e
   estiverem confirmados, preservando as favoritas.
6. **Respeite os limites do Instagram** (ver `OPERACAO.md` do
   repositório): tetos de 20 novos/dia e 30 posts/dia no total, uma
   coleção/operação por vez, progresso parcial gravado item a item,
   nunca em paralelo com o botão "Classificar próximos 50". **Se
   receber 429, pare todas as chamadas ao Instagram imediatamente, sem
   retry**, salve o que já foi feito e reporte o parcial: o que entrou,
   o que ficou faltando e que a causa foi o limite. A retomada é na
   execução do dia seguinte, continuando do progresso registrado sem
   duplicar — nunca insistindo na mesma sessão.
7. **Registre a verificação e o progresso.** Grave no espaço a data/hora
   desta verificação, os links tratados e onde a sincronização do
   backlog parou (quantos foram tratados hoje e quantos ainda faltam),
   para amanhã ler só o que for novo de verdade e retomar o backlog sem
   perder nem duplicar trabalho. Se a execução parar no meio por
   limite/erro, registre até onde foi.
8. **Reporte com economia.** Se não houve salvo novo, avanço do backlog
   nem mudança relevante, fique em silêncio (a menos que a pessoa tenha
   pedido resumo diário). Se houve novidade ou sincronização, mande um
   resumo curto: quantos salvos novos e quantos de backlog foram
   tratados, para quais categorias foram, progresso atualizado (quanto
   ainda falta) e classificações de baixa confiança, se houver.
