// Mapa mental dinâmico: layout, animação, zoom, busca e progresso.
// Os tópicos ficam em dados/<idioma>/mapamental.js.

// Os ids dos tópicos seguem a posição na árvore (raiz/3/2), iguais nos três idiomas,
// para o progresso valer em qualquer idioma.
const MM_KEY = "cidade-dos-dados-mapa-v2";
const coresRamos = ["#2f6fb0", "#c2643f", "#2f8a6a", "#a87a12", "#7a5bb5", "#b54a6b", "#1f7f8c", "#8a6a2f", "#3d7a3a", "#a0463f", "#4b6fa8", "#6b5a9e", "#2f7d6d", "#9c5a2a"];


// ---------- Índice da árvore ----------
const mmNos = new Map();
(function indexar(no, pai, nivel, ramo) {
  no.id = pai ? `${pai.id}/${pai.f.indexOf(no) + 1}` : "raiz";
  no.pai = pai;
  no.nivel = nivel;
  no.ramo = ramo;
  no.cor = ramo >= 0 ? coresRamos[ramo % coresRamos.length] : "#163c32";
  no.f = no.f || [];
  mmNos.set(no.id, no);
  no.f.forEach((filho, i) => indexar(filho, no, nivel + 1, nivel === 0 ? i : ramo));
})(mapaMental, null, 0, -1);

const mmFolhasTotal = [...mmNos.values()].filter((n) => n.nivel > 0).length;
const mm = {
  abertos: new Set(["raiz"]), sel: "raiz", atual: new Map(), alvo: new Map(), saindo: new Set(),
  vis: { tx: 0, ty: 0, s: 1 }, visAlvo: null, raf: 0, ignorarClique: false, lista: false,
  aprendidos: new Set(JSON.parse(localStorage.getItem(MM_KEY) || "[]"))
};
const MM_H = 46;
const mmLargura = (n) => (n.nivel === 0 ? 230 : n.nivel === 1 ? 214 : 196);
const MM_X = [0, 280, 530, 770, 1000];

function termoDoNo(n) {
  return n.g ? glossario.find((g) => g.id === n.g) : null;
}

function descendentes(n) {
  return n.f.flatMap((f) => [f, ...descendentes(f)]);
}

// ---------- Página ----------
function renderMapaMental() {
  return `<section class="mm">
    <div class="section-lead mm-lead"><div class="eyebrow">${icon("mind")} ${t("Mapa mental")}</div>
      <h1 tabindex="-1">${t("A trilha da engenharia de dados")}<span class="title-dot">.</span></h1>
      <p>${t("Do básico ao avançado, em 14 ramos e mais de {n} tópicos, na ordem sugerida pelo roadmap.sh. Toque num ramo para abri-lo e ver a explicação. Marque o que já entendeu para acompanhar seu progresso.", { n: mmFolhasTotal - 14 })}</p></div>
    <div class="mm-barra">
      <label class="mm-busca">${icon("filter")}<span class="sr-only">${t("Buscar tópico")}</span><input type="search" id="mm-busca" placeholder="${t("Buscar tópico… (ex.: Spark, CI/CD)")}" autocomplete="off"></label>
      <div class="mm-botoes" role="group" aria-label="${t("Controles do mapa")}">
        <button type="button" class="button quiet" data-mm-acao="expandir">${t("Abrir tudo")}</button>
        <button type="button" class="button quiet" data-mm-acao="recolher">${t("Fechar tudo")}</button>
        <button type="button" class="button quiet" data-mm-acao="centralizar">${t("Centralizar")}</button>
        <button type="button" class="button quiet mm-zoom" data-mm-acao="menos" aria-label="${t("Afastar")}">−</button>
        <button type="button" class="button quiet mm-zoom" data-mm-acao="mais" aria-label="${t("Aproximar")}">+</button>
        <button type="button" class="button quiet" data-mm-acao="lista" aria-pressed="false">${t("Ver como lista")}</button>
      </div>
      <div class="mm-progresso"><span id="mm-progresso-texto"></span><progress id="mm-progresso" max="${mmFolhasTotal}" value="0"></progress></div>
    </div>
    <div class="mm-layout">
      <div class="mm-palco" id="mm-palco">
        <div class="mm-mundo" id="mm-mundo"><svg class="mm-ligacoes" id="mm-ligacoes" aria-hidden="true"></svg><div class="mm-nos" id="mm-nos"></div></div>
        <p class="mm-dica">${t("Arraste para mover · role ou use dois dedos para aproximar")}</p>
      </div>
      <aside class="mm-detalhe" id="mm-detalhe" aria-live="polite"></aside>
    </div>
    <div class="mm-lista" id="mm-lista" hidden>${listaMapa(mapaMental)}</div>
    <p class="mm-fonte">${t("Trilha inspirada no {link}, adaptada ao ambiente Microsoft e à Cidade dos Dados.", { link: `<a href="https://roadmap.sh/data-engineer" target="_blank" rel="noopener noreferrer">Data Engineer Roadmap (roadmap.sh)</a>` })}</p>
  </section>`;
}

function listaMapa(n) {
  const termo = termoDoNo(n);
  const texto = n.t || termo?.simples || "";
  if (n.nivel === 0) return `<ol class="mm-lista-raiz">${n.f.map(listaMapa).join("")}</ol>`;
  const cabeca = `<strong>${n.nivel === 1 ? `${n.pai.f.indexOf(n) + 1}. ` : ""}${n.r}</strong>${texto ? ` <span>${texto}</span>` : ""}`;
  if (!n.f.length) return `<li>${cabeca}</li>`;
  return `<li><details><summary>${cabeca}</summary><ul>${n.f.map(listaMapa).join("")}</ul></details></li>`;
}

// ---------- Layout: raiz no centro, ramos 1–7 à direita e 8–14 à esquerda ----------
function alturaNo(n) {
  if (!mm.abertos.has(n.id) || !n.f.length) return MM_H;
  const gap = n.nivel === 0 ? 18 : 8;
  return Math.max(MM_H, n.f.reduce((soma, f) => soma + alturaNo(f), 0) + gap * (n.f.length - 1));
}

function mmEstreito() {
  return window.innerWidth < 700;
}

function calcularLayout() {
  const alvo = new Map();
  alvo.set("raiz", { x: 0, y: 0 });
  if (!mm.abertos.has("raiz")) return alvo;
  // Em tela estreita (celular) todos os ramos saem para a direita, para caber na largura.
  const metade = mmEstreito() ? mapaMental.f.length : Math.ceil(mapaMental.f.length / 2);
  const lados = [[mapaMental.f.slice(0, metade), 1], [mapaMental.f.slice(metade), -1]];
  const colocar = (n, lado, topo) => {
    const h = alturaNo(n);
    alvo.set(n.id, { x: lado * MM_X[Math.min(n.nivel, MM_X.length - 1)], y: topo + h / 2 });
    if (mm.abertos.has(n.id) && n.f.length) {
      const soma = n.f.reduce((s, f) => s + alturaNo(f), 0) + 8 * (n.f.length - 1);
      let y = topo + (h - soma) / 2;
      n.f.forEach((f) => { colocar(f, lado, y); y += alturaNo(f) + 8; });
    }
  };
  lados.forEach(([ramos, lado]) => {
    const total = ramos.reduce((s, r) => s + alturaNo(r), 0) + 18 * (ramos.length - 1);
    let y = -total / 2;
    ramos.forEach((r) => { colocar(r, lado, y); y += alturaNo(r) + 18; });
  });
  return alvo;
}

function htmlNo(n) {
  const termo = termoDoNo(n);
  const total = n.nivel === 1 ? descendentes(n).length + 1 : 0;
  const feitos = n.nivel === 1 ? [n, ...descendentes(n)].filter((d) => mm.aprendidos.has(d.id)).length : 0;
  const num = n.nivel === 1 ? `<b class="mm-num">${n.pai.f.indexOf(n) + 1}</b>` : "";
  const extra = n.nivel === 1 ? `<small>${feitos}/${total}</small>` : n.nivel > 0 && n.f.length ? `<i class="mm-mais" aria-hidden="true">${mm.abertos.has(n.id) ? "−" : "+" + n.f.length}</i>` : "";
  return `${num}<span class="mm-rotulo">${n.r}</span>${extra}${termo?.cenario ? `<em class="mm-ms-tag" title="${t("Tem cenário Microsoft")}">MS</em>` : ""}`;
}

function sincronizarNos() {
  const camada = document.getElementById("mm-nos");
  if (!camada) return;
  const existentes = new Map([...camada.children].map((el) => [el.dataset.mm, el]));
  for (const [id, p] of mm.alvo) {
    const n = mmNos.get(id);
    let el = existentes.get(id);
    if (!el) {
      el = document.createElement("button");
      el.type = "button";
      el.dataset.mm = id;
      const inicio = mm.atual.get(n.pai?.id) || p;
      mm.atual.set(id, { ...inicio });
      camada.append(el);
      el.style.setProperty("--cor", n.cor);
      el.style.width = mmLargura(n) + "px";
      el.className = `mm-no nivel-${Math.min(n.nivel, 3)} entrando`;
      requestAnimationFrame(() => el.classList.remove("entrando"));
    }
    el.innerHTML = htmlNo(n);
    el.classList.toggle("selecionado", mm.sel === id);
    el.classList.toggle("aprendido", mm.aprendidos.has(id));
    el.classList.toggle("saindo", mm.saindo.has(id));
    if (n.f.length) el.setAttribute("aria-expanded", String(mm.abertos.has(id)));
    el.setAttribute("aria-label", `${n.nivel === 1 ? n.pai.f.indexOf(n) + 1 + ". " : ""}${n.r}${n.f.length ? ", " + t("{n} tópicos", { n: n.f.length }) : ""}${mm.aprendidos.has(id) ? ", " + t("já entendido") : ""}`);
    posicionarNo(el, n, mm.atual.get(id));
  }
}

function posicionarNo(el, n, p) {
  el.style.transform = `translate(${p.x - mmLargura(n) / 2}px, ${p.y - (n.nivel === 0 ? 34 : MM_H / 2)}px)`;
}

function desenharLigacoes() {
  const svg = document.getElementById("mm-ligacoes");
  if (!svg) return;
  let caminhos = "";
  for (const [id, p] of mm.atual) {
    const n = mmNos.get(id);
    if (!n.pai || !mm.alvo.has(id)) continue;
    const q = mm.atual.get(n.pai.id);
    if (!q) continue;
    const lado = p.x >= q.x ? 1 : -1;
    const x1 = q.x + lado * mmLargura(n.pai) / 2;
    const x2 = p.x - lado * mmLargura(n) / 2;
    const meio = (x1 + x2) / 2;
    const largura = n.nivel === 1 ? 3.2 : n.nivel === 2 ? 2.2 : 1.6;
    caminhos += `<path d="M${x1} ${q.y}C${meio} ${q.y} ${meio} ${p.y} ${x2} ${p.y}" stroke="${n.cor}" stroke-width="${largura}" opacity="${mm.saindo.has(id) ? 0.15 : n.nivel === 1 ? 0.85 : 0.55}"/>`;
  }
  svg.innerHTML = caminhos;
}

function aplicarVis() {
  const mundo = document.getElementById("mm-mundo");
  if (mundo) mundo.style.transform = `translate(${mm.vis.tx}px, ${mm.vis.ty}px) scale(${mm.vis.s})`;
}

function relayout() {
  const novo = calcularLayout();
  // Um nó que estava saindo e foi reaberto volta a ficar.
  for (const id of [...mm.saindo]) if (novo.has(id)) mm.saindo.delete(id);
  // Quem sai do mapa encolhe em direção ao pai antes de sumir.
  for (const id of mm.alvo.keys()) {
    if (!novo.has(id)) {
      let pai = mmNos.get(id).pai;
      while (pai && !novo.has(pai.id)) pai = pai.pai;
      novo.set(id, { ...(novo.get(pai?.id) || { x: 0, y: 0 }) });
      mm.saindo.add(id);
    }
  }
  mm.alvo = novo;
  sincronizarNos();
  animarMapa();
}

function animarMapa() {
  cancelAnimationFrame(mm.raf);
  const inicio = performance.now();
  const de = new Map([...mm.atual].map(([id, p]) => [id, { ...p }]));
  const visDe = { ...mm.vis };
  const dur = matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : 420;
  const passo = (agora) => {
    const k = Math.min(1, (agora - inicio) / dur);
    const e = 1 - Math.pow(1 - k, 3);
    for (const [id, alvo] of mm.alvo) {
      const a = de.get(id) || alvo;
      const p = { x: a.x + (alvo.x - a.x) * e, y: a.y + (alvo.y - a.y) * e };
      mm.atual.set(id, p);
      const el = document.querySelector(`.mm-no[data-mm="${CSS.escape(id)}"]`);
      if (el) posicionarNo(el, mmNos.get(id), p);
    }
    if (mm.visAlvo) {
      mm.vis = { tx: visDe.tx + (mm.visAlvo.tx - visDe.tx) * e, ty: visDe.ty + (mm.visAlvo.ty - visDe.ty) * e, s: visDe.s + (mm.visAlvo.s - visDe.s) * e };
      aplicarVis();
    }
    desenharLigacoes();
    if (k < 1) mm.raf = requestAnimationFrame(passo);
    else {
      mm.visAlvo = null;
      for (const id of mm.saindo) {
        mm.alvo.delete(id);
        mm.atual.delete(id);
        document.querySelector(`.mm-no[data-mm="${CSS.escape(id)}"]`)?.remove();
      }
      mm.saindo.clear();
      desenharLigacoes();
    }
  };
  mm.raf = requestAnimationFrame(passo);
}

// ---------- Câmera ----------
function limites(ids) {
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
  for (const id of ids) {
    const p = mm.alvo.get(id);
    if (!p || mm.saindo.has(id)) continue;
    const w = mmLargura(mmNos.get(id)) / 2;
    x0 = Math.min(x0, p.x - w); x1 = Math.max(x1, p.x + w);
    y0 = Math.min(y0, p.y - MM_H / 2); y1 = Math.max(y1, p.y + MM_H / 2);
  }
  return { x0, x1, y0, y1 };
}

function enquadrar(ids = [...mm.alvo.keys()], animar = true) {
  const palco = document.getElementById("mm-palco");
  if (!palco) return;
  const { x0, x1, y0, y1 } = limites(ids);
  const W = palco.clientWidth, H = palco.clientHeight;
  const s = Math.max(mmEstreito() ? 0.62 : 0.3, Math.min(1.1, (W - 40) / (x1 - x0), (H - 50) / (y1 - y0)));
  // Se não couber tudo, começa pelo alto do mapa (no celular o resto aparece ao arrastar).
  const cabeAltura = (y1 - y0) * s <= H - 50;
  const alvo = { s, tx: W / 2 - ((x0 + x1) / 2) * s, ty: cabeAltura ? H / 2 - ((y0 + y1) / 2) * s : 24 - y0 * s };
  if (animar) { mm.visAlvo = alvo; animarMapa(); } else { mm.vis = alvo; aplicarVis(); }
}

// Depois de abrir um ramo, garante que ele aparece inteiro (ou centraliza o nó).
function mostrarRamo(n) {
  const palco = document.getElementById("mm-palco");
  const ids = [n.id, ...(mm.abertos.has(n.id) ? n.f.map((f) => f.id) : [])];
  const { x0, x1, y0, y1 } = limites(ids);
  const W = palco.clientWidth, H = palco.clientHeight, { s } = mm.vis;
  const cabe = (x1 - x0) * s < W - 40 && (y1 - y0) * s < H - 40;
  let { tx, ty } = mm.vis;
  if (cabe) {
    if (x0 * s + tx < 20) tx = 20 - x0 * s;
    if (x1 * s + tx > W - 20) tx = W - 20 - x1 * s;
    if (y0 * s + ty < 20) ty = 20 - y0 * s;
    if (y1 * s + ty > H - 30) ty = H - 30 - y1 * s;
  } else {
    const p = mm.alvo.get(n.id);
    tx = W / 2 - p.x * s;
    ty = H / 2 - p.y * s;
  }
  mm.visAlvo = { tx, ty, s };
}

function zoomEm(fator, cx, cy) {
  const s = Math.max(0.25, Math.min(2.4, mm.vis.s * fator));
  const k = s / mm.vis.s;
  mm.vis = { s, tx: cx - (cx - mm.vis.tx) * k, ty: cy - (cy - mm.vis.ty) * k };
  aplicarVis();
}

// ---------- Detalhe ----------
function caminhoDoNo(n) {
  const partes = [];
  for (let p = n.pai; p; p = p.pai) partes.unshift(p.nivel === 1 ? `${p.pai.f.indexOf(p) + 1}. ${p.r}` : p.r);
  return partes.join(" › ");
}

function renderDetalhe() {
  const caixa = document.getElementById("mm-detalhe");
  if (!caixa) return;
  const n = mmNos.get(mm.sel);
  const termo = termoDoNo(n);
  const usados = new Set(termo ? [termo.id] : []);
  const corpo = n.t
    ? `<p>${comGlossario(n.t, usados)}</p>${termo ? explicacaoTermo(termo) : ""}`
    : termo ? explicacaoTermo(termo) : "";
  const aprendido = mm.aprendidos.has(n.id);
  caixa.innerHTML = `
    ${n.nivel ? `<p class="mm-caminho">${caminhoDoNo(n)}</p>` : `<p class="mm-caminho">${t("Ponto de partida")}</p>`}
    <h2 style="--cor:${n.cor}">${n.nivel === 1 ? `<b class="mm-num">${n.pai.f.indexOf(n) + 1}</b>` : ""}${n.r}</h2>
    ${corpo}
    ${n.ms ? `<p class="mm-ms"><strong>${t("No mundo Microsoft:")}</strong> ${n.ms}</p>` : ""}
    ${n.f.length ? `<h3>${n.nivel === 0 ? t("Os 14 ramos da trilha") : t("Dentro deste tópico")}</h3><div class="mm-filhos">${n.f.map((f, i) => `<button type="button" data-mm-ir="${f.id}" class="${mm.aprendidos.has(f.id) ? "feito" : ""}" style="--cor:${f.cor}">${n.nivel === 0 ? `<b>${i + 1}</b>` : ""}${f.r}</button>`).join("")}</div>` : ""}
    <div class="mm-acoes">
      ${n.nivel ? `<button type="button" class="button ${aprendido ? "secondary" : "primary"}" data-mm-aprender="${n.id}" aria-pressed="${aprendido}">${icon("check")} ${aprendido ? t("Já entendi (desmarcar)") : t("Já entendi")}</button>` : ""}
      ${termo ? `<button type="button" class="text-button" data-go="glossario" data-ancora="g-${termo.id}">${icon("bulb")} ${t("Ver no glossário")}</button>` : ""}
    </div>`;
}

function atualizarProgresso() {
  const feitos = mm.aprendidos.size;
  const barra = document.getElementById("mm-progresso");
  if (barra) barra.value = feitos;
  const texto = document.getElementById("mm-progresso-texto");
  if (texto) texto.textContent = t("Você já entendeu {n} de {total} tópicos", { n: feitos, total: mmFolhasTotal });
}

function selecionar(id, alternar = true) {
  const n = mmNos.get(id);
  for (let p = n.pai; p; p = p.pai) mm.abertos.add(p.id);
  if (alternar && n.f.length) {
    if (mm.sel === id && mm.abertos.has(id)) {
      mm.abertos.delete(id);
      descendentes(n).forEach((d) => mm.abertos.delete(d.id));
    } else mm.abertos.add(id);
  }
  mm.sel = id;
  relayout();
  mostrarRamo(n);
  renderDetalhe();
}

// ---------- Início (chamado pelo app depois de desenhar a página) ----------
function iniciarMapaMental() {
  const palco = document.getElementById("mm-palco");
  if (!palco) return;
  mm.atual = new Map();
  mm.alvo = new Map();
  mm.saindo.clear();
  mm.alvo = calcularLayout();
  sincronizarNos();
  for (const [id, p] of mm.alvo) mm.atual.set(id, { ...p });
  sincronizarNos();
  enquadrar([...mm.alvo.keys()], false);
  desenharLigacoes();
  renderDetalhe();
  atualizarProgresso();

  const ponteiros = new Map();
  let arrasto = null;
  let pinca = null;
  palco.addEventListener("pointerdown", (e) => {
    ponteiros.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (ponteiros.size === 1) arrasto = { x: e.clientX, y: e.clientY, tx: mm.vis.tx, ty: mm.vis.ty, moveu: false };
    if (ponteiros.size === 2) {
      const [a, b] = [...ponteiros.values()];
      pinca = { d: Math.hypot(a.x - b.x, a.y - b.y), s: mm.vis.s };
      if (arrasto) arrasto.moveu = true;
    }
  });
  palco.addEventListener("pointermove", (e) => {
    if (!ponteiros.has(e.pointerId)) return;
    ponteiros.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (ponteiros.size === 2 && pinca) {
      const [a, b] = [...ponteiros.values()];
      const r = palco.getBoundingClientRect();
      zoomEm((pinca.s * Math.hypot(a.x - b.x, a.y - b.y) / pinca.d) / mm.vis.s, (a.x + b.x) / 2 - r.left, (a.y + b.y) / 2 - r.top);
      return;
    }
    if (!arrasto) return;
    const dx = e.clientX - arrasto.x, dy = e.clientY - arrasto.y;
    if (!arrasto.moveu && Math.hypot(dx, dy) > 5) {
      arrasto.moveu = true;
      palco.setPointerCapture(e.pointerId);
      palco.classList.add("arrastando");
    }
    if (arrasto.moveu) {
      mm.vis.tx = arrasto.tx + dx;
      mm.vis.ty = arrasto.ty + dy;
      aplicarVis();
    }
  });
  const soltar = (e) => {
    ponteiros.delete(e.pointerId);
    if (ponteiros.size < 2) pinca = null;
    if (ponteiros.size === 0 && arrasto) {
      if (arrasto.moveu) {
        mm.ignorarClique = true;
        setTimeout(() => { mm.ignorarClique = false; }, 0);
      }
      arrasto = null;
      palco.classList.remove("arrastando");
    }
  };
  palco.addEventListener("pointerup", soltar);
  palco.addEventListener("pointercancel", soltar);
  palco.addEventListener("wheel", (e) => {
    e.preventDefault();
    const r = palco.getBoundingClientRect();
    zoomEm(Math.exp(-e.deltaY * 0.0016), e.clientX - r.left, e.clientY - r.top);
  }, { passive: false });
}

function pararMapaMental() {
  cancelAnimationFrame(mm.raf);
}

function salvarAprendidos() {
  localStorage.setItem(MM_KEY, JSON.stringify([...mm.aprendidos]));
}

document.addEventListener("click", (event) => {
  const botao = event.target.closest("button");
  if (!botao || !document.getElementById("mm-palco")) return;
  const d = botao.dataset;
  if (d.mm) {
    if (mm.ignorarClique) return;
    selecionar(d.mm);
  } else if (d.mmIr) {
    selecionar(d.mmIr);
    if (mm.lista) return;
    document.getElementById("mm-palco").scrollIntoView({ behavior: "smooth", block: "nearest" });
  } else if (d.mmAprender) {
    if (mm.aprendidos.has(d.mmAprender)) mm.aprendidos.delete(d.mmAprender);
    else mm.aprendidos.add(d.mmAprender);
    salvarAprendidos();
    sincronizarNos();
    renderDetalhe();
    atualizarProgresso();
  } else if (d.mmAcao) {
    const palco = document.getElementById("mm-palco");
    const acao = d.mmAcao;
    if (acao === "expandir") {
      mmNos.forEach((n) => { if (n.f.length) mm.abertos.add(n.id); });
      relayout();
      mm.visAlvo = null;
      enquadrar([...calcularLayout().keys()]);
    } else if (acao === "recolher") {
      mm.abertos = new Set(["raiz"]);
      mm.sel = "raiz";
      relayout();
      enquadrar([...calcularLayout().keys()]);
      renderDetalhe();
    } else if (acao === "centralizar") enquadrar([...calcularLayout().keys()]);
    else if (acao === "mais") zoomEm(1.25, palco.clientWidth / 2, palco.clientHeight / 2);
    else if (acao === "menos") zoomEm(0.8, palco.clientWidth / 2, palco.clientHeight / 2);
    else if (acao === "lista") {
      mm.lista = !mm.lista;
      botao.setAttribute("aria-pressed", String(mm.lista));
      botao.textContent = mm.lista ? t("Ver como mapa") : t("Ver como lista");
      document.getElementById("mm-lista").hidden = !mm.lista;
      document.querySelector(".mm-layout").hidden = mm.lista;
      if (!mm.lista) enquadrar([...mm.alvo.keys()], false);
    }
  }
});

document.addEventListener("input", (event) => {
  if (event.target.id !== "mm-busca") return;
  const busca = normalizar(event.target.value);
  document.querySelectorAll(".mm-no.achado").forEach((el) => el.classList.remove("achado"));
  if (busca.length < 2) return;
  const achados = [...mmNos.values()].filter((n) => n.nivel > 0 && normalizar(`${n.r} ${n.t || ""} ${termoDoNo(n)?.termo || ""}`).includes(busca));
  if (!achados.length) return;
  // Quem tem a palavra no nome vem antes de quem só a cita na explicação.
  achados.sort((a, b) => Number(normalizar(b.r).includes(busca)) - Number(normalizar(a.r).includes(busca)));
  mm.abertos = new Set(["raiz"]);
  achados.forEach((n) => { for (let p = n.pai; p; p = p.pai) mm.abertos.add(p.id); });
  mm.sel = achados[0].id;
  relayout();
  mm.visAlvo = null;
  const ids = achados.map((n) => n.id);
  enquadrar(ids.length > 1 ? ids : [ids[0], ...(achados[0].pai ? [achados[0].pai.id] : [])]);
  requestAnimationFrame(() => ids.forEach((id) => document.querySelector(`.mm-no[data-mm="${CSS.escape(id)}"]`)?.classList.add("achado")));
  renderDetalhe();
});

let mmEstavaEstreito = mmEstreito();
window.addEventListener("resize", () => {
  if (!document.getElementById("mm-palco") || mm.lista) return;
  if (mmEstreito() !== mmEstavaEstreito) {
    mmEstavaEstreito = mmEstreito();
    relayout();
  }
  enquadrar([...mm.alvo.keys()], false);
});
