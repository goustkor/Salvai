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

Todo dia, nesta ordem:

1. **Leia só as novidades.** Consulte os salvos do Instagram e identifique
   os posts salvos **desde a última verificação** registrada no espaço
   Salvaí (data/hora + links já conhecidos). Não releia posts já
   conhecidos nem itens já classificados/coletados: reutilize o que o
   espaço já guarda e nunca repita uma chamada igual.
2. **Classifique só os novos.** Para cada salvo novo, inspecione o post
   (imagem/vídeo, legenda e contexto) e adicione-o à coleção mais
   adequada, seguindo as regras do Salvaí: manter o post nos Salvos e em
   qualquer coleção em que ele já esteja; **não alterar coleções que a
   pessoa já tinha** antes do projeto; criar coleção nova somente quando
   nenhuma existente servir; não renomear, remover ou apagar nada.
   Registre as classificações de baixa confiança para relatar.
   - **Não ataque o backlog antigo.** Salvos sem coleção de antes da
     última verificação/da instalação só são classificados pelo botão
     "Classificar próximos 50" ou por pedido explícito da pessoa.
   - **Teto de segurança:** no máximo 20 posts novos classificados por
     execução. Se houver mais, classifique os 50 mais recentes e avise
     que sobraram novidades para o dia seguinte ou para o botão.
3. **Atualize o dashboard.** Novos filmes/séries e receitas entram nas
   áreas especiais — IMDb, capa/pôster oficial (`poster_url`), trailer
   oficial (`trailer_url`, ex.: YouTube/Vimeo do estúdio/distribuidora,
   só quando confirmado para o título e ano exatos — nunca inventar nem
   usar trailer de outro título) e onde assistir no Brasil somente
   quando a correspondência estiver confirmada, receita sem inventar ingrediente
   ou passo. Itens novos das categorias comuns entram como item simples
   (título curto, breve descrição resumida fielmente da fonte, autor,
   tipo e link). Atualize contagens das categorias e o progresso, sem
   duplicar nada (o link do post é a chave de deduplicação) e sem apagar
   marcações de "visto" / "já fiz". **Agrupe por título/receita:** post
   novo de filme/série ou receita que já tem ficha não duplica a ficha —
   acrescente o post à lista `fontes` dela (link + autor + descrição
   curta quando conhecidos, sem repetir link), para a seção "Posts que
   eu salvei" mostrar todos os posts daquele título.
4. **Refresque o catálogo.** Atualize nota do IMDb, capa (`poster_url`, só de título confirmado),
   `trailer_url` (preencha quando um trailer oficial confirmado
   aparecer; sem confirmação, deixe nulo) e onde assistir dos
   títulos existentes que estiverem vencidos, registrando a data da
   verificação e preservando as marcações.
5. **Respeite os limites do Instagram** (ver `OPERACAO.md` do
   repositório): orçamento conservador, uma coleção/operação por vez,
   progresso parcial gravado item a item. **Se receber 429, pare todas
   as chamadas ao Instagram imediatamente, sem retry**, salve o que já
   foi feito e reporte o parcial: o que entrou, o que ficou faltando e
   que a causa foi o limite. A retomada é na execução do dia seguinte ou
   quando a pessoa pedir — nunca insistindo na mesma sessão.
6. **Registre a verificação.** Grave no espaço a data/hora desta
   verificação e os links tratados, para amanhã ler só o que for novo de
   verdade. Se a execução parar no meio por limite/erro, registre até
   onde foi, para não perder nem duplicar trabalho.
7. **Reporte com economia.** Se não houve salvo novo nem mudança
   relevante, fique em silêncio (a menos que a pessoa tenha pedido
   resumo diário). Se houve novidade, mande um resumo curto: quantos
   salvos novos, para quais categorias foram, progresso atualizado e
   classificações de baixa confiança, se houver.
