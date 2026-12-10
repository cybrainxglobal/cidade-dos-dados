// Missões da Marina: dados da história e textos de cada missão (português).
// Os ids e as marcas (certo, estorno, reenvio, seloOk) são usados pela lógica do jogo: não traduza.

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
  { k: 5, id: "205", status: "Estornado", origem: "lote_a.csv + extrato", estorno: true },
  { k: 6, id: "206", status: "Pago", origem: "lote_b.csv" },
  { k: 7, id: "207", status: "Pago", origem: "lote_b.csv" },
  { k: 8, id: "208", status: "Pago", origem: "lote_b.csv" },
  { k: 9, id: "209", status: "Pago", origem: "lote_b.csv" },
  { k: 10, id: "210", status: "Pago", origem: "lote_b.csv" },
  { k: 11, id: "202", status: "Pago", origem: "lote_b (1).csv · reenvio", reenvio: true },
  { k: 12, id: "207", status: "Pago", origem: "lote_b (1).csv · reenvio", reenvio: true }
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
  { id: "pagamentos_feira", dono: "Financeiro", atualizado: "hoje, 18h", selo: "Certificado", seloOk: true, desc: "Pagamentos e estornos da feira, um por linha", certo: true },
  { id: "pagamentos_teste", dono: "sem dono", atualizado: "há 3 meses", desc: "Dados inventados para testar o sistema", porque: "São dados de teste, sem dono. Os números não são reais." },
  { id: "pagamentos_2023", dono: "Financeiro", atualizado: "há 1 ano", selo: "Descontinuado", desc: "Pagamentos do sistema antigo", porque: "A placa avisa: descontinuado e sem atualização há um ano." },
  { id: "planilha_pagtos_final.xlsx", dono: "sem dono", atualizado: "desconhecido", desc: "Cópia feita por alguém, sem descrição", porque: "Uma cópia sem dono e sem data: ninguém garante que está certa." },
  { id: "pedidos_confirmados", dono: "Vendas", atualizado: "hoje, 18h", selo: "Certificado", seloOk: true, desc: "Pedidos tratados da prateleira", porque: "Esses são os pedidos de Vendas, o outro lado do cruzamento. Procuramos os pagamentos." },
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

const textosMissoes = {
  chuva: {
    titulo: "Pegue os rastros do #205",
    objetivo: "Toque só nas gotas do pedido #205. Depois, ponha os rastros na ordem em que aconteceram.",
    abertura: "As gotas estão caindo! Leia o número no alto de cada uma e pegue só as do #205.",
    pista: "O #205 foi pago e depois estornado: ele aparece nas fichas, mas não é venda.",
    dicas: [
      "Cada gota mostra o número do pedido no alto. Deixe passar as que não são do #205.",
      "São quatro gotas do #205: um clique, um pagamento, uma mensagem e um estorno.",
      "Para ordenar, pense na vida real: escolher, pagar, se arrepender e receber o dinheiro de volta.",
      "A chuva está rápida? Use o botão “Pausar a chuva”."
    ],
  },

  lago: {
    titulo: "Ache as entregas do caixa",
    objetivo: "Selecione os 3 arquivos que o caixa da feira enviou neste domingo.",
    abertura: "Quanto arquivo! Os nomes não ajudam muito… Que tal acender as etiquetas?",
    pista: "O caixa reenviou #202 e #207 quando a internet caiu: essas fichas chegaram em dobro.",
    dicas: [
      "Acenda as etiquetas: elas mostram de onde veio cada arquivo e quando chegou.",
      "Procure a fonte “Caixa da feira” e a data “Este domingo”.",
      "Cuidado com o lote_c.csv: ele é do caixa, mas de outro dia.",
      "No lago, nada é apagado nem corrigido. Quem limpa os dados é a próxima parada."
    ],
  },

  mercado: {
    titulo: "A esteira de tratamento",
    objetivo: "As 12 fichas passam uma a uma. Decida: prateleira ou fora da conta?",
    abertura: "Esteira ligada! Lembre das pistas: teve um estorno e um reenvio.",
    pista: "Regra da prateleira: pedido pago, sem estorno e contado uma vez. Resultado: 9 pedidos.",
    dicas: [
      "Olhe a situação da ficha: estornado quer dizer que o dinheiro voltou.",
      "Antes de mandar para a prateleira, confira se aquele número já está lá.",
      "Fichas que vieram do reenvio são cópias de pedidos que talvez já estejam na prateleira."
    ],
  },

  predio: {
    titulo: "O elevador do Lakehouse",
    objetivo: "Leia o pedido de cada pessoa e leve o elevador ao andar certo.",
    abertura: "Primeira pessoa na portaria! Lembre: no subsolo ficam os originais, no térreo os dados limpos e na cobertura os números prontos. Para qual andar ela vai?",
    pista: "Os originais continuam no subsolo: qualquer número pode ser conferido e recalculado sem pedir nada de novo.",
    dicas: [
      "Quem quer um número pronto vai para a cobertura (ouro).",
      "Quem precisa de uma lista limpa, linha por linha, fica no térreo (prata).",
      "Quem quer a prova original, do jeito que chegou, desce ao subsolo (bronze)."
    ],
  },

  lojas: {
    titulo: "Balcão das vitrines",
    objetivo: "Mande cada pessoa da fila para a vitrine certa. Depois, monte a vitrine do Financeiro.",
    abertura: "Fila no balcão! Leia a pergunta de cada pessoa e escolha a vitrine que responde.",
    pista: "O painel da Dona Lu lia as fichas cruas, direto do lago. A vitrine certa mostra os pedidos já tratados: 9.",
    dicas: [
      "Campanha, canal ou clique? Vitrine do Marketing.",
      "Produto, pedido ou horário de venda? Vitrine de Vendas.",
      "Dinheiro, pagamento ou estorno? Vitrine do Financeiro.",
      "Na vitrine do Financeiro, só entra o que ajuda a conferir pagamentos. Dado sensível fica de fora."
    ],
  },

  bairros: {
    titulo: "Central de chamados",
    objetivo: "Encaminhe cada problema para o bairro que cuida daquele dado. Depois, carimbe o produto de dados do Financeiro.",
    abertura: "Chegou o primeiro chamado! Quem conhece esse dado melhor que ninguém?",
    pista: "O estorno é do Financeiro: ele cuida dos pagamentos e avisa Vendas pelo mesmo id_pedido.",
    dicas: [
      "Pergunte: qual equipe produz esse dado no dia a dia?",
      "A prefeitura é a fila antiga. No Mesh, o chamado vai direto para quem cuida.",
      "Um produto de dados tem dono, descrição, atualização combinada, chave comum e caminho de acesso."
    ],
  },

  estradas: {
    titulo: "Rota até os pagamentos",
    objetivo: "Ache os pagamentos no catálogo, passe pela cancela e escolha a coluna que liga pedidos e pagamentos.",
    abertura: "Primeira placa: o catálogo. Digite o que procuramos ou escolha na lista.",
    pista: "Com catálogo, acesso autorizado e a chave id_pedido, pedidos e pagamentos se encontram: 9 vendas confirmadas.",
    dicas: [
      "Procure uma placa com dono, atualização recente e selo de certificado.",
      "A cancela só abre para quem tem permissão para ver pagamentos.",
      "A coluna do cruzamento precisa apontar para um pedido só, sem confusão."
    ],
  },

  resumo: {
    titulo: "O veredito",
    objetivo: "Monte a conta que explica o mistério. Depois, diga qual lugar da cidade ajudou em cada parte.",
    abertura: "Vamos lá, detetive! Use o caderno de pistas para montar a conta.",
    dicas: [
      "Cópias: quantas fichas chegaram em dobro no reenvio? Veja a pista do lago.",
      "Estornos: quantos pedidos tiveram o dinheiro devolvido? Veja a pista da chuva.",
      "Na segunda parte, lembre o macete: lago guarda, Warehouse confere, Lakehouse junta os dois, Mart recorta, Mesh dá dono e Fabric conecta."
    ],
  }
};
