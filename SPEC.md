# Especificação — Salvaí

Esta é a especificação completa do dashboard. Quem instala usa este documento
(como descrito em [`prompts/instalar.md`](prompts/instalar.md)) para o Muse
da pessoa criar um espaço equivalente, com os dados dela. Quem atualiza usa
[`prompts/atualizar.md`](prompts/atualizar.md) e o
[`CHANGELOG.md`](CHANGELOG.md).

Versão desta especificação: ver [`VERSION`](VERSION).

## 1. Visão geral

O espaço "Salvaí" tem duas áreas principais, alimentadas pelos
posts salvos do Instagram da pessoa:

1. **Filmes e séries** — catálogo estilo streaming dos salvos relacionados a
   filmes/séries.
2. **Receitas** — área estilo site de receitas dos salvos de receita.

Além disso, o espaço mostra o **progresso da classificação** dos salvos
(quantos já foram classificados de quantos no total) e oferece o botão
**"Classificar próximos 50"**.

Os salvos também são organizados em **coleções no próprio Instagram** (ver
seção 6). O dashboard é a vitrine; as coleções são a organização de origem.

## 2. Visual

Referência portátil: [`reference/index.html`](reference/index.html) (dashboard
vazio, sem dados). O visual deve seguir esse espírito:

- **Escuro e cinematográfico**, como um produto de streaming de verdade:
  fundo preto, contraste alto, nada de cara de template genérico.
- **Logo "SALVAÍ"** em vermelho, no topo, como marca do produto.
- **Hero grande** no topo da área de filmes/séries: um título em destaque
  com imagem de fundo, gradiente escuro, título, metadados (ano, nota do
  IMDb, onde assistir) e ações (marcar como visto, abrir o post original).
- **Fileiras horizontais de pôsteres** (rolagem lateral), agrupando os
  títulos — por exemplo: "Para assistir", "Já vistos", ou por gênero quando
  houver dados suficientes. Cada pôster mostra imagem, título, ano e nota.
- **Receitas no mesmo tema escuro**: cartões com foto, título e tempo/porções
  quando a fonte informar; ao abrir, ingredientes e modo de preparo em
  leitura confortável.
- **Busca e filtros** nas duas áreas (por texto; em filmes/séries também por
  visto/não visto e por plataforma, quando houver dados).
- Estados vazios caprichados: antes da primeira classificação, o dashboard
  explica o que vai aparecer ali e oferece classificar a primeira leva.
- Responsivo: funciona bem no celular e no computador.

## 3. Área de filmes e séries

Cada título do catálogo guarda (ver [`schema/filme-serie.schema.json`](schema/filme-serie.schema.json)):

- Título e ano (quando confirmados).
- Tipo: filme ou série.
- Imagem/pôster (do post salvo ou de fonte pública do título).
- Link para o post original do Instagram que originou o item.
- **IMDb**: nota e link, somente quando a correspondência com a ficha do
  IMDb estiver confirmada (título + ano + contexto do post batendo).
- **Onde assistir no Brasil**, separado por:
  - **Assinatura** (streaming incluso),
  - **Aluguel**,
  - **Compra**,
  somente com plataformas confirmadas para o Brasil, com a data da
  verificação registrada. Lançamentos futuros anunciados podem aparecer como
  "em breve", com a data anunciada e o país do anúncio, sem prometer
  disponibilidade local que não foi confirmada.
- **Visto**: marcação persistente da pessoa ("já vi"), que sobrevive a
  atualizações do dashboard e a novas classificações.

Regras de integridade:

- Se o título não puder ser confirmado a partir do post, o item entra como
  **"título a confirmar"**, com a descrição do que o post mostra, **sem**
  nota, link do IMDb ou plataformas atribuídas. Nunca chute uma ficha.
- Se o post citar um nome que na verdade corresponde a outro título (ex.:
  nome de trabalho, título provisório ou erro do post), corrija para o título
  confirmado e registre a correção.
- Nota e disponibilidade mudam com o tempo: a atualização diária (seção 8)
  refresca esses campos sem apagar a marcação de visto.

## 4. Área de receitas

Cada receita guarda (ver [`schema/receita.schema.json`](schema/receita.schema.json)):

- Título da receita.
- Foto (do post salvo).
- Link para o post original.
- **Ingredientes** e **modo de preparo** extraídos da fonte (legenda, texto
  na tela, áudio transcrito ou comentários do autor, conforme o post).
- Tempo de preparo e porções, **somente** se a fonte informar.
- **Já fiz**: marcação persistente da pessoa.

Regras de integridade:

- **Nunca invente** ingrediente, quantidade, passo, tempo ou temperatura que
  não esteja na fonte. Se a fonte for incompleta, mostre o que há e sinalize
  o que falta (ex.: "quantidades não informadas no post").
- Preserve as quantidades como a fonte diz; conversões de unidade, se
  feitas, devem ser marcadas como conversão.

## 5. Progresso e botão "Classificar próximos 50"

- O dashboard mostra o progresso: **"X de Y classificados · faltam Z"**,
  onde Y é o total de salvos da conta no momento da última contagem.
- O botão **"Classificar próximos 50"** dispara, em segundo plano, a
  classificação dos próximos 50 salvos ainda sem coleção (seção 6), atualiza
  o progresso e traz os novos filmes/séries e receitas para o dashboard,
  **sem duplicar** itens que já estejam lá.
- Enquanto uma leva está rodando, o botão mostra estado de andamento e não
  dispara outra leva em paralelo.
- Classificar é uma ação que mexe na conta do Instagram da pessoa (criar
  coleções e adicionar posts a elas): só roda quando a pessoa pede — pelo
  botão ou no chat. A atualização diária **não** classifica salvos novos
  sozinha (seção 8).

## 6. Classificação dos salvos em coleções

Fluxo de cada leva:

1. Listar os salvos mais recentes ainda **sem coleção** (até 50 por leva),
   ignorando os que já estão em alguma coleção — inclusive coleções que a
   pessoa já tinha antes do projeto, que **não são alteradas**.
2. **Inspecionar cada post** antes de classificar (imagem/vídeo, legenda e
   contexto), em vez de classificar só pelo título ou pela conta que postou.
3. Atribuir cada post à coleção mais adequada. Coleções típicas (criar só as
   que forem necessárias): Filmes e séries; Receitas; Música; Humor e memes;
   Esporte e treino; Carreira e estudos; Tecnologia e IA; Curiosidades e
   dicas; Reflexão e frases; Dança; Compras e presentes; Notícias; Gaming e
   setup; Carros. A lista é um ponto de partida, não uma camisa de força:
   adapte aos salvos da pessoa.
4. **Criar coleção nova somente quando nenhuma existente servir.**
5. Adicionar o post à coleção **mantendo-o nos Salvos** e em qualquer coleção
   em que ele já esteja. Não remover, não renomear e não apagar nada sem
   pedido explícito da pessoa.
6. Para posts de filmes/séries e de receitas, criar/atualizar o item
   correspondente no dashboard (seções 3 e 4), com enriquecimento de IMDb e
   onde assistir quando confirmado.
7. Relatar o resultado da leva: quantos posts por coleção, progresso
   atualizado e **quais classificações ficaram com baixa confiança** (posts
   ambíguos, que poderiam ir para outra coleção), para a pessoa corrigir se
   quiser.

## 7. Dados e persistência

- O espaço guarda seus dados no ambiente do Muse da pessoa (banco próprio do
  espaço), seguindo os esquemas em [`schema/`](schema/):
  - `filme-serie.schema.json` — itens do catálogo;
  - `receita.schema.json` — receitas;
  - `progresso.schema.json` — progresso de classificação e contagens;
  - `instalacao.schema.json` — versão instalada do modelo, para o fluxo de
    atualização comparar com a versão do repositório.
- Marcações ("visto", "já fiz"), progresso e itens já classificados são
  **dados da pessoa**: atualizações do modelo nunca os apagam nem os
  sobrescrevem. Se uma versão nova mudar o esquema, a atualização migra os
  dados preservando esses campos.
- Nenhum dado pessoal vai para este repositório. O repositório contém apenas
  o modelo vazio.

## 8. Atualização diária

Uma rotina diária (agendada no Muse da pessoa) mantém o dashboard fresco,
**sem classificar salvos novos**:

- Traz para o dashboard filmes/séries e receitas de posts que já estejam nas
  coleções correspondentes mas ainda não estejam no dashboard (sem duplicar).
- Refresca nota do IMDb e onde assistir dos títulos existentes, registrando
  a nova data de verificação, preservando marcações.
- Atualiza a contagem total de salvos e o progresso exibido.

Também pode existir um botão "Atualizar agora" que roda essa mesma rotina na
hora. Ele **não** substitui o "Classificar próximos 50": atualizar traz o que
já foi classificado; classificar olha os salvos ainda sem coleção.

## 9. Instalação e atualização do modelo

- **Instalar**: a pessoa cola o prompt de
  [`prompts/instalar.md`](prompts/instalar.md) no Muse dela, apontando para
  este repositório. O Muse lê esta especificação, a referência visual e os
  esquemas, cria o espaço full-stack equivalente (com persistência, ações dos
  botões e rotina diária), conecta o Instagram dela com autorização, grava a
  versão instalada e classifica a primeira leva de 50 salvos.
- **Atualizar**: a pessoa cola o prompt de
  [`prompts/atualizar.md`](prompts/atualizar.md). O Muse compara a versão
  instalada com a do repositório, lê o changelog entre as versões, aplica as
  mudanças de visual/comportamento/esquema **preservando todos os dados e
  marcações**, e grava a nova versão instalada.
- A referência visual em [`reference/`](reference/) é estática e vazia de
  propósito: ela fixa o visual, mas quem instala deve criar o espaço de
  verdade, com banco, ações e agendamento — não uma página estática.

## 10. O que este projeto não faz

- Não baixa nem republica o conteúdo dos posts; guarda apenas os dados
  extraídos e o link para o post original.
- Não mexe em coleções preexistentes da pessoa nem remove salvos.
- Não classifica salvos novos sem a pessoa pedir.
- Não promete disponibilidade em plataforma nenhuma sem confirmação para o
  Brasil na data da verificação.
