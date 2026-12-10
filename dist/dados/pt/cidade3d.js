// Cidade em 3D: nomes dos lugares e textos de cada parada dos percursos (português).
// A ordem e a quantidade devem ser iguais às de cidade3d.js: só traduza os textos.

const textos3D = {
  lugares: {
    feira: ["Barraca da Dona Lu", ""],
    nuvem: ["Chuva de dados", "eventos e arquivos"],
    lago: ["Lago", "Data Lake"],
    esteira: ["Esteira", "ETL"],
    mercado: ["Supermercado", "Data Warehouse"],
    predio: ["Prédio", "Lakehouse"],
    lojas: ["Lojas", "Data Marts"],
    bairros: ["Bairros", "Data Mesh"],
    estradas: ["Estradas", "Data Fabric"],
    antena: ["Antena", "site e app"]
  },
  detalhes: [
    "Ouro · pronto",
    "Prata · limpo",
    "Bronze · original",
    "Marketing",
    "Vendas",
    "Financeiro",
    "Bairro de Vendas",
    "Bairro do Financeiro",
    "Bairro do Marketing",
    "Placa · catálogo",
    "Cancela · permissão"
  ],
  // Texto que aparece sobre a barraca, antes e depois de resolver o mistério.
  painelFeira: ["painel: 12 pedidos?", "painel: 9 pedidos ✓"],
  rotas: {
    lote: {
      nome: "Lote do caixa",
      sub: "ETL clássico: o arquivo do caixa vai para o lago, passa pela esteira, sobe para a prateleira e chega às vitrines.",
      etapas: [
        { titulo: "O caixa envia o lote", onde: "Barraca da Dona Lu",
          texto: "No fim da manhã, o caixa da feira manda um arquivo com as 12 fichas do domingo. Algumas vieram repetidas: a internet caiu e o caixa reenviou.",
          ms: "Uma atividade Copy data, num pipeline do Data Factory, busca o arquivo." },
        { titulo: "O original fica guardado", onde: "Lago · Data Lake",
          texto: "O arquivo cai no lago do jeito que chegou, com etiqueta de origem e data. Ninguém corrige o original: ele é a prova.",
          ms: "OneLake ou Azure Data Lake Storage, na pasta da camada bronze." },
        { titulo: "A esteira confere ficha por ficha", onde: "Esteira · ETL",
          texto: "As fichas passam uma a uma pelo arco de inspeção. As 2 cópias do reenvio (#202 e #207) e o pedido estornado (#205) caem na caixa vermelha: ficam fora da conta.",
          ms: "Um Dataflow Gen2 ou um notebook dentro do pipeline do Data Factory." },
        { titulo: "9 pedidos na prateleira", onde: "Supermercado · Data Warehouse",
          texto: "Só sobe para a prateleira o que passou pela esteira: uma linha por pedido confirmado, com a regra aplicada.",
          ms: "Tabela fato_pedidos no Fabric Warehouse, carregada com T-SQL." },
        { titulo: "Cada área vê o seu recorte", onde: "Vitrine do Financeiro · Data Mart",
          texto: "O Financeiro recebe só pagamentos e estornos, sem o telefone dos clientes.",
          ms: "Visões SQL e um modelo semântico só com o que o Financeiro usa." },
        { titulo: "O painel agora mostra 9", onde: "Painel da Dona Lu · Power BI",
          texto: "O painel passa a ler a prateleira, não as fichas cruas. Mistério resolvido: o Financeiro tinha razão, foram 9 pedidos.",
          ms: "Relatório do Power BI, atualizado pela última atividade do pipeline." }
      ]
    },
    clique: {
      nome: "Clique em tempo real",
      sub: "Streaming no Lakehouse: cada clique voa até o prédio e sobe do bronze ao ouro.",
      etapas: [
        { titulo: "Cada clique vira um evento", onde: "Antena · site e app",
          texto: "Quem visita a loja virtual gera eventos o tempo todo: viu o pão, pôs no carrinho, pagou. Eles voam direto, sem esperar juntar um lote.",
          ms: "Eventstream do Fabric (ou Azure Event Hubs) recebendo o fluxo." },
        { titulo: "Bronze: o evento como chegou", onde: "Subsolo bronze · Lakehouse",
          texto: "O evento é gravado bruto, numa tabela da camada bronze. Se a regra mudar, dá para recalcular tudo a partir daqui.",
          ms: "Tabela Delta num Lakehouse do Fabric, guardada no OneLake." },
        { titulo: "Prata: limpo e sem repetição", onde: "Térreo prata · Lakehouse",
          texto: "Um notebook tira os eventos repetidos, converte o horário de UTC para Brasília e liga cada clique ao cliente.",
          ms: "Notebook Spark (PySpark) agendado num pipeline." },
        { titulo: "Ouro: números prontos", onde: "Cobertura ouro · Lakehouse",
          texto: "Na cobertura ficam os resumos: vendas por hora, funil de conversão e produtos mais vistos.",
          ms: "Tabelas Delta agregadas, prontas para o Power BI." },
        { titulo: "Vendas acompanha ao vivo", onde: "Bairro de Vendas",
          texto: "A equipe de Vendas abre o painel e vê o movimento da última hora, lido direto da cobertura, sem cópia.",
          ms: "Power BI em modo Direct Lake lendo a camada ouro." }
      ]
    },
    produto: {
      nome: "Produto de dados",
      sub: "Mesh + Fabric: o dono publica, a placa mostra, a cancela libera e o cruzamento junta, sem cópia.",
      etapas: [
        { titulo: "O dono publica o produto", onde: "Bairro do Financeiro · Data Mesh",
          texto: "O bairro do Financeiro é dono dos pagamentos. Ele publica a tabela com descrição, contato e selo de certificado.",
          ms: "Workspace do domínio Financeiro, com o selo “Certificado” no catálogo do OneLake." },
        { titulo: "A placa mostra onde está", onde: "Placa · catálogo",
          texto: "A Marina procura “pagamentos” no catálogo e descobre onde a tabela mora, quem cuida e quando foi atualizada.",
          ms: "Catálogo do OneLake ou Microsoft Purview." },
        { titulo: "A cancela confere o acesso", onde: "Cancela · permissão",
          texto: "A cancela só abre porque o dono aprovou o acesso da Marina. Sem aprovação, o dado não passa.",
          ms: "Permissões do workspace e do OneLake, com login pelo Microsoft Entra ID." },
        { titulo: "Pedidos e pagamentos se encontram", onde: "Cruzamento · Data Fabric",
          texto: "No cruzamento, os pedidos (laranja, vindos do supermercado) e os pagamentos (verde) se juntam pelo id_pedido, sem ninguém copiar as tabelas.",
          ms: "Atalhos do OneLake e uma consulta no endpoint SQL." },
        { titulo: "Resposta confiável: 9 vendas", onde: "Vitrine de Vendas",
          texto: "O resultado chega à vitrine de Vendas: 9 vendas confirmadas, com a linhagem mostrando de onde veio cada número.",
          ms: "Relatório do Power BI, com a linhagem visível no Fabric." }
      ]
    }
  }
};
