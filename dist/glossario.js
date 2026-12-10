// Glossário da Marina: busca, links automáticos nas explicações e página do glossário.
// As palavras ficam em dados/<idioma>/glossario.js.

// Ordem em que os grupos aparecem na página: do conceito à prática.
const ordemGrupos = [0, 1, 5, 6, 2, 3, 7, 4, 8];

// Uma expressão só com todas as formas, das mais longas para as mais curtas,
// para "data mart" ganhar de "mart" e "governança federada" ganhar de "governança".
const termoPorForma = new Map(glossario.flatMap((g) => g.formas.map((forma) => [forma, g])));
const formasGlossario = [...termoPorForma.keys()].sort((a, b) => b.length - a.length)
  .map((forma) => forma.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
const regexGlossario = new RegExp(`(?<![\\p{L}\\p{N}_])(${formasGlossario.join("|")})(?![\\p{L}\\p{N}_])`, "giu");

// Transforma em botão a primeira menção de cada termo. "usados" pode ser compartilhado entre
// vários trechos da mesma página, para a mesma palavra não ficar sublinhada em todo parágrafo.
// Só mexe no texto: o que está dentro de <tags> e de botões já existentes fica como está.
function comGlossario(texto, usados = new Set(), limite = 4) {
  let novos = 0;
  let dentroDeBotao = false;
  return String(texto).split(/(<[^>]+>)/).map((parte) => {
    if (parte.startsWith("<")) {
      if (/^<button\b/i.test(parte)) dentroDeBotao = true;
      if (/^<\/button>/i.test(parte)) dentroDeBotao = false;
      return parte;
    }
    if (dentroDeBotao) return parte;
    return parte.replace(regexGlossario, (achado) => {
      const termo = termoPorForma.get(achado.toLowerCase());
      if (!termo || usados.has(termo.id) || novos >= limite) return achado;
      usados.add(termo.id);
      novos += 1;
      return `<button type="button" class="termo" data-termo="${termo.id}" aria-label="${t("{palavra}: o que é {termo}?", { palavra: achado, termo: termo.termo })}">${achado}</button>`;
    });
  }).join("");
}

// Situação real no ambiente Microsoft: entrada → processamento → saída.
function cenarioMs(termo) {
  const c = termo.cenario;
  if (!c) return "";
  const usados = new Set([termo.id]);
  const passos = [["entrada", t("Entrada"), c.entrada], ["processamento", t("Processamento"), c.processamento], ["saida", t("Saída"), c.saida]];
  return `<div class="ms-cenario">
    <p class="ms-rotulo">${icon("route")} ${t("Na vida real, com Microsoft")}</p>
    <h4>${c.titulo}</h4>
    <ol class="ms-fluxo">${passos.map(([classe, nome, texto], i) => `<li class="ms-${classe}"><span class="ms-fase">${i + 1} · ${nome}</span><p>${comGlossario(texto, usados, 3)}</p></li>`).join("")}</ol>
    <p class="ms-ferramentas"><span class="sr-only">${t("Ferramentas usadas:")} </span>${c.ferramentas.map((f) => `<span>${f}</span>`).join("")}</p>
  </div>`;
}

function explicacaoTermo(termo, comCenario = true) {
  return `<p>${termo.simples}</p>
    ${termo.cidade ? `<p class="termo-cidade"><strong>${t("Na cidade:")}</strong> ${termo.cidade}</p>` : ""}
    ${termo.exemplo ? `<p class="termo-exemplo"><strong>${t("Exemplo:")}</strong> ${termo.exemplo}</p>` : ""}
    ${comCenario ? cenarioMs(termo) : ""}`;
}

function abrirTermo(id) {
  const termo = glossario.find((g) => g.id === id);
  if (!termo) return;
  openDialog(`${icon("bulb")} ${t("Glossário da Marina")}`, termo.termo, `${explicacaoTermo(termo)}<button type="button" class="text-button" data-go="glossario" data-ancora="g-${termo.id}">${icon("arrow")} ${t("Ver todas as palavras")}</button>`);
}

let glossarioSoCenarios = false;

function renderGlossario() {
  const comCenario = glossario.filter((g) => g.cenario).length;
  return `<section class="glossario">
    <div class="section-lead"><div class="eyebrow">${icon("bulb")} ${t("Glossário da Marina")}</div>
      <h1 tabindex="-1">${t("Palavras de dados, sem complicação")}<span class="title-dot">.</span></h1>
      <p>${t("{total} palavras explicadas em linguagem do dia a dia, ligadas a um lugar da cidade. {cenarios} delas trazem um cenário real no ambiente Microsoft, com entrada, processamento e saída. Nas explicações do site, as palavras sublinhadas também abrem a definição.", { total: glossario.length, cenarios: comCenario })}</p></div>
    <div class="glossario-ferramentas">
      <label class="glossario-busca">${icon("filter")}<span class="sr-only">${t("Buscar palavra")}</span><input type="search" id="glossario-busca" placeholder="${t("Buscar palavra… (ex.: pipeline, cancela, CI/CD)")}" autocomplete="off"></label>
      <button type="button" class="button quiet" data-glossario-cenarios aria-pressed="${glossarioSoCenarios}">${icon("route")} ${t("Só os cenários Microsoft")}</button>
    </div>
    <nav class="glossario-grupos" aria-label="${t("Grupos do glossário")}">${ordemGrupos.map((i) => `<button type="button" data-rolar="grupo-${i}">${gruposGlossario[i]}</button>`).join("")}</nav>
    <p class="glossario-vazio" id="glossario-vazio" hidden>${t("Nenhuma palavra encontrada. Tente outra grafia.")}</p>
    ${ordemGrupos.map((i) => `<section class="glossario-grupo" aria-labelledby="grupo-${i}">
      <h2 id="grupo-${i}">${gruposGlossario[i]}</h2>
      <div class="glossario-grade">${glossario.filter((g) => g.grupo === i).map((g) => `<article class="termo-card${g.cenario ? " com-cenario" : ""}" id="g-${g.id}" data-busca="${normalizar(`${g.termo} ${g.formas.join(" ")} ${g.simples} ${g.cidade || ""} ${g.exemplo || ""} ${g.cenario ? Object.values(g.cenario).flat().join(" ") : ""}`)}">
        <h3>${g.termo}</h3>${explicacaoTermo(g)}</article>`).join("")}</div>
    </section>`).join("")}
  </section>`;
}

function filtrarGlossario(valor = document.getElementById("glossario-busca")?.value || "") {
  const busca = normalizar(valor);
  let visiveis = 0;
  document.querySelectorAll(".termo-card").forEach((card) => {
    const mostra = (!busca || card.dataset.busca.includes(busca)) && (!glossarioSoCenarios || card.classList.contains("com-cenario"));
    card.hidden = !mostra;
    if (mostra) visiveis += 1;
  });
  document.querySelectorAll(".glossario-grupo").forEach((grupo) => {
    grupo.hidden = !grupo.querySelector(".termo-card:not([hidden])");
  });
  document.getElementById("glossario-vazio").hidden = visiveis > 0;
}

document.addEventListener("input", (event) => {
  if (event.target.id === "glossario-busca") filtrarGlossario(event.target.value);
});

document.addEventListener("click", (event) => {
  const botao = event.target.closest("button");
  if (!botao) return;
  if (botao.dataset.rolar) {
    document.getElementById(botao.dataset.rolar)?.scrollIntoView({ behavior: "smooth", block: "start" });
  } else if ("glossarioCenarios" in botao.dataset) {
    glossarioSoCenarios = !glossarioSoCenarios;
    botao.setAttribute("aria-pressed", String(glossarioSoCenarios));
    filtrarGlossario();
  }
});
