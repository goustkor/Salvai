# Prompt de instalação

Copie o texto abaixo e cole no seu Muse, junto com o link (ou a pasta) deste
repositório. Troque `<LINK_DO_REPOSITORIO>` pelo endereço do repositório.

---

Quero instalar o projeto "Salvaí" no meu Muse, a partir deste
repositório: <LINK_DO_REPOSITORIO>

Faça o seguinte:

1. Leia o `README.md`, o `SPEC.md`, os esquemas em `schema/` e a
   implementação de referência em `reference/` do repositório. Eles são o
   modelo distribuível recriado fielmente — não é o código interno do
   espaço de ninguém e não há dados de outra pessoa para copiar (os itens
   de `reference/demo-data.js` são fictícios e NÃO devem entrar no meu
   catálogo).
2. Crie um espaço full-stack chamado "Salvaí" na minha conta
   **reutilizando a implementação de `reference/` como base visual e
   comportamental fiel** (`index.html`, `styles.css`, `app.js`) — o
   repositório é a fonte da verdade do front-end e o meu espaço é só a
   instância com os meus dados: **tela inicial de categorias** como
   primeira tela (especiais Filmes e séries e Receitas em destaque, demais
   categorias em grade com nome e quantidade, coleções que eu já tinha
   marcadas como minhas), lista simples clicável das categorias comuns
   (título curto + breve descrição + autor/tipo, clique abre o post),
   voltar às categorias de qualquer área, barra fixa, logo SALVAÍ
   vermelha, hero cinematográfico com arte tipográfica, faixa de
   classificação com progresso e botão "Classificar próximos 50" também na
   tela inicial, chips de filtro, fileiras de pôsteres, modo grade na
   busca/filtro, modais de título/receita, selo IMDb, onde assistir no
   Brasil (assinatura/aluguel/compra) quando confirmado, receitas
   serifadas com ingredientes marcáveis, marcar visto/já fiz,
   edição/remoção, adição manual e rotina de atualização diária. **Não
   redesenhe nem reinterprete a interface do zero**; adapte só o
   necessário à plataforma do espaço e ligue o `adapter` de `app.js` à
   persistência e às ações reais (banco do espaço, classificação em
   segundo plano, atualização diária). O catálogo nasce vazio.
3. Grave no espaço a versão instalada, lendo o arquivo `VERSION` do
   repositório, para eu poder atualizar depois sem perder meus dados.
4. Conecte o meu Instagram (peça minha autorização se precisar) e classifique
   a primeira leva: os 50 salvos mais recentes ainda sem coleção, seguindo as
   regras do `SPEC.md` — inspecionar cada post, manter tudo nos Salvos e nas
   coleções que eu já tenho, não renomear nem remover nada, criar coleção só
   quando nenhuma existente servir, e me relatar as classificações de baixa
   confiança. Registre também as coleções que eu já tinha antes do projeto
   como categorias preexistentes (só leitura, marcadas como minhas na tela
   inicial, sem alterar nada nelas).
5. Para os filmes/séries dessa leva, enriqueça com IMDb e onde assistir no
   Brasil somente quando a correspondência estiver confirmada; o que não der
   para confirmar fica como "título a confirmar", sem ficha. Para as
   receitas, extraia ingredientes e preparo da fonte, sem inventar nada.
   Para as **categorias comuns** (e as preexistentes), colete nome,
   contagem e os **itens simples** de cada uma — título curto, breve
   descrição resumida fielmente da fonte (sem inventar), autor, tipo e link
   do post — para montar a tela inicial e as listas simples.
6. No fim, me mostre o espaço pronto abrindo na tela inicial de categorias,
   o progresso (quantos classificados de quantos salvos no total) e o
   resumo da primeira leva por coleção.

Não classifique além da primeira leva de 50 sem eu pedir.
