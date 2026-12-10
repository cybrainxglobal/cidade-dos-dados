// Missões da Marina: um mini-jogo por parada do passeio.
// Cada missão concluída guarda uma pista no caderno e rende até 3 estrelas (menos erros, mais estrelas).
// O mistério: o painel da Dona Lu contou 12 pedidos, mas o Financeiro confirmou só 9.
// A resposta: 12 fichas − 2 cópias (reenvio de #202 e #207) − 1 estorno (#205) = 9 vendas.

const PISTAS_KEY = "cidade-dos-dados-pistas-v1";
const pistas = lerPistas();
const missao = { id: null, s: null };

function lerPistas() {
  try {
    const salvo = JSON.parse(localStorage.getItem(PISTAS_KEY));
    if (salvo && typeof salvo === "object") {
      return Object.fromEntries(Object.entries(salvo).filter(([id, n]) => paradas.some((p) => p.id === id) && [1, 2, 3].includes(n)));
    }
  } catch {}
  return {};
}

function salvarPistas() {
  try { localStorage.setItem(PISTAS_KEY, JSON.stringify(pistas)); } catch {}
}

const paradasComPista = () => paradas.filter((p) => missoes[p.id]?.pista);
const totalPistas = () => paradasComPista().filter((p) => pistas[p.id]).length;
const proximaParada = () => paradasComPista().find((p) => !pistas[p.id])?.id || "resumo";

const estrelas = (n) => n ? `<span class="estrelas" role="img" aria-label="${t("{n} de 3 estrelas", { n })}">${"★".repeat(n)}${"☆".repeat(3 - n)}</span>` : "";

// ---------- Pequenos componentes ----------

const opcao = (acao, valor, conteudo, extra = "") => `<button type="button" class="m-opcao ${extra}" data-m="${acao}" data-v="${valor}">${conteudo}</button>`;
const passo = (atual, total, rotulo) => `<div class="m-passos" aria-label="${t("Etapa {n} de {total}", { n: atual, total })}">${Array.from({ length: total }, (_, i) => `<i class="${i < atual ? "on" : ""}"></i>`).join("")}<span>${rotulo}</span></div>`;
const persona = (quem, texto, contagem = "") => `<div class="m-pedido"><span class="m-quem">${quem}</span><p>“${texto}”</p>${contagem ? `<small>${contagem}</small>` : ""}</div>`;

function cartaoPista(id) {
  const m = missoes[id];
  const ordem = paradasComPista().findIndex((p) => p.id === id) + 1;
  return `<div class="m-pista">${icon("bulb")}<div><strong>${t("Pista {n} de {total} no caderno", { n: ordem, total: paradasComPista().length })} ${estrelas(pistas[id])}</strong><p>${m.pista}</p></div></div>`;
}

// ---------- Missões ----------

const missoes = {
  chuva: {
    icone: "rain", cor: "blue",
    iniciar: () => ({ fase: "pegar", pegas: [], ordem: [], pausado: false, gotas: shuffle(gotasChuva), restantes: [] }),
    view(s) {
      if (s.fase === "pegar") {
        const caindo = s.gotas.filter((g) => !s.pegas.includes(g.id));
        return `${passo(1, 2, t("Pegue as gotas do #205"))}
          <div class="ceu ${s.pausado ? "pausado" : ""}" id="ceu">
            ${caindo.map((g) => {
              const i = s.gotas.indexOf(g);
              return `<button type="button" class="gota ${g.cor}" data-m="pegar" data-v="${g.id}" style="--x:${(i % 4) * 25 + 1.5}%;--y:${i < 4 ? 6 : 52}%;--atraso:${(-i * 1.35).toFixed(2)}s">
                ${icon(g.icone)}<b>${g.pedido ? "#" + g.pedido : t("Feira")}</b><span>${g.texto}</span></button>`;
            }).join("")}
          </div>
          <div class="m-barra"><span id="m-bandeja">${this.bandeja(s)}</span>
            <button type="button" class="text-button" data-m="pausar" aria-pressed="${s.pausado}">${s.pausado ? t("Soltar a chuva") : t("Pausar a chuva")}</button></div>`;
      }
      const restantes = s.restantes.filter((id) => !s.ordem.includes(id));
      return `${passo(2, 2, t("Ordene os rastros"))}
        <p class="m-instrucao">${t("Monte a linha do tempo: toque nos rastros do primeiro ao último, na ordem em que aconteceram.")}</p>
        <ol class="m-linha">${s.ordem.map((id) => { const g = gotasChuva.find((x) => x.id === id); return `<li class="${g.cor}">${icon(g.icone)}<span>${g.texto}</span><time>${g.hora}</time></li>`; }).join("")}
          ${restantes.length ? `<li class="m-vazio">?</li>` : ""}</ol>
        <div class="m-grade">${restantes.map((id) => { const g = gotasChuva.find((x) => x.id === id); return opcao("ordenar", id, `${colorIcon(g.icone, g.cor)}<span>${g.texto}</span>`); }).join("")}</div>`;
    },
    bandeja(s) {
      return `${t("Na bandeja:")} ${[0, 1, 2, 3].map((i) => `<i class="${i < s.pegas.length ? "on" : ""}"></i>`).join("")} ${t("{n} de 4", { n: s.pegas.length })}`;
    },
    acao(s, acao, valor, alvo) {
      if (acao === "pausar") {
        s.pausado = !s.pausado;
        document.getElementById("ceu").classList.toggle("pausado", s.pausado);
        alvo.setAttribute("aria-pressed", String(s.pausado));
        alvo.textContent = s.pausado ? t("Soltar a chuva") : t("Pausar a chuva");
        return "parcial";
      }
      if (acao === "pegar") {
        const g = gotasChuva.find((x) => x.id === valor);
        if (g.pedido !== "205") {
          errou(s, g.porque);
          alvo.classList.remove("errou");
          void alvo.offsetWidth;
          alvo.classList.add("errou");
          return "parcial";
        }
        s.pegas.push(g.id);
        if (s.pegas.length < 4) {
          acertou(s, `${t("Peguei! {texto}.", { texto: g.texto })} ${s.pegas.length === 3 ? t("Falta 1.") : t("Faltam {n}.", { n: 4 - s.pegas.length })}`);
          const proximo = alvo.nextElementSibling || alvo.previousElementSibling;
          alvo.remove();
          document.getElementById("m-bandeja").innerHTML = this.bandeja(s);
          proximo?.focus({ preventScroll: true });
          return "parcial";
        }
        s.fase = "ordenar";
        s.restantes = shuffle(s.pegas);
        acertou(s, t("Todas as gotas do #205 na bandeja! Agora vamos montar a linha do tempo."));
        return;
      }
      if (acao === "ordenar") {
        const g = gotasChuva.find((x) => x.id === valor);
        if (g.ordem !== s.ordem.length) return errou(s, s.ordem.length === 0 ? t("Comece pelo começo: antes de tudo, o cliente escolheu o pão no site.") : g.cedo);
        s.ordem.push(g.id);
        if (s.ordem.length < 4) return acertou(s, t("Isso! Às {hora}: {texto}.", { hora: g.hora, texto: g.texto[0].toLowerCase() + g.texto.slice(1) }));
        concluir(s, t("Caso do #205 desvendado: pago às 09:55 e estornado às 10:41. O dinheiro voltou para o cliente, então esse pedido não pode entrar na conta de vendas!"));
      }
    },
    final(s) {
      return `<ol class="m-linha m-linha-final">${gotasChuva.filter((g) => g.pedido === "205").map((g) => `<li class="${g.cor}">${icon(g.icone)}<span>${g.texto}</span><time>${g.hora}</time></li>`).join("")}</ol>`;
    }
  },

  lago: {
    icone: "lake", cor: "blue",
    iniciar: () => ({ fase: "buscar", etiquetas: false, marcados: [], arquivos: shuffle(arquivosLago), opcoes: shuffle(destinoLago.map((_, i) => i)) }),
    view(s) {
      if (s.fase === "buscar") {
        return `${passo(1, 2, t("Encontre os arquivos"))}
          <div class="m-barra"><button type="button" class="m-interruptor" data-m="etiquetas" aria-pressed="${s.etiquetas}">${icon("tag")} ${s.etiquetas ? t("Etiquetas acesas") : t("Acender etiquetas (metadados)")}</button></div>
          <div class="m-arquivos ${s.etiquetas ? "com-etiqueta" : ""}">${s.arquivos.map((a) => `<button type="button" class="m-arquivo" data-m="marcar" data-v="${a.id}" aria-pressed="${s.marcados.includes(a.id)}">
            ${icon(a.icone)}<strong>${a.nome}</strong>
            ${s.etiquetas ? `<small><b>${t("Fonte:")}</b> ${a.fonte}</small><small><b>${t("Chegou:")}</b> ${a.quando}</small><small><b>${t("Conteúdo:")}</b> ${a.conteudo}</small>` : `<small class="m-sem-etiqueta">${t("sem etiqueta")}</small>`}
          </button>`).join("")}</div>
          <div class="m-acoes"><button type="button" class="button primary" data-m="conferir" ${s.marcados.length ? "" : "disabled"}>${t("Conferir seleção ({n} de 3)", { n: s.marcados.length })}</button></div>`;
      }
      return `${passo(2, 2, t("Decida o destino do reenvio"))}
        <div class="m-arquivos com-etiqueta m-achados">${arquivosLago.filter((a) => a.certo).map((a) => `<div class="m-arquivo ${a.id === "b1" ? "destaque" : ""}">${icon(a.icone)}<strong>${a.nome}</strong><small>${a.quando}</small><small>${a.conteudo}</small></div>`).join("")}</div>
        <p class="m-instrucao"><strong>${t("O reenvio repete as fichas #202 e #207. O que o lago faz com ele?")}</strong></p>
        <div class="m-lista">${s.opcoes.map((i) => opcao("destino", i, destinoLago[i].texto)).join("")}</div>`;
    },
    acao(s, acao, valor) {
      if (acao === "etiquetas") {
        s.etiquetas = !s.etiquetas;
        if (s.etiquetas) acertou(s, t("Agora sim! Fonte, data e conteúdo são metadados: as etiquetas que permitem achar as coisas no lago."));
        return;
      }
      if (acao === "marcar") {
        if (s.marcados.includes(valor)) s.marcados = s.marcados.filter((id) => id !== valor);
        else if (s.marcados.length < 3) s.marcados.push(valor);
        else falar(s, t("Já tem 3 arquivos marcados. Desmarque um para trocar."), "✋");
        return;
      }
      if (acao === "conferir") {
        if (s.marcados.length !== 3) return falar(s, t("Marque exatamente 3 arquivos. Agora são {n}.", { n: s.marcados.length }), "✋");
        const errado = arquivosLago.find((a) => s.marcados.includes(a.id) && !a.certo);
        if (errado) return errou(s, errado.porque + (s.etiquetas ? "" : " " + t("Acenda as etiquetas para ver a origem de cada arquivo.")));
        s.fase = "destino";
        return acertou(s, t("Achou! Repare no terceiro: lote_b (1).csv chegou às 11h05. A internet caiu e o caixa mandou as fichas #202 e #207 de novo."));
      }
      if (acao === "destino") {
        const escolha = destinoLago[Number(valor)];
        if (!escolha.certo) return errou(s, escolha.porque);
        concluir(s, t("Isso! O lago é o arquivo de provas da cidade: guarda tudo como chegou. E já sabemos por que o painel viu fichas a mais."));
      }
    },
    final() {
      return `<div class="m-arquivos com-etiqueta m-achados">${arquivosLago.filter((a) => a.certo).map((a) => `<div class="m-arquivo ${a.id === "b1" ? "destaque" : ""}">${icon(a.icone)}<strong>${a.nome}</strong><small>${a.conteudo}</small></div>`).join("")}</div>`;
    }
  },

  mercado: {
    icone: "warehouse", cor: "peach",
    iniciar: () => ({ fila: shuffle(fichasFeira), i: 0, dentro: [], fora: [] }),
    view(s) {
      const f = s.fila[s.i];
      return `<div class="pipeline">${icon("lake")}<span>${t("Extrair")}</span><i></i>${icon("filter")}<span>${t("Transformar")}</span><i></i>${icon("warehouse")}<span>${t("Carregar")}</span></div>
        <div class="esteira">
          <div class="esteira-fila" aria-hidden="true">${s.fila.slice(s.i + 1, s.i + 6).map(() => "<i></i>").join("")}</div>
          <div class="ficha ${f.estorno ? "estornada" : ""}" data-foco tabindex="-1">
            <small>${t("Ficha {n} de 12", { n: s.i + 1 })}</small>
            <strong>#${f.id}</strong>
            <span class="ficha-status">${f.status}</span>
            <small>${icon("table")} ${f.origem}</small>
          </div>
        </div>
        <div class="m-decisao">
          <button type="button" class="button primary" data-m="decidir" data-v="dentro">${icon("check")} ${t("Prateleira")}</button>
          <button type="button" class="button secondary" data-m="decidir" data-v="fora">✕ ${t("Fora da conta")}</button>
        </div>
        ${this.prateleiras(s)}`;
    },
    prateleiras(s) {
      return `<div class="m-prateleiras">
        <div><strong>${icon("warehouse")} ${t("Prateleira")} · ${s.dentro.length}</strong><p>${s.dentro.map((id) => `<span class="m-chip ok">#${id}</span>`).join("") || `<em>${t("vazia")}</em>`}</p></div>
        <div><strong>✕ ${t("Fora da conta")} · ${s.fora.length}</strong><p>${s.fora.map(([id, motivo]) => `<span class="m-chip fora" title="${motivo}">#${id} <small>${motivo}</small></span>`).join("") || `<em>${t("nada ainda")}</em>`}</p></div>
      </div>`;
    },
    acao(s, acao, valor) {
      const f = s.fila[s.i];
      const repetida = s.dentro.includes(f.id);
      const certo = f.estorno || repetida ? "fora" : "dentro";
      if (valor !== certo) {
        if (f.estorno) return errou(s, t("O #205 foi estornado: o dinheiro voltou para o cliente. Estornado não é venda."));
        if (repetida) return errou(s, f.reenvio ? t("O #{id} já está na prateleira. Esta é a cópia que chegou no reenvio: contar de novo inflaria o total.", { id: f.id }) : t("O #{id} já está na prateleira, porque a cópia do reenvio passou antes: contar de novo inflaria o total.", { id: f.id }));
        return errou(s, t("O #{id} foi pago e ainda não está na prateleira. Se ficar de fora, o total fica menor que a realidade.", { id: f.id }));
      }
      if (certo === "dentro") {
        s.dentro.push(f.id);
        acertou(s, t("#{id} pago e contado uma vez: prateleira!", { id: f.id }));
      } else if (f.estorno) {
        s.fora.push([f.id, t("estorno")]);
        acertou(s, t("Exato: o #205 foi estornado, então fica fora da conta."));
      } else {
        s.fora.push([f.id, t("cópia")]);
        acertou(s, f.reenvio ? t("Boa! O #{id} já estava na prateleira: essa é a cópia do reenvio.", { id: f.id }) : t("Boa! O #{id} já entrou pela cópia do reenvio. Cada pedido conta uma vez só.", { id: f.id }));
      }
      s.i += 1;
      if (s.i === s.fila.length) concluir(s, t("Prateleira pronta: 9 pedidos confirmados! Viu só? 12 fichas viraram 9 pedidos depois do tratamento."));
    },
    final(s) { return this.prateleiras(s); }
  },

  predio: {
    icone: "building", cor: "mint",
    iniciar: () => ({ fila: [...shuffle(pedidosPredio).slice(0, 4), regraMudou], i: 0, andar: 0, de: 0, entregue: false }),
    view(s) {
      const p = s.fila[s.i];
      return `<div class="predio">
          <div class="poco" aria-hidden="true"><div class="cabine" style="--andar:${s.de}">🛗</div></div>
          <div class="andares">${[2, 1, 0].map((n) => { const a = andaresPredio[n]; return `<button type="button" class="andar ${a.cor} ${s.entregue && s.andar === n ? "chegou" : ""}" data-m="andar" data-v="${n}" ${s.entregue ? "disabled" : ""}>
            ${icon(a.icone)}<span><strong>${a.nome}</strong><small>${a.detalhe}</small></span></button>`; }).join("")}</div>
        </div>
        ${persona(p.quem, p.pede, t("Pedido {n} de {total}", { n: s.i + 1, total: s.fila.length }))}
        ${s.entregue ? `<div class="m-acoes"><button type="button" class="button primary" data-m="proximo">${s.i + 1 === s.fila.length ? t("Ver a pista") : t("Próxima pessoa")} ${icon("arrow")}</button></div>` : ""}`;
    },
    depois(s, caixa) {
      const cabine = caixa.querySelector(".cabine");
      if (!cabine || s.de === s.andar) return;
      requestAnimationFrame(() => requestAnimationFrame(() => cabine.style.setProperty("--andar", s.andar)));
      s.de = s.andar;
    },
    acao(s, acao, valor) {
      if (acao === "proximo") {
        if (s.i + 1 === s.fila.length) return concluir(s, t("Todo mundo atendido! E repare na última: como os originais ficam no subsolo, uma regra nova não obriga ninguém a pedir os arquivos de novo."));
        s.i += 1;
        s.entregue = false;
        return falar(s, t("Próxima pessoa na portaria. Para qual andar?"), "🛗");
      }
      const n = Number(valor);
      const p = s.fila[s.i];
      s.de = s.andar;
      s.andar = n;
      if (n !== p.andar) return errou(s, p.errado[n]);
      s.entregue = true;
      acertou(s, p.explica);
    },
    final() {
      return `<div class="m-antes"><strong>${icon("truck")} ${t("Antes deste prédio")}</strong><p>${t("Um caminhão copiava os dados do lago para o supermercado toda noite. Se a regra mudasse, era preciso esperar a próxima viagem. Agora os três andares dividem a mesma base.")}</p></div>`;
    }
  },

  lojas: {
    icone: "shop", cor: "gold",
    iniciar: () => ({ fase: "fila", fila: shuffle(filaLojas).slice(0, 5), i: 0, campos: shuffle(camposVitrine.map((c) => c.nome)), marcados: [] }),
    view(s) {
      if (s.fase === "fila") {
        const p = s.fila[s.i];
        return `${passo(1, 2, t("Atenda a fila"))}
          ${persona(p.quem, p.pergunta, t("Pessoa {n} de {total}", { n: s.i + 1, total: s.fila.length }))}
          <div class="m-lojas">${lojasFeira.map((l, i) => `<button type="button" class="m-loja ${l.cor}" data-m="loja" data-v="${i}">${icon(l.icone)}<strong>${l.nome}</strong><small>${l.tema}</small></button>`).join("")}</div>`;
      }
      return `${passo(2, 2, t("Monte a vitrine do Financeiro"))}
        <p class="m-instrucao">${t("A Nina vai conferir os pagamentos do domingo. Quais campos entram na vitrine dela?")}</p>
        <div class="m-chips">${s.campos.map((nome) => `<button type="button" class="m-campo" data-m="campo" data-v="${nome}" aria-pressed="${s.marcados.includes(nome)}">${nome}</button>`).join("")}</div>
        <div class="m-acoes"><button type="button" class="button primary" data-m="vitrine" ${s.marcados.length ? "" : "disabled"}>${t("Abrir a vitrine")}</button></div>`;
    },
    acao(s, acao, valor) {
      if (acao === "loja") {
        const p = s.fila[s.i];
        const escolha = Number(valor);
        if (escolha !== p.loja) return errou(s, t("A {loja} mostra {tema}. Essa pergunta precisa de {outro}.", { loja: lojasFeira[escolha].nome, tema: lojasFeira[escolha].tema, outro: lojasFeira[p.loja].tema }));
        s.i += 1;
        if (s.i === s.fila.length) {
          s.fase = "vitrine";
          return acertou(s, t("Fila atendida! Agora a vitrine mais importante para o nosso mistério: a do Financeiro."));
        }
        return acertou(s, t("Isso! A {loja} responde. Próxima pessoa!", { loja: lojasFeira[p.loja].nome }));
      }
      if (acao === "campo") {
        s.marcados = s.marcados.includes(valor) ? s.marcados.filter((c) => c !== valor) : [...s.marcados, valor];
        return;
      }
      if (acao === "vitrine") {
        const sobra = camposVitrine.find((c) => !c.certo && s.marcados.includes(c.nome));
        if (sobra) return errou(s, sobra.porque);
        const falta = camposVitrine.find((c) => c.certo && !s.marcados.includes(c.nome));
        if (falta) return errou(s, falta.falta);
        concluir(s, t("Vitrine aprovada: 9 vendas e 1 estorno, sem dado sensível. E achei o furo: o painel da Dona Lu contava as fichas cruas do lago, com cópia e estorno."));
      }
    },
    final() {
      const [pago, estornado, domingo] = [t("Pago"), t("Estornado"), t("domingo")];
      return `<div class="m-vitrine"><strong>${icon("receipt")} ${t("Vitrine do Financeiro")}</strong>
        <table><thead><tr><th>${t("id_pedido")}</th><th>${t("valor pago")}</th><th>${t("situação")}</th><th>${t("data")}</th></tr></thead>
        <tbody><tr><td>#204</td><td>R$ 15</td><td>${pago}</td><td>${domingo}</td></tr><tr><td>#205</td><td>R$ 18</td><td class="m-alerta">${estornado}</td><td>${domingo}</td></tr><tr><td>#206</td><td>R$ 12</td><td>${pago}</td><td>${domingo}</td></tr></tbody></table></div>`;
    }
  },

  bairros: {
    icone: "people", cor: "violet",
    iniciar: () => ({ fase: "chamados", fila: shuffle(chamadosBairros).slice(0, 4), i: 0, itens: shuffle(seloProduto.map((c) => c.nome)), marcados: [] }),
    view(s) {
      if (s.fase === "chamados") {
        const c = s.fila[s.i];
        return `${passo(1, 2, t("Encaminhe os chamados"))}
          <div class="m-chamado"><small>${t("Chamado {n} de {total}", { n: s.i + 1, total: s.fila.length })}</small><p>${c.texto}</p></div>
          <div class="m-lojas m-bairros">${bairrosFeira.map((b, i) => `<button type="button" class="m-loja ${b.cor} ${b.central ? "central" : ""}" data-m="bairro" data-v="${i}">${icon(b.icone)}<strong>${b.nome}</strong><small>${b.cuida}</small></button>`).join("")}</div>`;
      }
      return `${passo(2, 2, t("Carimbe o produto de dados"))}
        <p class="m-instrucao">${t("“Pagamentos da feira” vai virar um produto de dados do Financeiro. O que ele precisa ter?")}</p>
        <div class="m-chips">${s.itens.map((nome) => `<button type="button" class="m-campo" data-m="item" data-v="${nome}" aria-pressed="${s.marcados.includes(nome)}">${nome}</button>`).join("")}</div>
        <div class="m-acoes"><button type="button" class="button primary" data-m="carimbar" ${s.marcados.length ? "" : "disabled"}>${t("Carimbar o produto")}</button></div>`;
    },
    acao(s, acao, valor) {
      if (acao === "bairro") {
        const c = s.fila[s.i];
        const b = bairrosFeira[Number(valor)];
        if (b.central) return errou(s, t("A prefeitura até ajudaria, mas o chamado entraria no fim da fila. Pense: qual bairro produz esse dado?"));
        if (Number(valor) !== c.bairro) return errou(s, t("{nome} cuida de {cuida}. Esse problema é de outro bairro.", { nome: b.nome, cuida: b.cuida }));
        s.i += 1;
        if (s.i === s.fila.length) {
          s.fase = "selo";
          return acertou(s, t("Chamados resolvidos direto na fonte, sem fila! Agora vamos oficializar o produto de pagamentos."));
        }
        return acertou(s, t("Certo! {nome} cuida de {cuida}. Próximo chamado.", { nome: b.nome, cuida: b.cuida }));
      }
      if (acao === "item") {
        s.marcados = s.marcados.includes(valor) ? s.marcados.filter((c) => c !== valor) : [...s.marcados, valor];
        return;
      }
      if (acao === "carimbar") {
        const sobra = seloProduto.find((c) => !c.certo && s.marcados.includes(c.nome));
        if (sobra) return errou(s, sobra.porque);
        const falta = seloProduto.find((c) => c.certo && !s.marcados.includes(c.nome));
        if (falta) return errou(s, falta.falta);
        concluir(s, t("Produto carimbado! O Financeiro agora é dono dos pagamentos, avisa Vendas pelo id_pedido e o estorno do #205 não se perde mais."));
      }
    },
    final() {
      return `<div class="m-selo"><span>✓</span><div><strong>${t("Pagamentos da feira")}</strong><small>${t("Dono: Financeiro · Atualiza todo dia às 18h · Chave: id_pedido · Acesso: pedido no catálogo")}</small></div></div>`;
    }
  },

  estradas: {
    icone: "route", cor: "rose",
    iniciar: () => ({ etapa: 0, busca: "", lista: shuffle(catalogoEstradas), creds: shuffle(credenciais), chaves: shuffle(chavesEncontro), cancela: "" }),
    view(s) {
      if (s.etapa === 0) {
        return `${this.trilha(s)}
          <label class="m-busca">${icon("filter")}<span class="sr-only">${t("Buscar no catálogo")}</span><input type="search" data-m-busca placeholder="${t("Buscar no catálogo… (ex.: pagamentos)")}" value="${esc(s.busca)}" autocomplete="off"></label>
          <div class="m-lista" id="m-resultados">${this.resultados(s)}</div>`;
      }
      if (s.etapa === 1) {
        return `${this.trilha(s)}
          <div class="cancela ${s.cancela}" aria-hidden="true"><span class="cancela-poste"></span><span class="cancela-barra"></span><span class="cancela-placa">${t("pagamentos_feira")}</span></div>
          <p class="m-instrucao">${t("Quem está pedindo para passar?")}</p>
          <div class="m-lista">${s.creds.map((c) => opcao("credencial", c.id, `${icon("lock")}<span><strong>${c.nome}</strong><small>${c.detalhe}</small></span>`)).join("")}</div>`;
      }
      return `${this.trilha(s)}
        <div class="cancela ${s.abriu ? "aberta" : ""}" aria-hidden="true"><span class="cancela-poste"></span><span class="cancela-barra"></span><span class="cancela-placa">${t("acesso liberado")}</span></div>
        <p class="m-instrucao">${t("As duas tabelas vão se encontrar. Por qual coluna ligar cada pedido ao seu pagamento?")}</p>
        <div class="m-tabelas">
          <table><caption>${t("pedidos_confirmados")} · ${t("Vendas")}</caption><thead><tr><th>${t("id_pedido")}</th><th>${t("cliente")}</th><th>${t("valor")}</th></tr></thead>
            <tbody><tr><td>#203</td><td>Ana</td><td>R$ 18</td></tr><tr><td>#205</td><td>Ana</td><td>R$ 18</td></tr><tr><td>#208</td><td>Léo</td><td>R$ 12</td></tr></tbody></table>
          <table><caption>${t("pagamentos_feira")} · ${t("Financeiro")}</caption><thead><tr><th>${t("id_pedido")}</th><th>${t("pagador")}</th><th>${t("valor")}</th><th>${t("situação")}</th></tr></thead>
            <tbody><tr><td>#203</td><td>Pedro</td><td>R$ 18</td><td>${t("Pago")}</td></tr><tr><td>#205</td><td>Ana</td><td>R$ 18</td><td>${t("Estornado")}</td></tr><tr><td>#208</td><td>Léo</td><td>R$ 12</td><td>${t("Pago")}</td></tr></tbody></table>
        </div>
        <div class="m-lojas m-chaves">${s.chaves.map((c) => opcao("chave", c.nome, `${icon("route")}<strong>${c.nome}</strong>`)).join("")}</div>`;
    },
    trilha(s) {
      const etapas = [t("Placa: achar"), t("Cancela: autorizar"), t("Cruzamento: juntar")];
      return `<ol class="m-trilha">${etapas.map((e, i) => `<li class="${i < s.etapa ? "feito" : i === s.etapa ? "agora" : ""}">${e}</li>`).join("")}</ol>`;
    },
    resultados(s) {
      const termo = normalizar(s.busca);
      const lista = s.lista.filter((d) => !termo || normalizar(`${d.id} ${d.desc} ${d.dono}`).includes(termo));
      if (!lista.length) return `<p class="m-instrucao">${t("Nenhuma placa com “{busca}”. Tente “pagamentos”.", { busca: esc(s.busca) })}</p>`;
      return lista.map((d) => opcao("dataset", d.id, `${icon("table")}<span><strong>${d.id}</strong><small>${d.desc}</small><small>${t("Dono: {dono} · Atualizado {quando}", { dono: d.dono, quando: d.atualizado })}${d.selo ? ` · <b class="${d.seloOk ? "selo-ok" : "selo-alerta"}">${d.selo}</b>` : ""}</small></span>`)).join("");
    },
    depois(s, caixa) {
      const cancela = caixa.querySelector(".cancela");
      if (s.etapa !== 2 || s.abriu || !cancela) return;
      s.abriu = true;
      requestAnimationFrame(() => requestAnimationFrame(() => cancela.classList.add("aberta")));
    },
    busca(s, valor) {
      s.busca = valor;
      document.getElementById("m-resultados").innerHTML = this.resultados(s);
    },
    acao(s, acao, valor) {
      if (acao === "dataset") {
        const d = catalogoEstradas.find((x) => x.id === valor);
        if (!d.certo) return errou(s, d.porque);
        s.etapa = 1;
        return acertou(s, t("Placa certa: pagamentos_feira, do Financeiro, atualizado hoje e certificado. Agora, a cancela."));
      }
      if (acao === "credencial") {
        const c = credenciais.find((x) => x.id === valor);
        if (!c.certo) {
          s.cancela = "negada";
          return errou(s, c.porque);
        }
        s.etapa = 2;
        s.cancela = "";
        return acertou(s, t("Cancela aberta! Eu tenho acesso aprovado pelo dono dos dados. Agora, o cruzamento: onde as duas tabelas se encontram."));
      }
      if (acao === "chave") {
        const c = chavesEncontro.find((x) => x.nome === valor);
        if (!c.certo) return errou(s, c.porque);
        concluir(s, t("Cruzamento feito! Pedidos e pagamentos se encontraram pelo id_pedido, sem cópias e com acesso autorizado. O Financeiro tinha razão: 9 vendas."));
      }
    },
    final() {
      const linhas = ["201", "202", "203", "204", "205", "206", "207", "208", "209", "210"];
      return `<div class="m-resultado"><strong>${icon("check")} ${t("Resultado do cruzamento")}</strong>
        <p>${linhas.map((id) => `<span class="m-chip ${id === "205" ? "fora" : "ok"}">#${id} ${id === "205" ? t("estornado") : t("pago")}</span>`).join("")}</p>
        <p class="m-linhagem">${[t("Caixa"), t("Lago"), t("Prateleira"), t("Vitrine"), t("Cruzamento")].map((etapa) => `<span>${etapa}</span>`).join(icon("arrow"))}</p></div>`;
    }
  },

  resumo: {
    icone: "check", cor: "mint",
    iniciar: () => ({ etapa: 0, conta: { copias: 0, estornos: 0, vendas: 12 }, feitos: shuffle(feitosResumo.map((_, i) => i)), escolhido: null, ligados: [] }),
    view(s) {
      const caderno = `<details class="m-caderno" ${s.etapa === 0 ? "open" : ""}><summary>${icon("bulb")} ${t("Caderno de pistas · {n} de {total}", { n: totalPistas(), total: paradasComPista().length })}</summary>
        <ol>${paradasComPista().map((p) => `<li class="${pistas[p.id] ? "ok" : ""}">${pistas[p.id] ? missoes[p.id].pista : `<span>${t("Pista da parada {parada} ainda não coletada.", { parada: p.termo || p.lugar })}</span> <button type="button" class="text-button" data-go="${p.id}">${t("Ir buscar")}</button>`}</li>`).join("")}</ol></details>`;
      if (s.etapa === 0) {
        const numero = (campo, rotulo) => `<span class="m-numero"><button type="button" data-m="menos" data-v="${campo}" aria-label="${t("Diminuir {rotulo}", { rotulo })}">−</button><output aria-label="${rotulo}">${s.conta[campo]}</output><button type="button" data-m="mais" data-v="${campo}" aria-label="${t("Aumentar {rotulo}", { rotulo })}">+</button><small>${rotulo}</small></span>`;
        return `${caderno}${passo(1, 2, t("Monte a conta"))}
          <div class="m-conta"><span class="m-fixo"><output>12</output><small>${t("fichas")}</small></span><b>−</b>${numero("copias", t("cópias"))}<b>−</b>${numero("estornos", t("estornos"))}<b>=</b>${numero("vendas", t("vendas"))}</div>
          <div class="m-acoes"><button type="button" class="button primary" data-m="conta">${t("Conferir a conta")}</button></div>`;
      }
      const escolhido = s.escolhido;
      return `${caderno}${passo(2, 2, t("Quem ajudou em cada parte?"))}
        <p class="m-instrucao">${t("Toque numa ação e depois no lugar da cidade que fez isso.")}</p>
        <div class="m-ligar">
          <div class="m-lista">${s.feitos.map((i) => { const f = feitosResumo[i]; const ligado = s.ligados.includes(i); const p = paradas.find((x) => x.id === f.parada);
            return `<button type="button" class="m-opcao ${ligado ? "ligado" : ""}" data-m="feito" data-v="${i}" aria-pressed="${escolhido === i}" ${ligado ? "disabled" : ""}>${f.texto}${ligado ? `<span class="m-chip ok">${p.termo}</span>` : ""}</button>`; }).join("")}</div>
          <div class="m-lojas m-conceitos">${placeList.map((p) => `<button type="button" class="m-loja ${p.color}" data-m="conceito" data-v="${p.id}" ${escolhido === null ? "disabled" : ""}>${icon(p.icon)}<strong>${p.termo}</strong></button>`).join("")}</div>
        </div>`;
    },
    acao(s, acao, valor) {
      if (acao === "mais" || acao === "menos") {
        s.conta[valor] = Math.max(0, Math.min(12, s.conta[valor] + (acao === "mais" ? 1 : -1)));
        return;
      }
      if (acao === "conta") {
        const { copias, estornos, vendas } = s.conta;
        if (copias !== 2) return errou(s, t("Confira as cópias: quantas fichas o caixa reenviou quando a internet caiu?"));
        if (estornos !== 1) return errou(s, t("Confira os estornos: quantos pedidos tiveram o dinheiro devolvido?"));
        if (vendas !== 9) return errou(s, t("Os pedaços estão certos! Agora é só fazer a conta: 12 − 2 − 1."));
        s.etapa = 1;
        return acertou(s, t("12 − 2 − 1 = 9. A conta fecha! Agora, quem ajudou em cada parte da investigação?"));
      }
      if (acao === "feito") {
        s.escolhido = Number(valor);
        return falar(s, t("“{texto}”. Que lugar da cidade fez isso?", { texto: feitosResumo[s.escolhido].texto }), "🤔");
      }
      if (acao === "conceito") {
        const f = feitosResumo[s.escolhido];
        const p = paradas.find((x) => x.id === valor);
        if (f.parada !== valor) return errou(s, t("Não foi {lugar}. Macete desse lugar: {macete}", { lugar: p.termo, macete: p.macete }));
        s.ligados.push(s.escolhido);
        s.escolhido = null;
        if (s.ligados.length === feitosResumo.length) {
          return concluir(s, t("Mistério resolvido! O painel contava fichas cruas: 12. Tirando 2 cópias do reenvio e 1 pedido estornado, sobram 9 vendas, exatamente o que o Financeiro mostrou. A Dona Lu agradece!"));
        }
        const faltam = feitosResumo.length - s.ligados.length;
        return acertou(s, `${t("Isso: {lugar}!", { lugar: p.termo })} ${faltam === 1 ? t("Falta 1.") : t("Faltam {n}.", { n: faltam })}`);
      }
    },
    final() {
      const soma = paradasComPista().reduce((total, p) => total + (pistas[p.id] || 0), 0) + (pistas.resumo || 0);
      return `<div class="m-veredito"><p class="m-equacao">12 <small>${t("fichas")}</small> − 2 <small>${t("cópias")}</small> − 1 <small>${t("estorno")}</small> = <b>9</b> <small>${t("vendas")}</small></p>
        <p>${t("Você somou <strong>{soma} de {total} estrelas</strong> no passeio.", { soma, total: (paradasComPista().length + 1) * 3 })}</p>
        <div class="m-acoes">${action("quiz", t("Jogar o quiz"), "primary", "check")}${action("cenarios", t("Treinar em cenários reais"), "secondary", "route")}<button type="button" class="text-button" data-quick>${t("Desafio rápido de 3 perguntas")}</button></div></div>`;
    }
  }
};

// Títulos, objetivos, falas de abertura, pistas e dicas vêm de dados/<idioma>/missoes.js.
for (const [id, textos] of Object.entries(textosMissoes)) Object.assign(missoes[id], textos);

// ---------- Motor ----------

const esc = (texto) => texto.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

function normalizar(texto) {
  return texto.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
}

function falar(s, texto, humor = "") {
  s.fala = texto;
  s.humor = humor;
}

function acertou(s, texto) {
  falar(s, texto, "😄");
}

function errou(s, texto) {
  s.erros += 1;
  falar(s, texto, "🤔");
  s.tremer = true;
}

function concluir(s, texto) {
  const id = missao.id;
  s.estrelas = s.erros === 0 ? 3 : s.erros <= 2 ? 2 : 1;
  s.fim = true;
  s.festa = true;
  pistas[id] = Math.max(pistas[id] || 0, s.estrelas);
  salvarPistas();
  falar(s, texto + (s.estrelas === 3 ? " " + t("Sem nenhum erro: três estrelas!") : ""), "🎉");
  if (!tour.hidden) tour.innerHTML = renderTour();
}

function iniciarMissao(id, rejogar = false) {
  const m = missoes[id];
  missao.id = id;
  missao.s = { erros: 0, dica: 0, fala: m.abertura, humor: "👋", ...m.iniciar() };
  if (pistas[id] && !rejogar) {
    missao.s.revisao = true;
    falar(missao.s, t("Você já resolveu esta missão. Quer jogar de novo? A ordem muda a cada vez."), "😉");
  }
}

function renderMissao(id) {
  iniciarMissao(id);
  return `<section class="activity missao" id="missao" data-missao="${id}" aria-labelledby="missao-titulo">
    <div id="missao-corpo">${corpoMissao()}</div>
    <div class="m-rodape">
      <div class="m-fala" aria-live="polite"><img src="${ASSETS.marina}" alt="" width="36" height="36"><p><span class="m-humor" aria-hidden="true">${missao.s.humor}</span> <span class="m-texto">${missao.s.fala}</span></p></div>
      <button type="button" class="text-button m-dica" data-m="dica" ${missao.s.revisao ? "hidden" : ""}>${icon("bulb")} ${t("Pedir dica")}</button>
    </div>
  </section>`;
}

function corpoMissao() {
  const id = missao.id;
  const m = missoes[id];
  const s = missao.s;
  const cabeca = `<div class="activity-head">${colorIcon(m.icone, m.cor)}<div><h2 id="missao-titulo" tabindex="-1">${m.titulo}</h2><p>${m.objetivo}</p></div>${estrelas(pistas[id])}</div>`;
  if (s.revisao) {
    return `${cabeca}${m.final ? m.final(s) : ""}${m.pista ? cartaoPista(id) : ""}
      <div class="m-acoes"><button type="button" class="button secondary" data-m="rejogar">${t("Jogar de novo")}</button></div>`;
  }
  if (s.fim) {
    const seguir = id === "resumo" ? "" : `<div class="m-acoes"><button type="button" class="text-button" data-m="rejogar">${t("Jogar de novo")}</button>${action(proximaParada() === id ? "resumo" : proximaParada(), proximaParada() === "resumo" ? t("Resolver o mistério") : t("Próxima pista"), "primary", "arrow")}</div>`;
    return `${cabeca}${m.final ? m.final(s) : ""}${m.pista ? cartaoPista(id) : ""}${seguir}`;
  }
  return cabeca + m.view(s);
}

function atualizarFala() {
  const s = missao.s;
  const caixa = document.getElementById("missao");
  if (!caixa) return;
  const fala = caixa.querySelector(".m-fala");
  fala.querySelector(".m-humor").textContent = s.humor;
  fala.querySelector(".m-texto").textContent = s.fala;
  fala.classList.remove("tremer", "nova");
  void fala.offsetWidth;
  fala.classList.add(s.tremer ? "tremer" : "nova");
  s.tremer = false;
  caixa.querySelector(".m-dica").hidden = Boolean(s.fim || s.revisao);
}

function atualizarMissao(acao, valor) {
  const caixa = document.getElementById("missao");
  if (!caixa) return;
  const corpo = caixa.querySelector("#missao-corpo");
  const tinhaFoco = corpo.contains(document.activeElement);
  corpo.innerHTML = corpoMissao();
  missoes[missao.id].depois?.(missao.s, corpo);
  atualizarFala();
  if (missao.s.festa) {
    missao.s.festa = false;
    soltarConfete(caixa);
  }
  if (tinhaFoco) {
    const mesmo = valor === undefined ? `[data-m="${acao}"]` : `[data-m="${acao}"][data-v="${CSS.escape(valor)}"]`;
    const alvo = corpo.querySelector(`${mesmo}:not(:disabled)`) || corpo.querySelector("[data-foco]") || corpo.querySelector("[data-m]:not(:disabled)") || corpo.querySelector("h2");
    alvo?.focus({ preventScroll: true });
  }
}

function soltarConfete(caixa) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const cores = ["#f2b84b", "#e2725b", "#5aa786", "#6aa6c8", "#a785c2", "#ae432a"];
  const camada = document.createElement("div");
  camada.className = "confete";
  camada.setAttribute("aria-hidden", "true");
  camada.innerHTML = Array.from({ length: 42 }, (_, i) =>
    `<i style="--x:${(Math.random() * 100).toFixed(1)}%;--d:${(Math.random() * .5).toFixed(2)}s;--r:${Math.round(Math.random() * 360)}deg;--c:${cores[i % cores.length]};--t:${(1.3 + Math.random() * .9).toFixed(2)}s"></i>`).join("");
  caixa.append(camada);
  setTimeout(() => camada.remove(), 2800);
}

function resumoCaderno() {
  const feitas = totalPistas();
  const total = paradasComPista().length;
  const destino = feitas === total ? "resumo" : proximaParada();
  const texto = feitas === 0 ? t("Começar a investigação") : feitas === total ? (pistas.resumo ? t("Rever o veredito") : t("Resolver o mistério")) : t("Continuar a investigação");
  return `<div class="caderno-home">${icon("bulb")}<div><strong>${t("Caderno de pistas: {n} de {total}", { n: feitas, total })}</strong>
    <progress max="${total}" value="${feitas}" aria-label="${t("Pistas coletadas")}"></progress></div>${action(destino, texto, "secondary", "arrow")}</div>`;
}

document.addEventListener("click", (event) => {
  const alvo = event.target.closest("[data-m]");
  const caixa = document.getElementById("missao");
  if (!alvo || !caixa?.contains(alvo) || !missao.s) return;
  const { m: acao, v: valor } = alvo.dataset;
  const s = missao.s;
  if (acao === "dica") {
    const dicas = missoes[missao.id].dicas;
    falar(s, dicas[s.dica % dicas.length], "💡");
    s.dica += 1;
    return atualizarFala();
  }
  if (acao === "rejogar") {
    iniciarMissao(missao.id, true);
    falar(missao.s, t("De novo! A ordem mudou.") + " " + missoes[missao.id].abertura, "👋");
  } else if (missoes[missao.id].acao(s, acao, valor, alvo) === "parcial") {
    return atualizarFala();
  }
  atualizarMissao(acao, valor);
});

document.addEventListener("input", (event) => {
  if (!event.target.matches("[data-m-busca]") || !missao.s) return;
  missoes[missao.id].busca?.(missao.s, event.target.value);
});
