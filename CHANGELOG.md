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
