const paradas = [
  {
    id: "chuva", icon: "rain", color: "blue", titulo: "Chove dado todo dia", lugar: "A chuva de dados",
    guia: "Lembra do mistério? O painel da Dona Lu contou 12 pedidos e o Financeiro, só 9. Tudo começa aqui: cada clique, pagamento ou mensagem da feira vira uma gota de dado. Nosso primeiro suspeito é o pedido #205. Pegue no ar só as gotas que falam dele.",
    explicacao: "Um mesmo pedido deixa rastros em lugares diferentes: o site registra o clique, o banco registra o pagamento e o WhatsApp guarda a mensagem do cliente. Cada rastro conta um pedaço da história. Juntos, eles mostram o que aconteceu de verdade.",
    macete: "Cada coisa que acontece deixa uma gota. Um pedido só molha vários lugares: o site, o banco e o WhatsApp.", pergunta: "Onde esse fato deixou rastro?",
    fundo: "Volume é a quantidade de dados. Variedade é a mistura de formatos, como texto, fotos e tabelas. Velocidade é o ritmo em que os dados chegam. Um único pedido pode aparecer em vários sistemas e cada rastro conta uma parte da história."
  },
  {
    id: "lago", icon: "lake", color: "blue", termo: "Data Lake", titulo: "O lago", lugar: "Lago",
    guia: "Toda essa chuva escorre para o lago. Aqui os arquivos ficam do jeitinho que chegaram, inclusive os que o caixa da Dona Lu mandou. Só que estão misturados com muita coisa. Me ajuda a achar os arquivos do caixa deste domingo?",
    explicacao: "O Data Lake guarda dados de todo tipo (planilhas, fotos, áudios, arquivos de sistemas) sem mudar nada. Isso é ótimo para investigar depois. Mas, sem etiquetas como fonte e data (os metadados), achar o arquivo certo vira caça ao tesouro.",
    macete: "LAGO é arquivo de provas: tudo entra do jeito que chegou, com etiqueta de origem e data. Ninguém corrige o original.", pergunta: "Vou precisar do original para conferir depois?",
    fundo: "Guardar o original ajuda a investigar divergências e refazer análises quando a regra muda. Um lago pode ter áreas organizadas, um catálogo que descreve os arquivos e permissões. Sem esses cuidados, encontrar e interpretar os dados fica difícil.",
    x: 19, y: 36, ferramentas: [
      ["Microsoft", "OneLake", "É o lago único do Microsoft Fabric: um só lugar para guardar arquivos e tabelas da empresa, organizados por equipe.", "Guardar fotos e arquivos originais da feira para consultar depois.", "Organize os arquivos por fonte e data. Controle quem tem acesso.", "https://learn.microsoft.com/en-us/fabric/onelake/onelake-overview/"],
      ["Google Cloud", "Cloud Storage", "Guarda arquivos de qualquer tipo em grandes “pastas” na nuvem, chamadas buckets.", "Guardar as planilhas e as fotos da feira em áreas identificadas por origem.", "O armazenamento conserva os arquivos. A regra para descobrir pedidos confirmados vem na etapa de tratamento.", "https://docs.cloud.google.com/storage/docs/introduction"],
      ["AWS", "Amazon S3", "Guarda arquivos de qualquer tipo em buckets (grandes pastas na nuvem). É a base de muitos lagos de dados.", "Receber arquivos de pagamento, registros de cliques e fotos em seus formatos originais.", "Combine o armazenamento com regras de acesso, nomes descritivos e um catálogo quando precisar encontrar os dados.", "https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html"]
    ]
  },
  {
    id: "mercado", icon: "warehouse", color: "peach", termo: "Data Warehouse", titulo: "O supermercado", lugar: "Supermercado",
    guia: "As fichas do caixa chegaram ao supermercado. Aqui nada vai para a prateleira sem conferência. Elas vão passar uma a uma na esteira e você decide o que entra na conta. Lembre das pistas do #205 e do reenvio!",
    explicacao: "No Data Warehouse, os dados são tratados antes de ir para a prateleira: tiramos cópias repetidas, aplicamos regras (como “estornado não é venda”) e organizamos tudo em tabelas prontas para relatórios. Esse caminho se chama ETL: extrair, transformar e carregar.",
    macete: "WAREHOUSE é prateleira conferida: só sobe o que passou pela esteira, sem cópia e com a regra aplicada.", pergunta: "Este número já foi conferido com uma regra que vale para todos?",
    fundo: "A preparação pode acontecer antes de carregar os dados (ETL) ou depois que entram na plataforma (ELT). Nos dois casos, a cidade precisa definir o que significa “confirmado”, verificar os dados e registrar como chegou ao total.",
    x: 50, y: 24, ferramentas: [
      ["Microsoft", "Fabric Warehouse", "Organiza dados em tabelas para consultas e relatórios. O Data Factory no Fabric pode mover e preparar os dados.", "Reunir pedidos e pagamentos em tabelas para calcular vendas por dia.", "Defina uma regra comum de confirmação e lembre que Data Factory é a esteira de tratamento.", "https://learn.microsoft.com/en-us/fabric/fundamentals/store-data"],
      ["Google Cloud", "BigQuery", "É um armazém de dados na nuvem: responde perguntas sobre tabelas enormes sem que a equipe precise cuidar de servidores.", "Cruzar pagamentos e pedidos e calcular o total diário com uma pergunta em SQL, uma linguagem para consultar tabelas.", "Documente a diferença entre pedido realizado, pago e confirmado.", "https://docs.cloud.google.com/bigquery/docs/introduction"],
      ["AWS", "Amazon Redshift", "É o armazém de dados da AWS: guarda tabelas organizadas e responde perguntas feitas em SQL, a linguagem das consultas.", "Agrupar vendas por semana, produto e loja a partir de tabelas organizadas.", "Mantenha identificadores e datas consistentes para conseguir juntar tabelas com confiança.", "https://docs.aws.amazon.com/redshift/latest/dg/welcome.html"]
    ]
  },
  {
    id: "predio", icon: "building", color: "mint", termo: "Lakehouse", titulo: "O mesmo prédio", lugar: "Mesmo prédio",
    guia: "Neste prédio, o lago e o supermercado moram juntos. No subsolo ficam os originais, no térreo os dados limpos e na cobertura os números prontos. Cada pessoa da feira precisa de um andar diferente: leve o elevador até lá.",
    explicacao: "O Lakehouse junta a flexibilidade do lago com a organização do armazém numa base só. Muitas equipes dividem o prédio em três camadas: bronze (original), prata (limpo) e ouro (pronto para decidir). Como o original fica no subsolo, dá para recalcular tudo quando uma regra muda.",
    macete: "LAKE + HOUSE: o lago no subsolo e o supermercado em cima, no mesmo prédio. Bronze guarda, prata limpa, ouro responde.", pergunta: "Preciso do original e do número pronto no mesmo lugar?",
    fundo: "O prédio representa uma base técnica só, usada por todos. Os arquivos originais convivem com tabelas em formatos como Delta ou Iceberg, que funcionam como um índice: dizem quais arquivos formam cada tabela, para que várias ferramentas consigam ler e atualizar os dados. A preparação e as permissões continuam existindo.",
    x: 81, y: 17, ferramentas: [
      ["Microsoft", "Fabric Lakehouse", "Guarda arquivos e tabelas lado a lado no OneLake (as tabelas usam o formato Delta), com ferramentas para tratar e consultar os dados.", "Conservar as fichas originais e disponibilizar uma tabela com os pedidos confirmados no mesmo ambiente.", "A equipe ainda precisa configurar o tratamento e decidir quem pode abrir cada camada.", "https://learn.microsoft.com/en-us/fabric/data-engineering/lakehouse-overview"],
      ["Google Cloud", "Lakehouse + BigQuery", "O Lakehouse do Google guarda as tabelas num formato aberto, o Apache Iceberg, que várias ferramentas sabem ler, inclusive o BigQuery.", "Manter arquivos e tabelas abertas em uma base integrada, com BigQuery consultando os pedidos preparados.", "O Iceberg funciona como um índice: diz quais arquivos formam a tabela, para as ferramentas lerem tudo como uma tabela só.", "https://docs.cloud.google.com/lakehouse/docs/introduction"],
      ["AWS", "Lakehouse do Amazon SageMaker", "Junta o lago (Amazon S3) e o armazém (Amazon Redshift) numa base só. Ferramentas de consulta, como o Athena, leem as tabelas direto ali.", "Conservar arquivos da feira no S3 e consultar os pedidos organizados em tabelas Iceberg.", "Catálogo e permissões ajudam a ligar a mesa de consulta aos dados certos.", "https://docs.aws.amazon.com/sagemaker-lakehouse-architecture/latest/userguide/lakehouse-s3-tables-integration.html"]
    ]
  },
  {
    id: "lojas", icon: "shop", color: "gold", termo: "Data Marts", titulo: "As lojas especializadas", lugar: "Lojas especializadas",
    guia: "A prateleira ficou certinha, com 9 pedidos. Mas cada área da feira quer ver só a sua parte. Para isso existem as lojas especializadas. Tem fila no balcão: mande cada pessoa para a vitrine que responde à pergunta dela.",
    explicacao: "Um Data Mart é uma vitrine com o pedaço dos dados de que um público precisa: Marketing vê campanhas, Vendas vê produtos e Financeiro vê pagamentos. Uma boa vitrine mostra só os campos úteis e deixa de fora o que é sensível, como telefone ou número do cartão.",
    macete: "MART é a vitrine de uma área: mostra só o que aquele público usa e deixa o dado sensível no estoque.", pergunta: "Para quem é este recorte?",
    fundo: "Um mart pode ser um conjunto de tabelas ou de visões, que são consultas salvas apresentadas como tabelas. Seu recorte pode vir de um Warehouse ou Lakehouse. Compartilhar as definições dos números ajuda a manter as vitrines coerentes.",
    x: 38, y: 65, ferramentas: [
      ["Microsoft", "Visões no Fabric Warehouse", "Uma visão é uma consulta salva que aparece como se fosse uma tabela: mostra a um público só as linhas e colunas de que ele precisa. Um relatório do Power BI pode exibir esse recorte.", "Dar ao Marketing uma visão com campanhas e pedidos por canal, com os campos úteis para a equipe.", "O recorte organizado é o mart. O gráfico é uma forma de visualizar seus dados.", "https://learn.microsoft.com/en-us/fabric/fundamentals/store-data"],
      ["Google Cloud", "Visões autorizadas no BigQuery", "Mostram a um público o resultado de uma consulta sem abrir para ele a tabela original.", "Mostrar a Financeiro os totais por meio de pagamento e limitar a exposição de outros detalhes.", "Defina as permissões da visão e selecione os campos que o público realmente precisa.", "https://docs.cloud.google.com/bigquery/docs/authorized-views"],
      ["AWS", "Visões no Amazon Redshift", "Uma visão apresenta o resultado de uma consulta salva. Pode oferecer um conjunto específico de linhas e colunas.", "Dar à equipe de Vendas uma vitrine com pedidos confirmados por produto.", "Revise as permissões da visão e as definições dos números que ela apresenta.", "https://docs.aws.amazon.com/redshift/latest/dg/r_CREATE_VIEW.html"]
    ]
  },
  {
    id: "bairros", icon: "people", color: "violet", termo: "Data Mesh", titulo: "Os bairros", lugar: "Bairros",
    guia: "Ainda falta uma coisa: quem garante que o estorno do #205 chegue a todo mundo? Antes, todo problema de dado ia para a fila da prefeitura e demorava semanas. Agora cada bairro cuida dos próprios dados. Encaminhe cada chamado para o bairro que cuida daquele dado.",
    explicacao: "No Data Mesh, cada área de negócio cuida dos dados que conhece melhor e os entrega como um produto: com dono, descrição, atualização combinada e um jeito fácil de pedir acesso. A cidade mantém regras comuns, como usar o mesmo id_pedido em todos os bairros.",
    macete: "MESH quer dizer malha: uma rede de bairros. Quem conhece o dado é dono dele e o entrega como produto, com descrição e contato.", pergunta: "Quem é o dono deste dado?",
    fundo: "Bairro é um jeito de dizer domínio de negócio, como Financeiro. Tratar dados como produto significa ter responsável, público, documentação e compromisso de atualização. Uma plataforma de autosserviço e acordos em comum ajudam as equipes a trabalhar juntas.",
    x: 82, y: 62, ferramentas: [
      ["Microsoft", "Domínios no Microsoft Fabric", "Agrupam o trabalho com dados por área de negócio (Vendas, Financeiro…) e deixam cada área cuidar de parte das próprias regras.", "Organizar as áreas de Financeiro, Vendas e Marketing e identificar quem responde por cada produto de dados.", "O domínio no software apoia a organização. A equipe ainda assume a responsabilidade pela qualidade e pelo atendimento.", "https://learn.microsoft.com/en-us/fabric/governance/domains"],
      ["Google Cloud", "Produtos de dados no Knowledge Catalog", "Ajuda cada equipe a publicar seus dados como produto, com descrição e regras de uso. Antes se chamava Dataplex Universal Catalog.", "Financeiro publica os pagamentos com responsável, frequência de atualização e caminho para pedir acesso.", "Combine responsabilidades e padrões entre as equipes antes de compartilhar os produtos.", "https://docs.cloud.google.com/knowledge-catalog/docs/build-a-data-mesh-quickstart"],
      ["AWS", "Produtos de dados no SageMaker Unified Studio", "Cada equipe pode juntar seus conjuntos de dados, descrevê-los e publicá-los no catálogo para outras áreas encontrarem.", "O bairro de Vendas publica seus pedidos confirmados com descrição, contato e solicitação de acesso.", "A qualidade, a atualização e a definição de pedido confirmado continuam sob responsabilidade da equipe.", "https://docs.aws.amazon.com/sagemaker-unified-studio/latest/userguide/data-products.html"]
    ]
  },
  {
    id: "estradas", icon: "route", color: "rose", termo: "Data Fabric", titulo: "As estradas inteligentes", lugar: "Estradas inteligentes",
    guia: "Última pista! Precisamos juntar os pedidos de Vendas com os pagamentos do Financeiro, sem copiar tudo para um lugar só. As estradas inteligentes têm placas para achar os dados, cancelas que conferem quem pode passar e cruzamentos onde os dados se encontram. Vamos?",
    explicacao: "Data Fabric é um jeito de conectar dados espalhados pela empresa. As estradas são as conexões entre os sistemas. O catálogo funciona como as placas: diz onde cada dado está, quem cuida e quando foi atualizado. As permissões são as cancelas. E, nos cruzamentos, dados de lugares diferentes se encontram sem precisar de cópias.",
    macete: "FABRIC quer dizer tecido: as estradas costuram a cidade. Placas (catálogo) mostram onde está o dado, cancelas (permissões) conferem quem passa e, nos cruzamentos, os dados se encontram sem sair do lugar.", pergunta: "Como acho e acesso este dado sem fazer outra cópia?",
    fundo: "Metadados são as informações das placas, como localização, dono e última atualização. Linhagem é o mapa de onde o dado veio e por onde passou. Catálogo, permissões e conexões podem apoiar um Data Mesh na mesma empresa: os bairros cuidam, as estradas conectam. Atenção: Microsoft Fabric é o nome de um produto da Microsoft, não o conceito Data Fabric.",
    x: 62, y: 51, ferramentas: [
      ["Microsoft", "OneLake Catalog e atalhos", "O catálogo é a placa: ajuda a achar os dados e ver quem cuida deles. Os atalhos funcionam como um link: apontam para dados que continuam onde estão.", "Encontrar a tabela da feira no catálogo e usar um atalho para um arquivo hospedado em um local compatível.", "A referência aponta o caminho. O acesso depende das credenciais e permissões configuradas.", "https://learn.microsoft.com/en-us/fabric/onelake/onelake-shortcuts"],
      ["Google Cloud", "Knowledge Catalog", "Reúne a descrição, o dono e as regras de cada conjunto de dados, para achar e entender o dado antes de usar.", "Pesquisar “pagamentos confirmados”, localizar a tabela no BigQuery e conferir a descrição e o responsável.", "O catálogo orienta a busca. A consulta e os controles de acesso usam os serviços conectados.", "https://docs.cloud.google.com/knowledge-catalog/docs"],
      ["AWS", "AWS Glue Data Catalog + Lake Formation", "O Glue Data Catalog é a placa: registra onde está cada tabela. O Lake Formation é a cancela: decide quem pode ver o quê, inclusive nas consultas do Athena.", "A guia localiza os pagamentos no catálogo e acessa pelo Athena as tabelas autorizadas para seu papel.", "Catálogo, ferramenta de consulta e autorização resolvem partes diferentes do trajeto.", "https://docs.aws.amazon.com/lake-formation/latest/dg/service-integrations.html"]
    ]
  },
  {
    id: "resumo", icon: "check", color: "mint", titulo: "Hora do veredito", lugar: "Resumo da viagem",
    guia: "Você tem as pistas nas mãos. Agora é com você: explique para a Dona Lu por que o painel dizia 12 pedidos e o Financeiro dizia 9.",
    explicacao: "O lago guardou tudo como chegou. O supermercado tratou e contou. O prédio manteve originais e números prontos lado a lado. As lojas mostraram a cada área a sua parte, os bairros deram dono a cada dado e as estradas conectaram tudo com segurança.",
    macete: "Lago guarda. Warehouse confere. Lakehouse junta os dois. Mart recorta. Mesh dá dono. Fabric conecta.", pergunta: "Qual é o meu problema: guardar, conferir, recortar, dar dono ou conectar?",
    fundo: "Essa cidade ilustra seis ideias que podem coexistir. Uma organização pode publicar um mart a partir de um Lakehouse, dar a Vendas a responsabilidade por ele e usar práticas de Data Fabric para que outras áreas o encontrem com o acesso certo."
  }
];


// Cada cenário: id fixo (usado na URL e no progresso), problema real, fluxo (caixas do diagrama),
// setas (o que viaja entre uma caixa e a próxima), lugares (o papel de cada caixa na cidade:
// chuva = origem, esteira = tratamento, uso = quem usa a resposta, ou um conceito), cidade
// (como cada conceito aparece no caso) e fora (o que não precisa neste caso).
const cenarios = [
  { id: "chamados", titulo: "Chamados de manutenção", icon: "people", cor: "violet", tema: "Operação", tags: ["Power Apps", "Dataverse", "Power BI"],
    problema: "O síndico não sabe quais prédios demoram mais para ter os consertos resolvidos.",
    fluxo: [["Morador", "abre o chamado no Power Apps", "people"], ["Dataverse", "guarda chamado, prédio e técnico", "table"], ["Rotina de preparo", "padroniza e calcula prazos", "filter"], ["Power BI", "mostra o tempo médio por prédio", "chart"]],
    setas: ["descrição + foto", "registros ligados", "tabela pronta"],
    lugares: [["chuva","onde o chamado nasce"],["chuva","sistema que registra"],["esteira","trata antes da prateleira"],["lojas","vitrine do síndico"]],
    cidade: [["mercado","A rotina de preparo é a esteira do supermercado: reúne o histórico, padroniza as categorias e calcula o prazo de cada chamado. O resultado é uma tabela conferida, pronta para consultar."],["lojas","O painel do síndico é uma vitrine: mostra só o tempo médio por prédio, sem descrição, foto ou nome do morador."]],
    fora: "Data Lake só entraria se as fotos originais dos chamados precisassem ser guardadas para conferência.",
    percurso: [
    ["Registrar", "O morador abre um chamado no Power Apps e envia uma descrição e uma foto. O Dataverse guarda o chamado e liga o registro ao prédio e ao técnico."],
    ["Preparar", "Uma rotina reúne o histórico, padroniza as categorias e calcula o intervalo entre abertura e conclusão. Os originais podem ser preservados em um lago se houver motivo para consultá-los."],
    ["Usar", "O Power BI apresenta o tempo médio de atendimento por prédio. Operações corrige a situação de um chamado no sistema de origem."]
  ], macete: "Power Apps é o balcão, Dataverse é o fichário e o Power BI é a vitrine do síndico. Entre o fichário e a vitrine, a esteira calcula os prazos.", url: "https://learn.microsoft.com/en-us/power-platform/architecture/reference-architectures/dataverse-canvas-app" },
  { id: "reservas", titulo: "Reserva da sala do condomínio", icon: "table", cor: "mint", tema: "Operação", tags: ["Microsoft Lists", "SharePoint", "Power Apps"],
    problema: "Reservas repetidas e cancelamentos esquecidos geram briga pela sala de festas.",
    fluxo: [["Morador", "escolhe sala e data no formulário", "people"], ["Power Apps", "confere conflito de horário", "check"], ["Lista do SharePoint", "uma linha por reserva", "table"], ["Administração", "vê a ocupação por dia", "chart"]],
    setas: ["pedido de reserva", "reserva válida", "linhas confirmadas"],
    lugares: [["chuva","onde o pedido nasce"],["esteira","regra na entrada"],["mercado","prateleira simples"],["uso","planeja a sala"]],
    cidade: [["mercado","A ideia do supermercado aparece em miniatura: a reserva só entra na lista depois de conferida (sem conflito de horário) e cada linha tem um identificador. Para medir a ocupação, cancelamento sai da conta, como o estorno da feira."]],
    fora: "Lago, Lakehouse, Mesh e Fabric: é um caso pequeno, de uma área só. Uma lista bem conferida resolve. Nem todo problema precisa da cidade inteira.",
    percurso: [
    ["Registrar", "A portaria usa uma lista do SharePoint com uma linha por reserva. O Power Apps pode oferecer um formulário para escolher a sala e a data."],
    ["Preparar", "Use um identificador por reserva. Confira conflitos de horário e considere cancelamentos antes de calcular a ocupação."],
    ["Usar", "A administração consulta a ocupação por dia e as faixas com mais procura. Uma lista pode bastar para o controle operacional de um caso simples."]
  ], macete: "Conferir na porta evita briga na festa: a reserva só entra na lista se o horário estiver livre.", url: "https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/sharepoint-list-integration-overview" },
  { id: "estoque", titulo: "Estoque nas planilhas do SharePoint", icon: "table", cor: "gold", tema: "Arquivos", tags: ["XLSX", "CSV", "SharePoint", "Power Query"],
    problema: "Cada fornecedor manda planilhas num formato diferente e a padaria compra farinha demais ou de menos.",
    fluxo: [["Arquivos", "estoque.xlsx e entregas.csv", "table"], ["Pasta do SharePoint", "guarda os arquivos recebidos", "lake"], ["Power Query", "padroniza códigos, datas e unidades", "filter"], ["Lista de reposição", "o que comprar amanhã", "check"]],
    setas: ["upload diário", "arquivos brutos", "tabela padronizada"],
    lugares: [["chuva","cada fornecedor no seu formato"],["lago","originais, sem mexer"],["esteira","põe tudo na mesma régua"],["uso","decide a compra"]],
    cidade: [["lago","A pasta do SharePoint faz o papel de um pequeno lago: guarda estoque.xlsx e entregas.csv do jeito que chegaram, com nome e data. Se uma conta der errado, o original está lá."],["esteira","O Power Query é a esteira: transforma códigos, datas e unidades para a mesma régua. Só depois a tabela padronizada pode ser comparada."]],
    fora: "Data Marts: só a padaria usa essa lista. Se Compras e Financeiro quisessem recortes diferentes, cada um ganharia sua vitrine.",
    percurso: [
    ["Receber", "A padaria publica estoque.xlsx numa biblioteca do SharePoint. O fornecedor põe entregas.csv na pasta de entrada."],
    ["Preparar", "O Power Query pode ler os arquivos. Padronize os códigos de produto, as datas e as unidades. Separe caixa de quilo e preserve zeros à esquerda nos códigos."],
    ["Usar", "Uma tabela organizada cruza saldo com entregas previstas para indicar quais insumos precisam de reposição."]
  ], macete: "Arquivo cru fica no lago; a conta de compra só sai depois da esteira. Caixa e quilo não se somam.", url: "https://learn.microsoft.com/en-us/power-query/connectors/sharepoint-folder" },
  { id: "entregas", titulo: "Rastreamento das entregas", icon: "route", cor: "blue", tema: "Integração", tags: ["API REST", "JSON", "Data Factory"],
    problema: "Clientes ligam perguntando pela entrega e a loja não sabe onde está o pacote.",
    fluxo: [["API da transportadora", "responde em JSON", "route"], ["Data Factory", "busca todas as páginas e registra falhas", "truck"], ["Lake", "guarda a resposta original", "lake"], ["Painel de Logística", "mostra atrasos e última atualização", "chart"]],
    setas: ["respostas JSON", "cópia original", "eventos tratados"],
    lugares: [["chuva","fonte externa"],["esteira","traz os dados da fonte"],["lago","prova do que a API disse"],["lojas","vitrine da Logística"]],
    cidade: [["lago","O Lake guarda cada resposta da transportadora como chegou. Se um cliente reclamar, dá para conferir o que a API disse naquele momento."],["esteira","O Data Factory é a esteira: busca todas as páginas, anota as falhas e, depois, as situações são padronizadas antes de chegar ao painel."],["lojas","O painel de Logística é a vitrine da equipe: atrasos e última atualização, sem o JSON inteiro."]],
    fora: "Data Fabric: aqui a resposta é copiada para o Lake. Se o painel consultasse a API na hora, sem guardar cópia, seria o jeito das estradas.",
    percurso: [
    ["Receber", "A loja consulta a API externa da transportadora. Cada resposta JSON pode trazer código de rastreio, horário e situação da entrega."],
    ["Preparar", "A integração lê todas as páginas da resposta da API, anota as falhas, padroniza as situações (como “ENTREGUE” e “entregue”) e liga cada evento ao pedido pelo código de rastreio."],
    ["Usar", "A equipe de Logística identifica atrasos e exibe a última atualização. A resposta original pode ficar em um Lake para conferência."]
  ], macete: "API é o guichê e JSON é a ficha que ele devolve. Guarde a ficha original no lago antes de resumir.", url: "https://learn.microsoft.com/en-us/azure/data-factory/connector-rest" },
  { id: "cafeteria", titulo: "O caixa de uma cafeteria", icon: "receipt", cor: "peach", tema: "Operação", tags: ["SQL Server", "Banco de dados", "Warehouse"],
    problema: "O gerente quer comparar turnos, mas consultas pesadas no caixa deixam o sistema lento na hora do pico.",
    fluxo: [["Caixa", "registra cada venda (SQL Server)", "receipt"], ["Carga noturna", "copia, confere e ajusta datas", "truck"], ["Warehouse", "histórico pronto para comparar", "warehouse"], ["Gerente", "receita por turno", "chart"]],
    setas: ["vendas do dia", "dados conferidos", "consultas"],
    lugares: [["chuva","onde a venda nasce"],["esteira","trata fora do horário de pico"],["mercado","prateleira do histórico"],["uso","compara turnos"]],
    cidade: [["mercado","É o supermercado completo: a carga noturna é a esteira (copia, confere datas e devoluções) e o Warehouse é a prateleira. O gerente compara meses de vendas sem travar o caixa."]],
    fora: "Data Lake: o caixa já entrega tabelas organizadas. Se fosse preciso guardar os cupons originais para auditoria, aí entraria o lago.",
    percurso: [
    ["Registrar", "O sistema do caixa grava venda e itens em tabelas de um banco de dados operacional, como SQL Server."],
    ["Preparar", "Uma rotina leva as vendas ao ambiente de análise, ajusta as datas e considera devoluções sem misturar vendas e itens."],
    ["Usar", "O gerente consulta no Warehouse o histórico de receita por turno. O caixa continua registrando as compras do dia."]
  ], macete: "O caixa anota, o armazém compara. Pergunta pesada vai para a prateleira, nunca para o caixa na hora do pico.", url: "https://learn.microsoft.com/en-us/power-query/connectors/sql-server" },
  { id: "biblioteca", titulo: "Pesquisa de satisfação da biblioteca", icon: "chat", cor: "violet", tema: "Privacidade", tags: ["Microsoft Forms", "Power Automate", "Listas"],
    problema: "A biblioteca recebe avaliações, mas não sabe em qual turno o atendimento piora — e alguns comentários trazem dados pessoais.",
    fluxo: [["Visitante", "responde no Microsoft Forms", "people"], ["Power Automate", "leva cada resposta adiante", "route"], ["Lista", "uma linha por resposta, com ID", "table"], ["Painel de Atendimento", "nota por turno, sem dados pessoais", "chart"]],
    setas: ["resposta enviada", "campos necessários", "notas agregadas"],
    lugares: [["chuva","onde a resposta nasce"],["esteira","leva só os campos úteis"],["mercado","prateleira simples"],["lojas","vitrine do Atendimento"]],
    cidade: [["mercado","O Power Automate é a esteira e a lista é a prateleira: cada resposta vira uma linha com ID, e a equipe combina como contar quem respondeu duas vezes."],["lojas","O painel de Atendimento é a vitrine: nota por turno, sem nome e sem comentário que identifique alguém."],["estradas","A cancela das estradas: comentários com dados pessoais só abrem para a equipe autorizada."]],
    percurso: [
    ["Receber", "Visitantes avaliam o atendimento em um formulário. O Power Automate pode recuperar as respostas após cada envio."],
    ["Preparar", "O fluxo grava os campos necessários numa lista com o identificador da resposta. A equipe define como contar novos envios da mesma pessoa."],
    ["Usar", "Um recorte de Atendimento mostra a nota por turno. Comentários que identificam visitantes ficam disponíveis somente à equipe autorizada."]
  ], macete: "Forms coleta, Automate conduz, a lista guarda e o painel mostra. Comentário com nome passa pela cancela.", url: "https://learn.microsoft.com/en-us/power-automate/forms/overview" },
  { id: "prazos", titulo: "Painel de prazos da assistência técnica", icon: "chart", cor: "mint", tema: "Análise", tags: ["Power BI", "Modelo semântico", "Data Mart"],
    problema: "Cada relatório calculava “entregue no prazo” de um jeito e ninguém confiava nos números.",
    fluxo: [["Ordens de serviço", "datas prometidas e entregas", "receipt"], ["Data Mart", "tabelas da equipe de Atendimento", "shop"], ["Modelo semântico", "uma regra única de “no prazo”", "filter"], ["Relatórios", "oficinas atrasadas por região", "chart"]],
    setas: ["tabelas preparadas", "dados do recorte", "medida comum"],
    lugares: [["mercado","prateleira: tabelas preparadas"],["lojas","vitrine do Atendimento"],["bairros","regra com dono"],["uso","age nas oficinas atrasadas"]],
    cidade: [["mercado","As ordens de serviço chegam de tabelas já preparadas e conferidas: a prateleira do supermercado."],["lojas","O Data Mart é a vitrine do Atendimento: só ordens, prazos e oficinas, o recorte que essa equipe usa."],["bairros","O Atendimento é o bairro dono da regra “entregue no prazo”. Com um dono e uma definição só, todo relatório conta do mesmo jeito."]],
    percurso: [
    ["Receber", "Ordens de serviço e prazos vêm de tabelas preparadas e reunidas para a equipe de Atendimento."],
    ["Preparar", "No modelo semântico do Power BI, a equipe define o que é “entregue no prazo” e aplica a mesma definição aos relatórios."],
    ["Usar", "O relatório mostra quais oficinas mais atrasaram no mês. O gerente filtra por região e consulta a data de atualização."]
  ], macete: "Uma régua só para todo mundo: o dono da regra define “no prazo” uma vez e todos os relatórios usam a mesma.", url: "https://learn.microsoft.com/en-us/power-bi/create-reports/power-bi-reports-overview" },
  { id: "paes", titulo: "Quantos pães assar amanhã?", icon: "bread", cor: "gold", tema: "Análise", tags: ["SAS Viya", "SAS Visual Forecasting", "Histórico de vendas"],
    problema: "Sobra pão de manhã e falta à tarde. A padaria quer produzir a quantidade certa.",
    fluxo: [["Histórico", "vendas por hora, feriados e faltas", "table"], ["SAS Viya", "treina e testa a previsão", "chart"], ["Previsão", "pães estimados por dia", "bulb"], ["Produção", "ajusta o forno e mede o erro", "bread"]],
    setas: ["dados organizados", "modelo testado", "quantidade sugerida"],
    lugares: [["mercado","prateleira do histórico"],["uso","análise que olha para a frente"],["uso","a resposta para a produção"],["chuva","o resultado vira dado novo"]],
    cidade: [["mercado","A previsão só é boa se a prateleira for boa: vendas por hora, feriados e dias de falta já conferidos no histórico. Cada fornada gera dados novos, que voltam como chuva e melhoram a próxima previsão."]],
    fora: "Data Marts: só a produção usa a previsão. Se Compras também quisesse, ganharia sua própria vitrine.",
    percurso: [
    ["Receber", "A padaria tem vendas por hora, dias de feriado e registros de falta de pão. O histórico já está organizado."],
    ["Preparar", "No SAS Viya, com recursos de previsão como SAS Visual Forecasting, a equipe pode estimar a demanda e testar a previsão contra dados que o modelo ainda não viu."],
    ["Usar", "O gerente compara a previsão com a realidade e ajusta a produção. Registra também quando o estoque acabou, pois esse dia pode esconder demanda."]
  ], macete: "Relatório olha para trás, previsão olha para a frente. Dia em que o pão acabou esconde venda que não aconteceu.", url: "https://support.sas.com/en/software/sas-viya-advanced.html" },
  { id: "sap", titulo: "Pedidos e notas no SAP", icon: "receipt", cor: "peach", tema: "Operação", tags: ["SAP S/4HANA", "ERP", "Data Mart"],
    problema: "Na reunião, Vendas e Financeiro apresentam números diferentes para o mesmo mês.",
    fluxo: [["SAP S/4HANA", "pedido, entrega e nota fiscal", "receipt"], ["Preparação", "liga pedido e item, alinha moedas", "filter"], ["Mart de Vendas", "valor vendido", "tag"], ["Mart do Financeiro", "valor faturado", "chart"]],
    setas: ["eventos do ERP", "visão de pedidos", "visão de faturamento"],
    lugares: [["chuva","onde a compra é registrada"],["esteira","trata antes das vitrines"],["lojas","vitrine de Vendas"],["lojas","vitrine do Financeiro"]],
    cidade: [["esteira","A preparação é a esteira: liga pedido e item pelo identificador e alinha moedas antes de abastecer as vitrines."],["lojas","Cada área ganha sua vitrine: Vendas vê o vendido, Financeiro vê o faturado. Os números são diferentes e os dois estão certos."],["bairros","Cada bairro é dono da sua definição e publica o que ela significa. Igual à feira da Dona Lu: o painel contava fichas, o Financeiro contava pagamentos."]],
    percurso: [
    ["Registrar", "No SAP S/4HANA, um ERP que apoia processos de negócio, a empresa registra pedidos, entregas e eventos financeiros."],
    ["Preparar", "A análise cruza dados usando identificadores de pedido e item, diferencia pedido de faturamento e mantém moedas e unidades coerentes."],
    ["Usar", "O Financeiro acompanha o faturado. Vendas acompanha o vendido. Cada área recebe medidas e dados apropriados para suas perguntas."]
  ], macete: "Vendido não é faturado, e faturado não é pago. Antes de brigar pelo número, pergunte: que momento da compra você está contando?", url: "https://www.sap.com/products/erp/s4hana.html" },
  { id: "orcamento", titulo: "Orçamento contra gasto real", icon: "route", cor: "rose", tema: "Integração", tags: ["SAP Datasphere", "SAP", "SharePoint", "XLSX"],
    problema: "O orçamento está numa planilha e o gasto real está no SAP. Ninguém confia na comparação.",
    fluxo: [["SAP", "lançamentos do gasto real", "receipt"], ["Planilha no SharePoint", "orçamento planejado", "table"], ["SAP Datasphere", "integra e alinha mês, centro e moeda", "route"], ["Financeiro", "orçado × realizado", "chart"]],
    setas: ["gasto real", "orçamento", "comparativo"],
    lugares: [["chuva","origem: o que foi gasto"],["chuva","origem: o que foi planejado"],["estradas","conecta as duas fontes"],["uso","compara e decide"]],
    cidade: [["estradas","O SAP Datasphere faz o papel das estradas: conecta o SAP e a planilha e deixa os dois se encontrarem pelo mês e pelo centro de custo."],["esteira","Antes de comparar vem a conferência da esteira: mesmo mês, mesma moeda e mesmo centro de custo. Sem isso, a comparação engana."]],
    percurso: [
    ["Receber", "Os lançamentos vêm do SAP e o orçamento vem de uma planilha que a equipe mantém no SharePoint."],
    ["Preparar", "Uma ferramenta como o SAP Datasphere conecta as duas fontes. Depois, é preciso alinhar o mês, o centro de custo e a moeda dos dois lados."],
    ["Usar", "Financeiro compara orçamento e gasto real no mesmo recorte, com as regras e as origens documentadas."]
  ], macete: "Só compare com a mesma régua: mesmo mês, mesma moeda e mesmo centro de custo.", url: "https://www.sap.com/products/technology-platform/datasphere.html" },
  { id: "parque", titulo: "Contagem de visitantes no parque", icon: "lake", cor: "blue", tema: "Arquivos", tags: ["Sensores", "Amazon S3", "Amazon Athena"],
    problema: "O parque não sabe quantos recepcionistas escalar nos horários de pico.",
    fluxo: [["Sensores", "um evento a cada entrada", "people"], ["Amazon S3", "guarda os arquivos originais", "lake"], ["Tratamento", "remove reenvios e marca falhas", "filter"], ["Amazon Athena", "consulta os picos por horário", "chart"]],
    setas: ["eventos", "arquivos brutos", "eventos tratados"],
    lugares: [["chuva","onde a contagem nasce"],["lago","subsolo (bronze)"],["predio","térreo (prata)"],["predio","cobertura (ouro)"]],
    cidade: [["lago","O Amazon S3 guarda os arquivos dos sensores como chegaram, reenvios incluídos, como o caixa da Dona Lu quando a internet caiu. É o subsolo do prédio."],["predio","Tratamento e consulta acontecem onde os arquivos já estão: os eventos limpos formam o térreo e o Athena consulta os picos sem levar nada para outro sistema. Essa é a ideia do Lakehouse."]],
    fora: "Um Data Warehouse separado: no Lakehouse não é preciso copiar os eventos para outro sistema só para consultá-los.",
    percurso: [
    ["Receber", "Sensores enviam eventos de entrada ao longo do dia. Os arquivos originais podem ser guardados no Amazon S3."],
    ["Preparar", "Ligue cada sensor à sua entrada, tire os reenvios e marque os períodos em que o sensor falhou. O Athena consegue consultar os arquivos direto no S3."],
    ["Usar", "O parque compara horários de pico para planejar a recepção. Ausência de eventos durante uma falha aparece como lacuna."]
  ], macete: "Zero visitantes e sensor desligado contam histórias diferentes. E reenvio não é gente nova: tire a cópia antes de contar.", url: "https://docs.aws.amazon.com/athena/latest/ug/what-is.html" },
  { id: "oficinas", titulo: "Agenda de uma rede de oficinas", icon: "shop", cor: "violet", tema: "Análise", tags: ["BigQuery", "Cloud Storage", "Data Mesh"],
    problema: "Cada oficina conta “visita atendida” de um jeito e a comparação entre cidades não fecha.",
    fluxo: [["Oficinas", "arquivos e eventos de agenda", "shop"], ["Cloud Storage", "guarda os originais", "lake"], ["BigQuery", "dados organizados por Operações", "warehouse"], ["Catálogo", "produto de dados para outras áreas", "route"]],
    setas: ["envios diários", "dados tratados", "conjunto publicado"],
    lugares: [["chuva","onde a visita nasce"],["lago","originais de cada oficina"],["mercado","prateleira de Operações"],["bairros","produto com dono"]],
    cidade: [["lago","O Cloud Storage guarda os arquivos de cada oficina como chegaram."],["mercado","No BigQuery, os dados viram tabelas conferidas, com unidade, horário e situação."],["bairros","Operações é o bairro dono da definição de “visita atendida” e publica o conjunto como produto de dados, com descrição e responsável."],["estradas","O catálogo é a placa das estradas: outras áreas acham o produto e pedem acesso sem depender de favor."]],
    percurso: [
    ["Receber", "Cada oficina envia arquivos e eventos de agendamento. O Cloud Storage pode guardar os originais."],
    ["Preparar", "Operações define o que é uma visita atendida. Os dados organizados no BigQuery registram a unidade, o horário e a situação."],
    ["Usar", "A coordenação compara o comparecimento por cidade e a equipe responsável mantém o conjunto documentado e disponível para outras áreas autorizadas."]
  ], macete: "Marcou, apareceu e foi atendido são três contagens. Quem é dono da definição diz qual delas é a “visita atendida”.", url: "https://docs.cloud.google.com/bigquery/docs/introduction" },
  { id: "pix", titulo: "Conciliação do Pix na loja virtual", icon: "receipt", cor: "mint", tema: "Integração", tags: ["Pix", "Extrato bancário", "Conciliação"],
    problema: "A loja recebe centenas de Pix por dia e não sabe com segurança quais pedidos já foram pagos.",
    fluxo: [["Pedido", "gera cobrança com QR Code e identificador", "tag"], ["Banco", "extrato dos Pix recebidos", "receipt"], ["Conciliação", "casa Pix e pedido pelo identificador", "filter"], ["Financeiro e expedição", "pagos, pendentes e para revisar", "check"]],
    setas: ["cliente paga", "extrato (arquivo ou API)", "pedidos conciliados"],
    lugares: [["chuva","origem: a cobrança"],["chuva","origem: o pagamento"],["esteira","confere antes de liberar"],["lojas","uma vitrine por área"]],
    cidade: [["lago","O extrato original fica guardado para auditoria, como os arquivos do caixa da Dona Lu no lago."],["esteira","A conciliação é a esteira: casa cada Pix com o pedido pelo identificador, manda dúvidas para revisão e trata devolução como valor negativo, igual ao estorno do #205."],["lojas","Cada área vê sua vitrine: o Financeiro vê pagos, pendentes e Pix sem pedido; a expedição vê só o que pode sair."]],
    percurso: [
    ["Receber", "O banco disponibiliza o extrato, em arquivo ou por API, com valor, data, hora e o identificador de cada transação. A loja tem seus pedidos no sistema de vendas."],
    ["Preparar", "A conciliação casa cada Pix com um pedido pelo identificador gerado na cobrança. Quando ele falta, compara valor e horário e manda o caso para revisão humana. Devoluções entram como valores negativos."],
    ["Usar", "O Financeiro vê pedidos pagos, pendentes e Pix sem pedido. A expedição só libera o que foi conciliado. O extrato original fica guardado para auditoria."]
  ], macete: "Valor igual não prova nada: dois clientes podem pagar R$ 18. Quem prova é o identificador, como o id_pedido da feira.", url: "https://www.bcb.gov.br/estabilidadefinanceira/pix" },
  { id: "clinica", titulo: "Faltas na clínica e a LGPD", icon: "lock", cor: "rose", tema: "Privacidade", tags: ["LGPD", "Dados sensíveis", "Controle de acesso"],
    problema: "A clínica quer saber quais especialidades têm mais faltas sem expor dados de saúde dos pacientes.",
    fluxo: [["Recepção", "agenda completa do paciente", "people"], ["Sistema da clínica", "dados pessoais e de saúde", "lock"], ["Preparo", "remove nome e CPF, usa código", "filter"], ["Painel da gestão", "faltas por especialidade e turno", "chart"]],
    setas: ["consultas", "só o necessário", "totais agregados"],
    lugares: [["chuva","onde a consulta nasce"],["chuva","origem protegida"],["esteira","leva só o necessário"],["lojas","vitrine da gestão"]],
    cidade: [["estradas","A ficha completa fica atrás da cancela: só a recepção autorizada abre, e cada acesso fica registrado."],["esteira","O preparo é a esteira: leva só especialidade, dia, horário e comparecimento, e troca nome e CPF por um código."],["lojas","O painel da gestão é a vitrine: faltas por especialidade e turno, sem dado de saúde de alguém identificado."]],
    percurso: [
    ["Registrar", "A recepção registra as consultas no sistema da clínica: paciente, especialidade, horário e se a pessoa compareceu. Dados de saúde são dados pessoais sensíveis pela LGPD."],
    ["Preparar", "Para a análise, a equipe usa só o necessário: especialidade, dia, horário e comparecimento. Nome e CPF ficam de fora ou são trocados por um código (pseudonimização). Dado pseudonimizado ainda é dado pessoal."],
    ["Usar", "A gestão vê a taxa de faltas por especialidade e turno. Só a recepção autorizada abre a ficha completa e os acessos ficam registrados."]
  ], macete: "Antes de levar um dado para a vitrine, pergunte: eu preciso mesmo dele para esta finalidade? Se não precisa, ele fica na origem.", url: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm" }
];
