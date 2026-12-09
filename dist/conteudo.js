const paradas = [
  {
    id: "chuva", icon: "rain", color: "blue", titulo: "Chove dado todo dia", lugar: "A chuva de dados",
    guia: "Quando a feira abre, cada clique, foto e compra vira uma gotinha. Abra o guarda-chuva e toque nas gotas para ver o que chegou.",
    explicacao: "Um pedido pode deixar vários rastros. O clique registra uma intenção. O pagamento ajuda a verificar a compra. Uma mensagem pode indicar um cancelamento que ainda precisa ser confirmado.",
    macete: "Aconteceu alguma coisa? Pode ter ficado um rastro.",
    fundo: "Volume é a quantidade de dados. Variedade é a mistura de formatos, como texto, fotos e tabelas. Velocidade é o ritmo em que os dados chegam. Um único pedido pode aparecer em vários sistemas e cada rastro conta uma parte da história."
  },
  {
    id: "lago", icon: "lake", color: "blue", termo: "Data Lake", titulo: "O lago", lugar: "Lago",
    guia: "Toda aquela chuva deságua aqui. Vou pegar um balde. Será que você consegue descobrir quantos pedidos foram confirmados só olhando o que veio nele?",
    explicacao: "O Data Lake guarda arquivos e registros de vários formatos, muitas vezes bem próximos de como chegaram. Para responder à pergunta da feira, precisamos ligar os registros do mesmo pedido e conferir sua situação.",
    macete: "Lago lembra guardar o original.",
    fundo: "Guardar o original ajuda a investigar divergências e refazer análises quando a regra muda. Um lago pode ter áreas organizadas, um catálogo que descreve os arquivos e permissões. Sem esses cuidados, encontrar e interpretar os dados fica difícil.",
    x: 19, y: 36, ferramentas: [
      ["Microsoft", "OneLake", "O lago lógico do Microsoft Fabric. Pode reunir arquivos e tabelas em espaços de trabalho.", "Guardar fotos e arquivos originais da feira para consultar depois.", "Organize os arquivos por fonte e data. Controle quem tem acesso.", "https://learn.microsoft.com/en-us/fabric/onelake/onelake-overview/"],
      ["Google Cloud", "Cloud Storage", "Armazena arquivos como objetos agrupados em recipientes chamados buckets.", "Guardar as planilhas e as fotos da feira em áreas identificadas por origem.", "O armazenamento conserva os arquivos. A regra para descobrir pedidos confirmados vem na etapa de tratamento.", "https://docs.cloud.google.com/storage/docs/introduction"],
      ["AWS", "Amazon S3", "Armazena objetos em buckets e pode servir de base para um lago de dados.", "Receber arquivos de pagamento, registros de cliques e fotos em seus formatos originais.", "Combine o armazenamento com regras de acesso, nomes descritivos e um catálogo quando precisar encontrar os dados.", "https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html"]
    ]
  },
  {
    id: "mercado", icon: "warehouse", color: "peach", termo: "Data Warehouse", titulo: "O supermercado", lugar: "Supermercado",
    guia: "A cozinha de dados confere os pedidos, junta as cópias e põe as informações certas nas prateleiras. Você consegue separar as três fichas que não entram na conta?",
    explicacao: "O tratamento padroniza formatos e aplica regras, como contar um pedido confirmado uma única vez. O Data Warehouse organiza as tabelas para análises e relatórios, como comparar as vendas por dia.",
    macete: "Warehouse lembra prateleira com etiqueta, pronta para consultar.",
    fundo: "A preparação pode acontecer antes de carregar os dados (ETL) ou depois que entram na plataforma (ELT). Nos dois casos, a cidade precisa definir o que significa “confirmado”, verificar os dados e registrar como chegou ao total.",
    x: 50, y: 24, ferramentas: [
      ["Microsoft", "Fabric Warehouse", "Organiza dados em tabelas para consultas e relatórios. O Data Factory no Fabric pode mover e preparar os dados.", "Reunir pedidos e pagamentos em tabelas para calcular vendas por dia.", "Defina uma regra comum de confirmação e lembre que Data Factory é a esteira de tratamento.", "https://learn.microsoft.com/en-us/fabric/fundamentals/store-data"],
      ["Google Cloud", "BigQuery", "Inclui um armazém de dados gerenciado e permite analisar grandes tabelas com consultas.", "Cruzar pagamentos e pedidos e calcular o total diário com uma pergunta em SQL, uma linguagem para consultar tabelas.", "Documente a diferença entre pedido realizado, pago e confirmado.", "https://docs.cloud.google.com/bigquery/docs/introduction"],
      ["AWS", "Amazon Redshift", "É um serviço de armazém de dados para análises com SQL.", "Agrupar vendas por semana, produto e loja a partir de tabelas organizadas.", "Mantenha identificadores e datas consistentes para conseguir juntar tabelas com confiança.", "https://docs.aws.amazon.com/redshift/latest/dg/welcome.html"]
    ]
  },
  {
    id: "predio", icon: "building", color: "mint", termo: "Lakehouse", titulo: "O mesmo prédio", lugar: "Mesmo prédio",
    guia: "Antes, um caminhão levava os dados para o supermercado e às vezes pegava trânsito. Agora, o lago e as prateleiras dividem a mesma estrutura. Qual andar vamos visitar?",
    explicacao: "Um Lakehouse combina a flexibilidade do lago com recursos de análise e gerenciamento de tabelas. Os arquivos originais e as tabelas organizadas convivem sobre uma base integrada.",
    macete: "Lake + house. Pense em arquivos e tabelas no mesmo endereço.",
    fundo: "O endereço é uma metáfora para a base técnica compartilhada. Os arquivos de origem podem conviver com tabelas em formatos como Delta ou Iceberg, que ajudam ferramentas compatíveis a interpretar, atualizar e consultar os dados. A preparação e as permissões continuam existindo.",
    x: 81, y: 17, ferramentas: [
      ["Microsoft", "Fabric Lakehouse", "Usa o OneLake para guardar arquivos e tabelas Delta, com ferramentas para transformar e consultar dados.", "Conservar as fichas originais e disponibilizar uma tabela com os pedidos confirmados no mesmo ambiente.", "A equipe ainda precisa configurar o tratamento e decidir quem pode abrir cada camada.", "https://learn.microsoft.com/en-us/fabric/data-engineering/lakehouse-overview"],
      ["Google Cloud", "Lakehouse + BigQuery", "A arquitetura borderless Lakehouse usa formatos abertos como Apache Iceberg e permite consultar tabelas com mecanismos compatíveis, incluindo BigQuery.", "Manter arquivos e tabelas abertas em uma base integrada, com BigQuery consultando os pedidos preparados.", "Iceberg ajuda ferramentas compatíveis a interpretar arquivos como uma tabela que pode ser gerenciada.", "https://docs.cloud.google.com/lakehouse/docs/introduction"],
      ["AWS", "Lakehouse do Amazon SageMaker", "A arquitetura integra fontes como Amazon S3, S3 Tables e Amazon Redshift. Mecanismos como Athena podem consultar tabelas compatíveis.", "Conservar arquivos da feira no S3 e consultar os pedidos organizados em tabelas Iceberg.", "Catálogo e permissões ajudam a ligar a mesa de consulta aos dados certos.", "https://docs.aws.amazon.com/sagemaker-lakehouse-architecture/latest/userguide/lakehouse-s3-tables-integration.html"]
    ]
  },
  {
    id: "lojas", icon: "shop", color: "gold", termo: "Data Marts", titulo: "As lojas especializadas", lugar: "Lojas especializadas",
    guia: "A praça tem uma vitrine para cada assunto. Se você quer descobrir quais campanhas trouxeram clientes, em qual porta vai bater?",
    explicacao: "Um Data Mart é um recorte organizado para um público ou assunto. Marketing encontra suas campanhas, Vendas encontra seus produtos e Financeiro encontra seus pagamentos.",
    macete: "Mart = loja menor. Pergunte: esta vitrine serve a quem?",
    fundo: "Um mart pode ser um conjunto de tabelas ou de visões, que são consultas salvas apresentadas como tabelas. Seu recorte pode vir de um Warehouse ou Lakehouse. Compartilhar as definições dos números ajuda a manter as vitrines coerentes.",
    x: 38, y: 65, ferramentas: [
      ["Microsoft", "Visões no Fabric Warehouse", "Uma visão SQL expõe um recorte de tabelas para um público. Um relatório do Power BI pode apresentar esse recorte.", "Dar ao Marketing uma visão com campanhas e pedidos por canal, com os campos úteis para a equipe.", "O recorte organizado é o mart. O gráfico é uma forma de visualizar seus dados.", "https://learn.microsoft.com/en-us/fabric/fundamentals/store-data"],
      ["Google Cloud", "Visões autorizadas no BigQuery", "Permitem expor o resultado de uma consulta sem dar ao público acesso direto à tabela de origem.", "Mostrar a Financeiro os totais por meio de pagamento e limitar a exposição de outros detalhes.", "Defina as permissões da visão e selecione os campos que o público realmente precisa.", "https://docs.cloud.google.com/bigquery/docs/authorized-views"],
      ["AWS", "Visões no Amazon Redshift", "Uma visão apresenta o resultado de uma consulta salva. Pode oferecer um conjunto específico de linhas e colunas.", "Dar à equipe de Vendas uma vitrine com pedidos confirmados por produto.", "Revise as permissões da visão e as definições dos números que ela apresenta.", "https://docs.aws.amazon.com/redshift/latest/dg/r_CREATE_VIEW.html"]
    ]
  },
  {
    id: "bairros", icon: "people", color: "violet", termo: "Data Mesh", titulo: "Os bairros", lugar: "Bairros",
    guia: "A fila na prefeitura dobrou a esquina! Agora cada bairro tem sua equipe de dados. Descubra quem responde por um estorno que sumiu da feira.",
    explicacao: "No Mesh, as equipes que conhecem o assunto cuidam da qualidade, da atualização e da documentação dos dados que oferecem às outras áreas. A cidade combina regras em comum e oferece ferramentas compartilhadas.",
    macete: "Mesh pergunta: quem cuida?",
    fundo: "Bairro é um jeito de dizer domínio de negócio, como Financeiro. Tratar dados como produto significa ter responsável, público, documentação e compromisso de atualização. Uma plataforma de autosserviço e acordos em comum ajudam as equipes a trabalhar juntas.",
    x: 82, y: 62, ferramentas: [
      ["Microsoft", "Domínios no Microsoft Fabric", "Agrupam espaços de trabalho por área de negócio e ajudam a delegar algumas responsabilidades de governança.", "Organizar as áreas de Financeiro, Vendas e Marketing e identificar quem responde por cada produto de dados.", "O domínio no software apoia a organização. A equipe ainda assume a responsabilidade pela qualidade e pelo atendimento.", "https://learn.microsoft.com/en-us/fabric/governance/domains"],
      ["Google Cloud", "Produtos de dados no Knowledge Catalog", "A ferramenta antes chamada Dataplex Universal Catalog ajuda equipes a empacotar dados com descrições e acordos de uso.", "Financeiro publica os pagamentos com responsável, frequência de atualização e caminho para pedir acesso.", "Combine responsabilidades e padrões entre as equipes antes de compartilhar os produtos.", "https://docs.cloud.google.com/knowledge-catalog/docs/build-a-data-mesh-quickstart"],
      ["AWS", "Produtos de dados no SageMaker Unified Studio", "Equipes podem agrupar conjuntos de dados, documentá-los e publicar esses produtos no catálogo para descoberta.", "O bairro de Vendas publica seus pedidos confirmados com descrição, contato e solicitação de acesso.", "A qualidade, a atualização e a definição de pedido confirmado continuam sob responsabilidade da equipe.", "https://docs.aws.amazon.com/sagemaker-unified-studio/latest/userguide/data-products.html"]
    ]
  },
  {
    id: "estradas", icon: "route", color: "rose", termo: "Data Fabric", titulo: "As estradas inteligentes", lugar: "Estradas inteligentes",
    guia: "A feira quer cruzar pedidos com pagamentos. Vamos seguir as placas digitais e passar pela cancela de acesso para ver como os dados se encontram.",
    explicacao: "Data Fabric é uma abordagem para conectar dados espalhados. Catálogos ajudam a descobrir onde estão, conexões permitem consultá-los ou movê-los e regras controlam como podem ser usados.",
    macete: "Fabric pergunta: como os dados se encontram e circulam?",
    fundo: "Metadados são as informações das placas, como localização, dono e última atualização. Linhagem é o mapa de origem e do caminho percorrido. Catálogo, acesso e integração podem apoiar um Data Mesh na mesma organização. Microsoft Fabric é o nome de uma plataforma comercial da Microsoft.",
    x: 62, y: 51, ferramentas: [
      ["Microsoft", "OneLake Catalog e atalhos", "O catálogo ajuda a encontrar ativos e entender sua governança. Atalhos apontam para dados que podem continuar na origem.", "Encontrar a tabela da feira no catálogo e usar um atalho para um arquivo hospedado em um local compatível.", "A referência aponta o caminho. O acesso depende das credenciais e permissões configuradas.", "https://learn.microsoft.com/en-us/fabric/onelake/onelake-shortcuts"],
      ["Google Cloud", "Knowledge Catalog", "Reúne descrições e informações de governança para localizar dados e entender seu contexto.", "Pesquisar “pagamentos confirmados”, localizar a tabela no BigQuery e conferir a descrição e o responsável.", "O catálogo orienta a busca. A consulta e os controles de acesso usam os serviços conectados.", "https://docs.cloud.google.com/knowledge-catalog/docs"],
      ["AWS", "AWS Glue Data Catalog + Lake Formation", "O catálogo registra informações sobre tabelas. Lake Formation aplica permissões em serviços integrados, como Amazon Athena.", "A guia localiza os pagamentos no catálogo e acessa pelo Athena as tabelas autorizadas para seu papel.", "Catálogo, ferramenta de consulta e autorização resolvem partes diferentes do trajeto.", "https://docs.aws.amazon.com/lake-formation/latest/dg/service-integrations.html"]
    ]
  },
  {
    id: "resumo", icon: "check", color: "mint", titulo: "A cidade em harmonia", lugar: "Resumo da viagem",
    guia: "O mistério dos pedidos mostrou como as peças da cidade se encaixam. Agora olhe o mapa inteiro e tente contar essa história com suas palavras.",
    explicacao: "O lago recebe os originais. O supermercado oferece dados preparados. O mesmo prédio combina arquivos e tabelas. As lojas atendem a públicos específicos, os bairros cuidam dos dados e as estradas ajudam a conectá-los.",
    macete: "Guarde, prepare, reúna, recorte, cuide e conecte.",
    fundo: "Essa cidade ilustra seis ideias que podem coexistir. Uma organização pode publicar um mart a partir de um Lakehouse, dar a Vendas a responsabilidade por ele e usar práticas de Data Fabric para que outras áreas o encontrem com o acesso certo."
  }
];

const bairros = [
  { nome: "Marketing", loja: "Padaria do Marketing", cor: "gold", icon: "bread", pergunta: "De onde vieram os visitantes?", dados: "Campanhas, cliques e pedidos por canal.", dono: "A equipe de Marketing explica as campanhas e atualiza a origem dos visitantes." },
  { nome: "Vendas", loja: "Açougue de Vendas", cor: "peach", icon: "tag", pergunta: "Quais produtos mais venderam?", dados: "Produtos, quantidades e pedidos confirmados.", dono: "A equipe de Vendas confere os pedidos, corrige quantidades e publica a situação de cada compra." },
  { nome: "Financeiro", loja: "Farmácia do Financeiro", cor: "mint", icon: "receipt", pergunta: "Quais pagamentos e estornos foram registrados?", dados: "Pagamentos aprovados, valores e devoluções.", dono: "A equipe do Financeiro concilia pagamentos e corrige estornos. Ela documenta o identificador do pedido para que Vendas possa cruzar os dados." }
];

const chuva = [
  { icon: "photo", nome: "Foto", cor: "peach", texto: "A foto mostra quais pães estavam expostos na feira." },
  { icon: "cursor", nome: "Clique", cor: "gold", texto: "O clique registra a tentativa de colocar pão no carrinho." },
  { icon: "table", nome: "Planilha", cor: "mint", texto: "A planilha pode trazer o número, a data e a situação de cada pedido." },
  { icon: "chat", nome: "Mensagem", cor: "violet", texto: "Uma mensagem pode trazer o pedido de cancelamento que a equipe precisa verificar." }
];

// Cada cenário: id fixo (usado na URL e no progresso), problema real, conceitos da cidade,
// fluxo (caixas do diagrama) e setas (o que viaja entre uma caixa e a próxima).
const cenarios = [
  { id: "chamados", titulo: "Chamados de manutenção", icon: "people", cor: "violet", tema: "Operação", tags: ["Power Apps", "Dataverse", "Power BI"],
    problema: "O síndico não sabe quais prédios demoram mais para ter os consertos resolvidos.", conceitos: ["mercado", "lojas"],
    fluxo: [["Morador", "abre o chamado no Power Apps", "people"], ["Dataverse", "guarda chamado, prédio e técnico", "table"], ["Rotina de preparo", "padroniza e calcula prazos", "filter"], ["Power BI", "mostra o tempo médio por prédio", "chart"]],
    setas: ["descrição + foto", "registros ligados", "tabela pronta"],
    percurso: [
    ["Registrar", "O morador abre um chamado no Power Apps e envia uma descrição e uma foto. O Dataverse guarda o chamado e liga o registro ao prédio e ao técnico."],
    ["Preparar", "Uma rotina reúne o histórico, padroniza as categorias e calcula o intervalo entre abertura e conclusão. Os originais podem ser preservados em um lago se houver motivo para consultá-los."],
    ["Usar", "O Power BI apresenta o tempo médio de atendimento por prédio. Operações corrige a situação de um chamado no sistema de origem."]
  ], macete: "Power Apps é o balcão, Dataverse é o fichário e Power BI é o painel.", url: "https://learn.microsoft.com/en-us/power-platform/architecture/reference-architectures/dataverse-canvas-app" },
  { id: "reservas", titulo: "Reserva da sala do condomínio", icon: "table", cor: "mint", tema: "Operação", tags: ["Microsoft Lists", "SharePoint", "Power Apps"],
    problema: "Reservas repetidas e cancelamentos esquecidos geram briga pela sala de festas.", conceitos: ["mercado"],
    fluxo: [["Morador", "escolhe sala e data no formulário", "people"], ["Power Apps", "confere conflito de horário", "check"], ["Lista do SharePoint", "uma linha por reserva", "table"], ["Administração", "vê a ocupação por dia", "chart"]],
    setas: ["pedido de reserva", "reserva válida", "linhas confirmadas"],
    percurso: [
    ["Registrar", "A portaria usa uma lista do SharePoint com uma linha por reserva. O Power Apps pode oferecer um formulário para escolher a sala e a data."],
    ["Preparar", "Use um identificador por reserva. Confira conflitos de horário e considere cancelamentos antes de calcular a ocupação."],
    ["Usar", "A administração consulta a ocupação por dia e as faixas com mais procura. Uma lista pode bastar para o controle operacional de um caso simples."]
  ], macete: "Lista do SharePoint é uma grade de itens. Biblioteca do SharePoint é uma estante de arquivos.", url: "https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/sharepoint-list-integration-overview" },
  { id: "estoque", titulo: "Estoque nas planilhas do SharePoint", icon: "table", cor: "gold", tema: "Arquivos", tags: ["XLSX", "CSV", "SharePoint", "Power Query"],
    problema: "Cada fornecedor manda planilhas num formato diferente e a padaria compra farinha demais ou de menos.", conceitos: ["lago", "mercado"],
    fluxo: [["Arquivos", "estoque.xlsx e entregas.csv", "table"], ["Pasta do SharePoint", "guarda os arquivos recebidos", "lake"], ["Power Query", "padroniza códigos, datas e unidades", "filter"], ["Lista de reposição", "o que comprar amanhã", "check"]],
    setas: ["upload diário", "arquivos brutos", "tabela padronizada"],
    percurso: [
    ["Receber", "A padaria publica estoque.xlsx numa biblioteca do SharePoint. O fornecedor põe entregas.csv na pasta de entrada."],
    ["Preparar", "O Power Query pode ler os arquivos. Padronize os códigos de produto, as datas e as unidades. Separe caixa de quilo e preserve zeros à esquerda nos códigos."],
    ["Usar", "Uma tabela organizada cruza saldo com entregas previstas para indicar quais insumos precisam de reposição."]
  ], macete: "XLSX pode ter várias abas. CSV costuma representar uma única tabela em texto.", url: "https://learn.microsoft.com/en-us/power-query/connectors/sharepoint-folder" },
  { id: "entregas", titulo: "Rastreamento das entregas", icon: "route", cor: "blue", tema: "Integração", tags: ["API REST", "JSON", "Data Factory"],
    problema: "Clientes ligam perguntando pela entrega e a loja não sabe onde está o pacote.", conceitos: ["lago", "estradas"],
    fluxo: [["API da transportadora", "responde em JSON", "route"], ["Data Factory", "busca todas as páginas e registra falhas", "truck"], ["Lake", "guarda a resposta original", "lake"], ["Painel de Logística", "mostra atrasos e última atualização", "chart"]],
    setas: ["respostas JSON", "cópia original", "eventos tratados"],
    percurso: [
    ["Receber", "A loja consulta a API externa da transportadora. Cada resposta JSON pode trazer código de rastreio, horário e situação da entrega."],
    ["Preparar", "Uma integração percorre as páginas da API, registra falhas, padroniza situações e combina os dados usando o código de rastreio."],
    ["Usar", "A equipe de Logística identifica atrasos e exibe a última atualização. A resposta original pode ficar em um Lake para conferência."]
  ], macete: "API é o guichê de consulta. JSON é um formato possível da ficha que ele devolve.", url: "https://learn.microsoft.com/en-us/azure/data-factory/connector-rest" },
  { id: "cafeteria", titulo: "O caixa de uma cafeteria", icon: "receipt", cor: "peach", tema: "Operação", tags: ["SQL Server", "Banco de dados", "Warehouse"],
    problema: "O gerente quer comparar turnos, mas consultas pesadas no caixa deixam o sistema lento na hora do pico.", conceitos: ["mercado"],
    fluxo: [["Caixa", "registra cada venda (SQL Server)", "receipt"], ["Carga noturna", "copia, confere e ajusta datas", "truck"], ["Warehouse", "histórico pronto para comparar", "warehouse"], ["Gerente", "receita por turno", "chart"]],
    setas: ["vendas do dia", "dados conferidos", "consultas"],
    percurso: [
    ["Registrar", "O sistema do caixa grava venda e itens em tabelas de um banco de dados operacional, como SQL Server."],
    ["Preparar", "Uma rotina leva as vendas ao ambiente de análise, ajusta as datas e considera devoluções sem misturar vendas e itens."],
    ["Usar", "O gerente consulta no Warehouse o histórico de receita por turno. O caixa continua registrando as compras do dia."]
  ], macete: "O caixa registra uma venda. O armazém ajuda a comparar milhares.", url: "https://learn.microsoft.com/en-us/power-query/connectors/sql-server" },
  { id: "biblioteca", titulo: "Pesquisa de satisfação da biblioteca", icon: "chat", cor: "violet", tema: "Privacidade", tags: ["Microsoft Forms", "Power Automate", "Listas"],
    problema: "A biblioteca recebe avaliações, mas não sabe em qual turno o atendimento piora — e alguns comentários trazem dados pessoais.", conceitos: ["lojas", "estradas"],
    fluxo: [["Visitante", "responde no Microsoft Forms", "people"], ["Power Automate", "leva cada resposta adiante", "route"], ["Lista", "uma linha por resposta, com ID", "table"], ["Painel de Atendimento", "nota por turno, sem dados pessoais", "chart"]],
    setas: ["resposta enviada", "campos necessários", "notas agregadas"],
    percurso: [
    ["Receber", "Visitantes avaliam o atendimento em um formulário. O Power Automate pode recuperar as respostas após cada envio."],
    ["Preparar", "O fluxo grava os campos necessários numa lista com o identificador da resposta. A equipe define como contar novos envios da mesma pessoa."],
    ["Usar", "Um recorte de Atendimento mostra a nota por turno. Comentários que identificam visitantes ficam disponíveis somente à equipe autorizada."]
  ], macete: "Forms coleta. Automate conduz. A lista guarda os itens.", url: "https://learn.microsoft.com/en-us/power-automate/forms/overview" },
  { id: "prazos", titulo: "Painel de prazos da assistência técnica", icon: "chart", cor: "mint", tema: "Análise", tags: ["Power BI", "Modelo semântico", "Data Mart"],
    problema: "Cada relatório calculava “entregue no prazo” de um jeito e ninguém confiava nos números.", conceitos: ["lojas", "bairros"],
    fluxo: [["Ordens de serviço", "datas prometidas e entregas", "receipt"], ["Data Mart", "tabelas da equipe de Atendimento", "shop"], ["Modelo semântico", "uma regra única de “no prazo”", "filter"], ["Relatórios", "oficinas atrasadas por região", "chart"]],
    setas: ["tabelas preparadas", "dados do recorte", "medida comum"],
    percurso: [
    ["Receber", "Ordens de serviço e prazos vêm de tabelas preparadas e reunidas para a equipe de Atendimento."],
    ["Preparar", "No modelo semântico do Power BI, a equipe define o que é “entregue no prazo” e aplica a mesma definição aos relatórios."],
    ["Usar", "O relatório mostra quais oficinas mais atrasaram no mês. O gerente filtra por região e consulta a data de atualização."]
  ], macete: "O modelo combina a régua de medir. O relatório mostra o resultado.", url: "https://learn.microsoft.com/en-us/power-bi/create-reports/power-bi-reports-overview" },
  { id: "paes", titulo: "Quantos pães assar amanhã?", icon: "bread", cor: "gold", tema: "Análise", tags: ["SAS Viya", "SAS Visual Forecasting", "Histórico de vendas"],
    problema: "Sobra pão de manhã e falta à tarde. A padaria quer produzir a quantidade certa.", conceitos: ["mercado"],
    fluxo: [["Histórico", "vendas por hora, feriados e faltas", "table"], ["SAS Viya", "treina e testa a previsão", "chart"], ["Previsão", "pães estimados por dia", "bulb"], ["Produção", "ajusta o forno e mede o erro", "bread"]],
    setas: ["dados organizados", "modelo testado", "quantidade sugerida"],
    percurso: [
    ["Receber", "A padaria tem vendas por hora, dias de feriado e registros de falta de pão. O histórico já está organizado."],
    ["Preparar", "No SAS Viya, com recursos de previsão como SAS Visual Forecasting, a equipe pode estimar a demanda e testar a previsão contra dados que o modelo ainda não viu."],
    ["Usar", "O gerente compara a previsão com a realidade e ajusta a produção. Registra também quando o estoque acabou, pois esse dia pode esconder demanda."]
  ], macete: "Relatar olha o que aconteceu. Prever estima o que pode acontecer.", url: "https://support.sas.com/en/software/sas-viya-advanced.html" },
  { id: "sap", titulo: "Pedidos e notas no SAP", icon: "receipt", cor: "peach", tema: "Operação", tags: ["SAP S/4HANA", "ERP", "Data Mart"],
    problema: "Na reunião, Vendas e Financeiro apresentam números diferentes para o mesmo mês.", conceitos: ["mercado", "lojas", "bairros"],
    fluxo: [["SAP S/4HANA", "pedido, entrega e nota fiscal", "receipt"], ["Preparação", "liga pedido e item, alinha moedas", "filter"], ["Mart de Vendas", "valor vendido", "tag"], ["Mart do Financeiro", "valor faturado", "chart"]],
    setas: ["eventos do ERP", "visão de pedidos", "visão de faturamento"],
    percurso: [
    ["Registrar", "No SAP S/4HANA, um ERP que apoia processos de negócio, a empresa registra pedidos, entregas e eventos financeiros."],
    ["Preparar", "A análise cruza dados usando identificadores de pedido e item, diferencia pedido de faturamento e mantém moedas e unidades coerentes."],
    ["Usar", "O Financeiro acompanha o faturado. Vendas acompanha o vendido. Cada área recebe medidas e dados apropriados para suas perguntas."]
  ], macete: "Pedido, entrega e faturamento são momentos diferentes da compra.", url: "https://www.sap.com/products/erp/s4hana.html" },
  { id: "orcamento", titulo: "Orçamento contra gasto real", icon: "route", cor: "rose", tema: "Integração", tags: ["SAP Datasphere", "SAP", "SharePoint", "XLSX"],
    problema: "O orçamento está numa planilha e o gasto real está no SAP. Ninguém confia na comparação.", conceitos: ["estradas", "mercado"],
    fluxo: [["SAP", "lançamentos do gasto real", "receipt"], ["Planilha no SharePoint", "orçamento planejado", "table"], ["SAP Datasphere", "integra e alinha mês, centro e moeda", "route"], ["Financeiro", "orçado × realizado", "chart"]],
    setas: ["gasto real", "orçamento", "comparativo"],
    percurso: [
    ["Receber", "Os lançamentos vêm do SAP e o orçamento vem de uma planilha que a equipe mantém no SharePoint."],
    ["Preparar", "Em uma solução como o SAP Datasphere, integre os dados com conexões compatíveis ou uma área de entrada. Alinhe meses, centro de custo e moeda."],
    ["Usar", "Financeiro compara orçamento e gasto real no mesmo recorte, com as regras e as origens documentadas."]
  ], macete: "Só compare dois valores depois de conferir se usam a mesma régua.", url: "https://www.sap.com/products/technology-platform/datasphere.html" },
  { id: "parque", titulo: "Contagem de visitantes no parque", icon: "lake", cor: "blue", tema: "Arquivos", tags: ["Sensores", "Amazon S3", "Amazon Athena"],
    problema: "O parque não sabe quantos recepcionistas escalar nos horários de pico.", conceitos: ["lago", "predio"],
    fluxo: [["Sensores", "um evento a cada entrada", "people"], ["Amazon S3", "guarda os arquivos originais", "lake"], ["Tratamento", "remove reenvios e marca falhas", "filter"], ["Amazon Athena", "consulta os picos por horário", "chart"]],
    setas: ["eventos", "arquivos brutos", "eventos tratados"],
    percurso: [
    ["Receber", "Sensores enviam eventos de entrada ao longo do dia. Os arquivos originais podem ser guardados no Amazon S3."],
    ["Preparar", "Associe cada sensor à sua entrada, trate reenvios e marque períodos de falha. O Athena pode consultar arquivos em formatos suportados no S3."],
    ["Usar", "O parque compara horários de pico para planejar a recepção. Ausência de eventos durante uma falha aparece como lacuna."]
  ], macete: "Zero visitantes e sensor desligado contam histórias diferentes.", url: "https://docs.aws.amazon.com/athena/latest/ug/what-is.html" },
  { id: "oficinas", titulo: "Agenda de uma rede de oficinas", icon: "shop", cor: "violet", tema: "Análise", tags: ["BigQuery", "Cloud Storage", "Data Mesh"],
    problema: "Cada oficina conta “visita atendida” de um jeito e a comparação entre cidades não fecha.", conceitos: ["bairros", "lago", "mercado"],
    fluxo: [["Oficinas", "arquivos e eventos de agenda", "shop"], ["Cloud Storage", "guarda os originais", "lake"], ["BigQuery", "dados organizados por Operações", "warehouse"], ["Catálogo", "produto de dados para outras áreas", "route"]],
    setas: ["envios diários", "dados tratados", "conjunto publicado"],
    percurso: [
    ["Receber", "Cada oficina envia arquivos e eventos de agendamento. O Cloud Storage pode guardar os originais."],
    ["Preparar", "Operações define o que é uma visita atendida. Os dados organizados no BigQuery registram a unidade, o horário e a situação."],
    ["Usar", "A coordenação compara o comparecimento por cidade e a equipe responsável mantém o conjunto documentado e disponível para outras áreas autorizadas."]
  ], macete: "Marcação, comparecimento e serviço concluído são três contagens.", url: "https://docs.cloud.google.com/bigquery/docs/introduction" },
  { id: "pix", titulo: "Conciliação do Pix na loja virtual", icon: "receipt", cor: "mint", tema: "Integração", tags: ["Pix", "Extrato bancário", "Conciliação"],
    problema: "A loja recebe centenas de Pix por dia e não sabe com segurança quais pedidos já foram pagos.", conceitos: ["lago", "mercado"],
    fluxo: [["Pedido", "gera cobrança com QR Code e identificador", "tag"], ["Banco", "extrato dos Pix recebidos", "receipt"], ["Conciliação", "casa Pix e pedido pelo identificador", "filter"], ["Financeiro e expedição", "pagos, pendentes e para revisar", "check"]],
    setas: ["cliente paga", "extrato (arquivo ou API)", "pedidos conciliados"],
    percurso: [
    ["Receber", "O banco disponibiliza o extrato, em arquivo ou por API, com valor, data, hora e o identificador de cada transação. A loja tem seus pedidos no sistema de vendas."],
    ["Preparar", "A conciliação casa cada Pix com um pedido pelo identificador gerado na cobrança. Quando ele falta, compara valor e horário e manda o caso para revisão humana. Devoluções entram como valores negativos."],
    ["Usar", "O Financeiro vê pedidos pagos, pendentes e Pix sem pedido. A expedição só libera o que foi conciliado. O extrato original fica guardado para auditoria."]
  ], macete: "Valor igual não prova que é o mesmo pagamento. O identificador prova.", url: "https://www.bcb.gov.br/estabilidadefinanceira/pix" },
  { id: "clinica", titulo: "Faltas na clínica e a LGPD", icon: "lock", cor: "rose", tema: "Privacidade", tags: ["LGPD", "Dados sensíveis", "Controle de acesso"],
    problema: "A clínica quer saber quais especialidades têm mais faltas sem expor dados de saúde dos pacientes.", conceitos: ["lojas", "estradas", "bairros"],
    fluxo: [["Recepção", "agenda completa do paciente", "people"], ["Sistema da clínica", "dados pessoais e de saúde", "lock"], ["Preparo", "remove nome e CPF, usa código", "filter"], ["Painel da gestão", "faltas por especialidade e turno", "chart"]],
    setas: ["consultas", "só o necessário", "totais agregados"],
    percurso: [
    ["Registrar", "A recepção registra as consultas no sistema da clínica: paciente, especialidade, horário e se a pessoa compareceu. Dados de saúde são dados pessoais sensíveis pela LGPD."],
    ["Preparar", "Para a análise, a equipe usa só o necessário: especialidade, dia, horário e comparecimento. Nome e CPF ficam de fora ou são trocados por um código (pseudonimização). Dado pseudonimizado ainda é dado pessoal."],
    ["Usar", "A gestão vê a taxa de faltas por especialidade e turno. Só a recepção autorizada abre a ficha completa e os acessos ficam registrados."]
  ], macete: "Antes de usar um dado, pergunte: eu preciso mesmo dele para esta finalidade?", url: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm" }
];
