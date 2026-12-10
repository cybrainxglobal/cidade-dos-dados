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

const estrelas = (n) => n ? `<span class="estrelas" role="img" aria-label="${n} de 3 estrelas">${"★".repeat(n)}${"☆".repeat(3 - n)}</span>` : "";

// ---------- Dados da história ----------

const gotasChuva = [
  { id: "clique", pedido: "205", icone: "cursor", cor: "gold", texto: "Clique: pão de queijo no carrinho", hora: "09:52", ordem: 0 },
  { id: "pagamento", pedido: "205", icone: "receipt", cor: "mint", texto: "Pagamento aprovado: R$ 18", hora: "09:55", ordem: 1, cedo: "Antes de pagar, o cliente precisou escolher o pão no site." },
  { id: "mensagem", pedido: "205", icone: "chat", cor: "violet", texto: "Mensagem: “pedi errado, quero cancelar”", hora: "10:20", ordem: 2, cedo: "Só dá para cancelar algo que já foi pedido e pago." },
  { id: "estorno", pedido: "205", icone: "back", cor: "rose", texto: "Estorno: R$ 18 devolvidos", hora: "10:41", ordem: 3, cedo: "O estorno devolve o dinheiro. Ele só acontece depois que o cliente pede o cancelamento." },
  { id: "foto", pedido: null, icone: "photo", cor: "peach", texto: "Foto da banca montada", porque: "Essa foto é das 8h, antes de qualquer pedido. Ela não fala do #205." },
  { id: "p210", pedido: "210", icone: "receipt", cor: "mint", texto: "Pagamento aprovado: R$ 24", porque: "Esse pagamento é do #210, um pedido sem mistério. Procure o número #205." },
  { id: "c203", pedido: "203", icone: "cursor", cor: "gold", texto: "Clique: baguete no carrinho", porque: "Esse clique é do #203. Olhe o número no alto da gota." },
  { id: "av201", pedido: "201", icone: "chat", cor: "violet", texto: "Avaliação: “pão delicioso!”", porque: "Elogio do cliente do #201. Bom saber, mas não é o nosso caso." }
];

const arquivosLago = [
  { id: "a", nome: "lote_a.csv", icone: "table", fonte: "Caixa da feira", quando: "Este domingo, 10h00", conteudo: "Fichas #201 a #205", certo: true },
  { id: "b", nome: "lote_b.csv", icone: "table", fonte: "Caixa da feira", quando: "Este domingo, 11h00", conteudo: "Fichas #206 a #210", certo: true },
  { id: "b1", nome: "lote_b (1).csv", icone: "table", fonte: "Caixa da feira", quando: "Este domingo, 11h05", conteudo: "Reenvio: fichas #202 e #207", certo: true },
  { id: "c", nome: "lote_c.csv", icone: "table", fonte: "Caixa da feira", quando: "Domingo passado, 11h00", conteudo: "Fichas de outra feira", porque: "O lote_c.csv é do caixa, mas a etiqueta mostra que chegou no domingo passado." },
  { id: "img", nome: "IMG_4471.jpg", icone: "photo", fonte: "Celular da Dona Lu", quando: "Este domingo, 08h10", conteudo: "Foto da banca montada", porque: "A foto veio do celular da Dona Lu, não do caixa." },
  { id: "json", nome: "eventos.json", icone: "cursor", fonte: "Site da feira", quando: "Este domingo, o dia todo", conteudo: "Cliques no carrinho", porque: "Os cliques vêm do site da feira, não do caixa." },
  { id: "audio", nome: "audio_0412.ogg", icone: "chat", fonte: "WhatsApp da barraca", quando: "Este domingo, 10h20", conteudo: "Cliente pedindo cancelamento", porque: "O áudio veio do WhatsApp: é a mensagem do #205, não uma entrega do caixa." },
  { id: "ofx", nome: "extrato.ofx", icone: "receipt", fonte: "Banco", quando: "Este domingo, 18h00", conteudo: "Pagamentos e estornos", porque: "O extrato vem do banco. Vai ser útil mais adiante, mas não é do caixa." },
  { id: "xlsx", nome: "campanha_v2_final.xlsx", icone: "chart", fonte: "Marketing", quando: "Sábado, 16h00", conteudo: "Plano da campanha", porque: "Essa planilha é do Marketing e foi feita no sábado." }
];

const destinoLago = [
  { texto: "Guarda como chegou. Tirar repetições é trabalho da próxima etapa.", certo: true },
  { texto: "Apaga o reenvio, para não duplicar fichas.", porque: "Se apagar, perdemos a prova de que o caixa reenviou. O lago guarda o original; tirar repetições é tarefa do tratamento." },
  { texto: "Corrige o arquivo, juntando os dois lotes num só.", porque: "Mexer no original apaga a história de como os dados chegaram. Corrige-se uma cópia, na etapa de tratamento." }
];

const fichasFeira = [
  { k: 1, id: "201", status: "Pago", origem: "lote_a.csv" },
  { k: 2, id: "202", status: "Pago", origem: "lote_a.csv" },
  { k: 3, id: "203", status: "Pago", origem: "lote_a.csv" },
  { k: 4, id: "204", status: "Pago", origem: "lote_a.csv" },
  { k: 5, id: "205", status: "Estornado", origem: "lote_a.csv + extrato" },
  { k: 6, id: "206", status: "Pago", origem: "lote_b.csv" },
  { k: 7, id: "207", status: "Pago", origem: "lote_b.csv" },
  { k: 8, id: "208", status: "Pago", origem: "lote_b.csv" },
  { k: 9, id: "209", status: "Pago", origem: "lote_b.csv" },
  { k: 10, id: "210", status: "Pago", origem: "lote_b.csv" },
  { k: 11, id: "202", status: "Pago", origem: "lote_b (1).csv · reenvio" },
  { k: 12, id: "207", status: "Pago", origem: "lote_b (1).csv · reenvio" }
];

const andaresPredio = [
  { nome: "Subsolo · Bronze", detalhe: "Originais, do jeito que chegaram", cor: "blue", icone: "lake" },
  { nome: "Térreo · Prata", detalhe: "Dados limpos, um pedido por linha", cor: "mint", icone: "filter" },
  { nome: "Cobertura · Ouro", detalhe: "Números prontos para decidir", cor: "gold", icone: "chart" }
];

const pedidosPredio = [
  { quem: "🥖 Dona Lu", pede: "Quantos pedidos eu vendi no domingo? Quero só o número.", andar: 2,
    explica: "Cobertura! O total pronto, já conferido, fica no andar de ouro.",
    errado: { 0: "No subsolo estão as fichas cruas, com cópia e estorno. Contar ali daria 12 de novo.", 1: "No térreo tem a lista limpa, mas a Dona Lu quer só o número. O total pronto mora mais acima." } },
  { quem: "💰 Nina, do Financeiro", pede: "Quero ouvir o áudio original em que o cliente do #205 pediu o cancelamento.", andar: 0,
    explica: "Subsolo! O áudio original continua guardado no andar de bronze, do jeito que chegou.",
    errado: { 1: "O térreo tem tabelas limpas. Um áudio original não vira linha de tabela: ele fica guardado lá embaixo.", 2: "A cobertura só tem números resumidos. O áudio original está no andar dos arquivos crus." } },
  { quem: "🔎 Theo, analista", pede: "Preciso da lista de pedidos sem repetições, uma linha por pedido, para cruzar com o banco.", andar: 1,
    explica: "Térreo! O andar de prata tem os pedidos limpos, um por linha: perfeito para cruzar.",
    errado: { 0: "No subsolo ainda tem cópias do reenvio. O Theo teria de limpar tudo sozinho.", 2: "Na cobertura só tem totais. O Theo precisa da lista, pedido por pedido." } },
  { quem: "🕵️ Auditoria", pede: "Mostre o arquivo exatamente como o caixa enviou às 11h, com cópia e tudo.", andar: 0,
    explica: "Subsolo! A auditoria quer a prova original, sem nenhum tratamento.",
    errado: { 1: "No térreo as cópias já foram tiradas. A auditoria quer o arquivo intocado.", 2: "A cobertura só tem números prontos, nada de arquivo original." } },
  { quem: "📣 Bia, do Marketing", pede: "Qual foi o total de vendas por hora? É para o gráfico do cartaz.", andar: 2,
    explica: "Cobertura! Vendas por hora é um indicador pronto, do andar de ouro.",
    errado: { 0: "No subsolo a Bia teria de limpar e somar tudo do zero.", 1: "O térreo tem pedido por pedido. A soma por hora já espera pronta lá em cima." } },
  { quem: "🤖 Iara, cientista de dados", pede: "Quero os pedidos tratados, com data e produto, para treinar uma previsão de vendas.", andar: 1,
    explica: "Térreo! Para treinar um modelo, o melhor é o detalhe limpo do andar de prata.",
    errado: { 0: "Com dados crus e repetidos, a previsão aprenderia errado.", 2: "Na cobertura os dados já estão resumidos: o modelo precisa do detalhe." } }
];

const regraMudou = {
  quem: "⚠️ Aviso da prefeitura", pede: "A regra mudou: pedidos de funcionários não contam mais. De qual andar a equipe parte para recalcular tudo desde o começo?", andar: 0,
  explica: "Subsolo! Como os originais estão guardados, dá para refazer o térreo e a cobertura com a regra nova, sem pedir nenhum arquivo de novo.",
  errado: { 1: "O térreo já foi limpo com a regra antiga. Para refazer tudo, comece pelos originais.", 2: "A cobertura tem números calculados com a regra antiga. É preciso voltar à origem." }
};

const lojasFeira = [
  { nome: "Vitrine do Marketing", icone: "cursor", cor: "gold", tema: "campanhas, canais e cliques" },
  { nome: "Vitrine de Vendas", icone: "tag", cor: "peach", tema: "produtos, pedidos e horários" },
  { nome: "Vitrine do Financeiro", icone: "receipt", cor: "mint", tema: "pagamentos, estornos e valores" }
];

const filaLojas = [
  { quem: "📣 Bia, do Marketing", pergunta: "Qual campanha trouxe mais clientes para a barraca?", loja: 0 },
  { quem: "📱 Caio, das redes sociais", pergunta: "Quantas pessoas chegaram pelo link do Instagram?", loja: 0 },
  { quem: "📊 Gui, do Marketing", pergunta: "Quanto custou cada clique da campanha?", loja: 0 },
  { quem: "🥖 Dona Lu", pergunta: "Qual pão vendeu mais no domingo?", loja: 1 },
  { quem: "🧺 Seu Zé, da barraca vizinha", pergunta: "Quantos pedidos cada barraca confirmou?", loja: 1 },
  { quem: "⏰ Rafa, gerente da feira", pergunta: "Em que horário a feira teve mais pedidos?", loja: 1 },
  { quem: "💰 Nina, do Financeiro", pergunta: "Quanto entrou de verdade depois dos estornos?", loja: 2 },
  { quem: "🧾 Contador da feira", pergunta: "Quais pagamentos foram devolvidos aos clientes?", loja: 2 }
];

const camposVitrine = [
  { nome: "id_pedido", certo: true, falta: "Sem o id_pedido, não dá para ligar cada pagamento ao seu pedido." },
  { nome: "valor pago", certo: true, falta: "Sem o valor, não dá para somar quanto entrou." },
  { nome: "situação do pagamento", certo: true, falta: "Sem a situação, o estorno do #205 passaria como pago." },
  { nome: "data do pagamento", certo: true, falta: "Sem a data, não dá para separar o domingo dos outros dias." },
  { nome: "foto da banca", porque: "A foto da banca não ajuda a conferir pagamentos." },
  { nome: "campanha de origem", porque: "Campanha é assunto da vitrine do Marketing." },
  { nome: "número completo do cartão", porque: "Número completo do cartão é dado sensível. O Financeiro não precisa dele para conferir." },
  { nome: "telefone do cliente", porque: "O telefone é dado pessoal e não ajuda a conferir pagamentos. Menos exposição, menos risco." }
];

const bairrosFeira = [
  { nome: "Marketing", icone: "cursor", cor: "gold", cuida: "campanhas e cliques" },
  { nome: "Vendas", icone: "tag", cor: "peach", cuida: "pedidos e produtos" },
  { nome: "Financeiro", icone: "receipt", cor: "mint", cuida: "pagamentos e estornos" },
  { nome: "Prefeitura", icone: "building", cor: "blue", cuida: "a fila central", central: true }
];

const chamadosBairros = [
  { texto: "O estorno do #205 não aparece na tabela de pagamentos.", bairro: 2 },
  { texto: "O valor do pagamento do #203 veio sem os centavos.", bairro: 2 },
  { texto: "Ninguém sabe a que horas a tabela de pagamentos é atualizada.", bairro: 2 },
  { texto: "O pedido #208 está com 3 pães, mas o cliente levou 2.", bairro: 1 },
  { texto: "A situação “entregue” sumiu de dez pedidos.", bairro: 1 },
  { texto: "A campanha “Pão quentinho” está sem canal de origem.", bairro: 0 },
  { texto: "Os cliques do Instagram estão sendo contados em dobro.", bairro: 0 }
];

const seloProduto = [
  { nome: "Dono responsável", certo: true, falta: "Sem dono, ninguém responde quando o estorno some." },
  { nome: "Descrição de cada campo", certo: true, falta: "Sem descrição, cada bairro entende “situação” de um jeito." },
  { nome: "Atualização combinada (todo dia às 18h)", certo: true, falta: "Sem atualização combinada, Vendas não sabe se o dado é de hoje." },
  { nome: "Chave comum: id_pedido", certo: true, falta: "Sem a chave comum, Vendas não consegue cruzar pedidos com pagamentos." },
  { nome: "Caminho para pedir acesso", certo: true, falta: "Sem um caminho de acesso, quem precisa do dado fica na porta." },
  { nome: "Logotipo colorido", porque: "Um logotipo bonito não deixa o dado mais confiável." },
  { nome: "Cópia enviada por e-mail toda semana", porque: "Cópias por e-mail desatualizam e se espalham sem controle." },
  { nome: "Senha compartilhada no grupo", porque: "Senha compartilhada é falha de segurança, não acesso combinado." }
];

const catalogoEstradas = [
  { id: "pagamentos_feira", dono: "Financeiro", atualizado: "hoje, 18h", selo: "Certificado", desc: "Pagamentos e estornos da feira, um por linha", certo: true },
  { id: "pagamentos_teste", dono: "sem dono", atualizado: "há 3 meses", desc: "Dados inventados para testar o sistema", porque: "São dados de teste, sem dono. Os números não são reais." },
  { id: "pagamentos_2023", dono: "Financeiro", atualizado: "há 1 ano", selo: "Descontinuado", desc: "Pagamentos do sistema antigo", porque: "A placa avisa: descontinuado e sem atualização há um ano." },
  { id: "planilha_pagtos_final.xlsx", dono: "sem dono", atualizado: "desconhecido", desc: "Cópia feita por alguém, sem descrição", porque: "Uma cópia sem dono e sem data: ninguém garante que está certa." },
  { id: "pedidos_confirmados", dono: "Vendas", atualizado: "hoje, 18h", selo: "Certificado", desc: "Pedidos tratados da prateleira", porque: "Esses são os pedidos de Vendas, o outro lado do cruzamento. Procuramos os pagamentos." },
  { id: "campanhas_feira", dono: "Marketing", atualizado: "ontem", desc: "Campanhas e canais de divulgação", porque: "Essa placa leva às campanhas do Marketing." }
];

const credenciais = [
  { id: "visitante", nome: "Visitante da feira", detalhe: "Sem cadastro", porque: "Cancela fechada: visitante não pode ver pagamentos. A placa do catálogo mostra como pedir acesso ao Financeiro." },
  { id: "robo", nome: "Robô do Marketing", detalhe: "Permissão só para campanhas", porque: "Cancela fechada: o robô pode ver campanhas, não pagamentos. Cada um passa só por onde precisa." },
  { id: "marina", nome: "Marina, a guia", detalhe: "Acesso aprovado pelo Financeiro, dono dos pagamentos", certo: true }
];

const chavesEncontro = [
  { nome: "id_pedido", certo: true },
  { nome: "nome do cliente", porque: "Dois pedidos são da Ana, e quem paga nem sempre é quem pediu: o #203 foi pago pelo Pedro." },
  { nome: "valor", porque: "O #203 e o #205 custaram R$ 18. Pelo valor, os dois se confundiriam." }
];

const feitosResumo = [
  { texto: "Guardou o reenvio sem apagar nada", parada: "lago" },
  { texto: "Tirou as cópias e o estorno da conta", parada: "mercado" },
  { texto: "Deixou recalcular tudo a partir dos originais", parada: "predio" },
  { texto: "Mostrou ao Financeiro só os campos que importam", parada: "lojas" },
  { texto: "Deu um dono aos dados de pagamento", parada: "bairros" },
  { texto: "Achou os pagamentos e liberou o cruzamento com segurança", parada: "estradas" }
];

// ---------- Pequenos componentes ----------

const opcao = (acao, valor, conteudo, extra = "") => `<button type="button" class="m-opcao ${extra}" data-m="${acao}" data-v="${valor}">${conteudo}</button>`;
const passo = (atual, total, rotulo) => `<div class="m-passos" aria-label="Etapa ${atual} de ${total}">${Array.from({ length: total }, (_, i) => `<i class="${i < atual ? "on" : ""}"></i>`).join("")}<span>${rotulo}</span></div>`;
const persona = (quem, texto, contagem = "") => `<div class="m-pedido"><span class="m-quem">${quem}</span><p>“${texto}”</p>${contagem ? `<small>${contagem}</small>` : ""}</div>`;

function cartaoPista(id) {
  const m = missoes[id];
  const ordem = paradasComPista().findIndex((p) => p.id === id) + 1;
  return `<div class="m-pista">${icon("bulb")}<div><strong>Pista ${ordem} de ${paradasComPista().length} no caderno ${estrelas(pistas[id])}</strong><p>${m.pista}</p></div></div>`;
}

// ---------- Missões ----------

const missoes = {
  chuva: {
    titulo: "Pegue os rastros do #205", icone: "rain", cor: "blue",
    objetivo: "Toque só nas gotas do pedido #205. Depois, ponha os rastros na ordem em que aconteceram.",
    abertura: "As gotas estão caindo! Leia o número no alto de cada uma e pegue só as do #205.",
    pista: "O #205 foi pago e depois estornado: ele aparece nas fichas, mas não é venda.",
    dicas: [
      "Cada gota mostra o número do pedido no alto. Deixe passar as que não são do #205.",
      "São quatro gotas do #205: um clique, um pagamento, uma mensagem e um estorno.",
      "Para ordenar, pense na vida real: escolher, pagar, se arrepender e receber o dinheiro de volta.",
      "A chuva está rápida? Use o botão “Pausar a chuva”."
    ],
    iniciar: () => ({ fase: "pegar", pegas: [], ordem: [], pausado: false, gotas: shuffle(gotasChuva), restantes: [] }),
    view(s) {
      if (s.fase === "pegar") {
        const caindo = s.gotas.filter((g) => !s.pegas.includes(g.id));
        return `${passo(1, 2, "Pegue as gotas do #205")}
          <div class="ceu ${s.pausado ? "pausado" : ""}" id="ceu">
            ${caindo.map((g) => {
              const i = s.gotas.indexOf(g);
              return `<button type="button" class="gota ${g.cor}" data-m="pegar" data-v="${g.id}" style="--x:${(i % 4) * 25 + 1.5}%;--y:${i < 4 ? 6 : 52}%;--atraso:${(-i * 1.35).toFixed(2)}s">
                ${icon(g.icone)}<b>${g.pedido ? "#" + g.pedido : "Feira"}</b><span>${g.texto}</span></button>`;
            }).join("")}
          </div>
          <div class="m-barra"><span id="m-bandeja">${this.bandeja(s)}</span>
            <button type="button" class="text-button" data-m="pausar" aria-pressed="${s.pausado}">${s.pausado ? "Soltar a chuva" : "Pausar a chuva"}</button></div>`;
      }
      const restantes = s.restantes.filter((id) => !s.ordem.includes(id));
      return `${passo(2, 2, "Ordene os rastros")}
        <p class="m-instrucao">Monte a linha do tempo: toque nos rastros do primeiro ao último, na ordem em que aconteceram.</p>
        <ol class="m-linha">${s.ordem.map((id) => { const g = gotasChuva.find((x) => x.id === id); return `<li class="${g.cor}">${icon(g.icone)}<span>${g.texto}</span><time>${g.hora}</time></li>`; }).join("")}
          ${restantes.length ? `<li class="m-vazio">?</li>` : ""}</ol>
        <div class="m-grade">${restantes.map((id) => { const g = gotasChuva.find((x) => x.id === id); return opcao("ordenar", id, `${colorIcon(g.icone, g.cor)}<span>${g.texto}</span>`); }).join("")}</div>`;
    },
    bandeja(s) {
      return `Na bandeja: ${[0, 1, 2, 3].map((i) => `<i class="${i < s.pegas.length ? "on" : ""}"></i>`).join("")} ${s.pegas.length} de 4`;
    },
    acao(s, acao, valor, alvo) {
      if (acao === "pausar") {
        s.pausado = !s.pausado;
        document.getElementById("ceu").classList.toggle("pausado", s.pausado);
        alvo.setAttribute("aria-pressed", String(s.pausado));
        alvo.textContent = s.pausado ? "Soltar a chuva" : "Pausar a chuva";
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
          acertou(s, `Peguei! ${g.texto}. ${s.pegas.length === 3 ? "Falta 1" : `Faltam ${4 - s.pegas.length}`}.`);
          const proximo = alvo.nextElementSibling || alvo.previousElementSibling;
          alvo.remove();
          document.getElementById("m-bandeja").innerHTML = this.bandeja(s);
          proximo?.focus({ preventScroll: true });
          return "parcial";
        }
        s.fase = "ordenar";
        s.restantes = shuffle(s.pegas);
        acertou(s, "Todas as gotas do #205 na bandeja! Agora vamos montar a linha do tempo.");
        return;
      }
      if (acao === "ordenar") {
        const g = gotasChuva.find((x) => x.id === valor);
        if (g.ordem !== s.ordem.length) return errou(s, s.ordem.length === 0 ? "Comece pelo começo: antes de tudo, o cliente escolheu o pão no site." : g.cedo);
        s.ordem.push(g.id);
        if (s.ordem.length < 4) return acertou(s, `Isso! Às ${g.hora}: ${g.texto[0].toLowerCase()}${g.texto.slice(1)}.`);
        concluir(s, "Caso do #205 desvendado: pago às 09:55 e estornado às 10:41. O dinheiro voltou para o cliente, então esse pedido não pode entrar na conta de vendas!");
      }
    },
    final(s) {
      return `<ol class="m-linha m-linha-final">${gotasChuva.filter((g) => g.pedido === "205").map((g) => `<li class="${g.cor}">${icon(g.icone)}<span>${g.texto}</span><time>${g.hora}</time></li>`).join("")}</ol>`;
    }
  },

  lago: {
    titulo: "Ache as entregas do caixa", icone: "lake", cor: "blue",
    objetivo: "Selecione os 3 arquivos que o caixa da feira enviou neste domingo.",
    abertura: "Quanto arquivo! Os nomes não ajudam muito… Que tal acender as etiquetas?",
    pista: "O caixa reenviou #202 e #207 quando a internet caiu: essas fichas chegaram em dobro.",
    dicas: [
      "Acenda as etiquetas: elas mostram de onde veio cada arquivo e quando chegou.",
      "Procure a fonte “Caixa da feira” e a data “Este domingo”.",
      "Cuidado com o lote_c.csv: ele é do caixa, mas de outro dia.",
      "No lago, nada é apagado nem corrigido. Quem limpa os dados é a próxima parada."
    ],
    iniciar: () => ({ fase: "buscar", etiquetas: false, marcados: [], arquivos: shuffle(arquivosLago), opcoes: shuffle(destinoLago.map((_, i) => i)) }),
    view(s) {
      if (s.fase === "buscar") {
        return `${passo(1, 2, "Encontre os arquivos")}
          <div class="m-barra"><button type="button" class="m-interruptor" data-m="etiquetas" aria-pressed="${s.etiquetas}">${icon("tag")} ${s.etiquetas ? "Etiquetas acesas" : "Acender etiquetas (metadados)"}</button></div>
          <div class="m-arquivos ${s.etiquetas ? "com-etiqueta" : ""}">${s.arquivos.map((a) => `<button type="button" class="m-arquivo" data-m="marcar" data-v="${a.id}" aria-pressed="${s.marcados.includes(a.id)}">
            ${icon(a.icone)}<strong>${a.nome}</strong>
            ${s.etiquetas ? `<small><b>Fonte:</b> ${a.fonte}</small><small><b>Chegou:</b> ${a.quando}</small><small><b>Conteúdo:</b> ${a.conteudo}</small>` : `<small class="m-sem-etiqueta">sem etiqueta</small>`}
          </button>`).join("")}</div>
          <div class="m-acoes"><button type="button" class="button primary" data-m="conferir" ${s.marcados.length ? "" : "disabled"}>Conferir seleção (${s.marcados.length} de 3)</button></div>`;
      }
      return `${passo(2, 2, "Decida o destino do reenvio")}
        <div class="m-arquivos com-etiqueta m-achados">${arquivosLago.filter((a) => a.certo).map((a) => `<div class="m-arquivo ${a.id === "b1" ? "destaque" : ""}">${icon(a.icone)}<strong>${a.nome}</strong><small>${a.quando}</small><small>${a.conteudo}</small></div>`).join("")}</div>
        <p class="m-instrucao"><strong>O reenvio repete as fichas #202 e #207. O que o lago faz com ele?</strong></p>
        <div class="m-lista">${s.opcoes.map((i) => opcao("destino", i, destinoLago[i].texto)).join("")}</div>`;
    },
    acao(s, acao, valor) {
      if (acao === "etiquetas") {
        s.etiquetas = !s.etiquetas;
        if (s.etiquetas) acertou(s, "Agora sim! Fonte, data e conteúdo são metadados: as etiquetas que permitem achar as coisas no lago.");
        return;
      }
      if (acao === "marcar") {
        if (s.marcados.includes(valor)) s.marcados = s.marcados.filter((id) => id !== valor);
        else if (s.marcados.length < 3) s.marcados.push(valor);
        else falar(s, "Já tem 3 arquivos marcados. Desmarque um para trocar.", "✋");
        return;
      }
      if (acao === "conferir") {
        if (s.marcados.length !== 3) return falar(s, `Marque exatamente 3 arquivos. Agora são ${s.marcados.length}.`, "✋");
        const errado = arquivosLago.find((a) => s.marcados.includes(a.id) && !a.certo);
        if (errado) return errou(s, errado.porque + (s.etiquetas ? "" : " Acenda as etiquetas para ver a origem de cada arquivo."));
        s.fase = "destino";
        return acertou(s, "Achou! Repare no terceiro: lote_b (1).csv chegou às 11h05. A internet caiu e o caixa mandou as fichas #202 e #207 de novo.");
      }
      if (acao === "destino") {
        const escolha = destinoLago[Number(valor)];
        if (!escolha.certo) return errou(s, escolha.porque);
        concluir(s, "Isso! O lago é o arquivo de provas da cidade: guarda tudo como chegou. E já sabemos por que o painel viu fichas a mais.");
      }
    },
    final() {
      return `<div class="m-arquivos com-etiqueta m-achados">${arquivosLago.filter((a) => a.certo).map((a) => `<div class="m-arquivo ${a.id === "b1" ? "destaque" : ""}">${icon(a.icone)}<strong>${a.nome}</strong><small>${a.conteudo}</small></div>`).join("")}</div>`;
    }
  },

  mercado: {
    titulo: "A esteira de tratamento", icone: "warehouse", cor: "peach",
    objetivo: "As 12 fichas passam uma a uma. Decida: prateleira ou fora da conta?",
    abertura: "Esteira ligada! Lembre das pistas: teve um estorno e um reenvio.",
    pista: "Regra da prateleira: pedido pago, sem estorno e contado uma vez. Resultado: 9 pedidos.",
    dicas: [
      "Olhe a situação da ficha: estornado quer dizer que o dinheiro voltou.",
      "Antes de mandar para a prateleira, confira se aquele número já está lá.",
      "Fichas que vieram do reenvio são cópias de pedidos que talvez já estejam na prateleira."
    ],
    iniciar: () => ({ fila: shuffle(fichasFeira), i: 0, dentro: [], fora: [] }),
    view(s) {
      const f = s.fila[s.i];
      return `<div class="pipeline">${icon("lake")}<span>Extrair</span><i></i>${icon("filter")}<span>Transformar</span><i></i>${icon("warehouse")}<span>Carregar</span></div>
        <div class="esteira">
          <div class="esteira-fila" aria-hidden="true">${s.fila.slice(s.i + 1, s.i + 6).map(() => "<i></i>").join("")}</div>
          <div class="ficha ${f.status === "Estornado" ? "estornada" : ""}" data-foco tabindex="-1">
            <small>Ficha ${s.i + 1} de 12</small>
            <strong>#${f.id}</strong>
            <span class="ficha-status">${f.status}</span>
            <small>${icon("table")} ${f.origem}</small>
          </div>
        </div>
        <div class="m-decisao">
          <button type="button" class="button primary" data-m="decidir" data-v="dentro">${icon("check")} Prateleira</button>
          <button type="button" class="button secondary" data-m="decidir" data-v="fora">✕ Fora da conta</button>
        </div>
        ${this.prateleiras(s)}`;
    },
    prateleiras(s) {
      return `<div class="m-prateleiras">
        <div><strong>${icon("warehouse")} Prateleira · ${s.dentro.length}</strong><p>${s.dentro.map((id) => `<span class="m-chip ok">#${id}</span>`).join("") || "<em>vazia</em>"}</p></div>
        <div><strong>✕ Fora da conta · ${s.fora.length}</strong><p>${s.fora.map(([id, motivo]) => `<span class="m-chip fora" title="${motivo}">#${id} <small>${motivo}</small></span>`).join("") || "<em>nada ainda</em>"}</p></div>
      </div>`;
    },
    acao(s, acao, valor) {
      const f = s.fila[s.i];
      const repetida = s.dentro.includes(f.id);
      const certo = f.status === "Estornado" || repetida ? "fora" : "dentro";
      if (valor !== certo) {
        if (f.status === "Estornado") return errou(s, "O #205 foi estornado: o dinheiro voltou para o cliente. Estornado não é venda.");
        if (repetida) return errou(s, `O #${f.id} já está na prateleira${f.origem.includes("reenvio") ? ". Esta é a cópia que chegou no reenvio" : ", porque a cópia do reenvio passou antes"}: contar de novo inflaria o total.`);
        return errou(s, `O #${f.id} foi pago e ainda não está na prateleira. Se ficar de fora, o total fica menor que a realidade.`);
      }
      if (certo === "dentro") {
        s.dentro.push(f.id);
        acertou(s, `#${f.id} pago e contado uma vez: prateleira!`);
      } else if (f.status === "Estornado") {
        s.fora.push([f.id, "estorno"]);
        acertou(s, "Exato: o #205 foi estornado, então fica fora da conta.");
      } else {
        s.fora.push([f.id, "cópia"]);
        acertou(s, f.origem.includes("reenvio") ? `Boa! O #${f.id} já estava na prateleira: essa é a cópia do reenvio.` : `Boa! O #${f.id} já entrou pela cópia do reenvio. Cada pedido conta uma vez só.`);
      }
      s.i += 1;
      if (s.i === s.fila.length) concluir(s, "Prateleira pronta: 9 pedidos confirmados! Viu só? 12 fichas viraram 9 pedidos depois do tratamento.");
    },
    final(s) { return this.prateleiras(s); }
  },

  predio: {
    titulo: "O elevador do Lakehouse", icone: "building", cor: "mint",
    objetivo: "Leia o pedido de cada pessoa e leve o elevador ao andar certo.",
    abertura: "Primeira pessoa na portaria! Lembre: no subsolo ficam os originais, no térreo os dados limpos e na cobertura os números prontos. Para qual andar ela vai?",
    pista: "Os originais continuam no subsolo: qualquer número pode ser conferido e recalculado sem pedir nada de novo.",
    dicas: [
      "Quem quer um número pronto vai para a cobertura (ouro).",
      "Quem precisa de uma lista limpa, linha por linha, fica no térreo (prata).",
      "Quem quer a prova original, do jeito que chegou, desce ao subsolo (bronze)."
    ],
    iniciar: () => ({ fila: [...shuffle(pedidosPredio).slice(0, 4), regraMudou], i: 0, andar: 0, de: 0, entregue: false }),
    view(s) {
      const p = s.fila[s.i];
      return `<div class="predio">
          <div class="poco" aria-hidden="true"><div class="cabine" style="--andar:${s.de}">🛗</div></div>
          <div class="andares">${[2, 1, 0].map((n) => { const a = andaresPredio[n]; return `<button type="button" class="andar ${a.cor} ${s.entregue && s.andar === n ? "chegou" : ""}" data-m="andar" data-v="${n}" ${s.entregue ? "disabled" : ""}>
            ${icon(a.icone)}<span><strong>${a.nome}</strong><small>${a.detalhe}</small></span></button>`; }).join("")}</div>
        </div>
        ${persona(p.quem, p.pede, `Pedido ${s.i + 1} de ${s.fila.length}`)}
        ${s.entregue ? `<div class="m-acoes"><button type="button" class="button primary" data-m="proximo">${s.i + 1 === s.fila.length ? "Ver a pista" : "Próxima pessoa"} ${icon("arrow")}</button></div>` : ""}`;
    },
    depois(s, caixa) {
      const cabine = caixa.querySelector(".cabine");
      if (!cabine || s.de === s.andar) return;
      requestAnimationFrame(() => requestAnimationFrame(() => cabine.style.setProperty("--andar", s.andar)));
      s.de = s.andar;
    },
    acao(s, acao, valor) {
      if (acao === "proximo") {
        if (s.i + 1 === s.fila.length) return concluir(s, "Todo mundo atendido! E repare na última: como os originais ficam no subsolo, uma regra nova não obriga ninguém a pedir os arquivos de novo.");
        s.i += 1;
        s.entregue = false;
        return falar(s, "Próxima pessoa na portaria. Para qual andar?", "🛗");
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
      return `<div class="m-antes"><strong>${icon("truck")} Antes deste prédio</strong><p>Um caminhão copiava os dados do lago para o supermercado toda noite. Se a regra mudasse, era preciso esperar a próxima viagem. Agora os três andares dividem a mesma base.</p></div>`;
    }
  },

  lojas: {
    titulo: "Balcão das vitrines", icone: "shop", cor: "gold",
    objetivo: "Mande cada pessoa da fila para a vitrine certa. Depois, monte a vitrine do Financeiro.",
    abertura: "Fila no balcão! Leia a pergunta de cada pessoa e escolha a vitrine que responde.",
    pista: "O painel da Dona Lu lia as fichas cruas, direto do lago. A vitrine certa mostra os pedidos já tratados: 9.",
    dicas: [
      "Campanha, canal ou clique? Vitrine do Marketing.",
      "Produto, pedido ou horário de venda? Vitrine de Vendas.",
      "Dinheiro, pagamento ou estorno? Vitrine do Financeiro.",
      "Na vitrine do Financeiro, só entra o que ajuda a conferir pagamentos. Dado sensível fica de fora."
    ],
    iniciar: () => ({ fase: "fila", fila: shuffle(filaLojas).slice(0, 5), i: 0, campos: shuffle(camposVitrine.map((c) => c.nome)), marcados: [] }),
    view(s) {
      if (s.fase === "fila") {
        const p = s.fila[s.i];
        return `${passo(1, 2, "Atenda a fila")}
          ${persona(p.quem, p.pergunta, `Pessoa ${s.i + 1} de ${s.fila.length}`)}
          <div class="m-lojas">${lojasFeira.map((l, i) => `<button type="button" class="m-loja ${l.cor}" data-m="loja" data-v="${i}">${icon(l.icone)}<strong>${l.nome}</strong><small>${l.tema}</small></button>`).join("")}</div>`;
      }
      return `${passo(2, 2, "Monte a vitrine do Financeiro")}
        <p class="m-instrucao">A Nina vai conferir os pagamentos do domingo. Quais campos entram na vitrine dela?</p>
        <div class="m-chips">${s.campos.map((nome) => `<button type="button" class="m-campo" data-m="campo" data-v="${nome}" aria-pressed="${s.marcados.includes(nome)}">${nome}</button>`).join("")}</div>
        <div class="m-acoes"><button type="button" class="button primary" data-m="vitrine" ${s.marcados.length ? "" : "disabled"}>Abrir a vitrine</button></div>`;
    },
    acao(s, acao, valor) {
      if (acao === "loja") {
        const p = s.fila[s.i];
        const escolha = Number(valor);
        if (escolha !== p.loja) return errou(s, `A ${lojasFeira[escolha].nome} mostra ${lojasFeira[escolha].tema}. Essa pergunta precisa de ${lojasFeira[p.loja].tema}.`);
        s.i += 1;
        if (s.i === s.fila.length) {
          s.fase = "vitrine";
          return acertou(s, "Fila atendida! Agora a vitrine mais importante para o nosso mistério: a do Financeiro.");
        }
        return acertou(s, `Isso! A ${lojasFeira[p.loja].nome} responde. Próxima pessoa!`);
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
        concluir(s, "Vitrine aprovada: 9 vendas e 1 estorno, sem dado sensível. E achei o furo: o painel da Dona Lu contava as fichas cruas do lago, com cópia e estorno.");
      }
    },
    final() {
      return `<div class="m-vitrine"><strong>${icon("receipt")} Vitrine do Financeiro</strong>
        <table><thead><tr><th>id_pedido</th><th>valor pago</th><th>situação</th><th>data</th></tr></thead>
        <tbody><tr><td>#204</td><td>R$ 15</td><td>Pago</td><td>domingo</td></tr><tr><td>#205</td><td>R$ 18</td><td class="m-alerta">Estornado</td><td>domingo</td></tr><tr><td>#206</td><td>R$ 12</td><td>Pago</td><td>domingo</td></tr></tbody></table></div>`;
    }
  },

  bairros: {
    titulo: "Central de chamados", icone: "people", cor: "violet",
    objetivo: "Encaminhe cada problema para o bairro que cuida daquele dado. Depois, carimbe o produto de dados do Financeiro.",
    abertura: "Chegou o primeiro chamado! Quem conhece esse dado melhor que ninguém?",
    pista: "O estorno é do Financeiro: ele cuida dos pagamentos e avisa Vendas pelo mesmo id_pedido.",
    dicas: [
      "Pergunte: qual equipe produz esse dado no dia a dia?",
      "A prefeitura é a fila antiga. No Mesh, o chamado vai direto para quem cuida.",
      "Um produto de dados tem dono, descrição, atualização combinada, chave comum e caminho de acesso."
    ],
    iniciar: () => ({ fase: "chamados", fila: shuffle(chamadosBairros).slice(0, 4), i: 0, itens: shuffle(seloProduto.map((c) => c.nome)), marcados: [] }),
    view(s) {
      if (s.fase === "chamados") {
        const c = s.fila[s.i];
        return `${passo(1, 2, "Encaminhe os chamados")}
          <div class="m-chamado"><small>Chamado ${s.i + 1} de ${s.fila.length}</small><p>${c.texto}</p></div>
          <div class="m-lojas m-bairros">${bairrosFeira.map((b, i) => `<button type="button" class="m-loja ${b.cor} ${b.central ? "central" : ""}" data-m="bairro" data-v="${i}">${icon(b.icone)}<strong>${b.nome}</strong><small>${b.cuida}</small></button>`).join("")}</div>`;
      }
      return `${passo(2, 2, "Carimbe o produto de dados")}
        <p class="m-instrucao">“Pagamentos da feira” vai virar um produto de dados do Financeiro. O que ele precisa ter?</p>
        <div class="m-chips">${s.itens.map((nome) => `<button type="button" class="m-campo" data-m="item" data-v="${nome}" aria-pressed="${s.marcados.includes(nome)}">${nome}</button>`).join("")}</div>
        <div class="m-acoes"><button type="button" class="button primary" data-m="carimbar" ${s.marcados.length ? "" : "disabled"}>Carimbar o produto</button></div>`;
    },
    acao(s, acao, valor) {
      if (acao === "bairro") {
        const c = s.fila[s.i];
        const b = bairrosFeira[Number(valor)];
        if (b.central) return errou(s, "A prefeitura até ajudaria, mas o chamado entraria no fim da fila. Pense: qual bairro produz esse dado?");
        if (Number(valor) !== c.bairro) return errou(s, `${b.nome} cuida de ${b.cuida}. Esse problema é de outro bairro.`);
        s.i += 1;
        if (s.i === s.fila.length) {
          s.fase = "selo";
          return acertou(s, "Chamados resolvidos direto na fonte, sem fila! Agora vamos oficializar o produto de pagamentos.");
        }
        return acertou(s, `Certo! ${b.nome} cuida de ${b.cuida}. Próximo chamado.`);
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
        concluir(s, "Produto carimbado! O Financeiro agora é dono dos pagamentos, avisa Vendas pelo id_pedido e o estorno do #205 não se perde mais.");
      }
    },
    final() {
      return `<div class="m-selo"><span>✓</span><div><strong>Pagamentos da feira</strong><small>Dono: Financeiro · Atualiza todo dia às 18h · Chave: id_pedido · Acesso: pedido no catálogo</small></div></div>`;
    }
  },

  estradas: {
    titulo: "Rota até os pagamentos", icone: "route", cor: "rose",
    objetivo: "Ache os pagamentos no catálogo, passe pela cancela e escolha a coluna que liga pedidos e pagamentos.",
    abertura: "Primeira placa: o catálogo. Digite o que procuramos ou escolha na lista.",
    pista: "Com catálogo, acesso autorizado e a chave id_pedido, pedidos e pagamentos se encontram: 9 vendas confirmadas.",
    dicas: [
      "Procure uma placa com dono, atualização recente e selo de certificado.",
      "A cancela só abre para quem tem permissão para ver pagamentos.",
      "A coluna do cruzamento precisa apontar para um pedido só, sem confusão."
    ],
    iniciar: () => ({ etapa: 0, busca: "", lista: shuffle(catalogoEstradas), creds: shuffle(credenciais), chaves: shuffle(chavesEncontro), cancela: "" }),
    view(s) {
      if (s.etapa === 0) {
        return `${this.trilha(s)}
          <label class="m-busca">${icon("filter")}<span class="sr-only">Buscar no catálogo</span><input type="search" data-m-busca placeholder="Buscar no catálogo… (ex.: pagamentos)" value="${esc(s.busca)}" autocomplete="off"></label>
          <div class="m-lista" id="m-resultados">${this.resultados(s)}</div>`;
      }
      if (s.etapa === 1) {
        return `${this.trilha(s)}
          <div class="cancela ${s.cancela}" aria-hidden="true"><span class="cancela-poste"></span><span class="cancela-barra"></span><span class="cancela-placa">pagamentos_feira</span></div>
          <p class="m-instrucao">Quem está pedindo para passar?</p>
          <div class="m-lista">${s.creds.map((c) => opcao("credencial", c.id, `${icon("lock")}<span><strong>${c.nome}</strong><small>${c.detalhe}</small></span>`)).join("")}</div>`;
      }
      return `${this.trilha(s)}
        <div class="cancela ${s.abriu ? "aberta" : ""}" aria-hidden="true"><span class="cancela-poste"></span><span class="cancela-barra"></span><span class="cancela-placa">acesso liberado</span></div>
        <p class="m-instrucao">As duas tabelas vão se encontrar. Por qual coluna ligar cada pedido ao seu pagamento?</p>
        <div class="m-tabelas">
          <table><caption>pedidos_confirmados · Vendas</caption><thead><tr><th>id_pedido</th><th>cliente</th><th>valor</th></tr></thead>
            <tbody><tr><td>#203</td><td>Ana</td><td>R$ 18</td></tr><tr><td>#205</td><td>Ana</td><td>R$ 18</td></tr><tr><td>#208</td><td>Léo</td><td>R$ 12</td></tr></tbody></table>
          <table><caption>pagamentos_feira · Financeiro</caption><thead><tr><th>id_pedido</th><th>pagador</th><th>valor</th><th>situação</th></tr></thead>
            <tbody><tr><td>#203</td><td>Pedro</td><td>R$ 18</td><td>Pago</td></tr><tr><td>#205</td><td>Ana</td><td>R$ 18</td><td>Estornado</td></tr><tr><td>#208</td><td>Léo</td><td>R$ 12</td><td>Pago</td></tr></tbody></table>
        </div>
        <div class="m-lojas m-chaves">${s.chaves.map((c) => opcao("chave", c.nome, `${icon("route")}<strong>${c.nome}</strong>`)).join("")}</div>`;
    },
    trilha(s) {
      const etapas = ["Placa: achar", "Cancela: autorizar", "Cruzamento: juntar"];
      return `<ol class="m-trilha">${etapas.map((e, i) => `<li class="${i < s.etapa ? "feito" : i === s.etapa ? "agora" : ""}">${e}</li>`).join("")}</ol>`;
    },
    resultados(s) {
      const termo = normalizar(s.busca);
      const lista = s.lista.filter((d) => !termo || normalizar(`${d.id} ${d.desc} ${d.dono}`).includes(termo));
      if (!lista.length) return `<p class="m-instrucao">Nenhuma placa com “${esc(s.busca)}”. Tente “pagamentos”.</p>`;
      return lista.map((d) => opcao("dataset", d.id, `${icon("table")}<span><strong>${d.id}</strong><small>${d.desc}</small><small>Dono: ${d.dono} · Atualizado ${d.atualizado}${d.selo ? ` · <b class="${d.selo === "Certificado" ? "selo-ok" : "selo-alerta"}">${d.selo}</b>` : ""}</small></span>`)).join("");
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
        return acertou(s, "Placa certa: pagamentos_feira, do Financeiro, atualizado hoje e certificado. Agora, a cancela.");
      }
      if (acao === "credencial") {
        const c = credenciais.find((x) => x.id === valor);
        if (!c.certo) {
          s.cancela = "negada";
          return errou(s, c.porque);
        }
        s.etapa = 2;
        s.cancela = "";
        return acertou(s, "Cancela aberta! Eu tenho acesso aprovado pelo dono dos dados. Agora, o cruzamento: onde as duas tabelas se encontram.");
      }
      if (acao === "chave") {
        const c = chavesEncontro.find((x) => x.nome === valor);
        if (!c.certo) return errou(s, c.porque);
        concluir(s, "Cruzamento feito! Pedidos e pagamentos se encontraram pelo id_pedido, sem cópias e com acesso autorizado. O Financeiro tinha razão: 9 vendas.");
      }
    },
    final() {
      const linhas = ["201", "202", "203", "204", "205", "206", "207", "208", "209", "210"];
      return `<div class="m-resultado"><strong>${icon("check")} Resultado do cruzamento</strong>
        <p>${linhas.map((id) => `<span class="m-chip ${id === "205" ? "fora" : "ok"}">#${id} ${id === "205" ? "estornado" : "pago"}</span>`).join("")}</p>
        <p class="m-linhagem"><span>Caixa</span>${icon("arrow")}<span>Lago</span>${icon("arrow")}<span>Prateleira</span>${icon("arrow")}<span>Vitrine</span>${icon("arrow")}<span>Cruzamento</span></p></div>`;
    }
  },

  resumo: {
    titulo: "O veredito", icone: "check", cor: "mint",
    objetivo: "Monte a conta que explica o mistério. Depois, diga qual lugar da cidade ajudou em cada parte.",
    abertura: "Vamos lá, detetive! Use o caderno de pistas para montar a conta.",
    dicas: [
      "Cópias: quantas fichas chegaram em dobro no reenvio? Veja a pista do lago.",
      "Estornos: quantos pedidos tiveram o dinheiro devolvido? Veja a pista da chuva.",
      "Na segunda parte, lembre o macete: lago guarda, Warehouse confere, Lakehouse junta os dois, Mart recorta, Mesh dá dono e Fabric conecta."
    ],
    iniciar: () => ({ etapa: 0, conta: { copias: 0, estornos: 0, vendas: 12 }, feitos: shuffle(feitosResumo.map((_, i) => i)), escolhido: null, ligados: [] }),
    view(s) {
      const caderno = `<details class="m-caderno" ${s.etapa === 0 ? "open" : ""}><summary>${icon("bulb")} Caderno de pistas · ${totalPistas()} de ${paradasComPista().length}</summary>
        <ol>${paradasComPista().map((p) => `<li class="${pistas[p.id] ? "ok" : ""}">${pistas[p.id] ? missoes[p.id].pista : `<span>Pista da parada ${p.termo || p.lugar} ainda não coletada.</span> <button type="button" class="text-button" data-go="${p.id}">Ir buscar</button>`}</li>`).join("")}</ol></details>`;
      if (s.etapa === 0) {
        const numero = (campo, rotulo) => `<span class="m-numero"><button type="button" data-m="menos" data-v="${campo}" aria-label="Diminuir ${rotulo}">−</button><output aria-label="${rotulo}">${s.conta[campo]}</output><button type="button" data-m="mais" data-v="${campo}" aria-label="Aumentar ${rotulo}">+</button><small>${rotulo}</small></span>`;
        return `${caderno}${passo(1, 2, "Monte a conta")}
          <div class="m-conta"><span class="m-fixo"><output>12</output><small>fichas</small></span><b>−</b>${numero("copias", "cópias")}<b>−</b>${numero("estornos", "estornos")}<b>=</b>${numero("vendas", "vendas")}</div>
          <div class="m-acoes"><button type="button" class="button primary" data-m="conta">Conferir a conta</button></div>`;
      }
      const escolhido = s.escolhido;
      return `${caderno}${passo(2, 2, "Quem ajudou em cada parte?")}
        <p class="m-instrucao">Toque numa ação e depois no lugar da cidade que fez isso.</p>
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
        if (copias !== 2) return errou(s, "Confira as cópias: quantas fichas o caixa reenviou quando a internet caiu?");
        if (estornos !== 1) return errou(s, "Confira os estornos: quantos pedidos tiveram o dinheiro devolvido?");
        if (vendas !== 9) return errou(s, "Os pedaços estão certos! Agora é só fazer a conta: 12 − 2 − 1.");
        s.etapa = 1;
        return acertou(s, "12 − 2 − 1 = 9. A conta fecha! Agora, quem ajudou em cada parte da investigação?");
      }
      if (acao === "feito") {
        s.escolhido = Number(valor);
        return falar(s, `“${feitosResumo[s.escolhido].texto}”. Que lugar da cidade fez isso?`, "🤔");
      }
      if (acao === "conceito") {
        const f = feitosResumo[s.escolhido];
        const p = paradas.find((x) => x.id === valor);
        if (f.parada !== valor) return errou(s, `Não foi ${p.termo}. Macete desse lugar: ${p.macete}`);
        s.ligados.push(s.escolhido);
        s.escolhido = null;
        if (s.ligados.length === feitosResumo.length) {
          return concluir(s, "Mistério resolvido! O painel contava fichas cruas: 12. Tirando 2 cópias do reenvio e 1 pedido estornado, sobram 9 vendas, exatamente o que o Financeiro mostrou. A Dona Lu agradece!");
        }
        return acertou(s, `Isso: ${p.termo}! ${feitosResumo.length - s.ligados.length === 1 ? "Falta 1" : `Faltam ${feitosResumo.length - s.ligados.length}`}.`);
      }
    },
    final() {
      const soma = paradasComPista().reduce((total, p) => total + (pistas[p.id] || 0), 0) + (pistas.resumo || 0);
      return `<div class="m-veredito"><p class="m-equacao">12 <small>fichas</small> − 2 <small>cópias</small> − 1 <small>estorno</small> = <b>9</b> <small>vendas</small></p>
        <p>Você somou <strong>${soma} de ${(paradasComPista().length + 1) * 3} estrelas</strong> no passeio.</p>
        <div class="m-acoes">${action("quiz", "Jogar o quiz", "primary", "check")}${action("cenarios", "Treinar em cenários reais", "secondary", "route")}<button type="button" class="text-button" data-quick>Desafio rápido de 3 perguntas</button></div></div>`;
    }
  }
};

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
  falar(s, texto + (s.estrelas === 3 ? " Sem nenhum erro: três estrelas!" : ""), "🎉");
  if (!tour.hidden) tour.innerHTML = renderTour();
}

function iniciarMissao(id, rejogar = false) {
  const m = missoes[id];
  missao.id = id;
  missao.s = { erros: 0, dica: 0, fala: m.abertura, humor: "👋", ...m.iniciar() };
  if (pistas[id] && !rejogar) {
    missao.s.revisao = true;
    falar(missao.s, "Você já resolveu esta missão. Quer jogar de novo? A ordem muda a cada vez.", "😉");
  }
}

function renderMissao(id) {
  iniciarMissao(id);
  return `<section class="activity missao" id="missao" data-missao="${id}" aria-labelledby="missao-titulo">
    <div id="missao-corpo">${corpoMissao()}</div>
    <div class="m-rodape">
      <div class="m-fala" aria-live="polite"><img src="${ASSETS.marina}" alt="" width="36" height="36"><p><span class="m-humor" aria-hidden="true">${missao.s.humor}</span> <span class="m-texto">${missao.s.fala}</span></p></div>
      <button type="button" class="text-button m-dica" data-m="dica" ${missao.s.revisao ? "hidden" : ""}>${icon("bulb")} Pedir dica</button>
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
      <div class="m-acoes"><button type="button" class="button secondary" data-m="rejogar">Jogar de novo</button></div>`;
  }
  if (s.fim) {
    const seguir = id === "resumo" ? "" : `<div class="m-acoes"><button type="button" class="text-button" data-m="rejogar">Jogar de novo</button>${action(proximaParada() === id ? "resumo" : proximaParada(), proximaParada() === "resumo" ? "Resolver o mistério" : "Próxima pista", "primary", "arrow")}</div>`;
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
  const texto = feitas === 0 ? "Começar a investigação" : feitas === total ? (pistas.resumo ? "Rever o veredito" : "Resolver o mistério") : "Continuar a investigação";
  return `<div class="caderno-home">${icon("bulb")}<div><strong>Caderno de pistas: ${feitas} de ${total}</strong>
    <progress max="${total}" value="${feitas}" aria-label="Pistas coletadas"></progress></div>${action(destino, texto, "secondary", "arrow")}</div>`;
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
    falar(missao.s, "De novo! A ordem mudou. " + missoes[missao.id].abertura, "👋");
  } else if (missoes[missao.id].acao(s, acao, valor, alvo) === "parcial") {
    return atualizarFala();
  }
  atualizarMissao(acao, valor);
});

document.addEventListener("input", (event) => {
  if (!event.target.matches("[data-m-busca]") || !missao.s) return;
  missoes[missao.id].busca?.(missao.s, event.target.value);
});
