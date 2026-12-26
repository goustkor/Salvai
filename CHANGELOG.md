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
