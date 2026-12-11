const drawings = {
  rain: '<path d="M7 15a4 4 0 1 1 1-7.87A5 5 0 0 1 17.6 9 3 3 0 0 1 18 15M8 18l-1 2m5-2-1 3m5-3-1 2"/>',
  lake: '<path d="M2 8c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2M2 13c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2M2 18c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2"/>',
  warehouse: '<path d="m3 10 9-6 9 6v10H3zM7 20v-7h10v7M7 16h10"/>',
  building: '<path d="M4 21h16M6 21V4h12v17M9 8h1m4 0h1m-6 4h1m4 0h1m-6 4h1m4 0h1m-3 5v-2"/>',
  shop: '<path d="M4 11v9h16v-9M3 10l2-6h14l2 6a2.8 2.8 0 0 1-4 1.8 3 3 0 0 1-5 0 3 3 0 0 1-5 0A2.8 2.8 0 0 1 3 10ZM9 20v-5h6v5"/>',
  people: '<circle cx="9" cy="7" r="3"/><path d="M3 20v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3m2-16a3 3 0 0 1 0 6m1 3a4 4 0 0 1 3 4v3"/>',
  route: '<circle cx="5" cy="6" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="M7.5 6H17a3 3 0 0 1 0 6H7a3 3 0 0 0 0 6h9.5"/>',
  check: '<path d="m4 12 5 5L20 6"/>',
  photo: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8" cy="9" r="1"/><path d="m4 17 5-4 3 2 4-5 4 4"/>',
  cursor: '<path d="m5 3 14 9-6 1-2 6L5 3Zm8 10 4 6"/>',
  table: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M3 14h18M9 9v11m6-11v11"/>',
  chat: '<path d="M5 4h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H10l-5 4v-4H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm2 5h10m-10 4h7"/>',
  bread: '<path d="M5 12c-3 0-4-3-2-5 3-3 15-3 18 0 2 2 1 5-2 5v6H5zm3-4 2 2m4-2 2 2"/>',
  tag: '<path d="M3 4h8l10 10-7 7L4 11z"/><circle cx="8" cy="8" r="1"/>',
  receipt: '<path d="M5 3v18l3-2 4 2 4-2 3 2V3l-3 2-4-2-4 2zm4 7h6m-6 4h6"/>',
  bulb: '<path d="M9 18h6m-5 3h4M9 15a6 6 0 1 1 6 0v3H9z"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/>',
  chart: '<path d="M4 4v16h16M8 15l4-5 4 2 4-5"/>',
  lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/>',
  filter: '<path d="M3 5h18l-7 8v5l-4 2v-7z"/>',
  truck: '<path d="M2 5h12v12H2zM14 9h4l4 4v4h-8"/><circle cx="6" cy="17" r="2" fill="white"/><circle cx="18" cy="17" r="2" fill="white"/>',
  flag: '<path d="M5 21V4m0 1c4-4 9 4 15 0v10c-6 4-11-4-15 0"/>',
  grip: '<circle cx="9" cy="6" r="1.2"/><circle cx="15" cy="6" r="1.2"/><circle cx="9" cy="12" r="1.2"/><circle cx="15" cy="12" r="1.2"/><circle cx="9" cy="18" r="1.2"/><circle cx="15" cy="18" r="1.2"/>',
  arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
  back: '<path d="M19 12H5m6-6-6 6 6 6"/>',
  cube: '<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9zM12 12l8-4.5M12 12v9M12 12 4 7.5"/>',
  mind: '<circle cx="12" cy="12" r="2.6"/><circle cx="4.5" cy="5.5" r="1.8"/><circle cx="19.5" cy="5.5" r="1.8"/><circle cx="4.5" cy="18.5" r="1.8"/><circle cx="19.5" cy="18.5" r="1.8"/><path d="m6 7 4 3.3m4 0L18 7M6 17l4-3.3m4 0L18 17"/>',
  play: '<path d="M7 4.5v15l12-7.5z"/>',
  pause: '<path d="M8 5v14m8-14v14"/>',
  rotate: '<path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7"/>',
  target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3"/>',
  map: '<path d="m3 6 6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14m6-12v14"/>'
};

const icon = (name, classes = "") =>
  `<svg class="icon ${classes}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${drawings[name]}</svg>`;

const colorIcon = (name, color) => `<span class="symbol ${color}">${icon(name)}</span>`;
// Endereços finais das imagens, lidos das <img> declaradas no index.html.
const assetUrl = (name, fallback) => document.getElementById("asset-" + name)?.src || fallback;
const ASSETS = {
  cidade: assetUrl("cidade", "assets/cidade.jpg"),
  marina: assetUrl("marina", "assets/marina.jpg"),
  bussola: assetUrl("bussola", "assets/bussola.svg")
};
const guide = (text) => `<div class="guide"><img src="${ASSETS.marina}" width="54" height="54" alt=""><div><strong>Marina <span>· ${t("sua guia")}</span></strong><p>${text}</p></div></div>`;
const action = (go, text, style = "primary", glyph = "") => `<button type="button" class="button ${style}" data-go="${go}">${glyph ? icon(glyph) : ""}${text}</button>`;
const docs = (url) => `<a class="doc-link" href="${url}" target="_blank" rel="noopener noreferrer">${t("Documentação oficial")}</a>`;
const mapImage = `<img class="town-image" src="${ASSETS.cidade}" width="1536" height="1024" alt="">`;
const main = document.querySelector("#view");
const tour = document.querySelector("#tour");
const dialog = document.querySelector("#dialog");
const placeList = paradas.filter((stop) => stop.termo);
const routes = ["mapa", ...paradas.map((stop) => stop.id), "cenarios", "desafio", "quiz", "glossario", "mapa-mental", "cidade-3d"];
const caseIds = cenarios.map((entry) => entry.id);
// O id vem do texto do enunciado (e não da posição da linha), para o progresso salvo
// continuar valendo quando perguntas forem incluídas ou removidas.
const questionId = (topic, prompt) => {
  let hash = 5381;
  for (const char of prompt) hash = ((hash * 33) ^ char.codePointAt(0)) >>> 0;
  return `${topic}-${hash.toString(36)}`;
};

const questions = Object.entries(quizText).flatMap(([topic, block]) =>
  block.trim().split("\n").map((row) => {
    const [prompt, correct, distractorA, distractorB, distractorC, reason] = row.split("|").map((item) => item.trim());
    return { id: questionId(topic, prompt), topic, prompt, options: [correct, distractorA, distractorB, distractorC], reason };
  })
);
const questionsById = new Map(questions.map((q) => [q.id, q]));
// O id da pergunta vem do enunciado, que muda com o idioma: cada idioma guarda a sua rodada.
// v3: perguntas com 4 alternativas. A rodada salva no formato antigo (3 alternativas) é descartada.
const QUIZ_SUFIXO = IDIOMA_ATUAL === "pt" ? "" : "-" + IDIOMA_ATUAL;
const QUIZ_KEY = "cidade-dos-dados-quiz-v3" + QUIZ_SUFIXO;
let locationId = readRoute();
// Filtro dos cenários: "*" mostra todos; os outros valores são os temas (já no idioma escolhido).
let caseFilter = "*";
let currentQuiz = readQuiz();
let quizSetup = false;

function readRoute() {
  const target = location.hash.slice(1);
  if (routes.includes(target)) return target;
  if (target.startsWith("caso-") && caseIds.includes(target.slice(5))) return target;
  return "mapa";
}

function go(id) {
  if (dialog.open) dialog.close();
  if (locationId === id) return;
  history.pushState(null, "", "#" + id);
  locationId = id;
  render(true);
}

function render(move = false) {
  const stopIndex = paradas.findIndex((stop) => stop.id === locationId);
  const caseEntry = locationId.startsWith("caso-") ? cenarios.find((entry) => "caso-" + entry.id === locationId) : null;
  pararMapaMental();
  pararCidade3D();
  document.querySelectorAll(".header-nav button").forEach((entry) => {
    const active = entry.dataset.go === locationId || (stopIndex >= 0 && entry.dataset.go === "mapa") ||
      ((caseEntry || locationId === "desafio") && entry.dataset.go === "cenarios");
    if (active) entry.setAttribute("aria-current", "page");
    else entry.removeAttribute("aria-current");
  });
  tour.hidden = ["quiz", "cenarios", "desafio", "glossario", "mapa-mental", "cidade-3d"].includes(locationId) || Boolean(caseEntry);
  if (!tour.hidden) tour.innerHTML = renderTour();
  if (locationId === "mapa") main.innerHTML = renderHome();
  else if (locationId === "cenarios") main.innerHTML = renderCases();
  else if (locationId === "desafio") main.innerHTML = renderChallenge();
  else if (caseEntry) main.innerHTML = renderCase(caseEntry);
  else if (locationId === "quiz") main.innerHTML = renderQuiz();
  else if (locationId === "glossario") main.innerHTML = renderGlossario();
  else if (locationId === "mapa-mental") main.innerHTML = renderMapaMental();
  else if (locationId === "cidade-3d") main.innerHTML = renderCidade3D();
  else main.innerHTML = renderStop(paradas[stopIndex], stopIndex);
  if (locationId === "mapa-mental") iniciarMapaMental();
  if (locationId === "cidade-3d") iniciarCidade3D();
  if (move) {
    window.scrollTo(0, 0);
    main.querySelector("h1").focus({ preventScroll: true });
  }
}

// Setas do mapa: por onde os dados circulam entre os lugares da cidade.
const mapFlows = [["lago", "mercado"], ["lago", "predio"], ["mercado", "lojas"], ["predio", "bairros"], ["bairros", "estradas"], ["estradas", "lojas"]];

function mapArrows() {
  const point = (id) => {
    const stop = paradas.find((s) => s.id === id);
    return [stop.x * 1.5, stop.y];
  };
  const paths = mapFlows.map(([from, to]) => {
    const [x1, y1] = point(from);
    const [x2, y2] = point(to);
    const length = Math.hypot(x2 - x1, y2 - y1);
    const ux = (x2 - x1) / length;
    const uy = (y2 - y1) / length;
    const gap = 6.5;
    const [sx, sy, ex, ey] = [x1 + ux * gap, y1 + uy * gap, x2 - ux * gap, y2 - uy * gap];
    const cx = (sx + ex) / 2 - uy * length * 0.16;
    const cy = (sy + ey) / 2 + ux * length * 0.16;
    return `M${sx.toFixed(1)} ${sy.toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`;
  });
  return `<svg class="map-flows" viewBox="0 0 150 100" preserveAspectRatio="none" aria-hidden="true">
    <defs><marker id="map-seta" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="5.5" markerHeight="5.5" orient="auto"><path d="M0 0 10 5 0 10z" fill="#fff4b8" stroke="#163c32" stroke-width="1"/></marker></defs>
    ${paths.map((d) => `<path class="map-flow-shadow" d="${d}"/>`).join("")}
    ${paths.map((d) => `<path class="map-flow" d="${d}" marker-end="url(#map-seta)"/>`).join("")}
  </svg>`;
}

// Papel de cada caixa do fluxo na cidade: origem (chuva), tratamento (esteira), uso ou um conceito.
const lugaresExtras = {
  chuva: { nome: t("Chuva de dados"), icon: "rain", color: "blue", go: "chuva" },
  esteira: { nome: t("Esteira (ETL)"), icon: "filter", color: "peach", go: "mercado" },
  uso: { nome: t("Quem usa"), icon: "chart", color: "uso", go: "" }
};

function lugarDoCaso(id) {
  if (lugaresExtras[id]) return lugaresExtras[id];
  const stop = paradas.find((p) => p.id === id);
  return { nome: stop.termo, icon: stop.icon, color: stop.color, go: stop.id };
}

function seloLugar(id) {
  const lugar = lugarDoCaso(id);
  const corpo = `${icon(lugar.icon)}<span>${lugar.nome}</span>`;
  return lugar.go
    ? `<button type="button" class="flow-place ${lugar.color}" data-go="${lugar.go}" title="${t("Ver na cidade")}">${corpo}</button>`
    : `<span class="flow-place ${lugar.color}">${corpo}</span>`;
}

const memoria = (texto, pergunta) => `<div class="memory">${icon("bulb")}<p><strong>${t("Macete da Marina")}</strong><br>${texto}${pergunta ? `<span class="memory-q"><strong>${t("Pergunta-chave:")}</strong> ${pergunta}</span>` : ""}</p></div>`;

// Diagrama do cenário: caixas ligadas por setas, com o que viaja em cada trecho
// e o lugar da cidade que cada caixa representa.
function renderFlow(entry, usados = new Set()) {
  return `<figure class="flow">
    <figcaption>${icon("route")} ${t("Fluxo dos dados")} <span>${t("siga as setas: de onde o dado nasce até quem decide. A etiqueta de cada etapa mostra o lugar dela na cidade.")}</span></figcaption>
    <ol class="flow-steps">${entry.fluxo.map(([name, detail, glyph], i) => `<li class="flow-node">
        <span class="flow-number">${i + 1}</span>${colorIcon(glyph, entry.cor)}
        <span class="flow-text"><strong>${name}</strong><small>${detail}</small></span>
        <span class="flow-tag"><span class="sr-only">${t("Na cidade:")} </span>${seloLugar(entry.lugares[i][0])}<small>${entry.lugares[i][1]}</small></span>
      </li>${i < entry.fluxo.length - 1 ? `<li class="flow-arrow"><span class="flow-label"><span class="sr-only">${t("envia para a próxima etapa:")} </span>${entry.setas[i]}</span>
        <svg viewBox="0 0 64 20" aria-hidden="true"><path class="flow-line" d="M2 10h52"/><path class="flow-head" d="m50 3 10 7-10 7z"/></svg></li>` : ""}`).join("")}</ol>
    <div class="flow-city">
      <h3>${icon("flag")} ${t("Os conceitos da cidade neste fluxo")}</h3>
      <ul>${entry.cidade.map(([id, texto]) => `<li>${seloLugar(id)}<p>${comGlossario(texto, usados, 2)}</p></li>`).join("")}</ul>
      ${entry.fora ? `<p class="flow-out"><strong>${t("E os outros lugares?")}</strong> ${entry.fora}</p>` : ""}
    </div>
  </figure>`;
}

function renderMap() {
  return `<div class="map-picture">
    ${mapImage}
    ${mapArrows()}
    <span class="map-caption"><img src="${ASSETS.bussola}" width="20" height="20" alt="">${t("Mapa interativo · as setas mostram o caminho dos dados")}</span>
    ${placeList.map((stop) => `<button class="map-pin ${stop.color}" style="--x:${stop.x}%;--y:${stop.y}%" type="button" data-go="${stop.id}" aria-label="${stop.termo}: ${stop.lugar}">
      ${icon(stop.icon)}<span class="pin-label" aria-hidden="true"><b>${stop.lugar}</b><small>${stop.termo}</small></span>
    </button>`).join("")}
  </div>`;
}

function renderHome() {
  return `<section class="hero">
    <div class="hero-copy">
      <div class="eyebrow">${icon("flag")} ${t("Um passeio com Marina")}</div>
      <h1 tabindex="-1">${t("Cidade dos")}<br class="hero-break"> ${t("Dados")}<span class="title-dot">.</span></h1>
      <p class="hero-subtitle">${t("O mistério dos 12 pedidos")}</p>
      <p class="hero-description">${t("Domingo de feira: o painel da barraca da Dona Lu contou 12 pedidos, mas o Financeiro só confirmou 9. Quem está certo? Siga a Marina pela cidade, resolva uma missão em cada parada e junte as pistas.")}</p>
      <div class="hero-actions">${action("chuva", t("Começar passeio"), "primary", "flag")}${action("quiz", t("Jogar quiz"), "quiet")}${action("cidade-3d", t("Ver a cidade em 3D"), "quiet", "cube")}</div>
      ${guide(t("Oi, eu sou a Marina! A Dona Lu vende pães na feira e está preocupada: o painel diz uma coisa, o Financeiro diz outra. Cada lugar desta cidade esconde uma pista. Bora investigar?"))}
      ${resumoCaderno()}
    </div>
    ${renderMap()}
  </section>`;
}

function renderTour() {
  return `<div class="tour-heading"><h2>${t("Paradas do passeio")} <small>${t("{n} de {total} pistas", { n: totalPistas(), total: paradasComPista().length })}</small></h2><button type="button" data-go="resumo" class="text-button">${t("Ver resumo")}</button></div>
    <div class="tour-grid">${placeList.map((stop) => `<button type="button" class="stop-card" data-go="${stop.id}" ${stop.id === locationId ? 'aria-current="step"' : ""}>
      ${colorIcon(stop.icon, stop.color)}
      <span><strong>${stop.termo}</strong><small>${stop.lugar}</small></span>
      ${pistas[stop.id] ? `<span class="visited" title="${t("Pista coletada")}">${icon("check")}</span>` : ""}
    </button>`).join("")}</div>`;
}

function renderStop(stop, index) {
  const prev = paradas[index - 1]?.id || "mapa";
  const next = paradas[index + 1]?.id || "quiz";
  return `<section class="scene">
    <div class="scene-copy">
      <div class="step-track"><span>${t("Parada {n} de {total}", { n: index + 1, total: paradas.length })}</span><progress aria-label="${t("Progresso do passeio")}" max="${paradas.length}" value="${index + 1}"></progress></div>
      <div class="eyebrow">${icon(stop.icon)} ${stop.termo || stop.lugar}</div>
      <h1 tabindex="-1">${stop.titulo}<span class="title-dot">.</span></h1>
      ${guide(stop.guia)}
      <p class="scene-explanation">${comGlossario(stop.explicacao)}</p>
      ${memoria(stop.macete, stop.pergunta)}
      <button class="text-button info-button" type="button" data-detail="${stop.id}">${icon("info")} ${t("Entender a fundo")}</button>
      <div class="scene-actions">
        ${action(prev, t("Voltar"), "secondary")}
        ${action(next, next === "quiz" ? t("Jogar quiz") : t("Avançar"))}
      </div>
    </div>
    <div class="scene-right">
      ${renderMissao(stop.id)}
      ${stop.ferramentas ? renderTools(stop) : ""}
    </div>
  </section>`;
}

function renderTools(stop) {
  return `<section class="tools" aria-labelledby="tools-title">
    <h2 id="tools-title">${t("Ferramentas na vida real")}</h2>
    <div class="tools-grid">${stop.ferramentas.map(([vendor, title], i) => `<button type="button" class="tool-card" data-tool="${i}" aria-label="${t("Entender {ferramenta} da {empresa}", { ferramenta: title, empresa: vendor })}">
      ${vendorMark(i)}<span><small>${vendor}</small><strong>${title}</strong></span>${icon("info", "tool-info")}
    </button>`).join("")}</div>
  </section>`;
}

function vendorMark(i) {
  const marks = [
    '<span class="brand-mark microsoft" aria-hidden="true"><i></i><i></i><i></i><i></i></span>',
    '<span class="brand-mark google" aria-hidden="true">G</span>',
    '<span class="brand-mark aws" aria-hidden="true">aws</span>'
  ];
  return marks[i];
}

function renderCases() {
  // Os temas vêm dos próprios cenários, na ordem em que aparecem pela primeira vez.
  const filters = [["*", t("Todos")], ...[...new Set(cenarios.map((entry) => entry.tema))].map((tema) => [tema, tema])];
  const done = cenarios.reduce((sum, entry) => sum + niveisConcluidos(entry.id), 0);
  return `<section class="cases">
    <div class="section-lead"><div class="eyebrow">${icon("route")} ${t("A cidade na prática")}</div>
    <h1 tabindex="-1">${t("Cenários do cotidiano")}<span class="title-dot">.</span></h1>
    <p>${t("Da reserva de uma sala à conciliação do Pix. Abra um caso, siga as setas do fluxo de dados e treine em três níveis: Iniciante, Intermediário e Avançado.")}</p></div>
    <div class="cases-cta">
      <div>${t("<strong>{n} de {total}</strong> níveis concluídos", { n: done, total: cenarios.length * 3 })}<progress max="${cenarios.length * 3}" value="${done}" aria-label="${t("Níveis concluídos nos cenários")}"></progress></div>
      ${action("desafio", t("Desafio misto"), "primary", "flag")}
    </div>
    <div class="filter-list" role="group" aria-label="${t("Filtrar cenários")}">${filters.map(([valor, label]) => `<button type="button" class="filter-chip" data-filter="${valor}" aria-pressed="${valor === caseFilter}">${label}</button>`).join("")}</div>
    <div class="case-grid">${caseCards()}</div>
  </section>`;
}

function caseCards() {
  return cenarios
    .filter((entry) => caseFilter === "*" || caseFilter === entry.tema)
    .map((entry) => {
      const levels = niveisConcluidos(entry.id);
      return `<button type="button" class="case-card" data-go="caso-${entry.id}">
      ${colorIcon(entry.icon, entry.cor)}<strong>${entry.titulo}</strong>
      <span class="case-problem-short">${entry.problema}</span>
      <span class="case-tags">${entry.tags.map((tag) => `<span>${tag}</span>`).join("")}</span>
      <span class="case-more">${icon("arrow")} ${t("Ver fluxo e treinar")}
        <span class="case-levels" title="${t("{n} de 3 níveis concluídos", { n: levels })}"><span class="sr-only">${t("{n} de 3 níveis concluídos", { n: levels })}</span>${[1, 2, 3].map((n) => `<i class="${n <= levels ? "on" : ""}"></i>`).join("")}</span></span>
    </button>`;
    }).join("");
}

function renderCase(entry) {
  const index = cenarios.indexOf(entry);
  const prev = cenarios[index - 1];
  const next = cenarios[index + 1];
  const usados = new Set();
  return `<section class="case-page">
    <button type="button" class="text-button back-link" data-go="cenarios">${icon("back")} ${t("Todos os cenários")}</button>
    <div class="case-hero">
      <div class="eyebrow">${icon(entry.icon)} ${entry.tema} · ${entry.tags.join(" · ")}</div>
      <h1 tabindex="-1">${entry.titulo}<span class="title-dot">.</span></h1>
      <p class="case-problem"><strong>${t("O problema:")}</strong> ${entry.problema}</p>
    </div>
    ${renderFlow(entry, usados)}
    <div class="case-layout">
      <section class="case-story" aria-labelledby="story-title">
        <h2 id="story-title">${t("O trajeto, passo a passo")}</h2>
        <ol class="case-path">${entry.percurso.map(([stage, story]) => `<li><strong>${stage}</strong><p>${comGlossario(story, usados, 2)}</p></li>`).join("")}</ol>
        ${memoria(entry.macete)}
        ${docs(entry.url)}
      </section>
      ${trainerBox(entry.id)}
    </div>
    <nav class="case-nav" aria-label="${t("Outros cenários")}">
      ${prev ? action("caso-" + prev.id, t("Anterior:") + " " + prev.titulo, "secondary", "back") : "<span></span>"}
      ${next ? action("caso-" + next.id, t("Próximo:") + " " + next.titulo, "secondary", "arrow") : action("desafio", t("Fazer o desafio misto"), "primary", "flag")}
    </nav>
  </section>`;
}

function renderChallenge() {
  return `<section class="cases challenge">
    <button type="button" class="text-button back-link" data-go="cenarios">${icon("back")} ${t("Todos os cenários")}</button>
    <div class="section-lead"><div class="eyebrow">${icon("flag")} ${t("Treino misto")}</div>
    <h1 tabindex="-1">${t("Desafio da cidade")}<span class="title-dot">.</span></h1>
    <p>${t("Exercícios sorteados de todos os {n} cenários. Quanto mais alto o nível, menos ajuda você recebe — e mais você precisa entender, não decorar.", { n: cenarios.length })}</p></div>
    ${trainerBox("misto")}
  </section>`;
}

function openDialog(kicker, title, content) {
  document.querySelector("#dialog-content").innerHTML = `<div class="eyebrow">${kicker}</div><h2 id="dialog-title">${title}</h2>${content}`;
  dialog.showModal();
}

function pressOnly(target, selector) {
  main.querySelectorAll(selector).forEach((button) => button.setAttribute("aria-pressed", String(button === target)));
}

document.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  const d = button.dataset;
  if (d.idioma) return trocarIdioma(d.idioma);
  if (d.go) {
    go(d.go);
    const alvo = d.ancora && document.getElementById(d.ancora);
    if (alvo) {
      alvo.scrollIntoView({ block: "center" });
      alvo.classList.add("destaque");
    }
    return;
  }
  if (d.termo) return abrirTermo(d.termo);
  if (d.detail) {
    const stop = paradas.find((s) => s.id === d.detail);
    return openDialog(t("Entender a fundo"), stop.termo || stop.titulo, `<p>${comGlossario(stop.fundo)}</p>${memoria(stop.macete, stop.pergunta)}`);
  }
  if ("tool" in d) {
    const stop = paradas.find((s) => s.id === locationId);
    const [vendor, title, description, example, caution, url] = stop.ferramentas[Number(d.tool)];
    return openDialog(vendor, title, `<p>${comGlossario(description)}</p><h3>${t("Na feira")}</h3><p>${example}</p><h3>${t("O que você precisa combinar")}</h3><p>${caution}</p>${docs(url)}`);
  }
  if (d.filter) {
    caseFilter = d.filter;
    pressOnly(button, "[data-filter]");
    document.querySelector(".case-grid").innerHTML = caseCards();
  }
  if ("quick" in d) {
    startQuiz(["lago", "mercado", "bairros"].map((topic) => questions.find((q) => q.topic === topic).id));
    if (locationId === "quiz") refreshQuiz();
    else go("quiz");
  }
  if ("quizStart" in d) {
    const filter = document.querySelector("#quiz-theme").value;
    const available = questions.filter((q) => filter === "todos" || q.topic === filter);
    const length = document.querySelector("#quiz-length").value;
    const count = length === "todas" ? available.length : Number(length);
    startQuiz(shuffle(available).slice(0, count).map((q) => q.id));
    refreshQuiz();
  }
  if ("quizAnswer" in d) answerQuiz(Number(d.quizAnswer));
  if ("quizNext" in d) {
    currentQuiz.index += 1;
    saveQuiz();
    refreshQuiz();
  }
  if ("quizPrev" in d) {
    currentQuiz.index = Math.max(0, currentQuiz.index - 1);
    saveQuiz();
    refreshQuiz();
  }
  if ("quizSetup" in d) {
    quizSetup = true;
    refreshQuiz();
  }
  if ("quizResume" in d) {
    quizSetup = false;
    refreshQuiz();
  }
  if ("quizRetry" in d) {
    startQuiz(currentQuiz.ids.filter((id) => currentQuiz.answers[id] !== 0));
    refreshQuiz();
  }
});

window.addEventListener("popstate", () => {
  locationId = readRoute();
  render(true);
});

function shuffle(values) {
  const result = [...values];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

// Lê a rodada salva e descarta perguntas que não existem mais (o banco de perguntas pode mudar).
function readQuiz() {
  try {
    localStorage.removeItem("cidade-dos-dados-quiz-v1");
    localStorage.removeItem("cidade-dos-dados-quiz-v2" + QUIZ_SUFIXO);
    const stored = JSON.parse(localStorage.getItem(QUIZ_KEY));
    if (!stored?.ids?.length || !stored.answers || !stored.orders || !Number.isInteger(stored.index)) return null;
    const ids = stored.ids.filter((id) => questionsById.has(id) && Array.isArray(stored.orders[id]) && stored.orders[id].length === 4);
    if (!ids.length) return null;
    const answers = Object.fromEntries(Object.entries(stored.answers).filter(([id, answer]) => ids.includes(id) && [0, 1, 2, 3].includes(answer)));
    return { ids, answers, orders: stored.orders, index: Math.min(Math.max(stored.index, 0), ids.length) };
  } catch {}
  return null;
}

function saveQuiz() {
  try { localStorage.setItem(QUIZ_KEY, JSON.stringify(currentQuiz)); } catch {}
}

function startQuiz(ids) {
  currentQuiz = { ids, answers: {}, index: 0, orders: Object.fromEntries(ids.map((id) => [id, shuffle([0, 1, 2, 3])])) };
  quizSetup = false;
  saveQuiz();
}

function refreshQuiz() {
  main.innerHTML = renderQuiz();
  main.querySelector("h1").focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

function answerQuiz(answer) {
  const id = currentQuiz.ids[currentQuiz.index];
  if (Object.hasOwn(currentQuiz.answers, id)) return;
  currentQuiz.answers[id] = answer;
  saveQuiz();
  const question = questionsById.get(id);
  const options = document.querySelector(".quiz-options");
  [...options.querySelectorAll("button")].forEach((button) => {
    const option = Number(button.dataset.quizAnswer);
    button.setAttribute("aria-disabled", "true");
    if (option === 0) button.classList.add("correct");
    if (option === answer) {
      button.setAttribute("aria-pressed", "true");
      if (answer !== 0) button.classList.add("incorrect");
    }
  });
  document.querySelector(".quiz-result").innerHTML = quizFeedback(question, answer);
  document.querySelector("[data-quiz-next]").disabled = false;
  document.querySelector(".quiz-progress progress").value = Object.keys(currentQuiz.answers).length;
}

function quizFeedback(q, answer) {
  const stop = paradas.find((s) => s.id === q.topic);
  const review = answer === 0 ? "" : `<button type="button" class="text-button" data-go="${stop.id}">${t("Rever a parada {parada}", { parada: stop.termo })}</button>`;
  return `<div class="answer-feedback ${answer === 0 ? "good" : "review"}"><strong>${answer === 0 ? t("Você acertou!") : t("Resposta certa:") + " " + q.options[0]}</strong><p>${comGlossario(q.reason)}</p>${review}</div>`;
}

function renderQuiz() {
  if (!currentQuiz || quizSetup) {
    return `<section class="quiz-shell"><div class="section-lead"><div class="eyebrow">${icon("check")} ${t("Aprenda jogando")}</div><h1 tabindex="-1">${t("Quiz da cidade")}<span class="title-dot">.</span></h1>
      <p>${t("São {n} perguntas explicadas. Escolha uma rodada e descubra o que você já consegue aplicar.", { n: questions.length })}</p></div>
      <div class="quiz-card quiz-setup">
        <label for="quiz-theme">${t("Tema")}</label><select id="quiz-theme"><option value="todos">${t("Todos os conceitos")}</option>${placeList.map((s) => `<option value="${s.id}">${s.termo} · ${s.lugar}</option>`).join("")}</select>
        <label for="quiz-length">${t("Tamanho da rodada")}</label><select id="quiz-length"><option value="10">${t("{n} perguntas", { n: 10 })}</option><option value="25">${t("{n} perguntas", { n: 25 })}</option><option value="todas">${t("Todas do tema escolhido (50 por tema)")}</option></select>
        <div class="quiz-actions"><button type="button" class="button primary" data-quiz-start>${t("Começar rodada")}</button>${currentQuiz ? `<button type="button" class="button secondary" data-quiz-resume>${t("Retomar rodada anterior")}</button>` : ""}</div>
      </div></section>`;
  }

  const { ids, index, answers, orders } = currentQuiz;
  const correct = Object.values(answers).filter((answer) => answer === 0).length;
  if (index >= ids.length) {
    return `<section class="quiz-shell"><div class="section-lead"><div class="eyebrow">${icon("flag")} ${t("Rodada concluída")}</div><h1 tabindex="-1">${t("{n} de {total}", { n: correct, total: ids.length })}<span class="title-dot">.</span></h1><p>${correct === ids.length ? t("Você acertou todas as perguntas desta rodada!") : t("Reforce a memória jogando de novo com as perguntas que você errou.")}</p></div>
      <div class="quiz-actions"><button type="button" class="button primary" data-quiz-setup>${t("Escolher outra rodada")}</button>${correct < ids.length ? `<button type="button" class="button secondary" data-quiz-retry>${t("Refazer erros")}</button>` : ""}<button type="button" class="text-button" data-quiz-prev>${t("Ver última resposta")}</button></div></section>`;
  }

  const id = ids[index];
  const q = questionsById.get(id);
  const answered = Object.hasOwn(answers, id);
  const stop = paradas.find((s) => s.id === q.topic);
  return `<section class="quiz-shell">
    <div class="quiz-progress"><span>${t("Pergunta {n} de {total}", { n: index + 1, total: ids.length })}</span><progress max="${ids.length}" value="${Object.keys(answers).length}" aria-label="${t("Perguntas respondidas")}"></progress><button type="button" class="text-button" data-quiz-setup>${t("Trocar rodada")}</button></div>
    <div class="quiz-card">
      <div class="eyebrow">${icon(stop.icon)} ${stop.termo}</div>
      <h1 tabindex="-1">${q.prompt}</h1>
      <div class="quiz-options" role="group" aria-label="${t("Alternativas")}">
        ${orders[id].map((option, i) => `<button type="button" data-quiz-answer="${option}" class="quiz-option ${answered && option === 0 ? "correct" : ""} ${answered && answers[id] === option && option !== 0 ? "incorrect" : ""}" aria-pressed="${answers[id] === option}" ${answered ? 'aria-disabled="true"' : ""}><span>${"ABCD"[i]}</span>${q.options[option]}</button>`).join("")}
      </div>
      <div class="quiz-result" aria-live="polite">${answered ? quizFeedback(q, answers[id]) : ""}</div>
      <div class="quiz-actions">
        ${index > 0 ? `<button type="button" class="button secondary" data-quiz-prev>${t("Anterior")}</button>` : ""}
        <button type="button" class="button primary" data-quiz-next ${answered ? "" : "disabled"}>${index + 1 === ids.length ? t("Ver resultado") : t("Próxima pergunta")}</button>
      </div>
    </div>
  </section>`;
}

// ---------- Idioma ----------
// Traduz os textos fixos do index.html: data-t troca o texto, data-t-aria troca o aria-label.
function traduzirPagina() {
  document.querySelectorAll("[data-idioma]").forEach((botao) => botao.setAttribute("aria-pressed", String(botao.dataset.idioma === IDIOMA_ATUAL)));
  if (IDIOMA_ATUAL === "pt") return;
  document.querySelectorAll("[data-t]").forEach((el) => { el.textContent = t(el.textContent.trim()); });
  document.querySelectorAll("[data-t-aria]").forEach((el) => el.setAttribute("aria-label", t(el.getAttribute("aria-label"))));
  document.title = t(document.title);
  const descricao = document.querySelector('meta[name="description"]');
  descricao.content = t(descricao.content);
}

traduzirPagina();
render();
