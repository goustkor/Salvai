# Implementação de referência do front-end

Esta pasta é a **implementação canônica do front-end do Salvaí** — o
repositório é a fonte da verdade e esta é a referência fiel e completa do
dashboard, visual e comportamento — para o Muse de quem instala reproduzir
o mesmo produto sem reinterpretar do zero. Cada espaço instalado (inclusive
o de quem mantém o repositório) é só a instância com os dados da pessoa,
reproduzindo esta implementação; melhoria visual/comportamental nasce aqui,
em nova versão do repositório, e depois é aplicada aos espaços. Ela **não**
é o código interno do espaço de nenhuma pessoa (esse código não é
exportável) e **não** contém dados pessoais: os itens exibidos são
fictícios, rotulados como exemplo.

## Arquivos

| Arquivo | O que é |
| --- | --- |
| [`index.html`](index.html) | Estrutura da página: barra superior fixa, tela inicial de categorias, lista simples de categoria, hero, faixa de classificação, painéis de filmes/séries, música e receitas, rodapé. |
| [`styles.css`](styles.css) | Tema escuro cinematográfico completo: tokens, tela inicial de categorias com cards sólidos (sem gradientes coloridos), lista simples, hero com sinopse curta/notas IMDb e Rotten Tomatoes/ano/tipo, fileiras de cards limpos com capa oficial ou arte tipográfica gerada, chips de filtro roláveis (tipo + estado + plataforma de assinatura), grade, fichas em tela cheia com pôster expansível, player de trailer, música estilo Spotify (lista de faixas com capa/duração, coração verde de favorita, player com capa grande, embed oficial Spotify/YouTube, cartão de letra em trecho curto), receitas serifadas douradas, formulários, estados e responsivo. |
| [`app.js`](app.js) | Comportamento completo: tela inicial de categorias (especiais em largura total com ícone; comuns/preexistentes em cards sólidos sem ícone), faixa de classificação só na tela inicial, lista simples clicável, histórico interno do botão voltar (ficha/player > busca > menu > categoria > início), vitrine ↔ grade, cards de filme limpos, busca instantânea nas áreas especiais e busca global (acha músicas/artistas), filtros em chips roláveis combinados com AND (Todos/Filmes/Séries/Não vistos/Vistos + plataformas de assinatura presentes nos dados, com nome normalizado — variantes como "Netflix Standard with Ads" e "HBO Max Amazon Channel" fundem no chip da plataforma-base), destaque do hero com sinopse curta e metadados confirmados, fichas de título/receita em tela cheia no celular com pôster expansível (arrastar para baixo) e trailer oficial (`trailerUrl`), música estilo Spotify (lista com capa/título/artista/duração confirmada e coração de favorita, chips Todas/Favoritas, player em tela cheia com embed oficial Spotify/YouTube atrás de fachada + abrir fora, letra em trecho inicial curto com teto defensivo + link para a fonte ou embed oficial permitido, faixa a identificar como item simples honesto, fontes agrupadas), onde assistir agrupado e deduplicado por grupo, selos IMDb e Rotten Tomatoes (🍅 crítica/🍿 público na ficha, Tomatometer compacto no hero), baixa confiança sem ficha, marcar visto/já fiz/favorita (sem reconstruir o player ao favoritar), edição/remoção, adição manual, estados de carregamento/erro/vazio. |
| [`demo-data.js`](demo-data.js) | Dados de demonstração **fictícios** no formato dos esquemas em [`../schema/`](../schema/). Não copie estes itens para o espaço de ninguém. |

Para ver funcionando, abra `index.html` em qualquer navegador (ou sirva a
pasta com um servidor estático simples).

## Como quem instala deve usar

1. **Reutilize esta implementação como base** do espaço full-stack —
   estrutura, textos, estados e interações — adaptando só o necessário à
   plataforma do espaço. Não redesenhe a interface nem invente um layout
   novo.
2. **Ligue o `adapter`** no topo de `app.js` às ações reais do espaço:
   carregar dados (títulos, músicas, receitas, categorias e progresso), marcar
   visto/já fiz/favorita persistente (com data), classificar os próximos 50 em
   segundo plano (com reconsulta periódica e os estados
   pronto/classificando/concluído/erro/limite da faixa), atualizar a
   partir das coleções classificadas, adicionar/editar/remover itens.
   A tarefa agendada diária (horário escolhido pela pessoa; salvos novos
   primeiro, até 20/dia, e a cota que sobrar — teto total de 30
   posts/dia — sincronizando gradualmente o backlog) e os limites do
   Instagram estão em
   [`../OPERACAO.md`](../OPERACAO.md).
3. **Comece vazio**: troque `demo-data.js` pelos dados reais da pessoa,
   vindos da classificação dos salvos dela. Nenhum título, faixa, receita,
   contagem ou marcação de demonstração pode vazar para o catálogo real.
4. Parametrize textos que dependem da pessoa (ex.: a conta exibida no
   rodapé) e grave a versão instalada do modelo (ver
   [`../prompts/instalar.md`](../prompts/instalar.md)).

As regras de produto (classificação em coleções, IMDb/onde assistir sem
chutar, música sem inventar correspondência e letra com direitos
respeitados, receitas sem inventar, tarefa diária) estão em
[`../SPEC.md`](../SPEC.md); limites de requisição, orçamento por operação
e o comportamento completo do botão de classificação, em
[`../OPERACAO.md`](../OPERACAO.md).
