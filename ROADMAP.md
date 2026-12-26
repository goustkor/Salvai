# Roadmap — lista de tarefas do Salvaí

Melhorias planejadas, em ordem de prioridade. Cada item nasce primeiro
neste repositório (fonte única do front-end) e depois é aplicado aos
espaços instalados, preservando dados e marcações. Ao concluir um item,
mova-o para "Concluído" com a versão em que saiu.

## A fazer

1. **Filtro por plataforma** — no catálogo de filmes/séries, filtrar
   por onde está disponível (ex.: só Netflix). (O "o que assistir
   hoje" foi entregue na 1.5.2: destaque do hero sorteado entre os
   não vistos a cada abertura da categoria.)
2. **Licença do projeto** — definir a licença do repositório (decisão do
   dono do projeto) e adicionar o arquivo `LICENSE`.
3. **Teste de instalação do zero** — simular uma pessoa instalando o
   Salvaí pela primeira vez, seguindo só o README e o prompt de
   instalação, e corrigir o que travar.

## Em andamento

- **Completar listas simples que ficaram vazias por rate limit** — numa
  instalação real, a coleta de itens de algumas categorias foi
  interrompida por 429; as listas mostram contagem real e aviso honesto.
  A coleta deve ser repetida quando o limite esfriar, uma coleção por
  vez (ver `OPERACAO.md`), sem inventar descrições.

## Concluído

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
