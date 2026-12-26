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
**seus** dados. Nada aqui contém dados de outra pessoa.

## O que este repositório é — e o que ele não é

- **É** o modelo distribuível do Salvaí: especificação completa
  ([`SPEC.md`](SPEC.md)), uma **implementação de referência fiel do
  front-end** ([`reference/`](reference/): hero cinematográfico, fileiras de
  pôsteres, busca/filtros, modais, onde assistir, receitas, progresso e
  botões, com dados de demonstração fictícios), esquema de dados vazio e
  prompts de instalação/atualização. O Muse de quem instala **reutiliza
  essa implementação como base** e liga-a à persistência e às ações do
  espaço full-stack da pessoa — sem reinterpretar nem redesenhar o produto
  do zero.
- **Não é** o código interno do espaço de nenhuma pessoa, nem uma cópia do
  dashboard pessoal de alguém: o código-fonte interno de um espaço do Muse
  não é exportável, então este modelo foi **recriado fielmente** a partir do
  comportamento e do visual do produto. Também não contém salvos, títulos,
  receitas, contagens ou marcações de ninguém.

## Como instalar

1. Conecte sua conta do Instagram ao seu Muse (se ainda não estiver
   conectada) e autorize a leitura dos seus salvos quando ele pedir.
2. Abra [`prompts/instalar.md`](prompts/instalar.md), copie o prompt pronto e
   cole no seu Muse, junto com o link (ou a pasta) deste repositório.
3. O Muse vai ler a especificação ([`SPEC.md`](SPEC.md)), reutilizar a
   implementação de referência ([`reference/`](reference/)) como base
   visual e comportamental fiel e o esquema de dados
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
| [`reference/`](reference/) | Implementação de referência fiel do front-end (HTML/CSS/JS, dados de demonstração fictícios): hero, fileiras, busca/filtros, modais, onde assistir, receitas, progresso e botões. Quem instala reutiliza esta base e liga-a à persistência/ações do espaço full-stack. |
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
