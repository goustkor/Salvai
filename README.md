# Salvaí

Um dashboard pessoal, no estilo de um serviço de streaming, que transforma os
posts salvos do seu Instagram em:

- **Uma tela inicial de categorias** — ao abrir, você vê todas as
  categorias dos seus salvos, com o progresso da classificação e o botão
  "Classificar próximos 50" logo de cara.
- **Um catálogo de filmes e séries** — categoria especial em destaque, como
  uma Netflix pessoal, montada a partir dos salvos que falam de
  filmes/séries, com cards limpos (capa, título, ano, estrela+nota) e
  ficha com nota e link do IMDb e do Rotten Tomatoes, trailer oficial quando confirmado,
  onde assistir no Brasil e a opção de marcar o que você já viu.
- **Uma área de música estilo Spotify** — categoria especial com lista
  de faixas (capa, título, artista, duração quando confirmada), coração
  de favorita, player em tela cheia com o player embutido oficial
  (Spotify ou YouTube, o que estiver confirmado para a faixa) + botão
  para abrir fora, e a letra em trecho inicial curto com link para a
  fonte (Genius/Letras.mus.br) — sem reproduzir letra completa de
  fonte não licenciada. Música que não der para identificar fica como
  item simples honesto, com link do post salvo.
- **Uma área de receitas** — categoria especial como um site de
  receitas, com ingredientes e modo de preparo extraídos do post salvo, e a
  opção de marcar o que você já fez.
- **Listas simples das demais categorias** — humor, esporte e o que
  mais houver nos seus salvos (inclusive coleções que você já tinha, marcadas
  como suas): nome e quantidade na tela inicial, e dentro uma lista com
  título curto e breve descrição de cada vídeo/post — clicar abre o original.
- **Coleções organizadas no próprio Instagram** — seus salvos são
  classificados em coleções (filmes e séries, música, receitas, humor etc.),
  em levas, sem tirar nada dos Salvos.
- **Tarefa diária no horário que você escolher** — a instalação cria uma
  tarefa agendada que, todo dia, lê o que você salvou de novo e
  classifica as novidades primeiro (até 20/dia); com a cota que sobrar
  (teto total de 30 posts/dia), ela sincroniza aos poucos o backlog —
  salvos ainda sem coleção e itens de categorias ainda não listados.
  Para acelerar, o botão "Classificar próximos 50" continua aí, quando
  você quiser (nunca em paralelo com a diária).

O projeto foi pensado para rodar dentro do **Muse**: você aponta o seu Muse
para este repositório, ele cria um espaço (dashboard) equivalente na sua
conta, conecta o **seu** Instagram, classifica os **seus** salvos e guarda os
**seus** dados. Nada aqui contém dados de outra pessoa.

## O que este repositório é — e o que ele não é

- **É** o modelo distribuível do Salvaí: especificação completa
  ([`SPEC.md`](SPEC.md)), uma **implementação de referência fiel do
  front-end** ([`reference/`](reference/): tela inicial de categorias, hero
  cinematográfico, fileiras de pôsteres, busca/filtros, modais, onde
  assistir, música estilo Spotify com player e letra, receitas, listas
  simples, progresso e botões, com dados de
  demonstração fictícios), esquema de dados vazio e
  prompts de instalação/atualização. O Muse de quem instala **reutiliza
  essa implementação como base** e liga-a à persistência e às ações do
  espaço full-stack da pessoa — sem reinterpretar nem redesenhar o produto
  do zero.
- **Não é** o código interno do espaço de nenhuma pessoa, nem uma cópia do
  dashboard pessoal de alguém: o código-fonte interno de um espaço do Muse
  não é exportável, então este modelo foi **recriado fielmente** a partir do
  comportamento e do visual do produto. Também não contém salvos, títulos,
  receitas, contagens ou marcações de ninguém.

## Fonte única do front-end

**Este repositório é a fonte da verdade do front-end do Salvaí**, e a pasta
[`reference/`](reference/) é a **implementação canônica** — visual e
comportamento. Cada espaço instalado no Muse de uma pessoa, **inclusive o
espaço de quem mantém este repositório**, é apenas a **instância** do
modelo: guarda os dados e a persistência daquela pessoa e reproduz
`reference/` fielmente, sem redesenhar.

Na prática: toda melhoria visual ou comportamental **nasce primeiro aqui**,
como uma nova versão do repositório (`VERSION` + `CHANGELOG.md`), e depois é
aplicada aos espaços instalados pelo prompt de atualização — sem perder
dados nem marcações. Nada de ajuste solto dentro de um espaço só: se não
está no repositório, não é o Salvaí.

## Como instalar

1. Conecte sua conta do Instagram ao seu Muse (se ainda não estiver
   conectada) e autorize a leitura dos seus salvos quando ele pedir.
2. Abra [`prompts/instalar.md`](prompts/instalar.md), copie o prompt pronto e
   cole no seu Muse, junto com o link (ou a pasta) deste repositório.
3. O Muse vai ler a especificação ([`SPEC.md`](SPEC.md)) e o documento de
   operação ([`OPERACAO.md`](OPERACAO.md): limites do Instagram, tarefa
   diária e botão de classificação), reutilizar a
   implementação de referência ([`reference/`](reference/)) como base
   visual e comportamental fiel e o esquema de dados
   ([`schema/`](schema/)), criar o espaço na sua conta, perguntar o
   horário da sua tarefa diária e criá-la, e classificar a
   primeira leva de salvos.

## Como atualizar

Quando sair uma versão nova deste repositório, você **não** precisa refazer
nada manualmente nem perder suas marcações:

1. Abra [`prompts/atualizar.md`](prompts/atualizar.md), copie o prompt pronto
   e cole no seu Muse, junto com o link (ou a pasta) deste repositório na
   versão nova.
2. O Muse compara a versão instalada no seu espaço com a versão do
   repositório, lê o [`CHANGELOG.md`](CHANGELOG.md), aplica só o que mudou e
   **preserva seus dados**: filmes, faixas de música, receitas, progresso
   de classificação e marcações de "visto" / "já fiz" / "favorita".

## O que tem neste repositório

| Arquivo/pasta | Para quê |
| --- | --- |
| [`SPEC.md`](SPEC.md) | Especificação completa: tela inicial de categorias, visual, fluxos, regras de classificação, IMDb/onde assistir, música (player oficial e letra com direitos respeitados), receitas, listas simples, botões, tarefa diária e a regra da fonte única. |
| [`OPERACAO.md`](OPERACAO.md) | Operação para a IA instaladora: limites de requisição do Instagram observados na prática, orçamento por operação, o que fazer em 429/erro, tarefa agendada diária e especificação completa do botão "Classificar próximos 50". |
| [`prompts/instalar.md`](prompts/instalar.md) | Prompt pronto para instalar o projeto no Muse de quem for usar (inclui criar a tarefa diária no horário escolhido). |
| [`prompts/atualizar.md`](prompts/atualizar.md) | Prompt pronto para atualizar uma instalação existente sem perder dados (garante a tarefa diária sem duplicar). |
| [`prompts/tarefa-diaria.md`](prompts/tarefa-diaria.md) | Texto-modelo completo da tarefa agendada diária, para a IA instaladora copiar adaptando conta, horário e fuso. |
| [`schema/`](schema/) | Modelo de dados vazio (JSON Schema) para filmes/séries, faixas de música, receitas, categorias, progresso e versão instalada. |
| [`reference/`](reference/) | Implementação canônica do front-end (HTML/CSS/JS, dados de demonstração fictícios): tela inicial de categorias, hero, fileiras, busca/filtros, modais, onde assistir, música estilo Spotify (lista, favorita, player, letra), receitas, listas simples, progresso e botões. Quem instala reutiliza esta base e liga-a à persistência/ações do espaço full-stack. |
| [`VERSION`](VERSION) | Versão atual do modelo. |
| [`CHANGELOG.md`](CHANGELOG.md) | O que mudou em cada versão. |

## Princípios do projeto

- **Nada é inventado.** Título, ano, nota do IMDb, nota do Rotten Tomatoes, trailer, plataforma de streaming,
  música, artista, capa, duração, player, letra, ingrediente, passo de
  receita e descrição de item das categorias comuns
  só entram se estiverem confirmados na fonte (a descrição é um resumo
  fiel do post). Se não der para confirmar, o item fica marcado como "a
  confirmar"/"a identificar", sem ficha. Letra completa de fonte não
  licenciada não é reproduzida: trecho inicial curto + link para a
  fonte (ou embed oficial permitido).
- **Fonte única.** O front-end mora neste repositório (`reference/` é a
  implementação canônica); cada espaço instalado é só a instância com os
  dados da pessoa, reproduzindo o modelo fielmente. Melhoria nova nasce
  aqui, em nova versão, e depois chega aos espaços pela atualização.
- **Seus salvos continuam seus.** A classificação adiciona os posts a
  coleções; ela não remove nada dos Salvos nem das coleções que você já
  tinha, e não renomeia nem apaga nada sem você pedir.
- **Em levas, com calma.** Pelo botão, a classificação anda de 50 em 50
  salvos, para você revisar o resultado antes de escalar para centenas
  de posts; pela tarefa diária, ela avança aos poucos (novos primeiro,
  teto total de 30 posts/dia) — sempre respeitando os limites de
  requisição do Instagram documentados no
  [`OPERACAO.md`](OPERACAO.md): orçamento conservador, nada de retry
  contra o limite, progresso parcial sempre salvo e reportado.
- **Dados de cada pessoa ficam com ela.** Este repositório não guarda
  salvos, títulos, faixas, receitas nem marcações de ninguém.

## Licença

A licença deste projeto ainda será definida pelo dono do repositório.
Enquanto isso, considere o código e os textos como "todos os direitos
reservados" e peça autorização antes de redistribuir.
