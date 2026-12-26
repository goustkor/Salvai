# Salvaí

Um dashboard pessoal, no estilo de um serviço de streaming, que transforma os
posts salvos do seu Instagram em:

- **Um catálogo de filmes e séries** — como uma Netflix pessoal, montada a
  partir dos salvos que falam de filmes/séries, com nota e link do IMDb,
  onde assistir no Brasil e a opção de marcar o que você já viu.
- **Uma área de receitas** — como um site de receitas, com ingredientes e
  modo de preparo extraídos do post salvo, e a opção de marcar o que você
  já fez.
- **Coleções organizadas no próprio Instagram** — seus salvos são
  classificados em coleções (filmes e séries, receitas, música, humor etc.),
  em levas, sem tirar nada dos Salvos.

O projeto foi pensado para rodar dentro do **Muse**: você aponta o seu Muse
para este repositório, ele cria um espaço (dashboard) equivalente na sua
conta, conecta o **seu** Instagram, classifica os **seus** salvos e guarda os
**seus** dados. Nada aqui contém dados de outra pessoa: o repositório é só o
modelo — especificação, referência visual, esquema de dados vazio e prompts
de instalação/atualização.

## Como instalar

1. Conecte sua conta do Instagram ao seu Muse (se ainda não estiver
   conectada) e autorize a leitura dos seus salvos quando ele pedir.
2. Abra [`prompts/instalar.md`](prompts/instalar.md), copie o prompt pronto e
   cole no seu Muse, junto com o link (ou a pasta) deste repositório.
3. O Muse vai ler a especificação ([`SPEC.md`](SPEC.md)), a referência
   visual ([`reference/`](reference/)) e o esquema de dados
   ([`schema/`](schema/)), criar o espaço na sua conta e classificar a
   primeira leva de salvos.

## Como atualizar

Quando sair uma versão nova deste repositório, você **não** precisa refazer
nada manualmente nem perder suas marcações:

1. Abra [`prompts/atualizar.md`](prompts/atualizar.md), copie o prompt pronto
   e cole no seu Muse, junto com o link (ou a pasta) deste repositório na
   versão nova.
2. O Muse compara a versão instalada no seu espaço com a versão do
   repositório, lê o [`CHANGELOG.md`](CHANGELOG.md), aplica só o que mudou e
   **preserva seus dados**: filmes, receitas, progresso de classificação e
   marcações de "visto" / "já fiz".

## O que tem neste repositório

| Arquivo/pasta | Para quê |
| --- | --- |
| [`SPEC.md`](SPEC.md) | Especificação completa: visual, fluxos, regras de classificação, IMDb/onde assistir, receitas, botões e atualização diária. |
| [`prompts/instalar.md`](prompts/instalar.md) | Prompt pronto para instalar o projeto no Muse de quem for usar. |
| [`prompts/atualizar.md`](prompts/atualizar.md) | Prompt pronto para atualizar uma instalação existente sem perder dados. |
| [`schema/`](schema/) | Modelo de dados vazio (JSON Schema) para filmes/séries, receitas, progresso e versão instalada. |
| [`reference/`](reference/) | Referência visual portátil do dashboard vazio (HTML/CSS/JS estático, sem dados). É a base visual; o espaço de verdade é criado pelo Muse de cada pessoa, com persistência e ações. |
| [`VERSION`](VERSION) | Versão atual do modelo. |
| [`CHANGELOG.md`](CHANGELOG.md) | O que mudou em cada versão. |

## Princípios do projeto

- **Nada é inventado.** Título, ano, nota do IMDb, plataforma de streaming,
  ingrediente e passo de receita só entram se estiverem confirmados na
  fonte. Se não der para confirmar, o item fica marcado como "a confirmar",
  sem ficha.
- **Seus salvos continuam seus.** A classificação adiciona os posts a
  coleções; ela não remove nada dos Salvos nem das coleções que você já
  tinha, e não renomeia nem apaga nada sem você pedir.
- **Em levas, com calma.** A classificação anda de 50 em 50 salvos, para
  você revisar o resultado antes de escalar para centenas de posts.
- **Dados de cada pessoa ficam com ela.** Este repositório não guarda
  salvos, títulos, receitas nem marcações de ninguém.

## Licença

A licença deste projeto ainda será definida pelo dono do repositório.
Enquanto isso, considere o código e os textos como "todos os direitos
reservados" e peça autorização antes de redistribuir.
