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
