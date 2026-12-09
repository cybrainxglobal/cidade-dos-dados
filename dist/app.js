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
  back: '<path d="M19 12H5m6-6-6 6 6 6"/>'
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
const guide = (text) => `<div class="guide"><img src="${ASSETS.marina}" width="54" height="54" alt=""><div><strong>Marina <span>· sua guia</span></strong><p>${text}</p></div></div>`;
const action = (go, text, style = "primary", glyph = "") => `<button type="button" class="button ${style}" data-go="${go}">${glyph ? icon(glyph) : ""}${text}</button>`;
const docs = (url) => `<a class="doc-link" href="${url}" target="_blank" rel="noopener noreferrer">Documentação oficial</a>`;
const mapImage = `<img class="town-image" src="${ASSETS.cidade}" width="1536" height="1024" alt="">`;
const main = document.querySelector("#view");
const tour = document.querySelector("#tour");
const dialog = document.querySelector("#dialog");
const placeList = paradas.filter((stop) => stop.termo);
const routes = ["mapa", ...paradas.map((stop) => stop.id), "cenarios", "desafio", "quiz"];
const caseIds = cenarios.map((entry) => entry.id);
const questionsById = new Map(questions.map((q) => [q.id, q]));
const QUIZ_KEY = "cidade-dos-dados-quiz-v2";
const VISITS_KEY = "cidade-dos-dados-visitas-v1";
const visited = new Set(readVisits());
const checked = new Set();
let locationId = readRoute();
let caseFilter = "Todos";
let currentQuiz = readQuiz();
let quizSetup = false;

function readRoute() {
  const target = location.hash.slice(1);
  if (routes.includes(target)) return target;
  if (target.startsWith("caso-") && caseIds.includes(target.slice(5))) return target;
  return "mapa";
}

function readVisits() {
  try {
    const stored = JSON.parse(localStorage.getItem(VISITS_KEY));
    if (Array.isArray(stored)) return stored.filter((id) => paradas.some((stop) => stop.id === id));
  } catch {}
  return [];
}

function saveVisits() {
  try { localStorage.setItem(VISITS_KEY, JSON.stringify([...visited])); } catch {}
}

function go(id) {
  if (locationId === id) return;
  history.pushState(null, "", "#" + id);
  locationId = id;
  render(true);
}

function render(move = false) {
  const stopIndex = paradas.findIndex((stop) => stop.id === locationId);
  const caseEntry = locationId.startsWith("caso-") ? cenarios.find((entry) => "caso-" + entry.id === locationId) : null;
  if (stopIndex >= 0 && !visited.has(locationId)) {
    visited.add(locationId);
    saveVisits();
  }
  document.querySelectorAll(".header-nav button").forEach((entry) => {
    const active = entry.dataset.go === locationId || (stopIndex >= 0 && entry.dataset.go === "mapa") ||
      ((caseEntry || locationId === "desafio") && entry.dataset.go === "cenarios");
    if (active) entry.setAttribute("aria-current", "page");
    else entry.removeAttribute("aria-current");
  });
  tour.hidden = ["quiz", "cenarios", "desafio"].includes(locationId) || Boolean(caseEntry);
  if (!tour.hidden) tour.innerHTML = renderTour();
  if (locationId === "mapa") main.innerHTML = renderHome();
  else if (locationId === "cenarios") main.innerHTML = renderCases();
  else if (locationId === "desafio") main.innerHTML = renderChallenge();
  else if (caseEntry) main.innerHTML = renderCase(caseEntry);
  else if (locationId === "quiz") main.innerHTML = renderQuiz();
  else main.innerHTML = renderStop(paradas[stopIndex], stopIndex);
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

// Diagrama do cenário: caixas ligadas por setas, com o que viaja em cada trecho.
function renderFlow(entry) {
  return `<figure class="flow">
    <figcaption>${icon("route")} Fluxo dos dados <span>siga as setas: de onde o dado nasce até quem decide</span></figcaption>
    <ol class="flow-steps">${entry.fluxo.map(([name, detail, glyph], i) => `<li class="flow-node">
        <span class="flow-number">${i + 1}</span>${colorIcon(glyph, entry.cor)}
        <span><strong>${name}</strong><small>${detail}</small></span>
      </li>${i < entry.fluxo.length - 1 ? `<li class="flow-arrow"><span class="flow-label"><span class="sr-only">envia para a próxima etapa: </span>${entry.setas[i]}</span>
        <svg viewBox="0 0 64 20" aria-hidden="true"><path class="flow-line" d="M2 10h52"/><path class="flow-head" d="m50 3 10 7-10 7z"/></svg></li>` : ""}`).join("")}</ol>
  </figure>`;
}

function renderMap() {
  return `<div class="map-picture">
    ${mapImage}
    ${mapArrows()}
    <span class="map-caption"><img src="${ASSETS.bussola}" width="20" height="20" alt="">Mapa interativo · as setas mostram o caminho dos dados</span>
    ${placeList.map((stop) => `<button class="map-pin ${stop.color}" style="--x:${stop.x}%;--y:${stop.y}%" type="button" data-go="${stop.id}" aria-label="${stop.termo}: ${stop.lugar}">
      ${icon(stop.icon)}<span class="pin-label" aria-hidden="true">${stop.lugar}</span>
    </button>`).join("")}
  </div>`;
}

function renderHome() {
  return `<section class="hero">
    <div class="hero-copy">
      <div class="eyebrow">${icon("flag")} Um passeio com Marina</div>
      <h1 tabindex="-1">Cidade dos<br class="hero-break"> Dados<span class="title-dot">.</span></h1>
      <p class="hero-subtitle">O mistério dos 12 pedidos</p>
      <p class="hero-description">A feira abriu, os pedidos chegaram e os números não batem. Viaje pela cidade para descobrir como dados espalhados viram respostas em que você pode confiar.</p>
      <div class="hero-actions">${action("chuva", "Começar passeio", "primary", "flag")}${action("quiz", "Jogar quiz", "quiet")}</div>
      ${guide("Vem comigo! Você pode seguir a história ou tocar em qualquer parada do mapa.")}
    </div>
    ${renderMap()}
  </section>`;
}

function renderTour() {
  return `<div class="tour-heading"><h2>Paradas do passeio</h2><button type="button" data-go="resumo" class="text-button">Ver resumo</button></div>
    <div class="tour-grid">${placeList.map((stop) => `<button type="button" class="stop-card" data-go="${stop.id}" ${stop.id === locationId ? 'aria-current="step"' : ""}>
      ${colorIcon(stop.icon, stop.color)}
      <span><strong>${stop.termo}</strong><small>${stop.lugar}</small></span>
      ${visited.has(stop.id) ? icon("check", "visited") : ""}
    </button>`).join("")}</div>`;
}

function renderStop(stop, index) {
  const prev = paradas[index - 1]?.id || "mapa";
  const next = paradas[index + 1]?.id || "quiz";
  return `<section class="scene">
    <div class="scene-copy">
      <div class="step-track"><span>Parada ${index + 1} de ${paradas.length}</span><progress aria-label="Progresso do passeio" max="${paradas.length}" value="${index + 1}"></progress></div>
      <div class="eyebrow">${icon(stop.icon)} ${stop.termo || stop.lugar}</div>
      <h1 tabindex="-1">${stop.titulo}<span class="title-dot">.</span></h1>
      ${guide(stop.guia)}
      <p class="scene-explanation">${stop.explicacao}</p>
      <div class="memory">${icon("bulb")}<p><strong>Macete da Marina</strong><br>${stop.macete}</p></div>
      <button class="text-button info-button" type="button" data-detail="${stop.id}">${icon("info")} Entender a fundo</button>
      <div class="scene-actions">
        ${action(prev, "Voltar", "secondary")}
        ${action(next, next === "quiz" ? "Jogar quiz" : "Avançar")}
      </div>
    </div>
    <div class="scene-right">
      ${activities[stop.id]()}
      ${stop.ferramentas ? renderTools(stop) : ""}
    </div>
  </section>`;
}

function renderTools(stop) {
  return `<section class="tools" aria-labelledby="tools-title">
    <h2 id="tools-title">Ferramentas na vida real</h2>
    <div class="tools-grid">${stop.ferramentas.map(([vendor, title], i) => `<button type="button" class="tool-card" data-tool="${i}" aria-label="Entender ${title} da ${vendor}">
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

function activityTitle(iconName, color, title, help = "") {
  return `<div class="activity-head">${colorIcon(iconName, color)}<div><h2>${title}</h2>${help ? `<p>${help}</p>` : ""}</div></div>`;
}

const records = [
  ["201","Pago"], ["202","Pago"], ["203","Pago"], ["204","Pago"],
  ["205","Cancelado"], ["206","Pago"], ["207","Pago"], ["202","Pago"],
  ["208","Pago"], ["209","Pago"], ["210","Pago"], ["207","Pago"]
];
const excluded = [4, 7, 11];

const activities = {
  chuva: () => `<section class="activity">
    ${activityTitle("rain", "blue", "A previsão é de dados", "Toque nas gotas para abrir os registros.")}
    <div class="rain-picture">${mapImage}<div class="rain-lines" aria-hidden="true"></div><div class="raindrops">${chuva.map((drop, i) => `<button type="button" class="drop ${drop.cor}" data-drop="${i}" aria-pressed="false">${icon(drop.icon)}${drop.nome}</button>`).join("")}</div></div>
    <p id="activity-feedback" class="feedback" aria-live="polite">Cada tipo de registro guarda um pedaço da história da feira.</p>
  </section>`,
  lago: () => `<section class="activity">
    ${activityTitle("lake", "blue", "O que veio no balde?", "Pegue uma amostra dos arquivos que chegaram ao lago.")}
    <div class="lake-picture">${mapImage}<span class="photo-label">Rios e chuvas alimentam o lago</span></div>
    <div class="activity-bottom"><button type="button" class="button secondary" data-scoop>Colher uma amostra</button>
    <div id="activity-feedback" aria-live="polite" class="sample-feedback">O balde está vazio.</div></div>
  </section>`,
  mercado: () => `<section class="activity">
    ${activityTitle("warehouse", "peach", "A estação de tratamento", "Marque o pedido cancelado e uma cópia de cada par repetido.")}
    <div class="pipeline">${icon("lake")}<span>Originais</span><i></i>${icon("filter")}<span>Conferência</span><i></i>${icon("warehouse")}<span>Prateleira</span></div>
    <div class="order-summary"><div><strong id="order-count">${12 - checked.size}</strong> fichas na contagem</div><button type="button" class="text-button" data-order-reset>Limpar</button></div>
    <div class="order-grid">${records.map(([id, state], index) => `<button type="button" class="order ${state === "Cancelado" ? "cancelled" : ""}" data-order="${index}" aria-pressed="${checked.has(index)}" aria-label="Ficha ${index + 1}, pedido ${id}, ${state}"><strong>#${id}</strong><small>${state}</small></button>`).join("")}</div>
    <p id="activity-feedback" class="feedback" aria-live="polite">${orderFeedback()}</p>
  </section>`,
  predio: () => `<section class="activity">
    ${activityTitle("building", "mint", "O elevador do Lakehouse", "Abra os andares e compare com a viagem de caminhão.")}
    <div class="floors">
      <button type="button" class="floor floor-upper" data-floor="1" aria-pressed="false">${colorIcon("warehouse", "peach")}<span><strong>Andar de cima</strong><small>Tabelas organizadas</small></span><span class="floor-mark">1</span></button>
      <div class="lift"><span></span><strong>Elevador</strong><span></span></div>
      <button type="button" class="floor floor-lower" data-floor="0" aria-pressed="false">${colorIcon("lake", "blue")}<span><strong>Subsolo</strong><small>Arquivos e registros originais</small></span><span class="floor-mark">–1</span></button>
    </div>
    <div class="activity-bottom"><button type="button" class="text-button info-button" data-floor="2" aria-pressed="false">${icon("truck")} Como era antes?</button>
    <p id="activity-feedback" class="sample-feedback" aria-live="polite">Os dois andares compartilham a base do mesmo prédio.</p></div>
  </section>`,
  lojas: () => teamActivity(false),
  bairros: () => teamActivity(true),
  estradas: () => `<section class="activity">
    ${activityTitle("route", "rose", "Rota dos pagamentos", "Encontre os dados e simule a passagem pela cancela.")}
    <div class="fabric-map">${mapImage}
      <svg viewBox="0 0 150 100" preserveAspectRatio="none" aria-hidden="true">
        <path class="route-line" d="M75 33 Q56 50 47 40 Q31 38 25 34 M75 33 Q110 46 119 30 M75 33 Q93 49 80 60 Q67 78 57 71 M80 60 Q106 51 124 66"/>
      </svg>
      <span class="route-start">Vendas</span><span class="route-end">Financeiro</span>
    </div>
    <div class="route-controls"><button type="button" class="button secondary" data-fabric="catalogo">${icon("route")} Localizar</button>
      <button type="button" class="button secondary" data-fabric="acesso" disabled>${icon("lock")} Autorizar</button>
      <button type="button" class="button secondary" data-fabric="negado" disabled>Testar sem acesso</button></div>
    <p id="activity-feedback" class="feedback" aria-live="polite">A primeira placa do caminho é o catálogo.</p>
  </section>`,
  resumo: () => `<section class="activity summary-activity">
    ${activityTitle("check", "mint", "Revise os seis conceitos", "Escolha um ponto para revisitar a parada.")}
    ${renderMap()}
    <div class="summary-notes">${placeList.map((stop, i) => `<button type="button" data-go="${stop.id}">${colorIcon(stop.icon, stop.color)}<span><strong>${stop.termo}</strong><small>${["Guarde os originais", "Prepare para consultar", "Reúna arquivos e tabelas", "Recorte por público", "Defina quem cuida", "Conecte com regras"][i]}</small></span></button>`).join("")}</div>
    <div class="activity-bottom"><button type="button" class="button secondary" data-quick>Fazer desafio de 3 perguntas</button></div>
  </section>`
};

function teamActivity(mesh) {
  return `<section class="activity">
    ${activityTitle(mesh ? "people" : "shop", mesh ? "violet" : "gold", mesh ? "Quem cuida de quê?" : "Qual loja responde?", mesh ? "Um estorno sumiu. Consulte o responsável de cada bairro." : "Abra uma loja para ver os dados daquela vitrine.")}
    <div class="team-picture ${mesh ? "district-picture" : ""}">${mapImage}</div>
    <div class="team-grid">${bairros.map((team, i) => `<button type="button" class="team-button ${team.cor}" ${mesh ? "data-district" : "data-shop"}="${i}" aria-pressed="false">${icon(mesh ? "people" : team.icon)}<strong>${mesh ? team.nome : team.loja}</strong></button>`).join("")}</div>
    <p id="activity-feedback" class="feedback" aria-live="polite">${mesh ? "As equipes usam identificadores comuns para cruzar dados de pedidos." : "A mesma feira pode gerar várias vitrines para perguntas diferentes."}</p>
  </section>`;
}

function orderFeedback() {
  const right = checked.has(4) && [checked.has(1), checked.has(7)].filter(Boolean).length === 1 &&
    [checked.has(6), checked.has(11)].filter(Boolean).length === 1 && checked.size === 3;
  if (right) return "Prateleira pronta: 9 pedidos confirmados! Você separou um cancelamento e uma cópia de cada pedido repetido.";
  if (!checked.size) return "Dica: compare os números das fichas. Cada pedido pago deve aparecer uma vez.";
  if (checked.size === excluded.length) return "A contagem chegou a 9. Confira se você deixou uma ficha paga de cada pedido e excluiu o cancelado.";
  return "Confira os números e o status. A feira teve duas cópias e um pedido cancelado.";
}

function renderCases() {
  const filters = ["Todos", "Operação", "Arquivos", "Integração", "Análise", "Privacidade"];
  const done = cenarios.reduce((sum, entry) => sum + niveisConcluidos(entry.id), 0);
  return `<section class="cases">
    <div class="section-lead"><div class="eyebrow">${icon("route")} A cidade na prática</div>
    <h1 tabindex="-1">Cenários do cotidiano<span class="title-dot">.</span></h1>
    <p>Da reserva de uma sala à conciliação do Pix. Abra um caso, siga as setas do fluxo de dados e treine em três níveis: Iniciante, Intermediário e Avançado.</p></div>
    <div class="cases-cta">
      <div><strong>${done} de ${cenarios.length * 3}</strong> níveis concluídos<progress max="${cenarios.length * 3}" value="${done}" aria-label="Níveis concluídos nos cenários"></progress></div>
      ${action("desafio", "Desafio misto", "primary", "flag")}
    </div>
    <div class="filter-list" role="group" aria-label="Filtrar cenários">${filters.map((label) => `<button type="button" class="filter-chip" data-filter="${label}" aria-pressed="${label === caseFilter}">${label}</button>`).join("")}</div>
    <div class="case-grid">${caseCards()}</div>
  </section>`;
}

function caseCards() {
  return cenarios
    .filter((entry) => caseFilter === "Todos" || caseFilter === entry.tema)
    .map((entry) => {
      const levels = niveisConcluidos(entry.id);
      return `<button type="button" class="case-card" data-go="caso-${entry.id}">
      ${colorIcon(entry.icon, entry.cor)}<strong>${entry.titulo}</strong>
      <span class="case-problem-short">${entry.problema}</span>
      <span class="case-tags">${entry.tags.map((tag) => `<span>${tag}</span>`).join("")}</span>
      <span class="case-more">${icon("arrow")} Ver fluxo e treinar
        <span class="case-levels" title="${levels} de 3 níveis concluídos"><span class="sr-only">${levels} de 3 níveis concluídos</span>${[1, 2, 3].map((n) => `<i class="${n <= levels ? "on" : ""}"></i>`).join("")}</span></span>
    </button>`;
    }).join("");
}

function renderCase(entry) {
  const index = cenarios.indexOf(entry);
  const prev = cenarios[index - 1];
  const next = cenarios[index + 1];
  const concepts = entry.conceitos.map((id) => paradas.find((stop) => stop.id === id));
  return `<section class="case-page">
    <button type="button" class="text-button back-link" data-go="cenarios">${icon("back")} Todos os cenários</button>
    <div class="case-hero">
      <div class="eyebrow">${icon(entry.icon)} ${entry.tema} · ${entry.tags.join(" · ")}</div>
      <h1 tabindex="-1">${entry.titulo}<span class="title-dot">.</span></h1>
      <p class="case-problem"><strong>O problema:</strong> ${entry.problema}</p>
      <div class="concept-row"><span>Conceitos da cidade neste caso:</span>${concepts.map((stop) => `<button type="button" class="concept-chip" data-go="${stop.id}">${colorIcon(stop.icon, stop.color)}${stop.termo}</button>`).join("")}</div>
    </div>
    ${renderFlow(entry)}
    <div class="case-layout">
      <section class="case-story" aria-labelledby="story-title">
        <h2 id="story-title">O trajeto, passo a passo</h2>
        <ol class="case-path">${entry.percurso.map(([stage, story]) => `<li><strong>${stage}</strong><p>${story}</p></li>`).join("")}</ol>
        <div class="memory">${icon("bulb")}<p><strong>Macete da Marina</strong><br>${entry.macete}</p></div>
        ${docs(entry.url)}
      </section>
      ${trainerBox(entry.id)}
    </div>
    <nav class="case-nav" aria-label="Outros cenários">
      ${prev ? action("caso-" + prev.id, "Anterior: " + prev.titulo, "secondary", "back") : "<span></span>"}
      ${next ? action("caso-" + next.id, "Próximo: " + next.titulo, "secondary", "arrow") : action("desafio", "Fazer o desafio misto", "primary", "flag")}
    </nav>
  </section>`;
}

function renderChallenge() {
  return `<section class="cases challenge">
    <button type="button" class="text-button back-link" data-go="cenarios">${icon("back")} Todos os cenários</button>
    <div class="section-lead"><div class="eyebrow">${icon("flag")} Treino misto</div>
    <h1 tabindex="-1">Desafio da cidade<span class="title-dot">.</span></h1>
    <p>Exercícios sorteados de todos os ${cenarios.length} cenários. Quanto mais alto o nível, menos ajuda você recebe — e mais você precisa entender, não decorar.</p></div>
    ${trainerBox("misto")}
  </section>`;
}

function openDialog(kicker, title, content) {
  document.querySelector("#dialog-content").innerHTML = `<div class="eyebrow">${kicker}</div><h2 id="dialog-title">${title}</h2>${content}`;
  dialog.showModal();
}

function updateFeedback(text) {
  document.querySelector("#activity-feedback").textContent = text;
}

function pressOnly(target, selector) {
  main.querySelectorAll(selector).forEach((button) => button.setAttribute("aria-pressed", String(button === target)));
}

document.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  const d = button.dataset;
  if (d.go) return go(d.go);
  if (d.detail) {
    const stop = paradas.find((s) => s.id === d.detail);
    return openDialog("Entender a fundo", stop.termo || stop.titulo, `<p>${stop.fundo}</p><div class="memory">${icon("bulb")}<p>${stop.macete}</p></div>`);
  }
  if ("tool" in d) {
    const stop = paradas.find((s) => s.id === locationId);
    const [vendor, title, description, example, caution, url] = stop.ferramentas[Number(d.tool)];
    return openDialog(vendor, title, `<p>${description}</p><h3>Na feira</h3><p>${example}</p><h3>O que você precisa combinar</h3><p>${caution}</p>${docs(url)}`);
  }
  if (d.filter) {
    caseFilter = d.filter;
    pressOnly(button, "[data-filter]");
    document.querySelector(".case-grid").innerHTML = caseCards();
  }
  if ("drop" in d) {
    pressOnly(button, "[data-drop]");
    updateFeedback(chuva[Number(d.drop)].texto);
  }
  if ("scoop" in d) {
    document.querySelector("#activity-feedback").innerHTML = '<div class="sample-items"><span>📷 Foto da banca</span><span>📄 Pedido #202</span><span>📄 Pedido #202</span><span>💬 Pedido de cancelamento</span></div><p>Duas fichas têm o mesmo número. A foto e a mensagem ajudam a investigar, mas o total exige tratamento.</p>';
  }
  if ("order" in d) {
    const number = Number(d.order);
    if (checked.has(number)) checked.delete(number);
    else checked.add(number);
    button.setAttribute("aria-pressed", String(checked.has(number)));
    document.querySelector("#order-count").textContent = 12 - checked.size;
    updateFeedback(orderFeedback());
  }
  if ("orderReset" in d) {
    checked.clear();
    main.querySelectorAll("[data-order]").forEach((order) => order.setAttribute("aria-pressed", "false"));
    document.querySelector("#order-count").textContent = "12";
    updateFeedback(orderFeedback());
  }
  if ("floor" in d) {
    pressOnly(button, "[data-floor]");
    const notes = ["O subsolo preserva arquivos como fotos e fichas originais. Você pode voltar aqui se a regra de contagem mudar.", "A prateleira de cima apresenta a tabela de pedidos consolidados. A feira consulta os 9 pedidos confirmados.", "Na solução antiga, o caminhão fazia viagens entre ambientes separados. A base integrada pode evitar alguns deslocamentos e cópias."];
    updateFeedback(notes[Number(d.floor)]);
  }
  if ("shop" in d) {
    const team = bairros[Number(d.shop)];
    pressOnly(button, "[data-shop]");
    updateFeedback(team.pergunta + " " + team.dados);
  }
  if ("district" in d) {
    const team = bairros[Number(d.district)];
    pressOnly(button, "[data-district]");
    updateFeedback(team.dono);
  }
  if (d.fabric) {
    const map = document.querySelector(".fabric-map");
    map.dataset.state = d.fabric;
    if (d.fabric === "catalogo") {
      main.querySelectorAll(".route-controls [disabled]").forEach((control) => { control.disabled = false; });
    }
    const messages = {
      catalogo: "O catálogo encontrou “Pagamentos da feira”. Responsável: Financeiro. Próximo passo: verificar o acesso.",
      acesso: "A cancela abriu para Marina. Ela pode consultar os pagamentos autorizados e cruzá-los com os pedidos.",
      negado: "A cancela ficou fechada para o visitante. O catálogo mostra o caminho para solicitar acesso ao Financeiro."
    };
    updateFeedback(messages[d.fabric]);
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
    const stored = JSON.parse(localStorage.getItem(QUIZ_KEY));
    if (!stored?.ids?.length || !stored.answers || !stored.orders || !Number.isInteger(stored.index)) return null;
    const ids = stored.ids.filter((id) => questionsById.has(id) && Array.isArray(stored.orders[id]) && stored.orders[id].length === 3);
    if (!ids.length) return null;
    const answers = Object.fromEntries(Object.entries(stored.answers).filter(([id, answer]) => ids.includes(id) && [0, 1, 2].includes(answer)));
    return { ids, answers, orders: stored.orders, index: Math.min(Math.max(stored.index, 0), ids.length) };
  } catch {}
  return null;
}

function saveQuiz() {
  try { localStorage.setItem(QUIZ_KEY, JSON.stringify(currentQuiz)); } catch {}
}

function startQuiz(ids) {
  currentQuiz = { ids, answers: {}, index: 0, orders: Object.fromEntries(ids.map((id) => [id, shuffle([0, 1, 2])])) };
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
  const review = answer === 0 ? "" : `<button type="button" class="text-button" data-go="${stop.id}">Rever a parada ${stop.termo}</button>`;
  return `<div class="answer-feedback ${answer === 0 ? "good" : "review"}"><strong>${answer === 0 ? "Você acertou!" : "Resposta certa: " + q.options[0]}</strong><p>${q.reason}</p>${review}</div>`;
}

function renderQuiz() {
  if (!currentQuiz || quizSetup) {
    return `<section class="quiz-shell"><div class="section-lead"><div class="eyebrow">${icon("check")} Aprenda jogando</div><h1 tabindex="-1">Quiz da cidade<span class="title-dot">.</span></h1>
      <p>São ${questions.length} perguntas explicadas. Escolha uma rodada e descubra o que você já consegue aplicar.</p></div>
      <div class="quiz-card quiz-setup">
        <label for="quiz-theme">Tema</label><select id="quiz-theme"><option value="todos">Todos os conceitos</option>${placeList.map((s) => `<option value="${s.id}">${s.termo} · ${s.lugar}</option>`).join("")}</select>
        <label for="quiz-length">Tamanho da rodada</label><select id="quiz-length"><option value="10">10 perguntas</option><option value="25">25 perguntas</option><option value="todas">Todas do tema escolhido (50 por tema)</option></select>
        <div class="quiz-actions"><button type="button" class="button primary" data-quiz-start>Começar rodada</button>${currentQuiz ? '<button type="button" class="button secondary" data-quiz-resume>Retomar rodada anterior</button>' : ""}</div>
      </div></section>`;
  }

  const { ids, index, answers, orders } = currentQuiz;
  const correct = Object.values(answers).filter((answer) => answer === 0).length;
  if (index >= ids.length) {
    return `<section class="quiz-shell"><div class="section-lead"><div class="eyebrow">${icon("flag")} Rodada concluída</div><h1 tabindex="-1">${correct} de ${ids.length}<span class="title-dot">.</span></h1><p>${correct === ids.length ? "Você acertou todas as perguntas desta rodada!" : "Reforce a memória jogando de novo com as perguntas que você errou."}</p></div>
      <div class="quiz-actions"><button type="button" class="button primary" data-quiz-setup>Escolher outra rodada</button>${correct < ids.length ? '<button type="button" class="button secondary" data-quiz-retry>Refazer erros</button>' : ""}<button type="button" class="text-button" data-quiz-prev>Ver última resposta</button></div></section>`;
  }

  const id = ids[index];
  const q = questionsById.get(id);
  const answered = Object.hasOwn(answers, id);
  const stop = paradas.find((s) => s.id === q.topic);
  return `<section class="quiz-shell">
    <div class="quiz-progress"><span>Pergunta ${index + 1} de ${ids.length}</span><progress max="${ids.length}" value="${Object.keys(answers).length}" aria-label="Perguntas respondidas"></progress><button type="button" class="text-button" data-quiz-setup>Trocar rodada</button></div>
    <div class="quiz-card">
      <div class="eyebrow">${icon(stop.icon)} ${stop.termo}</div>
      <h1 tabindex="-1">${q.prompt}</h1>
      <div class="quiz-options" role="group" aria-label="Alternativas">
        ${orders[id].map((option, i) => `<button type="button" data-quiz-answer="${option}" class="quiz-option ${answered && option === 0 ? "correct" : ""} ${answered && answers[id] === option && option !== 0 ? "incorrect" : ""}" aria-pressed="${answers[id] === option}" ${answered ? 'aria-disabled="true"' : ""}><span>${"ABC"[i]}</span>${q.options[option]}</button>`).join("")}
      </div>
      <div class="quiz-result" aria-live="polite">${answered ? quizFeedback(q, answers[id]) : ""}</div>
      <div class="quiz-actions">
        ${index > 0 ? '<button type="button" class="button secondary" data-quiz-prev>Anterior</button>' : ""}
        <button type="button" class="button primary" data-quiz-next ${answered ? "" : "disabled"}>${index + 1 === ids.length ? "Ver resultado" : "Próxima pergunta"}</button>
      </div>
    </div>
  </section>`;
}

render();
