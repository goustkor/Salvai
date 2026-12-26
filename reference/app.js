/*
 * Salvaí — implementação de referência (comportamento)
 *
 * Reproduz fielmente o comportamento do dashboard: tela inicial de
 * categorias (especiais em destaque; comuns e preexistentes em grade,
 * abrindo lista simples clicável), vitrine com hero e fileiras, busca
 * instantânea, filtros que trocam para o modo grade, faixa de
 * classificação em levas de 50, modais de título/receita, marcar
 * visto/já fiz, onde assistir agrupado, selo IMDb, item de baixa
 * confiança sem ficha inventada, edição/remoção e adição manual.
 *
 * ADAPTAÇÃO PARA O ESPAÇO REAL: troque as funções do objeto `adapter`
 * abaixo pelas ações do espaço full-stack (carregar dados, marcar visto/
 * já fiz persistente com data, classificar próxima leva em segundo plano,
 * atualizar das coleções classificadas, adicionar/editar/remover itens).
 * Nesta referência, o adapter usa os dados fictícios de demo-data.js e
 * guarda tudo só na memória da página.
 */
"use strict";

/* ================= adapter (ligar ao espaço real) ================= */

const adapter = {
  async carregar() {
    // Espaço real: ação que devolve { titulos, receitas, categorias, progresso }.
    return structuredClone(window.SALVAI_DEMO);
  },
  async marcarVisto(id, visto) {
    // Espaço real: persiste `visto` + data (ou limpa ao desmarcar).
    return { id, visto, vistoEm: visto ? new Date().toISOString() : null };
  },
  async marcarJaFiz(id, jaFiz) {
    return { id, jaFiz, feitaEm: jaFiz ? new Date().toISOString() : null };
  },
  async classificarProximos50() {
    // Espaço real: dispara em segundo plano a classificação do backlog
    // (até 50 salvos ainda sem coleção — único caminho do backlog antigo;
    // ver OPERACAO.md seção 5) e a página reconsulta o estado a cada 8s
    // até terminar. O resultado da leva vem no progresso:
    // estado_classificacao pronto|classificando|concluido|erro|limite,
    // classificados_ultima_leva e mensagem_status. Em limite (429) a
    // leva para sem retry, o parcial real fica classificado e o status
    // avisa com honestidade.
    return { iniciado: true };
  },
  async atualizarAgora() {
    // Espaço real: traz itens novos das coleções já classificadas e
    // refresca nota do IMDb / onde assistir, sem apagar marcações.
    // Não classifica backlog (isso é o botão) nem substitui a tarefa
    // diária, que classifica só os salvos novos desde a última
    // verificação, no horário escolhido pela pessoa (OPERACAO.md §4).
    return { atualizado: true };
  },
  async salvarTitulo(item) { return item; },
  async removerTitulo(id) { return { id }; },
  async salvarReceita(item) { return item; },
  async removerReceita(id) { return { id }; }
};

/* ================= estado ================= */

const estado = {
  area: "inicio", // "inicio" | "filmes" | "receitas" | "categoria"
  categoriaAtual: null, // id da categoria comum/preexistente aberta
  busca: "",
  filtroEstado: "todos", // todos | nao-vistos | vistos
  filtroTipo: "todos", // todos | filme | serie
  filtroReceita: "todas", // todas | nao-fiz | ja-fiz
  destaqueId: null,
  titulos: [],
  receitas: [],
  categorias: [],
  progresso: null,
  classificando: false,
  atualizando: false,
  // pronto | classificando | concluido | erro | limite (OPERACAO.md §5)
  estadoClassificacao: "pronto",
  statusClassificacao: "",
  versaoModelo: "—"
};

const $ = (sel) => document.querySelector(sel);
const el = (tag, classe, texto) => {
  const n = document.createElement(tag);
  if (classe) n.className = classe;
  if (texto != null) n.textContent = texto;
  return n;
};
const esc = (s) => String(s ?? "");
const normalizar = (s) => esc(s).trim().toLowerCase();

function hashTexto(s) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = ((h << 5) - h + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

const PALETAS_TITULO = [352, 174, 38, 322, 216, 142, 24, 46];
const PALETAS_RECEITA = [24, 84, 332, 44];

function arteDoItem(item, paletas) {
  const h = hashTexto(item.titulo + (item.contaFonte || ""));
  return {
    hue: item.hue ?? paletas[h % paletas.length],
    motivo: h % 4,
    variante: h % 3 // 0 condensada, 1 serifada itálica, 2 espaçada
  };
}

function tipoRotulo(item) {
  if (!item.tituloConfirmado) return "Filme ou série";
  return item.tipo === "serie" ? "Série" : item.tipo === "filme" ? "Filme" : "Filme ou série";
}

function dataPtBr(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? "" : d.toLocaleDateString("pt-BR");
}

let avisoTimer = null;
function aviso(texto) {
  const caixa = $("#aviso");
  caixa.textContent = texto;
  caixa.classList.add("mostrar");
  clearTimeout(avisoTimer);
  avisoTimer = setTimeout(() => caixa.classList.remove("mostrar"), 3400);
}

/* ================= selo IMDb ================= */

function seloImdb(item, grande) {
  if (!item.imdb || !item.imdb.url) return null;
  const a = el("a", "selo-imdb");
  a.href = item.imdb.url;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  a.title = "Ver ficha no IMDb";
  a.setAttribute("aria-label",
    "Ficha de " + item.titulo + " no IMDb" +
    (item.imdb.nota != null ? ", nota " + notaPtBr(item.imdb.nota) : ""));
  if (grande) a.style.fontSize = "1rem";
  a.append(el("span", "caixa", "IMDb"));
  if (item.imdb.nota != null) {
    a.append(el("span", "estrela", "★"));
    a.append(el("span", null, notaPtBr(item.imdb.nota)));
  }
  a.addEventListener("click", (e) => e.stopPropagation());
  return a;
}
const notaPtBr = (n) => Number(n).toFixed(1).replace(".", ",");

/* ================= faixa de classificação ================= */

function faixaClassificacao(noFluxo) {
  const p = estado.progresso;
  const faltam = Math.max(0, p.totalSalvos - p.classificados);
  const pct = p.totalSalvos ? Math.round((p.classificados / p.totalSalvos) * 100) : 0;

  const faixa = el("section", "faixa" + (noFluxo ? " no-fluxo" : ""));
  faixa.setAttribute("aria-label", "Classificação dos salvos");
  faixa.append(el("h2", null, "Classificação dos salvos"));

  const linha = el("div", "linha");
  const texto = el("span", "texto");
  const forte = el("strong", null, p.classificados + " de " + p.totalSalvos);
  texto.append(forte, document.createTextNode(
    " classificados · " + (faltam === 0 ? "tudo classificado" : "faltam " + faltam)));
  linha.append(texto);

  const barra = el("div", "barra");
  barra.setAttribute("role", "progressbar");
  barra.setAttribute("aria-label", "Percentual classificado");
  barra.setAttribute("aria-valuemin", "0");
  barra.setAttribute("aria-valuemax", "100");
  barra.setAttribute("aria-valuenow", String(pct));
  const preenchimento = el("div");
  preenchimento.style.width = pct + "%";
  barra.append(preenchimento);
  linha.append(barra);

  const btn = el("button", "btn btn-vermelho");
  btn.type = "button";
  if (estado.classificando) {
    btn.disabled = true;
    btn.append(el("span", "girando"), document.createTextNode("Classificando…"));
  } else if (faltam === 0) {
    btn.disabled = true;
    btn.textContent = "✓ Tudo classificado";
  } else {
    btn.textContent = faltam <= 50
      ? "Classificar os " + faltam + " que faltam"
      : "Classificar próximos 50";
    btn.addEventListener("click", classificar);
  }
  linha.append(btn);
  faixa.append(linha);

  const status = el("p",
    "status" + (estado.estadoClassificacao === "erro" ||
      estado.estadoClassificacao === "limite" ? " alerta" : ""),
    estado.statusClassificacao);
  status.setAttribute("role", "status");
  faixa.append(status);
  return faixa;
}

async function classificar() {
  if (estado.classificando) return;
  estado.classificando = true;
  estado.estadoClassificacao = "classificando";
  estado.statusClassificacao =
    "Classificando os próximos salvos — leva alguns minutos. Pode fechar e voltar depois.";
  renderTudo();
  let resultado;
  try {
    resultado = await adapter.classificarProximos50();
  } catch (e) {
    // Erro ao começar: nada foi classificado, botão volta a habilitar.
    estado.classificando = false;
    estado.estadoClassificacao = "erro";
    estado.statusClassificacao = "Não consegui começar a classificação agora. Tente de novo.";
    renderTudo();
    return;
  }
  // Demonstração: simula o fim da leva. No espaço real, a página
  // reconsulta os dados a cada 8s até a leva terminar e lê o resultado
  // do progresso (estado_classificacao, classificados_ultima_leva,
  // mensagem_status). resultado.estado pode ser "concluido", "erro" ou
  // "limite" (parcial por limite do Instagram, sem retry automático).
  setTimeout(() => {
    const p = estado.progresso;
    const restantes = Math.max(0, p.totalSalvos - p.classificados);
    const leva = Math.min(
      resultado?.classificadosUltimaLeva ?? 50, restantes);
    p.classificados += leva;
    estado.classificando = false;
    if (resultado?.estado === "limite") {
      estado.estadoClassificacao = "limite";
      estado.statusClassificacao = resultado.mensagemStatus ||
        ("O Instagram limitou as consultas: " + leva +
          " classificados nesta leva. Tente continuar mais tarde.");
    } else if (resultado?.estado === "erro" || leva === 0) {
      estado.estadoClassificacao = "erro";
      estado.statusClassificacao = resultado?.mensagemStatus ||
        "A última tentativa não classificou nenhum salvo. Tente de novo.";
    } else {
      estado.estadoClassificacao = "concluido";
      estado.statusClassificacao = "Última leva: " + leva + " classificados.";
    }
    renderTudo();
  }, 2600);
}

async function atualizarAgora() {
  if (estado.atualizando || estado.classificando) return;
  estado.atualizando = true;
  $("#btn-atualizar").classList.add("girando");
  $("#btn-atualizar").disabled = true;
  try {
    await adapter.atualizarAgora();
    await new Promise((r) => setTimeout(r, 900));
    aviso("Dashboard atualizado a partir das coleções já classificadas.");
  } catch (e) {
    aviso("Algo não deu certo. Tente de novo.");
  } finally {
    estado.atualizando = false;
    $("#btn-atualizar").classList.remove("girando");
    $("#btn-atualizar").disabled = false;
  }
}

/* ================= tela inicial de categorias ================= */

function botaoVoltar(classeExtra) {
  const b = el("button", "voltar" + (classeExtra ? " " + classeExtra : ""), "← Categorias");
  b.type = "button";
  b.setAttribute("aria-label", "Voltar à tela inicial de categorias");
  b.addEventListener("click", irParaInicio);
  return b;
}

function contagemCategoria(cat) {
  return cat.contagem ?? (cat.itens?.length || 0);
}

function rotuloSalvos(n) {
  return n + (n === 1 ? " salvo" : " salvos");
}

// As duas categorias especiais sempre existem, mesmo antes da primeira
// leva: se os dados não as trouxerem, elas nascem vazias aqui.
function categoriasEspeciais() {
  const padroes = [
    {
      id: "filmes-e-series", nome: "Filmes e séries", tipo: "especial", area: "filmes",
      descricao: "Catálogo estilo streaming dos seus salvos, com IMDb e onde assistir no Brasil.",
      contagem: estado.titulos.length, itens: []
    },
    {
      id: "receitas", nome: "Receitas", tipo: "especial", area: "receitas",
      descricao: "Ingredientes e modo de preparo extraídos dos posts, sem inventar nada.",
      contagem: estado.receitas.length, itens: []
    }
  ];
  return padroes.map((padrao) =>
    estado.categorias.find((c) => c.tipo === "especial" && c.area === padrao.area) || padrao);
}

// Ícone SVG simples por categoria (traço, sem imagem externa).
const ICONES_CATEGORIA = [
  [/filme|série|serie|cinema/, '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 9h18M7 5v14M17 5v14"/>'],
  [/receita|comida|cozinha/, '<path d="M4 11h16M5 11a7 7 0 0 1 14 0M12 4v2M3 15h18M6 19h12"/>'],
  [/música|musica|som/, '<path d="M9 18V6l10-2v11"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="15" r="2.5"/>'],
  [/humor|meme|risada/, '<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5c1 1.4 2.2 2 3.5 2s2.5-.6 3.5-2M9 9.5h.01M15 9.5h.01"/>'],
  [/esporte|treino|academia/, '<path d="M6.5 6.5v11M3.5 9v6M17.5 6.5v11M20.5 9v6M6.5 12h11"/>'],
  [/dança|danca/, '<circle cx="13" cy="4.5" r="1.8"/><path d="M13 7l-3 4 2.5 3L10 20M10 11l-3.5 1.5M13 7l3 2.5 3 .5M12.5 14l3 2.5 1 4"/>'],
  [/carreira|estudo|trabalho|livro/, '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 19a2 2 0 0 1 2-2h13"/>'],
  [/tecnologia|ia|computador|setup|gaming|jogo/, '<rect x="3" y="7" width="18" height="11" rx="5"/><path d="M8 11v4M6 13h4M15.5 11h.01M18 14h.01"/>'],
  [/curiosidade|dica|ideia/, '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 1 3.5 10.9c-.7.5-1 1.2-1 2.1h-5c0-.9-.3-1.6-1-2.1A6 6 0 0 1 12 3z"/>'],
  [/reflexão|reflexao|frase|texto/, '<path d="M5 5h14M5 10h14M5 15h9"/><path d="M17 15l3 3-3 3"/>'],
  [/compra|presente|loja/, '<path d="M5 8h14l-1.2 12H6.2zM8.5 10V6a3.5 3.5 0 0 1 7 0v4"/>'],
  [/notícia|noticia|jornal/, '<rect x="3" y="5" width="15" height="14" rx="2"/><path d="M18 9h2a1 1 0 0 1 1 1v7a2 2 0 0 1-2 2M7 9h7M7 13h7M7 16h4"/>'],
  [/carro|moto/, '<path d="M4 16l1.5-6A2 2 0 0 1 7.4 8.5h9.2A2 2 0 0 1 18.5 10L20 16M4 16h16M4 16v3M20 16v3M7 19a1.8 1.8 0 1 0 0-.01M17 19a1.8 1.8 0 1 0 0-.01"/>'],
  [/foto|imagem|arte/, '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M4 18l5-5 3 3 3.5-3.5L20 17"/>'],
  [/viagem|praia|lugar/, '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3z"/>']
];
function iconeCategoria(cat) {
  const nome = (cat.nome || "").toLowerCase();
  const achado = ICONES_CATEGORIA.find(([re]) => re.test(nome));
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "1.7");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");
  svg.innerHTML = achado ? achado[1] :
    '<path d="M12 3l2.2 5.3L20 9l-4.2 3.9L17 18.5 12 15.8 7 18.5l1.2-5.6L4 9l5.8-.7z"/>';
  return svg;
}
function matizCategoria(cat) {
  if (cat.area === "filmes") return 352;
  if (cat.area === "receitas") return 38;
  let h = 0;
  for (const ch of (cat.id || cat.nome || "")) h = (h * 31 + ch.charCodeAt(0)) % 360;
  return h;
}

// Card uniforme de categoria: arte em gradiente + ícone + título + contagem.
// A descrição NÃO fica exposta: aparece ao tocar no botãozinho "i".
function cartaoCategoriaUnificado(cat) {
  const especial = cat.tipo === "especial";
  const envolucro = el("div", "cartao-cat-wrap");
  const cartao = el("button", "cartao-cat");
  cartao.type = "button";
  cartao.style.setProperty("--hue", matizCategoria(cat));
  cartao.setAttribute("aria-label",
    "Abrir categoria " + cat.nome + " (" + rotuloSalvos(contagemCategoria(cat)) + ")" +
    (cat.tipo === "preexistente" ? ", coleção sua, já existia antes do Salvaí" : ""));
  cartao.append(el("div", "grao"));
  const icone = el("div", "cat-icone");
  icone.append(iconeCategoria(cat));
  cartao.append(icone);
  cartao.append(el("div", "cat-nome", cat.nome));
  const meta = el("div", "cat-meta");
  meta.append(el("span", null, rotuloSalvos(contagemCategoria(cat))));
  if (cat.tipo === "preexistente") meta.append(el("span", "selo-preexistente", "Coleção sua"));
  cartao.append(meta);
  cartao.addEventListener("click", () => {
    if (especial) trocarArea(cat.area); else abrirCategoria(cat.id);
  });
  envolucro.append(cartao);
  if (cat.descricao) {
    const info = el("button", "cat-info", "i");
    info.type = "button";
    info.setAttribute("aria-label", "Sobre a categoria " + cat.nome);
    info.setAttribute("aria-expanded", "false");
    const dica = el("div", "cat-dica oculto", cat.descricao);
    dica.setAttribute("role", "note");
    info.addEventListener("click", (e) => {
      e.stopPropagation();
      const abrir = dica.classList.contains("oculto");
      document.querySelectorAll(".cat-dica").forEach((d) => d.classList.add("oculto"));
      document.querySelectorAll(".cat-info").forEach((b) => b.setAttribute("aria-expanded", "false"));
      if (abrir) {
        dica.classList.remove("oculto");
        info.setAttribute("aria-expanded", "true");
      }
    });
    envolucro.append(info, dica);
  }
  return envolucro;
}

function renderInicio() {
  const raiz = $("#painel-inicio");
  raiz.innerHTML = "";

  const cab = el("div", "inicio-cabecalho");
  cab.append(el("div", "inicio-selo", "Dos seus salvos"));
  cab.append(el("h1", null, "Categorias"));
  cab.append(el("p", "inicio-subtitulo",
    "Seus salvos do Instagram, organizados. Toque numa categoria para abrir; " +
    "o botãozinho de informação mostra a descrição dela."));
  raiz.append(cab);

  // Progresso + "Classificar próximos 50" também na tela inicial.
  raiz.append(faixaClassificacao(true));

  const secao = el("section", "inicio-secao");
  secao.setAttribute("aria-label", "Categorias");
  const grade = el("div", "grade-categorias");
  categoriasEspeciais().forEach((cat) => grade.append(cartaoCategoriaUnificado(cat)));
  estado.categorias.filter((c) => c.tipo !== "especial")
    .forEach((cat) => grade.append(cartaoCategoriaUnificado(cat)));
  secao.append(grade);
  raiz.append(secao);
}

/* ================= categoria comum: lista simples ================= */

const TIPO_SIMPLES_ROTULO = {
  video: "Vídeo", post: "Post", reel: "Reel", carrossel: "Carrossel", outro: "Post"
};

function itemSimples(item) {
  const linha = item.url ? el("a", "item-simples") : el("div", "item-simples sem-link");
  if (item.url) {
    linha.href = item.url;
    linha.target = "_blank";
    linha.rel = "noopener noreferrer";
    linha.setAttribute("aria-label", "Abrir no Instagram: " + item.titulo);
  }
  const texto = el("div", "item-texto");
  texto.append(el("div", "item-titulo", item.titulo));
  if (item.descricao) texto.append(el("p", "item-descricao", item.descricao));
  const meta = [item.autor, TIPO_SIMPLES_ROTULO[item.tipo] || null].filter(Boolean);
  if (meta.length) texto.append(el("div", "item-meta", meta.join(" · ")));
  linha.append(texto);
  if (item.url) linha.append(el("span", "item-seta", "↗"));
  return linha;
}

function renderCategoria() {
  const raiz = $("#painel-categoria");
  raiz.innerHTML = "";
  const cat = estado.categorias.find((c) => c.id === estado.categoriaAtual);
  if (!cat || cat.tipo === "especial") { irParaInicio(); return; }

  const cab = el("div", "categoria-cabecalho");
  cab.append(botaoVoltar());
  cab.append(el("div", "inicio-selo",
    cat.tipo === "preexistente"
      ? "Coleção sua · já existia antes do Salvaí"
      : "Categoria"));
  cab.append(el("h1", null, cat.nome));
  if (cat.descricao) cab.append(el("p", "inicio-subtitulo", cat.descricao));
  cab.append(el("p", "categoria-contagem", rotuloSalvos(contagemCategoria(cat))));
  raiz.append(cab);

  const itens = cat.itens || [];
  if (!itens.length) {
    raiz.append(el("p", "sem-resultados",
      "Nenhum item por aqui ainda. Conforme a classificação avança, eles aparecem nesta lista."));
    return;
  }
  const lista = el("ul", "lista-simples");
  itens.forEach((item) => {
    const li = el("li");
    li.append(itemSimples(item));
    lista.append(li);
  });
  raiz.append(lista);
  if (itens.length < contagemCategoria(cat)) {
    raiz.append(el("p", "categoria-nota",
      "Mostrando " + itens.length + " de " + contagemCategoria(cat) +
      " salvos desta categoria."));
  }
}

function abrirCategoria(id) {
  estado.area = "categoria";
  estado.categoriaAtual = id;
  estado.busca = "";
  $("#busca").value = "";
  $("#busca-movel").value = "";
  renderTudo();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function irParaInicio() {
  estado.area = "inicio";
  estado.categoriaAtual = null;
  estado.busca = "";
  $("#busca").value = "";
  $("#busca-movel").value = "";
  renderTudo();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ================= hero ================= */

function tituloDestaque() {
  const lista = estado.titulos;
  if (!lista.length) return null;
  return lista.find((t) => t.id === estado.destaqueId)
    || lista.find((t) => !t.visto)
    || lista[0];
}

function renderHero() {
  const hero = $("#hero");
  hero.innerHTML = "";
  const item = tituloDestaque();
  if (!item || modoGrade()) { hero.classList.add("oculto"); return; }
  hero.classList.remove("oculto");

  const arte = arteDoItem(item, PALETAS_TITULO);
  hero.style.setProperty("--hero-hue", arte.hue);
  const fundo = el("div", "hero-fundo motivo-" + arte.motivo);
  fundo.style.setProperty("--hue", arte.hue);
  hero.append(fundo);
  hero.append(el("div", "hero-inicial",
    item.tituloConfirmado ? item.titulo.trim().charAt(0).toUpperCase() : "?"));

  const conteudo = el("div", "hero-conteudo");
  conteudo.append(botaoVoltar("voltar-hero"));
  conteudo.append(el("div", "selo", "Dos seus salvos"));
  conteudo.append(el("h1", null, item.tituloConfirmado ? item.titulo : "Título a confirmar"));

  const meta = el("div", "hero-meta");
  const selo = seloImdb(item, true);
  if (selo) meta.append(selo);
  if (item.ano) meta.append(el("span", null, String(item.ano)));
  meta.append(el("span", "chip-tipo", tipoRotulo(item)));
  if (item.contaFonte) meta.append(el("span", null, "salvo de " + item.contaFonte));
  if (item.visto) meta.append(el("span", "visto-verde", "✓ Visto"));
  conteudo.append(meta);

  if (item.sinopse) conteudo.append(el("p", "sinopse", item.sinopse));

  const onde = item.ondeAssistirBr;
  const assinatura = onde?.assinatura || [];
  const emBreve = onde?.emBreve || [];
  if (assinatura.length || emBreve.length) {
    conteudo.append(el("div", "onde-rotulo", assinatura.length ? "Onde assistir" : "Em breve"));
    const chips = el("div", "chips-plataforma");
    assinatura.forEach((p) => chips.append(el("span", "chip-plataforma", p)));
    if (!assinatura.length) {
      emBreve.forEach((e) => chips.append(el("span", "chip-plataforma em-breve", e.plataforma)));
    }
    conteudo.append(chips);
  }

  const acoes = el("div", "hero-acoes");
  if (item.postOrigemUrl) {
    const ver = el("a", "btn btn-primario", "▶ Ver no Instagram");
    ver.href = item.postOrigemUrl;
    ver.target = "_blank";
    ver.rel = "noopener noreferrer";
    acoes.append(ver);
  }
  const marcar = el("button", "btn btn-secundario",
    item.visto ? "✓ Visto" : "+ Marcar como visto");
  marcar.type = "button";
  marcar.setAttribute("aria-pressed", String(!!item.visto));
  marcar.addEventListener("click", () => alternarVisto(item, marcar));
  acoes.append(marcar);

  const info = el("button", "btn-info", "ⓘ");
  info.type = "button";
  info.setAttribute("aria-label", "Detalhes de " + item.titulo);
  info.addEventListener("click", () => abrirModalTitulo(item));
  acoes.append(info);
  conteudo.append(acoes);
  hero.append(conteudo);

  const destaques = estado.titulos.slice(0, 8);
  if (destaques.length > 1) {
    const tracinhos = el("div", "tracinhos");
    destaques.forEach((t) => {
      const b = el("button", t.id === item.id ? "ativo" : "");
      b.type = "button";
      b.setAttribute("aria-label", "Destacar " + t.titulo);
      if (t.id === item.id) b.setAttribute("aria-current", "true");
      b.addEventListener("click", () => { estado.destaqueId = t.id; renderHero(); });
      tracinhos.append(b);
    });
    hero.append(tracinhos);
  }
}

async function alternarVisto(item, botao) {
  if (botao) botao.disabled = true;
  try {
    const r = await adapter.marcarVisto(item.id, !item.visto);
    item.visto = r.visto;
    item.vistoEm = r.vistoEm;
    renderTudo();
    if (modalAbertoId === item.id) abrirModalTitulo(item, true);
  } catch (e) {
    aviso("Algo não deu certo. Tente de novo.");
    if (botao) botao.disabled = false;
  }
}

/* ================= catálogo: filtros, fileiras, grade ================= */

function modoGrade() {
  return normalizar(estado.busca) !== ""
    || estado.filtroEstado !== "todos"
    || estado.filtroTipo !== "todos";
}

function titulosFiltrados() {
  const termo = normalizar(estado.busca);
  return estado.titulos.filter((t) => {
    if (estado.filtroEstado === "vistos" && !t.visto) return false;
    if (estado.filtroEstado === "nao-vistos" && t.visto) return false;
    if (estado.filtroTipo !== "todos" && t.tipo !== estado.filtroTipo) return false;
    if (!termo) return true;
    const onde = t.ondeAssistirBr;
    const plataformas = onde
      ? [...(onde.assinatura || []), ...(onde.aluguel || []), ...(onde.compra || []),
         ...(onde.emBreve || []).map((e) => e.plataforma)]
      : [];
    return [t.titulo, t.sinopse, t.contaFonte, ...plataformas]
      .some((campo) => normalizar(campo).includes(termo));
  });
}

function chipsFiltro() {
  const caixa = el("div", "filtros");
  caixa.setAttribute("aria-label", "Filtros do catálogo");
  const grupo = (opcoes, atual, aoEscolher) => {
    opcoes.forEach(([valor, rotulo]) => {
      const chip = el("button", "chip" + (atual === valor ? " ativo" : ""), rotulo);
      chip.type = "button";
      chip.setAttribute("aria-pressed", String(atual === valor));
      chip.addEventListener("click", () => { aoEscolher(valor); renderTudo(); });
      caixa.append(chip);
    });
  };
  grupo(
    [["todos", "Todos"], ["nao-vistos", "Não vistos"], ["vistos", "Vistos"]],
    estado.filtroEstado,
    (v) => { estado.filtroEstado = v; }
  );
  caixa.append(el("span", "divisoria"));
  grupo(
    [["todos", "Filmes e séries"], ["filme", "Só filmes"], ["serie", "Só séries"]],
    estado.filtroTipo,
    (v) => { estado.filtroTipo = v; }
  );
  return caixa;
}

function artePoster(item) {
  const arte = arteDoItem(item, PALETAS_TITULO);
  const caixa = el("div", "poster-arte motivo-" + arte.motivo +
    (arte.variante === 1 ? " serifada" : arte.variante === 2 ? " espacada" : ""));
  caixa.style.setProperty("--hue", arte.hue);
  caixa.style.setProperty("--acento", "hsl(" + arte.hue + ", 85%, 62%)");
  if (item.posterUrl) {
    const img = el("img");
    img.src = item.posterUrl;
    img.alt = "";
    caixa.append(img);
  }
  caixa.append(el("div", "grao"));
  caixa.append(el("div", "arte-inicial",
    item.tituloConfirmado ? item.titulo.trim().charAt(0).toUpperCase() : "?"));
  caixa.append(el("div", "arte-topo",
    tipoRotulo(item) + (item.ano ? " · " + item.ano : "")));
  const bloco = el("div", "arte-bloco");
  bloco.append(el("div", "arte-barra"));
  if (item.tituloConfirmado) {
    const nome = el("div", "arte-titulo");
    item.titulo.split(/\s+/).forEach((palavra) => {
      nome.append(document.createTextNode(palavra), el("br"));
    });
    bloco.append(nome);
  } else {
    bloco.append(el("div", "arte-titulo", "título a confirmar"));
    bloco.append(el("div", "arte-conta", "o post não diz o nome"));
  }
  if (item.contaFonte) bloco.append(el("div", "arte-conta", item.contaFonte));
  caixa.append(bloco);
  return caixa;
}

function cartaoPoster(item) {
  const cartao = el("article", "poster");
  const arte = artePoster(item);
  arte.setAttribute("role", "button");
  arte.setAttribute("tabindex", "0");
  arte.setAttribute("aria-label", "Detalhes de " + item.titulo);
  arte.addEventListener("click", () => abrirModalTitulo(item));
  arte.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); abrirModalTitulo(item); }
  });
  if (item.visto) arte.append(el("span", "selo-visto", "✓ Visto"));
  else if (!item.tituloConfirmado) arte.append(el("span", "selo-confirmar", "A confirmar"));

  const acoes = el("div", "poster-acoes");
  const alternar = el("button", "acao-circular" + (item.visto ? " marcado" : ""),
    item.visto ? "✓" : "+");
  alternar.type = "button";
  alternar.setAttribute("aria-label",
    (item.visto ? "Desmarcar " : "Marcar ") + item.titulo + " como visto");
  alternar.addEventListener("click", (e) => { e.stopPropagation(); alternarVisto(item, alternar); });
  acoes.append(alternar);
  if (item.postOrigemUrl) {
    const link = el("a", "acao-circular", "↗");
    link.href = item.postOrigemUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.setAttribute("aria-label", "Ver post original de " + item.titulo);
    link.addEventListener("click", (e) => e.stopPropagation());
    acoes.append(link);
  }
  const detalhes = el("button", "acao-circular direita", "⌄");
  detalhes.type = "button";
  detalhes.setAttribute("aria-label", "Detalhes de " + item.titulo);
  detalhes.addEventListener("click", (e) => { e.stopPropagation(); abrirModalTitulo(item); });
  acoes.append(detalhes);
  arte.append(acoes);
  cartao.append(arte);

  const info = el("div", "poster-info");
  const nome = el("button", "nome", item.tituloConfirmado ? item.titulo : "Título a confirmar");
  nome.type = "button";
  nome.addEventListener("click", () => abrirModalTitulo(item));
  info.append(nome);
  const meta = el("div", "meta");
  meta.append(el("span", null,
    tipoRotulo(item) + (item.ano ? " · " + item.ano : "") +
    (item.visto && item.vistoEm ? " · visto em " + dataPtBr(item.vistoEm) : "")));
  info.append(meta);
  const selo = seloImdb(item, false);
  if (selo) { const linha = el("div", "meta"); linha.append(selo); info.append(linha); }
  const onde = item.ondeAssistirBr;
  if (onde?.assinatura?.length) {
    const linha = el("div", "plataformas-linha", onde.assinatura.join(" · "));
    linha.title = onde.assinatura.join(" · ");
    info.append(linha);
  } else if (onde?.emBreve?.length) {
    info.append(el("div", "plataformas-linha em-breve",
      "Em breve: " + onde.emBreve.map((e) => e.plataforma).join(" · ")));
  }
  cartao.append(info);
  return cartao;
}

function fileira(titulo, itens) {
  if (!itens.length) return null;
  const secao = el("section", "fileira");
  secao.setAttribute("aria-label", titulo);
  const h = el("h2", null, titulo);
  h.append(el("span", "contagem", itens.length + (itens.length === 1 ? " título" : " títulos")));
  secao.append(h);
  const wrap = el("div", "fileira-wrap");
  const trilho = el("div", "trilho");
  itens.forEach((item) => trilho.append(cartaoPoster(item)));
  const rolar = (dir) => trilho.scrollBy({ left: dir * trilho.clientWidth * 0.8, behavior: "smooth" });
  const esq = el("button", "seta-fileira seta-esq", "‹");
  esq.type = "button";
  esq.setAttribute("aria-label", "Rolar " + titulo + " para a esquerda");
  esq.addEventListener("click", () => rolar(-1));
  const dir = el("button", "seta-fileira seta-dir", "›");
  dir.type = "button";
  dir.setAttribute("aria-label", "Rolar " + titulo + " para a direita");
  dir.addEventListener("click", () => rolar(1));
  wrap.append(esq, trilho, dir);
  secao.append(wrap);
  return secao;
}

function renderCatalogo() {
  const raiz = $("#catalogo");
  raiz.innerHTML = "";
  $("#faixa-catalogo").innerHTML = "";

  if (!estado.titulos.length && !modoGrade()) {
    $("#hero").classList.add("oculto");
    const vazio = el("div", "vazio-grande");
    vazio.append(botaoVoltar());
    vazio.append(el("h1", null, "Filmes e séries"));
    vazio.append(el("p", null,
      "Nenhum título por aqui ainda. Conforme a classificação dos salvos avança, eles aparecem nesta tela."));
    raiz.append(vazio);
    $("#faixa-catalogo").append(faixaClassificacao(true));
    raiz.append(chipsFiltro());
    return;
  }

  if (modoGrade()) {
    $("#hero").classList.add("oculto");
    const cab = el("div", "grade-cabecalho");
    cab.append(botaoVoltar());
    const termo = estado.busca.trim();
    const h = el("h1");
    if (termo) {
      h.append(document.createTextNode("Resultados para "),
        el("span", "termo", "“" + termo + "”"));
    } else {
      h.textContent = "Filmes e séries";
    }
    cab.append(h);
    const limpar = el("button", "btn btn-contorno btn-pequeno", "Limpar filtros");
    limpar.type = "button";
    limpar.addEventListener("click", limparBuscaEFiltros);
    cab.append(limpar);
    raiz.append(cab);
    $("#faixa-catalogo").append(faixaClassificacao(true));
    raiz.append(chipsFiltro());
    const itens = titulosFiltrados();
    if (!itens.length) {
      raiz.append(el("p", "sem-resultados",
        "Nada com esse filtro. Tente limpar a busca ou trocar o filtro."));
    } else {
      const grade = el("div", "grade");
      itens.forEach((item) => grade.append(cartaoPoster(item)));
      raiz.append(grade);
    }
    return;
  }

  renderHero();
  $("#faixa-catalogo").append(faixaClassificacao(false));
  raiz.append(chipsFiltro());
  const fileiras = [
    fileira("Para assistir", estado.titulos.filter((t) => !t.visto)),
    fileira("Filmes", estado.titulos.filter((t) => t.tipo === "filme")),
    fileira("Séries", estado.titulos.filter((t) => t.tipo === "serie")),
    fileira("Já vistos", estado.titulos.filter((t) => t.visto))
  ];
  fileiras.forEach((f) => { if (f) raiz.append(f); });
}

function limparBuscaEFiltros() {
  estado.busca = "";
  estado.filtroEstado = "todos";
  estado.filtroTipo = "todos";
  $("#busca").value = "";
  $("#busca-movel").value = "";
  renderTudo();
}

/* ================= modais ================= */

let modalAbertoId = null;

function fecharModal() {
  $("#modal-raiz").innerHTML = "";
  modalAbertoId = null;
  document.body.style.overflow = "";
}

function abrirModal(conteudo, rotulo) {
  const raiz = $("#modal-raiz");
  raiz.innerHTML = "";
  const fundo = el("div", "modal-fundo");
  const modal = el("div", "modal");
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.setAttribute("aria-label", rotulo);
  const fechar = el("button", "modal-fechar", "✕");
  fechar.type = "button";
  fechar.setAttribute("aria-label", "Fechar");
  fechar.addEventListener("click", fecharModal);
  modal.append(fechar, conteudo);
  fundo.append(modal);
  fundo.addEventListener("click", (e) => { if (e.target === fundo) fecharModal(); });
  raiz.append(fundo);
  document.body.style.overflow = "hidden";
  fechar.focus();
  return modal;
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modalAbertoId) fecharModal();
});

function arteLarga(item, paletas, receita) {
  const arte = arteDoItem(item, paletas);
  const hero = el("div", "detalhe-hero motivo-" + arte.motivo);
  hero.style.setProperty("--hue", arte.hue);
  if (item.posterUrl) {
    const img = el("img", "fundo");
    img.src = item.posterUrl;
    img.alt = "";
    hero.append(img);
  }
  hero.append(el("div", "grao"));
  hero.append(el("div", "hero-inicial",
    item.tituloConfirmado === false ? "?" : item.titulo.trim().charAt(0).toUpperCase()));
  const conteudo = el("div", "conteudo");
  conteudo.append(el("h2", null,
    item.tituloConfirmado === false ? "Título a confirmar" : item.titulo));
  hero.append(conteudo);
  if (receita) hero.querySelector("h2").style.fontFamily = "Georgia, serif";
  if (receita) hero.querySelector("h2").style.textTransform = "none";
  return hero;
}

function confirmacaoRemocao(rotulo, aoConfirmar) {
  const caixa = el("div", "confirmar-remocao");
  caixa.append(el("span", null, "Remover do dashboard?"));
  const sim = el("button", "btn btn-vermelho btn-pequeno", "Sim, remover");
  sim.type = "button";
  sim.addEventListener("click", aoConfirmar);
  const nao = el("button", "btn btn-contorno btn-pequeno", "Cancelar");
  nao.type = "button";
  nao.addEventListener("click", () => caixa.remove());
  caixa.append(sim, nao);
  caixa.setAttribute("aria-label", rotulo);
  return caixa;
}

function secaoOndeAssistir(item) {
  const onde = item.ondeAssistirBr;
  const temNota = item.imdb?.nota != null;
  const grupos = [
    ["Assinatura", (onde?.assinatura || []).map((p) => ({ nome: p }))],
    ["Aluguel", (onde?.aluguel || []).map((p) => ({ nome: p }))],
    ["Compra", (onde?.compra || []).map((p) => ({ nome: p }))],
    ["Em breve", (onde?.emBreve || []).map((e) => ({
      nome: e.plataforma +
        (e.dataAnunciada ? " · " + dataPtBr(e.dataAnunciada) : "") +
        (e.paisDoAnuncio ? " (" + e.paisDoAnuncio + ")" : ""),
      emBreve: true
    }))]
  ].filter(([, itens]) => itens.length);

  if (!grupos.length && !temNota && !onde) return null;

  const secao = el("section", "onde-assistir");
  const h = el("h3", null, "Onde assistir no Brasil");
  if (onde?.verificadoEm) {
    h.append(el("span", "verificado",
      "verificado em " + dataPtBr(onde.verificadoEm) +
      (onde.fonte ? " · " + onde.fonte : "")));
  }
  secao.append(h);

  if (!grupos.length) {
    secao.append(el("p", "nota-livre",
      "Sem plataforma confirmada no Brasil na última verificação."));
  }
  grupos.forEach(([rotulo, itens]) => {
    const grupo = el("div", "grupo-plataformas" + (rotulo === "Em breve" ? " em-breve" : ""));
    grupo.append(el("div", "rotulo", rotulo));
    const chips = el("div", "plataformas");
    itens.forEach((p) => chips.append(
      el("span", "plataforma" + (p.emBreve ? " em-breve" : ""), p.nome)));
    grupo.append(chips);
    secao.append(grupo);
  });
  if (onde?.nota) secao.append(el("p", "nota-livre", onde.nota));
  return secao;
}

function abrirModalTitulo(item, manter) {
  modalAbertoId = item.id;
  const conteudo = el("div");
  conteudo.append(arteLarga(item, PALETAS_TITULO, false));
  const corpo = el("div", "detalhe-corpo");

  const acoes = el("div", "detalhe-acoes");
  if (item.postOrigemUrl) {
    const ver = el("a", "btn btn-primario", "▶ Ver no Instagram");
    ver.href = item.postOrigemUrl;
    ver.target = "_blank";
    ver.rel = "noopener noreferrer";
    acoes.append(ver);
  }
  const marcar = el("button", "btn btn-secundario",
    item.visto ? "✓ Visto" : "+ Marcar como visto");
  marcar.type = "button";
  marcar.setAttribute("aria-pressed", String(!!item.visto));
  marcar.addEventListener("click", () => alternarVisto(item, marcar));
  acoes.append(marcar);

  const editar = el("button", "acao-circular", "✎");
  editar.type = "button";
  editar.setAttribute("aria-label", "Editar " + item.titulo);
  const remover = el("button", "acao-circular", "🗑");
  remover.type = "button";
  remover.setAttribute("aria-label", "Remover " + item.titulo + " do dashboard");
  acoes.append(editar, remover);
  corpo.append(acoes);

  const meta = el("div", "hero-meta");
  meta.style.marginTop = "1.2rem";
  const selo = seloImdb(item, true);
  if (selo) meta.append(selo);
  if (item.ano) meta.append(el("strong", null, String(item.ano)));
  meta.append(el("span", "chip-tipo", tipoRotulo(item)));
  if (item.visto && item.vistoEm) {
    meta.append(el("span", "visto-verde", "Visto em " + dataPtBr(item.vistoEm)));
  }
  corpo.append(meta);

  if (!item.tituloConfirmado) {
    const avisoCaixa = el("div", "sem-ficha");
    avisoCaixa.style.fontFamily = "Georgia, serif";
    avisoCaixa.style.fontStyle = "italic";
    avisoCaixa.textContent =
      "O post salvo não diz o nome deste título, então ele fica sem nota do IMDb " +
      "e sem plataformas — sem chutar uma ficha. Se você souber qual é, toque no " +
      "lápis e edite com o nome certo.";
    corpo.append(avisoCaixa);
  }
  if (item.sinopse) {
    const sinopse = el("p", "sinopse", item.sinopse);
    sinopse.style.marginTop = "1rem";
    corpo.append(sinopse);
  }

  const onde = secaoOndeAssistir(item);
  if (onde) corpo.append(onde);
  if (item.contaFonte) {
    const origem = el("p", "nota-livre", "Salvo de " + item.contaFonte);
    origem.style.color = "var(--muted)";
    origem.style.marginTop = "1.4rem";
    corpo.append(origem);
  }

  remover.addEventListener("click", () => {
    if (corpo.querySelector(".confirmar-remocao")) return;
    acoes.after(confirmacaoRemocao("Confirmar remoção de " + item.titulo, async () => {
      try {
        await adapter.removerTitulo(item.id);
        estado.titulos = estado.titulos.filter((t) => t.id !== item.id);
        fecharModal();
        renderTudo();
        aviso("Removido do dashboard. O post continua nos seus salvos.");
      } catch (e) { aviso("Algo não deu certo. Tente de novo."); }
    }));
  });

  editar.addEventListener("click", () => {
    if (corpo.querySelector(".formulario")) return;
    corpo.append(formularioTitulo(item, () => abrirModalTitulo(item, true)));
  });

  conteudo.append(corpo);
  abrirModal(conteudo, "Detalhes de " + item.titulo);
}

function campo(rotulo, controle) {
  const caixa = el("div", "campo");
  const label = el("label", null, rotulo);
  const id = "campo-" + Math.random().toString(36).slice(2, 9);
  label.htmlFor = id;
  controle.id = id;
  caixa.append(label, controle);
  return caixa;
}

function formularioTitulo(item, aoSalvar) {
  const form = el("form", "formulario");
  const nome = el("input");
  nome.type = "text";
  nome.placeholder = "Nome do filme ou série";
  nome.value = item && item.tituloConfirmado ? item.titulo : "";
  form.append(campo("Nome", nome));

  const campos = el("div", "campos");
  const tipo = el("select");
  [["filme", "Filme"], ["serie", "Série"], ["a_confirmar", "Não sei"]].forEach(([v, r]) => {
    const op = el("option", null, r);
    op.value = v;
    tipo.append(op);
  });
  tipo.value = item?.tipo || "filme";
  const ano = el("input");
  ano.type = "text";
  ano.inputMode = "numeric";
  ano.placeholder = "2025";
  ano.value = item?.ano || "";
  campos.append(campo("Tipo", tipo), campo("Ano (opcional)", ano));
  form.append(campos);

  let descricao = null;
  if (!item) {
    descricao = el("textarea");
    descricao.rows = 2;
    form.append(campo("Descrição (opcional)", descricao));
  }

  const erro = el("p", "erro oculto");
  erro.setAttribute("role", "alert");
  form.append(erro);

  const acoes = el("div", "detalhe-acoes");
  const salvar = el("button", "btn btn-primario btn-pequeno", item ? "Salvar" : "Adicionar ao catálogo");
  salvar.type = "submit";
  const cancelar = el("button", "btn btn-contorno btn-pequeno", "Cancelar");
  cancelar.type = "button";
  cancelar.addEventListener("click", () => form.remove());
  acoes.append(salvar, cancelar);
  form.append(acoes);

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const mostrarErro = (msg) => { erro.textContent = msg; erro.classList.remove("oculto"); };
    if (!nome.value.trim()) return mostrarErro("Dê um nome ao título.");
    const anoTexto = ano.value.trim();
    if (anoTexto && (!/^\d{4}$/.test(anoTexto) || Number(anoTexto) < 1888)) {
      return mostrarErro("Ano deve ter 4 dígitos.");
    }
    try {
      if (item) {
        item.titulo = nome.value.trim();
        item.tituloConfirmado = true;
        item.tipo = tipo.value;
        item.ano = anoTexto ? Number(anoTexto) : null;
        await adapter.salvarTitulo(item);
        renderTudo();
        aoSalvar();
      } else {
        const novo = {
          id: "manual-" + Date.now(),
          titulo: nome.value.trim(),
          tituloConfirmado: true,
          tipo: tipo.value,
          ano: anoTexto ? Number(anoTexto) : null,
          sinopse: descricao.value.trim(),
          contaFonte: null,
          postOrigemUrl: null,
          imdb: null,
          ondeAssistirBr: null,
          visto: false
        };
        await adapter.salvarTitulo(novo);
        estado.titulos.unshift(novo);
        form.remove();
        renderTudo();
        aviso("Título adicionado ao catálogo.");
      }
    } catch (err) {
      mostrarErro(item
        ? "Não consegui salvar. Confira os campos e tente de novo."
        : "Não consegui adicionar. Tente de novo.");
    }
  });
  return form;
}

/* ================= receitas ================= */

function receitasFiltradas() {
  const termo = normalizar(estado.busca);
  return estado.receitas.filter((r) => {
    if (estado.filtroReceita === "ja-fiz" && !r.jaFiz) return false;
    if (estado.filtroReceita === "nao-fiz" && r.jaFiz) return false;
    if (!termo) return true;
    const ingredientes = (r.ingredientes || []).map((i) =>
      typeof i === "string" ? i : i.item);
    return [r.titulo, r.contaFonte, ...ingredientes]
      .some((campo) => normalizar(campo).includes(termo));
  });
}

async function alternarJaFiz(receita, botao) {
  if (botao) botao.disabled = true;
  try {
    const r = await adapter.marcarJaFiz(receita.id, !receita.jaFiz);
    receita.jaFiz = r.jaFiz;
    receita.feitaEm = r.feitaEm;
    renderTudo();
    if (modalAbertoId === receita.id) abrirModalReceita(receita);
  } catch (e) {
    aviso("Algo não deu certo. Tente de novo.");
    if (botao) botao.disabled = false;
  }
}

function cartaoReceita(receita) {
  const arte = arteDoItem(receita, PALETAS_RECEITA);
  const cartao = el("article", "cartao-receita");
  const foto = el("div", "receita-foto motivo-" + arte.motivo);
  foto.style.setProperty("--hue", arte.hue);
  foto.setAttribute("role", "button");
  foto.setAttribute("tabindex", "0");
  foto.setAttribute("aria-label", "Abrir receita " + receita.titulo);
  foto.addEventListener("click", () => abrirModalReceita(receita));
  foto.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); abrirModalReceita(receita); }
  });
  if (receita.fotoUrl) {
    const img = el("img");
    img.src = receita.fotoUrl;
    img.alt = "";
    foto.append(img);
  }
  foto.append(el("div", "grao"));
  foto.append(el("div", "arte-inicial", receita.titulo.trim().charAt(0).toUpperCase()));
  foto.append(el("div", "eyebrow",
    "Receita" + (receita.contaFonte ? " · " + receita.contaFonte : "")));
  const bloco = el("div");
  bloco.append(el("div", "arte-barra"), el("div", "nome-arte", receita.titulo));
  foto.append(bloco);
  if (receita.jaFiz) foto.append(el("span", "selo-feita", "✓ Já fiz"));
  cartao.append(foto);

  const corpo = el("div", "receita-corpo");
  const meta = el("div", "meta");
  meta.append(el("span", null,
    (receita.ingredientes?.length || 0) + " ingredientes · " +
    (receita.modoDePreparo?.length || 0) + " passos" +
    (receita.jaFiz && receita.feitaEm ? " · feita em " + dataPtBr(receita.feitaEm) : "")));
  if (receita.tempoPreparo) meta.append(el("span", null, "⏱ " + receita.tempoPreparo));
  if (receita.porcoes) meta.append(el("span", null, receita.porcoes));
  corpo.append(meta);

  const acoes = el("div", "receita-acoes");
  const ver = el("button", "btn btn-primario btn-pequeno", "Ver receita");
  ver.type = "button";
  ver.addEventListener("click", () => abrirModalReceita(receita));
  const marcar = el("button", "btn btn-contorno btn-pequeno btn-feita" +
    (receita.jaFiz ? " marcado" : ""), receita.jaFiz ? "✓ Já fiz" : "Marcar já fiz");
  marcar.type = "button";
  marcar.setAttribute("aria-pressed", String(!!receita.jaFiz));
  marcar.addEventListener("click", () => alternarJaFiz(receita, marcar));
  acoes.append(ver, marcar);
  if (receita.postOrigemUrl) {
    const link = el("a", "acao-circular", "↗");
    link.href = receita.postOrigemUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.setAttribute("aria-label", "Ver post original de " + receita.titulo);
    acoes.append(link);
  }
  corpo.append(acoes);
  cartao.append(corpo);
  return cartao;
}

function renderReceitas() {
  const feitas = estado.receitas.filter((r) => r.jaFiz).length;
  $("#subtitulo-receitas").textContent =
    estado.receitas.length + (estado.receitas.length === 1 ? " receita" : " receitas") +
    " dos seus salvos" + (feitas ? " · " + feitas + (feitas === 1 ? " já feita" : " já feitas") : "");
  $("#faixa-receitas").innerHTML = "";
  $("#faixa-receitas").append(faixaClassificacao(true));

  const raiz = $("#receitas");
  raiz.innerHTML = "";
  const filtros = el("div", "filtros");
  filtros.setAttribute("aria-label", "Filtros de receitas");
  [["todas", "Todas"], ["nao-fiz", "Ainda não fiz"], ["ja-fiz", "Já fiz"]].forEach(([v, r]) => {
    const chip = el("button", "chip" + (estado.filtroReceita === v ? " ativo" : ""), r);
    chip.type = "button";
    chip.setAttribute("aria-pressed", String(estado.filtroReceita === v));
    chip.addEventListener("click", () => { estado.filtroReceita = v; renderTudo(); });
    filtros.append(chip);
  });
  raiz.append(filtros);

  if (!estado.receitas.length) {
    raiz.append(el("p", "sem-resultados",
      "Nenhuma receita por aqui ainda. Conforme a classificação avança, elas aparecem aqui."));
    return;
  }
  const itens = receitasFiltradas();
  if (!itens.length) {
    raiz.append(el("p", "sem-resultados", "Nenhuma receita com essa busca."));
    return;
  }
  const grade = el("div", "grade-receitas");
  itens.forEach((r) => grade.append(cartaoReceita(r)));
  raiz.append(grade);
}

function abrirModalReceita(receita) {
  modalAbertoId = receita.id;
  const conteudo = el("div", "receita-detalhe");
  conteudo.append(arteLarga(receita, PALETAS_RECEITA, true));
  const corpo = el("div", "detalhe-corpo");

  const acoes = el("div", "detalhe-acoes");
  if (receita.postOrigemUrl) {
    const ver = el("a", "btn btn-primario", "▶ Ver no Instagram");
    ver.href = receita.postOrigemUrl;
    ver.target = "_blank";
    ver.rel = "noopener noreferrer";
    acoes.append(ver);
  }
  const marcar = el("button", "btn btn-secundario btn-feita" + (receita.jaFiz ? " marcado" : ""),
    receita.jaFiz ? "✓ Já fiz" : "+ Marcar já fiz");
  marcar.type = "button";
  marcar.setAttribute("aria-pressed", String(!!receita.jaFiz));
  marcar.addEventListener("click", () => alternarJaFiz(receita, marcar));
  const remover = el("button", "acao-circular", "🗑");
  remover.type = "button";
  remover.setAttribute("aria-label", "Remover " + receita.titulo + " do dashboard");
  acoes.append(marcar, remover);
  corpo.append(acoes);
  remover.addEventListener("click", () => {
    if (corpo.querySelector(".confirmar-remocao")) return;
    acoes.after(confirmacaoRemocao("Confirmar remoção de " + receita.titulo, async () => {
      try {
        await adapter.removerReceita(receita.id);
        estado.receitas = estado.receitas.filter((r) => r.id !== receita.id);
        fecharModal();
        renderTudo();
        aviso("Removida do dashboard. O post continua nos seus salvos.");
      } catch (e) { aviso("Algo não deu certo. Tente de novo."); }
    }));
  });

  const meta = el("p", "nota-livre",
    (receita.contaFonte ? "Receita de " + receita.contaFonte : "Receita dos seus salvos") +
    (receita.tempoPreparo ? " · ⏱ " + receita.tempoPreparo : "") +
    (receita.porcoes ? " · " + receita.porcoes : "") +
    (receita.jaFiz && receita.feitaEm ? " · feita em " + dataPtBr(receita.feitaEm) : ""));
  meta.style.color = "var(--muted)";
  meta.style.marginTop = "1.1rem";
  corpo.append(meta);

  corpo.append(el("h3", "secao", "Ingredientes"));
  const lista = el("ul", "ingredientes");
  (receita.ingredientes || []).forEach((ing) => {
    if (ing && typeof ing === "object" && ing.grupo) {
      lista.append(el("li", "grupo-ingredientes", ing.grupo));
      return;
    }
    const li = el("li");
    const caixa = el("input");
    caixa.type = "checkbox";
    caixa.setAttribute("aria-label",
      "Marcar ingrediente " + (typeof ing === "string" ? ing : ing.item));
    caixa.addEventListener("change", () => li.classList.toggle("riscado", caixa.checked));
    const texto = el("span");
    if (typeof ing === "string") {
      texto.textContent = ing;
    } else {
      if (ing.quantidade) texto.append(el("span", "qtd", ing.quantidade + " de "));
      texto.append(document.createTextNode(ing.item));
    }
    li.append(caixa, texto);
    lista.append(li);
  });
  corpo.append(lista);

  const tituloPreparo = el("h3", "secao", "Modo de preparo");
  tituloPreparo.style.marginTop = "1.8rem";
  corpo.append(tituloPreparo);
  const passos = el("ol", "preparo");
  (receita.modoDePreparo || []).forEach((passo) => passos.append(el("li", null, passo)));
  corpo.append(passos);

  if (receita.faltandoNaFonte?.length) {
    corpo.append(el("p", "faltando",
      "O post não informa: " + receita.faltandoNaFonte.join(", ") +
      ". Nada disso foi inventado aqui."));
  }
  if (receita.nota) corpo.append(el("p", "nota-receita", receita.nota));

  conteudo.append(corpo);
  abrirModal(conteudo, "Receita " + receita.titulo);
}

function formularioReceita() {
  const form = el("form", "formulario");
  form.style.borderTop = "0";
  form.style.marginTop = "0";
  form.style.paddingTop = "0";
  const nome = el("input");
  nome.type = "text";
  form.append(campo("Nome da receita", nome));
  const ingredientes = el("textarea");
  ingredientes.rows = 5;
  form.append(campo("Ingredientes (um por linha)", ingredientes));
  const preparo = el("textarea");
  preparo.rows = 5;
  form.append(campo("Modo de preparo (um passo por linha)", preparo));
  const erro = el("p", "erro oculto");
  erro.setAttribute("role", "alert");
  form.append(erro);
  const acoes = el("div", "detalhe-acoes");
  const salvar = el("button", "btn btn-primario btn-pequeno", "Adicionar receita");
  salvar.type = "submit";
  const cancelar = el("button", "btn btn-contorno btn-pequeno", "Cancelar");
  cancelar.type = "button";
  cancelar.addEventListener("click", () => form.remove());
  acoes.append(salvar, cancelar);
  form.append(acoes);

  const linhas = (texto) => texto.split("\n").map((l) => l.trim()).filter(Boolean);
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const mostrarErro = (msg) => { erro.textContent = msg; erro.classList.remove("oculto"); };
    if (!nome.value.trim()) return mostrarErro("Dê um nome à receita.");
    if (!linhas(ingredientes.value).length) return mostrarErro("Liste pelo menos um ingrediente.");
    if (!linhas(preparo.value).length) return mostrarErro("Escreva pelo menos um passo do preparo.");
    try {
      const nova = {
        id: "manual-" + Date.now(),
        titulo: nome.value.trim(),
        contaFonte: null,
        postOrigemUrl: null,
        tempoPreparo: null,
        porcoes: null,
        ingredientes: linhas(ingredientes.value).map((item) => ({ item, quantidade: null })),
        modoDePreparo: linhas(preparo.value),
        faltandoNaFonte: [],
        jaFiz: false
      };
      await adapter.salvarReceita(nova);
      estado.receitas.unshift(nova);
      form.remove();
      renderTudo();
      aviso("Receita adicionada.");
    } catch (err) {
      mostrarErro("Não consegui adicionar. Tente de novo.");
    }
  });
  return form;
}

function renderAdicionar() {
  const montar = (raizSel, rotulo, criarForm) => {
    const raiz = $(raizSel);
    raiz.innerHTML = "";
    const botao = el("button", "btn btn-contorno", "+ " + rotulo);
    botao.type = "button";
    botao.setAttribute("aria-expanded", "false");
    botao.addEventListener("click", () => {
      const existente = raiz.querySelector(".cartao-form");
      if (existente) {
        existente.remove();
        botao.textContent = "+ " + rotulo;
        botao.setAttribute("aria-expanded", "false");
        return;
      }
      const cartao = el("div", "cartao-form");
      cartao.append(criarForm());
      raiz.append(cartao);
      botao.textContent = "✕ " + rotulo;
      botao.setAttribute("aria-expanded", "true");
    });
    raiz.append(botao);
  };
  montar("#adicionar-titulo", "Adicionar filme ou série manualmente",
    () => formularioTitulo(null, null));
  montar("#adicionar-receita", "Adicionar receita manualmente", formularioReceita);
}

/* ================= render geral, busca e navegação ================= */

function renderRodape() {
  const p = estado.progresso;
  $("#rodape").textContent =
    p.classificados + " de " + p.totalSalvos +
    " salvos de @sua-conta classificados. O dashboard se atualiza sozinho uma vez " +
    "por dia a partir das coleções já classificadas; o botão no topo atualiza na hora. " +
    "Implementação de referência do Salvaí " + estado.versaoModelo +
    " — itens de demonstração fictícios, sem dados pessoais.";
}

function renderTudo() {
  const area = estado.area;
  $("#painel-inicio").classList.toggle("oculto", area !== "inicio");
  $("#painel-categoria").classList.toggle("oculto", area !== "categoria");
  $("#painel-filmes").classList.toggle("oculto", area !== "filmes");
  $("#painel-receitas").classList.toggle("oculto", area !== "receitas");
  // Busca instantânea só existe nas áreas especiais.
  const comBusca = area === "filmes" || area === "receitas";
  $("#btn-busca").classList.toggle("oculto", !comBusca);
  if (!comBusca) {
    $("#busca-caixa").classList.add("oculto");
    $("#busca-linha").classList.add("oculto");
  }
  document.querySelectorAll("#busca, #busca-movel").forEach((input) => {
    input.placeholder = area === "receitas" ? "Receitas, ingredientes…" : "Títulos, @…";
    input.setAttribute("aria-label",
      area === "receitas" ? "Buscar receita ou ingrediente" : "Buscar filme ou série");
  });
  atualizarTopo();
  if (area === "inicio") renderInicio();
  else if (area === "categoria") renderCategoria();
  else if (area === "filmes") renderCatalogo();
  else renderReceitas();
  renderAdicionar();
  renderRodape();
}

function atualizarTopo() {
  const solido = window.scrollY > 24 || estado.area !== "filmes" || modoGrade();
  $("#topo").classList.toggle("solido", solido);
}

function trocarArea(area) {
  estado.area = area;
  renderTudo();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* Barra de ferramentas flutuante (speed dial) + pesquisa global. */
function fecharFerramentas() {
  $("#ferramentas-acoes").classList.add("oculto");
  $("#btn-ferramentas").setAttribute("aria-expanded", "false");
}
function fecharBuscaGlobal() {
  $("#busca-global").classList.add("oculto");
  document.body.style.overflow = "";
}
function resultadosBuscaGlobal(termo) {
  const q = termo.trim().toLowerCase();
  const caixa = $("#busca-global-resultados");
  caixa.innerHTML = "";
  if (!q) {
    caixa.append(el("p", "busca-global-vazio",
      "Digite para procurar em filmes e séries, receitas e itens das categorias."));
    return;
  }
  const casa = (...campos) => campos.some((c) => (c || "").toLowerCase().includes(q));
  const achados = [];
  estado.titulos.filter((i) => casa(i.titulo, i.descricao, i.contaFonte))
    .forEach((i) => achados.push({ rotulo: "Filmes e séries", titulo: i.titulo,
      detalhe: i.contaFonte || "", abrir: () => abrirModalTitulo(i) }));
  estado.receitas.filter((r) => casa(r.titulo, r.descricao, r.contaFonte,
      (r.ingredientes || []).join(" ")))
    .forEach((r) => achados.push({ rotulo: "Receitas", titulo: r.titulo,
      detalhe: r.contaFonte || "", abrir: () => abrirModalReceita(r) }));
  estado.categorias.filter((c) => c.tipo !== "especial").forEach((cat) => {
    (cat.itens || []).filter((i) => casa(i.titulo, i.descricao, i.autor))
      .forEach((i) => achados.push({ rotulo: cat.nome, titulo: i.titulo,
        detalhe: i.autor || "",
        abrir: () => { if (i.url) window.open(i.url, "_blank", "noopener"); } }));
  });
  if (!achados.length) {
    caixa.append(el("p", "busca-global-vazio", "Nada encontrado para “" + termo + "”."));
    return;
  }
  achados.slice(0, 60).forEach((a) => {
    const b = el("button", "busca-global-item");
    b.type = "button";
    b.append(el("span", "busca-global-rotulo", a.rotulo));
    b.append(el("span", "busca-global-titulo", a.titulo));
    if (a.detalhe) b.append(el("span", "busca-global-detalhe", a.detalhe));
    b.addEventListener("click", () => { fecharBuscaGlobal(); a.abrir(); });
    caixa.append(b);
  });
}
function ligarFerramentas() {
  $("#btn-ferramentas").addEventListener("click", (e) => {
    e.stopPropagation();
    const acoes = $("#ferramentas-acoes");
    const abrir = acoes.classList.contains("oculto");
    acoes.classList.toggle("oculto", !abrir);
    $("#btn-ferramentas").setAttribute("aria-expanded", String(abrir));
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest("#ferramentas")) fecharFerramentas();
  });
  $("#btn-ferramenta-casa").addEventListener("click", () => {
    fecharFerramentas();
    irParaInicio();
  });
  $("#btn-ferramenta-busca").addEventListener("click", () => {
    fecharFerramentas();
    $("#busca-global").classList.remove("oculto");
    document.body.style.overflow = "hidden";
    resultadosBuscaGlobal($("#busca-global-input").value);
    $("#busca-global-input").focus();
  });
  $("#busca-global-fechar").addEventListener("click", fecharBuscaGlobal);
  $("#busca-global-input").addEventListener("input", (e) =>
    resultadosBuscaGlobal(e.target.value));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { fecharFerramentas(); fecharBuscaGlobal(); }
  });
}

function ligarEventos() {
  ligarFerramentas();
  $("#logo").addEventListener("click", irParaInicio);
  $("#voltar-receitas").addEventListener("click", irParaInicio);
  $("#btn-atualizar").addEventListener("click", atualizarAgora);
  window.addEventListener("scroll", atualizarTopo, { passive: true });

  const caixa = $("#busca-caixa");
  const linha = $("#busca-linha");
  const movel = () => window.matchMedia("(max-width: 760px)").matches;
  $("#btn-busca").addEventListener("click", () => {
    if (movel()) {
      linha.classList.toggle("oculto");
      if (!linha.classList.contains("oculto")) $("#busca-movel").focus();
    } else {
      caixa.classList.toggle("oculto");
      if (!caixa.classList.contains("oculto")) $("#busca").focus();
    }
  });
  const aoDigitar = (valor) => {
    estado.busca = valor;
    $("#busca").value = valor;
    $("#busca-movel").value = valor;
    $("#busca-limpar").classList.toggle("oculto", !valor);
    renderTudo();
  };
  $("#busca").addEventListener("input", (e) => aoDigitar(e.target.value));
  $("#busca-movel").addEventListener("input", (e) => aoDigitar(e.target.value));
  $("#busca-fechar").addEventListener("click", () => {
    caixa.classList.add("oculto");
    aoDigitar("");
  });
  $("#busca-limpar").addEventListener("click", () => aoDigitar(""));
}

async function iniciar() {
  ligarEventos();
  try {
    const dados = await adapter.carregar();
    // Demonstração: breve estado de carregamento para mostrar o spinner.
    await new Promise((r) => setTimeout(r, 550));
    estado.titulos = dados.titulos.map((t) => ({ contaFonte: "@conta.exemplo", ...t }));
    estado.receitas = dados.receitas.map((r) => ({ contaFonte: "@conta.exemplo", ...r }));
    estado.categorias = dados.categorias || [];
    estado.progresso = dados.progresso;
    estado.versaoModelo = dados.versaoModelo || "—";
    $("#carregando").classList.add("oculto");
    renderTudo();
  } catch (e) {
    const caixa = $("#carregando");
    caixa.innerHTML = "";
    caixa.style.flexDirection = "column";
    caixa.style.gap = "1rem";
    caixa.append(el("p", null, "Não consegui carregar o dashboard."));
    const tentar = el("button", "btn btn-primario", "Tentar de novo");
    tentar.type = "button";
    tentar.addEventListener("click", () => location.reload());
    caixa.append(tentar);
  }
}

document.addEventListener("DOMContentLoaded", iniciar);
