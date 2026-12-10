// Motor dos exercícios práticos dos cenários: níveis, embaralhamento, arrastar e soltar e correção.
// Usa icon(), shuffle() e cenarios definidos nos outros scripts (chamados só depois do carregamento).

const niveis = {
  1: { nome: t("Iniciante"), tentativas: 2, dica: "livre", maxOpcoes: 3, pontos: 10,
       regra: t("Dicas grátis, 2 tentativas e o que estiver errado fica marcado em vermelho.") },
  2: { nome: t("Intermediário"), tentativas: 2, dica: "paga", maxOpcoes: 4, pontos: 20,
       regra: t("A dica custa metade dos pontos. No erro, você só descobre quantos itens errou.") },
  3: { nome: t("Avançado"), tentativas: 1, dica: "nenhuma", maxOpcoes: 99, pontos: 30,
       regra: t("Sem dica, uma única tentativa e todas as alternativas na tela.") }
};

const tiposExercicio = {
  escolha: [t("Escolha a correta"), t("Toque na alternativa certa e depois em Verificar."), "check"],
  incorreta: [t("Encontre a incorreta"), t("Toque na afirmação errada e depois em Verificar."), "filter"],
  multipla: [t("Marque todas as certas"), t("Pode haver mais de uma alternativa certa."), "table"],
  vf: [t("Verdadeiro ou falso"), t("Responda cada afirmação."), "check"],
  ordenar: [t("Arraste para ordenar"), t("Arraste pelos pontinhos ou use as setas ↑ ↓."), "route"],
  classificar: [t("Arraste e solte"), t("Arraste os cartões ou toque num cartão e depois no grupo certo."), "shop"],
  associar: [t("Ligue os pares"), t("Arraste cada definição até o termo, ou toque nela e depois no termo."), "route"],
  lacunas: [t("Complete a frase"), t("Arraste as palavras para as lacunas, ou toque na palavra e depois na lacuna."), "chat"],
  tabela: [t("Detetive de dados"), t("Toque nas linhas para marcar. Toque de novo para desmarcar."), "table"]
};

const META_NIVEL = 70;
const TREINO_KEY = "cidade-dos-dados-treino-v1";
const RODADA_MISTA = 8;
let treino = null;
let progresso = lerProgresso();
let arrasto = null;
let ignorarClique = false;

function lerProgresso() {
  try {
    const salvo = JSON.parse(localStorage.getItem(TREINO_KEY));
    if (salvo && typeof salvo === "object") return salvo;
  } catch {}
  return {};
}

function salvarProgresso() {
  try { localStorage.setItem(TREINO_KEY, JSON.stringify(progresso)); } catch {}
}

const melhorNota = (origem, nivel) => progresso[origem]?.[nivel] ?? null;
const niveisConcluidos = (origem) => [1, 2, 3].filter((n) => (melhorNota(origem, n) ?? 0) >= META_NIVEL).length;

function nivelLiberado(origem, nivel) {
  if (nivel === 1 || origem === "misto" || progresso[origem]?.liberado) return true;
  return (melhorNota(origem, nivel - 1) ?? 0) >= META_NIVEL;
}

function exerciciosDoNivel(origem, nivel) {
  const casos = origem === "misto" ? cenarios.map((c) => c.id) : [origem];
  return casos.flatMap((caso) => (exercicios[caso] || [])
    .map((ex, idx) => ({ caso, idx, ex }))
    .filter((item) => item.ex.nivel === nivel)
    .map(({ caso, idx }) => ({ caso, idx })));
}

// ---------- Rodada ----------

function iniciarTreino(origem, nivel) {
  let fila = shuffle(exerciciosDoNivel(origem, nivel));
  if (origem === "misto") fila = fila.slice(0, RODADA_MISTA);
  treino = { origem, nivel, fila, pos: 0, pontos: 0, acertos: 0, maximo: fila.length * niveis[nivel].pontos };
  prepararAtual();
}

function prepararAtual() {
  const item = treino.fila[treino.pos];
  if (!item) { treino.atual = null; return; }
  const ex = exercicios[item.caso][item.idx];
  treino.atual = { ex, caso: item.caso, tentativas: 0, dica: false, fim: false, modelo: montarModelo(ex, treino.nivel) };
}

const indices = (n) => Array.from({ length: n }, (_, i) => i);

function embaralharDiferente(n) {
  let ordem = shuffle(indices(n));
  for (let i = 0; n > 1 && i < 10 && ordem.every((v, j) => v === j); i += 1) ordem = shuffle(indices(n));
  return ordem;
}

function montarModelo(ex, nivel) {
  switch (ex.tipo) {
    case "escolha":
    case "incorreta": {
      const erradas = shuffle(indices(ex.opcoes.length).slice(1)).slice(0, niveis[nivel].maxOpcoes - 1);
      return { ordem: shuffle([0, ...erradas]) };
    }
    case "multipla": return { ordem: shuffle(indices(ex.opcoes.length)) };
    case "vf": return { ordem: shuffle(indices(ex.afirmacoes.length)) };
    case "ordenar": return { ordem: embaralharDiferente(ex.itens.length) };
    case "classificar": return { ordem: shuffle(indices(ex.itens.length)) };
    case "associar": return { ordem: shuffle(indices(ex.pares.length)), grupos: shuffle(indices(ex.pares.length)) };
    case "lacunas": return { banco: shuffle([...ex.respostas, ...(ex.extras || [])]) };
    default: return {};
  }
}

// ---------- Telas ----------

function trainerBox(origem) {
  return `<section id="trainer" class="trainer" data-origem="${origem}" aria-labelledby="trainer-title">${renderTrainer(origem)}</section>`;
}

function renderTrainer(origem) {
  if (!treino || treino.origem !== origem) return renderNiveis(origem);
  if (treino.pos >= treino.fila.length) return renderResultadoTreino();
  return renderExercicio();
}

function renderNiveis(origem) {
  const misto = origem === "misto";
  const tudoLiberado = [2, 3].every((n) => nivelLiberado(origem, n));
  return `<div class="trainer-head">${colorIcon("flag", "gold")}<div>
      <h2 id="trainer-title" tabindex="-1">${misto ? t("Escolha o nível do desafio") : t("Treino prático")}</h2>
      <p>${misto ? t("{n} exercícios sorteados de todos os cenários, em ordem diferente a cada rodada.", { n: RODADA_MISTA }) : t("Exercícios sobre este caso, embaralhados a cada rodada. Faça {meta}% num nível para liberar o próximo.", { meta: META_NIVEL })}</p>
    </div></div>
    <div class="level-list">${[1, 2, 3].map((n) => {
      const nv = niveis[n];
      const liberado = nivelLiberado(origem, n);
      const nota = melhorNota(origem, n);
      const total = misto ? RODADA_MISTA : exerciciosDoNivel(origem, n).length;
      const estado = nota !== null ? t("Melhor resultado: {nota}%", { nota }) + (nota >= META_NIVEL ? " ✓" : "") : liberado ? t("Ainda não jogado") : t("Bloqueado: faça {meta}% no nível {n}", { meta: META_NIVEL, n: n - 1 });
      return `<button type="button" class="level-card" data-train-level="${n}" ${liberado ? "" : "disabled"}>
        <span class="level-badge level-${n}">${liberado ? `${t("Nível")}<br>${n}` : icon("lock")}</span>
        <strong>${nv.nome}</strong>
        <small>${nv.regra}</small>
        <span class="level-meta">${t("{total} exercícios · {pontos} pontos cada", { total, pontos: nv.pontos })} · ${estado}</span>
      </button>`;
    }).join("")}</div>
    ${!misto && !tudoLiberado ? `<button type="button" class="text-button" data-train-unlock>${t("Já conheço o assunto: liberar todos os níveis")}</button>` : ""}`;
}

function renderExercicio() {
  const { ex, caso, modelo } = treino.atual;
  const nv = niveis[treino.nivel];
  const [rotulo, instrucao, simbolo] = tiposExercicio[ex.tipo];
  const nomeCaso = treino.origem === "misto" ? `<span class="ex-case">${t("Cenário:")} ${cenarios.find((c) => c.id === caso).titulo}</span>` : "";
  const podeDica = ex.dica && nv.dica !== "nenhuma";
  return `<div class="trainer-progress">
      <span class="level-pill level-${treino.nivel}">${t("Nível")} ${treino.nivel} · ${nv.nome}</span>
      <span>${t("Exercício {n} de {total}", { n: treino.pos + 1, total: treino.fila.length })}</span>
      <progress max="${treino.fila.length}" value="${treino.pos}" aria-label="${t("Exercícios concluídos")}"></progress>
      <span class="score" aria-label="${t("Pontuação")}">${treino.pontos} ${t("pts")}</span>
    </div>
    <div class="exercise ex-${ex.tipo}">
      <div class="ex-kind">${icon(simbolo)} ${rotulo}</div>${nomeCaso}
      <h3 id="trainer-title" tabindex="-1">${ex.pergunta}</h3>
      <p class="ex-instruction">${instrucao}</p>
      <div class="ex-body">${corpoExercicio(ex, modelo)}</div>
      <div class="ex-hint" hidden></div>
      <div class="ex-feedback" aria-live="polite"></div>
      <div class="ex-actions">
        ${podeDica ? `<button type="button" class="button quiet" data-train-hint>${icon("bulb")}${nv.dica === "paga" ? t("Ver dica (−50% dos pontos)") : t("Ver dica")}</button>` : ""}
        <button type="button" class="button primary" data-train-check>${t("Verificar")}</button>
        <span class="ex-tries">${textoTentativas(nv.tentativas)}</span>
      </div>
    </div>
    <button type="button" class="text-button" data-train-menu>${t("Sair e escolher outro nível")}</button>`;
}

const textoTentativas = (n) => n === 1 ? t("1 tentativa") : t("{n} tentativas", { n });

const chip = (texto, alvo) => `<button type="button" class="chip" data-chip data-alvo="${alvo}" aria-pressed="false">${texto}</button>`;

function bancoCartoes(conteudo, rotulo = t("Cartões")) {
  return `<div class="drop-zone chip-bank" data-zone="bank" tabindex="0" role="button" aria-label="${t("Devolver cartão para {lugar}", { lugar: rotulo.toLowerCase() })}"><span class="zone-label">${rotulo}</span><div class="zone-items">${conteudo}</div></div>`;
}

function corpoExercicio(ex, modelo) {
  switch (ex.tipo) {
    case "escolha":
    case "incorreta":
      return `${ex.tipo === "incorreta" ? `<p class="ex-warning">${icon("info")} ${t("Atenção: procure a afirmação INCORRETA.")}</p>` : ""}
        <div class="ex-options" role="group" aria-label="${t("Alternativas")}">${modelo.ordem.map((o, i) => `<button type="button" class="ex-option" data-ex-option="${o}" aria-pressed="false"><span class="ex-letter">${"ABCDEF"[i]}</span><span>${ex.opcoes[o]}</span></button>`).join("")}</div>`;
    case "multipla":
      return `<div class="ex-options" role="group" aria-label="${t("Alternativas")}">${modelo.ordem.map((o) => `<button type="button" class="ex-option ex-multi" data-ex-multi="${o}" aria-pressed="false"><span class="ex-box" aria-hidden="true"></span><span>${ex.opcoes[o][0]}</span></button>`).join("")}</div>`;
    case "vf":
      return `<div class="ex-vf">${modelo.ordem.map((o) => `<div class="vf-row" data-vf-row="${o}"><p>${ex.afirmacoes[o][0]}</p>
        <div class="vf-buttons" role="group" aria-label="${t("Sua resposta")}"><button type="button" data-vf="v" aria-pressed="false">${t("Verdadeiro")}</button><button type="button" data-vf="f" aria-pressed="false">${t("Falso")}</button></div></div>`).join("")}</div>`;
    case "ordenar":
      return `<ol class="sortable">${modelo.ordem.map((o) => `<li class="sort-item" data-item="${o}">
        <span class="grip" title="${t("Arraste para mover")}">${icon("grip")}</span><span class="sort-text">${ex.itens[o]}</span>
        <span class="sort-moves"><button type="button" data-move="-1" aria-label="${t("Mover para cima:")} ${ex.itens[o]}">↑</button><button type="button" data-move="1" aria-label="${t("Mover para baixo:")} ${ex.itens[o]}">↓</button></span></li>`).join("")}</ol>`;
    case "classificar":
      return `${bancoCartoes(modelo.ordem.map((o) => chip(ex.itens[o][0], ex.itens[o][1])).join(""))}
        <div class="zones">${ex.grupos.map((g, i) => `<div class="drop-zone group-zone" data-zone="${i}" tabindex="0" role="button" aria-label="${t("Colocar em {grupo}", { grupo: g })}"><strong>${g}</strong><div class="zone-items"></div></div>`).join("")}</div>`;
    case "associar":
      return `${bancoCartoes(modelo.ordem.map((o) => chip(ex.pares[o][1], o)).join(""), t("Definições"))}
        <div class="zones pairs">${modelo.grupos.map((g) => `<div class="drop-zone group-zone" data-zone="${g}" data-cap="1" tabindex="0" role="button" aria-label="${t("Ligar a {termo}", { termo: ex.pares[g][0] })}"><strong>${ex.pares[g][0]}</strong><div class="zone-items"></div></div>`).join("")}</div>`;
    case "lacunas": {
      const partes = ex.texto.split("___");
      return `<p class="cloze">${partes.map((parte, i) => parte + (i < partes.length - 1 ? `<span class="drop-zone blank" data-zone="${i}" data-cap="1" tabindex="0" role="button" aria-label="${t("Lacuna {n}", { n: i + 1 })}"><span class="zone-items"></span></span>` : "")).join("")}</p>
        ${bancoCartoes(modelo.banco.map((w) => chip(w, ex.respostas.indexOf(w))).join(""), t("Palavras"))}`;
    }
    case "tabela":
      return `<div class="table-wrap"><table class="data-table"><thead><tr><th scope="col"><span class="sr-only">${t("Marcar")}</span></th>${ex.colunas.map((c) => `<th scope="col">${c}</th>`).join("")}</tr></thead>
        <tbody>${ex.linhas.map((linha, i) => `<tr data-linha="${i}"><td><button type="button" class="row-toggle" data-row="${i}" aria-pressed="false" aria-label="${t("Marcar linha {linha}", { linha: linha[0] })}"></button></td>${linha.map((c) => `<td>${c || `<em class='empty'>${t("vazio")}</em>`}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
    default:
      return "";
  }
}

function renderResultadoTreino() {
  const { origem, nivel, pontos, maximo, acertos, fila } = treino;
  const pct = maximo ? Math.round((pontos / maximo) * 100) : 0;
  const passou = pct >= META_NIVEL;
  const proximo = nivel < 3 && nivelLiberado(origem, nivel + 1);
  const mensagem = passou
    ? (nivel < 3 ? t("Você liberou o nível {n}: {nome}.", { n: nivel + 1, nome: niveis[nivel + 1].nome }) : t("Você chegou ao nível avançado deste conteúdo. Experimente outro cenário ou o desafio misto!"))
    : t("Com {meta}% você libera o próximo nível. Jogue de novo: os exercícios e as alternativas mudam de ordem.", { meta: META_NIVEL });
  return `<div class="trainer-head">${colorIcon(passou ? "check" : "bulb", passou ? "mint" : "gold")}<div>
      <h2 id="trainer-title" tabindex="-1">${t("Nível {n} concluído: {pct}%", { n: nivel, pct })}</h2>
      <p>${t("{acertos} de {total} exercícios certos · {pontos} de {maximo} pontos.", { acertos, total: fila.length, pontos, maximo })}</p>
    </div></div>
    <p class="result-message ${passou ? "good" : ""}">${mensagem}</p>
    <div class="quiz-actions">
      ${passou && proximo ? `<button type="button" class="button primary" data-train-level="${nivel + 1}">${t("Ir para o nível {n}", { n: nivel + 1 })}</button>` : ""}
      <button type="button" class="button ${passou && proximo ? "secondary" : "primary"}" data-train-level="${nivel}">${t("Jogar de novo")}</button>
      <button type="button" class="button secondary" data-train-menu>${t("Escolher nível")}</button>
    </div>`;
}

function refreshTrainer() {
  const box = document.querySelector("#trainer");
  if (!box) return;
  box.innerHTML = renderTrainer(box.dataset.origem);
  box.querySelector("#trainer-title")?.focus({ preventScroll: true });
  const topo = box.getBoundingClientRect().top;
  if (topo < 0 || topo > window.innerHeight * 0.6) box.scrollIntoView({ block: "start" });
}

// ---------- Correção ----------

const pressionado = (el) => el.getAttribute("aria-pressed") === "true";

function avaliar(ex, raiz) {
  const todos = (s) => [...raiz.querySelectorAll(s)];
  switch (ex.tipo) {
    case "escolha":
    case "incorreta": {
      const escolhida = todos("[data-ex-option]").find(pressionado);
      if (!escolhida) return { incompleto: t("Escolha uma alternativa antes de verificar.") };
      const ok = escolhida.dataset.exOption === "0";
      return { ok, erros: ok ? 0 : 1, marcas: ok ? [] : [escolhida] };
    }
    case "multipla": {
      const botoes = todos("[data-ex-multi]");
      if (!botoes.some(pressionado)) return { incompleto: t("Marque pelo menos uma alternativa.") };
      const erradas = botoes.filter((b) => pressionado(b) !== ex.opcoes[Number(b.dataset.exMulti)][1]);
      return { ok: !erradas.length, erros: erradas.length, marcas: erradas.filter(pressionado) };
    }
    case "vf": {
      const linhas = todos("[data-vf-row]");
      if (linhas.some((l) => !l.querySelector('[aria-pressed="true"]'))) return { incompleto: t("Responda todas as afirmações.") };
      const erradas = linhas.filter((l) => (l.querySelector('[aria-pressed="true"]').dataset.vf === "v") !== ex.afirmacoes[Number(l.dataset.vfRow)][1]);
      return { ok: !erradas.length, erros: erradas.length, marcas: erradas };
    }
    case "ordenar": {
      const erradas = todos("[data-item]").filter((li, i) => Number(li.dataset.item) !== i);
      return { ok: !erradas.length, erros: erradas.length, marcas: erradas };
    }
    case "classificar":
    case "associar":
    case "lacunas": {
      if (ex.tipo === "lacunas" ? todos(".blank").some((b) => !b.querySelector("[data-chip]")) : raiz.querySelector('[data-zone="bank"] [data-chip]')) {
        return { incompleto: ex.tipo === "lacunas" ? t("Preencha todas as lacunas.") : t("Ainda há cartões sem lugar.") };
      }
      const colocados = todos("[data-chip]").filter((c) => c.closest("[data-zone]").dataset.zone !== "bank");
      const erradas = colocados.filter((c) => c.closest("[data-zone]").dataset.zone !== c.dataset.alvo);
      return { ok: !erradas.length, erros: erradas.length, marcas: erradas };
    }
    case "tabela": {
      const marcadas = new Set(todos(".row-toggle").filter(pressionado).map((b) => Number(b.dataset.row)));
      const esperadas = new Set(ex.marcar.flat());
      let erros = 0;
      ex.marcar.forEach((regra) => {
        if (Array.isArray(regra)) { if (regra.filter((i) => marcadas.has(i)).length !== 1) erros += 1; }
        else if (!marcadas.has(regra)) erros += 1;
      });
      const indevidas = [...marcadas].filter((i) => !esperadas.has(i));
      erros += indevidas.length;
      return { ok: erros === 0, erros, marcas: indevidas.map((i) => raiz.querySelector(`[data-linha="${i}"]`)) };
    }
    default:
      return { ok: false, erros: 1, marcas: [] };
  }
}

function limparMarcas(raiz) {
  raiz.querySelectorAll(".wrong").forEach((el) => el.classList.remove("wrong"));
}

function verificarExercicio() {
  const at = treino?.atual;
  const raiz = document.querySelector(".exercise");
  if (!at || at.fim || !raiz) return;
  limparMarcas(raiz);
  const resultado = avaliar(at.ex, raiz);
  const caixa = raiz.querySelector(".ex-feedback");
  if (resultado.incompleto) {
    caixa.innerHTML = `<p class="ex-msg">${resultado.incompleto}</p>`;
    return;
  }
  at.tentativas += 1;
  const nv = niveis[treino.nivel];
  if (resultado.ok) return finalizarExercicio(true);
  if (at.tentativas < nv.tentativas) {
    const itens = resultado.erros === 1 ? t("1 item não está certo") : t("{n} itens não estão certos", { n: resultado.erros });
    if (treino.nivel === 1) {
      resultado.marcas.forEach((el) => el.classList.add("wrong"));
      caixa.innerHTML = `<p class="ex-msg">${t("Quase! {itens}.", { itens })}${resultado.marcas.length ? " " + t("O que está em vermelho precisa mudar.") : ""} ${t("Tente de novo — vale metade dos pontos.")}</p>`;
    } else {
      caixa.innerHTML = `<p class="ex-msg">${t("Ainda não: {itens}. Você tem mais uma tentativa, valendo metade dos pontos.", { itens })}</p>`;
    }
    raiz.querySelector(".ex-tries").textContent = t("{tentativas} restante", { tentativas: textoTentativas(nv.tentativas - at.tentativas) });
    return;
  }
  finalizarExercicio(false);
}

function finalizarExercicio(acertou) {
  const at = treino.atual;
  const nv = niveis[treino.nivel];
  const raiz = document.querySelector(".exercise");
  at.fim = true;
  let ganho = 0;
  if (acertou) {
    ganho = nv.pontos * (at.tentativas > 1 ? 0.5 : 1) * (at.dica && nv.dica === "paga" ? 0.5 : 1);
    treino.acertos += 1;
  }
  treino.pontos += ganho;
  raiz.classList.add("locked");
  limparMarcas(raiz);
  mostrarGabarito(at.ex, raiz);
  const ultimo = treino.pos + 1 >= treino.fila.length;
  raiz.querySelector(".ex-feedback").innerHTML = `<div class="answer-feedback ${acertou ? "good" : "review"}">
      <strong>${acertou ? t("Muito bem! +{n} pontos", { n: ganho }) : t("Não foi dessa vez. Veja a resposta certa:")}</strong>
      <p>${comGlossario(at.ex.explicacao)}</p>${textoGabarito(at.ex)}</div>`;
  raiz.querySelector(".ex-actions").innerHTML = `<button type="button" class="button primary" data-train-next>${ultimo ? t("Ver resultado") : t("Próximo exercício")}</button>`;
  document.querySelector(".trainer .score").textContent = `${treino.pontos} ${t("pts")}`;
  raiz.querySelector("[data-train-next]").focus({ preventScroll: true });
}

function mostrarGabarito(ex, raiz) {
  const todos = (s) => [...raiz.querySelectorAll(s)];
  switch (ex.tipo) {
    case "escolha":
    case "incorreta":
      todos("[data-ex-option]").forEach((b) => {
        if (b.dataset.exOption === "0") b.classList.add("correct");
        else if (pressionado(b)) b.classList.add("incorrect");
      });
      break;
    case "multipla":
      todos("[data-ex-multi]").forEach((b) => {
        const certa = ex.opcoes[Number(b.dataset.exMulti)][1];
        if (certa) b.classList.add("correct");
        else if (pressionado(b)) b.classList.add("incorrect");
      });
      break;
    case "vf":
      todos("[data-vf-row]").forEach((linha) => {
        const certo = ex.afirmacoes[Number(linha.dataset.vfRow)][1] ? "v" : "f";
        const escolhido = linha.querySelector('[aria-pressed="true"]')?.dataset.vf;
        linha.classList.add(escolhido === certo ? "correct" : "incorrect");
        linha.querySelector(`[data-vf="${certo}"]`).classList.add("answer");
      });
      break;
    case "ordenar":
      todos("[data-item]").forEach((li, i) => li.classList.add(Number(li.dataset.item) === i ? "correct" : "incorrect"));
      break;
    case "tabela": {
      const esperadas = new Set(ex.marcar.flat());
      todos("[data-linha]").forEach((tr) => {
        const i = Number(tr.dataset.linha);
        const marcada = pressionado(tr.querySelector(".row-toggle"));
        if (esperadas.has(i)) tr.classList.add("should");
        else if (marcada) tr.classList.add("incorrect");
      });
      break;
    }
    default:
      todos("[data-chip]").forEach((c) => {
        const zona = c.closest("[data-zone]").dataset.zone;
        if (zona !== "bank") c.classList.add(zona === c.dataset.alvo ? "correct" : "incorrect");
      });
  }
}

function textoGabarito(ex) {
  switch (ex.tipo) {
    case "ordenar":
      return `<p class="gabarito-title">${t("Ordem correta")}</p><ol class="gabarito">${ex.itens.map((i) => `<li>${i}</li>`).join("")}</ol>`;
    case "classificar":
      return `<ul class="gabarito">${ex.grupos.map((g, gi) => `<li><strong>${g}:</strong> ${ex.itens.filter(([, alvo]) => alvo === gi).map(([t]) => t).join("; ")}</li>`).join("")}</ul>`;
    case "associar":
      return `<ul class="gabarito">${ex.pares.map(([a, b]) => `<li><strong>${a}</strong> → ${b}</li>`).join("")}</ul>`;
    case "lacunas": {
      const partes = ex.texto.split("___");
      return `<p class="gabarito-cloze">${partes.map((p, i) => p + (i < ex.respostas.length ? `<mark>${ex.respostas[i]}</mark>` : "")).join("")}</p>`;
    }
    case "tabela":
      return `<p class="gabarito-note">${t("Linhas em amarelo: as que deviam ser marcadas.")}${ex.marcar.some(Array.isArray) ? " " + t("Em linhas repetidas, basta marcar uma das cópias.") : ""}</p>`;
    default:
      return "";
  }
}

function avancarTreino() {
  treino.pos += 1;
  if (treino.pos >= treino.fila.length) {
    const pct = treino.maximo ? Math.round((treino.pontos / treino.maximo) * 100) : 0;
    const anterior = progresso[treino.origem] || {};
    progresso[treino.origem] = { ...anterior, [treino.nivel]: Math.max(anterior[treino.nivel] ?? 0, pct) };
    salvarProgresso();
  } else {
    prepararAtual();
  }
  refreshTrainer();
}

// ---------- Interação: tocar ----------

function desselecionar(raiz) {
  raiz.querySelectorAll('[data-chip][aria-pressed="true"]').forEach((c) => c.setAttribute("aria-pressed", "false"));
  raiz.classList.remove("picking");
}

function colocarChip(cartao, zona) {
  const raiz = zona.closest(".exercise");
  const destino = zona.querySelector(".zone-items") || zona;
  if (zona.dataset.cap && zona.dataset.zone !== "bank") {
    const banco = raiz.querySelector('[data-zone="bank"] .zone-items');
    [...destino.querySelectorAll("[data-chip]")].filter((c) => c !== cartao).forEach((c) => banco.append(c));
  }
  destino.append(cartao);
  desselecionar(raiz);
  limparMarcas(raiz);
  raiz.querySelector(".ex-feedback").innerHTML = "";
}

function moverItem(li, passo) {
  const lista = li.parentElement;
  if (passo < 0 && li.previousElementSibling) lista.insertBefore(li, li.previousElementSibling);
  if (passo > 0 && li.nextElementSibling) lista.insertBefore(li.nextElementSibling, li);
  limparMarcas(li.closest(".exercise"));
}

document.addEventListener("click", (event) => {
  if (ignorarClique) {
    event.stopImmediatePropagation();
    event.preventDefault();
    return;
  }
  const alvo = event.target;
  const raiz = alvo.closest(".exercise");
  const bloqueado = raiz?.classList.contains("locked");
  const box = alvo.closest("#trainer");

  if (raiz && !bloqueado) {
    const cartao = alvo.closest("[data-chip]");
    if (cartao) {
      const jaEscolhido = pressionado(cartao);
      desselecionar(raiz);
      if (!jaEscolhido) {
        cartao.setAttribute("aria-pressed", "true");
        raiz.classList.add("picking");
        raiz.querySelector(".ex-feedback").innerHTML = `<p class="ex-msg info">${t("Agora toque no lugar onde esse cartão deve ficar.")}</p>`;
      }
      return;
    }
    const zona = alvo.closest("[data-zone]");
    if (zona) {
      const escolhido = raiz.querySelector('[data-chip][aria-pressed="true"]');
      if (escolhido) colocarChip(escolhido, zona);
      return;
    }
    const opcao = alvo.closest("[data-ex-option]");
    if (opcao) {
      raiz.querySelectorAll("[data-ex-option]").forEach((b) => b.setAttribute("aria-pressed", String(b === opcao)));
      limparMarcas(raiz);
      return;
    }
    const multi = alvo.closest("[data-ex-multi]");
    if (multi) {
      multi.setAttribute("aria-pressed", String(!pressionado(multi)));
      limparMarcas(raiz);
      return;
    }
    const vf = alvo.closest("[data-vf]");
    if (vf) {
      vf.parentElement.querySelectorAll("[data-vf]").forEach((b) => b.setAttribute("aria-pressed", String(b === vf)));
      vf.closest("[data-vf-row]").classList.remove("wrong");
      return;
    }
    const mover = alvo.closest("[data-move]");
    if (mover) {
      moverItem(mover.closest("[data-item]"), Number(mover.dataset.move));
      mover.focus();
      return;
    }
    const linha = alvo.closest("tr[data-linha]");
    if (linha) {
      const botao = linha.querySelector(".row-toggle");
      botao.setAttribute("aria-pressed", String(!pressionado(botao)));
      linha.classList.remove("wrong");
      return;
    }
  }

  if (!box) return;
  const botao = alvo.closest("button");
  if (!botao) return;
  const d = botao.dataset;
  if (d.trainLevel) {
    iniciarTreino(box.dataset.origem, Number(d.trainLevel));
    refreshTrainer();
  } else if ("trainCheck" in d) {
    verificarExercicio();
  } else if ("trainHint" in d) {
    const at = treino.atual;
    at.dica = true;
    const caixa = raiz.querySelector(".ex-hint");
    caixa.innerHTML = `${icon("bulb")}<p><strong>${t("Dica:")}</strong> ${at.ex.dica}</p>`;
    caixa.hidden = false;
    botao.remove();
  } else if ("trainNext" in d) {
    avancarTreino();
  } else if ("trainMenu" in d) {
    treino = null;
    refreshTrainer();
  } else if ("trainUnlock" in d) {
    const origem = box.dataset.origem;
    progresso[origem] = { ...(progresso[origem] || {}), liberado: true };
    salvarProgresso();
    refreshTrainer();
  }
}, true);

document.addEventListener("keydown", (event) => {
  const zona = event.target.closest?.("[data-zone]");
  if (zona && (event.key === "Enter" || event.key === " ") && event.target === zona) {
    event.preventDefault();
    zona.click();
  }
});

// ---------- Interação: arrastar (mouse, caneta e toque) ----------

function zonaNoPonto(x, y) {
  const zona = document.elementFromPoint(x, y)?.closest("[data-zone]");
  return zona && zona.closest(".exercise") === arrasto.el.closest(".exercise") ? zona : null;
}

document.addEventListener("pointerdown", (event) => {
  if (event.button !== 0) return;
  const cartao = event.target.closest("[data-chip]");
  const alca = event.target.closest(".grip");
  const el = cartao || alca?.closest("[data-item]");
  if (!el || el.closest(".locked")) return;
  arrasto = { el, tipo: cartao ? "chip" : "item", x: event.clientX, y: event.clientY, ativo: false, id: event.pointerId };
});

document.addEventListener("pointermove", (event) => {
  if (!arrasto || event.pointerId !== arrasto.id) return;
  if (!arrasto.ativo) {
    if (Math.hypot(event.clientX - arrasto.x, event.clientY - arrasto.y) < 6) return;
    arrasto.ativo = true;
    arrasto.el.classList.add("dragging");
    if (arrasto.tipo === "chip") {
      const caixa = arrasto.el.getBoundingClientRect();
      const fantasma = arrasto.el.cloneNode(true);
      fantasma.className = "chip ghost";
      fantasma.removeAttribute("data-chip");
      fantasma.style.width = `${caixa.width}px`;
      document.body.append(fantasma);
      Object.assign(arrasto, { fantasma, dx: arrasto.x - caixa.left, dy: arrasto.y - caixa.top });
    }
  }
  event.preventDefault();
  if (arrasto.tipo === "chip") {
    arrasto.fantasma.style.transform = `translate(${event.clientX - arrasto.dx}px, ${event.clientY - arrasto.dy}px)`;
    document.querySelectorAll(".drop-zone.over").forEach((z) => z.classList.remove("over"));
    zonaNoPonto(event.clientX, event.clientY)?.classList.add("over");
  } else {
    const sob = document.elementFromPoint(event.clientX, event.clientY)?.closest("[data-item]");
    if (sob && sob !== arrasto.el && sob.parentElement === arrasto.el.parentElement) {
      const caixa = sob.getBoundingClientRect();
      sob.parentElement.insertBefore(arrasto.el, event.clientY < caixa.top + caixa.height / 2 ? sob : sob.nextSibling);
    }
  }
}, { passive: false });

function terminarArrasto(event) {
  if (!arrasto || event.pointerId !== arrasto.id) return;
  if (arrasto.ativo) {
    ignorarClique = true;
    setTimeout(() => { ignorarClique = false; }, 0);
    arrasto.el.classList.remove("dragging");
    if (arrasto.tipo === "chip") {
      const zona = event.type === "pointerup" ? zonaNoPonto(event.clientX, event.clientY) : null;
      arrasto.fantasma.remove();
      document.querySelectorAll(".drop-zone.over").forEach((z) => z.classList.remove("over"));
      if (zona) colocarChip(arrasto.el, zona);
    } else {
      limparMarcas(arrasto.el.closest(".exercise"));
    }
  }
  arrasto = null;
}

document.addEventListener("pointerup", terminarArrasto);
document.addEventListener("pointercancel", terminarArrasto);
