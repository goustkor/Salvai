/*
 * Salvaí — implementação de referência (comportamento)
 *
 * Reproduz fielmente o comportamento do dashboard: tela inicial de
 * categorias (especiais em largura total com ícone; comuns e
 * preexistentes em cards sólidos sem ícone, abrindo lista simples
 * clicável), faixa de classificação em levas de 50 somente na tela
 * inicial, vitrine com hero (sinopse curta, nota IMDb, ano e tipo
 * quando confirmados) e fileiras de cards limpos, busca
 * instantânea, chips de filtro roláveis (tipo + estado + plataforma
 * de assinatura com nome normalizado — variantes como "Netflix
 * Standard with Ads" e "HBO Max Amazon Channel" fundem no chip da
 * plataforma-base, ver nomePlataformaNormalizado — combinados com
 * AND) que trocam para o modo grade,
 * fichas de título/receita em tela cheia no celular (pôster expansível ao
 * arrastar para baixo, trailer oficial quando confirmado), marcar
 * visto/já fiz, onde assistir agrupado, selo IMDb, item de baixa
 * confiança sem ficha inventada, edição/remoção e adição manual.
 * O botão voltar do aparelho fecha a camada atual (ficha > busca
 * global > menu > categoria > início) via histórico interno —
 * ver a seção "histórico interno" abaixo.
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
    // (até 50 salvos ainda sem coleção — caminho manual para acelerar; a
    // tarefa diária já sincroniza o backlog aos poucos, teto total de
    // 30 posts/dia, e nunca roda em paralelo com o botão; ver
    // OPERACAO.md seções 4–5) e a página reconsulta o estado a cada 8s
    // até terminar. O resultado da leva vem no progresso:
    // estado_classificacao pronto|classificando|concluido|erro|limite,
    // classificados_ultima_leva e mensagem_status. Em limite (429) a
    // leva para sem retry, o parcial real fica classificado e o status
    // avisa com honestidade.
    return { iniciado: true };
  },
  async atualizarAgora() {
    // Espaço real: traz itens novos das coleções já classificadas e
    // refresca nota do IMDb / onde assistir e preenche a sinopse
    // curta confirmada quando faltar, sem apagar marcações.
    // Não classifica nada nem substitui a tarefa diária, que classifica
    // os salvos novos primeiro (até 20/dia) e usa a cota que sobrar
    // (teto total de 30 posts/dia) para sincronizar gradualmente o
    // backlog, no horário escolhido pela pessoa (OPERACAO.md §4).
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
  filtroPlataforma: null, // nome NORMALIZADO da plataforma de assinatura | null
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

/* ================= histórico interno (botão voltar) =================
 *
 * Sem isto, o voltar do celular fecha o espaço inteiro em vez de
 * fechar a ficha. Cada camada aberta — categoria (área especial ou
 * lista simples), menu de ferramentas, busca global e ficha — vira
 * uma entrada no histórico do navegador (pushState com a profundidade
 * da pilha). O voltar do aparelho dispara popstate e fecha só a
 * camada do topo, na ordem ficha > busca > menu > categoria >
 * início; só sai do espaço quando não há camada aberta.
 *
 * Fechar pelo botão (✕, Escape, casinha, logo, "← Categorias") NÃO
 * fecha a interface direto: chama history.back()/go(-n) e quem fecha
 * é o mesmo popstate. Assim nunca sobra entrada duplicada no
 * histórico nem a interface dessincroniza da pilha. Reabrir a ficha
 * para atualizar o conteúdo (marcar visto, salvar edição) não empilha
 * camada nova. Se a plataforma bloquear pushState (ex.: iframe
 * restrito), cai para fechar direto na interface, sem histórico.
 */
const pilhaCamadas = []; // { tipo: "categoria" | "menu" | "busca" | "ficha" }
let historicoDisponivel = true;
let aguardandoPopstate = false;

function camadaTopo() {
  return pilhaCamadas[pilhaCamadas.length - 1] || null;
}

function empilharCamada(tipo) {
  pilhaCamadas.push({ tipo });
  if (!historicoDisponivel) return;
  try {
    history.pushState(
      { salvaiCamada: pilhaCamadas.length, salvaiTipo: tipo }, "");
  } catch (e) {
    historicoDisponivel = false;
  }
}

// Troca a camada do topo por outra sem nova entrada (menu -> busca).
function substituirCamadaTopo(tipo) {
  const topo = camadaTopo();
  if (!topo) { empilharCamada(tipo); return; }
  topo.tipo = tipo;
  if (!historicoDisponivel) return;
  try {
    history.replaceState(
      { salvaiCamada: pilhaCamadas.length, salvaiTipo: tipo }, "");
  } catch (e) {
    historicoDisponivel = false;
  }
}

function atualizarTravaRolagem() {
  const travado = pilhaCamadas.some(
    (c) => c.tipo === "ficha" || c.tipo === "busca");
  document.body.style.overflow = travado ? "hidden" : "";
}

// Fecha a interface de uma camada já retirada da pilha.
function fecharCamadaUI(camada) {
  if (!camada) return;
  if (camada.tipo === "ficha") fecharModalUI();
  else if (camada.tipo === "busca") fecharBuscaGlobalUI();
  else if (camada.tipo === "menu") fecharFerramentasUI();
  else if (camada.tipo === "categoria") irParaInicioUI(false);
  atualizarTravaRolagem();
}

// Pede para fechar a camada do topo (se for do tipo esperado).
// Com histórico, quem fecha é o popstate; sem, fecha direto.
function solicitarFecharCamada(tipo) {
  const topo = camadaTopo();
  if (!topo || topo.tipo !== tipo) return false;
  if (historicoDisponivel) {
    if (aguardandoPopstate) return true; // já a caminho; não duplicar
    aguardandoPopstate = true;
    setTimeout(() => { aguardandoPopstate = false; }, 600);
    history.back();
  } else {
    fecharCamadaUI(pilhaCamadas.pop());
  }
  return true;
}

// Casinha/logo/"← Categorias": desempilha tudo de uma vez.
function fecharTodasCamadas() {
  if (!pilhaCamadas.length) { irParaInicioUI(true); return; }
  if (historicoDisponivel) {
    if (aguardandoPopstate) return;
    aguardandoPopstate = true;
    setTimeout(() => { aguardandoPopstate = false; }, 600);
    history.go(-pilhaCamadas.length);
  } else {
    while (pilhaCamadas.length) fecharCamadaUI(pilhaCamadas.pop());
    irParaInicioUI(false);
  }
}

function inicializarHistorico() {
  try {
    history.replaceState({ salvaiCamada: 0, salvaiTipo: "inicio" }, "");
  } catch (e) {
    historicoDisponivel = false;
  }
  window.addEventListener("popstate", (e) => {
    aguardandoPopstate = false;
    const alvo = e.state && typeof e.state.salvaiCamada === "number"
      ? e.state.salvaiCamada : 0;
    // Voltar (inclusive go(-n) da casinha): fecha até a profundidade
    // da entrada destino. Avançar não reabre camada já fechada.
    while (pilhaCamadas.length > alvo) {
      fecharCamadaUI(pilhaCamadas.pop());
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const topo = camadaTopo();
    if (topo) solicitarFecharCamada(topo.tipo);
  });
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

/* Selo Rotten Tomatoes (1.8.0): 🍅 Tomatometer e, quando houver,
 * nota do público, com link para a página do título. Só aparece
 * com correspondência confirmada e nota publicada; no card não
 * entra (card mantém só a estrela do IMDb). */
function seloRottenTomatoes(item, grande) {
  const rt = item.rottenTomatoes;
  if (!rt || !rt.url || (rt.notaCritica == null && rt.notaPublico == null)) return null;
  const a = el("a", "selo-rt");
  a.href = rt.url;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  a.title = "Ver no Rotten Tomatoes" + (rt.escopo ? " (" + rt.escopo + ")" : "");
  const partes = [];
  if (rt.notaCritica != null) partes.push("crítica " + Math.round(rt.notaCritica) + "%");
  if (rt.notaPublico != null) partes.push("público " + Math.round(rt.notaPublico) + "%");
  a.setAttribute("aria-label",
    "Rotten Tomatoes de " + item.titulo + ": " + partes.join(", ") +
    (rt.escopo ? " (" + rt.escopo + ")" : ""));
  if (grande) a.style.fontSize = "1rem";
  a.append(el("span", null, "🍅"));
  if (rt.notaCritica != null) a.append(el("span", null, Math.round(rt.notaCritica) + "%"));
  if (rt.notaPublico != null) {
    a.append(el("span", "rt-publico", "🍿 " + Math.round(rt.notaPublico) + "%"));
  }
  a.append(el("span", "rt-nome", "Rotten Tomatoes"));
  a.addEventListener("click", (e) => e.stopPropagation());
  return a;
}

/* ================= faixa de classificação ================= */

function faixaClassificacao() {
  const p = estado.progresso;
  const faltam = Math.max(0, p.totalSalvos - p.classificados);
  const pct = p.totalSalvos ? Math.round((p.classificados / p.totalSalvos) * 100) : 0;

  const faixa = el("section", "faixa no-fluxo");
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
// Botãozinho "i": a descrição NÃO fica exposta no card; aparece em
// popover ao tocar, sem navegar.
function anexarInfoCategoria(envolucro, cat) {
  if (!cat.descricao) return;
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

function rotuloAriaCategoria(cat) {
  return "Abrir categoria " + cat.nome +
    " (" + rotuloSalvos(contagemCategoria(cat)) + ")" +
    (cat.tipo === "preexistente" ? ", coleção sua, já existia antes do Salvaí" : "");
}

// Card ESPECIAL (Filmes e séries, Receitas): um por linha, largura
// total, fundo sólido escuro, ícone grande à esquerda, título à
// direita do ícone, contagem e botão "i". Sem gradiente colorido.
function cartaoCategoriaEspecial(cat) {
  const envolucro = el("div", "cartao-cat-wrap");
  const cartao = el("button", "cartao-cat cartao-cat-especial area-" + cat.area);
  cartao.type = "button";
  cartao.setAttribute("aria-label", rotuloAriaCategoria(cat));
  const icone = el("div", "cat-icone cat-icone-grande");
  icone.append(iconeCategoria(cat));
  cartao.append(icone);
  const textos = el("div", "cat-textos");
  textos.append(el("div", "cat-nome", cat.nome));
  const meta = el("div", "cat-meta");
  meta.append(el("span", null, rotuloSalvos(contagemCategoria(cat))));
  textos.append(meta);
  cartao.append(textos);
  cartao.append(el("span", "cat-seta", "›"));
  cartao.addEventListener("click", () => trocarArea(cat.area));
  envolucro.append(cartao);
  anexarInfoCategoria(envolucro, cat);
  return envolucro;
}

// Card COMUM/preexistente: simples e sólido, SEM ícone — título,
// contagem, botão "i" e selo discreto "Coleção sua" nas preexistentes.
function cartaoCategoriaComum(cat) {
  const envolucro = el("div", "cartao-cat-wrap");
  const cartao = el("button", "cartao-cat cartao-cat-comum");
  cartao.type = "button";
  cartao.setAttribute("aria-label", rotuloAriaCategoria(cat));
  cartao.append(el("div", "cat-nome", cat.nome));
  const meta = el("div", "cat-meta");
  meta.append(el("span", null, rotuloSalvos(contagemCategoria(cat))));
  if (cat.tipo === "preexistente") {
    meta.append(el("span", "selo-preexistente", "Coleção sua"));
  }
  cartao.append(meta);
  cartao.addEventListener("click", () => abrirCategoria(cat.id));
  envolucro.append(cartao);
  anexarInfoCategoria(envolucro, cat);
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

  // Progresso + "Classificar próximos 50" SÓ na tela inicial de
  // categorias — dentro de categoria e na ficha, não aparece.
  raiz.append(faixaClassificacao());

  const secao = el("section", "inicio-secao");
  secao.setAttribute("aria-label", "Categorias");
  const especiais = el("div", "lista-especiais");
  categoriasEspeciais().forEach((cat) => especiais.append(cartaoCategoriaEspecial(cat)));
  secao.append(especiais);
  const comuns = estado.categorias.filter((c) => c.tipo !== "especial");
  if (comuns.length) {
    const grade = el("div", "grade-categorias");
    comuns.forEach((cat) => grade.append(cartaoCategoriaComum(cat)));
    secao.append(grade);
  }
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
  const cat = estado.categorias.find((c) => c.id === id);
  if (!cat || cat.tipo === "especial") return;
  empilharCamada("categoria");
  estado.area = "categoria";
  estado.categoriaAtual = id;
  estado.busca = "";
  $("#busca").value = "";
  $("#busca-movel").value = "";
  renderTudo();
  window.scrollTo(0, 0);
}

// Volta à tela inicial desempilhando as camadas (histórico interno).
function irParaInicio() {
  fecharTodasCamadas();
}

function irParaInicioUI(suave) {
  estado.area = "inicio";
  estado.categoriaAtual = null;
  estado.busca = "";
  $("#busca").value = "";
  $("#busca-movel").value = "";
  renderTudo();
  window.scrollTo({ top: 0, behavior: suave ? "smooth" : "auto" });
}

/* ================= hero ================= */

// "O que assistir hoje": a cada abertura da categoria, o destaque é
// sorteado entre os títulos ainda não vistos (todos vistos: qualquer um).
function sortearDestaque() {
  const lista = estado.titulos;
  if (!lista.length) { estado.destaqueId = null; return; }
  const naoVistos = lista.filter((t) => !t.visto);
  const candidatos = naoVistos.length ? naoVistos : lista;
  estado.destaqueId =
    candidatos[Math.floor(Math.random() * candidatos.length)].id;
}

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

  // Hero (1.7.0): imagem, título, metadados leves (nota IMDb com
  // estrela, ano e tipo), sinopse curta e o botãozinho de detalhes
  // ao lado do título — só o que estiver confirmado/existir; sem
  // sinopse confirmada, ela simplesmente não aparece. Sem voltar
  // (casinha flutuante e voltar do aparelho fazem isso), sem
  // "Dos seus salvos"/"salvo de", sem onde assistir e sem
  // "Ver no Instagram"/"Marcar como visto" — isso vive na ficha.
  // Título a confirmar não ganha nota, ano, tipo nem sinopse.
  const conteudo = el("div", "hero-conteudo");
  const linhaTitulo = el("div", "hero-titulo-linha");
  linhaTitulo.append(el("h1", null,
    item.tituloConfirmado ? item.titulo : "Título a confirmar"));
  const info = el("button", "btn-info btn-info-hero", "ⓘ");
  info.type = "button";
  info.setAttribute("aria-label", "Detalhes de " + item.titulo);
  info.addEventListener("click", () => abrirModalTitulo(item));
  linhaTitulo.append(info);
  conteudo.append(linhaTitulo);

  if (item.tituloConfirmado) {
    const meta = el("div", "hero-meta");
    if (item.imdb?.nota != null) {
      const nota = el("span", "nota", "★ " + notaPtBr(item.imdb.nota) + " IMDb");
      nota.setAttribute("aria-label",
        "Nota " + notaPtBr(item.imdb.nota) + " no IMDb");
      meta.append(nota);
    }
    if (item.rottenTomatoes?.notaCritica != null) {
      const rt = el("span", "nota",
        "🍅 " + Math.round(item.rottenTomatoes.notaCritica) + "%");
      rt.setAttribute("aria-label",
        "Nota da crítica " + Math.round(item.rottenTomatoes.notaCritica) +
        "% no Rotten Tomatoes");
      meta.append(rt);
    }
    if (item.ano) meta.append(el("span", null, String(item.ano)));
    if (item.tipo === "filme" || item.tipo === "serie") {
      meta.append(el("span", null, tipoRotulo(item)));
    }
    if (meta.childElementCount) conteudo.append(meta);

    const sinopse = esc(item.sinopse).trim();
    if (sinopse) conteudo.append(el("p", "sinopse", sinopse));
  }
  hero.append(conteudo);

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

/* Filtros do catálogo (1.7.0), estilo Netflix: uma fileira de chips
 * rolável na horizontal — Todos, Filmes, Séries, Não vistos, Vistos
 * e um chip por plataforma de ASSINATURA presente nos dados (só
 * assinatura: aluguel/compra/"em breve" não viram chip).
 *
 * Lógica: três dimensões independentes combinadas com AND —
 * tipo (filme|série), estado (não vistos|vistos) e plataforma.
 * Dentro de cada dimensão a escolha é única; tocar no chip já ativo
 * desliga aquela dimensão. "Todos" limpa as três dimensões de uma
 * vez (a busca digitada continua valendo) e fica ativo quando
 * nenhuma dimensão está filtrando. Qualquer filtro ativo (ou busca)
 * troca a vitrine (hero + fileiras) pelo modo grade.
 *
 * Normalização de plataforma (1.7.1): fontes de "onde assistir"
 * gravam variantes da mesma plataforma — plano com anúncios ou
 * canal dentro de outra loja — e cada variante viraria um chip
 * separado ("Netflix" × "Netflix Standard with Ads", "Apple TV" ×
 * "Apple TV Amazon Channel", "HBO Max" × "HBO Max Amazon Channel").
 * Chip, filtro e exibição resumida usam o nome NORMALIZADO: só
 * caem os sufixos conhecidos da lista abaixo (do mais longo para o
 * mais curto, repetindo até não sobrar nenhum; comparação sem
 * diferenciar maiúsculas). É conservador de propósito: nada de
 * remover prefixo nem palavra genérica, então plataformas realmente
 * distintas continuam distintas — "Prime Video" continua "Prime
 * Video", "Claro tv+" continua "Claro tv+" e "Apple TV Store"
 * (aluguel/compra) NÃO vira "Apple TV" (assinatura); os grupos
 * assinatura/aluguel/compra/"em breve" seguem separados. A ficha
 * mostra o nome normalizado deduplicado por grupo e guarda o nome
 * original gravado como detalhe (title/aria-label do chip). O
 * enriquecimento futuro já deve gravar o nome normalizado (ver
 * SPEC.md seção 3 e OPERACAO.md); esta normalização na exibição
 * cobre os dados já gravados com variante. */
const SUFIXOS_VARIANTE_PLATAFORMA = [
  " Amazon Prime Video Channel",
  " Prime Video Channel",
  " Amazon Channel",
  " Apple TV Channel",
  " Standard with Ads",
  " Basic with Ads",
  " with Ads"
];

function nomePlataformaNormalizado(nome) {
  let limpo = esc(nome).trim().replace(/\s+/g, " ");
  let removeu = true;
  while (removeu) {
    removeu = false;
    for (const sufixo of SUFIXOS_VARIANTE_PLATAFORMA) {
      // Só remove se sobrar um nome: "Amazon Channel" sozinho (sem
      // plataforma-base) fica como está, nunca vira texto vazio.
      if (limpo.length > sufixo.length
          && limpo.toLowerCase().endsWith(sufixo.toLowerCase())) {
        limpo = limpo.slice(0, -sufixo.length).trim();
        removeu = true;
        break;
      }
    }
  }
  return limpo;
}

// Lista de plataformas de um mesmo grupo/título já resumida: nome
// normalizado, sem repetir a mesma plataforma (ex.: "Netflix" +
// "Netflix Standard with Ads" no mesmo título viram um item só).
// `detalhe` guarda os nomes originais gravados quando diferem do
// normalizado, para a ficha não perder essa informação.
function plataformasResumidas(nomes) {
  const porChave = new Map(); // nome normalizado (minúsculas) -> item
  (nomes || []).forEach((bruto) => {
    const original = esc(bruto).trim();
    if (!original) return;
    const nome = nomePlataformaNormalizado(original);
    const chave = normalizar(nome);
    if (!porChave.has(chave)) porChave.set(chave, { nome, originais: [] });
    const item = porChave.get(chave);
    if (!item.originais.includes(original)) item.originais.push(original);
  });
  return [...porChave.values()].map((item) => ({
    nome: item.nome,
    detalhe: item.originais.some((o) => o !== item.nome)
      ? item.originais.join(" · ")
      : null
  }));
}

function plataformasAssinatura() {
  const porNome = new Map(); // nome normalizado -> nome de exibição
  estado.titulos.forEach((t) => {
    (t.ondeAssistirBr?.assinatura || []).forEach((nome) => {
      const exibicao = nomePlataformaNormalizado(nome);
      const chave = normalizar(exibicao);
      if (chave && !porNome.has(chave)) porNome.set(chave, exibicao);
    });
  });
  return [...porNome.values()]
    .sort((a, b) => a.localeCompare(b, "pt-BR"));
}

// Se a plataforma filtrada sumir dos dados (atualização/remoção),
// o filtro cai em vez de prender a grade num vazio sem chip. Um
// filtro gravado como variante ("Netflix Standard with Ads") é
// reescrito para o nome normalizado do chip correspondente.
function validarFiltroPlataforma() {
  if (!estado.filtroPlataforma) return;
  const alvo = normalizar(nomePlataformaNormalizado(estado.filtroPlataforma));
  const correspondente = plataformasAssinatura()
    .find((p) => normalizar(p) === alvo);
  estado.filtroPlataforma = correspondente || null;
}

function filtrosAtivos() {
  return estado.filtroTipo !== "todos"
    || estado.filtroEstado !== "todos"
    || !!estado.filtroPlataforma;
}

function modoGrade() {
  return normalizar(estado.busca) !== "" || filtrosAtivos();
}

function titulosFiltrados() {
  const termo = normalizar(estado.busca);
  const plataforma = normalizar(nomePlataformaNormalizado(estado.filtroPlataforma));
  return estado.titulos.filter((t) => {
    if (estado.filtroTipo !== "todos" && t.tipo !== estado.filtroTipo) return false;
    if (estado.filtroEstado === "vistos" && !t.visto) return false;
    if (estado.filtroEstado === "nao-vistos" && t.visto) return false;
    // O chip é o nome normalizado; título gravado só com a variante
    // ("HBO Max Amazon Channel") casa com o chip "HBO Max".
    if (plataforma && !(t.ondeAssistirBr?.assinatura || [])
      .some((p) => normalizar(nomePlataformaNormalizado(p)) === plataforma)) return false;
    if (!termo) return true;
    const onde = t.ondeAssistirBr;
    const plataformas = onde
      ? [...(onde.assinatura || []), ...(onde.aluguel || []), ...(onde.compra || []),
         ...(onde.emBreve || []).map((e) => e.plataforma)]
      : [];
    // Busca casa o nome gravado e o normalizado ("netflix" acha a
    // variante com anúncios; "amazon channel" continua achando).
    const nomesBuscaveis = plataformas.flatMap(
      (p) => [p, nomePlataformaNormalizado(p)]);
    return [t.titulo, t.sinopse, t.contaFonte, ...nomesBuscaveis]
      .some((campo) => normalizar(campo).includes(termo));
  });
}

// Rótulos dos filtros ativos, para o estado vazio dizer a verdade.
function rotulosFiltrosAtivos() {
  const rotulos = [];
  if (estado.filtroTipo === "filme") rotulos.push("Filmes");
  if (estado.filtroTipo === "serie") rotulos.push("Séries");
  if (estado.filtroEstado === "nao-vistos") rotulos.push("Não vistos");
  if (estado.filtroEstado === "vistos") rotulos.push("Vistos");
  if (estado.filtroPlataforma) rotulos.push(estado.filtroPlataforma);
  return rotulos;
}

// Posição da rolagem da fileira de chips, preservada entre renders
// para o chip tocado (ex.: uma plataforma no fim) não sumir da tela.
let rolagemChips = 0;

function chipsFiltro() {
  validarFiltroPlataforma();
  const caixa = el("div", "filtros filtros-catalogo");
  caixa.setAttribute("role", "group");
  caixa.setAttribute("aria-label", "Filtros do catálogo");
  caixa.addEventListener("scroll", () => { rolagemChips = caixa.scrollLeft; },
    { passive: true });
  requestAnimationFrame(() => { caixa.scrollLeft = rolagemChips; });

  const chip = (rotulo, ativo, aoTocar, rotuloAria) => {
    const b = el("button", "chip" + (ativo ? " ativo" : ""), rotulo);
    b.type = "button";
    b.setAttribute("aria-pressed", String(ativo));
    if (rotuloAria) b.setAttribute("aria-label", rotuloAria);
    b.addEventListener("click", () => {
      rolagemChips = caixa.scrollLeft;
      aoTocar();
      renderTudo();
    });
    caixa.append(b);
  };
  const divisoria = () => {
    const d = el("span", "divisoria");
    d.setAttribute("aria-hidden", "true");
    caixa.append(d);
  };

  chip("Todos", !filtrosAtivos(), () => {
    estado.filtroTipo = "todos";
    estado.filtroEstado = "todos";
    estado.filtroPlataforma = null;
    rolagemChips = 0;
  }, "Todos os títulos, sem filtro de tipo, estado ou plataforma");
  chip("Filmes", estado.filtroTipo === "filme", () => {
    estado.filtroTipo = estado.filtroTipo === "filme" ? "todos" : "filme";
  });
  chip("Séries", estado.filtroTipo === "serie", () => {
    estado.filtroTipo = estado.filtroTipo === "serie" ? "todos" : "serie";
  });
  divisoria();
  chip("Não vistos", estado.filtroEstado === "nao-vistos", () => {
    estado.filtroEstado =
      estado.filtroEstado === "nao-vistos" ? "todos" : "nao-vistos";
  });
  chip("Vistos", estado.filtroEstado === "vistos", () => {
    estado.filtroEstado = estado.filtroEstado === "vistos" ? "todos" : "vistos";
  });

  const plataformas = plataformasAssinatura();
  if (plataformas.length) {
    divisoria();
    plataformas.forEach((nome) => {
      const ativo = normalizar(nomePlataformaNormalizado(estado.filtroPlataforma))
        === normalizar(nome);
      chip(nome, ativo, () => {
        estado.filtroPlataforma = ativo ? null : nome;
      }, "Só títulos em assinatura na " + nome);
    });
  }
  return caixa;
}

function artePoster(item) {
  const arte = arteDoItem(item, PALETAS_TITULO);
  const caixa = el("div", "poster-arte motivo-" + arte.motivo +
    (arte.variante === 1 ? " serifada" : arte.variante === 2 ? " espacada" : ""));
  caixa.style.setProperty("--hue", arte.hue);
  caixa.style.setProperty("--acento", "hsl(" + arte.hue + ", 85%, 62%)");
  if (item.posterUrl) {
    // Capa oficial: o card mostra só a capa, sem título/conta por cima.
    caixa.classList.add("com-capa");
    const img = el("img");
    img.src = item.posterUrl;
    img.alt = "";
    caixa.append(img);
    return caixa;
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

// Card de filme/série limpo: capa, título, ano (se houver) e
// estrela + nota no canto superior direito. Sem botões sobre o card,
// sem selo IMDb e sem nomes de plataformas — plataformas, nota
// completa com link do IMDb e ações (visto, editar etc.) vivem na
// ficha, aberta ao tocar no card.
function cartaoPoster(item) {
  const cartao = el("article", "poster");
  const arte = artePoster(item);
  arte.setAttribute("role", "button");
  arte.setAttribute("tabindex", "0");
  arte.setAttribute("aria-label", "Detalhes de " + item.titulo +
    (item.imdb?.nota != null ? ", nota " + notaPtBr(item.imdb.nota) + " no IMDb" : ""));
  arte.addEventListener("click", () => abrirModalTitulo(item));
  arte.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); abrirModalTitulo(item); }
  });
  if (item.imdb?.nota != null) {
    arte.append(el("span", "nota-canto", "★ " + notaPtBr(item.imdb.nota)));
  }
  cartao.append(arte);

  const info = el("div", "poster-info");
  const nome = el("button", "nome", item.tituloConfirmado ? item.titulo : "Título a confirmar");
  nome.type = "button";
  nome.addEventListener("click", () => abrirModalTitulo(item));
  info.append(nome);
  if (item.ano) {
    const meta = el("div", "meta");
    meta.append(el("span", null, String(item.ano)));
    info.append(meta);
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
  validarFiltroPlataforma();
  const raiz = $("#catalogo");
  raiz.innerHTML = "";

  if (!estado.titulos.length && !modoGrade()) {
    $("#hero").classList.add("oculto");
    const vazio = el("div", "vazio-grande");
    vazio.append(botaoVoltar());
    vazio.append(el("h1", null, "Filmes e séries"));
    vazio.append(el("p", null,
      "Nenhum título por aqui ainda. Conforme a classificação dos salvos avança, eles aparecem nesta tela."));
    raiz.append(vazio);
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
    raiz.append(chipsFiltro());
    const itens = titulosFiltrados();
    if (!itens.length) {
      const ativos = rotulosFiltrosAtivos();
      raiz.append(el("p", "sem-resultados",
        ativos.length
          ? "Nenhum título combina " + ativos.join(" + ") +
            (termo ? " com a busca “" + termo + "”" : "") +
            ". Toque num chip para desligar um filtro ou limpe tudo."
          : "Nada com essa busca. Tente outro termo ou limpe os filtros."));
    } else {
      const grade = el("div", "grade");
      itens.forEach((item) => grade.append(cartaoPoster(item)));
      raiz.append(grade);
    }
    return;
  }

  renderHero();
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
  estado.filtroPlataforma = null;
  rolagemChips = 0;
  $("#busca").value = "";
  $("#busca-movel").value = "";
  renderTudo();
}

/* ================= modais ================= */

let modalAbertoId = null;

function fecharModalUI() {
  $("#modal-raiz").innerHTML = "";
  modalAbertoId = null;
  atualizarTravaRolagem();
}

// Fecha pelo histórico interno (o popstate fecha a interface), para o
// voltar do aparelho e o botão ✕ nunca dessincronizarem da pilha.
function fecharModal() {
  if (!solicitarFecharCamada("ficha")) fecharModalUI();
}

// manter=true: a ficha já está aberta e só o conteúdo é atualizado
// (marcar visto, salvar edição) — não empilha camada nova.
function abrirModal(conteudo, rotulo, manter) {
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
  if (!manter) empilharCamada("ficha");
  document.body.style.overflow = "hidden";
  ligarGestoPoster(fundo, modal);
  fechar.focus();
  return modal;
}

/* Pôster/foto da ficha expansível (1.5.0).
 *
 * Ao abrir, a imagem aparece reduzida/recortada no topo (16/9, como
 * sempre). Arrastar para baixo a partir do topo da ficha (gesto tipo
 * pull-to-refresh, com a ficha já no topo da rolagem) faz a imagem
 * crescer seguindo o dedo, descortando aos poucos; soltar depois do
 * limiar expande até mostrar a imagem INTEIRA, sem corte (altura da
 * proporção natural, limitada a 85% da tela com contain). Tocar na
 * imagem expandida ou rolar a ficha volta ao reduzido; tocar na
 * reduzida também expande (atalho no desktop). A rolagem normal não
 * é afetada: o gesto só captura o toque quando a ficha está no topo
 * e o dedo desce; qualquer outro movimento rola como sempre. */
function ligarGestoPoster(fundo, modal) {
  const hero = modal.querySelector(".detalhe-hero.com-imagem");
  if (!hero) return;
  const img = hero.querySelector("img.fundo");
  const dica = hero.querySelector(".poster-dica");
  let expandido = false;
  let arrastando = false;
  let inicioY = 0;
  let dy = 0;
  let alturaBase = 0;
  let ignorarCliqueAte = 0;
  let ajustandoRolagem = false;

  const alturaReduzida = () => hero.clientWidth * 9 / 16;
  const alturaInteira = () => {
    if (!img.naturalWidth) return 0;
    const natural = hero.clientWidth * img.naturalHeight / img.naturalWidth;
    return Math.min(natural, window.innerHeight * 0.85);
  };
  const expansivel = () => alturaInteira() > alturaReduzida() + 40;

  function atualizarDica() {
    if (!dica) return;
    dica.textContent = expandido
      ? "Toque para reduzir"
      : "Arraste para baixo para ver a imagem inteira";
    dica.classList.toggle("oculto", !expandido && !expansivel());
  }
  img.addEventListener("load", atualizarDica);
  atualizarDica();

  function expandir() {
    const alvo = alturaInteira();
    if (!alvo) return;
    hero.style.height = hero.offsetHeight + "px";
    void hero.offsetHeight; // fixa o ponto de partida da transição
    hero.classList.add("expandido");
    hero.style.height = alvo + "px";
    expandido = true;
    atualizarDica();
  }

  // animar=false ao recolher pela rolagem: encolhe e compensa o
  // scrollTop no mesmo quadro, sem o conteúdo pular.
  function recolher(animar) {
    if (!expandido) return;
    const delta = hero.offsetHeight - alturaReduzida();
    hero.classList.remove("expandido");
    if (!animar) hero.classList.add("sem-transicao");
    hero.style.height = alturaReduzida() + "px";
    expandido = false;
    atualizarDica();
    if (!animar && fundo.scrollTop > 0) {
      ajustandoRolagem = true;
      fundo.scrollTop = Math.max(0, fundo.scrollTop - delta);
      requestAnimationFrame(() => { ajustandoRolagem = false; });
    }
    setTimeout(() => {
      hero.classList.remove("sem-transicao");
      if (!expandido && !arrastando) hero.style.height = "";
    }, 420);
  }

  fundo.addEventListener("touchstart", (e) => {
    if (expandido || fundo.scrollTop > 0 || !expansivel()) return;
    arrastando = true;
    inicioY = e.touches[0].clientY;
    dy = 0;
    alturaBase = hero.offsetHeight;
  }, { passive: true });

  fundo.addEventListener("touchmove", (e) => {
    if (!arrastando) return;
    dy = e.touches[0].clientY - inicioY;
    if (dy <= 0 || fundo.scrollTop > 0) {
      // Dedo subindo ou ficha já rolada: é rolagem normal, solta.
      if (hero.classList.contains("arrastando")) {
        hero.classList.remove("arrastando");
        hero.style.height = "";
      }
      arrastando = false;
      return;
    }
    e.preventDefault(); // segura o pull-to-refresh nativo
    hero.classList.add("arrastando");
    hero.style.height =
      Math.min(alturaInteira(), alturaBase + dy * 0.65) + "px";
  }, { passive: false });

  const soltar = () => {
    if (!arrastando) return;
    arrastando = false;
    if (dy > 10) ignorarCliqueAte = Date.now() + 400;
    hero.classList.remove("arrastando");
    if (dy > 70) {
      expandir();
    } else if (hero.style.height) {
      hero.style.height = alturaReduzida() + "px";
      setTimeout(() => { if (!expandido) hero.style.height = ""; }, 420);
    }
    dy = 0;
  };
  fundo.addEventListener("touchend", soltar);
  fundo.addEventListener("touchcancel", soltar);

  hero.addEventListener("click", () => {
    if (Date.now() < ignorarCliqueAte) return;
    if (expandido) recolher(true);
    else if (expansivel()) expandir();
  });

  fundo.addEventListener("scroll", () => {
    if (expandido && !ajustandoRolagem && fundo.scrollTop > 28) {
      recolher(false);
    }
  }, { passive: true });

  const aoRedimensionar = () => {
    if (!hero.isConnected) {
      window.removeEventListener("resize", aoRedimensionar);
      return;
    }
    if (expandido) hero.style.height = alturaInteira() + "px";
  };
  window.addEventListener("resize", aoRedimensionar);
}

function arteLarga(item, paletas, receita) {
  const arte = arteDoItem(item, paletas);
  const imagemUrl = item.posterUrl || item.fotoUrl || null;
  const hero = el("div", "detalhe-hero motivo-" + arte.motivo +
    (imagemUrl ? " com-imagem" : ""));
  hero.style.setProperty("--hue", arte.hue);
  if (imagemUrl) {
    const img = el("img", "fundo");
    img.src = imagemUrl;
    img.alt = "";
    hero.append(img);
    hero.append(el("span", "poster-dica oculto"));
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

/* Confirmação de remoção em modal próprio, no padrão visual do app
 * (nunca confirm() nativo): título, nome do item, Cancelar / Remover
 * em vermelho. Fecha com Escape ou toque fora. */
function abrirConfirmacaoRemocao(nome, aoConfirmar) {
  const fundo = el("div", "dialogo-fundo");
  const caixa = el("div", "dialogo");
  caixa.setAttribute("role", "alertdialog");
  caixa.setAttribute("aria-modal", "true");
  caixa.setAttribute("aria-label", "Confirmar remoção de " + nome);
  caixa.append(el("h3", "dialogo-titulo", "Remover do dashboard?"));
  caixa.append(el("p", "dialogo-nome", nome));
  caixa.append(el("p", "dialogo-texto",
    "Ele sai do catálogo, mas o post continua nos seus salvos do Instagram."));
  const acoes = el("div", "dialogo-acoes");
  const cancelar = el("button", "btn btn-contorno", "Cancelar");
  cancelar.type = "button";
  const remover = el("button", "btn btn-vermelho", "Remover");
  remover.type = "button";
  acoes.append(cancelar, remover);
  caixa.append(acoes);
  fundo.append(caixa);
  const fechar = () => { fundo.remove(); document.removeEventListener("keydown", tecla); };
  const tecla = (e) => { if (e.key === "Escape") fechar(); };
  cancelar.addEventListener("click", fechar);
  fundo.addEventListener("click", (e) => { if (e.target === fundo) fechar(); });
  document.addEventListener("keydown", tecla);
  remover.addEventListener("click", async () => { fechar(); await aoConfirmar(); });
  document.body.append(fundo);
  cancelar.focus();
}

/* Fontes salvas do item: lista de posts/reels que originaram o título
 * ou a receita (pode haver vários do mesmo filme). Sem lista, usa o
 * post de origem conhecido — nunca inventa fonte. */
function fontesDoItem(item) {
  const vistas = new Set();
  const fontes = [];
  const lista = Array.isArray(item.fontes) && item.fontes.length
    ? item.fontes
    : (item.postOrigemUrl
        ? [{ url: item.postOrigemUrl, autor: item.contaFonte || null, descricao: null }]
        : []);
  lista.forEach((f) => {
    if (!f || !f.url || !urlSegura(f.url) || vistas.has(f.url)) return;
    vistas.add(f.url);
    fontes.push(f);
  });
  return fontes;
}

function secaoFontes(item) {
  const fontes = fontesDoItem(item);
  if (!fontes.length) return null;
  const secao = el("section", "fontes");
  secao.append(el("h3", "secao", "Posts que eu salvei"));
  const lista = el("div", "fontes-lista");
  fontes.forEach((f) => {
    const link = el("a", "fonte-item");
    link.href = f.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    const textos = el("span", "fonte-textos");
    textos.append(el("span", "fonte-autor", f.autor || "Post salvo no Instagram"));
    if (f.descricao) textos.append(el("span", "fonte-descricao", f.descricao));
    link.append(textos, el("span", "fonte-seta", "↗"));
    lista.append(link);
  });
  secao.append(lista);
  return secao;
}

function secaoOndeAssistir(item) {
  const onde = item.ondeAssistirBr;
  const temNota = item.imdb?.nota != null;
  // Exibição resumida (1.7.1): nome normalizado e deduplicado dentro
  // de cada grupo — variantes da mesma plataforma no mesmo título
  // viram um chip só, com o nome original gravado no detalhe. Os
  // grupos continuam separados: "Apple TV" em Assinatura e "Apple
  // TV Store" em Aluguel/Compra não se fundem.
  const emBreveResumido = () => {
    const porChave = new Map();
    (onde?.emBreve || []).forEach((e) => {
      const original = esc(e.plataforma).trim();
      if (!original) return;
      const base = nomePlataformaNormalizado(original);
      const chave = [normalizar(base), e.dataAnunciada || "",
        e.paisDoAnuncio || ""].join("|");
      if (!porChave.has(chave)) {
        porChave.set(chave, {
          nome: base +
            (e.dataAnunciada ? " · " + dataPtBr(e.dataAnunciada) : "") +
            (e.paisDoAnuncio ? " (" + e.paisDoAnuncio + ")" : ""),
          base,
          originais: [],
          emBreve: true
        });
      }
      const item = porChave.get(chave);
      if (!item.originais.includes(original)) item.originais.push(original);
    });
    return [...porChave.values()].map((item) => ({
      nome: item.nome,
      detalhe: item.originais.some((o) => o !== item.base)
        ? item.originais.join(" · ")
        : null,
      emBreve: true
    }));
  };
  const grupos = [
    ["Assinatura", plataformasResumidas(onde?.assinatura)],
    ["Aluguel", plataformasResumidas(onde?.aluguel)],
    ["Compra", plataformasResumidas(onde?.compra)],
    ["Em breve", emBreveResumido()]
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
    itens.forEach((p) => {
      const chip = el("span",
        "plataforma" + (p.emBreve ? " em-breve" : ""), p.nome);
      // Detalhe original gravado (ex.: "Netflix Standard with Ads")
      // continua acessível sem virar um segundo chip da plataforma.
      if (p.detalhe) {
        chip.title = p.detalhe;
        chip.setAttribute("aria-label", p.nome + " (" + p.detalhe + ")");
      }
      chips.append(chip);
    });
    grupo.append(chips);
    secao.append(grupo);
  });
  if (onde?.nota) secao.append(el("p", "nota-livre", onde.nota));
  return secao;
}

/* Trailer oficial (trailer_url / trailerUrl).
 *
 * Só existe quando confirmado para o título exato (nunca inventado,
 * nunca de outro título/ano). YouTube/Vimeo viram playerzinho na
 * ficha: fachada com botão de play que, ao tocar, carrega o embed
 * oficial (youtube-nocookie / player.vimeo.com). Qualquer outra URL
 * oficial vira botão visual de player que abre em nova aba. Em ambos
 * os casos há botão de tela cheia que abre o trailer fora do espaço
 * (o fullscreen do embed trava dentro do espaço — correção 1.5.2:
 * fs=0 no YouTube, sem allowfullscreen; tela cheia só pelo botão). */
function urlSegura(url) {
  try {
    const u = new URL(url);
    return u.protocol === "http:" || u.protocol === "https:";
  } catch (e) {
    return false;
  }
}

function trailerEmbed(url) {
  let u;
  try { u = new URL(url); } catch (e) { return null; }
  const host = u.hostname.replace(/^(www\.|m\.)/, "");
  if (host === "youtube.com" || host === "youtube-nocookie.com") {
    const id = u.searchParams.get("v") ||
      (u.pathname.match(/^\/(?:embed|shorts|live)\/([\w-]{6,})/) || [])[1];
    if (id && /^[\w-]{6,}$/.test(id)) {
      return "https://www.youtube-nocookie.com/embed/" + id +
        "?autoplay=1&rel=0&playsinline=1&fs=0&controls=1";
    }
  }
  if (host === "youtu.be") {
    const id = u.pathname.slice(1);
    if (/^[\w-]{6,}$/.test(id)) {
      return "https://www.youtube-nocookie.com/embed/" + id +
        "?autoplay=1&rel=0&playsinline=1&fs=0&controls=1";
    }
  }
  if (host === "vimeo.com" || host === "player.vimeo.com") {
    const id = (u.pathname.match(/\/(\d+)/) || [])[1];
    if (id) return "https://player.vimeo.com/video/" + id + "?autoplay=1";
  }
  return null;
}

function secaoTrailer(item) {
  if (!item.trailerUrl || !urlSegura(item.trailerUrl)) return null;
  const secao = el("section", "trailer");
  secao.append(el("h3", "secao", "Trailer"));
  const embed = trailerEmbed(item.trailerUrl);
  const play = el("span", "trailer-play", "▶");
  play.setAttribute("aria-hidden", "true");
  if (embed) {
    const fachada = el("button", "trailer-player");
    fachada.type = "button";
    fachada.setAttribute("aria-label", "Assistir ao trailer oficial de " + item.titulo);
    if (item.posterUrl) {
      fachada.style.backgroundImage =
        'url("' + item.posterUrl.replace(/"/g, "%22") + '")';
    }
    fachada.append(play, el("span", "trailer-rotulo", "Trailer oficial"));
    fachada.addEventListener("click", () => {
      const iframe = el("iframe", "trailer-iframe");
      iframe.src = embed;
      iframe.title = "Trailer oficial de " + item.titulo;
      iframe.allow = "accelerometer; autoplay; encrypted-media; picture-in-picture";
      iframe.setAttribute("playsinline", "");
      fachada.replaceWith(iframe);
    });
    secao.append(fachada);
  } else {
    const botao = el("a", "trailer-player");
    botao.href = item.trailerUrl;
    botao.target = "_blank";
    botao.rel = "noopener noreferrer";
    botao.setAttribute("aria-label",
      "Assistir ao trailer oficial de " + item.titulo + " (abre em nova aba)");
    if (item.posterUrl) {
      botao.style.backgroundImage =
        'url("' + item.posterUrl.replace(/"/g, "%22") + '")';
    }
    botao.append(play, el("span", "trailer-rotulo", "Assistir ao trailer oficial"));
    secao.append(botao);
  }
  const ehYoutube = /youtube|youtu\.be/.test(item.trailerUrl);
  const reserva = el("a", "trailer-reserva",
    ehYoutube ? "⛶ Assistir em tela cheia no YouTube" : "Abrir trailer em nova aba ↗");
  reserva.href = item.trailerUrl;
  reserva.target = "_blank";
  reserva.rel = "noopener noreferrer";
  secao.append(reserva);
  return secao;
}

function abrirModalTitulo(item, manter) {
  modalAbertoId = item.id;
  const conteudo = el("div");
  conteudo.append(arteLarga(item, PALETAS_TITULO, false));
  const corpo = el("div", "detalhe-corpo");

  const acoes = el("div", "detalhe-acoes");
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
  const seloRt = seloRottenTomatoes(item, true);
  if (seloRt) meta.append(seloRt);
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
      "O post salvo não diz o nome deste título, então ele fica sem nota do IMDb, sem Rotten Tomatoes " +
      "e sem plataformas — sem chutar uma ficha. Se você souber qual é, toque no " +
      "lápis e edite com o nome certo.";
    corpo.append(avisoCaixa);
  }
  if (item.sinopse) {
    const sinopse = el("p", "sinopse", item.sinopse);
    sinopse.style.marginTop = "1rem";
    corpo.append(sinopse);
  }

  const trailer = secaoTrailer(item);
  if (trailer) corpo.append(trailer);
  const fontes = secaoFontes(item);
  if (fontes) corpo.append(fontes);
  const onde = secaoOndeAssistir(item);
  if (onde) corpo.append(onde);

  remover.addEventListener("click", () => {
    abrirConfirmacaoRemocao(item.titulo, async () => {
      try {
        await adapter.removerTitulo(item.id);
        estado.titulos = estado.titulos.filter((t) => t.id !== item.id);
        fecharModal();
        renderTudo();
        aviso("Removido do dashboard. O post continua nos seus salvos.");
      } catch (e) { aviso("Algo não deu certo. Tente de novo."); }
    });
  });

  editar.addEventListener("click", () => {
    abrirFormularioTitulo(item, () => abrirModalTitulo(item, true));
  });

  conteudo.append(corpo);
  abrirModal(conteudo, "Detalhes de " + item.titulo, manter);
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

/* Editar título em modal próprio, mesmo padrão visual da confirmação
 * de remoção (sem diálogos nativos). Adicionar manualmente segue
 * inline na área do catálogo. */
function abrirFormularioTitulo(item, aoSalvar) {
  const fundo = el("div", "dialogo-fundo");
  const caixa = el("div", "dialogo dialogo-form");
  caixa.setAttribute("role", "dialog");
  caixa.setAttribute("aria-modal", "true");
  caixa.setAttribute("aria-label", "Editar " + item.titulo);
  caixa.append(el("h3", "dialogo-titulo", "Editar título"));
  caixa.append(formularioTitulo(item, aoSalvar));
  fundo.append(caixa);
  fundo.addEventListener("click", (e) => { if (e.target === fundo) fundo.remove(); });
  document.body.append(fundo);
  const primeiro = caixa.querySelector("input");
  if (primeiro) primeiro.focus();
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

  const trailer = el("input");
  trailer.type = "url";
  trailer.placeholder = "https://… (trailer oficial, opcional)";
  trailer.value = item?.trailerUrl || "";
  form.append(campo("Trailer oficial (opcional)", trailer));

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
  cancelar.addEventListener("click", () => (form.closest(".dialogo-fundo") || form).remove());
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
    const trailerTexto = trailer.value.trim();
    if (trailerTexto && !urlSegura(trailerTexto)) {
      return mostrarErro("Trailer deve ser uma URL http(s) válida.");
    }
    try {
      if (item) {
        item.titulo = nome.value.trim();
        item.tituloConfirmado = true;
        item.tipo = tipo.value;
        item.ano = anoTexto ? Number(anoTexto) : null;
        item.trailerUrl = trailerTexto || null;
        await adapter.salvarTitulo(item);
        (form.closest(".dialogo-fundo") || form).remove();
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
          fontes: [],
          imdb: null,
          trailerUrl: trailerTexto || null,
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
    if (modalAbertoId === receita.id) abrirModalReceita(receita, true);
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
    "" + (feitas ? " · " + feitas + (feitas === 1 ? " já feita" : " já feitas") : "");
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

function abrirModalReceita(receita, manter) {
  modalAbertoId = receita.id;
  const conteudo = el("div", "receita-detalhe");
  conteudo.append(arteLarga(receita, PALETAS_RECEITA, true));
  const corpo = el("div", "detalhe-corpo");

  const acoes = el("div", "detalhe-acoes");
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
    abrirConfirmacaoRemocao(receita.titulo, async () => {
      try {
        await adapter.removerReceita(receita.id);
        estado.receitas = estado.receitas.filter((r) => r.id !== receita.id);
        fecharModal();
        renderTudo();
        aviso("Removida do dashboard. O post continua nos seus salvos.");
      } catch (e) { aviso("Algo não deu certo. Tente de novo."); }
    });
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
  const fontes = secaoFontes(receita);
  if (fontes) corpo.append(fontes);

  conteudo.append(corpo);
  abrirModal(conteudo, "Receita " + receita.titulo, manter);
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
    " salvos de @sua-conta classificados. A tarefa diária classifica os salvos " +
    "novos e sincroniza aos poucos o que falta; o botão no topo atualiza na hora. " +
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
  if (estado.area === area) return;
  if (area === "filmes") sortearDestaque();
  empilharCamada("categoria");
  estado.area = area;
  renderTudo();
  window.scrollTo(0, 0);
}

/* Barra de ferramentas flutuante (speed dial) + pesquisa global.
 * Menu e busca são camadas do histórico interno: o voltar do
 * aparelho fecha a camada do topo (ficha > busca > menu > categoria). */
function ferramentasAbertas() {
  return !$("#ferramentas-acoes").classList.contains("oculto");
}
function fecharFerramentasUI() {
  $("#ferramentas-acoes").classList.add("oculto");
  $("#btn-ferramentas").setAttribute("aria-expanded", "false");
}
function fecharBuscaGlobalUI() {
  $("#busca-global").classList.add("oculto");
  atualizarTravaRolagem();
}
function fecharBuscaGlobal() {
  if (!solicitarFecharCamada("busca")) fecharBuscaGlobalUI();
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
    b.addEventListener("click", () => a.abrir());
    caixa.append(b);
  });
}
function ligarFerramentas() {
  $("#btn-ferramentas").addEventListener("click", (e) => {
    e.stopPropagation();
    if (ferramentasAbertas()) {
      solicitarFecharCamada("menu");
    } else {
      $("#ferramentas-acoes").classList.remove("oculto");
      $("#btn-ferramentas").setAttribute("aria-expanded", "true");
      empilharCamada("menu");
    }
  });
  // Toque fora com o menu aberto só fecha o menu (não aciona o que
  // está embaixo) — senão a camada nova empilharia sobre o menu.
  document.addEventListener("click", (e) => {
    if (ferramentasAbertas() && !e.target.closest("#ferramentas")) {
      e.preventDefault();
      e.stopPropagation();
      solicitarFecharCamada("menu");
    }
  }, true);
  $("#btn-ferramenta-casa").addEventListener("click", irParaInicio);
  $("#btn-ferramenta-busca").addEventListener("click", () => {
    fecharFerramentasUI();
    substituirCamadaTopo("busca"); // menu vira busca, sem entrada nova
    $("#busca-global").classList.remove("oculto");
    document.body.style.overflow = "hidden";
    resultadosBuscaGlobal($("#busca-global-input").value);
    $("#busca-global-input").focus();
  });
  $("#busca-global-fechar").addEventListener("click", fecharBuscaGlobal);
  $("#busca-global-input").addEventListener("input", (e) =>
    resultadosBuscaGlobal(e.target.value));
}

function ligarEventos() {
  inicializarHistorico();
  ligarFerramentas();
  $("#logo").addEventListener("click", irParaInicio);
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
